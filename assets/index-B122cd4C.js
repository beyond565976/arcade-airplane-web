(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=t(i);fetch(i.href,a)}})();const Cf=""+new URL("bg_stage1-C3eaaPh0.jpg",import.meta.url).href,Rf=""+new URL("boss_carrier-Cxb7Gm_1.png",import.meta.url).href,Pf=""+new URL("enemy_gunship-LA9oT9aU.png",import.meta.url).href,Lf=""+new URL("enemy_laser-Cm48sC2f.png",import.meta.url).href,Df=""+new URL("enemy_scout-BNVSWImT.png",import.meta.url).href,If=""+new URL("midboss_cruiser-q6EWiwo9.png",import.meta.url).href,kf=""+new URL("player_jet-yrJK_mNT.png",import.meta.url).href,Nf=""+new URL("wingman-D_04ChNb.png",import.meta.url).href,zh=Object.assign({"../assets/bg_stage1.jpg":Cf,"../assets/boss_carrier.png":Rf,"../assets/enemy_gunship.png":Pf,"../assets/enemy_laser.png":Lf,"../assets/enemy_scout.png":Df,"../assets/midboss_cruiser.png":If,"../assets/player_jet.png":kf,"../assets/wingman.png":Nf}),Qr=["bg_stage1","player_jet","wingman","enemy_scout","enemy_gunship","enemy_laser","enemy_shield_vanguard","enemy_splitter","enemy_splitter_child","enemy_seeker_mine","midboss_cruiser","boss_carrier"],Uf={bg_stage1:"bg_stage1.jpg",player_jet:"player_jet.png",wingman:"wingman.png",enemy_scout:"enemy_scout.png",enemy_gunship:"enemy_gunship.png",enemy_laser:"enemy_laser.png",midboss_cruiser:"midboss_cruiser.png",boss_carrier:"boss_carrier.png"};function Ff(s){const e=Uf[s];if(!e)return;const t=`/${e}`;for(const[i,a]of Object.entries(zh))if(i.endsWith(t))return a;const n=new RegExp(`/${s}\\.(png|jpg|webp)$`,"i");for(const[i,a]of Object.entries(zh))if(n.test(i))return a}function bn(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const n=t.getContext("2d");if(!n)throw new Error("Failed to create offscreen 2D canvas context for sprite fallback");return[t,n]}function Bf(s){const e=s instanceof HTMLImageElement?s.naturalWidth:s.width,t=s instanceof HTMLImageElement?s.naturalHeight:s.height;if(e<=0||t<=0)return null;const n=Math.min(.62,240/Math.max(e,t)),i=Math.max(28,Math.round(e*n)),a=Math.max(28,Math.round(t*n)),r=2,[o,l]=bn(i+r*2,a+r*2);return l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high",l.drawImage(s,r,r,i,a),l.globalCompositeOperation="source-in",l.fillStyle="#000000",l.fillRect(0,0,o.width,o.height),l.globalCompositeOperation="source-over",o}function Of(){const[t,n]=bn(540,960),i=n.createLinearGradient(0,0,0,960);i.addColorStop(0,"#07112b"),i.addColorStop(.32,"#0d1b44"),i.addColorStop(.55,"#191b4c"),i.addColorStop(.78,"#0f1c42"),i.addColorStop(1,"#07112b"),n.fillStyle=i,n.fillRect(0,0,540,960);const a=[[95,190,90,"rgba(56, 232, 255, 0.10)"],[410,310,120,"rgba(255, 68, 204, 0.09)"],[160,580,110,"rgba(79, 141, 255, 0.11)"],[390,760,105,"rgba(56, 232, 255, 0.10)"]];for(const[h,c,d,u]of a){const f=n.createRadialGradient(h,c,4,h,c,d);f.addColorStop(0,u),f.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=f,n.fillRect(h-d,c-d,d*2,d*2)}const r=[[70,110,140,56,"rgba(84, 154, 255, 0.10)"],[430,220,170,66,"rgba(180, 96, 255, 0.09)"],[150,440,185,72,"rgba(66, 205, 255, 0.09)"],[400,640,165,62,"rgba(255, 86, 196, 0.08)"],[120,840,160,60,"rgba(92, 168, 255, 0.10)"]];for(const[h,c,d,u,f]of r)for(const p of[-960,0,960]){n.save(),n.translate(h,c+p),n.scale(1,u/d);const v=n.createRadialGradient(0,0,d*.1,0,0,d);v.addColorStop(0,f),v.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=v,n.beginPath(),n.arc(0,0,d,0,Math.PI*2),n.fill(),n.restore()}let o=1337;const l=()=>(o=o*16807%2147483647,(o-1)/2147483646);for(let h=0;h<85;h++){const c=l()*540,d=l()*960,u=.7+l()*1.6;n.fillStyle=h%5===0?"rgba(120, 240, 255, 0.65)":h%7===0?"rgba(255, 140, 225, 0.55)":"rgba(220, 238, 255, 0.45)",n.beginPath(),n.arc(c,d,u,0,Math.PI*2),n.fill()}return t}function Gf(){const[s,e]=bn(160,180);e.translate(80,90);const t=e.createLinearGradient(-64,0,64,0);t.addColorStop(0,"#5a80b8"),t.addColorStop(.5,"#eaf5ff"),t.addColorStop(1,"#5a80b8"),e.fillStyle=t,e.beginPath(),e.moveTo(0,-76),e.lineTo(18,-22),e.lineTo(66,28),e.lineTo(54,48),e.lineTo(18,34),e.lineTo(24,62),e.lineTo(8,72),e.lineTo(0,56),e.lineTo(-8,72),e.lineTo(-24,62),e.lineTo(-18,34),e.lineTo(-54,48),e.lineTo(-66,28),e.lineTo(-18,-22),e.closePath(),e.fill(),e.strokeStyle="#38e8ff",e.lineWidth=2.5,e.stroke(),e.fillStyle="#ffd15c",e.beginPath(),e.moveTo(-48,26),e.lineTo(-20,6),e.lineTo(-18,16),e.lineTo(-42,34),e.closePath(),e.moveTo(48,26),e.lineTo(20,6),e.lineTo(18,16),e.lineTo(42,34),e.closePath(),e.fill();const n=e.createLinearGradient(0,-74,0,62);n.addColorStop(0,"#ffffff"),n.addColorStop(.5,"#cde4ff"),n.addColorStop(1,"#3b588c"),e.fillStyle=n,e.beginPath(),e.moveTo(0,-76),e.lineTo(15,-18),e.lineTo(13,52),e.lineTo(0,62),e.lineTo(-13,52),e.lineTo(-15,-18),e.closePath(),e.fill();const i=e.createLinearGradient(0,-34,0,8);return i.addColorStop(0,"#a6fbff"),i.addColorStop(.5,"#25cfff"),i.addColorStop(1,"#1c4296"),e.fillStyle=i,e.beginPath(),e.ellipse(0,-14,7.5,22,0,0,Math.PI*2),e.fill(),e.fillStyle="#74f7ff",e.beginPath(),e.arc(-11,58,5,0,Math.PI*2),e.arc(11,58,5,0,Math.PI*2),e.fill(),s}function zf(){const[s,e]=bn(88,96);return e.translate(44,48),e.fillStyle="#dceeff",e.strokeStyle="#38e8ff",e.lineWidth=2,e.beginPath(),e.moveTo(0,-34),e.lineTo(28,14),e.lineTo(12,28),e.lineTo(0,18),e.lineTo(-12,28),e.lineTo(-28,14),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#ffd15c",e.beginPath(),e.arc(0,-4,7,0,Math.PI*2),e.fill(),e.fillStyle="#38e8ff",e.beginPath(),e.arc(0,-4,3.5,0,Math.PI*2),e.fill(),s}function Hf(){const[s,e]=bn(104,110);e.translate(52,55);const t=e.createLinearGradient(0,-44,0,46);return t.addColorStop(0,"#2a3758"),t.addColorStop(.55,"#475982"),t.addColorStop(1,"#1d2640"),e.fillStyle=t,e.beginPath(),e.moveTo(0,44),e.lineTo(14,10),e.lineTo(44,-20),e.lineTo(36,-34),e.lineTo(12,-18),e.lineTo(0,-40),e.lineTo(-12,-18),e.lineTo(-36,-34),e.lineTo(-44,-20),e.lineTo(-14,10),e.closePath(),e.fill(),e.strokeStyle="#38e8ff",e.lineWidth=2,e.stroke(),e.fillStyle="#ff44cc",e.beginPath(),e.ellipse(0,8,6,13,0,0,Math.PI*2),e.fill(),s}function Wf(){const[s,e]=bn(144,144);e.translate(72,72);const t=e.createLinearGradient(-56,-40,56,54);return t.addColorStop(0,"#2c294f"),t.addColorStop(.5,"#4f4a7f"),t.addColorStop(1,"#221f3d"),e.fillStyle=t,e.beginPath(),e.moveTo(0,56),e.lineTo(28,36),e.lineTo(58,12),e.lineTo(52,-32),e.lineTo(22,-48),e.lineTo(-22,-48),e.lineTo(-52,-32),e.lineTo(-58,12),e.lineTo(-28,36),e.closePath(),e.fill(),e.strokeStyle="#b46cff",e.lineWidth=2.5,e.stroke(),e.fillStyle="#1b1d36",e.fillRect(-34,12,12,36),e.fillRect(22,12,12,36),e.fillStyle="#ff54c8",e.beginPath(),e.arc(0,2,14,0,Math.PI*2),e.fill(),e.fillStyle="#ffe5ff",e.beginPath(),e.arc(0,2,6,0,Math.PI*2),e.fill(),s}function Vf(){const[s,e]=bn(124,126);return e.translate(62,63),e.fillStyle="#242347",e.strokeStyle="#ff44cc",e.lineWidth=2.4,e.beginPath(),e.moveTo(0,50),e.lineTo(20,14),e.lineTo(50,-6),e.lineTo(36,-42),e.lineTo(10,-28),e.lineTo(0,-46),e.lineTo(-10,-28),e.lineTo(-36,-42),e.lineTo(-50,-6),e.lineTo(-20,14),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#c86cff",e.beginPath(),e.moveTo(0,38),e.lineTo(12,0),e.lineTo(0,-18),e.lineTo(-12,0),e.closePath(),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(0,4,5,0,Math.PI*2),e.fill(),s}function Xf(){const[s,e]=bn(360,240);e.translate(180,118);const t=e.createLinearGradient(0,-96,0,100);t.addColorStop(0,"#242d4c"),t.addColorStop(.5,"#465884"),t.addColorStop(1,"#1b223b"),e.fillStyle=t,e.beginPath(),e.moveTo(0,96),e.lineTo(34,62),e.lineTo(66,26),e.lineTo(156,4),e.lineTo(166,-34),e.lineTo(118,-76),e.lineTo(44,-64),e.lineTo(24,-92),e.lineTo(-24,-92),e.lineTo(-44,-64),e.lineTo(-118,-76),e.lineTo(-166,-34),e.lineTo(-156,4),e.lineTo(-66,26),e.lineTo(-34,62),e.closePath(),e.fill(),e.strokeStyle="#4adfff",e.lineWidth=3,e.stroke();for(const i of[-98,98])e.fillStyle="#1b2038",e.strokeStyle="#b46cff",e.lineWidth=2.5,e.beginPath(),e.arc(i,-12,24,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#38e8ff",e.beginPath(),e.arc(i,-12,9,0,Math.PI*2),e.fill();const n=e.createRadialGradient(0,10,4,0,10,28);return n.addColorStop(0,"#ffffff"),n.addColorStop(.45,"#52e8ff"),n.addColorStop(1,"rgba(82, 232, 255, 0)"),e.fillStyle=n,e.beginPath(),e.arc(0,10,28,0,Math.PI*2),e.fill(),s}function Yf(){const[s,e]=bn(480,320);e.translate(240,152);const t=e.createLinearGradient(0,-135,0,145);t.addColorStop(0,"#1e213d"),t.addColorStop(.45,"#3b4570"),t.addColorStop(1,"#191b33"),e.fillStyle=t,e.beginPath(),e.moveTo(0,142),e.lineTo(48,104),e.lineTo(86,56),e.lineTo(208,34),e.lineTo(228,-24),e.lineTo(182,-108),e.lineTo(94,-84),e.lineTo(54,-130),e.lineTo(-54,-130),e.lineTo(-94,-84),e.lineTo(-182,-108),e.lineTo(-228,-24),e.lineTo(-208,34),e.lineTo(-86,56),e.lineTo(-48,104),e.closePath(),e.fill(),e.strokeStyle="#ff44cc",e.lineWidth=3.5,e.stroke(),e.strokeStyle="#38e8ff",e.lineWidth=2.5,e.beginPath(),e.moveTo(-170,-14),e.lineTo(-74,24),e.moveTo(170,-14),e.lineTo(74,24),e.stroke();for(const i of[-138,138])e.fillStyle="#171930",e.strokeStyle="#38e8ff",e.lineWidth=2.5,e.beginPath(),e.arc(i,-6,30,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#ff66d4",e.beginPath(),e.arc(i,-6,11,0,Math.PI*2),e.fill();const n=e.createRadialGradient(0,18,6,0,18,46);return n.addColorStop(0,"#ffffff"),n.addColorStop(.35,"#ff52cf"),n.addColorStop(.75,"rgba(255, 68, 204, 0.45)"),n.addColorStop(1,"rgba(255, 68, 204, 0)"),e.fillStyle=n,e.beginPath(),e.arc(0,18,46,0,Math.PI*2),e.fill(),s}function qf(s){let e=s;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}function Fi(s,e){s.beginPath();for(let t=0;t<e.length;t++){const[n,i]=e[t];t===0?s.moveTo(n,i):s.lineTo(n,i)}for(let t=e.length-1;t>=0;t--){const[n,i]=e[t];n===0&&(t===0||t===e.length-1)||s.lineTo(-n,i)}s.closePath()}function En(s,e){s.beginPath();for(let t=0;t<e.length;t++){const[n,i]=e[t];t===0?s.moveTo(n,i):s.lineTo(n,i)}s.closePath()}function zr(s,e,t=1.45){for(let n=0;n<e.length;n++){const[i,a]=e[n];s.fillStyle="rgba(7, 11, 20, 0.78)",s.beginPath(),s.arc(i+.4,a+.5,t,0,Math.PI*2),s.fill(),s.fillStyle="rgba(224, 238, 255, 0.58)",s.beginPath(),s.arc(i-.35,a-.35,t*.58,0,Math.PI*2),s.fill()}}function Xd(s,e,t,n,i,a=4){s.fillStyle="#0c111d",s.fillRect(e,t,n,i),s.strokeStyle="rgba(180, 204, 232, 0.34)",s.lineWidth=1,s.strokeRect(e,t,n,i);const r=i/(a+1);for(let o=1;o<=a;o++){const l=t+r*o;s.strokeStyle="rgba(128, 152, 184, 0.52)",s.lineWidth=1.1,s.beginPath(),s.moveTo(e+1.5,l),s.lineTo(e+n-1.5,l),s.stroke()}}function Hr(s,e,t,n,i=120){const a=qf(n);s.save(),s.setTransform(1,0,0,1,0,0),s.globalCompositeOperation="source-atop";for(let o=0;o<i;o++){const l=a()*e,h=a()*t,c=5+a()*14,d=a()>.48;s.strokeStyle=d?`rgba(235, 245, 255, ${(.04+a()*.08).toFixed(3)})`:`rgba(6, 10, 18, ${(.06+a()*.11).toFixed(3)})`,s.lineWidth=.7+a()*.9,s.beginPath(),s.moveTo(l,h),s.lineTo(l+(a()-.5)*2.5,h+c),s.stroke()}for(let o=0;o<Math.floor(i*.25);o++){const l=a()*e,h=a()*t,c=.6+a()*1.1;s.fillStyle=a()>.5?"rgba(240, 248, 255, 0.14)":"rgba(10, 14, 24, 0.18)",s.fillRect(l,h,c,c)}const r=s.createLinearGradient(0,0,e,t);r.addColorStop(0,"rgba(255, 248, 232, 0.14)"),r.addColorStop(.42,"rgba(220, 236, 255, 0.03)"),r.addColorStop(.68,"rgba(12, 20, 38, 0.08)"),r.addColorStop(1,"rgba(6, 10, 22, 0.24)"),s.fillStyle=r,s.fillRect(0,0,e,t),s.restore()}function $f(){const[t,n]=bn(192,168);n.translate(192*.5,168*.5);for(const u of[-1,1]){const f=u*24,p=n.createLinearGradient(f-12,-74,f+12,-48);p.addColorStop(0,u<0?"#a8bdd4":"#7387a0"),p.addColorStop(.45,"#3b4a62"),p.addColorStop(1,"#121928"),n.fillStyle=p,n.beginPath(),n.moveTo(f-10,-48),n.lineTo(f-8,-73),n.lineTo(f+8,-73),n.lineTo(f+10,-48),n.closePath(),n.fill(),n.strokeStyle="#0c111e",n.lineWidth=1.4,n.stroke();for(const m of[-68,-62,-56])n.strokeStyle=m===-68?"rgba(215, 232, 248, 0.45)":"rgba(12, 18, 30, 0.72)",n.lineWidth=1.4,n.beginPath(),n.moveTo(f-8.5,m),n.lineTo(f+8.5,m),n.stroke();const v=[[u*33,-44],[u*47,-70],[u*55,-62],[u*44,-30]];En(n,v);const g=n.createLinearGradient(-55,-70,55,-30);g.addColorStop(0,"#9fb4cb"),g.addColorStop(.5,"#4b5f7a"),g.addColorStop(1,"#1b263a"),n.fillStyle=g,n.fill(),n.strokeStyle="#0e1524",n.lineWidth=1.3,n.stroke()}Fi(n,[[0,-64],[16,-60],[38,-48],[76,-24],[86,4],[82,34],[62,52],[34,62],[0,66]]);const a=n.createLinearGradient(-84,-60,84,64);a.addColorStop(0,"#c0d2e6"),a.addColorStop(.28,"#839ab5"),a.addColorStop(.58,"#465b78"),a.addColorStop(.84,"#24334b"),a.addColorStop(1,"#141e30"),n.fillStyle=a,n.fill(),n.strokeStyle="rgba(13, 20, 34, 0.68)",n.lineWidth=1.2,n.stroke(),n.strokeStyle="rgba(238, 248, 255, 0.62)",n.lineWidth=1.4,n.beginPath(),n.moveTo(-16,-59),n.lineTo(-38,-47),n.lineTo(-75,-23),n.lineTo(-85,4),n.stroke();for(const u of[-1,1]){const f=[[u*28,-36],[u*68,-16],[u*76,12],[u*66,36],[u*34,34],[u*26,2]];n.save(),n.translate(1.8,2.2),En(n,f),n.fillStyle="rgba(5, 9, 18, 0.56)",n.fill(),n.restore(),En(n,f);const p=n.createLinearGradient(-74,-28,74,38);p.addColorStop(0,"#4f7aa8"),p.addColorStop(.35,"#2d4f7a"),p.addColorStop(.7,"#1c3456"),p.addColorStop(1,"#112038"),n.fillStyle=p,n.fill(),n.strokeStyle="rgba(12, 21, 38, 0.65)",n.lineWidth=1.1,n.stroke(),n.strokeStyle="rgba(9, 15, 28, 0.72)",n.lineWidth=1.2,n.beginPath(),n.moveTo(u*31,-10),n.lineTo(u*72,2),n.moveTo(u*46,-26),n.lineTo(u*52,34),n.stroke(),n.strokeStyle=u<0?"rgba(195, 228, 255, 0.42)":"rgba(150, 195, 238, 0.24)",n.lineWidth=1,n.beginPath(),n.moveTo(u*29,-35),n.lineTo(u*67,-15),n.stroke(),Xd(n,u<0?-56:36,-26,20,14,3)}const r=[[0,-58],[22,-46],[26,28],[16,48],[0,52]];n.save(),n.translate(1.5,2),Fi(n,r),n.fillStyle="rgba(5, 9, 18, 0.54)",n.fill(),n.restore(),Fi(n,r);const o=n.createLinearGradient(-26,-54,28,52);o.addColorStop(0,"#cfddec"),o.addColorStop(.4,"#7d94b0"),o.addColorStop(.75,"#3b4e69"),o.addColorStop(1,"#1e2a3f"),n.fillStyle=o,n.fill(),n.strokeStyle="rgba(14, 22, 38, 0.65)",n.lineWidth=1.1,n.stroke(),Fi(n,[[0,-18],[12,-10],[10,14],[0,20]]);const h=n.createLinearGradient(-12,-16,12,18);h.addColorStop(0,"#72b8e8"),h.addColorStop(.35,"#254c78"),h.addColorStop(1,"#0d1a2e"),n.fillStyle=h,n.fill(),n.strokeStyle="#0b1220",n.lineWidth=1.5,n.stroke(),n.strokeStyle="rgba(204, 232, 255, 0.65)",n.lineWidth=1.1,n.beginPath(),n.moveTo(-8,-8),n.lineTo(-4,11),n.stroke(),n.strokeStyle="#182438",n.lineWidth=1.8,n.beginPath(),n.moveTo(-11,2),n.lineTo(11,2),n.stroke();const c=[[0,32],[32,30],[68,22],[76,38],[54,56],[24,65],[0,68]];n.save(),n.translate(1.5,2.2),Fi(n,c),n.fillStyle="rgba(4, 8, 16, 0.62)",n.fill(),n.restore(),Fi(n,c);const d=n.createLinearGradient(-74,24,74,68);d.addColorStop(0,"#c6daf0"),d.addColorStop(.32,"#7390b2"),d.addColorStop(.66,"#334d72"),d.addColorStop(1,"#192842"),n.fillStyle=d,n.fill(),n.strokeStyle="rgba(12, 20, 36, 0.70)",n.lineWidth=1.2,n.stroke(),n.strokeStyle="rgba(8, 14, 26, 0.78)",n.lineWidth=1.5;for(const u of[-36,-14,14,36])n.beginPath(),n.moveTo(u,31),n.lineTo(u*.92,63-Math.abs(u)*.25),n.stroke();for(const u of[-1,1]){const f=u*62,p=42;n.fillStyle="#1b263b",n.strokeStyle="#0a101d",n.lineWidth=1.4,n.beginPath(),n.roundRect(f-9,p-16,18,26,4),n.fill(),n.stroke(),n.fillStyle="#a87d4c",n.fillRect(f-7,p-8,14,4),n.fillRect(f-7,p-1,14,3.5);const v=n.createRadialGradient(f,p+9,1,f,p+9,13);v.addColorStop(0,"#ffffff"),v.addColorStop(.32,"#62f2ff"),v.addColorStop(.68,"rgba(32, 200, 255, 0.42)"),v.addColorStop(1,"rgba(32, 200, 255, 0)"),n.fillStyle=v,n.beginPath(),n.arc(f,p+9,13,0,Math.PI*2),n.fill()}return n.strokeStyle="#3de8ff",n.lineWidth=3.2,n.lineCap="round",n.beginPath(),n.arc(0,12,54,Math.PI*.26,Math.PI*.74),n.stroke(),n.strokeStyle="#e8fdff",n.lineWidth=1.3,n.beginPath(),n.arc(0,12,54,Math.PI*.29,Math.PI*.71),n.stroke(),zr(n,[[-16,-42],[16,-42],[-18,-24],[18,-24],[-44,-18],[44,-18],[-64,-4],[64,-4],[-64,20],[64,20],[-46,42],[46,42],[-22,48],[22,48],[-10,56],[10,56]]),Hr(n,192,168,3107,150),n.save(),n.strokeStyle="rgba(56, 232, 255, 0.36)",n.lineWidth=7,n.lineCap="round",n.beginPath(),n.arc(0,10,66,Math.PI*.16,Math.PI*.84),n.stroke(),n.strokeStyle="#4cecff",n.lineWidth=2.8,n.beginPath(),n.arc(0,10,66,Math.PI*.18,Math.PI*.82),n.stroke(),n.strokeStyle="#f0feff",n.lineWidth=1.2,n.beginPath(),n.arc(0,10,66,Math.PI*.23,Math.PI*.77),n.stroke(),n.restore(),t}function Kf(){const[t,n]=bn(168,156);n.translate(168*.5,156*.5),n.fillStyle="#141022",n.strokeStyle="#090712",n.lineWidth=1.5;for(const a of[-30,0,26])n.fillRect(-18,a-5,36,10),n.strokeRect(-18,a-5,36,10);for(const a of[-1,1]){const r=a*26,o=n.createLinearGradient(r-9,-68,r+9,-46);o.addColorStop(0,a<0?"#9e8dc0":"#655585"),o.addColorStop(.5,"#352b4a"),o.addColorStop(1,"#141022"),n.fillStyle=o,n.beginPath(),n.moveTo(r-8,-46),n.lineTo(r-6,-67),n.lineTo(r+6,-67),n.lineTo(r+8,-46),n.closePath(),n.fill(),n.strokeStyle="#0b0816",n.lineWidth=1.3,n.stroke();const l=[[a*10,-52],[a*30,-56],[a*50,-34],[a*74,-6],[a*70,18],[a*46,40],[a*28,64],[a*14,58],[a*9,28],[a*13,2],[a*9,-24]];En(n,l);const h=n.createLinearGradient(-74,-56,74,64);h.addColorStop(0,"#b09bd4"),h.addColorStop(.32,"#69548f"),h.addColorStop(.65,"#3b2c59"),h.addColorStop(1,"#1a122b"),n.fillStyle=h,n.fill(),n.strokeStyle="rgba(12, 8, 24, 0.68)",n.lineWidth=1.2,n.stroke();const c=[[a*14,-40],[a*38,-32],[a*56,-2],[a*44,28],[a*18,44],[a*13,18],[a*17,2]];n.save(),n.translate(1.6,2),En(n,c),n.fillStyle="rgba(7, 4, 16, 0.56)",n.fill(),n.restore(),En(n,c);const d=n.createLinearGradient(-56,-40,56,44);d.addColorStop(0,"#9b86c4"),d.addColorStop(.42,"#544178"),d.addColorStop(.8,"#2b1f44"),d.addColorStop(1,"#160f26"),n.fillStyle=d,n.fill(),n.strokeStyle="#0e091b",n.lineWidth=1.4,n.stroke();const u=[[a*18,-46],[a*34,-44],[a*37,-34],[a*18,-36]];En(n,u),n.fillStyle=a<0?"#c49664":"#805a36",n.fill(),n.strokeStyle="#140c18",n.lineWidth=1.1,n.stroke(),n.strokeStyle="rgba(10, 6, 20, 0.72)",n.lineWidth=1.2,n.beginPath(),n.moveTo(a*20,-14),n.lineTo(a*66,2),n.moveTo(a*22,18),n.lineTo(a*52,26),n.stroke(),Xd(n,a<0?-48:34,-18,14,16,3),a<0&&(n.strokeStyle="rgba(235, 224, 255, 0.55)",n.lineWidth=1.3,n.beginPath(),n.moveTo(-30,-55),n.lineTo(-50,-33),n.lineTo(-73,-6),n.stroke())}zr(n,[[-22,-26],[22,-26],[-34,-6],[34,-6],[-58,4],[58,4],[-34,24],[34,24],[-22,46],[22,46],[-14,10],[14,10]]),Hr(n,168,156,4219,130);for(const a of[-30,26]){const r=n.createLinearGradient(-16,a,16,a);r.addColorStop(0,"#ff44cc"),r.addColorStop(.5,"#ffffff"),r.addColorStop(1,"#ff44cc"),n.strokeStyle="rgba(255, 64, 208, 0.52)",n.lineWidth=6.5,n.beginPath(),n.moveTo(-14,a),n.lineTo(14,a),n.stroke(),n.strokeStyle=r,n.lineWidth=2.4,n.beginPath(),n.moveTo(-13,a),n.lineTo(13,a),n.stroke()}n.fillStyle="#120c1f",n.strokeStyle="#7c669e",n.lineWidth=2.2,n.beginPath(),n.ellipse(0,0,15,22,0,0,Math.PI*2),n.fill(),n.stroke();const i=n.createRadialGradient(0,0,2,0,0,24);i.addColorStop(0,"#ffffff"),i.addColorStop(.24,"#ffa8f4"),i.addColorStop(.52,"#ff33cc"),i.addColorStop(.8,"rgba(216, 36, 196, 0.35)"),i.addColorStop(1,"rgba(216, 36, 196, 0)"),n.fillStyle=i,n.beginPath(),n.arc(0,0,24,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(26, 18, 42, 0.88)",n.lineWidth=2;for(const a of[-10,0,10])n.beginPath(),n.moveTo(-13,a),n.lineTo(-4.5,a),n.moveTo(4.5,a),n.lineTo(13,a),n.stroke();for(const a of[-1,1])n.fillStyle="#ff6ae2",n.beginPath(),n.arc(a*66,12,2.5,0,Math.PI*2),n.fill();return t}function Jf(){const[t,n]=bn(112,112);n.translate(112*.5,112*.5);const i=n.createLinearGradient(-8,-46,8,-30);i.addColorStop(0,"#9684ba"),i.addColorStop(.5,"#3b2e56"),i.addColorStop(1,"#140f24"),n.fillStyle=i,n.beginPath(),n.moveTo(-7,-30),n.lineTo(-5,-45),n.lineTo(5,-45),n.lineTo(7,-30),n.closePath(),n.fill(),n.strokeStyle="#0c0818",n.lineWidth=1.3,n.stroke(),Fi(n,[[0,-38],[16,-32],[38,-8],[42,12],[22,34],[10,44],[5,22],[0,30]]);const r=n.createLinearGradient(-42,-38,42,44);r.addColorStop(0,"#b69fe0"),r.addColorStop(.35,"#685192"),r.addColorStop(.7,"#342552"),r.addColorStop(1,"#171029"),n.fillStyle=r,n.fill(),n.strokeStyle="rgba(11, 7, 22, 0.68)",n.lineWidth=1.15,n.stroke(),n.fillStyle="#b48758",n.fillRect(-10,-28,20,6),n.strokeStyle="#130c1e",n.lineWidth=1,n.strokeRect(-10,-28,20,6);for(const h of[-1,1])n.strokeStyle="rgba(11, 7, 22, 0.74)",n.lineWidth=1.2,n.beginPath(),n.moveTo(h*8,-20),n.lineTo(h*34,4),n.moveTo(h*12,6),n.lineTo(h*26,22),n.stroke();n.strokeStyle="rgba(240, 230, 255, 0.58)",n.lineWidth=1.2,n.beginPath(),n.moveTo(-16,-31),n.lineTo(-37,-8),n.lineTo(-41,12),n.stroke(),zr(n,[[-16,-12],[16,-12],[-26,8],[26,8],[-12,24],[12,24]],1.2),Hr(n,112,112,5171,75);const o=n.createRadialGradient(0,2,1,0,2,18);return o.addColorStop(0,"#ffffff"),o.addColorStop(.3,"#ff9bf2"),o.addColorStop(.62,"#f032cc"),o.addColorStop(1,"rgba(240, 50, 204, 0)"),n.fillStyle=o,n.beginPath(),n.arc(0,2,18,0,Math.PI*2),n.fill(),En(n,[[0,-16],[6,0],[0,20],[-6,0]]),n.fillStyle="#ff6ce6",n.fill(),n.strokeStyle="#ffffff",n.lineWidth=1.1,n.stroke(),t}function Zf(){const[e,t]=bn(144,144),n=144*.5;t.translate(n,n);for(let h=0;h<4;h++){const c=Math.PI*.25+h*Math.PI*.5;t.save(),t.rotate(c),En(t,[[-8,-28],[-5,-48],[0,-61],[5,-48],[8,-28]]);const u=t.createLinearGradient(-8,-60,8,-28);u.addColorStop(0,"#a6b2c4"),u.addColorStop(.38,"#3b414f"),u.addColorStop(1,"#12151d"),t.fillStyle=u,t.fill(),t.strokeStyle="#07080d",t.lineWidth=1.5,t.stroke(),t.strokeStyle="rgba(220, 232, 248, 0.48)",t.lineWidth=1,t.beginPath(),t.moveTo(0,-58),t.lineTo(0,-32),t.stroke(),t.restore()}for(let h=0;h<4;h++){const c=h*Math.PI*.5;t.save(),t.rotate(c),En(t,[[-11,-30],[-9,-46],[-4,-55],[0,-67],[4,-55],[9,-46],[11,-30]]);const u=t.createLinearGradient(-10,-66,10,-30);u.addColorStop(0,"#eef4fc"),u.addColorStop(.32,"#8b97a8"),u.addColorStop(.68,"#3a404d"),u.addColorStop(1,"#14171f"),t.fillStyle=u,t.fill(),t.strokeStyle="#080a10",t.lineWidth=1.6,t.stroke(),En(t,[[-12,-26],[-9,-44],[0,-49],[9,-44],[12,-26]]);const p=t.createLinearGradient(-11,-48,11,-26);p.addColorStop(0,"#d83858"),p.addColorStop(.5,"#8a162e"),p.addColorStop(1,"#3d0814"),t.fillStyle=p,t.fill(),t.strokeStyle="#0b0910",t.lineWidth=1.4,t.stroke(),t.restore()}const i=[],a=40;for(let h=0;h<8;h++){const c=Math.PI*2*h/8+Math.PI/8;i.push([Math.cos(c)*a,Math.sin(c)*a])}En(t,i);const r=t.createLinearGradient(-38,-38,38,38);r.addColorStop(0,"#6a7284"),r.addColorStop(.32,"#343946"),r.addColorStop(.68,"#1b1e28"),r.addColorStop(1,"#0c0e14"),t.fillStyle=r,t.fill(),t.strokeStyle="rgba(6, 7, 12, 0.72)",t.lineWidth=1.25,t.stroke(),t.strokeStyle="rgba(228, 236, 248, 0.5)",t.lineWidth=1.3,t.beginPath(),t.moveTo(i[4][0],i[4][1]),t.lineTo(i[5][0],i[5][1]),t.lineTo(i[6][0],i[6][1]),t.stroke();for(let h=0;h<4;h++){const c=h*Math.PI*.5+.14,d=(h+1)*Math.PI*.5-.14;t.beginPath(),t.arc(0,0,32,c,d),t.arc(0,0,21,d,c,!0),t.closePath();const u=t.createLinearGradient(-32,-32,32,32);u.addColorStop(0,"#c92e4e"),u.addColorStop(.5,"#7c142a"),u.addColorStop(1,"#3b0713"),t.fillStyle=u,t.fill(),t.strokeStyle="#0a0910",t.lineWidth=1.4,t.stroke()}const o=[];for(let h=0;h<8;h++){const c=Math.PI*2*h/8+Math.PI/8;o.push([Math.cos(c)*33.5,Math.sin(c)*33.5])}zr(t,o,1.5),Hr(t,144,144,6397,95),t.fillStyle="#11131b",t.strokeStyle="#6c7484",t.lineWidth=2,t.beginPath(),t.arc(0,0,19.5,0,Math.PI*2),t.fill(),t.stroke();const l=t.createRadialGradient(0,0,1.5,0,0,18.5);l.addColorStop(0,"#ffffff"),l.addColorStop(.24,"#ff9aa8"),l.addColorStop(.54,"#ff1f4c"),l.addColorStop(.84,"#8c0824"),l.addColorStop(1,"rgba(140, 8, 36, 0)"),t.fillStyle=l,t.beginPath(),t.arc(0,0,18.5,0,Math.PI*2),t.fill(),t.fillStyle="#181b24",t.strokeStyle="#8b94a4",t.lineWidth=.9;for(let h=0;h<4;h++){const c=h*Math.PI*.5+Math.PI*.25;t.save(),t.rotate(c),t.beginPath(),t.moveTo(-3.2,-19),t.lineTo(3.2,-19),t.lineTo(2,-10.5),t.lineTo(-2,-10.5),t.closePath(),t.fill(),t.stroke(),t.restore()}return e}const Qf={bg_stage1:Of,player_jet:Gf,wingman:zf,enemy_scout:Hf,enemy_gunship:Wf,enemy_laser:Vf,enemy_shield_vanguard:$f,enemy_splitter:Kf,enemy_splitter_child:Jf,enemy_seeker_mine:Zf,midboss_cruiser:Xf,boss_carrier:Yf};class jf{sprites=new Map;shadows=new Map;loadedKeys=new Set;realAssetKeys=new Set;loadPromise=null;bakeAndCacheShadow(e,t){if(e==="bg_stage1")return null;const n=Bf(t);return n&&this.shadows.set(e,n),n}ensureFallback(e){const t=this.sprites.get(e);if(t instanceof HTMLCanvasElement)return e!=="bg_stage1"&&!this.shadows.has(e)&&this.bakeAndCacheShadow(e,t),t;const n=Qf[e]();return this.sprites.set(e,n),this.bakeAndCacheShadow(e,n),n}loadAll(){if(this.loadPromise)return this.loadPromise;for(const t of Qr)this.ensureFallback(t);const e=Qr.map(t=>{const n=Ff(t);return n?new Promise(i=>{const a=new Image;a.decoding="async",a.onload=()=>{this.sprites.set(t,a),this.bakeAndCacheShadow(t,a),this.realAssetKeys.add(t),this.loadedKeys.add(t),i()},a.onerror=()=>{this.ensureFallback(t),this.loadedKeys.add(t),i()},a.src=n}):(this.loadedKeys.add(t),Promise.resolve())});return this.loadPromise=Promise.all(e).then(()=>{}),this.loadPromise}get(e){const t=this.sprites.get(e);return t||this.ensureFallback(e)}getShadow(e){if(e==="bg_stage1")return null;const t=this.shadows.get(e);if(t)return t;const n=this.get(e);return this.bakeAndCacheShadow(e,n)}isLoaded(e){return this.loadedKeys.has(e)}isUsingRealAsset(e){return this.realAssetKeys.has(e)}getLoadProgress(){return this.loadedKeys.size/Qr.length}}const Pa=new jf;function ep(){if(typeof window>"u")return{debug:!1,autostart:!1,seek:null,renderer:null,mode:null};const s=new URLSearchParams(window.location.search),e=s.get("debug")==="1"||s.get("debug")==="true",t=s.get("autostart")==="1"||s.get("autostart")==="true",n=s.get("seek");let i=null;if(n!==null&&n.trim()!==""){const h=Number(n);Number.isFinite(h)&&h>=0&&(i=h)}const a=s.get("renderer"),r=a==="3d"||a==="2d"?a:null,o=s.get("mode");return{debug:e,autostart:t,seek:i,renderer:r,mode:o==="campaign"||o==="endless"||o==="daily"?o:null}}const jr=120,tp=7200;class np{windowBuf=new Float64Array(jr);windowIdx=0;windowCount=0;samples=[];recordFrame(e){!Number.isFinite(e)||e<=0||e>1e3||(this.windowBuf[this.windowIdx]=e,this.windowIdx=(this.windowIdx+1)%jr,this.windowCount<jr&&this.windowCount++,this.samples.length>=tp&&this.samples.shift(),this.samples.push(e))}reset(){this.windowIdx=0,this.windowCount=0,this.samples.length=0}getWindowAvgMs(){if(this.windowCount===0)return 0;let e=0;for(let t=0;t<this.windowCount;t++)e+=this.windowBuf[t];return e/this.windowCount}getSnapshot(){const e=this.getWindowAvgMs(),t=e>0?1e3/e:0,n=this.samples.length;if(n===0)return{sampleCount:0,fps:0,avgFrameMs:0,worst1PctFrameMs:0,maxFrameMs:0,windowAvgMs:0};let i=0,a=0;for(let d=0;d<n;d++){const u=this.samples[d];i+=u,u>a&&(a=u)}const r=i/n,o=this.samples.slice().sort((d,u)=>u-d),l=Math.max(1,Math.ceil(n*.01));let h=0;for(let d=0;d<l;d++)h+=o[d];const c=h/l;return{sampleCount:n,fps:Number(t.toFixed(1)),avgFrameMs:Number(r.toFixed(2)),worst1PctFrameMs:Number(c.toFixed(2)),maxFrameMs:Number(a.toFixed(2)),windowAvgMs:Number(e.toFixed(2))}}}class ip{el;sources;lastUpdateMs=0;constructor(e,t){this.sources=t;const n=document.createElement("div");n.id="debug-panel",n.setAttribute("aria-hidden","true"),n.style.position="absolute",n.style.top="6px",n.style.left="6px",n.style.zIndex="50",n.style.pointerEvents="none",n.style.padding="5px 8px",n.style.background="rgba(4, 10, 18, 0.78)",n.style.border="1px solid rgba(86, 220, 248, 0.5)",n.style.color="#d8f4ff",n.style.fontFamily='"JetBrains Mono", ui-monospace, monospace',n.style.fontSize="10px",n.style.lineHeight="1.35",n.style.whiteSpace="pre",n.style.letterSpacing="0.02em",e.appendChild(n),this.el=n,this.refresh(performance.now(),!0)}refresh(e,t=!1){if(!t&&e-this.lastUpdateMs<200)return;this.lastUpdateMs=e;const n=this.sources.getContext(),i=this.sources.getPerfTracker().getSnapshot(),a=n.enemies.length+n.playerBullets.length+n.enemyBullets.length+n.pickups.length;let r=0;for(let f=0;f<n.particles.length;f++)n.particles[f].active&&r++;const o=this.sources.getAudioState(),l=this.sources.getQualityLabel(),h=this.sources.getDrawCalls(),c=h===null?"n/a":String(h),d=this.sources.getExposure?this.sources.getExposure():null,u=d===null?"":` | EXP: ${d.toFixed(2)}`;this.el.textContent=[`FPS: ${i.fps.toFixed(1)} | AVG: ${i.windowAvgMs.toFixed(1)}ms`,`ENT: ${a} | PTC: ${r} | DC: ${c}${u}`,`AUD: ${o} | QUAL: ${l}`].join(`
`)}destroy(){this.el.remove()}}const X=540,Ce=960,sp=7,ap=36,Hh=3,Wh=1,rp=6,op=1.8,Yd=300,si=100,hn=5,Vn=4,mr=270;function lp(){return{x:X*.5,y:Ce*.78,vx:0,vy:0,targetX:X*.5,targetY:Ce*.78,roll:0,width:66,height:76,hitboxRadius:sp,grazeRadius:ap,hp:Hh,maxHp:Hh,shield:Wh,maxShield:Wh,shieldRechargeTimer:0,shieldRechargeDelay:rp,shieldBreakFlash:0,invulnTimer:0,hitFlashTimer:0,weaponType:"plasma",weaponLevel:1,fireCooldown:0,wingmen:0,wingmanUnits:[],energy:100,maxEnergy:Yd,skillCooldowns:{emp:0,storm:0,beam:0},skillMaxCooldowns:{emp:4,storm:8,beam:12},perks:{stacks:{},fireRateMult:1,damageMult:1,energyGainMult:1,pickupRadiusMult:1,chainLightningLevel:0,empConvertBonus:1,killsPerShieldCharge:0,killShieldCounter:0,extraSalvoMissiles:0,grazeEnergyBonus:1,bonusPierce:0,cryoSlowFactor:1,droneFireRateMult:1,killsPerHeal:0,killHealCounter:0,synergies:[]},alive:!0}}function eo(s=null,e="王牌飞行员"){const t={phase:"title",time:0,dt:0,unscaledDt:0,nextEntityId:1,input:{mode:"pointer",pointerActive:!1,pointerDown:!1,pointerX:X*.5,pointerY:Ce*.78,isTouch:!1,moveX:0,moveY:0,keys:{},triggerEmp:!1,triggerStorm:!1,triggerBeam:!1,triggerPause:!1},player:lp(),playerBullets:[],playerLaser:{active:!1,x:X*.5,y:Ce*.78,endY:0,width:14,color:"#b46cff",intensity:0,damagePerSec:0,overloaded:!1},enemyBullets:[],enemies:[],telegraphs:[],pickups:[],particles:[],lightningArcs:[],floatingTexts:[],skills:{empWaves:[],storm:{active:!1,timer:0,duration:4.2,drones:[]},beam:{active:!1,phase:"charge",timer:0,duration:3.35,x:X*.5,y:Ce*.78,width:0,maxWidth:168},bulletTime:{active:!1,timer:0,duration:2.2,timeScale:.3,cooldown:0}},boss:{active:!1,enemyId:null,name:"苍穹裁决者",subtitle:"SKY ARBITER // FLAGSHIP CARRIER",phase:1,maxPhases:3,hp:0,maxHp:0,warningActive:!1,warningTimer:0,phaseTransitionTimer:0,turretsRemaining:0,turretsTotal:0,defeated:!1},stage:{mode:"campaign",endlessLevel:1,elapsed:0,duration:mr,act:1,actLabel:"ACT I · 破云升空",waveIndex:0,scrollSpeed:120,bgOffset:0,cloudSpeedMult:1,midBossSpawned:!1,midBossDefeated:!1,bossSpawned:!1,upgradeTriggersDone:0,pendingUpgrade:!1,stageCompleted:!1,victorySequenceTimer:0},screen:{shakeTime:0,shakeDuration:.25,shakeIntensity:0,hitStopTimer:0,flashAlpha:0,flashColor:"#ffffff",vignetteAlpha:0,vignetteColor:"#38e8ff",bannerText:"",bannerSubtext:"",bannerTimer:0,bannerColor:"#38e8ff",slowMoScale:1},stats:{score:0,combo:0,maxCombo:0,comboTimer:0,enemiesKilled:0,enemiesSpawned:0,bulletsCleared:0,grazeCount:0,damageTaken:0,noDamage:!0,elapsedTime:0,stageCleared:!1,rank:"B",title:"霓虹新翼",dominantWeapon:"plasma",weaponUseTime:{plasma:0,laser:0,missile:0},chosenUpgrades:[],skillsUsed:0,challengeBeaten:!1},challenge:s,upgradeChoices:[],audioQueue:[],settings:{muted:!1,bgmVolume:.5,sfxVolume:.75,playerName:e},allocId(){return t.nextEntityId++},pushAudio(n,i=1,a=0){t.audioQueue.push({type:n,intensity:i,pan:a})},addShake(n,i=.22){(n>=t.screen.shakeIntensity||t.screen.shakeTime<=0)&&(t.screen.shakeIntensity=n,t.screen.shakeDuration=i,t.screen.shakeTime=i)},triggerHitStop(n){t.screen.hitStopTimer=Math.max(t.screen.hitStopTimer,n)},addFlash(n,i=.35){t.screen.flashColor=n,t.screen.flashAlpha=Math.max(t.screen.flashAlpha,i)},showBanner(n,i="",a=2.6,r="#38e8ff"){t.screen.bannerText=n,t.screen.bannerSubtext=i,t.screen.bannerTimer=a,t.screen.bannerColor=r},spawnText(n,i,a,r="#ffe074",o=16,l=!0){t.floatingTexts.push({id:t.allocId(),x:n,y:i,vy:-48,text:a,color:r,size:o,life:.85,maxLife:.85,bold:l})},requestUpgradeChoice(){t.stage.pendingUpgrade=!0}};return t}const Ws=1/60,hp=Ws-.0015,cp=.05,dp=3,up=48,fp=180;function pp(s){return typeof s.setHudRenderer=="function"}function Li(s,e,t){return s<e?e:s>t?t:s}function Vh(s){if(!(s instanceof HTMLElement))return!1;const e=s.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||s.isContentEditable}class mp{canvas;assets;renderer;particles;combat;stage;audio;ui;onFrameSample;onViewportResize;ctx;running=!1;destroyed=!1;rafId=null;resizeDebounceId=null;lastTimestamp=0;accumulator=0;needsInitialRender=!0;lastWheelTriggerMs=0;cleanupListeners=[];constructor(e){if(this.canvas=e.canvas,this.assets=e.assets,this.renderer=e.renderer,this.particles=e.particles,this.combat=e.combat,this.stage=e.stage,this.audio=e.audio,this.ui=e.ui,this.onFrameSample=e.onFrameSample,this.onViewportResize=e.onViewportResize,this.ctx=eo(e.challenge??null,e.playerName??"王牌飞行员"),pp(this.renderer)){const t=e.hudRenderer??((n,i)=>{this.ui.renderHud(n,i)});this.renderer.setHudRenderer(t)}e.uiRoot&&this.ui.mount(e.uiRoot,this.getUICallbacks()),this.bindEvents(),this.renderer.resize(),this.ui.sync(this.ctx)}getContext(){return this.ctx}getUICallbacks(){return{onStartGame:()=>this.startNewRun(),onRestartGame:()=>this.startNewRun(),onResumeGame:()=>this.resume(),onPauseGame:()=>this.pause(),onReturnTitle:()=>this.returnToTitle(),onSelectUpgrade:e=>this.selectUpgrade(e),onTriggerSkill:e=>this.triggerSkill(e),onToggleMute:()=>this.toggleMute(),onUpdatePlayerName:e=>this.setPlayerName(e)}}start(){this.destroyed||this.running||(this.running=!0,this.lastTimestamp=0,this.accumulator=0,this.needsInitialRender=!0,this.rafId=requestAnimationFrame(this.frameLoop))}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}destroy(){this.stop(),this.destroyed=!0,this.resizeDebounceId!==null&&(window.clearTimeout(this.resizeDebounceId),this.resizeDebounceId=null),this.audio.stopBgm();for(let e=0;e<this.cleanupListeners.length;e++)this.cleanupListeners[e]();this.cleanupListeners.length=0}startNewRun(){const e={...this.ctx.settings},t=this.ctx.challenge?{...this.ctx.challenge}:null;this.ctx=eo(t,e.playerName),this.ctx.settings=e,this.ctx.phase="playing",this.combat.reset(this.ctx),this.stage.reset(this.ctx),this.audio.unlock(),this.audio.setMuted(this.ctx.settings.muted),this.ctx.pushAudio("ui_click",.8),this.ui.sync(this.ctx)}pause(){this.ctx.phase==="playing"&&(this.ctx.phase="paused",this.clearTransientInputs(),this.ui.sync(this.ctx))}resume(){this.ctx.phase==="paused"&&(this.audio.unlock(),this.clearTransientInputs(),this.ctx.phase="playing",this.lastTimestamp=0,this.accumulator=0,this.needsInitialRender=!0,this.ctx.pushAudio("ui_click",.7),this.ui.sync(this.ctx))}returnToTitle(){const e={...this.ctx.settings},t=this.ctx.challenge?{...this.ctx.challenge}:null;this.ctx=eo(t,e.playerName),this.ctx.settings=e,this.ctx.phase="title",this.clearTransientInputs(),this.audio.stopBgm(),this.ctx.pushAudio("ui_click",.7),this.ui.sync(this.ctx)}selectUpgrade(e){this.ctx.phase==="upgrade"&&(this.combat.applyUpgradeChoice(this.ctx,e),this.ctx.upgradeChoices=[],this.clearTransientInputs(),this.ctx.phase="playing",this.particles.spawn(this.ctx,{kind:"ring",x:this.ctx.player.x,y:this.ctx.player.y,size:16,endSize:112,color:"#48f5aa",alpha:.95,life:.42,additive:!0}),this.ctx.pushAudio("upgrade_pick",1),this.lastTimestamp=0,this.accumulator=0,this.needsInitialRender=!0,this.ui.sync(this.ctx))}triggerSkill(e){this.ctx.phase==="playing"&&(this.audio.unlock(),e==="emp"?this.ctx.input.triggerEmp=!0:e==="storm"?this.ctx.input.triggerStorm=!0:e==="beam"&&(this.ctx.input.triggerBeam=!0))}toggleMute(){this.audio.unlock(),this.ctx.settings.muted=!this.ctx.settings.muted,this.audio.setMuted(this.ctx.settings.muted),this.ctx.settings.muted||this.ctx.pushAudio("ui_click",.7),this.ui.sync(this.ctx)}setPlayerName(e){const t=e.trim().slice(0,16)||"王牌飞行员";this.ctx.settings.playerName=t,this.ui.sync(this.ctx)}frameLoop=e=>{if(!this.running||this.destroyed)return;if(this.lastTimestamp===0)this.lastTimestamp=e;else{const a=e-this.lastTimestamp;this.onFrameSample&&a>0&&this.onFrameSample(a,e)}const t=Li((e-this.lastTimestamp)/1e3,0,cp);this.lastTimestamp=e,this.accumulator+=t;let n=0;for(;this.accumulator>=hp&&n<dp;)this.capturePrevPositions(this.ctx),this.stepFixed(Ws),this.accumulator=Math.max(0,this.accumulator-Ws),n++;this.accumulator>Ws*1.5&&(this.accumulator=0);const i=this.ctx.phase==="playing"&&this.ctx.screen.hitStopTimer<=0;this.ctx.renderAlpha=i?Li(this.accumulator/Ws,0,1):1,(n>0||this.needsInitialRender)&&(this.needsInitialRender=!1,this.audio.update(this.ctx),this.ui.sync(this.ctx)),this.renderer.render(this.ctx,this.assets,this.particles),this.rafId=requestAnimationFrame(this.frameLoop)};capturePrevPositions(e){const t=e.player;t.prevX=t.x,t.prevY=t.y;for(let n=0;n<t.wingmanUnits.length;n++){const i=t.wingmanUnits[n];i.prevX=i.x,i.prevY=i.y}for(let n=0;n<e.enemies.length;n++){const i=e.enemies[n];i.prevX=i.x,i.prevY=i.y}for(let n=0;n<e.playerBullets.length;n++){const i=e.playerBullets[n];i.prevX=i.x,i.prevY=i.y}for(let n=0;n<e.enemyBullets.length;n++){const i=e.enemyBullets[n];i.prevX=i.x,i.prevY=i.y}for(let n=0;n<e.pickups.length;n++){const i=e.pickups[n];i.prevX=i.x,i.prevY=i.y}}stepFixed(e){const t=this.ctx;if(t.unscaledDt=e,t.input.triggerPause){if(t.input.triggerPause=!1,t.phase==="playing"){this.pause();return}if(t.phase==="paused"){this.resume();return}}if(t.phase!=="playing"){t.dt=e,t.time+=e,t.phase==="title"?(t.stage.bgOffset+=72*e,t.player.x=X*.5+Math.sin(t.time*1.35)*26,t.player.y=Ce*.77+Math.cos(t.time*2.1)*7,t.player.roll=Math.cos(t.time*1.35)*.35):(t.phase==="victory"||t.phase==="gameover")&&(t.stage.bgOffset+=52*e,this.particles.update(t,e*.65),this.updateScreenEffects(t,e));return}if(this.updateScreenEffects(t,e),t.screen.hitStopTimer>0){t.screen.hitStopTimer=Math.max(0,t.screen.hitStopTimer-e),t.dt=0,t.time+=e*.25;return}const n=t.skills.bulletTime.active?Li(t.skills.bulletTime.timeScale,.1,1):1,i=Li(t.screen.slowMoScale,.1,1),a=n*i,r=e*a;t.dt=r,t.time+=e;const o=t.stage.bgOffset;if(this.combat.update(t,r,this.particles),this.stage.update(t,r,this.particles),t.stage.bgOffset===o&&(t.stage.bgOffset+=t.stage.scrollSpeed*r),this.particles.update(t,Math.max(r,e*.45)),t.input.triggerEmp=!1,t.input.triggerStorm=!1,t.input.triggerBeam=!1,t.stage.pendingUpgrade&&t.phase==="playing"){t.stage.pendingUpgrade=!1;const l=this.combat.rollUpgradeChoices(t,3);if(l.length>0){t.upgradeChoices=l,t.phase="upgrade",this.clearTransientInputs(),t.pushAudio("upgrade_open",1);return}}if(t.phase==="playing"&&(!t.player.alive||t.player.hp<=0)){t.player.alive=!1,t.phase="gameover",this.clearTransientInputs(),t.pushAudio("gameover_jingle",1);return}t.phase==="playing"&&t.stage.stageCompleted&&t.stage.victorySequenceTimer<=0&&(t.stats.stageCleared=!0,t.phase="victory",this.clearTransientInputs(),t.pushAudio("victory_fanfare",1))}updateScreenEffects(e,t){const n=e.screen;n.shakeTime>0&&(n.shakeTime=Math.max(0,n.shakeTime-t),n.shakeTime===0&&(n.shakeIntensity=0)),n.flashAlpha>0&&(n.flashAlpha=Math.max(0,n.flashAlpha-t*2.4)),n.vignetteAlpha>0&&(n.vignetteAlpha=Math.max(0,n.vignetteAlpha-t*1.4)),n.bannerTimer>0&&(n.bannerTimer=Math.max(0,n.bannerTimer-t))}mapClientToGame(e,t){const n=this.canvas.getBoundingClientRect(),i=this.renderer.clientToGame?.(e,t,n);let a,r;if(i)a=i.x,r=i.y;else{const o=this.renderer.getViewportTransform?.();if(o&&o.scale>0)a=(e-n.left-o.offsetX)/o.scale,r=(t-n.top-o.offsetY)/o.scale;else{const l=Math.max(1,n.width),h=Math.max(1,n.height);a=(e-n.left)/l*X,r=(t-n.top)/h*Ce}}return{x:Li(a,16,X-16),y:Li(r,24,Ce-24)}}updateKeyboardMoveVector(){const e=this.ctx.input.keys;let t=0,n=0;if((e.KeyA||e.ArrowLeft)&&(t-=1),(e.KeyD||e.ArrowRight)&&(t+=1),(e.KeyW||e.ArrowUp)&&(n-=1),(e.KeyS||e.ArrowDown)&&(n+=1),t!==0&&n!==0){const i=Math.SQRT1_2;t*=i,n*=i}this.ctx.input.moveX=t,this.ctx.input.moveY=n,(t!==0||n!==0)&&(this.ctx.input.mode="keyboard")}clearTransientInputs(){const e=this.ctx.input;e.pointerDown=!1,e.moveX=0,e.moveY=0,e.keys={},e.triggerEmp=!1,e.triggerStorm=!1,e.triggerBeam=!1,e.triggerPause=!1}bindEvents(){const e=(l,h,c,d)=>{l.addEventListener(h,c,d),this.cleanupListeners.push(()=>l.removeEventListener(h,c,d))},t=(l,h,c)=>{document.addEventListener(l,h,c),this.cleanupListeners.push(()=>document.removeEventListener(l,h,c))},n=(l,h,c)=>{this.canvas.addEventListener(l,h,c),this.cleanupListeners.push(()=>this.canvas.removeEventListener(l,h,c))},i=()=>{this.resizeDebounceId!==null&&window.clearTimeout(this.resizeDebounceId),this.resizeDebounceId=window.setTimeout(()=>{this.resizeDebounceId=null,this.renderer.resize(),this.onViewportResize?.()},100)};if(e(window,"resize",i),window.visualViewport){const l=window.visualViewport;l.addEventListener("resize",i),this.cleanupListeners.push(()=>l.removeEventListener("resize",i))}const a=()=>{this.ctx.phase==="playing"?this.pause():this.clearTransientInputs()};e(window,"blur",a),t("visibilitychange",()=>{document.hidden&&a()}),n("contextmenu",l=>{l.preventDefault()}),n("dragstart",l=>{l.preventDefault()}),n("selectstart",l=>{l.preventDefault()}),e(window,"mousemove",l=>{const h=this.canvas.getBoundingClientRect();if(!(l.clientX>=h.left&&l.clientX<=h.right&&l.clientY>=h.top&&l.clientY<=h.bottom)&&!this.ctx.input.pointerDown&&this.ctx.phase!=="playing")return;const d=this.mapClientToGame(l.clientX,l.clientY);this.ctx.input.mode="pointer",this.ctx.input.isTouch=!1,this.ctx.input.pointerActive=!0,this.ctx.input.pointerX=d.x,this.ctx.input.pointerY=d.y}),n("mousedown",l=>{this.audio.unlock(),l.button===2&&l.preventDefault();const h=this.mapClientToGame(l.clientX,l.clientY);this.ctx.input.mode="pointer",this.ctx.input.isTouch=!1,this.ctx.input.pointerActive=!0,this.ctx.input.pointerX=h.x,this.ctx.input.pointerY=h.y,l.button===0?(this.ctx.input.pointerDown=!0,this.ctx.phase==="playing"&&(this.ctx.input.triggerEmp=!0)):l.button===2&&this.ctx.phase==="playing"&&(this.ctx.input.triggerStorm=!0)}),e(window,"mouseup",l=>{this.audio.unlock(),l.button===0&&(this.ctx.input.pointerDown=!1)}),n("wheel",l=>{if(this.ctx.phase!=="playing")return;l.preventDefault();const h=performance.now();h-this.lastWheelTriggerMs>=fp&&(this.lastWheelTriggerMs=h,this.audio.unlock(),this.ctx.input.triggerBeam=!0)},{passive:!1});const r=l=>{if(l.touches.length===0)return;l.preventDefault(),this.audio.unlock();const h=l.touches[0],c=this.mapClientToGame(h.clientX,h.clientY);this.ctx.input.mode="pointer",this.ctx.input.isTouch=!0,this.ctx.input.pointerActive=!0,this.ctx.input.pointerDown=!0,this.ctx.input.pointerX=c.x,this.ctx.input.pointerY=Li(c.y-up,24,Ce-24)};n("touchstart",r,{passive:!1}),n("touchmove",r,{passive:!1});const o=l=>{this.audio.unlock(),l.touches.length===0&&(this.ctx.input.pointerDown=!1)};n("touchend",o,{passive:!0}),n("touchcancel",o,{passive:!0}),e(window,"keydown",l=>{if(Vh(l.target)||Vh(document.activeElement))return;this.audio.unlock();const h=l.code;if((h==="ArrowUp"||h==="ArrowDown"||h==="ArrowLeft"||h==="ArrowRight"||h==="Space")&&l.preventDefault(),this.ctx.input.keys[h]=!0,h==="KeyW"||h==="KeyS"||h==="KeyA"||h==="KeyD"||h==="ArrowUp"||h==="ArrowDown"||h==="ArrowLeft"||h==="ArrowRight"){this.updateKeyboardMoveVector();return}if(!l.repeat){if(h==="Escape"||h==="KeyP"){this.ctx.input.triggerPause=!0;return}this.ctx.phase==="playing"&&(h==="KeyQ"?this.ctx.input.triggerEmp=!0:h==="KeyE"?this.ctx.input.triggerStorm=!0:(h==="Space"||h==="ShiftLeft"||h==="ShiftRight")&&(this.ctx.input.triggerBeam=!0))}}),e(window,"keyup",l=>{delete this.ctx.input.keys[l.code],this.updateKeyboardMoveVector()})}}const Sn={cyan:{r:56,g:232,b:255},purple:{r:180,g:108,b:255},magenta:{r:255,g:68,b:204},gold:{r:255,g:214,b:92},orange:{r:255,g:132,b:56},emerald:{r:52,g:245,b:154},red:{r:255,g:52,b:96},white:{r:240,g:248,b:255}},gp=64;function gt(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const n=t.getContext("2d");if(!n)throw new Error("Failed to create offscreen 2D canvas for GlowCache");return[t,n]}function to(s){const e=s.trim(),t=e.startsWith("#")?e.slice(1):e;if(t.length===3){const i=parseInt(t[0]+t[0],16),a=parseInt(t[1]+t[1],16),r=parseInt(t[2]+t[2],16);if(!Number.isNaN(i)&&!Number.isNaN(a)&&!Number.isNaN(r))return{r:i,g:a,b:r}}else if(t.length===6){const i=parseInt(t.slice(0,2),16),a=parseInt(t.slice(2,4),16),r=parseInt(t.slice(4,6),16);if(!Number.isNaN(i)&&!Number.isNaN(a)&&!Number.isNaN(r))return{r:i,g:a,b:r}}const n=e.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);return n?{r:Math.min(255,Number(n[1])),g:Math.min(255,Number(n[2])),b:Math.min(255,Number(n[3]))}:Sn.cyan}function ct(s,e){return`rgba(${s.r}, ${s.g}, ${s.b}, ${e})`}function Xh(s,e=64){const[t,n]=gt(e,e),i=e*.5,a=n.createRadialGradient(i,i,0,i,i,i);return a.addColorStop(0,"rgba(255, 255, 255, 0.92)"),a.addColorStop(.18,ct(s,.85)),a.addColorStop(.44,ct(s,.34)),a.addColorStop(.74,ct(s,.09)),a.addColorStop(1,ct(s,0)),n.fillStyle=a,n.fillRect(0,0,e,e),t}function no(s){const[n,i]=gt(256,112),a={r:Math.round(s.r*.28+135*.72),g:Math.round(s.g*.28+168*.72),b:Math.round(s.b*.28+206*.72)},r=[[128,56,118,44,.16],[82,50,76,30,.12],[176,62,78,30,.11]];for(const[o,l,h,c,d]of r){i.save(),i.translate(o,l),i.scale(1,c/h);const u=i.createRadialGradient(0,0,h*.08,0,0,h);u.addColorStop(0,ct(a,d)),u.addColorStop(.5,ct(a,d*.44)),u.addColorStop(1,ct(a,0)),i.fillStyle=u,i.beginPath(),i.arc(0,0,h,0,Math.PI*2),i.fill(),i.restore()}return n}function vp(){const[t,n]=gt(340,92),i=[[170,48,160,30,.42,!1],[112,42,102,22,.34,!0],[228,52,96,20,.3,!1],[152,36,84,15,.24,!0]];for(const[a,r,o,l,h,c]of i){n.save(),n.translate(a,r),n.scale(1,l/o);const d=n.createRadialGradient(0,0,o*.06,0,0,o);c?(d.addColorStop(0,`rgba(232, 238, 246, ${h})`),d.addColorStop(.48,`rgba(176, 202, 232, ${h*.42})`),d.addColorStop(1,"rgba(130, 168, 212, 0)")):(d.addColorStop(0,`rgba(176, 204, 234, ${h})`),d.addColorStop(.55,`rgba(112, 150, 196, ${h*.38})`),d.addColorStop(1,"rgba(92, 128, 178, 0)")),n.fillStyle=d,n.beginPath(),n.arc(0,0,o,0,Math.PI*2),n.fill(),n.restore()}return t}function io(s){const[t,n]=gt(96,96),i=96*.5,a={0:{core:{r:18,g:22,b:30},rim:{r:44,g:50,b:64},highlight:{r:112,g:120,b:136}},1:{core:{r:28,g:32,b:42},rim:{r:62,g:68,b:82},highlight:{r:132,g:138,b:150}},2:{core:{r:22,g:18,b:22},rim:{r:54,g:40,b:38},highlight:{r:126,g:98,b:86}}},r={0:[[0,0,32,.9],[-14,-9,24,.72],[15,-6,22,.68],[-10,13,21,.66],[12,14,23,.7]],1:[[0,2,30,.88],[-16,-4,23,.74],[13,-12,22,.66],[16,10,21,.68],[-7,15,22,.64]],2:[[0,0,31,.92],[-12,-13,22,.72],[16,-3,24,.7],[-14,10,22,.66],[8,15,20,.64]]},o=a[s],l=r[s];for(let c=0;c<l.length;c++){const[d,u,f,p]=l[c],v=i+d,g=i+u,m=n.createRadialGradient(v-f*.22,g-f*.22,f*.08,v,g,f);m.addColorStop(0,ct(o.rim,p*.92)),m.addColorStop(.52,ct(o.core,p*.78)),m.addColorStop(1,ct(o.core,0)),n.fillStyle=m,n.beginPath(),n.arc(v,g,f,0,Math.PI*2),n.fill()}const h=n.createRadialGradient(i-12,i-12,2,i-10,i-10,26);return h.addColorStop(0,ct(o.highlight,.26)),h.addColorStop(.6,ct(o.highlight,.08)),h.addColorStop(1,ct(o.highlight,0)),n.fillStyle=h,n.beginPath(),n.arc(i-10,i-10,26,0,Math.PI*2),n.fill(),t}function yp(){const[e,t]=gt(76,76),n=76*.5,i=t.createRadialGradient(n,n,8,n,n,36);i.addColorStop(0,"rgba(6, 7, 12, 0.96)"),i.addColorStop(.46,"rgba(12, 14, 20, 0.86)"),i.addColorStop(.74,"rgba(20, 20, 26, 0.42)"),i.addColorStop(1,"rgba(12, 14, 20, 0)"),t.fillStyle=i,t.fillRect(0,0,76,76);const a=13;t.beginPath();for(let o=0;o<a;o++){const l=Math.PI*2*o/a,h=18.5+Math.sin(o*4.7)*3.8+Math.cos(o*2.3)*2.2,c=n+Math.cos(l)*h,d=n+Math.sin(l)*h;o===0?t.moveTo(c,d):t.lineTo(c,d)}t.closePath(),t.fillStyle="#090b11",t.fill(),t.lineWidth=1.6,t.strokeStyle="rgba(72, 82, 98, 0.65)",t.stroke(),t.beginPath(),t.arc(n+1,n+1,13.5,0,Math.PI*2),t.fillStyle="#05060a",t.fill(),t.strokeStyle="rgba(148, 162, 182, 0.36)",t.lineWidth=1.1,t.beginPath(),t.arc(n,n,15.5,Math.PI*.9,Math.PI*1.55),t.stroke();const r=[[[0,0],[-6,-4],[-11,-8]],[[1,1],[7,-2],[12,3]],[[-1,2],[-3,8],[2,12]]];t.lineCap="round",t.strokeStyle="rgba(210, 74, 26, 0.58)",t.lineWidth=1.3;for(const o of r){t.beginPath(),t.moveTo(n+o[0][0],n+o[0][1]);for(let l=1;l<o.length;l++)t.lineTo(n+o[l][0],n+o[l][1]);t.stroke()}return e}function Yh(s,e=128){const[t,n]=gt(e,e),i=e*.5,a=n.createRadialGradient(i,i,0,i,i,i);return a.addColorStop(0,ct(s,.76)),a.addColorStop(.26,ct(s,.44)),a.addColorStop(.58,ct(s,.14)),a.addColorStop(1,ct(s,0)),n.fillStyle=a,n.fillRect(0,0,e,e),t}function Sp(){const[e,t]=gt(128,128);t.save(),t.translate(128*.5,128*.5),t.rotate(-.62);const n=t.createLinearGradient(-22,0,22,0);n.addColorStop(0,"rgba(180, 224, 255, 0)"),n.addColorStop(.28,"rgba(204, 234, 255, 0.34)"),n.addColorStop(.5,"rgba(255, 250, 236, 0.94)"),n.addColorStop(.72,"rgba(204, 234, 255, 0.30)"),n.addColorStop(1,"rgba(180, 224, 255, 0)"),t.fillStyle=n,t.fillRect(-22,-128,44,256);const i=t.createLinearGradient(16,0,30,0);return i.addColorStop(0,"rgba(255, 245, 224, 0)"),i.addColorStop(.5,"rgba(255, 244, 218, 0.46)"),i.addColorStop(1,"rgba(255, 245, 224, 0)"),t.fillStyle=i,t.fillRect(16,-128,14,256),t.restore(),e}function _p(){const[t,n]=gt(180,320),i=n.createRadialGradient(180*.5,320*.48,180*.48,180*.5,320*.5,320*.64);return i.addColorStop(0,"rgba(4, 9, 20, 0)"),i.addColorStop(.68,"rgba(4, 9, 20, 0)"),i.addColorStop(.88,"rgba(4, 9, 20, 0.08)"),i.addColorStop(1,"rgba(4, 9, 20, 0.19)"),n.fillStyle=i,n.fillRect(0,0,180,320),t}function Mp(){const[e,t]=gt(160,160),n=t.createRadialGradient(0,0,4,8,8,160);return n.addColorStop(0,"rgba(255, 244, 214, 0.24)"),n.addColorStop(.42,"rgba(255, 232, 190, 0.09)"),n.addColorStop(1,"rgba(255, 224, 175, 0)"),t.fillStyle=n,t.fillRect(0,0,160,160),e}function qh(s){const[n,i]=gt(4,96),a=s?"176, 226, 255":"196, 214, 245",r=i.createLinearGradient(0,0,0,96);return r.addColorStop(0,`rgba(${a}, 0)`),r.addColorStop(.5,`rgba(${a}, 0.85)`),r.addColorStop(1,`rgba(${a}, 0)`),i.fillStyle=r,i.fillRect(1,0,2,96),n}function xp(){const[t,n]=gt(180,320),i=n.createRadialGradient(180*.5,320*.45,180*.42,180*.5,320*.5,320*.64);return i.addColorStop(0,"rgba(255, 48, 152, 0)"),i.addColorStop(.65,"rgba(255, 48, 152, 0)"),i.addColorStop(1,"rgba(255, 48, 152, 0.30)"),n.fillStyle=i,n.fillRect(0,0,180,320),t}function bp(){const[t,n]=gt(180,320),i=n.createRadialGradient(180*.5,320*.5,180*.34,180*.5,320*.5,320*.64);return i.addColorStop(0,"rgba(18, 140, 225, 0)"),i.addColorStop(.66,"rgba(18, 92, 168, 0.16)"),i.addColorStop(1,"rgba(24, 185, 245, 0.46)"),n.fillStyle=i,n.fillRect(0,0,180,320),t}function wp(){const[e,t]=gt(160,160),n=160*.5,i=n-4,a=t.createRadialGradient(n,n,i*.68,n,n,i);return a.addColorStop(0,"rgba(56, 232, 255, 0)"),a.addColorStop(.76,"rgba(56, 232, 255, 0.22)"),a.addColorStop(.95,"rgba(180, 250, 255, 0.68)"),a.addColorStop(1,"rgba(56, 232, 255, 0)"),t.fillStyle=a,t.beginPath(),t.arc(n,n,i,0,Math.PI*2),t.fill(),t.strokeStyle="#38e8ff",t.lineWidth=3.2,t.beginPath(),t.arc(n,n,i-2,0,Math.PI*2),t.stroke(),t.strokeStyle="#ffffff",t.lineWidth=1.4,t.beginPath(),t.arc(n,n,i-2,0,Math.PI*2),t.stroke(),e}function Tp(){const[t,n]=gt(64,4),i=n.createLinearGradient(0,0,64,0);return i.addColorStop(0,"rgba(180, 108, 255, 0)"),i.addColorStop(.24,"rgba(148, 96, 255, 0.36)"),i.addColorStop(.46,"rgba(232, 132, 255, 0.72)"),i.addColorStop(.5,"rgba(255, 255, 255, 0.96)"),i.addColorStop(.54,"rgba(232, 132, 255, 0.72)"),i.addColorStop(.76,"rgba(148, 96, 255, 0.36)"),i.addColorStop(1,"rgba(180, 108, 255, 0)"),n.fillStyle=i,n.fillRect(0,0,64,4),t}function Ep(){const[t,n]=gt(128,4),i=n.createLinearGradient(0,0,128,0);return i.addColorStop(0,"rgba(36, 208, 255, 0)"),i.addColorStop(.16,"rgba(42, 214, 255, 0.34)"),i.addColorStop(.32,"rgba(138, 92, 255, 0.68)"),i.addColorStop(.41,"rgba(218, 248, 255, 0.92)"),i.addColorStop(.46,"rgba(255, 255, 255, 1)"),i.addColorStop(.54,"rgba(255, 255, 255, 1)"),i.addColorStop(.59,"rgba(218, 248, 255, 0.92)"),i.addColorStop(.68,"rgba(138, 92, 255, 0.68)"),i.addColorStop(.84,"rgba(42, 214, 255, 0.34)"),i.addColorStop(1,"rgba(36, 208, 255, 0)"),n.fillStyle=i,n.fillRect(0,0,128,4),t}function Ap(s){const[t,n]=gt(48,48),i=48*.5,a=11.5,r=n.createRadialGradient(i,i,a*.7,i,i,i);return r.addColorStop(0,ct(s,.58)),r.addColorStop(.52,ct(s,.22)),r.addColorStop(1,ct(s,0)),n.fillStyle=r,n.fillRect(0,0,48,48),n.fillStyle="rgba(28, 4, 20, 0.92)",n.beginPath(),n.arc(i,i,a+2.4,0,Math.PI*2),n.fill(),n.fillStyle=ct(s,1),n.beginPath(),n.arc(i,i,a,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(i,i,a*.54,0,Math.PI*2),n.fill(),t}function Cp(){const[t,n]=gt(128,128),i=64,a=n.createRadialGradient(i,i,8,i,i,58);return a.addColorStop(0,"rgba(3, 6, 18, 0.92)"),a.addColorStop(.45,"rgba(3, 6, 18, 0.62)"),a.addColorStop(.76,"rgba(3, 6, 18, 0.22)"),a.addColorStop(1,"rgba(3, 6, 18, 0)"),n.fillStyle=a,n.fillRect(0,0,128,128),t}function $h(s){const e=s?30:24,t=s?78:64,[n,i]=gt(e,t),a=e*.5,r=t*.5,o=s?Sn.gold:Sn.cyan;i.save(),i.translate(a,r),i.scale(.36,1);const l=i.createRadialGradient(0,0,1,0,0,t*.46);l.addColorStop(0,ct(o,.72)),l.addColorStop(.42,ct(Sn.cyan,.3)),l.addColorStop(1,ct(Sn.cyan,0)),i.fillStyle=l,i.beginPath(),i.arc(0,0,t*.46,0,Math.PI*2),i.fill(),i.restore();const h=i.createLinearGradient(0,5,0,t-5);h.addColorStop(0,"#ffffff"),h.addColorStop(.24,s?"#ffe68c":"#8ef4ff"),h.addColorStop(.68,s?"#38dcff":"#1bb8ff"),h.addColorStop(1,"rgba(27, 184, 255, 0)"),i.fillStyle=h,i.beginPath(),i.moveTo(a,5),i.quadraticCurveTo(a+e*.18,r-6,a+e*.1,t-9),i.lineTo(a,t-3),i.lineTo(a-e*.1,t-9),i.quadraticCurveTo(a-e*.18,r-6,a,5),i.closePath(),i.fill();const c=i.createLinearGradient(0,9,0,t-16);return c.addColorStop(0,"rgba(255, 255, 255, 1)"),c.addColorStop(.65,"rgba(235, 252, 255, 0.85)"),c.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=c,i.beginPath(),i.ellipse(a,r-5,e*.072,t*.28,0,0,Math.PI*2),i.fill(),n}function Rp(){const[e,t]=gt(40,40),n=40*.5,i=t.createRadialGradient(n,n,1,n,n,n);return i.addColorStop(0,"rgba(255, 255, 245, 0.96)"),i.addColorStop(.24,"rgba(255, 214, 102, 0.78)"),i.addColorStop(.55,"rgba(255, 108, 42, 0.34)"),i.addColorStop(1,"rgba(255, 72, 24, 0)"),t.fillStyle=i,t.fillRect(0,0,40,40),e}function qd(){const[e,t]=gt(40,40),n=40*.5,i=14.5,a=5.4;t.fillStyle="rgba(4, 34, 24, 0.45)",t.beginPath(),t.arc(n,n+1.5,11,0,Math.PI*2),t.fill();const r=(l,h)=>{t.beginPath();for(let c=0;c<8;c++){const d=Math.PI*.25*c-Math.PI*.5,u=c%2===0?l:h,f=n+Math.cos(d)*u,p=n+Math.sin(d)*u;c===0?t.moveTo(f,p):t.lineTo(f,p)}t.closePath()};r(i,a),t.lineJoin="round",t.lineWidth=4.2,t.strokeStyle="#065f46",t.stroke();const o=t.createLinearGradient(n-i,n-i,n+i,n+i);return o.addColorStop(0,"#9effcf"),o.addColorStop(.45,"#34f59a"),o.addColorStop(1,"#10b981"),t.fillStyle=o,t.fill(),r(i*.58,a*.58),t.fillStyle="rgba(236, 255, 246, 0.92)",t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.arc(n,n,2.3,0,Math.PI*2),t.fill(),e}function Pp(s){if(s==="emerald")return qd();const e=40,[t,n]=gt(e,e),i=e*.5,a=Sn[s],r=n.createRadialGradient(i,i,2,i,i,i*.88);return r.addColorStop(0,ct(a,.45)),r.addColorStop(.55,ct(a,.14)),r.addColorStop(1,ct(a,0)),n.fillStyle=r,n.fillRect(0,0,e,e),n.beginPath(),n.moveTo(i,7),n.lineTo(e-9,i),n.lineTo(i,e-7),n.lineTo(9,i),n.closePath(),n.lineWidth=2.8,n.strokeStyle="rgba(8, 22, 46, 0.9)",n.stroke(),n.fillStyle=ct(a,.95),n.fill(),n.fillStyle="rgba(255, 255, 255, 0.92)",n.beginPath(),n.moveTo(i,10.5),n.lineTo(i+5.5,i-.5),n.lineTo(i,i+3.5),n.lineTo(i-5.5,i-.5),n.closePath(),n.fill(),t}function Kh(s){const[t,n]=gt(96,96),i=96*.5,a=Sn[s],r=n.createRadialGradient(i,i,i*.56,i,i,i);return r.addColorStop(0,ct(a,0)),r.addColorStop(.55,ct(a,.4)),r.addColorStop(.75,"rgba(255, 255, 255, 0.92)"),r.addColorStop(.86,ct(a,.46)),r.addColorStop(1,ct(a,0)),n.fillStyle=r,n.beginPath(),n.arc(i,i,i,0,Math.PI*2),n.fill(),t}function Lp(){const[t,n]=gt(32,76),i=32*.5,a=n.createLinearGradient(0,4,0,76);a.addColorStop(0,"rgba(255, 255, 255, 0.96)"),a.addColorStop(.22,"rgba(110, 245, 255, 0.90)"),a.addColorStop(.58,"rgba(46, 152, 255, 0.48)"),a.addColorStop(1,"rgba(56, 108, 255, 0)"),n.fillStyle=a,n.beginPath(),n.moveTo(i-8.5,4),n.quadraticCurveTo(i-10,76*.45,i,76),n.quadraticCurveTo(i+10,76*.45,i+8.5,4),n.closePath(),n.fill();const r=n.createLinearGradient(0,4,0,76*.65);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.55,"rgba(186, 252, 255, 0.85)"),r.addColorStop(1,"rgba(120, 232, 255, 0)"),n.fillStyle=r,n.beginPath(),n.moveTo(i-4.2,4),n.quadraticCurveTo(i-4.8,76*.34,i,76*.65),n.quadraticCurveTo(i+4.8,76*.34,i+4.2,4),n.closePath(),n.fill(),t}function Dp(){const[t,n]=gt(28,64),i=28*.5,a=n.createLinearGradient(0,60,0,2);a.addColorStop(0,"rgba(255, 248, 224, 0.96)"),a.addColorStop(.24,"rgba(255, 118, 62, 0.92)"),a.addColorStop(.58,"rgba(255, 46, 132, 0.55)"),a.addColorStop(1,"rgba(220, 24, 110, 0)"),n.fillStyle=a,n.beginPath(),n.moveTo(i-7.5,60),n.quadraticCurveTo(i-9.5,64*.55,i,2),n.quadraticCurveTo(i+9.5,64*.55,i+7.5,60),n.closePath(),n.fill();const r=n.createLinearGradient(0,60,0,64*.34);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.55,"rgba(255, 212, 134, 0.88)"),r.addColorStop(1,"rgba(255, 110, 62, 0)"),n.fillStyle=r,n.beginPath(),n.moveTo(i-3.6,60),n.quadraticCurveTo(i-4.2,64*.65,i,64*.34),n.quadraticCurveTo(i+4.2,64*.65,i+3.6,60),n.closePath(),n.fill(),t}function Ip(){const[e,t]=gt(44,44),n=44*.5,i=t.createRadialGradient(n,n,4,n,n,n);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.32,"rgba(84, 244, 255, 0.88)"),i.addColorStop(.58,"rgba(255, 224, 108, 0.38)"),i.addColorStop(1,"rgba(56, 232, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,44,44),t.strokeStyle="rgba(255, 236, 130, 0.95)",t.lineWidth=1.8,t.beginPath(),t.arc(n,n,7,0,Math.PI*2),t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.arc(n,n,4.2,0,Math.PI*2),t.fill(),e}function kp(){const[e,t]=gt(144,144),n=144*.5,i=56,a=t.createRadialGradient(n,n,i*.55,n,n,i+12);a.addColorStop(0,"rgba(56, 232, 255, 0.02)"),a.addColorStop(.7,"rgba(56, 232, 255, 0.14)"),a.addColorStop(.86,"rgba(140, 248, 255, 0.62)"),a.addColorStop(.95,"rgba(56, 232, 255, 0.22)"),a.addColorStop(1,"rgba(56, 232, 255, 0)"),t.fillStyle=a,t.beginPath(),t.arc(n,n,i+12,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(132, 245, 255, 0.78)",t.lineWidth=1.9,t.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r-Math.PI/6,l=n+Math.cos(o)*i,h=n+Math.sin(o)*i;r===0?t.moveTo(l,h):t.lineTo(l,h)}t.closePath(),t.stroke(),t.strokeStyle="rgba(84, 224, 255, 0.30)",t.lineWidth=1.1,t.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r-Math.PI/6,l=n+Math.cos(o)*(i-9),h=n+Math.sin(o)*(i-9);r===0?t.moveTo(l,h):t.lineTo(l,h)}return t.closePath(),t.stroke(),e}class Np{orbs=new Map;hexOrbs=new Map;dynamicLights=new Map;hexDynamicLights=new Map;enemyOrbBullets=new Map;rings=new Map;gems=new Map;clouds=new Map;smokePuffs;whiteSilhouettes=new WeakMap;wingGlintFrames=new WeakMap;plasmaBolt;plasmaBoltOverloaded;missileFlare;engineFlame;enemyEngineFlame;hitboxCore;hexShield;scoreStarEmblem;aircraftShadow;foregroundWisp;scorchCrater;wingGlint;cinematicVignette;warmSunGrade;speedStreakCyan;speedStreakSlate;bossEdgeGlow;bulletTimeVignette;empWaveRing;playerLaserStrip;orbitalBeamStrip;constructor(){Object.keys(Sn).forEach(e=>{this.orbs.set(e,Xh(Sn[e],64)),this.dynamicLights.set(e,Yh(Sn[e],128))}),["red","cyan","gold","magenta","purple","white"].forEach(e=>{this.rings.set(e,Kh(e))}),this.scoreStarEmblem=qd(),this.gems.set("emerald",this.scoreStarEmblem),["gold","cyan","magenta"].forEach(e=>{this.gems.set(e,Pp(e))}),this.clouds.set("cyan",no(Sn.cyan)),this.clouds.set("purple",no(Sn.purple)),this.clouds.set("magenta",no(Sn.magenta)),this.smokePuffs=[io(0),io(1),io(2)],this.plasmaBolt=$h(!1),this.plasmaBoltOverloaded=$h(!0),this.missileFlare=Rp(),this.engineFlame=Lp(),this.enemyEngineFlame=Dp(),this.hitboxCore=Ip(),this.hexShield=kp(),this.aircraftShadow=Cp(),this.foregroundWisp=vp(),this.scorchCrater=yp(),this.wingGlint=Sp(),this.cinematicVignette=_p(),this.warmSunGrade=Mp(),this.speedStreakCyan=qh(!0),this.speedStreakSlate=qh(!1),this.bossEdgeGlow=xp(),this.bulletTimeVignette=bp(),this.empWaveRing=wp(),this.playerLaserStrip=Tp(),this.orbitalBeamStrip=Ep()}getGlowOrb(e){return this.orbs.get(e)??this.orbs.get("cyan")}getGlowOrbByColor(e){const t=e.trim().toLowerCase(),n=this.hexOrbs.get(t);if(n)return n;if(this.hexOrbs.size>=gp){const a=this.hexOrbs.keys().next().value;a!==void 0&&this.hexOrbs.delete(a)}const i=Xh(to(t),64);return this.hexOrbs.set(t,i),i}getWarningRing(e){const t=this.rings.get(e);if(t)return t;const n=Kh(e);return this.rings.set(e,n),n}getEnergyGem(e){return this.gems.get(e)??this.gems.get("cyan")}getScoreStarEmblem(){return this.scoreStarEmblem}getAircraftShadow(){return this.aircraftShadow}getForegroundWisp(){return this.foregroundWisp}getSmokePuff(e){const t=Math.abs(Math.floor(e))%3;return this.smokePuffs[t]}getScorchCrater(){return this.scorchCrater}getWingGlint(){return this.wingGlint}getCinematicVignette(){return this.cinematicVignette}getWarmSunGrade(){return this.warmSunGrade}getSpeedStreak(e){return e?this.speedStreakCyan:this.speedStreakSlate}getBossEdgeGlow(){return this.bossEdgeGlow}getBulletTimeVignette(){return this.bulletTimeVignette}getEmpWaveRing(){return this.empWaveRing}getPlayerLaserStrip(){return this.playerLaserStrip}getOrbitalBeamStrip(){return this.orbitalBeamStrip}getEnemyBulletOrb(e){const t=e.trim().toLowerCase(),n=this.enemyOrbBullets.get(t);if(n)return n;if(this.enemyOrbBullets.size>=24){const a=this.enemyOrbBullets.keys().next().value;a!==void 0&&this.enemyOrbBullets.delete(a)}const i=Ap(to(t));return this.enemyOrbBullets.set(t,i),i}getWingGlintFrames(e){const t=this.wingGlintFrames.get(e);if(t)return t;const n=e instanceof HTMLImageElement?e.naturalWidth:e.width,i=e instanceof HTMLImageElement?e.naturalHeight:e.height;if(n<=0||i<=0)return null;const a=7,r=96,o=96,l=[];for(let h=0;h<a;h++){const c=h/(a-1)*2-1,[d,u]=gt(r,o);u.drawImage(e,0,0,r,o),u.globalCompositeOperation="source-in";const f=-c*(r*.3)-r*.04,p=-c*(o*.12);u.drawImage(this.wingGlint,f-r*.22,p-o*.22,r*1.44,o*1.44),u.globalCompositeOperation="source-over",l.push(d)}return this.wingGlintFrames.set(e,l),l}getDynamicLight(e){return this.dynamicLights.get(e)??this.dynamicLights.get("orange")}getDynamicLightByColor(e){const t=e.trim().toLowerCase(),n=this.hexDynamicLights.get(t);if(n)return n;if(this.hexDynamicLights.size>=32){const a=this.hexDynamicLights.keys().next().value;a!==void 0&&this.hexDynamicLights.delete(a)}const i=Yh(to(t),128);return this.hexDynamicLights.set(t,i),i}getCloud(e){return this.clouds.get(e)??this.clouds.get("cyan")}getPlasmaBolt(e=!1){return e?this.plasmaBoltOverloaded:this.plasmaBolt}getMissileFlare(){return this.missileFlare}getEngineFlame(){return this.engineFlame}getEnemyEngineFlame(){return this.enemyEngineFlame}getHitboxCore(){return this.hitboxCore}getHexShield(){return this.hexShield}getWhiteSilhouette(e){const t=this.whiteSilhouettes.get(e);if(t)return t;const n=e instanceof HTMLImageElement?e.naturalWidth:e.width,i=e instanceof HTMLImageElement?e.naturalHeight:e.height;if(n<=0||i<=0)return null;const[a,r]=gt(n,i);return r.drawImage(e,0,0,n,i),r.globalCompositeOperation="source-in",r.fillStyle="#ffffff",r.fillRect(0,0,n,i),r.globalCompositeOperation="source-over",this.whiteSilhouettes.set(e,a),a}}let so=null;function Jo(){return so||(so=new Np),so}const Ss={high:{tier:"high",dprCap:2,maxParticles:260,maxSmoke:44,maxDynamicLights:5,speedLineCount:14,foregroundWisps:!0,shadows:!0,backdropBlur:!0},medium:{tier:"medium",dprCap:1.75,maxParticles:170,maxSmoke:28,maxDynamicLights:3,speedLineCount:10,foregroundWisps:!0,shadows:!0,backdropBlur:!0},low:{tier:"low",dprCap:1.25,maxParticles:100,maxSmoke:16,maxDynamicLights:1,speedLineCount:6,foregroundWisps:!1,shadows:!1,backdropBlur:!1}},$d="neon_sky_quality_pref_v1",La=120,Up=19,Fp=2,Bp=12,Op=10;function Jh(){if(typeof window>"u"||typeof navigator>"u")return"high";const s=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,e=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||""),t=Math.min(window.innerWidth||1280,window.innerHeight||800)<=560;if(!(s||e||t))return"high";const i=typeof navigator.hardwareConcurrency=="number"?navigator.hardwareConcurrency:4,a=navigator,r=typeof a.deviceMemory=="number"?a.deviceMemory:null,o=window.devicePixelRatio||1,l=(window.screen?.width||window.innerWidth||390)*(window.screen?.height||window.innerHeight||844)*o*o;return i<=4&&(r===null||r<=4)||r!==null&&r<=3||l>35e5&&i<=6&&r!==null&&r<=4?"low":"medium"}function Gp(){if(typeof window>"u")return"auto";try{const s=window.localStorage.getItem($d);if(s==="auto"||s==="high"||s==="medium"||s==="low")return s}catch{}return"auto"}function zp(s){if(!(typeof window>"u"))try{window.localStorage.setItem($d,s)}catch{}}function Zh(s){switch(s){case"auto":return"自动";case"high":return"高";case"medium":return"中";case"low":return"低"}}class Hp{preference;activeTier;listeners=[];frameWindow=new Float64Array(La);windowIdx=0;windowCount=0;windowSum=0;overBudgetSec=0;underBudgetSec=0;constructor(e){this.preference=e??Gp(),this.activeTier=this.preference==="auto"?Jh():this.preference,this.applyDomAttribute()}getPreference(){return this.preference}getTier(){return this.activeTier}getProfile(){return Ss[this.activeTier]}getDebugLabel(e="2d"){const t=this.preference==="auto"?"auto":"fixed";return`${this.activeTier} (${t}/${e})`}setPreference(e){this.preference=e,zp(e),this.resetAutoCounters();const t=e==="auto"?Jh():e,n=t!==this.activeTier;this.activeTier=t,this.applyDomAttribute(),n?this.emitChange():this.emitChange()}cyclePreference(){const e=["auto","high","medium","low"],t=e.indexOf(this.preference),n=e[(t+1)%e.length];return this.setPreference(n),n}onChange(e){return this.listeners.push(e),()=>{const t=this.listeners.indexOf(e);t>=0&&this.listeners.splice(t,1)}}recordFrame(e){if(!Number.isFinite(e)||e<=0||e>250||(this.windowCount===La?this.windowSum-=this.frameWindow[this.windowIdx]:this.windowCount++,this.frameWindow[this.windowIdx]=e,this.windowSum+=e,this.windowIdx=(this.windowIdx+1)%La,this.preference!=="auto"||this.windowCount<La))return;const t=this.windowSum/this.windowCount,n=e/1e3;t>Up?(this.overBudgetSec+=n,this.underBudgetSec=0,this.overBudgetSec>=Fp&&this.stepDown()):t<Bp?(this.underBudgetSec+=n,this.overBudgetSec=0,this.underBudgetSec>=Op&&this.stepUp()):(this.overBudgetSec=Math.max(0,this.overBudgetSec-n*.5),this.underBudgetSec=Math.max(0,this.underBudgetSec-n*.5))}stepDown(){const e=this.activeTier==="high"?"medium":(this.activeTier==="medium","low");this.resetAutoCounters(),e!==this.activeTier&&(this.activeTier=e,this.applyDomAttribute(),this.emitChange())}stepUp(){const e=this.activeTier==="low"?"medium":(this.activeTier==="medium","high");this.resetAutoCounters(),e!==this.activeTier&&(this.activeTier=e,this.applyDomAttribute(),this.emitChange())}resetAutoCounters(){this.windowIdx=0,this.windowCount=0,this.windowSum=0,this.overBudgetSec=0,this.underBudgetSec=0}applyDomAttribute(){typeof document<"u"&&document.documentElement&&(document.documentElement.dataset.quality=this.activeTier)}emitChange(){const e=this.getProfile();for(let t=0;t<this.listeners.length;t++)this.listeners[t](e,this.preference)}}const Wp=24,ao=32,ks=new Float32Array(20),Ns=new Float32Array(20);function nn(s,e,t){return s<e?e:s>t?t:s}class Vp{glowCache;dynamicLights=[];maxParticles=Ss.high.maxParticles;maxSmokeActive=Ss.high.maxSmoke;maxDynamicLights=Ss.high.maxDynamicLights;constructor(e,t){this.glowCache=e??Jo(),t&&this.setQualityProfile(t)}setQualityProfile(e){this.maxParticles=e.maxParticles,this.maxSmokeActive=e.maxSmoke,this.maxDynamicLights=e.maxDynamicLights,this.dynamicLights.length>this.maxDynamicLights&&(this.dynamicLights.length=this.maxDynamicLights)}pushDynamicLight(e,t,n,i,a,r){if(!(this.maxDynamicLights<=0)){if(this.dynamicLights.length>=this.maxDynamicLights){let o=0,l=Number.POSITIVE_INFINITY;for(let h=0;h<this.dynamicLights.length;h++)this.dynamicLights[h].life<l&&(l=this.dynamicLights[h].life,o=h);this.dynamicLights.splice(o,1)}this.dynamicLights.push({x:e,y:t,radius:n,color:i,intensity:a,baseIntensity:a,life:r,maxLife:Math.max(.05,r)})}}getDynamicLights(){return this.dynamicLights}ensureParticleSlot(e,t){const n=e.particles;if(t==="smoke"){let r=0,o=-1,l=Number.POSITIVE_INFINITY;for(let h=0;h<n.length;h++){const c=n[h];if(!c.active||c.kind!=="smoke")continue;r++;const d=c.maxLife>0?c.life/c.maxLife:0;d<l&&(l=d,o=h)}if(r>=this.maxSmokeActive&&o>=0)return n[o]}if(n.length<this.maxParticles){const r={active:!0,kind:"spark",x:0,y:0,vx:0,vy:0,size:4,endSize:0,color:"#38e8ff",alpha:1,life:.4,maxLife:.4,rotation:0,vr:0,additive:!0};return n.push(r),r}let i=0,a=Number.POSITIVE_INFINITY;for(let r=0;r<n.length;r++){const o=n[r];if(!o.active){i=r;break}const l=o.maxLife>0?o.life/o.maxLife:0;l<a&&(a=l,i=r)}return n[i]}spawn(e,t){const n=this.ensureParticleSlot(e,t.kind),i=Math.max(.04,t.life??.32);n.active=!0,n.kind=t.kind,n.x=t.x,n.y=t.y,n.prevX=t.x,n.prevY=t.y,n.vx=t.vx??0,n.vy=t.vy??0,n.size=t.size??8,n.endSize=t.endSize??(t.kind==="ring"?(t.size??10)*3:0),n.color=t.color??"#38e8ff",n.alpha=t.alpha??1,n.life=i,n.maxLife=i,n.rotation=t.rotation??Math.random()*Math.PI*2,n.vr=t.vr??0,n.additive=t.additive??(t.kind!=="smoke"&&t.kind!=="debris")}spawnExplosion(e,t,n,i=1,a="#ff6b4a"){const r=nn(i,.35,3);this.pushDynamicLight(t,n,Math.min(230,82+86*r),a==="#ffffff"?"#ffe8c2":"#ff9848",nn(.28+.22*r,.24,.68),.15+.07*r),this.spawn(e,{kind:"glow",x:t,y:n,size:20*r,endSize:3*r,color:"#fffbe6",alpha:.88,life:.075+.025*r,additive:!0}),this.spawn(e,{kind:"glow",x:t,y:n,size:16*r,endSize:38*r,color:a,alpha:.6,life:.17+.05*r,additive:!0}),this.spawn(e,{kind:"ring",x:t,y:n,size:8*r,endSize:44*r,color:a,alpha:.66,life:.2+.04*r,additive:!0});const o=nn(Math.round(3+2*r),3,8),l=["#181c26","#222836","#2a2024"];for(let u=0;u<o;u++){const f=Math.PI*2*u/o+(Math.random()-.5)*.65,p=(18+Math.random()*48)*r,v=(14+Math.random()*11)*r;this.spawn(e,{kind:"smoke",x:t+Math.cos(f)*6*r,y:n+Math.sin(f)*6*r,vx:Math.cos(f)*p,vy:Math.sin(f)*p+16,size:v,endSize:Math.min(72,v*(1.95+Math.random()*.45)),color:l[u%3],alpha:.72,life:.4+Math.random()*.28,rotation:Math.random()*Math.PI*2,vr:(Math.random()-.5)*3.8,additive:!1})}const h=nn(Math.round(5+4.5*r),5,16);for(let u=0;u<h;u++){const f=Math.PI*2*u/h+(Math.random()-.5)*.48,p=(115+Math.random()*195)*Math.sqrt(r);this.spawn(e,{kind:"spark",x:t+Math.cos(f)*4*r,y:n+Math.sin(f)*4*r,vx:Math.cos(f)*p,vy:Math.sin(f)*p,size:(3+Math.random()*3)*Math.sqrt(r),endSize:.7,color:u%4===0?"#ffe7a6":u%2===0?"#ff6a2b":"#ffa242",alpha:.9,life:.19+Math.random()*.2,rotation:f,additive:!0})}const c=nn(Math.round(3+3*r),3,12),d=["#1d2433","#2d374a","#424f66"];for(let u=0;u<c;u++){const f=Math.random()*Math.PI*2,p=(52+Math.random()*135)*Math.sqrt(r);this.spawn(e,{kind:"debris",x:t+(Math.random()-.5)*12*r,y:n+(Math.random()-.5)*12*r,vx:Math.cos(f)*p,vy:Math.sin(f)*p+24,size:(3.8+Math.random()*4.6)*Math.sqrt(r),endSize:1.5,color:d[u%d.length],alpha:.98,life:.4+Math.random()*.34,rotation:Math.random()*Math.PI*2,vr:(Math.random()<.5?-1:1)*(8+Math.random()*14),additive:!1})}}spawnHitSpark(e,t,n,i="#38e8ff",a=4){const r=nn(Math.round(a),1,8);this.spawn(e,{kind:"glow",x:t,y:n,size:11,endSize:2,color:"#ffffff",alpha:.65,life:.07,additive:!0});for(let o=0;o<r;o++){const l=Math.random()*Math.PI*2,h=65+Math.random()*135;this.spawn(e,{kind:"spark",x:t,y:n,vx:Math.cos(l)*h,vy:Math.sin(l)*h,size:2.6+Math.random()*2.4,endSize:.7,color:o===0?"#ffffff":i,alpha:.82,life:.11+Math.random()*.1,rotation:l,additive:!0})}}spawnBulletClearBurst(e,t,n,i="#38e8ff"){this.spawn(e,{kind:"ring",x:t,y:n,size:5,endSize:20,color:i,alpha:.65,life:.16,additive:!0});for(let a=0;a<2;a++){const r=Math.random()*Math.PI*2,o=40+Math.random()*55;this.spawn(e,{kind:"spark",x:t,y:n,vx:Math.cos(r)*o,vy:Math.sin(r)*o-16,size:2.6+Math.random()*1.8,endSize:.6,color:a===0?"#e6fbff":i,alpha:.78,life:.15+Math.random()*.08,rotation:r,additive:!0})}}spawnThrusterTrail(e,t,n,i="#38e8ff"){this.spawn(e,{kind:"trail",x:t+(Math.random()-.5)*3.5,y:n,vx:(Math.random()-.5)*14,vy:135+Math.random()*70,size:4.2+Math.random()*3,endSize:.8,color:i,alpha:.56,life:.12+Math.random()*.07,additive:!0})}spawnUpgradeRing(e,t,n,i="#34f59a"){this.spawn(e,{kind:"ring",x:t,y:n,size:14,endSize:96,color:i,alpha:.85,life:.38,additive:!0}),this.spawn(e,{kind:"ring",x:t,y:n,size:22,endSize:68,color:"#ffffff",alpha:.72,life:.28,additive:!0});for(let a=0;a<8;a++){const r=Math.PI*2*a/8,o=85+Math.random()*65;this.spawn(e,{kind:"spark",x:t,y:n,vx:Math.cos(r)*o,vy:Math.sin(r)*o,size:4,endSize:.8,color:a%2===0?i:"#d8ffec",alpha:.85,life:.26+Math.random()*.12,rotation:r,additive:!0})}}spawnLightning(e,t,n,i,a,r="#74f5ff",o=2.4,l=.16){e.lightningArcs.length>=Wp&&e.lightningArcs.shift(),e.lightningArcs.push({x1:t,y1:n,x2:i,y2:a,color:r,life:l,maxLife:l,width:o})}spawnFloatingText(e,t,n,i,a="#ffe074",r=16,o=!0){e.floatingTexts.length>=ao&&e.floatingTexts.shift(),e.floatingTexts.push({id:e.allocId(),x:t,y:n,vy:-54,text:i,color:a,size:r,life:.82,maxLife:.82,bold:o})}update(e,t){if(t<=0)return;const n=e.particles;let i=0;for(let c=0;c<n.length;c++){const d=n[c];if(d.active){if(d.life-=t,d.life<=0){d.active=!1;continue}if(d.prevX=d.x,d.prevY=d.y,d.x+=d.vx*t,d.y+=d.vy*t,d.rotation+=d.vr*t,d.kind==="spark"){const u=Math.pow(.14,t);d.vx*=u,d.vy*=u}else if(d.kind==="debris"){const u=Math.pow(.26,t);d.vx*=u,d.vy*=u,d.vy+=125*t}else if(d.kind==="smoke"){const u=Math.pow(.28,t);d.vx*=u,d.vy*=u,d.vy+=18*t}n[i++]=d}}n.length=i;const a=e.lightningArcs;let r=0;for(let c=0;c<a.length;c++){const d=a[c];d.life-=t,d.life>0&&(a[r++]=d)}a.length=r;const o=e.floatingTexts;o.length>ao&&o.splice(0,o.length-ao);let l=0;for(let c=0;c<o.length;c++){const d=o[c];d.life-=t,!(d.life<=0)&&(d.y+=d.vy*t,d.vy*=Math.pow(.28,t),o[l++]=d)}o.length=l;let h=0;for(let c=0;c<this.dynamicLights.length;c++){const d=this.dynamicLights[c];if(d.life-=t,d.life<=0)continue;const u=nn(d.life/d.maxLife,0,1);d.intensity=d.baseIntensity*u*u,this.dynamicLights[h++]=d}this.dynamicLights.length=h}renderEffects(e,t){const n=t.particles,i=t.renderAlpha??1;e.save(),e.globalCompositeOperation="source-over";for(let a=0;a<n.length;a++){const r=n[a];!r.active||r.additive||this.drawSingleParticle(e,r,i)}e.restore(),e.save(),e.globalCompositeOperation="lighter";for(let a=0;a<n.length;a++){const r=n[a];!r.active||!r.additive||this.drawSingleParticle(e,r,i)}t.lightningArcs.length>0&&this.renderLightningArcs(e,t),e.restore()}render(e,t){this.renderEffects(e,t),t.floatingTexts.length>0&&this.renderFloatingTexts(e,t)}drawSingleParticle(e,t,n){const i=1-nn(t.life/Math.max(.001,t.maxLife),0,1),a=t.size+(t.endSize-t.size)*i;if(a<=.3)return;const r=t.kind==="ring"?(1-i)*(1-i):1-i,o=nn(t.alpha*r,0,1);if(o<=.01)return;const l=t.prevX!==void 0?t.prevX+(t.x-t.prevX)*n:t.x,h=t.prevY!==void 0?t.prevY+(t.y-t.prevY)*n:t.y;switch(e.globalAlpha=o,t.kind){case"glow":case"trail":{const c=this.glowCache.getGlowOrbByColor(t.color),d=a*2;e.drawImage(c,l-a,h-a,d,d);break}case"spark":{const c=Math.hypot(t.vx,t.vy),d=c>4?Math.atan2(t.vy,t.vx):t.rotation,u=Math.max(a*2.4,Math.min(30,c*.085+a*1.45)),f=Math.max(1,a*.31);e.save(),e.translate(l,h),e.rotate(d),e.fillStyle=t.color,e.beginPath(),e.moveTo(u*.62,0),e.lineTo(u*.04,f),e.lineTo(-u*.68,0),e.lineTo(u*.04,-f),e.closePath(),e.fill(),e.fillStyle="#fff9e6",e.globalAlpha=o*.88,e.beginPath(),e.ellipse(u*.18,0,u*.24,f*.42,0,0,Math.PI*2),e.fill(),e.restore();break}case"ring":{e.strokeStyle=t.color,e.lineWidth=Math.max(1.1,(1-i)*3.4),e.beginPath(),e.arc(l,h,a,0,Math.PI*2),e.stroke(),e.strokeStyle="#ffffff",e.globalAlpha=o*.45,e.lineWidth=Math.max(.7,(1-i)*1.3),e.beginPath(),e.arc(l,h,Math.max(1,a-1.2),0,Math.PI*2),e.stroke();break}case"smoke":{const c=nn(i/.12,0,1),d=nn(t.alpha*c*(1-i)*(1-i*.3),0,1);if(d<=.01)return;const u=t.color.length>0?t.color.charCodeAt(t.color.length-1):0,f=this.glowCache.getSmokePuff(u),p=a*1.15;e.save(),e.translate(l,h),e.rotate(t.rotation),e.globalAlpha=d,e.drawImage(f,-p*.5,-p*.5,p,p),e.restore();break}case"debris":{e.save(),e.translate(l,h),e.rotate(t.rotation),e.fillStyle=t.color,e.beginPath(),e.moveTo(-a*.78,-a*.34),e.lineTo(a*.84,-a*.16),e.lineTo(a*.32,a*.58),e.lineTo(-a*.22,a*.44),e.lineTo(-a*.64,a*.24),e.closePath(),e.fill();const c=Math.abs(Math.sin(t.rotation*2.1));c>.72&&(e.strokeStyle="#cbd8ec",e.globalAlpha=o*((c-.72)/.28)*.62,e.lineWidth=1,e.beginPath(),e.moveTo(-a*.66,-a*.28),e.lineTo(a*.68,-a*.14),e.stroke()),i<.68&&(e.strokeStyle=i<.32?"#ff9e44":"#d64420",e.globalAlpha=o*(1-i/.68)*.9,e.lineWidth=1.4,e.beginPath(),e.moveTo(-a*.52,a*.22),e.lineTo(a*.32,a*.54),e.stroke()),e.restore();break}}}renderLightningArcs(e,t){const n=t.lightningArcs,i=Math.floor(t.time*42);e.lineCap="round",e.lineJoin="round";for(let a=0;a<n.length;a++){const r=n[a],o=nn(r.life/Math.max(.001,r.maxLife),0,1),l=r.x2-r.x1,h=r.y2-r.y1,c=Math.hypot(l,h);if(c<2)continue;const d=nn(Math.floor(c/24),4,12),u=-h/c,f=l/c,p=Math.min(18,c*.12);ks[0]=r.x1,Ns[0]=r.y1;for(let m=1;m<d;m++){const y=m/d,M=Math.sin((a+1)*127.1+m*311.7+i*19.3)*43758.5453,_=((M-Math.floor(M))*2-1)*p*Math.sin(y*Math.PI);ks[m]=r.x1+l*y+u*_,Ns[m]=r.y1+h*y+f*_}ks[d]=r.x2,Ns[d]=r.y2,e.globalAlpha=o*.58,e.strokeStyle=r.color,e.lineWidth=r.width*2.4,e.beginPath(),e.moveTo(ks[0],Ns[0]);for(let m=1;m<=d;m++)e.lineTo(ks[m],Ns[m]);e.stroke(),e.globalAlpha=o*.95,e.strokeStyle="#ffffff",e.lineWidth=Math.max(1,r.width*.8),e.stroke();const v=this.glowCache.getGlowOrbByColor(r.color),g=12+r.width*2.4;e.globalAlpha=o*.62,e.drawImage(v,r.x2-g*.5,r.y2-g*.5,g,g)}}renderFloatingTexts(e,t){e.save(),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round";const n=t.floatingTexts;for(let i=0;i<n.length;i++){const a=n[i],r=1-nn(a.life/Math.max(.001,a.maxLife),0,1);let o=1;r<.16?o=.72+r/.16*.42:r<.3&&(o=1.14-(r-.16)/.14*.14);const l=r>.68?nn((1-r)/.32,0,1):1;e.save(),e.translate(a.x,a.y),e.scale(o,o),e.globalAlpha=l,e.font=`${a.bold?"800":"600"} ${Math.round(a.size)}px "Rajdhani", "Orbitron", "PingFang SC", "Microsoft YaHei", sans-serif`,e.lineWidth=3.5,e.strokeStyle="rgba(5, 10, 26, 0.92)",e.strokeText(a.text,0,0),e.fillStyle=a.color,e.fillText(a.text,0,0),e.restore()}e.restore()}}function Xp(s){return new Vp(s)}const Yp=14,qp=22,Di=new Float32Array(32),ji=new Float32Array(32);function He(s,e,t){return s<e?e:s>t?t:s}function xt(s,e,t){return s===void 0||t>=.999?e:s+(e-s)*t}function Qh(s){return s instanceof HTMLImageElement?{w:s.naturalWidth||s.width||1,h:s.naturalHeight||s.height||1}:{w:s.width||1,h:s.height||1}}class jh{canvas;ctx2d;glowCache;hudRenderer;quality=Ss.high;viewport={cssW:X,cssH:Ce,scale:1,offsetX:0,offsetY:0,renderScale:1};speedLines;cloudPatches;foregroundWisps;frameLights=[];leftContrail=[];rightContrail=[];bgParallaxX=0;bossAtmosphere=0;letterboxAmount=0;bulletTimeTint=0;lastGrazeCount=0;grazePulse=0;lastFireCooldown=0;muzzleFlashTimer=0;lastPhase="title";constructor(e){e instanceof HTMLCanvasElement?(this.canvas=e,this.hudRenderer=null,this.glowCache=Jo()):(this.canvas=e.canvas,this.hudRenderer=e.hudRenderer??null,this.glowCache=e.glowCache??Jo(),e.quality&&(this.quality=e.quality));const t=this.canvas.getContext("2d",{alpha:!1});if(!t)throw new Error("Failed to acquire 2D rendering context for GameRenderer");this.ctx2d=t,this.speedLines=this.buildSpeedLines(),this.cloudPatches=this.buildCloudPatches(),this.foregroundWisps=this.buildForegroundWisps(),this.resize()}getCanvas(){return this.canvas}getContext2D(){return this.ctx2d}setHudRenderer(e){this.hudRenderer=e}setQualityProfile(e){this.quality=e,this.resize()}getViewportTransform(){return this.viewport}getDrawCalls(){return null}resize(){const e=this.canvas.parentElement,t=e?e.getBoundingClientRect():this.canvas.getBoundingClientRect(),n=t.width>1?t.width:X,i=t.height>1?t.height:Ce,a=Math.min(n/X,i/Ce),r=(n-X*a)*.5,o=(i-Ce*a)*.5,l=He(window.devicePixelRatio||1,1,this.quality.dprCap);this.viewport={cssW:n,cssH:i,scale:a,offsetX:r,offsetY:o,renderScale:l};const h=Math.max(1,Math.round(n*l)),c=Math.max(1,Math.round(i*l));(this.canvas.width!==h||this.canvas.height!==c)&&(this.canvas.width=h,this.canvas.height=c);const d=a*l;this.ctx2d.setTransform(d,0,0,d,r*l,o*l),this.ctx2d.imageSmoothingEnabled=!0,this.ctx2d.imageSmoothingQuality="medium"}buildSpeedLines(){const e=[];let t=4207;const n=()=>(t=t*16807%2147483647,(t-1)/2147483646);for(let i=0;i<14;i++)e.push({x:n()*X,yOffset:n()*(Ce+240),length:55+n()*125,speedMult:1.7+n()*2,alpha:.06+n()*.1,cyan:i%3!==0});return e}buildCloudPatches(){return[{x:105,yOffset:150,width:320,height:138,speedMult:1.38,alpha:.22,tint:"cyan"},{x:435,yOffset:540,width:340,height:145,speedMult:1.62,alpha:.19,tint:"purple"},{x:245,yOffset:960,width:350,height:148,speedMult:1.92,alpha:.2,tint:"cyan"}]}buildForegroundWisps(){return[{x:110,yOffset:210,width:280,height:78,speedMult:3.15,alpha:.085,driftX:-8},{x:430,yOffset:880,width:300,height:84,speedMult:3.45,alpha:.095,driftX:10}]}render(e,t,n){const i=this.ctx2d,a=this.viewport,r=a.scale*a.renderScale;i.setTransform(r,0,0,r,a.offsetX*a.renderScale,a.offsetY*a.renderScale);const o=He(e.unscaledDt||1/60,.001,.05),l=He(e.renderAlpha??1,0,1);e.phase!==this.lastPhase&&((e.phase==="playing"||e.phase==="title")&&(this.leftContrail.length=0,this.rightContrail.length=0,this.muzzleFlashTimer=0),this.lastPhase=e.phase);const c=He((X*.5-e.player.x)/(X*.5),-1,1)*qp;this.bgParallaxX+=(c-this.bgParallaxX)*Math.min(1,o*5.2);const d=e.boss.active||e.boss.warningActive?1:0;this.bossAtmosphere+=(d-this.bossAtmosphere)*Math.min(1,o*2.8);const u=e.skills.beam.active&&e.skills.beam.phase!=="fade"?1:0;this.letterboxAmount+=(u-this.letterboxAmount)*Math.min(1,o*10);const f=e.skills.bulletTime.active?1:0;this.bulletTimeTint+=(f-this.bulletTimeTint)*Math.min(1,o*9),e.stats.grazeCount>this.lastGrazeCount?(this.grazePulse=1,this.lastGrazeCount=e.stats.grazeCount):e.stats.grazeCount<this.lastGrazeCount&&(this.lastGrazeCount=e.stats.grazeCount),this.grazePulse=Math.max(0,this.grazePulse-o*3.8),e.phase==="playing"&&e.player.alive&&e.player.fireCooldown>this.lastFireCooldown+.025&&(this.muzzleFlashTimer=.055),this.lastFireCooldown=e.player.fireCooldown,this.muzzleFlashTimer=Math.max(0,this.muzzleFlashTimer-o),this.updateWingtipContrails(e,o);let p=0,v=0;if(e.screen.shakeTime>0&&e.screen.shakeIntensity>0){const g=Math.max(.01,e.screen.shakeDuration),m=He(g-e.screen.shakeTime,0,g),y=He(e.screen.shakeTime/Math.min(.06,g),0,1),M=Math.exp(-m*7.2)*y,_=e.screen.shakeIntensity*M,A=e.time;p=(Math.sin(A*43.7)*.62+Math.sin(A*89.3+1.3)*.38)*_,v=(Math.cos(A*51.1+.7)*.62+Math.sin(A*73.9+2.1)*.38)*_}this.collectFrameLights(e,n),this.renderBackground(i,e,t,p*.22,v*.22),i.save(),i.translate(p,v),this.quality.shadows&&this.renderAllAircraftShadows(i,e,t,l),e.telegraphs.length>0&&this.renderTelegraphs(i,e),e.pickups.length>0&&this.renderPickups(i,e,l),e.enemies.length>0&&this.renderEnemies(i,e,t,n,l),e.playerBullets.length>0&&this.renderPlayerBullets(i,e,l),e.playerLaser.active&&e.playerLaser.intensity>.01&&this.renderPlayerLaser(i,e),(e.player.alive||e.phase==="title")&&this.renderPlayer(i,e,t,l),this.renderActiveSkills(i,e),this.frameLights.length>0&&this.renderDynamicAircraftLighting(i,e,t,l),n.renderEffects?n.renderEffects(i,e):n.render(i,e),this.quality.foregroundWisps&&this.renderForegroundWisps(i,e),e.enemyBullets.length>0&&this.renderEnemyBullets(i,e,l),i.restore(),this.renderCinematicGrade(i),this.renderScreenPostEffects(i,e),n.renderFloatingTexts&&e.floatingTexts.length>0&&(i.save(),i.translate(p*.45,v*.45),n.renderFloatingTexts(i,e),i.restore()),this.hudRenderer&&(i.save(),this.hudRenderer(i,e),i.restore())}collectFrameLights(e,t){const n=this.frameLights;n.length=0;const i=this.quality.maxDynamicLights;if(i<=0)return;const a=t.getDynamicLights?.();if(a&&a.length>0)for(let l=0;l<a.length&&n.length<i;l++){const h=a[l];h.intensity>.015&&n.push(h)}const r=e.skills.empWaves;for(let l=0;l<r.length&&n.length<i;l++){const h=r[l];!h.active||h.alpha<=.03||n.push({x:h.x,y:h.y,radius:He(h.radius*.95,110,240),color:"#46e8ff",intensity:h.alpha*.42})}const o=e.skills.beam;if(n.length<i&&o.active&&o.phase!=="charge"){const l=o.phase==="fade"?He(o.timer/.35,0,1):1;if(l>.03){const h=o.y-28,c=Math.min(230,Math.max(145,o.width*1.7));n.push({x:o.x,y:h*.48,radius:c,color:"#66e8ff",intensity:.32*l})}}}renderBackground(e,t,n,i,a){const r=n.get("bg_stage1"),o=Qh(r),l=this.viewport,h=-l.offsetX/Math.max(.001,l.scale),c=-l.offsetY/Math.max(.001,l.scale),d=l.cssW/Math.max(.001,l.scale),u=l.cssH/Math.max(.001,l.scale),f=c+u,v=Math.max(X,d)+44*2,g=Math.max(Ce,Math.round(o.h/o.w*v)),m=(t.stage.bgOffset%g+g)%g,y=(X-v)*.5+this.bgParallaxX+i;let M=m-g+a;for(;M>c-24;)M-=g;for(;M<f+24;)e.drawImage(r,y,M,v,g),M+=g;e.save(),e.globalCompositeOperation="lighter";const _=t.stage.bgOffset*(1+(t.stage.cloudSpeedMult-1)*.6),A=u+260,T=this.bgParallaxX*.45,S=Math.min(this.speedLines.length,this.quality.speedLineCount);for(let C=0;C<S;C++){const P=this.speedLines[C],I=c+(P.yOffset+_*P.speedMult)%A-140,G=P.x+T;e.globalAlpha=P.alpha,e.drawImage(this.glowCache.getSpeedStreak(P.cyan),G-1,I,2.6,P.length)}const w=u+380,D=this.bgParallaxX*.68;for(let C=0;C<this.cloudPatches.length;C++){const P=this.cloudPatches[C],I=c+(P.yOffset+t.stage.bgOffset*P.speedMult*t.stage.cloudSpeedMult)%w-180,G=this.glowCache.getCloud(P.tint);e.globalAlpha=P.alpha*.75,e.drawImage(G,P.x+D-P.width*.5,I-P.height*.5,P.width,P.height)}for(let C=0;C<this.frameLights.length;C++){const P=this.frameLights[C],I=this.glowCache.getDynamicLightByColor(P.color),G=P.radius;e.globalAlpha=He(P.intensity*.34,0,.3),e.drawImage(I,P.x-G,P.y-G,G*2,G*2)}if(e.restore(),this.bossAtmosphere>.02){const C=.5+.5*Math.sin(t.time*4.2);e.save(),e.globalAlpha=(.35+C*.4)*this.bossAtmosphere,e.drawImage(this.glowCache.getBossEdgeGlow(),h,c,d,u),e.restore()}}renderForegroundWisps(e,t){const n=this.glowCache.getForegroundWisp(),i=this.viewport,a=-i.offsetY/Math.max(.001,i.scale),o=i.cssH/Math.max(.001,i.scale)+680,l=this.bgParallaxX*1.32;e.save(),e.globalCompositeOperation="source-over";for(let h=0;h<this.foregroundWisps.length;h++){const c=this.foregroundWisps[h],d=a+(c.yOffset+t.stage.bgOffset*c.speedMult*t.stage.cloudSpeedMult)%o-260,u=c.x+l+Math.sin(t.time*.4+h*2.1)*c.driftX;if(e.globalAlpha=c.alpha,e.drawImage(n,u-c.width*.5,d-c.height*.5,c.width,c.height),this.frameLights.length>0){let f=0;for(let p=0;p<this.frameLights.length;p++){const v=this.frameLights[p],g=Math.hypot(u-v.x,d-v.y),m=v.radius*1.25+c.width*.35;if(g<m){const y=1-g/m;f+=y*y*v.intensity}}f>.03&&(e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=He(f*.22,0,.24),e.drawImage(n,u-c.width*.5,d-c.height*.5,c.width,c.height),e.restore())}}e.restore()}renderAllAircraftShadows(e,t,n,i){for(let a=0;a<t.enemies.length;a++){const r=t.enemies[a],o=xt(r.prevX,r.x,i),l=xt(r.prevY,r.y,i);let h=18,c=22,d=.86,u=.38;r.isBoss?(h=34,c=42,d=.92,u=.42):r.isMidBoss?(h=28,c=34,d=.9,u=.4):r.kind==="gunship"||r.kind==="shield_vanguard"?(h=22,c=26,d=.88,u=.38):u=.35,this.drawSpriteShadow(e,n,r.spriteKey,o,l,r.width*d,r.height*d,h,c,r.angle,u)}if(t.player.alive||t.phase==="title"){const a=t.player,r=xt(a.prevX,a.x,i),o=xt(a.prevY,a.y,i);for(let c=0;c<a.wingmanUnits.length;c++){const d=a.wingmanUnits[c],u=xt(d.prevX,d.x,i),f=xt(d.prevY,d.y,i);this.drawSpriteShadow(e,n,"wingman",u,f,34*.86,38*.86,15,19,d.angle*.25,.34)}const l=1-Math.min(.2,Math.abs(a.roll)*.16),h=a.roll*.15;this.drawSpriteShadow(e,n,"player_jet",r,o,a.width*l*.88,a.height*.88,18+a.roll*3.5,22,h,.4)}}drawSpriteShadow(e,t,n,i,a,r,o,l,h,c=0,d=.4){const u=t.getShadow?.(n)??this.glowCache.getAircraftShadow();e.save(),e.translate(i+l,a+h),c!==0&&e.rotate(c),e.globalAlpha=d,e.drawImage(u,-r*.5,-o*.5,r,o),e.restore()}renderDynamicAircraftLighting(e,t,n,i){const a=this.frameLights;if(a.length!==0){e.save(),e.globalCompositeOperation="lighter";for(let r=0;r<t.enemies.length;r++){const o=t.enemies[r],l=xt(o.prevX,o.x,i),h=xt(o.prevY,o.y,i);let c=0;for(let u=0;u<a.length;u++){const f=a[u],p=Math.hypot(f.x-l,f.y-h),v=f.radius*1.1+Math.max(o.width,o.height)*.4;if(p<v){const g=1-p/v;c+=g*g*f.intensity}}if(c<=.08)continue;const d=this.glowCache.getWhiteSilhouette(n.get(o.spriteKey));d&&(e.save(),e.translate(l,h),o.angle!==0&&e.rotate(o.angle),e.globalAlpha=He(c*.24,0,.28),e.drawImage(d,-o.width*.5,-o.height*.5,o.width,o.height),e.restore())}if(t.player.alive){const r=t.player,o=xt(r.prevX,r.x,i),l=xt(r.prevY,r.y,i);let h=0;for(let c=0;c<a.length;c++){const d=a[c],u=Math.hypot(d.x-o,d.y-l),f=d.radius*1.1+r.width*.45;if(u<f){const p=1-u/f;h+=p*p*d.intensity}}if(h>.08){const c=this.glowCache.getWhiteSilhouette(n.get("player_jet"));if(c){const d=1-Math.min(.2,Math.abs(r.roll)*.16),u=r.roll*.15;e.save(),e.translate(o,l),e.rotate(u),e.scale(d,1),e.globalAlpha=He(h*.24,0,.26),e.drawImage(c,-r.width*.5,-r.height*.5,r.width,r.height),e.restore()}}}e.restore()}}renderCinematicGrade(e){const t=this.viewport,n=-t.offsetX/Math.max(.001,t.scale),i=-t.offsetY/Math.max(.001,t.scale),a=t.cssW/Math.max(.001,t.scale),r=t.cssH/Math.max(.001,t.scale);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.72,e.drawImage(this.glowCache.getWarmSunGrade(),n,i,260,260),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.drawImage(this.glowCache.getCinematicVignette(),n,i,a,r),e.restore()}renderTelegraphs(e,t){e.save();for(let n=0;n<t.telegraphs.length;n++){const i=t.telegraphs[n];if(!i.active||i.timer<=0)continue;const a=1-He(i.timer/Math.max(.01,i.duration),0,1),r=.65+.35*Math.sin(t.time*(14+a*24)),o=i.color||"#ff3b6b";if(i.kind==="target_ring"){const g=Math.max(12,i.width*.5),m=g*(1.5-a*.5);e.save(),e.translate(i.x1,i.y1),e.globalCompositeOperation="lighter",e.strokeStyle=o,e.globalAlpha=(.35+a*.55)*r,e.lineWidth=2,e.setLineDash([8,6]),e.beginPath(),e.arc(0,0,g,t.time*2,t.time*2+Math.PI*2),e.stroke(),e.setLineDash([]),e.strokeStyle="#ffd0e0",e.globalAlpha=.45+a*.45,e.lineWidth=1.6,e.beginPath(),e.arc(0,0,m,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(-g-8,0),e.lineTo(-g*.45,0),e.moveTo(g*.45,0),e.lineTo(g+8,0),e.moveTo(0,-g-8),e.lineTo(0,-g*.45),e.moveTo(0,g*.45),e.lineTo(0,g+8),e.stroke(),e.restore();continue}const l=i.x2-i.x1,h=i.y2-i.y1,c=Math.hypot(l,h);if(c<2)continue;const d=Math.atan2(h,l),u=Math.max(6,i.width*.5);if(e.save(),e.translate(i.x1,i.y1),e.rotate(d),i.kind==="laser_line"||i.kind==="sweep_laser"){e.globalCompositeOperation="lighter";const g=u*(1.2-a*.22);e.fillStyle=o,e.globalAlpha=(.09+a*.16)*r,e.fillRect(0,-g,c,g*2),e.globalAlpha=(.14+a*.24)*r,e.fillRect(0,-g*.45,c,g*.9);const m=u*(1-a*.72);if(e.strokeStyle=o,e.globalAlpha=(.3+a*.42)*r,e.lineWidth=1.2,e.beginPath(),e.moveTo(0,-m),e.lineTo(c,-m),e.moveTo(0,m),e.lineTo(c,m),e.stroke(),a>.45){const y=He((a-.45)/.55,0,1)*r,M=2+Math.sin(t.time*48+i.id)*.6;e.lineWidth=1.6,e.strokeStyle="rgba(255, 58, 92, 0.72)",e.globalAlpha=y*.52,e.beginPath(),e.moveTo(0,-M),e.lineTo(c,-M),e.stroke(),e.strokeStyle="rgba(56, 240, 255, 0.72)",e.globalAlpha=y*.44,e.beginPath(),e.moveTo(0,M),e.lineTo(c,M),e.stroke()}if(e.strokeStyle=o,e.globalAlpha=(.5+a*.45)*r,e.lineWidth=2.2+a*2.8,e.beginPath(),e.moveTo(0,0),e.lineTo(c,0),e.stroke(),e.strokeStyle="#fff4f8",e.globalAlpha=(.45+a*.52)*r,e.lineWidth=1+a*1.4,e.beginPath(),e.moveTo(0,0),e.lineTo(c,0),e.stroke(),a>.52){const y=He((a-.52)/.48,0,1),M=Math.floor(t.time*42);this.drawOrganicElectricArc(e,0,0,c,0,He(Math.floor(c/52),6,16),3.5+y*6.5,i.id*31+M*7,"#ff9ad8",1.15,y*.72,y>.45)}}else{e.fillStyle=o,e.globalAlpha=(.08+a*.14)*r,e.fillRect(0,-u,c,u*2);const g=u*(1-a*.65);if(e.globalCompositeOperation="lighter",e.strokeStyle=o,e.globalAlpha=(.35+a*.45)*r,e.lineWidth=1.4,e.beginPath(),e.moveTo(0,-g),e.lineTo(c,-g),e.moveTo(0,g),e.lineTo(c,g),e.stroke(),e.strokeStyle=a>.78?"#fff0f6":o,e.globalAlpha=(.55+a*.45)*r,e.lineWidth=a>.78?2.6:1.8,e.setLineDash([12,10]),e.lineDashOffset=-t.time*140,e.beginPath(),e.moveTo(0,0),e.lineTo(c,0),e.stroke(),e.setLineDash([]),i.kind==="dive_lane"){e.strokeStyle="#ff8aa8",e.globalAlpha=.55*r,e.lineWidth=1.8;const m=56,y=t.time*180%m;for(let M=y;M<c-14;M+=m)e.beginPath(),e.moveTo(M-8,-7),e.lineTo(M,0),e.lineTo(M-8,7),e.stroke()}}const p=this.glowCache.getGlowOrbByColor(o),v=18+a*20;e.globalAlpha=.48+a*.42,e.drawImage(p,-v*.5,-v*.5,v,v),e.restore()}e.restore()}renderPickups(e,t,n){for(let i=0;i<t.pickups.length;i++){const a=t.pickups[i];this.drawSinglePickup(e,a,t.time,n)}}drawSinglePickup(e,t,n,i){const a=xt(t.prevX,t.x,i),r=xt(t.prevY,t.y,i),o=1+.08*Math.sin(n*7+t.id);if(t.kind==="score_gem"){e.save(),e.globalCompositeOperation="source-over",e.translate(a,r),e.rotate(n*1.9+t.id);const f=this.glowCache.getScoreStarEmblem(),p=He(t.radius*2.55,22,34)*o;e.drawImage(f,-p*.5,-p*.5,p,p),e.restore();return}if(t.kind==="energy"){e.save(),e.globalCompositeOperation="source-over",e.translate(a,r),e.rotate(-n*2+t.id);const f=this.glowCache.getEnergyGem("cyan"),p=He(t.radius*2.4,22,32)*o;e.drawImage(f,-p*.5,-p*.5,p,p),e.restore();return}let l="#38e8ff",h="P";switch(t.kind){case"weapon_plasma":l="#38e8ff",h="P";break;case"weapon_laser":l="#c070ff",h="L";break;case"weapon_missile":l="#ff9244",h="M";break;case"power_up":l="#ffd65c",h="UP";break;case"wingman":l="#62f2ff",h="W";break;case"shield":l="#44d8ff",h="S";break;case"heal":l="#34f59a",h="+";break}e.save(),e.translate(a,r),e.globalCompositeOperation="lighter";const c=this.glowCache.getGlowOrbByColor(l),d=t.radius*3*o;e.globalAlpha=.52,e.drawImage(c,-d*.5,-d*.5,d,d),e.globalCompositeOperation="source-over",e.globalAlpha=1;const u=Math.max(12,t.radius*.92)*o;e.fillStyle="rgba(8, 16, 38, 0.92)",e.strokeStyle=l,e.lineWidth=2.2,e.beginPath(),e.arc(0,0,u,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(255, 255, 255, 0.65)",e.lineWidth=1,e.beginPath(),e.arc(0,0,u-3,0,Math.PI*2),e.stroke(),e.fillStyle="#ffffff",e.font=`800 ${h.length>1?10:13}px "Orbitron", "Rajdhani", sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText(h,0,.5),e.restore()}renderEnemies(e,t,n,i,a){for(let r=0;r<t.enemies.length;r++){const o=t.enemies[r];this.drawSingleEnemy(e,o,t,n,i,a)}}drawSingleEnemy(e,t,n,i,a,r){const o=i.get(t.spriteKey),l=Qh(o),h=t.width,c=t.isBoss||t.isMidBoss?Math.round(h*(l.h/Math.max(1,l.w))):t.height,d=xt(t.prevX,t.x,r),u=xt(t.prevY,t.y,r);if(e.save(),e.translate(d,u),t.isBoss||t.isMidBoss){const p=t.isBoss?"magenta":"cyan",v=this.glowCache.getGlowOrb(p),g=t.width*1.02,m=t.height*.84;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.18+.05*Math.sin(n.time*3.5),e.drawImage(v,-g*.5,-m*.5,g,m),e.restore()}else if(t.kind==="transport"){e.save(),e.globalCompositeOperation="lighter";const p=this.glowCache.getGlowOrb("gold"),v=Math.max(t.width,t.height)*1.38;e.globalAlpha=.34+.08*Math.sin(n.time*6.5+t.id),e.drawImage(p,-v*.5,-v*.5,v,v),e.restore()}if(e.save(),t.angle!==0&&e.rotate(t.angle),this.drawEnemyThrusters(e,t,n.time),e.drawImage(o,-h*.5,-c*.5,h,c),t.hitFlash>0){const p=this.glowCache.getWhiteSilhouette(o);p&&(e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=He(t.hitFlash*5,.2,.78),e.drawImage(p,-h*.5,-c*.5,h,c),e.restore())}if(t.isBoss)this.drawBossReactor(e,t,n);else if(t.isMidBoss){const p=.55+.45*Math.sin(n.time*5.5),v=this.glowCache.getGlowOrb("cyan"),g=42+p*14;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.58+p*.22,e.drawImage(v,-g*.5,t.height*.04-g*.5,g,g),e.restore()}if(e.restore(),t.kind==="shield_vanguard"&&(t.aiData.frontShield??0)>0){const p=.5+.5*Math.sin(n.time*8.5+t.id),v=t.radius+13,g=4;e.save(),e.globalCompositeOperation="lighter",e.strokeStyle="rgba(56, 232, 255, 0.34)",e.lineWidth=9,e.lineCap="round",e.globalAlpha=.72+p*.22,e.beginPath(),e.arc(0,g,v,Math.PI*.12,Math.PI*.88),e.stroke(),e.strokeStyle="#56f0ff",e.lineWidth=3.6,e.globalAlpha=.88+p*.12,e.beginPath(),e.arc(0,g,v,Math.PI*.13,Math.PI*.87),e.stroke(),e.strokeStyle="rgba(210, 252, 255, 0.75)",e.lineWidth=1.6,e.setLineDash([8,6]),e.lineDashOffset=-n.time*26,e.beginPath(),e.arc(0,g,v-3.5,Math.PI*.18,Math.PI*.82),e.stroke(),e.setLineDash([]),e.strokeStyle="#ffffff",e.lineWidth=1.4,e.globalAlpha=.82+p*.16,e.beginPath(),e.arc(0,g,v,Math.PI*.2,Math.PI*.8),e.stroke();const m=this.glowCache.getGlowOrb("cyan"),y=18+p*5,M=t.width*.32,_=t.height*.27;e.globalAlpha=.68+p*.22,e.drawImage(m,-M-y*.5,_-y*.5,y,y),e.drawImage(m,M-y*.5,_-y*.5,y,y),e.restore()}else if(t.kind==="splitter"){const p=(t.aiData.isChild??0)>0,v=.5+.5*Math.sin(n.time*(p?12:8.5)+t.id),g=this.glowCache.getGlowOrb("magenta"),m=p?20+v*7:34+v*10;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=(p?.55:.62)+v*.28,e.drawImage(g,-m*.5,-m*.5,m,m),p||(e.strokeStyle="#ff9ef6",e.lineWidth=1.5,e.globalAlpha=.5+v*.42,e.beginPath(),e.moveTo(-7,-11),e.lineTo(7,-11),e.moveTo(-7,11),e.lineTo(7,11),e.stroke()),e.restore()}else if(t.kind==="seeker_mine"){const p=t.aiData.step??0,v=p>=2?28:p===1?18:11,g=.5+.5*Math.sin(n.time*v+t.id),m=this.glowCache.getGlowOrb("red"),y=this.glowCache.getGlowOrb("white"),M=(p>=2?32:24)+g*12,_=10+g*6;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.52+g*.44,e.drawImage(m,-M*.5,-M*.5,M,M),e.globalAlpha=.45+g*.5,e.drawImage(y,-_*.5,-_*.5,_,_),e.restore()}const f=t.aiData.invuln!==void 0&&t.aiData.invuln>0;if(t.shielded&&t.kind!=="shield_vanguard"||f){e.save(),e.globalCompositeOperation="lighter";const p=Math.max(t.width,t.height)*.54,v=this.glowCache.getWarningRing(f?"magenta":"cyan");e.globalAlpha=.48+.16*Math.sin(n.time*8),e.drawImage(v,-p,-p,p*2,p*2),e.restore()}if(t.turrets.length>0)for(let p=0;p<t.turrets.length;p++)this.drawEnemyTurret(e,t.turrets[p],t,n,a);if(!t.isBoss&&!t.isMidBoss&&t.hp>0&&t.hp<t.maxHp&&t.maxHp>25){const p=He(t.width*.72,32,68),v=4,g=-t.height*.5-12,m=He(t.hp/t.maxHp,0,1);e.fillStyle="rgba(8, 14, 32, 0.82)",e.fillRect(-p*.5,g,p,v),e.fillStyle=t.kind==="transport"?"#ffd65c":"#ff3d74",e.fillRect(-p*.5,g,p*m,v)}e.restore()}drawEnemyThrusters(e,t,n){const i=this.glowCache.getEnemyEngineFlame(),a=Math.sin(n*38+t.id*1.9),r=He(Math.hypot(t.vx,t.vy)/260,0,.6);if(e.save(),e.globalCompositeOperation="lighter",t.kind==="scout"||t.kind==="interceptor"){const o=Math.max(10,t.width*.22),l=22+r*16+a*4,h=-t.height*.42;e.globalAlpha=.88,e.drawImage(i,-o*.5,h-l+4,o,l)}else if(t.kind==="gunship"||t.kind==="shield_vanguard"){const o=Math.max(11,t.width*.17),l=24+r*12+a*4,h=-t.height*.42,c=t.kind==="shield_vanguard"?t.width*.13:t.width*.22;e.globalAlpha=.85,e.drawImage(i,-c-o*.5,h-l+5,o,l),e.drawImage(i,c-o*.5,h-l+5,o,l)}else if(t.kind==="splitter"){const o=(t.aiData.isChild??0)>0,l=-t.height*.42;if(e.globalAlpha=.84,o){const h=Math.max(8,t.width*.22),c=16+a*3;e.drawImage(i,-h*.5,l-c+4,h,c)}else{const h=Math.max(9,t.width*.16),c=20+a*3.5,d=t.width*.16;e.drawImage(i,-d-h*.5,l-c+4,h,c),e.drawImage(i,d-h*.5,l-c+4,h,c)}}else if(t.kind==="laser_drone"){const o=Math.max(10,t.width*.2),l=20+a*3.5,h=-t.height*.43;e.globalAlpha=.86,e.drawImage(i,-o*.5,h-l+4,o,l)}else if(t.kind==="transport"){const o=Math.max(11,t.width*.18),l=20+a*3,h=-t.height*.42,c=t.width*.19;e.globalAlpha=.72,e.drawImage(i,-c-o*.5,h-l+5,o,l),e.drawImage(i,c-o*.5,h-l+5,o,l)}else if(t.isMidBoss||t.isBoss){const o=t.isBoss?26:18,l=(t.isBoss?40:30)+a*5,h=-t.height*.44,c=t.width*.18;e.globalAlpha=.72,e.drawImage(i,-c-o*.5,h-l+8,o,l),e.drawImage(i,c-o*.5,h-l+8,o,l)}e.restore()}drawBossReactor(e,t,n){const i=n.boss.phase,a=i===3?11:i===2?7.5:4.6,r=.5+.5*Math.sin(n.time*a),o=t.height*.06;e.save(),e.globalCompositeOperation="lighter";const l=this.glowCache.getGlowOrb("magenta"),h=72+i*12+r*26;e.globalAlpha=.5+r*.3,e.drawImage(l,-h*.5,o-h*.5,h,h);const c=this.glowCache.getGlowOrb("white"),d=24+r*12;if(e.globalAlpha=.72+r*.22,e.drawImage(c,-d*.5,o-d*.5,d,d),i>=2){const u=26+i*5+r*4;e.strokeStyle=i===3?"#ff84e0":"#ff44cc",e.globalAlpha=.62+r*.28,e.lineWidth=2.2,e.setLineDash([10,8]),e.beginPath(),e.arc(0,o,u,n.time*2.4,n.time*2.4+Math.PI*2),e.stroke(),e.setLineDash([])}e.restore()}drawEnemyTurret(e,t,n,i,a){const r=i.time;if(e.save(),e.translate(t.offsetX,t.offsetY),t.destroyed){const u=this.glowCache.getScorchCrater(),f=t.radius*2.3;e.save(),e.rotate(t.offsetX*.09),e.drawImage(u,-f*.5,-f*.5,f,f),e.restore();const p=n.x+t.offsetX,v=n.y+t.offsetY;i.phase==="playing"&&i.dt>0&&Math.random()<i.dt*9.5&&a.spawn(i,{kind:"smoke",x:p+(Math.random()-.5)*t.radius*.6,y:v+(Math.random()-.5)*t.radius*.5,vx:(Math.random()-.5)*20,vy:-38-Math.random()*28,size:7+Math.random()*5,endSize:22+Math.random()*12,color:Math.random()<.6?"#141720":"#202430",alpha:.56,life:.52+Math.random()*.36,rotation:Math.random()*Math.PI*2,vr:(Math.random()-.5)*2.6,additive:!1});const g=Math.sin(r*5.8+t.offsetX*.73);if(g>.52){const y=Math.floor(r*36),M=t.radius*.62,_=(y*1.9+t.offsetX)%(Math.PI*2),A=_+2.1+Math.sin(y*3.1)*.9,T=Math.cos(_)*M,S=Math.sin(_)*M,w=Math.cos(A)*M,D=Math.sin(A)*M,C=He((g-.52)/.48,.25,1);e.save(),e.globalCompositeOperation="lighter",this.drawOrganicElectricArc(e,T,S,w,D,5,4.2,y*17+Math.round(t.offsetX),"#78f0ff",1.3,.9*C,!1);const P=this.glowCache.getGlowOrb("cyan"),I=9+C*7;if(e.globalAlpha=.72*C,e.drawImage(P,w-I*.5,D-I*.5,I,I),e.restore(),i.phase==="playing"&&i.dt>0&&Math.random()<i.dt*12){const G=Math.random()*Math.PI*2,x=48+Math.random()*88;a.spawn(i,{kind:"spark",x:p+w,y:v+D,vx:Math.cos(G)*x,vy:Math.sin(G)*x,size:2+Math.random()*1.4,endSize:.4,color:Math.random()<.5?"#ffffff":"#7cf4ff",alpha:.92,life:.11+Math.random()*.09,rotation:G,additive:!0})}}e.restore();return}const o=He(t.hp/Math.max(1,t.maxHp),0,1);e.save(),e.rotate(t.angle),e.fillStyle="#18223d",e.strokeStyle=t.hitFlash>0?"#ffffff":"#58dcff",e.lineWidth=2,e.beginPath(),e.arc(0,0,t.radius*.72,0,Math.PI*2),e.fill(),e.stroke(),e.globalCompositeOperation="lighter";const l=this.glowCache.getGlowOrb(t.hitFlash>0?"white":"magenta"),h=t.radius*1.35;e.globalAlpha=.74,e.drawImage(l,-h*.5,-h*.5,h,h),e.restore();const c=t.radius+4;e.lineWidth=3,e.strokeStyle="rgba(8, 14, 30, 0.78)",e.beginPath(),e.arc(0,0,c,0,Math.PI*2),e.stroke();const d=o>.5?"#38e8ff":o>.25?"#ffd65c":"#ff3d74";e.strokeStyle=t.hitFlash>0?"#ffffff":d,e.beginPath(),e.arc(0,0,c,-Math.PI*.5,-Math.PI*.5+Math.PI*2*o),e.stroke(),e.restore()}updateWingtipContrails(e,t){const n=e.player,i=(e.stage.scrollSpeed*1.45+95)*t,a=p=>{let v=0;for(let g=0;g<p.length;g++){const m=p[g];m.y+=i,m.alpha-=t*3.4,m.alpha>.015&&(p[v++]=m)}p.length=v};if(a(this.leftContrail),a(this.rightContrail),!n.alive&&e.phase!=="title")return;const r=He(Math.max(Math.abs(n.vx)/260,Math.abs(n.roll)/.65)-.22,0,1);if(r<=.04)return;const o=1-Math.min(.2,Math.abs(n.roll)*.16),l=n.roll*.15,h=Math.cos(l),c=Math.sin(l),d=n.width*.44*o,u=n.height*.22,f=(p,v,g)=>{const m=n.x+v*h-g*c,y=n.y+v*c+g*h;p.push({x:m,y,alpha:.42*r}),p.length>Yp&&p.shift()};f(this.leftContrail,-d,u),f(this.rightContrail,d,u)}renderWingtipContrails(e){const t=n=>{if(!(n.length<2)){e.save(),e.lineCap="round";for(let i=1;i<n.length;i++){const a=n[i-1],r=n[i],o=i/n.length;e.strokeStyle="rgba(218, 244, 255, 1)",e.globalAlpha=r.alpha*o,e.lineWidth=.8+(1-o)*1.4,e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(r.x,r.y),e.stroke()}e.restore()}};t(this.leftContrail),t(this.rightContrail)}renderPlayer(e,t,n,i){const a=t.player,r=xt(a.prevX,a.x,i),o=xt(a.prevY,a.y,i),l=n.get("wingman"),h=n.get("player_jet"),c=1-Math.min(.2,Math.abs(a.roll)*.16),d=a.roll*.15;this.renderWingtipContrails(e);for(let m=0;m<a.wingmanUnits.length;m++){const y=a.wingmanUnits[m],M=xt(y.prevX,y.x,i),_=xt(y.prevY,y.y,i);e.save(),e.globalCompositeOperation="lighter",e.strokeStyle="rgba(56, 232, 255, 0.14)",e.lineWidth=1,e.beginPath(),e.moveTo(r,o+6),e.lineTo(M,_),e.stroke();const A=this.glowCache.getEngineFlame(),T=16+Math.sin(t.time*28+m)*3.5;e.globalAlpha=.72,e.drawImage(A,M-4.5,_+12,9,T),e.restore(),e.save(),e.translate(M,_),e.rotate(y.angle*.25),e.drawImage(l,-17,-19,34,38),e.restore()}if(t.phase==="playing"){e.save(),e.globalCompositeOperation="lighter",e.translate(r,o);const m=.07+this.grazePulse*.38;e.strokeStyle=this.grazePulse>.1?"#ffe47a":"#38e8ff",e.globalAlpha=m,e.lineWidth=1.1+this.grazePulse*1.3,e.setLineDash([5,7]),e.beginPath(),e.arc(0,0,a.grazeRadius,t.time*1.2,t.time*1.2+Math.PI*2),e.stroke(),e.setLineDash([]),e.restore()}const u=a.invulnTimer>0?.45+.55*Math.abs(Math.sin(t.time*26)):1;e.save(),e.translate(r,o),e.rotate(d),e.scale(c,1),e.globalAlpha=u,e.save(),e.globalCompositeOperation="lighter";const f=this.glowCache.getEngineFlame(),v=32+He(-a.vy/420,-.15,.35)*22+Math.sin(t.time*42)*4.5,g=13+Math.cos(t.time*36)*1.4;if(e.drawImage(f,-10-g*.5,a.height*.34,g,v),e.drawImage(f,10-g*.5,a.height*.34,g,v),e.restore(),e.drawImage(h,-a.width*.5,-a.height*.5,a.width,a.height),this.drawPlayerWingBankingGlint(e,h,a.width,a.height,a.roll,a.vx),this.muzzleFlashTimer>0){const m=He(this.muzzleFlashTimer/.055,0,1),y=a.weaponType==="laser"?"purple":a.weaponType==="missile"?"orange":"cyan",M=this.glowCache.getGlowOrb(y),_=18+m*12;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.65*m,e.drawImage(M,-_*.5,-a.height*.48-_*.5,_,_),e.restore()}if(a.hitFlashTimer>0){const m=this.glowCache.getWhiteSilhouette(h);m&&(e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=He(a.hitFlashTimer*5,.25,.82),e.drawImage(m,-a.width*.5,-a.height*.5,a.width,a.height),e.restore())}if(e.restore(),e.save(),e.translate(r,o),e.globalCompositeOperation="lighter",a.shield>0){const m=this.glowCache.getHexShield(),y=90+Math.sin(t.time*4.5)*2.5;e.save(),e.rotate(t.time*.55),e.globalAlpha=.54+.12*Math.sin(t.time*5.2),e.drawImage(m,-y*.5,-y*.5,y,y),e.restore()}else if(a.shieldRechargeTimer>0&&a.shieldRechargeDelay>0){const m=He(1-a.shieldRechargeTimer/a.shieldRechargeDelay,0,1);e.strokeStyle="rgba(72, 232, 255, 0.48)",e.lineWidth=2,e.beginPath(),e.arc(0,0,40,-Math.PI*.5,-Math.PI*.5+Math.PI*2*m),e.stroke()}if(a.shieldBreakFlash>0){const m=He(a.shieldBreakFlash/.45,0,1),y=44+(1-m)*52,M=this.glowCache.getWarningRing("cyan");e.globalAlpha=m*.85,e.drawImage(M,-y,-y,y*2,y*2)}if(t.phase!=="title"){const m=this.glowCache.getHitboxCore(),M=34*(1+.08*Math.sin(t.time*12));e.globalAlpha=.94,e.drawImage(m,-M*.5,-M*.5,M,M)}e.restore()}drawPlayerWingBankingGlint(e,t,n,i,a,r){const o=He(a*.78+r/400*.44,-1,1),l=Math.abs(o);if(l<.06)return;const h=this.glowCache.getWingGlintFrames(t);if(!h||h.length===0)return;const c=h.length-1,d=He((o+1)*.5*c,0,c),u=Math.round(d);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha*=He(.14+l*.42,0,.52),e.drawImage(h[u],-n*.5,-i*.5,n,i),e.restore()}renderPlayerBullets(e,t,n){e.save(),e.globalCompositeOperation="lighter";for(let i=0;i<t.playerBullets.length;i++){const a=t.playerBullets[i];this.drawSinglePlayerBullet(e,a,n)}e.restore()}drawSinglePlayerBullet(e,t,n){const i=xt(t.prevX,t.x,n),a=xt(t.prevY,t.y,n);switch(t.kind){case"plasma":{const r=t.pierce>0||t.width>=16,o=this.glowCache.getPlasmaBolt(r),l=He(t.width*1.55,13,28),h=He(t.height*1.68,28,56),c=Math.atan2(t.vy,t.vx)+Math.PI*.5;e.save(),e.translate(i,a),e.rotate(c),e.globalAlpha=.66,e.drawImage(o,-l*.5,-h*.5,l,h),e.restore();break}case"laser_bolt":case"storm_laser":{const r=Math.atan2(t.vy,t.vx)+Math.PI*.5,o=Math.max(13,t.height*.62),l=He(t.width*.36,2.2,5.5),h=t.color||(t.kind==="storm_laser"?"#62f2ff":"#c070ff");e.save(),e.translate(i,a),e.rotate(r);const c=this.glowCache.getGlowOrbByColor(h);e.globalAlpha=.44,e.drawImage(c,-l*2.5,-o*1.25,l*5,o*2.5),e.globalAlpha=.68,e.fillStyle=h,e.beginPath(),e.ellipse(0,0,l,o,0,0,Math.PI*2),e.fill(),e.globalAlpha=.88,e.fillStyle="#ffffff",e.beginPath(),e.ellipse(0,0,l*.44,o*.76,0,0,Math.PI*2),e.fill(),e.restore();break}case"missile":{if(t.trail.length>=2){e.save(),e.lineCap="round";for(let l=1;l<t.trail.length;l++){const h=l/t.trail.length;e.strokeStyle=l>t.trail.length*.5?"#ffbe55":"#ff6b35",e.globalAlpha=h*.38,e.lineWidth=1.2+h*3.2,e.beginPath(),e.moveTo(t.trail[l-1].x,t.trail[l-1].y),e.lineTo(t.trail[l].x,t.trail[l].y),e.stroke()}e.restore()}const r=Math.atan2(t.vy,t.vx)+Math.PI*.5;e.save(),e.translate(i,a),e.rotate(r);const o=this.glowCache.getMissileFlare();e.globalAlpha=.62,e.drawImage(o,-11,-1,22,22),e.globalAlpha=.92,e.fillStyle="#ff9244",e.beginPath(),e.moveTo(0,-10.5),e.lineTo(3.8,3.8),e.lineTo(0,8.2),e.lineTo(-3.8,3.8),e.closePath(),e.fill(),e.fillStyle="#fff5d6",e.beginPath(),e.ellipse(0,-3,1.6,4.8,0,0,Math.PI*2),e.fill(),e.restore();break}case"wingman":{const r=Math.atan2(t.vy,t.vx)+Math.PI*.5,o=this.glowCache.getGlowOrb("cyan");e.save(),e.translate(i,a),e.rotate(r),e.globalAlpha=.44,e.drawImage(o,-8,-14,16,28),e.globalAlpha=.72,e.fillStyle="#d8fcff",e.beginPath(),e.ellipse(0,0,2.1,8.5,0,0,Math.PI*2),e.fill(),e.restore();break}}}renderPlayerLaser(e,t){const n=t.playerLaser,i=n.x,a=n.y,r=n.endY,o=a-r;if(o<=4)return;const l=.9+.12*Math.sin(t.time*48),h=n.width*l*(n.overloaded?1.15:.92),c=n.color||"#b46cff",d=He(n.intensity,0,1);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=d*.68,e.drawImage(this.glowCache.getPlayerLaserStrip(),i-h*1.25,r,h*2.5,o);const u=2+Math.sin(t.time*52)*.5;e.globalAlpha=d*.42,e.fillStyle="#ff4478",e.fillRect(i-h*.44-u,r,Math.max(1.5,h*.18),o),e.fillStyle="#42f2ff",e.fillRect(i+h*.26+u,r,Math.max(1.5,h*.18),o);const f=Math.max(2.4,h*.32);e.globalAlpha=d*.88,e.fillStyle="#ffffff",e.fillRect(i-f*.5,r,f,o);const p=Math.floor(t.time*40),v=n.overloaded?2:1;for(let y=0;y<v;y++)this.drawOrganicElectricArc(e,i,a,i,r,He(Math.floor(o/34),6,18),h*(y===0?.62:.85),p*13+y*97,y===0?"#78f5ff":"#ff98f0",n.overloaded?1.45:1.15,d*.72,n.overloaded&&y===0);const g=this.glowCache.getGlowOrbByColor(c),m=h*1.9;if(e.globalAlpha=d*.65,e.drawImage(g,i-m*.5,a-m*.5,m,m),r>4){const y=h*(n.overloaded?2.6:2),M=this.glowCache.getGlowOrb("white");e.drawImage(g,i-y*.5,r-y*.5,y,y),e.drawImage(M,i-y*.25,r-y*.25,y*.5,y*.5)}e.restore()}renderActiveSkills(e,t){const n=t.skills.empWaves;if(n.length>0){e.save(),e.globalCompositeOperation="lighter";const a=this.glowCache.getEmpWaveRing();for(let r=0;r<n.length;r++){const o=n[r];if(!o.active||o.alpha<=.01)continue;const l=Math.max(4,o.radius);e.globalAlpha=He(o.alpha*.96,0,1),e.drawImage(a,o.x-l,o.y-l,l*2,l*2);const h=8,c=Math.floor(t.time*36);e.strokeStyle="#a8f8ff",e.globalAlpha=o.alpha*.72,e.lineWidth=1.5,e.beginPath();for(let d=0;d<h;d++){const u=Math.PI*2*d/h+t.time*2.4,f=.24;for(let p=0;p<=3;p++){const v=u+f*p/3,g=Math.sin(d*37.2+p*91.7+c*13.1)*8,m=o.x+Math.cos(v)*(l+g),y=o.y+Math.sin(v)*(l+g);p===0?e.moveTo(m,y):e.lineTo(m,y)}}e.stroke()}e.restore()}const i=t.skills.storm;if(i.active&&i.drones.length>0){e.save(),e.globalCompositeOperation="lighter";const a=new Map;for(let o=0;o<t.enemies.length;o++)a.set(t.enemies[o].id,t.enemies[o]);const r=He(i.timer/.35,0,1);for(let o=0;o<i.drones.length;o++){const l=i.drones[o];if(l.targetId!==null){const c=a.get(l.targetId);c&&(e.strokeStyle=o%2===0?"rgba(56, 232, 255, 0.28)":"rgba(192, 112, 255, 0.28)",e.globalAlpha=r,e.lineWidth=1.3,e.beginPath(),e.moveTo(l.x,l.y),e.lineTo(c.x,c.y),e.stroke())}const h=this.glowCache.getGlowOrb(o%2===0?"cyan":"purple");e.globalAlpha=.58*r,e.drawImage(h,l.x-16,l.y-16,32,32),e.save(),e.translate(l.x,l.y),e.rotate(l.angle+Math.PI*.5),e.globalAlpha=.92*r,e.fillStyle=o%2===0?"#74f5ff":"#d294ff",e.beginPath(),e.moveTo(0,-12),e.lineTo(8,2),e.lineTo(0,9),e.lineTo(-8,2),e.closePath(),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.moveTo(0,-7),e.lineTo(3,1),e.lineTo(0,4.5),e.lineTo(-3,1),e.closePath(),e.fill(),e.restore()}e.restore()}t.skills.beam.active&&this.renderOrbitalBeam(e,t)}renderOrbitalBeam(e,t){const n=t.skills.beam,i=n.x,a=n.y-28;if(e.save(),e.globalCompositeOperation="lighter",n.phase==="charge"){const T=He(1-n.timer/.35,0,1),S=115*(1-T*.78);e.strokeStyle="#aef8ff",e.globalAlpha=.4+T*.55,e.lineWidth=2+T*6,e.beginPath(),e.moveTo(i,a),e.lineTo(i,-20),e.stroke();const w=this.glowCache.getWarningRing("cyan");e.globalAlpha=.85,e.drawImage(w,i-S,a-S,S*2,S*2);const D=this.glowCache.getGlowOrb("white"),C=26+T*74;e.globalAlpha=.95,e.drawImage(D,i-C*.5,a-C*.5,C,C),e.restore();return}const r=1+.06*Math.sin(t.time*54),o=n.phase==="fade"?He(n.timer/.35,0,1):1,l=Math.max(8,n.width*r),h=l*.5,c=-40,d=a-c+20,u=h*1.72;e.globalAlpha=o,e.drawImage(this.glowCache.getOrbitalBeamStrip(),i-u,c,u*2,d);const f=3.6+Math.sin(t.time*68)*1.1,p=Math.max(3,h*.22);e.globalAlpha=.46*o,e.fillStyle="#ff3868",e.fillRect(i-h*.88-f,c,p,d),e.fillStyle="#38f6ff",e.fillRect(i+h*.88-p+f,c,p,d);const v=t.time*18;for(let T=-2;T<=2;T++){if(T===0)continue;const S=i+T*h*.26+Math.sin(v+T*2.1)*3.5;e.globalAlpha=.24*o,e.fillStyle=T%2===0?"#9ef8ff":"#d6b0ff",e.fillRect(S-1.1,c,2.2,d)}const g=Math.floor(t.time*44),m=He(Math.floor(d/42),10,22);this.drawOrganicElectricArc(e,i-h*.62,a,i-h*.56,c,m,h*.34,g*17+11,"#68f4ff",2,.86*o,!0),this.drawOrganicElectricArc(e,i+h*.62,a,i+h*.56,c,m,h*.34,g*19+47,"#c88aff",2,.84*o,!0),this.drawOrganicElectricArc(e,i,a,i,c,m,h*.44,g*23+83,"#ffffff",1.35,.72*o,!1);const y=this.glowCache.getGlowOrb("cyan"),M=this.glowCache.getGlowOrb("gold"),_=this.glowCache.getGlowOrb("white"),A=l*1.75;e.globalAlpha=.8*o,e.drawImage(y,i-A*.5,a-A*.45,A,A*.9),e.drawImage(M,i-A*.32,a-A*.28,A*.64,A*.56),e.drawImage(_,i-A*.22,a-A*.2,A*.44,A*.4);for(let T=0;T<3;T++){const S=-Math.PI*.5+(T-1)*.95+Math.sin(g*1.7+T*4.3)*.35,w=h*(.9+(g+T*7)%5*.14);this.drawOrganicElectricArc(e,i,a,i+Math.cos(S)*w,a+Math.sin(S)*w,4,8,g*29+T*13,"#8cf8ff",1.2,.74*o,!1)}e.restore()}drawOrganicElectricArc(e,t,n,i,a,r,o,l,h,c,d,u){const f=i-t,p=a-n,v=Math.hypot(f,p);if(v<2||r<2||d<=.01)return;const g=Math.min(r,Di.length-1),m=-p/v,y=f/v,M=_=>{const A=Math.sin(_*127.1+l*311.7)*43758.5453;return(A-Math.floor(A))*2-1};Di[0]=t,ji[0]=n;for(let _=1;_<g;_++){const A=_/g,T=Math.sin(A*Math.PI),S=M(_*19.3)*o*(.35+.65*T);Di[_]=t+f*A+m*S,ji[_]=n+p*A+y*S}Di[g]=i,ji[g]=a,e.save(),e.lineCap="round",e.lineJoin="round",e.strokeStyle=h,e.globalAlpha=d*.62,e.lineWidth=c*2.1,e.beginPath(),e.moveTo(Di[0],ji[0]);for(let _=1;_<=g;_++)e.lineTo(Di[_],ji[_]);if(e.stroke(),e.strokeStyle="#ffffff",e.globalAlpha=d*.96,e.lineWidth=Math.max(.85,c*.72),e.stroke(),u&&g>=5)for(let _=0;_<2;_++){const A=He(Math.floor((.25+_*.42+M(_*41+7)*.1)*g),1,g-2),T=Di[A],S=ji[A],w=M(_*73+3)>=0?1:-1,D=Math.min(44,Math.max(14,o*1.45)),C=f/v,P=p/v,I=T+(C*.35+m*w*.85)*D*.55,G=S+(P*.35+y*w*.85)*D*.55,x=I+(C*.55+m*w*.72)*D*.55+m*M(_*13)*5,L=G+(P*.55+y*w*.72)*D*.55+y*M(_*17)*5;e.strokeStyle=h,e.globalAlpha=d*.58,e.lineWidth=Math.max(.9,c*.9),e.beginPath(),e.moveTo(T,S),e.lineTo(I,G),e.lineTo(x,L),e.stroke(),e.strokeStyle="#ffffff",e.globalAlpha=d*.75,e.lineWidth=Math.max(.65,c*.45),e.stroke()}e.restore()}renderEnemyBullets(e,t,n){const i=t.enemyBullets;let a=!1;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=1;for(let r=0;r<i.length;r++){const o=i[r];if(o.shape!=="orb"){a=!0;continue}const l=xt(o.prevX,o.x,n),h=xt(o.prevY,o.y,n),c=this.glowCache.getEnemyBulletOrb(o.color||"#ff2e63"),d=Math.max(16,o.radius*4.18);e.drawImage(c,l-d*.5,h-d*.5,d,d)}if(e.restore(),!!a){e.save(),e.globalCompositeOperation="lighter";for(let r=0;r<i.length;r++){const o=i[r];if(o.shape==="orb")continue;const l=xt(o.prevX,o.x,n),h=xt(o.prevY,o.y,n),c=this.glowCache.getGlowOrbByColor(o.color||"#ff2e63"),d=Math.max(15,o.radius*3);e.globalAlpha=o.grazed?.54:.4,e.drawImage(c,l-d*.5,h-d*.5,d,d)}e.restore(),e.save();for(let r=0;r<i.length;r++){const o=i[r];o.shape!=="orb"&&this.drawEnemyBulletBody(e,o,t.time,n)}e.restore()}}drawEnemyBulletBody(e,t,n,i){const a=Math.max(3.8,t.radius),r=t.color||"#ff2e63",o=t.coreColor||"#ffffff",l="rgba(34, 4, 24, 0.90)",h=xt(t.prevX,t.x,i),c=xt(t.prevY,t.y,i);switch(e.save(),e.translate(h,c),t.shape){case"orb":{e.fillStyle=l,e.beginPath(),e.arc(0,0,a+1.6,0,Math.PI*2),e.fill(),e.fillStyle=r,e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.fill(),e.fillStyle=o,e.beginPath(),e.arc(0,0,a*.54,0,Math.PI*2),e.fill();break}case"needle":{const d=Math.atan2(t.vy,t.vx)+Math.PI*.5;e.rotate(d);const u=a*2.4,f=a*.72;e.fillStyle=l,e.beginPath(),e.moveTo(0,-u-1.6),e.lineTo(f+1.6,u*.45),e.lineTo(0,u*.85+1.6),e.lineTo(-f-1.6,u*.45),e.closePath(),e.fill(),e.fillStyle=r,e.beginPath(),e.moveTo(0,-u),e.lineTo(f,u*.42),e.lineTo(0,u*.78),e.lineTo(-f,u*.42),e.closePath(),e.fill(),e.fillStyle=o,e.beginPath(),e.ellipse(0,-u*.15,f*.45,u*.45,0,0,Math.PI*2),e.fill();break}case"diamond":{e.rotate(t.angle+n*4);const d=a*1.35;e.fillStyle=l,e.beginPath(),e.moveTo(0,-d-1.6),e.lineTo(d*.82+1.6,0),e.lineTo(0,d+1.6),e.lineTo(-d*.82-1.6,0),e.closePath(),e.fill(),e.fillStyle=r,e.beginPath(),e.moveTo(0,-d),e.lineTo(d*.78,0),e.lineTo(0,d),e.lineTo(-d*.78,0),e.closePath(),e.fill(),e.fillStyle=o,e.beginPath(),e.moveTo(0,-d*.55),e.lineTo(d*.42,0),e.lineTo(0,d*.55),e.lineTo(-d*.42,0),e.closePath(),e.fill();break}case"ring":{e.strokeStyle=l,e.lineWidth=4.6,e.beginPath(),e.arc(0,0,a*1.05,0,Math.PI*2),e.stroke(),e.strokeStyle=r,e.lineWidth=2.8,e.beginPath(),e.arc(0,0,a*1.05,0,Math.PI*2),e.stroke(),e.strokeStyle=o,e.lineWidth=1.2,e.beginPath(),e.arc(0,0,a*1.05,0,Math.PI*2),e.stroke();break}case"homing":{const d=n*8+t.id;e.rotate(d),e.fillStyle=l,e.beginPath(),e.arc(0,0,a*1.25,0,Math.PI*2),e.fill(),e.fillStyle=r,e.beginPath();for(let u=0;u<6;u++){const f=Math.PI/3*u,p=u%2===0?a*1.35:a*.65,v=Math.cos(f)*p,g=Math.sin(f)*p;u===0?e.moveTo(v,g):e.lineTo(v,g)}e.closePath(),e.fill(),e.fillStyle=o,e.beginPath(),e.arc(0,0,a*.5,0,Math.PI*2),e.fill();break}}e.restore()}renderScreenPostEffects(e,t){const n=Math.max(this.bulletTimeTint*.72,He(t.screen.vignetteAlpha,0,.85));if(n>.01&&(e.save(),this.bulletTimeTint>=t.screen.vignetteAlpha?(e.globalAlpha=He(n,0,1),e.drawImage(this.glowCache.getBulletTimeVignette(),0,0,X,Ce)):(e.strokeStyle=t.screen.vignetteColor||"rgba(56, 232, 255, 0.4)",e.globalAlpha=He(n*.65,0,.55),e.lineWidth=10,e.strokeRect(5,5,X-10,Ce-10)),this.bulletTimeTint>.08&&(e.strokeStyle=`rgba(116, 245, 255, ${.42*this.bulletTimeTint})`,e.globalAlpha=1,e.lineWidth=4,e.strokeRect(2,2,X-4,Ce-4)),e.restore()),this.letterboxAmount>.01){const i=44*this.letterboxAmount;e.save(),e.fillStyle="#040610",e.fillRect(0,0,X,i),e.fillRect(0,Ce-i,X,i),e.fillStyle=`rgba(56, 232, 255, ${.55*this.letterboxAmount})`,e.fillRect(0,i-1.5,X,1.5),e.fillRect(0,Ce-i,X,1.5),e.restore()}t.screen.flashAlpha>.008&&(e.save(),e.globalAlpha=He(t.screen.flashAlpha,0,.85),e.fillStyle=t.screen.flashColor||"#ffffff",e.fillRect(0,0,X,Ce),e.restore()),t.boss.warningActive?this.renderWarningBanner(e,t):t.screen.bannerTimer>0&&t.screen.bannerText&&this.renderStageBanner(e,t)}renderWarningBanner(e,t){const n=Ce*.36,i=128,a=.65+.35*Math.sin(t.time*14);e.save();const r=e.createLinearGradient(0,n-i*.5,0,n+i*.5);r.addColorStop(0,"rgba(32, 4, 24, 0)"),r.addColorStop(.18,"rgba(38, 6, 30, 0.84)"),r.addColorStop(.82,"rgba(38, 6, 30, 0.84)"),r.addColorStop(1,"rgba(32, 4, 24, 0)"),e.fillStyle=r,e.fillRect(0,n-i*.5,X,i);const o=8,l=t.time*90%28;e.fillStyle=`rgba(255, 52, 132, ${.85*a})`;for(const h of[n-i*.5+10,n+i*.5-18]){e.save(),e.beginPath(),e.rect(0,h,X,o),e.clip();for(let c=-40+l;c<X+40;c+=28)e.beginPath(),e.moveTo(c,h+o),e.lineTo(c+12,h),e.lineTo(c+22,h),e.lineTo(c+10,h+o),e.closePath(),e.fill();e.restore()}e.textAlign="center",e.textBaseline="middle",e.font='900 42px "Orbitron", "Rajdhani", sans-serif',e.fillStyle=`rgba(255, 76, 152, ${a})`,e.fillText("WARNING",X*.5,n-12),e.font='700 15px "Orbitron", "PingFang SC", sans-serif',e.fillStyle="#ffe5f3",e.fillText(`高能旗舰接近 · ${t.boss.name}`,X*.5,n+26),e.restore()}renderStageBanner(e,t){const n=t.screen.bannerTimer,i=He(n/.45,0,1),a=t.screen.bannerColor||"#38e8ff",r=Ce*.3,o=t.screen.bannerSubtext?88:64;e.save(),e.globalAlpha=i;const l=e.createLinearGradient(0,0,X,0);l.addColorStop(0,"rgba(6, 12, 32, 0)"),l.addColorStop(.18,"rgba(8, 16, 40, 0.78)"),l.addColorStop(.82,"rgba(8, 16, 40, 0.78)"),l.addColorStop(1,"rgba(6, 12, 32, 0)"),e.fillStyle=l,e.fillRect(0,r-o*.5,X,o);const h=e.createLinearGradient(40,0,X-40,0);h.addColorStop(0,"rgba(56, 232, 255, 0)"),h.addColorStop(.5,a),h.addColorStop(1,"rgba(56, 232, 255, 0)"),e.fillStyle=h,e.fillRect(40,r-o*.5,X-80,2),e.fillRect(40,r+o*.5-2,X-80,2),e.textAlign="center",e.textBaseline="middle",e.font='800 24px "Orbitron", "PingFang SC", "Microsoft YaHei", sans-serif',e.fillStyle="#ffffff",e.fillText(t.screen.bannerText,X*.5,t.screen.bannerSubtext?r-11:r),t.screen.bannerSubtext&&(e.font='600 13px "Rajdhani", "PingFang SC", "Microsoft YaHei", sans-serif',e.fillStyle=a,e.fillText(t.screen.bannerSubtext,X*.5,r+18)),e.restore()}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jl="187",$p=0,ec=1,Kp=2,gr=1,Kd=2,Vs=3,Wi=0,ln=1,_n=2,Hi=0,$s=1,Qt=2,tc=3,nc=4,Jp=5,gs=100,Zp=101,Qp=102,jp=103,e0=104,t0=200,n0=201,i0=202,s0=203,Jd=204,Zd=205,a0=206,r0=207,o0=208,l0=209,h0=210,c0=211,d0=212,u0=213,f0=214,Zo=0,Qo=1,jo=2,ia=3,el=4,tl=5,nl=6,il=7,Zl=0,p0=1,m0=2,oi=0,Ql=1,jl=2,eh=3,Wr=4,th=5,nh=6,ih=7,Qd=300,bs=301,sa=302,ro=303,oo=304,aa=1e3,ai=1001,sl=1002,Xt=1003,g0=1004,Da=1005,cn=1006,lo=1007,xi=1008,Mn=1009,jd=1010,eu=1011,ra=1012,sh=1013,Yn=1014,Nn=1015,un=1016,ah=1017,rh=1018,ws=1020,tu=35902,nu=35899,iu=1021,su=1022,Xn=1023,Ti=1026,bi=1027,oh=1028,lh=1029,Vi=1030,hh=1031,ch=1033,vr=33776,yr=33777,Sr=33778,_r=33779,al=35840,rl=35841,ol=35842,ll=35843,hl=36196,cl=37492,dl=37496,ul=37488,fl=37489,Ar=37490,pl=37491,ml=37808,gl=37809,vl=37810,yl=37811,Sl=37812,_l=37813,Ml=37814,xl=37815,bl=37816,wl=37817,Tl=37818,El=37819,Al=37820,Cl=37821,Rl=36492,Pl=36494,Ll=36495,Dl=36283,Il=36284,Cr=36285,kl=36286,v0=3200,Rr=0,y0=1,Mi="",Ht="srgb",Pr="srgb-linear",Lr="linear",ut="srgb",ho=7680,S0=519,_0=512,M0=513,x0=514,au=515,b0=516,w0=517,ru=518,ou=519,T0=35044,ic="300 es",Un=2e3,oa=2001;function E0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function A0(){const s=Dr("canvas");return s.style.display="block",s}const sc={};function ac(...s){const e="THREE."+s.shift();console.log(e,...s)}function lu(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function We(...s){s=lu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function lt(...s){s=lu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function _s(...s){const e=s.join(" ");e in sc||(sc[e]=!0,We(...s))}function C0(s,e,t){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const R0={[Zo]:Zo,[jo]:nl,[el]:el,[ia]:tl,[Qo]:Qo,[nl]:jo,[il]:il,[tl]:ia};class $i{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const a=i.indexOf(t);a!==-1&&i.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,e);e.target=null}}}const $t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rc=1234567;const Ks=Math.PI/180,la=180/Math.PI;function Ki(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[s&255]+$t[s>>8&255]+$t[s>>16&255]+$t[s>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function dh(s,e){return(s%e+e)%e}function P0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function L0(s,e,t){return s!==e?(t-s)/(e-s):0}function Js(s,e,t){return(1-t)*s+t*e}function D0(s,e,t,n){return Js(s,e,1-Math.exp(-t*n))}function I0(s,e=1){return e-Math.abs(dh(s,e*2)-e)}function k0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function N0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function U0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function F0(s,e){return s+Math.random()*(e-s)}function B0(s){return s*(.5-Math.random())}function O0(s){s!==void 0&&(rc=s);let e=rc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function G0(s){return s*Ks}function z0(s){return s*la}function H0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function W0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function hu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function V0(s,e,t,n,i){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),h=a((e+n)/2),c=r((e+n)/2),d=a((e-n)/2),u=r((e-n)/2),f=a((n-e)/2),p=r((n-e)/2);switch(i){case"XYX":s.set(o*c,l*d,l*u,o*h);break;case"YZY":s.set(l*u,o*c,l*d,o*h);break;case"ZXZ":s.set(l*d,l*u,o*c,o*h);break;case"XZX":s.set(o*c,l*p,l*f,o*h);break;case"YXY":s.set(l*f,o*c,l*p,o*h);break;case"ZYZ":s.set(l*p,l*f,o*c,o*h);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function uh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cu(s,e){if(e.constructor===Float32Array)return s;const t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function du(s,e){if(e.constructor===Float32Array)return s;const t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const uu={DEG2RAD:Ks,RAD2DEG:la,generateUUID:Ki,clamp:Qe,euclideanModulo:dh,mapLinear:P0,inverseLerp:L0,lerp:Js,damp:D0,pingpong:I0,smoothstep:k0,smootherstep:N0,randInt:U0,randFloat:F0,randFloatSpread:B0,seededRandom:O0,degToRad:G0,radToDeg:z0,isPowerOfTwo:H0,ceilPowerOfTwo:W0,floorPowerOfTwo:hu,setQuaternionFromProperEuler:V0,normalize:du,denormalize:cu};class se{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*i+e.x,this.y=a*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rs{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,a,r,o){let l=n[i+0],h=n[i+1],c=n[i+2],d=n[i+3],u=a[r+0],f=a[r+1],p=a[r+2],v=a[r+3];if(d!==v||l!==u||h!==f||c!==p){let g=l*u+h*f+c*p+d*v;g<0&&(u=-u,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){const y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,o=Math.sin(o*y)/M,l=l*m+u*o,h=h*m+f*o,c=c*m+p*o,d=d*m+v*o}else{l=l*m+u*o,h=h*m+f*o,c=c*m+p*o,d=d*m+v*o;const y=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=y,h*=y,c*=y,d*=y}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,a,r){const o=n[i],l=n[i+1],h=n[i+2],c=n[i+3],d=a[r],u=a[r+1],f=a[r+2],p=a[r+3];return e[t]=o*p+c*d+l*f-h*u,e[t+1]=l*p+c*u+h*d-o*f,e[t+2]=h*p+c*f+o*u-l*d,e[t+3]=c*p-o*d-l*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(i/2),d=o(a/2),u=l(n/2),f=l(i/2),p=l(a/2);switch(r){case"XYZ":this._x=u*c*d+h*f*p,this._y=h*f*d-u*c*p,this._z=h*c*p+u*f*d,this._w=h*c*d-u*f*p;break;case"YXZ":this._x=u*c*d+h*f*p,this._y=h*f*d-u*c*p,this._z=h*c*p-u*f*d,this._w=h*c*d+u*f*p;break;case"ZXY":this._x=u*c*d-h*f*p,this._y=h*f*d+u*c*p,this._z=h*c*p+u*f*d,this._w=h*c*d-u*f*p;break;case"ZYX":this._x=u*c*d-h*f*p,this._y=h*f*d+u*c*p,this._z=h*c*p-u*f*d,this._w=h*c*d+u*f*p;break;case"YZX":this._x=u*c*d+h*f*p,this._y=h*f*d+u*c*p,this._z=h*c*p-u*f*d,this._w=h*c*d-u*f*p;break;case"XZY":this._x=u*c*d-h*f*p,this._y=h*f*d-u*c*p,this._z=h*c*p+u*f*d,this._w=h*c*d+u*f*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],a=t[8],r=t[1],o=t[5],l=t[9],h=t[2],c=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(a-h)*f,this._z=(r-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(a+h)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(a-h)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(r-i)/f,this._x=(a+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,a=e._z,r=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=n*c+r*o+i*h-a*l,this._y=i*c+r*l+a*o-n*h,this._z=a*c+r*h+n*l-i*o,this._w=r*c-n*o-i*l-a*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,t=Math.sin(t*h)/c,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*i,this.y=a[1]*t+a[4]*n+a[7]*i,this.z=a[2]*t+a[5]*n+a[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,a=e.x,r=e.y,o=e.z,l=e.w,h=2*(r*i-o*n),c=2*(o*t-a*i),d=2*(a*n-r*t);return this.x=t+l*h+r*d-o*c,this.y=n+l*c+o*h-a*d,this.z=i+l*d+a*c-r*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i,this.y=a[1]*t+a[5]*n+a[9]*i,this.z=a[2]*t+a[6]*n+a[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return co.copy(this).projectOnVector(e),this.sub(co)}reflect(e){return this.sub(co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const co=new F,oc=new Rs;class qe{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,a,r,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,h)}set(e,t,n,i,a,r,o,l,h){const c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=a,c[5]=l,c[6]=n,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],y=i[1],M=i[4],_=i[7],A=i[2],T=i[5],S=i[8];return a[0]=r*v+o*y+l*A,a[3]=r*g+o*M+l*T,a[6]=r*m+o*_+l*S,a[1]=h*v+c*y+d*A,a[4]=h*g+c*M+d*T,a[7]=h*m+c*_+d*S,a[2]=u*v+f*y+p*A,a[5]=u*g+f*M+p*T,a[8]=u*m+f*_+p*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*r*c-t*o*h-n*a*c+n*o*l+i*a*h-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=c*r-o*h,u=o*l-c*a,f=h*a-r*l,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(i*h-c*n)*v,e[2]=(o*n-i*r)*v,e[3]=u*v,e[4]=(c*t-i*l)*v,e[5]=(i*a-o*t)*v,e[6]=f*v,e[7]=(n*l-h*t)*v,e[8]=(r*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,a,r,o){const l=Math.cos(a),h=Math.sin(a);return this.set(n*l,n*h,-n*(l*r+h*o)+r+e,-i*h,i*l,-i*(-h*r+l*o)+o+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uo.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uo.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const uo=new qe,lc=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X0(){const s={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(i,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ut&&(i.r=li(i.r),i.g=li(i.g),i.b=li(i.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[a].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ut&&(i.r=Ms(i.r),i.g=Ms(i.g),i.b=Ms(i.b))),i},workingToColorSpace:function(i,a){return this.convert(i,this.workingColorSpace,a)},colorSpaceToWorking:function(i,a){return this.convert(i,a,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?Lr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,a=this.workingColorSpace){return i.fromArray(this.spaces[a].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,a,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Pr]:{primaries:e,whitePoint:n,transfer:Lr,toXYZ:lc,fromXYZ:hc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:lc,fromXYZ:hc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),s}const rt=X0();function li(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let es;class Y0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{es===void 0&&(es=Dr("canvas")),es.width=e.width,es.height=e.height;const i=es.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Dr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=li(a[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let q0=0;class fh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(fo(i[r].image)):a.push(fo(i[r]))}else a=fo(i);n.url=a}return t||(e.images[this.uuid]=n),n}}function fo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Y0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let $0=0;const po=new F;class en extends $i{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,n=ai,i=ai,a=cn,r=xi,o=Xn,l=Mn,h=en.DEFAULT_ANISOTROPY,c=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Ki(),this.name="",this.source=new fh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(po).x}get height(){return this.source.getSize(po).y}get depth(){return this.source.getSize(po).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case aa:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case aa:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Qd;en.DEFAULT_ANISOTROPY=1;class Rt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,a;const l=e.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(h+1)/2,_=(f+1)/2,A=(m+1)/2,T=(c+u)/4,S=(d+v)/4,w=(p+g)/4;return M>_&&M>A?M<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(M),i=T/n,a=S/n):_>A?_<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(_),n=T/i,a=w/i):A<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(A),n=S/a,i=w/a),this.set(n,i,a,t),this}let y=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(d-v)/y,this.z=(u-c)/y,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class K0 extends $i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];const i=n.count;for(let a=0;a<i;a++)this.textures[a]=new en({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new fh(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends K0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class fu extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class J0 extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class pt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,a,r,o,l,h,c,d,u,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,a,r,o,l,h,c,d,u,f,p,v,g)}set(e,t,n,i,a,r,o,l,h,c,d,u,f,p,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/ts.setFromMatrixColumn(e,0).length(),a=1/ts.setFromMatrixColumn(e,1).length(),r=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const u=r*c,f=r*d,p=o*c,v=o*d;t[0]=l*c,t[4]=-l*d,t[8]=h,t[1]=f+p*h,t[5]=u-v*h,t[9]=-o*l,t[2]=v-u*h,t[6]=p+f*h,t[10]=r*l}else if(e.order==="YXZ"){const u=l*c,f=l*d,p=h*c,v=h*d;t[0]=u+v*o,t[4]=p*o-f,t[8]=r*h,t[1]=r*d,t[5]=r*c,t[9]=-o,t[2]=f*o-p,t[6]=v+u*o,t[10]=r*l}else if(e.order==="ZXY"){const u=l*c,f=l*d,p=h*c,v=h*d;t[0]=u-v*o,t[4]=-r*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=r*c,t[9]=v-u*o,t[2]=-r*h,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const u=r*c,f=r*d,p=o*c,v=o*d;t[0]=l*c,t[4]=p*h-f,t[8]=u*h+v,t[1]=l*d,t[5]=v*h+u,t[9]=f*h-p,t[2]=-h,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,f=r*h,p=o*l,v=o*h;t[0]=l*c,t[4]=v-u*d,t[8]=p*d+f,t[1]=d,t[5]=r*c,t[9]=-o*c,t[2]=-h*c,t[6]=f*d+p,t[10]=u-v*d}else if(e.order==="XZY"){const u=r*l,f=r*h,p=o*l,v=o*h;t[0]=l*c,t[4]=-d,t[8]=h*c,t[1]=u*d+v,t[5]=r*c,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*c,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z0,e,Q0)}lookAt(e,t,n){const i=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),ui.crossVectors(n,mn),ui.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),ui.crossVectors(n,mn)),ui.normalize(),Ia.crossVectors(mn,ui),i[0]=ui.x,i[4]=Ia.x,i[8]=mn.x,i[1]=ui.y,i[5]=Ia.y,i[9]=mn.y,i[2]=ui.z,i[6]=Ia.z,i[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],y=n[3],M=n[7],_=n[11],A=n[15],T=i[0],S=i[4],w=i[8],D=i[12],C=i[1],P=i[5],I=i[9],G=i[13],x=i[2],L=i[6],B=i[10],z=i[14],ne=i[3],O=i[7],q=i[11],j=i[15];return a[0]=r*T+o*C+l*x+h*ne,a[4]=r*S+o*P+l*L+h*O,a[8]=r*w+o*I+l*B+h*q,a[12]=r*D+o*G+l*z+h*j,a[1]=c*T+d*C+u*x+f*ne,a[5]=c*S+d*P+u*L+f*O,a[9]=c*w+d*I+u*B+f*q,a[13]=c*D+d*G+u*z+f*j,a[2]=p*T+v*C+g*x+m*ne,a[6]=p*S+v*P+g*L+m*O,a[10]=p*w+v*I+g*B+m*q,a[14]=p*D+v*G+g*z+m*j,a[3]=y*T+M*C+_*x+A*ne,a[7]=y*S+M*P+_*L+A*O,a[11]=y*w+M*I+_*B+A*q,a[15]=y*D+M*G+_*z+A*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[12],r=e[1],o=e[5],l=e[9],h=e[13],c=e[2],d=e[6],u=e[10],f=e[14],p=e[3],v=e[7],g=e[11],m=e[15],y=l*f-h*u,M=o*f-h*d,_=o*u-l*d,A=r*f-h*c,T=r*u-l*c,S=r*d-o*c;return t*(v*y-g*M+m*_)-n*(p*y-g*A+m*T)+i*(p*M-v*A+m*S)-a*(p*_-v*T+g*S)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],a=e[1],r=e[5],o=e[9],l=e[2],h=e[6],c=e[10];return t*(r*c-o*h)-n*(a*c-o*l)+i*(a*h-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=e[9],u=e[10],f=e[11],p=e[12],v=e[13],g=e[14],m=e[15],y=t*o-n*r,M=t*l-i*r,_=t*h-a*r,A=n*l-i*o,T=n*h-a*o,S=i*h-a*l,w=c*v-d*p,D=c*g-u*p,C=c*m-f*p,P=d*g-u*v,I=d*m-f*v,G=u*m-f*g,x=y*G-M*I+_*P+A*C-T*D+S*w;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/x;return e[0]=(o*G-l*I+h*P)*L,e[1]=(i*I-n*G-a*P)*L,e[2]=(v*S-g*T+m*A)*L,e[3]=(u*T-d*S-f*A)*L,e[4]=(l*C-r*G-h*D)*L,e[5]=(t*G-i*C+a*D)*L,e[6]=(g*_-p*S-m*M)*L,e[7]=(c*S-u*_+f*M)*L,e[8]=(r*I-o*C+h*w)*L,e[9]=(n*C-t*I-a*w)*L,e[10]=(p*T-v*_+m*y)*L,e[11]=(d*_-c*T-f*y)*L,e[12]=(o*D-r*P-l*w)*L,e[13]=(t*P-n*D+i*w)*L,e[14]=(v*M-p*A-g*y)*L,e[15]=(c*A-d*M+u*y)*L,this}scale(e){const t=this.elements,n=e.x,i=e.y,a=e.z;return t[0]*=n,t[4]*=i,t[8]*=a,t[1]*=n,t[5]*=i,t[9]*=a,t[2]*=n,t[6]*=i,t[10]*=a,t[3]*=n,t[7]*=i,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,h=a*r,c=a*o;return this.set(h*r+n,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+n,c*l-i*r,0,h*l-i*o,c*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,a,r){return this.set(1,n,a,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,h=a+a,c=r+r,d=o+o,u=a*h,f=a*c,p=a*d,v=r*c,g=r*d,m=o*d,y=l*h,M=l*c,_=l*d,A=n.x,T=n.y,S=n.z;return i[0]=(1-(v+m))*A,i[1]=(f+_)*A,i[2]=(p-M)*A,i[3]=0,i[4]=(f-_)*T,i[5]=(1-(u+m))*T,i[6]=(g+y)*T,i[7]=0,i[8]=(p+M)*S,i[9]=(g-y)*S,i[10]=(1-(u+v))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=ts.set(i[0],i[1],i[2]).length();const o=ts.set(i[4],i[5],i[6]).length(),l=ts.set(i[8],i[9],i[10]).length();a<0&&(r=-r),Cn.copy(this);const h=1/r,c=1/o,d=1/l;return Cn.elements[0]*=h,Cn.elements[1]*=h,Cn.elements[2]*=h,Cn.elements[4]*=c,Cn.elements[5]*=c,Cn.elements[6]*=c,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,t.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,i,a,r,o=Un,l=!1){const h=this.elements,c=2*a/(t-e),d=2*a/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let p,v;if(l)p=a/(r-a),v=r*a/(r-a);else if(o===Un)p=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===oa)p=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,i,a,r,o=Un,l=!1){const h=this.elements,c=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i);let p,v;if(l)p=1/(r-a),v=r/(r-a);else if(o===Un)p=-2/(r-a),v=-(r+a)/(r-a);else if(o===oa)p=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ts=new F,Cn=new pt,Z0=new F(0,0,0),Q0=new F(1,1,1),ui=new F,Ia=new F,mn=new F,cc=new pt,dc=new Rs;class hi{constructor(e=0,t=0,n=0,i=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,a=i[0],r=i[4],o=i[8],l=i[1],h=i[5],c=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dc.setFromEuler(this),this.setFromQuaternion(dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class ph{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let j0=0;const uc=new F,ns=new Rs,Jn=new pt,ka=new F,Us=new F,em=new F,tm=new Rs,fc=new F(1,0,0),pc=new F(0,1,0),mc=new F(0,0,1),gc={type:"added"},nm={type:"removed"},is={type:"childadded",child:null},mo={type:"childremoved",child:null};class kt extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new F,t=new hi,n=new Rs,i=new F(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pt},normalMatrix:{value:new qe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(fc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return uc.copy(e).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Us,ka,this.up):Jn.lookAt(ka,Us,this.up),this.quaternion.setFromRotationMatrix(Jn),i&&(Jn.extractRotation(i.matrixWorld),ns.setFromRotationMatrix(Jn),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),is.child=e,this.dispatchEvent(is),is.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nm),mo.child=e,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*i,a[13]+=n-a[1]*t-a[5]*n-a[9]*i,a[14]+=i-a[2]*t-a[6]*n-a[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(a(e.materials,this.material[l]));i.material=o}else i.material=a(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),h=r(e.textures),c=r(e.images),d=r(e.shapes),u=r(e.skeletons),f=r(e.animations),p=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}kt.DEFAULT_UP=new F(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class zt extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const im={type:"move"};class go{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){r=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),m=this._getHandJoint(h,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,p=.005;h.inputState.pinching&&u>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(im)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Na={h:0,s:0,l:0};function vo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=dh(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=vo(r,a,e+1/3),this.g=vo(r,a,e),this.b=vo(r,a,e-1/3)}return rt.colorSpaceToWorking(this,i),this}setStyle(e,t=Ht){function n(a){a!==void 0&&parseFloat(a)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=pu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return rt.workingToColorSpace(Kt.copy(this),e),Math.round(Qe(Kt.r*255,0,255))*65536+Math.round(Qe(Kt.g*255,0,255))*256+Math.round(Qe(Kt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Kt.copy(this),t);const n=Kt.r,i=Kt.g,a=Kt.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,h;const c=(o+r)/2;if(o===r)l=0,h=0;else{const d=r-o;switch(h=c<=.5?d/(r+o):d/(2-r-o),r){case n:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-n)/d+2;break;case a:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Ht){rt.workingToColorSpace(Kt.copy(this),e);const t=Kt.r,n=Kt.g,i=Kt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Na);const n=Js(fi.h,Na.h,t),i=Js(fi.s,Na.s,t),a=Js(fi.l,Na.l,t);return this.setHSL(n,i,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*i,this.g=a[1]*t+a[4]*n+a[7]*i,this.b=a[2]*t+a[5]*n+a[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new le;le.NAMES=pu;class mh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new le(e),this.density=t}clone(){return new mh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class mu extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Rn=new F,Zn=new F,yo=new F,Qn=new F,ss=new F,as=new F,vc=new F,So=new F,_o=new F,Mo=new F,xo=new Rt,bo=new Rt,wo=new Rt;class kn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Rn.subVectors(e,t),i.cross(Rn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(e,t,n,i,a){Rn.subVectors(i,t),Zn.subVectors(n,t),yo.subVectors(e,t);const r=Rn.dot(Rn),o=Rn.dot(Zn),l=Rn.dot(yo),h=Zn.dot(Zn),c=Zn.dot(yo),d=r*h-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(h*l-o*c)*u,p=(r*c-o*l)*u;return a.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,i,a,r,o,l){return this.getBarycoord(e,t,n,i,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Qn.x),l.addScaledVector(r,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(e,t,n,i,a,r){return xo.setScalar(0),bo.setScalar(0),wo.setScalar(0),xo.fromBufferAttribute(e,t),bo.fromBufferAttribute(e,n),wo.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(xo,a.x),r.addScaledVector(bo,a.y),r.addScaledVector(wo,a.z),r}static isFrontFacing(e,t,n,i){return Rn.subVectors(n,t),Zn.subVectors(e,t),Rn.cross(Zn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Rn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,a){return kn.getInterpolation(e,this.a,this.b,this.c,t,n,i,a)}containsPoint(e){return kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,a=this.c;let r,o;ss.subVectors(i,n),as.subVectors(a,n),So.subVectors(e,n);const l=ss.dot(So),h=as.dot(So);if(l<=0&&h<=0)return t.copy(n);_o.subVectors(e,i);const c=ss.dot(_o),d=as.dot(_o);if(c>=0&&d<=c)return t.copy(i);const u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return r=l/(l-c),t.copy(n).addScaledVector(ss,r);Mo.subVectors(e,a);const f=ss.dot(Mo),p=as.dot(Mo);if(p>=0&&f<=p)return t.copy(a);const v=f*h-l*p;if(v<=0&&h>=0&&p<=0)return o=h/(h-p),t.copy(n).addScaledVector(as,o);const g=c*p-f*d;if(g<=0&&d-c>=0&&f-p>=0)return vc.subVectors(a,i),o=(d-c)/(d-c+(f-p)),t.copy(i).addScaledVector(vc,o);const m=1/(g+v+u);return r=v*m,o=u*m,t.copy(n).addScaledVector(ss,r).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ji{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Pn):Pn.fromBufferAttribute(a,r),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}const i=e.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),Fa.subVectors(this.max,Fs),rs.subVectors(e.a,Fs),os.subVectors(e.b,Fs),ls.subVectors(e.c,Fs),pi.subVectors(os,rs),mi.subVectors(ls,os),Ii.subVectors(rs,ls);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Ii.z,Ii.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Ii.z,0,-Ii.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Ii.y,Ii.x,0];return!To(t,rs,os,ls,Fa)||(t=[1,0,0,0,1,0,0,0,1],!To(t,rs,os,ls,Fa))?!1:(Ba.crossVectors(pi,mi),t=[Ba.x,Ba.y,Ba.z],To(t,rs,os,ls,Fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const jn=[new F,new F,new F,new F,new F,new F,new F,new F],Pn=new F,Ua=new Ji,rs=new F,os=new F,ls=new F,pi=new F,mi=new F,Ii=new F,Fs=new F,Fa=new F,Ba=new F,ki=new F;function To(s,e,t,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){ki.fromArray(s,a);const o=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),l=e.dot(ki),h=t.dot(ki),c=n.dot(ki);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Dt=new F,Oa=new se;let sm=0;class wi extends $i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=T0,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=e!==void 0?uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):du(e,this.array)}}class gu extends wi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vu extends wi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class mt extends wi{constructor(e,t,n){super(new Float32Array(e),t,n)}}const am=new Ji,Bs=new F,Eo=new F;class xa{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):am.setFromPoints(e).getCenter(n);let i=0;for(let a=0,r=e.length;a<r;a++)i=Math.max(i,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);const t=Bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Bs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(Eo)),this.expandByPoint(Bs.copy(e.center).sub(Eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let rm=0;const wn=new pt,Ao=new kt,hs=new F,gn=new Ji,Os=new Ji,Ot=new F;class pn extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(E0(e)?vu:gu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new qe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Ao.lookAt(e),Ao.updateMatrix(),this.applyMatrix4(Ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,a=e.length;i<a;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new mt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const a=t[n];gn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(gn.min,Os.min),gn.expandByPoint(Ot),Ot.addVectors(gn.max,Os.max),gn.expandByPoint(Ot)):(gn.expandByPoint(Os.min),gn.expandByPoint(Os.max))}gn.getCenter(n);let i=0;for(let a=0,r=e.count;a<r;a++)Ot.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(Ot));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ot.fromBufferAttribute(o,h),l&&(hs.fromBufferAttribute(e,h),Ot.add(hs)),i=Math.max(i,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new wi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],h=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new F,l[D]=new F;const c=new F,d=new F,u=new F,f=new se,p=new se,v=new se,g=new F,m=new F;function y(D,C,P){h[D]=h[C]=h[P]=1,c.fromBufferAttribute(n,D),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,P),f.fromBufferAttribute(a,D),p.fromBufferAttribute(a,C),v.fromBufferAttribute(a,P),d.sub(c),u.sub(c),p.sub(f),v.sub(f);const I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(I),o[D].add(g),o[C].add(g),o[P].add(g),l[D].add(m),l[C].add(m),l[P].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,C=M.length;D<C;++D){const P=M[D],I=P.start,G=P.count;for(let x=I,L=I+G;x<L;x+=3)y(e.getX(x+0),e.getX(x+1),e.getX(x+2))}const _=new F,A=new F,T=new F,S=new F;function w(D){T.fromBufferAttribute(i,D),S.copy(T);const C=o[D];_.copy(C),_.sub(T.multiplyScalar(T.dot(C))).normalize(),A.crossVectors(S,C);const I=A.dot(l[D])<0?-1:1;r.setXYZW(D,_.x,_.y,_.z,I)}for(let D=0,C=n.count;D<C;++D)h[D]&&w(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new F,a=new F,r=new F,o=new F,l=new F,h=new F,c=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),c.subVectors(r,a),d.subVectors(i,a),c.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,a),d.subVectors(i,a),c.cross(d),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){const h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c);let f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*c;for(let m=0;m<c;m++)u[p++]=h[f++]}return new wi(u,c,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pn,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=e(l,n);t.setAttribute(o,h)}const a=this.morphAttributes;for(const o in a){const l=[],h=a[o];for(let c=0,d=h.length;c<d;c++){const u=h[c],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const h=r[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const h=n[l];e.data.attributes[l]=h.toJSON(e.data)}const i={};let a=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){const f=h[d];c.push(f.toJSON(e.data))}c.length>0&&(i[l]=c,a=!0)}a&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(t))}const a=e.morphAttributes;for(const h in a){const c=[],d=a[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let h=0,c=r.length;h<c;h++){const d=r[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Co=new F,om=new F,lm=new qe;class ni{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Co.subVectors(n,t).cross(om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(Co),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||lm.getNormalMatrix(e),i=this.coplanarPoint(Co).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let hm=0;class Zi extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=$s,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jd,this.blendDst=Zd,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=S0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=i(e.textures),r=i(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ei=new F,Ro=new F,Ga=new F,za=new F;class yu{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ro.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),za.copy(this.origin).sub(Ro);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Ga),o=za.dot(this.direction),l=-za.dot(Ga),h=za.lengthSq(),c=Math.abs(1-r*r);let d,u,f,p;if(c>0)if(d=r*l-o,u=r*o-l,p=a*c,d>=0)if(u>=-p)if(u<=p){const v=1/c;d*=v,u*=v,f=d*(d+r*u+2*o)+u*(r*d+u+2*l)+h}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+h;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+h;else u<=-p?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+h):u<=p?(d=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+h):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+h);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ro).addScaledVector(Ga,u),f}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);const n=ei.dot(this.direction),i=ei.dot(ei)-n*n,a=e.radius*e.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,a,r,o,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(e.min.x-u.x)*h,i=(e.max.x-u.x)*h):(n=(e.max.x-u.x)*h,i=(e.min.x-u.x)*h),c>=0?(a=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c):(a=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,i,a){const r=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,d=e.x-r.x,u=e.y-r.y,f=e.z-r.z,p=t.x-r.x,v=t.y-r.y,g=t.z-r.z,m=n.x-r.x,y=n.y-r.y,M=n.z-r.z,_=Math.abs(l),A=Math.abs(h),T=Math.abs(c);let S,w,D,C,P,I,G,x,L,B,z,ne;if(_>=A&&_>=T?(D=l,I=d,L=p,ne=m,l>=0?(S=h,w=c,C=u,P=f,G=v,x=g,B=y,z=M):(S=c,w=h,C=f,P=u,G=g,x=v,B=M,z=y)):A>=T?(D=h,I=u,L=v,ne=y,h>=0?(S=c,w=l,C=f,P=d,G=g,x=p,B=M,z=m):(S=l,w=c,C=d,P=f,G=p,x=g,B=m,z=M)):(D=c,I=f,L=g,ne=M,c>=0?(S=l,w=h,C=d,P=u,G=p,x=v,B=m,z=y):(S=h,w=l,C=u,P=d,G=v,x=p,B=y,z=m)),D===0)return null;const O=S/D,q=w/D,j=1/D,Ee=C-O*I,Ie=P-q*I,$=G-O*L,_e=x-q*L,Re=B-O*ne,Be=z-q*ne,Me=Re*_e-Be*$,Oe=Ee*Be-Ie*Re,bt=$*Ie-_e*Ee;if(i){if(Me<0||Oe<0||bt<0)return null}else if((Me<0||Oe<0||bt<0)&&(Me>0||Oe>0||bt>0))return null;const ze=Me+Oe+bt;if(ze===0)return null;const Ze=j*(Me*I+Oe*L+bt*ne);return(ze>0?Ze<0:Ze>0)?null:this.at(Ze/ze,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yc=new pt,Ni=new yu,Ha=new xa,Sc=new F,Wa=new F,Va=new F,Xa=new F,Po=new F,Ya=new F,_c=new F,qa=new F;class oe extends kt{constructor(e=new pn,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(a&&o){Ya.set(0,0,0);for(let l=0,h=a.length;l<h;l++){const c=o[l],d=a[l];c!==0&&(Po.fromBufferAttribute(d,e),r?Ya.addScaledVector(Po,c):Ya.addScaledVector(Po.sub(t),c))}t.add(Ya)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(a),Ni.copy(e.ray).recast(e.near),!(Ha.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Ha,Sc)===null||Ni.origin.distanceToSquared(Sc)>(e.far-e.near)**2))&&(yc.copy(a).invert(),Ni.copy(e.ray).applyMatrix4(yc),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,h=a.attributes.uv,c=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=r[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,A=M;_<A;_+=3){const T=o.getX(_),S=o.getX(_+1),w=o.getX(_+2);i=$a(this,m,e,n,h,c,d,T,S,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const y=o.getX(g),M=o.getX(g+1),_=o.getX(g+2);i=$a(this,r,e,n,h,c,d,y,M,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=r[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,A=M;_<A;_+=3){const T=_,S=_+1,w=_+2;i=$a(this,m,e,n,h,c,d,T,S,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const y=g,M=g+1,_=g+2;i=$a(this,r,e,n,h,c,d,y,M,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function cm(s,e,t,n,i,a,r,o){let l;if(e.side===ln?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,e.side===Wi,o),l===null)return null;qa.copy(o),qa.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(qa);return h<t.near||h>t.far?null:{distance:h,point:qa.clone(),object:s}}function $a(s,e,t,n,i,a,r,o,l,h){s.getVertexPosition(o,Wa),s.getVertexPosition(l,Va),s.getVertexPosition(h,Xa);const c=cm(s,e,t,n,Wa,Va,Xa,_c);if(c){const d=new F;kn.getBarycoord(_c,Wa,Va,Xa,d),i&&(c.uv=kn.getInterpolatedAttribute(i,o,l,h,d,new se)),a&&(c.uv1=kn.getInterpolatedAttribute(a,o,l,h,d,new se)),r&&(c.normal=kn.getInterpolatedAttribute(r,o,l,h,d,new F),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const u={a:o,b:l,c:h,normal:new F,materialIndex:0};kn.getNormal(Wa,Va,Xa,u.normal),c.face=u,c.barycoord=d}return c}class Su extends en{constructor(e=null,t=1,n=1,i,a,r,o,l,h=Xt,c=Xt,d,u){super(null,r,o,l,h,c,i,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mc extends wi{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cs=new pt,xc=new pt,Ka=[],bc=new Ji,dm=new pt,Gs=new oe,zs=new xa;class vs extends oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,dm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),bc.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(bc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),zs.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),e.ray.intersectsSphere(zs)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,cs),xc.multiplyMatrices(n,cs),Gs.matrixWorld=xc,Gs.raycast(e,Ka);for(let r=0,o=Ka.length;r<o;r++){const l=Ka[r];l.instanceId=a,l.object=this,t.push(l)}Ka.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Su(new Float32Array(i*this.count),i,this.count,oh,Nn));const a=this.morphTexture.source.data.data;let r=0;for(let h=0;h<n.length;h++)r+=n[h];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ui=new xa,um=new se(.5,.5),Ja=new F;class ha{constructor(e=new ni,t=new ni,n=new ni,i=new ni,a=new ni,r=new ni){this.planes=[e,t,n,i,a,r]}set(e,t,n,i,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){const i=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],h=a[3],c=a[4],d=a[5],u=a[6],f=a[7],p=a[8],v=a[9],g=a[10],m=a[11],y=a[12],M=a[13],_=a[14],A=a[15];if(i[0].setComponents(h-r,f-c,m-p,A-y).normalize(),i[1].setComponents(h+r,f+c,m+p,A+y).normalize(),i[2].setComponents(h+o,f+d,m+v,A+M).normalize(),i[3].setComponents(h-o,f-d,m-v,A-M).normalize(),n)i[4].setComponents(l,u,g,_).normalize(),i[5].setComponents(h-l,f-u,m-g,A-_).normalize();else if(i[4].setComponents(h-l,f-u,m-g,A-_).normalize(),t===Un)i[5].setComponents(h+l,f+u,m+g,A+_).normalize();else if(t===oa)i[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);const t=um.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Ja.x=i.normal.x>0?e.max.x:e.min.x,Ja.y=i.normal.y>0?e.max.y:e.min.y,Ja.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const wc=new pt;class gh{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const a=t[i];wc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[i]===void 0&&(n[i]=new ha),n[i].setFromProjectionMatrix(wc,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ha),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new gh().copy(this)}}class _u extends en{constructor(e=[],t=bs,n,i,a,r,o,l,h,c){super(e,t,n,i,a,r,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ba extends en{constructor(e,t,n,i,a,r,o,l,h){super(e,t,n,i,a,r,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ts extends en{constructor(e,t,n=Yn,i,a,r,o=Xt,l=Xt,h,c=Ti,d=1){if(c!==Ti&&c!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,i,a,r,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Mu extends Ts{constructor(e,t=Yn,n=bs,i,a,r=Xt,o=Xt,l,h=Ti){const c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,n,i,a,r,o,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class xu extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ct extends pn{constructor(e=1,t=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],h=[],c=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,t,e,r,a,0),p("z","y","x",1,-1,n,t,-e,r,a,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,a,4),p("x","y","z",-1,-1,e,t,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(d,2));function p(v,g,m,y,M,_,A,T,S,w,D){const C=_/S,P=A/w,I=_/2,G=A/2,x=T/2,L=S+1,B=w+1;let z=0,ne=0;const O=new F;for(let q=0;q<B;q++){const j=q*P-G;for(let Ee=0;Ee<L;Ee++){const Ie=Ee*C-I;O[v]=Ie*y,O[g]=j*M,O[m]=x,h.push(O.x,O.y,O.z),O[v]=0,O[g]=0,O[m]=T>0?1:-1,c.push(O.x,O.y,O.z),d.push(Ee/S),d.push(1-q/w),z+=1}}for(let q=0;q<w;q++)for(let j=0;j<S;j++){const Ee=u+j+L*q,Ie=u+j+L*(q+1),$=u+(j+1)+L*(q+1),_e=u+(j+1)+L*q;l.push(Ee,Ie,_e),l.push(Ie,$,_e),ne+=6}o.addGroup(f,ne,D),f+=ne,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ca extends pn{constructor(e=1,t=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),a=Math.floor(a);const c=[],d=[],u=[],f=[];let p=0;const v=[],g=n/2;let m=0;y(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function y(){const _=new F,A=new F;let T=0;const S=(t-e)/n;for(let w=0;w<=a;w++){const D=[],C=w/a,P=C*(t-e)+e;for(let I=0;I<=i;I++){const G=I/i,x=G*l+o,L=Math.sin(x),B=Math.cos(x);A.x=P*L,A.y=-C*n+g,A.z=P*B,d.push(A.x,A.y,A.z),_.set(L,S,B).normalize(),u.push(_.x,_.y,_.z),f.push(G,1-C),D.push(p++)}v.push(D)}for(let w=0;w<i;w++)for(let D=0;D<a;D++){const C=v[D][w],P=v[D+1][w],I=v[D+1][w+1],G=v[D][w+1];(e>0||D!==0)&&(c.push(C,P,G),T+=3),(t>0||D!==a-1)&&(c.push(P,I,G),T+=3)}h.addGroup(m,T,0),m+=T}function M(_){const A=p,T=new se,S=new F;let w=0;const D=_===!0?e:t,C=_===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,g*C,0),u.push(0,C,0),f.push(.5,.5),p++;const P=p;for(let I=0;I<=i;I++){const x=I/i*l+o,L=Math.cos(x),B=Math.sin(x);S.x=D*B,S.y=g*C,S.z=D*L,d.push(S.x,S.y,S.z),u.push(0,C,0),T.x=L*.5+.5,T.y=B*.5*C+.5,f.push(T.x,T.y),p++}for(let I=0;I<i;I++){const G=A+I,x=P+I;_===!0?c.push(x,x+1,G):c.push(x+1,x,G),w+=3}h.addGroup(m,w,_===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ca(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vh extends ca{constructor(e=1,t=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new vh(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wa extends pn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const a=[],r=[];o(i),h(n),c(),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(a.slice(),3)),this.setAttribute("uv",new mt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new F,_=new F,A=new F;for(let T=0;T<t.length;T+=3)f(t[T+0],M),f(t[T+1],_),f(t[T+2],A),l(M,_,A,y)}function l(y,M,_,A){const T=A+1,S=[];for(let w=0;w<=T;w++){S[w]=[];const D=y.clone().lerp(_,w/T),C=M.clone().lerp(_,w/T),P=T-w;for(let I=0;I<=P;I++)I===0&&w===T?S[w][I]=D:S[w][I]=D.clone().lerp(C,I/P)}for(let w=0;w<T;w++)for(let D=0;D<2*(T-w)-1;D++){const C=Math.floor(D/2);D%2===0?(u(S[w][C+1]),u(S[w+1][C]),u(S[w][C])):(u(S[w][C+1]),u(S[w+1][C+1]),u(S[w+1][C]))}}function h(y){const M=new F;for(let _=0;_<a.length;_+=3)M.x=a[_+0],M.y=a[_+1],M.z=a[_+2],M.normalize().multiplyScalar(y),a[_+0]=M.x,a[_+1]=M.y,a[_+2]=M.z}function c(){const y=new F;for(let M=0;M<a.length;M+=3){y.x=a[M+0],y.y=a[M+1],y.z=a[M+2];const _=g(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;r.push(_,1-A)}p(),d()}function d(){for(let y=0;y<r.length;y+=6){const M=r[y+0],_=r[y+2],A=r[y+4],T=Math.max(M,_,A),S=Math.min(M,_,A);T>.9&&S<.1&&(M<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),A<.2&&(r[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function f(y,M){const _=y*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function p(){const y=new F,M=new F,_=new F,A=new F,T=new se,S=new se,w=new se;for(let D=0,C=0;D<a.length;D+=9,C+=6){y.set(a[D+0],a[D+1],a[D+2]),M.set(a[D+3],a[D+4],a[D+5]),_.set(a[D+6],a[D+7],a[D+8]),T.set(r[C+0],r[C+1]),S.set(r[C+2],r[C+3]),w.set(r[C+4],r[C+5]),A.copy(y).add(M).add(_).divideScalar(3);const P=g(A);v(T,C+0,y,P),v(S,C+2,M,P),v(w,C+4,_,P)}}function v(y,M,_,A){A<0&&y.x===1&&(r[M]=y.x-1),_.x===0&&_.z===0&&(r[M]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.vertices,e.indices,e.radius,e.detail)}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(i),t.push(a),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const a=n.length;let r;t?r=t:r=e*n[a-1];let o=0,l=a-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=n[i]-r,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(a-1);const c=n[i],u=n[i+1]-c,f=(r-c)/u;return(i+f)/(a-1)}getTangent(e,t){let i=e-1e-4,a=e+1e-4;i<0&&(i=0),a>1&&(a=1);const r=this.getPoint(i),o=this.getPoint(a),l=t||(r.isVector2?new se:new F);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,i=[],a=[],r=[],o=new F,l=new pt;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new F)}a[0]=new F,r[0]=new F;let h=Number.MAX_VALUE;const c=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),r[0].crossVectors(i[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Qe(i[f-1].dot(i[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,p))}r[f].crossVectors(i[f],a[f])}if(t===!0){let f=Math.acos(Qe(a[0].dot(a[e]),-1,1));f/=e,i[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let p=1;p<=e;p++)a[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],a[p])}return{tangents:i,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class yh extends qn{constructor(e=0,t=0,n=1,i=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){const n=t,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(r?a=0:a=i),this.aClockwise===!0&&!r&&(a===i?a=-i:a=a-i);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=h-this.aY;l=u*c-f*d+this.aX,h=u*d+f*c+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class fm extends yh{constructor(e,t,n,i,a,r){super(e,t,n,n,i,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Sh(){let s=0,e=0,t=0,n=0;function i(a,r,o,l){s=a,e=o,t=-3*a+3*r-2*o-l,n=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,h){i(r,o,h*(o-a),h*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,h,c,d){let u=(r-a)/h-(o-a)/(h+c)+(o-r)/c,f=(o-r)/c-(l-r)/(c+d)+(l-o)/d;u*=c,f*=c,i(r,o,u,f)},calc:function(a){const r=a*a,o=r*a;return s+e*a+t*r+n*o}}}const Tc=new F,Ec=new F,Lo=new Sh,Do=new Sh,Io=new Sh;class pm extends qn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){const n=t,i=this.points,a=i.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let h,c;this.closed||o>0?h=i[(o-1)%a]:(Ec.subVectors(i[0],i[1]).add(i[0]),h=Ec);const d=i[o%a],u=i[(o+1)%a];if(this.closed||o+2<a?c=i[(o+2)%a]:(Tc.subVectors(i[a-1],i[a-2]).add(i[a-1]),c=Tc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(h.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(c),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Lo.initNonuniformCatmullRom(h.x,d.x,u.x,c.x,p,v,g),Do.initNonuniformCatmullRom(h.y,d.y,u.y,c.y,p,v,g),Io.initNonuniformCatmullRom(h.z,d.z,u.z,c.z,p,v,g)}else this.curveType==="catmullrom"&&(Lo.initCatmullRom(h.x,d.x,u.x,c.x,this.tension),Do.initCatmullRom(h.y,d.y,u.y,c.y,this.tension),Io.initCatmullRom(h.z,d.z,u.z,c.z,this.tension));return n.set(Lo.calc(l),Do.calc(l),Io.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ac(s,e,t,n,i){const a=(n-e)*.5,r=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+a+r)*l+(-3*t+3*n-2*a-r)*o+a*s+t}function mm(s,e){const t=1-s;return t*t*e}function gm(s,e){return 2*(1-s)*s*e}function vm(s,e){return s*s*e}function Zs(s,e,t,n){return mm(s,e)+gm(s,t)+vm(s,n)}function ym(s,e){const t=1-s;return t*t*t*e}function Sm(s,e){const t=1-s;return 3*t*t*s*e}function _m(s,e){return 3*(1-s)*s*s*e}function Mm(s,e){return s*s*s*e}function Qs(s,e,t,n,i){return ym(s,e)+Sm(s,t)+_m(s,n)+Mm(s,i)}class bu extends qn{constructor(e=new se,t=new se,n=new se,i=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){const n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Qs(e,i.x,a.x,r.x,o.x),Qs(e,i.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xm extends qn{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){const n=t,i=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Qs(e,i.x,a.x,r.x,o.x),Qs(e,i.y,a.y,r.y,o.y),Qs(e,i.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class wu extends qn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bm extends qn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tu extends qn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){const n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(Zs(e,i.x,a.x,r.x),Zs(e,i.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wm extends qn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,i=this.v0,a=this.v1,r=this.v2;return n.set(Zs(e,i.x,a.x,r.x),Zs(e,i.y,a.y,r.y),Zs(e,i.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eu extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){const n=t,i=this.points,a=(i.length-1)*e,r=Math.floor(a),o=a-r,l=i[r===0?r:r-1],h=i[r],c=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(Ac(o,l.x,h.x,c.x,d.x),Ac(o,l.y,h.y,c.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new se().fromArray(i))}return this}}var Nl=Object.freeze({__proto__:null,ArcCurve:fm,CatmullRomCurve3:pm,CubicBezierCurve:bu,CubicBezierCurve3:xm,EllipseCurve:yh,LineCurve:wu,LineCurve3:bm,QuadraticBezierCurve:Tu,QuadraticBezierCurve3:wm,SplineCurve:Eu});class Tm extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let a=0;for(;a<i.length;){if(i[a]>=n){const r=i[a]-n,o=this.curves[a],l=o.getLength(),h=l===0?0:1-r/l;return o.getPointAt(h,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,a=this.curves;i<a.length;i++){const r=a[i],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Nl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Cc extends Tm{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new wu(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const a=new Tu(this.currentPoint.clone(),new se(e,t),new se(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,a,r){const o=new bu(this.currentPoint.clone(),new se(e,t),new se(n,i),new se(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Eu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,a,r),this}absarc(e,t,n,i,a,r){return this.absellipse(e,t,n,n,i,a,r),this}ellipse(e,t,n,i,a,r,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,n,i,a,r,o,l),this}absellipse(e,t,n,i,a,r,o,l){const h=new yh(e,t,n,i,a,r,o,l);if(this.curves.length>0){const d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Au extends Cc{constructor(e){super(e),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Cc().fromJSON(i))}return this}}function Em(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let a=Cu(s,0,i,t,!0);const r=[];if(!a||a.next===a.prev)return r;let o,l,h;if(n&&(a=Lm(s,e,a,t)),s.length>80*t){o=s[0],l=s[1];let c=o,d=l;for(let u=t;u<i;u+=t){const f=s[u],p=s[u+1];f<o&&(o=f),p<l&&(l=p),f>c&&(c=f),p>d&&(d=p)}h=Math.max(c-o,d-l),h=h!==0?32767/h:0}return da(a,r,t,o,l,h,0),r}function Cu(s,e,t,n,i){let a;if(i===Hm(s,e,t,n)>0)for(let r=e;r<t;r+=n)a=Rc(r/n|0,s[r],s[r+1],a);else for(let r=t-n;r>=e;r-=n)a=Rc(r/n|0,s[r],s[r+1],a);return a&&Es(a,a.next)&&(fa(a),a=a.next),a}function Xi(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Es(t,t.next)||Et(t.prev,t,t.next)===0)){if(fa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function da(s,e,t,n,i,a,r){if(!s)return;!r&&a&&Um(s,n,i,a);let o=s;for(;s.prev!==s.next;){const l=s.prev,h=s.next;if(a?Cm(s,n,i,a):Am(s)){e.push(l.i,s.i,h.i),fa(s),s=h.next,o=h.next;continue}if(s=h,s===o){r?r===1?(s=Rm(Xi(s),e),da(s,e,t,n,i,a,2)):r===2&&Pm(s,e,t,n,i,a):da(Xi(s),e,t,n,i,a,1);break}}}function Am(s){const e=s.prev,t=s,n=s.next;if(Et(e,t,n)>=0)return!1;const i=e.x,a=t.x,r=n.x,o=e.y,l=t.y,h=n.y,c=Math.min(i,a,r),d=Math.min(o,l,h),u=Math.max(i,a,r),f=Math.max(o,l,h);let p=n.next;for(;p!==e;){if(p.x>=c&&p.x<=u&&p.y>=d&&p.y<=f&&Xs(i,o,a,l,r,h,p.x,p.y)&&Et(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cm(s,e,t,n){const i=s.prev,a=s,r=s.next;if(Et(i,a,r)>=0)return!1;const o=i.x,l=a.x,h=r.x,c=i.y,d=a.y,u=r.y,f=Math.min(o,l,h),p=Math.min(c,d,u),v=Math.max(o,l,h),g=Math.max(c,d,u),m=Ul(f,p,e,t,n),y=Ul(v,g,e,t,n);let M=s.prevZ,_=s.nextZ;for(;M&&M.z>=m&&_&&_.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==r&&Xs(o,c,l,d,h,u,M.x,M.y)&&Et(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==r&&Xs(o,c,l,d,h,u,_.x,_.y)&&Et(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==r&&Xs(o,c,l,d,h,u,M.x,M.y)&&Et(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==r&&Xs(o,c,l,d,h,u,_.x,_.y)&&Et(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Rm(s,e){let t=s;do{const n=t.prev,i=t.next.next;!Es(n,i)&&Pu(n,t,t.next,i)&&ua(n,i)&&ua(i,n)&&(e.push(n.i,t.i,i.i),fa(t),fa(t.next),t=s=i),t=t.next}while(t!==s);return Xi(t)}function Pm(s,e,t,n,i,a){let r=s;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Om(r,o)){let l=Lu(r,o);r=Xi(r,r.next),l=Xi(l,l.next),da(r,e,t,n,i,a,0),da(l,e,t,n,i,a,0);return}o=o.next}r=r.next}while(r!==s)}function Lm(s,e,t,n){const i=[];for(let a=0,r=e.length;a<r;a++){const o=e[a]*n,l=a<r-1?e[a+1]*n:s.length,h=Cu(s,o,l,n,!1);h===h.next&&(h.steiner=!0),i.push(Bm(h))}i.sort(Dm);for(let a=0;a<i.length;a++)t=Im(i[a],t);return t}function Dm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Im(s,e){const t=km(s,e);if(!t)return e;const n=Lu(t,s);return Xi(n,n.next),Xi(t,t.next)}function km(s,e){let t=e;const n=s.x,i=s.y;let a=-1/0,r;if(Es(s,t))return t;do{if(Es(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>a&&(a=d,r=t.x<t.next.x?t:t.next,d===n))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,l=r.x,h=r.y;let c=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ru(i<h?n:a,i,l,h,i<h?a:n,i,t.x,t.y)){const d=Math.abs(i-t.y)/(n-t.x);ua(t,s)&&(d<c||d===c&&(t.x>r.x||t.x===r.x&&Nm(r,t)))&&(r=t,c=d)}t=t.next}while(t!==o);return r}function Nm(s,e){return Et(s.prev,s,e.prev)<0&&Et(e.next,s,s.next)<0}function Um(s,e,t,n){let i=s;do i.z===0&&(i.z=Ul(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Fm(i)}function Fm(s){let e,t=1;do{let n=s,i;s=null;let a=null;for(e=0;n;){e++;let r=n,o=0;for(let h=0;h<t&&(o++,r=r.nextZ,!!r);h++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,o--):(i=r,r=r.nextZ,l--),a?a.nextZ=i:s=i,i.prevZ=a,a=i;n=r}a.nextZ=null,t*=2}while(e>1);return s}function Ul(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Bm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Ru(s,e,t,n,i,a,r,o){return(i-r)*(e-o)>=(s-r)*(a-o)&&(s-r)*(n-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(i-r)*(n-o)}function Xs(s,e,t,n,i,a,r,o){return!(s===r&&e===o)&&Ru(s,e,t,n,i,a,r,o)}function Om(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Gm(s,e)&&(ua(s,e)&&ua(e,s)&&zm(s,e)&&(Et(s.prev,s,e.prev)||Et(s,e.prev,e))||Es(s,e)&&Et(s.prev,s,s.next)>0&&Et(e.prev,e,e.next)>0)}function Et(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Es(s,e){return s.x===e.x&&s.y===e.y}function Pu(s,e,t,n){const i=Qa(Et(s,e,t)),a=Qa(Et(s,e,n)),r=Qa(Et(t,n,s)),o=Qa(Et(t,n,e));return!!(i!==a&&r!==o||i===0&&Za(s,t,e)||a===0&&Za(s,n,e)||r===0&&Za(t,s,n)||o===0&&Za(t,e,n))}function Za(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Qa(s){return s>0?1:s<0?-1:0}function Gm(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Pu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ua(s,e){return Et(s.prev,s,s.next)<0?Et(s,e,s.next)>=0&&Et(s,s.prev,e)>=0:Et(s,e,s.prev)<0||Et(s,s.next,e)<0}function zm(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,a=(s.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&i<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Lu(s,e){const t=Fl(s.i,s.x,s.y),n=Fl(e.i,e.x,e.y),i=s.next,a=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Rc(s,e,t,n){const i=Fl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function fa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Fl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hm(s,e,t,n){let i=0;for(let a=e,r=t-n;a<t;a+=n)i+=(s[r]-s[a])*(s[a+1]+s[r+1]),r=a;return i}class Wm{static triangulate(e,t,n=2){return Em(e,t,n)}}class ys{static area(e){const t=e.length;let n=0;for(let i=t-1,a=0;a<t;i=a++)n+=e[i].x*e[a].y-e[a].x*e[i].y;return n*.5}static isClockWise(e){return ys.area(e)<0}static triangulateShape(e,t){const n=[],i=[],a=[];Pc(e),Lc(n,e);let r=e.length;t.forEach(Pc);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,Lc(n,t[l]);const o=Wm.triangulate(n,i);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function Pc(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Lc(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class _h extends pn{constructor(e=new Au([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],a=[];for(let o=0,l=e.length;o<l;o++){const h=e[o];r(h)}this.setAttribute("position",new mt(i,3)),this.setAttribute("uv",new mt(a,2)),this.computeVertexNormals();function r(o){const l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Vm;let M,_=!1,A,T,S,w;if(m){M=m.getSpacedPoints(c),_=!0,u=!1;const te=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(c,te),T=new F,S=new F,w=new F}u||(g=0,f=0,p=0,v=0);const D=o.extractPoints(h);let C=D.shape;const P=D.holes;if(!ys.isClockWise(C)){C=C.reverse();for(let te=0,ue=P.length;te<ue;te++){const he=P[te];ys.isClockWise(he)&&(P[te]=he.reverse())}}function G(te){const he=10000000000000001e-36;let Ae=te[0];for(let Se=1;Se<=te.length;Se++){const Ye=Se%te.length,Ne=te[Ye],nt=Ne.x-Ae.x,it=Ne.y-Ae.y,ht=nt*nt+it*it,U=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Ae.x),Math.abs(Ae.y)),Pt=he*U*U;if(ht<=Pt){te.splice(Ye,1),Se--;continue}Ae=Ne}}G(C),P.forEach(G);const x=P.length,L=C;for(let te=0;te<x;te++){const ue=P[te];C=C.concat(ue)}function B(te,ue,he){return ue||lt("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ue,he)}const z=C.length;function ne(te,ue,he){let Ae,Se,Ye;const Ne=te.x-ue.x,nt=te.y-ue.y,it=he.x-te.x,ht=he.y-te.y,U=Ne*Ne+nt*nt,Pt=Ne*ht-nt*it;if(Math.abs(Pt)>Number.EPSILON){const je=Math.sqrt(U),vt=Math.sqrt(it*it+ht*ht),ge=ue.x-nt/je,At=ue.y+Ne/je,Ge=he.x-ht/vt,Ve=he.y+it/vt,R=((Ge-ge)*ht-(Ve-At)*it)/(Ne*ht-nt*it);Ae=ge+Ne*R-te.x,Se=At+nt*R-te.y;const b=Ae*Ae+Se*Se;if(b<=2)return new se(Ae,Se);Ye=Math.sqrt(b/2)}else{let je=!1;Ne>Number.EPSILON?it>Number.EPSILON&&(je=!0):Ne<-Number.EPSILON?it<-Number.EPSILON&&(je=!0):Math.sign(nt)===Math.sign(ht)&&(je=!0),je?(Ae=-nt,Se=Ne,Ye=Math.sqrt(U)):(Ae=Ne,Se=nt,Ye=Math.sqrt(U/2))}return new se(Ae/Ye,Se/Ye)}const O=[];for(let te=0,ue=L.length,he=ue-1,Ae=te+1;te<ue;te++,he++,Ae++)he===ue&&(he=0),Ae===ue&&(Ae=0),O[te]=ne(L[te],L[he],L[Ae]);const q=[];let j,Ee=O.concat();for(let te=0,ue=x;te<ue;te++){const he=P[te];j=[];for(let Ae=0,Se=he.length,Ye=Se-1,Ne=Ae+1;Ae<Se;Ae++,Ye++,Ne++)Ye===Se&&(Ye=0),Ne===Se&&(Ne=0),j[Ae]=ne(he[Ae],he[Ye],he[Ne]);q.push(j),Ee=Ee.concat(j)}let Ie;if(g===0)Ie=ys.triangulateShape(L,P);else{const te=[],ue=[];for(let he=0;he<g;he++){const Ae=he/g,Se=f*Math.cos(Ae*Math.PI/2),Ye=p*Math.sin(Ae*Math.PI/2)+v;for(let Ne=0,nt=L.length;Ne<nt;Ne++){const it=B(L[Ne],O[Ne],Ye);Oe(it.x,it.y,-Se),Ae===0&&te.push(it)}for(let Ne=0,nt=x;Ne<nt;Ne++){const it=P[Ne];j=q[Ne];const ht=[];for(let U=0,Pt=it.length;U<Pt;U++){const je=B(it[U],j[U],Ye);Oe(je.x,je.y,-Se),Ae===0&&ht.push(je)}Ae===0&&ue.push(ht)}}Ie=ys.triangulateShape(te,ue)}const $=Ie.length,_e=p+v;for(let te=0;te<z;te++){const ue=u?B(C[te],Ee[te],_e):C[te];_?(S.copy(A.normals[0]).multiplyScalar(ue.x),T.copy(A.binormals[0]).multiplyScalar(ue.y),w.copy(M[0]).add(S).add(T),Oe(w.x,w.y,w.z)):Oe(ue.x,ue.y,0)}for(let te=1;te<=c;te++)for(let ue=0;ue<z;ue++){const he=u?B(C[ue],Ee[ue],_e):C[ue];_?(S.copy(A.normals[te]).multiplyScalar(he.x),T.copy(A.binormals[te]).multiplyScalar(he.y),w.copy(M[te]).add(S).add(T),Oe(w.x,w.y,w.z)):Oe(he.x,he.y,d/c*te)}for(let te=g-1;te>=0;te--){const ue=te/g,he=f*Math.cos(ue*Math.PI/2),Ae=p*Math.sin(ue*Math.PI/2)+v;for(let Se=0,Ye=L.length;Se<Ye;Se++){const Ne=B(L[Se],O[Se],Ae);Oe(Ne.x,Ne.y,d+he)}for(let Se=0,Ye=P.length;Se<Ye;Se++){const Ne=P[Se];j=q[Se];for(let nt=0,it=Ne.length;nt<it;nt++){const ht=B(Ne[nt],j[nt],Ae);_?Oe(ht.x,ht.y+M[c-1].y,M[c-1].x+he):Oe(ht.x,ht.y,d+he)}}}Re(),Be();function Re(){const te=i.length/3;if(u){let ue=0,he=z*ue;for(let Ae=0;Ae<$;Ae++){const Se=Ie[Ae];bt(Se[2]+he,Se[1]+he,Se[0]+he)}ue=c+g*2,he=z*ue;for(let Ae=0;Ae<$;Ae++){const Se=Ie[Ae];bt(Se[0]+he,Se[1]+he,Se[2]+he)}}else{for(let ue=0;ue<$;ue++){const he=Ie[ue];bt(he[2],he[1],he[0])}for(let ue=0;ue<$;ue++){const he=Ie[ue];bt(he[0]+z*c,he[1]+z*c,he[2]+z*c)}}n.addGroup(te,i.length/3-te,0)}function Be(){const te=i.length/3;let ue=0;Me(L,ue),ue+=L.length;for(let he=0,Ae=P.length;he<Ae;he++){const Se=P[he];Me(Se,ue),ue+=Se.length}n.addGroup(te,i.length/3-te,1)}function Me(te,ue){let he=te.length;for(;--he>=0;){const Ae=he;let Se=he-1;Se<0&&(Se=te.length-1);for(let Ye=0,Ne=c+g*2;Ye<Ne;Ye++){const nt=z*Ye,it=z*(Ye+1),ht=ue+Ae+nt,U=ue+Se+nt,Pt=ue+Se+it,je=ue+Ae+it;ze(ht,U,Pt,je)}}}function Oe(te,ue,he){l.push(te),l.push(ue),l.push(he)}function bt(te,ue,he){Ze(te),Ze(ue),Ze(he);const Ae=i.length/3,Se=y.generateTopUV(n,i,Ae-3,Ae-2,Ae-1);tt(Se[0]),tt(Se[1]),tt(Se[2])}function ze(te,ue,he,Ae){Ze(te),Ze(ue),Ze(Ae),Ze(ue),Ze(he),Ze(Ae);const Se=i.length/3,Ye=y.generateSideWallUV(n,i,Se-6,Se-3,Se-2,Se-1);tt(Ye[0]),tt(Ye[1]),tt(Ye[3]),tt(Ye[1]),tt(Ye[2]),tt(Ye[3])}function Ze(te){i.push(l[te*3+0]),i.push(l[te*3+1]),i.push(l[te*3+2])}function tt(te){a.push(te.x),a.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Xm(t,n,e)}static fromJSON(e,t){const n=[];for(let a=0,r=e.shapes.length;a<r;a++){const o=t[e.shapes[a]];n.push(o)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Nl[i.type]().fromJSON(i)),new _h(n,e.options)}}const Vm={generateTopUV:function(s,e,t,n,i){const a=e[t*3],r=e[t*3+1],o=e[n*3],l=e[n*3+1],h=e[i*3],c=e[i*3+1];return[new se(a,r),new se(o,l),new se(h,c)]},generateSideWallUV:function(s,e,t,n,i,a){const r=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[n*3],c=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],p=e[i*3+2],v=e[a*3],g=e[a*3+1],m=e[a*3+2];return Math.abs(o-c)<Math.abs(r-h)?[new se(r,1-l),new se(h,1-d),new se(u,1-p),new se(v,1-m)]:[new se(o,1-l),new se(c,1-d),new se(f,1-p),new se(g,1-m)]}};function Xm(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const a=s[n];t.shapes.push(a.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Mh extends wa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Mh(e.radius,e.detail)}}class pa extends wa{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pa(e.radius,e.detail)}}class on extends pn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(i),h=o+1,c=l+1,d=e/o,u=t/l,f=[],p=[],v=[],g=[];for(let m=0;m<c;m++){const y=m*u-r;for(let M=0;M<h;M++){const _=M*d-a;p.push(_,-y,0),v.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const M=y+h*m,_=y+h*(m+1),A=y+1+h*(m+1),T=y+1+h*m;f.push(M,_,T),f.push(_,A,T)}this.setIndex(f),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.width,e.height,e.widthSegments,e.heightSegments)}}class xh extends pn{constructor(e=.5,t=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],h=[],c=[];let d=e;const u=(t-e)/i,f=new F,p=new se;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const m=a+g/n*r;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,c.push(p.x,p.y)}d+=u}for(let v=0;v<i;v++){const g=v*(n+1);for(let m=0;m<n;m++){const y=m+g,M=y,_=y+n+1,A=y+n+2,T=y+1;o.push(M,_,T),o.push(_,A,T)}}this.setIndex(o),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class xs extends pn{constructor(e=1,t=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let h=0;const c=[],d=new F,u=new F,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const y=[],M=m/n,_=r+M*o,A=e*Math.cos(_),T=Math.sqrt(e*e-A*A);let S=0;m===0&&r===0?S=.5/t:m===n&&l===Math.PI&&(S=-.5/t);for(let w=0;w<=t;w++){const D=w/t,C=i+D*a;d.x=-T*Math.cos(C),d.y=A,d.z=T*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(D+S,1-M),y.push(h++)}c.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){const M=c[m][y+1],_=c[m][y],A=c[m+1][y],T=c[m+1][y+1];(m!==0||r>0)&&f.push(M,_,T),(m!==n-1||l<Math.PI)&&f.push(_,A,T)}this.setIndex(f),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class bh extends wa{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bh(e.radius,e.detail)}}class Ir extends pn{constructor(e=1,t=.4,n=12,i=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:a,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],h=[],c=[],d=[],u=new F,f=new F,p=new F;for(let v=0;v<=n;v++){const g=r+v/n*o;for(let m=0;m<=i;m++){const y=m/i*a;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),h.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(f,u).normalize(),c.push(p.x,p.y,p.z),d.push(m/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){const m=(i+1)*v+g-1,y=(i+1)*(v-1)+g-1,M=(i+1)*(v-1)+g,_=(i+1)*v+g;l.push(m,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ir(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Ym extends Zi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new le(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function As(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(Dc(i))i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Dc(i[0])){const a=[];for(let r=0,o=i.length;r<o;r++)a[r]=i[r].clone();e[t][n]=a}else e[t][n]=i.slice();else e[t][n]=i}}return e}function an(s){const e={};for(let t=0;t<s.length;t++){const n=As(s[t]);for(const i in n)e[i]=n[i]}return e}function Dc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function qm(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Du(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const ma={clone:As,merge:an};var $m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=qm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(i.value);break;case"v2":this.uniforms[n].value=new se().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Iu extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vn extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ic extends vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ku extends Zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rr,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Zl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jm extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zm extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class wh extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Qm extends wh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ko=new pt,kc=new F,Nc=new F;class Nu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;kc.setFromMatrixPosition(e.matrixWorld),t.position.copy(kc),Nc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ko,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=i?i.z/a.x:1,o=i?i.w/a.y:1,l=i?i.x/a.x:0,h=i?i.y/a.y:0;e.coordinateSystem===oa||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(ko)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ja=new F,er=new Rs,Bn=new F;class Uu extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,er,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,er,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ja,er,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,er,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gi=new F,Uc=new se,Fc=new se;class Tn extends Uu{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=la*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return la*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,Uc,Fc),t.subVectors(Fc,Uc)}setViewOffset(e,t,n,i,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;a+=r.offsetX*i/l,t-=r.offsetY*n/h,i*=r.width/l,n*=r.height/h}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class jm extends Nu{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}}class eg extends wh{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new jm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Th extends Uu{constructor(e=-1,t=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,r=a+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class tg extends Nu{constructor(){super(new Th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bc extends wh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new tg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ds=-90,us=1;class Bl extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Tn(ds,us,e,t);i.layers=this.layers,this.add(i);const a=new Tn(ds,us,e,t);a.layers=this.layers,this.add(a);const r=new Tn(ds,us,e,t);r.layers=this.layers,this.add(r);const o=new Tn(ds,us,e,t);o.layers=this.layers,this.add(o);const l=new Tn(ds,us,e,t);l.layers=this.layers,this.add(l);const h=new Tn(ds,us,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,a,r,o,l]=t;for(const h of t)this.remove(h);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,h,c]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ng extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class ig{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=sg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function sg(){this._document.hidden===!1&&this.reset()}const Oc=new pt;class ag{constructor(e,t,n=0,i=1/0){this.ray=new yu(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ph,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Oc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Oc),this}intersectObject(e,t=!0,n=[]){return Ol(e,this,n,t),n.sort(Gc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,a=e.length;i<a;i++)Ol(e[i],this,n,t);return n.sort(Gc),n}}function Gc(s,e){return s.distance-e.distance}function Ol(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)Ol(a[r],e,t,!0)}}function zc(s,e,t,n){const i=rg(n);switch(t){case iu:return s*e;case oh:return s*e/i.components*i.byteLength;case lh:return s*e/i.components*i.byteLength;case Vi:return s*e*2/i.components*i.byteLength;case hh:return s*e*2/i.components*i.byteLength;case su:return s*e*3/i.components*i.byteLength;case Xn:return s*e*4/i.components*i.byteLength;case ch:return s*e*4/i.components*i.byteLength;case vr:case yr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Sr:case _r:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rl:case ll:return Math.max(s,16)*Math.max(e,8)/4;case al:case ol:return Math.max(s,8)*Math.max(e,8)/2;case hl:case cl:case ul:case fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case dl:case Ar:case pl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case yl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case _l:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case xl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case bl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Rl:case Pl:case Ll:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Dl:case Il:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Cr:case kl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rg(s){switch(s){case Mn:case jd:return{byteLength:1,components:1};case ra:case eu:case un:return{byteLength:2,components:1};case ah:case rh:return{byteLength:2,components:4};case Yn:case sh:case Nn:return{byteLength:4,components:1};case tu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jl}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fu(){let s=null,e=!1,t=null,n=null;function i(a,r){n=s.requestAnimationFrame(i),t(a,r)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function og(s){const e=new WeakMap;function t(o,l){const h=o.array,c=o.usage,d=h.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){const c=l.array,d=l.updateRanges;if(s.bindBuffer(h,o),d.length===0)s.bufferSubData(h,0,c);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const v=d[f];s.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:i,remove:a,update:r}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hg=`#ifdef USE_ALPHAHASH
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
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,xg=`#ifdef USE_BUMPMAP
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lg=`#define PI 3.141592653589793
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
} // validated`,Dg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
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
}`,Kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jg=`#ifdef USE_ENVMAP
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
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
#endif`,av=`uniform sampler2D dfgLUT;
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
}`,rv=`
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
#endif`,ov=`#if defined( RE_IndirectDiffuse )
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vv=`#if defined( USE_POINTS_UV )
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
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mv=`#if defined( USE_MORPHCOLORS )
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
#endif`,xv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`#ifdef USE_MORPHTARGETS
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
#endif`,wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ev=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pv=`#ifdef USE_NORMALMAP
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
#endif`,Lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yv=`float getShadowMask() {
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
}`,qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,Zv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform float backgroundBlurriness;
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`uniform float scale;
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
}`,_1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,x1=`uniform vec3 diffuse;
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
}`,b1=`#define LAMBERT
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
}`,w1=`#define LAMBERT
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
}`,T1=`#define MATCAP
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
}`,E1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,C1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,P1=`#define PHONG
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
}`,L1=`#define STANDARD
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
}`,D1=`#define STANDARD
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
}`,I1=`#define TOON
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
}`,k1=`#define TOON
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
}`,N1=`uniform float size;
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
}`,U1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,B1=`uniform vec3 color;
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
}`,O1=`uniform float rotation;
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
}`,G1=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:lg,alphahash_pars_fragment:hg,alphamap_fragment:cg,alphamap_pars_fragment:dg,alphatest_fragment:ug,alphatest_pars_fragment:fg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:vg,begin_vertex:yg,beginnormal_vertex:Sg,bsdfs:_g,iridescence_fragment:Mg,bumpmap_pars_fragment:xg,clipping_planes_fragment:bg,clipping_planes_pars_fragment:wg,clipping_planes_pars_vertex:Tg,clipping_planes_vertex:Eg,color_fragment:Ag,color_pars_fragment:Cg,color_pars_vertex:Rg,color_vertex:Pg,common:Lg,defaultnormal_vertex:Dg,displacementmap_pars_vertex:Ig,displacementmap_vertex:kg,emissivemap_fragment:Ng,emissivemap_pars_fragment:Ug,colorspace_fragment:Fg,colorspace_pars_fragment:Bg,envmap_fragment:Og,envmap_common_pars_fragment:Gg,envmap_pars_fragment:zg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:jg,envmap_vertex:Wg,fog_vertex:Vg,fog_pars_vertex:Xg,fog_fragment:Yg,fog_pars_fragment:qg,gradientmap_pars_fragment:$g,lightmap_pars_fragment:Kg,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:Zg,lights_pars_begin:Qg,lights_toon_fragment:ev,lights_toon_pars_fragment:tv,lights_phong_fragment:nv,lights_phong_pars_fragment:iv,lights_physical_fragment:sv,lights_physical_pars_fragment:av,lights_fragment_begin:rv,lights_fragment_maps:ov,lights_fragment_end:lv,lightprobes_pars_fragment:hv,logdepthbuf_fragment:cv,logdepthbuf_pars_fragment:dv,logdepthbuf_pars_vertex:uv,logdepthbuf_vertex:fv,map_fragment:pv,map_pars_fragment:mv,map_particle_fragment:gv,map_particle_pars_fragment:vv,metalnessmap_fragment:yv,metalnessmap_pars_fragment:Sv,morphinstance_vertex:_v,morphcolor_vertex:Mv,morphnormal_vertex:xv,morphtarget_pars_vertex:bv,morphtarget_vertex:wv,normal_fragment_begin:Tv,normal_fragment_maps:Ev,normal_pars_fragment:Av,normal_pars_vertex:Cv,normal_vertex:Rv,normalmap_pars_fragment:Pv,clearcoat_normal_fragment_begin:Lv,clearcoat_normal_fragment_maps:Dv,clearcoat_pars_fragment:Iv,iridescence_pars_fragment:kv,opaque_fragment:Nv,packing:Uv,premultiplied_alpha_fragment:Fv,project_vertex:Bv,dithering_fragment:Ov,dithering_pars_fragment:Gv,roughnessmap_fragment:zv,roughnessmap_pars_fragment:Hv,shadowmap_pars_fragment:Wv,shadowmap_pars_vertex:Vv,shadowmap_vertex:Xv,shadowmask_pars_fragment:Yv,skinbase_vertex:qv,skinning_pars_vertex:$v,skinning_vertex:Kv,skinnormal_vertex:Jv,specularmap_fragment:Zv,specularmap_pars_fragment:Qv,tonemapping_fragment:jv,tonemapping_pars_fragment:e1,transmission_fragment:t1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:a1,worldpos_vertex:r1,background_vert:o1,background_frag:l1,backgroundCube_vert:h1,backgroundCube_frag:c1,cube_vert:d1,cube_frag:u1,depth_vert:f1,depth_frag:p1,distance_vert:m1,distance_frag:g1,equirect_vert:v1,equirect_frag:y1,linedashed_vert:S1,linedashed_frag:_1,meshbasic_vert:M1,meshbasic_frag:x1,meshlambert_vert:b1,meshlambert_frag:w1,meshmatcap_vert:T1,meshmatcap_frag:E1,meshnormal_vert:A1,meshnormal_frag:C1,meshphong_vert:R1,meshphong_frag:P1,meshphysical_vert:L1,meshphysical_frag:D1,meshtoon_vert:I1,meshtoon_frag:k1,points_vert:N1,points_frag:U1,shadow_vert:F1,shadow_frag:B1,sprite_vert:O1,sprite_frag:G1},be={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},zn={basic:{uniforms:an([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:an([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:an([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:an([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:an([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new le(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:an([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:an([be.points,be.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:an([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:an([be.common,be.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:an([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:an([be.sprite,be.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:an([be.common,be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:an([be.lights,be.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};zn.physical={uniforms:an([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const tr={r:0,b:0,g:0},z1=new pt,Bu=new qe;Bu.set(-1,0,0,0,1,0,0,0,1);function H1(s,e,t,n,i,a){const r=new le(0);let o=i===!0?0:1,l,h,c=null,d=0,u=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){const _=y.backgroundBlurriness>0;M=e.get(M,_)}return M}function p(y){let M=!1;const _=f(y);_===null?g(r,o):_&&_.isColor&&(g(_,1),M=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(y,M){const _=f(M);_&&_.isCubeTexture?(h===void 0&&(h=new oe(new Ct(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:As(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(z1.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Bu),h.material.toneMapped=rt.getTransfer(_.colorSpace)!==ut,(c!==_||d!==_.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,c=_,d=_.version,u=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new oe(new on(2,2),new dn({name:"BackgroundMaterial",uniforms:As(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=rt.getTransfer(_.colorSpace)!==ut,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||d!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,c=_,d=_.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,M){y.getRGB(tr,Du(s)),t.buffers.color.setClear(tr.r,tr.g,tr.b,M,a)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,M=1){r.set(y),o=M,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(r,o)},render:p,addToRenderList:v,dispose:m}}function W1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let a=i,r=!1;function o(P,I,G,x,L){let B=!1;const z=d(P,x,G,I);a!==z&&(a=z,h(a.object)),B=f(P,x,G,L),B&&p(P,x,G,L),L!==null&&e.update(L,s.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,_(P,I,G,x),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return s.createVertexArray()}function h(P){return s.bindVertexArray(P)}function c(P){return s.deleteVertexArray(P)}function d(P,I,G,x){const L=x.wireframe===!0;let B=n[I.id];B===void 0&&(B={},n[I.id]=B);const z=P.isInstancedMesh===!0?P.id:0;let ne=B[z];ne===void 0&&(ne={},B[z]=ne);let O=ne[G.id];O===void 0&&(O={},ne[G.id]=O);let q=O[L];return q===void 0&&(q=u(l()),O[L]=q),q}function u(P){const I=[],G=[],x=[];for(let L=0;L<t;L++)I[L]=0,G[L]=0,x[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:x,object:P,attributes:{},index:null}}function f(P,I,G,x){const L=a.attributes,B=I.attributes;let z=0;const ne=G.getAttributes();for(const O in ne)if(ne[O].location>=0){const j=L[O];let Ee=B[O];if(Ee===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(Ee=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(Ee=P.instanceColor)),j===void 0||j.attribute!==Ee||Ee&&j.data!==Ee.data)return!0;z++}return a.attributesNum!==z||a.index!==x}function p(P,I,G,x){const L={},B=I.attributes;let z=0;const ne=G.getAttributes();for(const O in ne)if(ne[O].location>=0){let j=B[O];j===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(j=P.instanceColor));const Ee={};Ee.attribute=j,j&&j.data&&(Ee.data=j.data),L[O]=Ee,z++}a.attributes=L,a.attributesNum=z,a.index=x}function v(){const P=a.newAttributes;for(let I=0,G=P.length;I<G;I++)P[I]=0}function g(P){m(P,0)}function m(P,I){const G=a.newAttributes,x=a.enabledAttributes,L=a.attributeDivisors;G[P]=1,x[P]===0&&(s.enableVertexAttribArray(P),x[P]=1),L[P]!==I&&(s.vertexAttribDivisor(P,I),L[P]=I)}function y(){const P=a.newAttributes,I=a.enabledAttributes;for(let G=0,x=I.length;G<x;G++)I[G]!==P[G]&&(s.disableVertexAttribArray(G),I[G]=0)}function M(P,I,G,x,L,B,z){z===!0?s.vertexAttribIPointer(P,I,G,L,B):s.vertexAttribPointer(P,I,G,x,L,B)}function _(P,I,G,x){v();const L=x.attributes,B=G.getAttributes(),z=I.defaultAttributeValues;for(const ne in B){const O=B[ne];if(O.location>=0){let q=L[ne];if(q===void 0&&(ne==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),ne==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){const j=q.normalized,Ee=q.itemSize,Ie=e.get(q);if(Ie===void 0)continue;const $=Ie.buffer,_e=Ie.type,Re=Ie.bytesPerElement,Be=_e===s.INT||_e===s.UNSIGNED_INT||q.gpuType===sh;if(q.isInterleavedBufferAttribute){const Me=q.data,Oe=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,bt=q.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let ze=0;ze<O.locationSize;ze++)m(O.location+ze,Me.meshPerAttribute);P.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let ze=0;ze<O.locationSize;ze++)g(O.location+ze);s.bindBuffer(s.ARRAY_BUFFER,$);for(let ze=0;ze<O.locationSize;ze++)M(O.location+ze,Ee/O.locationSize,_e,j,Oe*Re,(bt+Ee/O.locationSize*ze)*Re,Be)}else{if(q.isInstancedBufferAttribute){for(let Me=0;Me<O.locationSize;Me++)m(O.location+Me,q.meshPerAttribute);P.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Me=0;Me<O.locationSize;Me++)g(O.location+Me);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Me=0;Me<O.locationSize;Me++)M(O.location+Me,Ee/O.locationSize,_e,j,Ee*Re,Ee/O.locationSize*Me*Re,Be)}}else if(z!==void 0){const j=z[ne];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(O.location,j);break;case 3:s.vertexAttrib3fv(O.location,j);break;case 4:s.vertexAttrib4fv(O.location,j);break;default:s.vertexAttrib1fv(O.location,j)}}}}y()}function A(){D();for(const P in n){const I=n[P];for(const G in I){const x=I[G];for(const L in x){const B=x[L];for(const z in B)c(B[z].object),delete B[z];delete x[L]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;const I=n[P.id];for(const G in I){const x=I[G];for(const L in x){const B=x[L];for(const z in B)c(B[z].object),delete B[z];delete x[L]}}delete n[P.id]}function S(P){for(const I in n){const G=n[I];for(const x in G){const L=G[x];if(L[P.id]===void 0)continue;const B=L[P.id];for(const z in B)c(B[z].object),delete B[z];delete L[P.id]}}}function w(P){for(const I in n){const G=n[I],x=P.isInstancedMesh===!0?P.id:0,L=G[x];if(L!==void 0){for(const B in L){const z=L[B];for(const ne in z)c(z[ne].object),delete z[ne];delete L[B]}delete G[x],Object.keys(G).length===0&&delete n[I]}}}function D(){C(),r=!0,a!==i&&(a=i,h(a.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function V1(s,e,t){let n;function i(l){n=l}function a(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,c){c!==0&&(s.drawArraysInstanced(n,l,h,c),t.update(h,n,c))}function o(l,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let u=0;for(let f=0;f<c;f++)u+=h[f];t.update(u,n,1)}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function X1(s,e,t,n){let i;function a(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(S){return!(S!==Xn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const w=S===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Mn&&S!==Nn&&!w&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const c=l(h);c!==h&&(We("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:A,samples:T}}function Y1(s){const e=this;let t=null,n=0,i=!1,a=!1;const r=new ni,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){t=c(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!i||p===null||p.length===0||a&&!g)a?c(null):h();else{const y=a?0:n,M=y*4;let _=m.clippingState||null;l.value=_,_=c(p,u,M,f);for(let A=0;A!==M;++A)_[A]=t[A];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(d,u,f,p){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,_=f;M!==v;++M,_+=4)r.copy(d[M]).applyMatrix4(y,o),r.normal.toArray(g,_),g[_+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}class Eh extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new _u(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ct(5,5,5),a=new dn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Hi});a.uniforms.tEquirect.value=t;const r=new oe(i,a),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=cn),new Bl(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(a)}}const Hc=256,q1=3,$1=20,Ou=256,Gu=16,K1=3,J1=new F,Z1=new le;class ga{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Bl(1,10,null),this._boxMesh=new oe(new Ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,a={}){const{size:r=256,position:o=J1}=a,l=this._renderer;this._setSize(r);const h=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Z1));const g=new Bl(n,i,c);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hc,hu(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===sa?this._setSize(e.image.length===0?Hc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Wc(e,!1,!1),n=Math.log2(e)-q1;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,a=this._cubeCamera;i.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===bs||e.mapping===sa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q1(),this._integrationMaterial=j1());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Gu);for(let r=0;r<=n;r++){const o=ga.lodToRoughness(r,n);if(r>n-K1)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Ou*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ey());const n=this._blurMaterial,i=n.uniforms,a=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=a.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(a,0,n)}}function Wc(s,e,t){return new Eh(s,{minFilter:xi,generateMipmaps:e,type:un,colorSpace:Pr,depthBuffer:t})}function Ta(s,e,t){return new dn({name:s,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:ln,blending:Hi,depthTest:!1,depthWrite:!1})}function Q1(){return Ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ou}u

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
	`)}function j1(){return Ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gu}},`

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
	`)}function ey(){return Ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$1}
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
	`)}function Vc(){return Ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xc(){return Ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ty(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===ro||f===oo)if(e.has(u)){const p=e.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new Eh(p.height);return v.fromEquirectangularTexture(s,u),e.set(u,v),u.addEventListener("dispose",h),o(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===ro||f===oo,v=f===bs||f===sa;if(p||v){let g=t.get(u);const m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ga(s)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{const y=u.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new ga(s)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",c),g.texture):null}}}return u}function o(u,f){return f===ro?u.mapping=bs:f===oo&&(u.mapping=sa),u}function l(u){let f=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function ny(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&_s("WebGLRenderer: "+n+" extension not supported."),i}}}function iy(s,e,t,n){const i={},a=new WeakMap,r=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],r.unregister(p);const v=a.get(p);v&&(e.remove(v),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function h(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function c(p){const v=p.attributes;for(const g in v)e.update(v[g],s.ARRAY_BUFFER)}function d(p){const v=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const y=v!==null?v.array.length:g.array.length/3-1,M=g.count>=65535?vu:gu,_=new M(Math.ceil(y/3)*6,1),A=_.array;if(v!==null){const S=v.array;m=v.version;for(let w=0,D=0;w<y;w+=3){const C=S[w+0],P=S[w+1],I=S[w+2];A[D++]=C,A[D++]=P,A[D++]=P,A[D++]=I,A[D++]=I,A[D++]=C}}else{m=g.version;for(let S=0,w=0;S<y;S+=3){const D=S+0,C=S+1,P=S+2;A[w++]=D,A[w++]=C,A[w++]=C,A[w++]=P,A[w++]=P,A[w++]=D}}_.version=m;const T=a.get(p);T&&e.remove(T),a.set(p,_)}function u(p){const v=a.get(p);if(v){const g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return a.get(p)}function f(){for(const p in i){const v=i[p].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:u,dispose:f}}function sy(s,e,t){let n;function i(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){s.drawElements(n,u,a,d*r),t.update(u,n,1)}function h(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,a,d*r,f),t.update(u,n,f))}function c(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function ay(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(a/3);break;case s.LINES:t.lines+=o*(a/2);break;case s.LINE_STRIP:t.lines+=o*(a-1);break;case s.LINE_LOOP:t.lines+=o*a;break;case s.POINTS:t.points+=o*a;break;default:lt("WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ry(s,e,t){const n=new WeakMap,i=new Rt;function a(r,o,l){const h=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let D=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let _=o.attributes.position.count*M,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const T=new Float32Array(_*A*4*d),S=new fu(T,_,A,d);S.type=Nn,S.needsUpdate=!0;const w=M*4;for(let C=0;C<d;C++){const P=g[C],I=m[C],G=y[C],x=_*A*4*C;for(let L=0;L<P.count;L++){const B=L*w;f===!0&&(i.fromBufferAttribute(P,L),T[x+B+0]=i.x,T[x+B+1]=i.y,T[x+B+2]=i.z,T[x+B+3]=0),p===!0&&(i.fromBufferAttribute(I,L),T[x+B+4]=i.x,T[x+B+5]=i.y,T[x+B+6]=i.z,T[x+B+7]=0),v===!0&&(i.fromBufferAttribute(G,L),T[x+B+8]=i.x,T[x+B+9]=i.y,T[x+B+10]=i.z,T[x+B+11]=G.itemSize===4?i.w:1)}}u={count:d,texture:S,size:new se(_,A)},n.set(o,u),o.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function oy(s,e,t,n,i){let a=new WeakMap;function r(h){const c=i.render.frame,d=h.geometry,u=e.get(h,d);if(a.get(u)!==c&&(e.update(u),a.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),a.get(h)!==c&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,c))),h.isSkinnedMesh){const f=h.skeleton;a.get(f)!==c&&(f.update(),a.set(f,c))}return u}function o(){a=new WeakMap}function l(h){const c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const ly={[Ql]:"LINEAR_TONE_MAPPING",[jl]:"REINHARD_TONE_MAPPING",[eh]:"CINEON_TONE_MAPPING",[Wr]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function hy(s,e,t,n,i,a){const r=new fn(e,t,{type:s,depthBuffer:i,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,h=null;const c=new pn;c.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new mt([0,2,0,0,2,0],2));const d=new Iu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new oe(c,d),f=new Th(-1,1,1,-1,0,1);let p=null,v=null,g=!1,m,y=null,M=[],_=!1;this.setSize=function(A,T){r.setSize(A,T),o!==null&&o.setSize(A,T),l!==null&&l.setSize(A,T);for(let S=0;S<M.length;S++){const w=M[S];w.setSize&&w.setSize(A,T)}},this.setEffects=function(A){M=A,_=M.length>0&&M[0].isRenderPass===!0;const T=r.width,S=r.height;M.length>0&&o===null&&(o=new fn(T,S,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new fn(T,S,{type:un,depthBuffer:!1,stencilBuffer:!1}));const w=i===!0&&M.some(D=>D.needsDepthTexture===!0);w!==(r.depthTexture!==null)&&(w===!0&&h===null&&(h=new Ts(T,S),a===!0&&(h.format=bi,h.type=ws)),r.dispose(),r.depthTexture=w?h:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w);for(let D=0;D<M.length;D++){const C=M[D];C.setSize&&C.setSize(T,S),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(h)}},this.begin=function(A,T){if(g||A.toneMapping===oi&&M.length===0)return!1;if(y=T,T!==null){const S=T.width,w=T.height;(r.width!==S||r.height!==w)&&this.setSize(S,w)}return _===!1&&A.setRenderTarget(r),m=A.toneMapping,A.toneMapping=oi,!0},this.hasRenderPass=function(){return _},this.end=function(A,T){A.toneMapping=m,g=!0;let S=r,w=o;for(let D=0;D<M.length;D++){const C=M[D];C.enabled!==!1&&(C.render(A,w,S,T),C.needsSwap!==!1&&(S=w,w=w===o?l:o))}if(p!==A.outputColorSpace||v!==A.toneMapping){p=A.outputColorSpace,v=A.toneMapping,d.defines={},rt.getTransfer(p)===ut&&(d.defines.SRGB_TRANSFER="");const D=ly[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=S.texture,A.setRenderTarget(y),A.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const zu=new en,Hu=new Ts(1,1),Wu=new Mu(1),Vu=new fu,Xu=new J0,Yu=new _u,Yc=[],qc=[],$c=new Float32Array(16),Kc=new Float32Array(9),Jc=new Float32Array(4);function Ps(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let a=Yc[i];if(a===void 0&&(a=new Float32Array(i),Yc[i]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(a,o)}return a}function Nt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ut(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Vr(s,e){let t=qc[e];t===void 0&&(t=new Int32Array(e),qc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function cy(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function dy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2fv(this.addr,e),Ut(t,e)}}function uy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;s.uniform3fv(this.addr,e),Ut(t,e)}}function fy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4fv(this.addr,e),Ut(t,e)}}function py(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Jc.set(n),s.uniformMatrix2fv(this.addr,!1,Jc),Ut(t,n)}}function my(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Kc.set(n),s.uniformMatrix3fv(this.addr,!1,Kc),Ut(t,n)}}function gy(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;$c.set(n),s.uniformMatrix4fv(this.addr,!1,$c),Ut(t,n)}}function vy(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function yy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2iv(this.addr,e),Ut(t,e)}}function Sy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3iv(this.addr,e),Ut(t,e)}}function _y(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4iv(this.addr,e),Ut(t,e)}}function My(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function xy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2uiv(this.addr,e),Ut(t,e)}}function by(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3uiv(this.addr,e),Ut(t,e)}}function wy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4uiv(this.addr,e),Ut(t,e)}}function Xr(s){return s.version===0&&(s.compareFunction=ou,s.needsUpdate=!0),s}function Ty(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?a=Xr(Hu):a=zu,t.setTexture2D(e||a,i)}function Ey(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Xu,i)}function Ay(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Xr(Wu):a=Yu,t.setTextureCube(e||a,i)}function Cy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Vu,i)}function Ry(s){switch(s){case 5126:return cy;case 35664:return dy;case 35665:return uy;case 35666:return fy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return vy;case 35667:case 35671:return yy;case 35668:case 35672:return Sy;case 35669:case 35673:return _y;case 5125:return My;case 36294:return xy;case 36295:return by;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Cy}}function Py(s,e){s.uniform1fv(this.addr,e)}function Ly(s,e){const t=Ps(e,this.size,2);s.uniform2fv(this.addr,t)}function Dy(s,e){const t=Ps(e,this.size,3);s.uniform3fv(this.addr,t)}function Iy(s,e){const t=Ps(e,this.size,4);s.uniform4fv(this.addr,t)}function ky(s,e){const t=Ps(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ny(s,e){const t=Ps(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Uy(s,e){const t=Ps(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Fy(s,e){s.uniform1iv(this.addr,e)}function By(s,e){s.uniform2iv(this.addr,e)}function Oy(s,e){s.uniform3iv(this.addr,e)}function Gy(s,e){s.uniform4iv(this.addr,e)}function zy(s,e){s.uniform1uiv(this.addr,e)}function Hy(s,e){s.uniform2uiv(this.addr,e)}function Wy(s,e){s.uniform3uiv(this.addr,e)}function Vy(s,e){s.uniform4uiv(this.addr,e)}function Xy(s,e,t){const n=this.cache,i=e.length,a=Vr(t,i);Nt(n,a)||(s.uniform1iv(this.addr,a),Ut(n,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=Xr(Hu):r=zu;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||r,a[o])}function Yy(s,e,t){const n=this.cache,i=e.length,a=Vr(t,i);Nt(n,a)||(s.uniform1iv(this.addr,a),Ut(n,a));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||Xu,a[r])}function qy(s,e,t){const n=this.cache,i=e.length,a=Vr(t,i);Nt(n,a)||(s.uniform1iv(this.addr,a),Ut(n,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Xr(Wu):r=Yu;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||r,a[o])}function $y(s,e,t){const n=this.cache,i=e.length,a=Vr(t,i);Nt(n,a)||(s.uniform1iv(this.addr,a),Ut(n,a));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||Vu,a[r])}function Ky(s){switch(s){case 5126:return Py;case 35664:return Ly;case 35665:return Dy;case 35666:return Iy;case 35674:return ky;case 35675:return Ny;case 35676:return Uy;case 5124:case 35670:return Fy;case 35667:case 35671:return By;case 35668:case 35672:return Oy;case 35669:case 35673:return Gy;case 5125:return zy;case 36294:return Hy;case 36295:return Wy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Xy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return $y}}class Jy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ry(t.type)}}class Zy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ky(t.type)}}class Qy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(e,t[o.id],n)}}}const No=/(\w+)(\])?(\[|\.)?/g;function Zc(s,e){s.seq.push(e),s.map[e.id]=e}function jy(s,e,t){const n=s.name,i=n.length;for(No.lastIndex=0;;){const a=No.exec(n),r=No.lastIndex;let o=a[1];const l=a[2]==="]",h=a[3];if(l&&(o=o|0),h===void 0||h==="["&&r+2===i){Zc(t,h===void 0?new Jy(o,s,e):new Zy(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new Qy(o),Zc(t,d)),t=d}}}class Mr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);jy(o,l,this)}const i=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(r):a.push(r);i.length>0&&(this.seq=i.concat(a))}setValue(e,t,n,i){const a=this.map[t];a!==void 0&&a.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,a=e.length;i!==a;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function Qc(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const eS=37297;let tS=0;function nS(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const jc=new qe;function iS(s){rt._getMatrix(jc,rt.workingColorSpace,s);const e=`mat3( ${jc.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(s)){case Lr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function ed(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+nS(s.getShaderSource(e),o)}else return a}function sS(s,e){const t=iS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const aS={[Ql]:"Linear",[jl]:"Reinhard",[eh]:"Cineon",[Wr]:"ACESFilmic",[nh]:"AgX",[ih]:"Neutral",[th]:"Custom"};function rS(s,e){const t=aS[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const nr=new F;function oS(){rt.getLuminanceCoefficients(nr);const s=nr.x.toFixed(4),e=nr.y.toFixed(4),t=nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function hS(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cS(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(e,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function Ys(s){return s!==""}function td(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(s){return s.replace(dS,uS)}function uS(s,e){const t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gl(t)}const fS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(s){return s.replace(fS,pS)}function pS(s,e,t,n){let i="";for(let a=parseInt(e);a<parseInt(t);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function sd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const mS={[gr]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function gS(s){return mS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const vS={[sa]:"ENVMAP_MODE_REFRACTION"};function yS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":vS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const SS={[Zl]:"ENVMAP_BLENDING_MULTIPLY",[p0]:"ENVMAP_BLENDING_MIX",[m0]:"ENVMAP_BLENDING_ADD"};function _S(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":SS[s.combine]||"ENVMAP_BLENDING_NONE"}function MS(s,e,t,n){const i=s.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=gS(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=yS(t),d=_S(t),u=lS(t),f=hS(a),p=i.createProgram();let v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ys).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ys).join(`
`),g.length>0&&(g+=`
`)):(v=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),g=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?Je.tonemapping_pars_fragment:"",t.toneMapping!==oi?rS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,sS("linearToOutputTexel",t.outputColorSpace),oS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),r=Gl(r),r=td(r,t),r=nd(r,t),o=Gl(o),o=td(o,t),o=nd(o,t),r=id(r),o=id(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=m+v+r,M=m+g+o,_=Qc(i,i.VERTEX_SHADER,y),A=Qc(i,i.FRAGMENT_SHADER,M);i.attachShader(p,_),i.attachShader(p,A),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(C){if(s.debug.checkShaderErrors){const P=i.getProgramInfoLog(p)||"",I=i.getShaderInfoLog(_)||"",G=i.getShaderInfoLog(A)||"",x=P.trim(),L=I.trim(),B=G.trim();let z=!0,ne=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,A);else{const O=ed(i,_,"vertex"),q=ed(i,A,"fragment");lt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+x+`
`+O+`
`+q)}else x!==""?We("WebGLProgram: Program Info Log:",x):(L===""||B==="")&&(ne=!1);ne&&(C.diagnostics={runnable:z,programLog:x,vertexShader:{log:L,prefix:v},fragmentShader:{log:B,prefix:g}})}i.deleteShader(_),i.deleteShader(A),S=new Mr(i,p),w=cS(i,p)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(p,eS)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=A,this}let xS=0;class bS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new wS(e),t.set(e,n)),n}}class wS{constructor(e){this.id=xS++,this.code=e,this.usedTimes=0}}function TS(s){return s===Vi||s===Ar||s===Cr}function ES(s,e,t,n,i,a){const r=new ph,o=new bS,l=new Set,h=[],c=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,w,D,C,P,I){const G=C.fog,x=P.geometry,L=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?C.environment:null,B=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,z=e.get(S.envMap||L,B),ne=u[S.type];let O=n.precision;S.precision!==null&&(O=n.getMaxPrecision(S.precision),O!==S.precision&&We("WebGLProgram.getParameters:",S.precision,"not supported, using",O,"instead."));const q=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,j=q!==void 0?q.length:0;let Ee=0;x.morphAttributes.position!==void 0&&(Ee=1),x.morphAttributes.normal!==void 0&&(Ee=2),x.morphAttributes.color!==void 0&&(Ee=3);let Ie,$,_e,Re;if(ne){const xe=zn[ne];Ie=xe.vertexShader,$=xe.fragmentShader}else{Ie=S.vertexShader,$=S.fragmentShader;const xe=o.getVertexShaderStage(S),ft=o.getFragmentShaderStage(S);o.update(S,xe,ft),_e=xe.id,Re=ft.id}const Be=s.getRenderTarget(),Me=s.state.buffers.depth.getReversed(),Oe=P.isInstancedMesh===!0,bt=P.isBatchedMesh===!0,ze=!!S.map,Ze=!!S.matcap,tt=!!z,te=tt&&z.isPMREMTexture===!0,ue=!!S.aoMap,he=!!S.lightMap,Ae=!!S.bumpMap&&S.wireframe===!1,Se=!!S.normalMap,Ye=!!S.displacementMap,Ne=!!S.emissiveMap,nt=!!S.metalnessMap,it=!!S.roughnessMap,ht=S.anisotropy>0,U=S.clearcoat>0,Pt=S.diffuseRoughness>0,je=S.dispersion>0,vt=S.retroreflectivity>0,ge=S.iridescence>0,At=S.sheen>0,Ge=S.transmission>0,Ve=ht&&!!S.anisotropyMap,R=U&&!!S.clearcoatMap,b=U&&!!S.clearcoatNormalMap,W=U&&!!S.clearcoatRoughnessMap,ie=Pt&&!!S.diffuseRoughnessMap,ee=ge&&!!S.iridescenceMap,ce=ge&&!!S.iridescenceThicknessMap,ve=At&&!!S.sheenColorMap,J=At&&!!S.sheenRoughnessMap,Z=!!S.specularMap,fe=!!S.specularColorMap,k=!!S.specularIntensityMap,Q=Ge&&!!S.transmissionMap,K=Ge&&!!S.thicknessMap,pe=!!S.gradientMap,re=!!S.alphaMap,de=S.alphaTest>0,Ue=!!S.alphaHash,Ke=!!S.extensions;let ae=oi;S.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(ae=s.toneMapping);const Fe=te?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,$e={shaderID:ne,shaderType:S.type,shaderName:S.name,vertexShader:Ie,fragmentShader:$,defines:S.defines,customVertexShaderID:_e,customFragmentShaderID:Re,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:O,batching:bt,batchingColor:bt&&P._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&P.instanceColor!==null,instancingMorph:Oe&&P.morphTexture!==null,outputColorSpace:Be===null?s.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:ze,matcap:Ze,envMap:tt,envMapMode:tt&&z.mapping,envMapPMREM:te,envMapMaxLod:te?Fe.length-1:null,envMapSize:te?Fe[0].width:null,aoMap:ue,lightMap:he,bumpMap:Ae,normalMap:Se,displacementMap:Ye,emissiveMap:Ne,normalMapObjectSpace:Se&&S.normalMapType===y0,normalMapTangentSpace:Se&&S.normalMapType===Rr,packedNormalMap:Se&&S.normalMapType===Rr&&TS(S.normalMap.format),metalnessMap:nt,roughnessMap:it,anisotropy:ht,anisotropyMap:Ve,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:Pt,diffuseRoughnessMap:ie,dispersion:je,retroreflection:vt,iridescence:ge,iridescenceMap:ee,iridescenceThicknessMap:ce,sheen:At,sheenColorMap:ve,sheenRoughnessMap:J,specularMap:Z,specularColorMap:fe,specularIntensityMap:k,transmission:Ge,transmissionMap:Q,thicknessMap:K,gradientMap:pe,opaque:S.transparent===!1&&S.blending===$s&&S.alphaToCoverage===!1,alphaMap:re,alphaTest:de,alphaHash:Ue,combine:S.combine,mapUv:ze&&f(S.map.channel),aoMapUv:ue&&f(S.aoMap.channel),lightMapUv:he&&f(S.lightMap.channel),bumpMapUv:Ae&&f(S.bumpMap.channel),normalMapUv:Se&&f(S.normalMap.channel),displacementMapUv:Ye&&f(S.displacementMap.channel),emissiveMapUv:Ne&&f(S.emissiveMap.channel),metalnessMapUv:nt&&f(S.metalnessMap.channel),roughnessMapUv:it&&f(S.roughnessMap.channel),anisotropyMapUv:Ve&&f(S.anisotropyMap.channel),clearcoatMapUv:R&&f(S.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(S.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(S.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(S.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(S.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(S.sheenRoughnessMap.channel),specularMapUv:Z&&f(S.specularMap.channel),specularColorMapUv:fe&&f(S.specularColorMap.channel),specularIntensityMapUv:k&&f(S.specularIntensityMap.channel),transmissionMapUv:Q&&f(S.transmissionMap.channel),thicknessMapUv:K&&f(S.thicknessMap.channel),alphaMapUv:re&&f(S.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(Se||ht),vertexNormals:!!x.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!x.attributes.uv&&(ze||re),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||x.attributes.normal===void 0&&Se===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:I.filter(xe=>xe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:ae,decodeVideoTexture:ze&&S.map.isVideoTexture===!0&&rt.getTransfer(S.map.colorSpace)===ut,decodeVideoTextureEmissive:Ne&&S.emissiveMap.isVideoTexture===!0&&rt.getTransfer(S.emissiveMap.colorSpace)===ut,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_n,flipSided:S.side===ln,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ke&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&S.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function v(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)w.push(D),w.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(g(w,S),m(w,S),w.push(s.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function g(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapPMREM),S.push(w.envMapMaxLod),S.push(w.envMapSize),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.diffuseRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.numSunLights),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numSunLightShadows),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.numLightProbeGrids),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function m(S,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),S.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),S.push(r.mask)}function y(S){const w=u[S.type];let D;if(w){const C=zn[w];D=ma.clone(C.uniforms)}else D=S.uniforms;return D}function M(S,w){let D=c.get(w);return D!==void 0?++D.usedTimes:(D=new MS(s,w,S,i),h.push(D),c.set(w,D)),D}function _(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),c.delete(S.cacheKey),S.destroy()}}function A(S){o.remove(S)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:A,programs:h,dispose:T}}function AS(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:a}}function CS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function ad(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function rd(){const s=[];let e=0;const t=[],n=[],i=[];function a(){e=0,t.length=0,n.length=0,i.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,g,m){let y=s[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},s[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=r(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=g,y.group=m),e++,y}function l(u,f,p,v,g,m,y){y.reversedDepth===!0&&(g=-g);const M=o(u,f,p,v,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function h(u,f,p,v,g,m){const y=o(u,f,p,v,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function c(u,f){t.length>1&&t.sort(u||CS),n.length>1&&n.sort(f||ad),i.length>1&&i.sort(f||ad)}function d(){for(let u=e,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:a,push:l,unshift:h,finish:d,sort:c}}function RS(){let s=new WeakMap;function e(n,i){const a=s.get(n);let r;return a===void 0?(r=new rd,s.set(n,[r])):i>=a.length?(r=new rd,a.push(r)):r=a[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function PS(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new le};break;case"SpotLight":t={position:new F,direction:new F,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new le,groundColor:new le};break;case"RectAreaLight":t={color:new le,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function LS(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let DS=0;function IS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function kS(s){const e=new PS,t=LS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new F);const i=new F,a=new pt,r=new pt;function o(h){let c=0,d=0,u=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,y=0,M=0,_=0,A=0,T=0,S=0,w=0,D=0,C=0;h.sort(IS);for(let I=0,G=h.length;I<G;I++){const x=h[I],L=x.color,B=x.intensity,z=x.distance;let ne=null;if(x.shadow&&x.shadow.map&&(x.shadow.map.texture.format===Vi?ne=x.shadow.map.texture:ne=x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)c+=L.r*B,d+=L.g*B,u+=L.b*B;else if(x.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(x.sh.coefficients[O],B);C++}else if(x.isSunLight){const O=e.get(x);if(O.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const q=x.shadow,j=t.get(x);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=ne;const Ee=q.getViewportCount();for(let Ie=0;Ie<Ee;Ie++)n.sunShadowMatrix[v+Ie]=q.getMatrix(Ie),n.sunShadowCascade[v+Ie]=q._cascadeData[Ie];v+=Ee,p++}n.sun[f]=O,f++}else if(x.isDirectionalLight){const O=e.get(x);if(O.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const q=x.shadow,j=t.get(x);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=ne,n.directionalShadowMatrix[g]=x.shadow.matrix,A++}n.directional[g]=O,g++}else if(x.isSpotLight){const O=e.get(x);O.position.setFromMatrixPosition(x.matrixWorld),O.color.copy(L).multiplyScalar(B),O.distance=z,O.coneCos=Math.cos(x.angle),O.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),O.decay=x.decay,n.spot[y]=O;const q=x.shadow;if(x.map&&(n.spotLightMap[w]=x.map,w++,q.updateMatrices(x),x.castShadow&&D++),n.spotLightMatrix[y]=q.matrix,x.castShadow){const j=t.get(x);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=ne,S++}y++}else if(x.isRectAreaLight){const O=e.get(x);O.color.copy(L).multiplyScalar(B),O.halfWidth.set(x.width*.5,0,0),O.halfHeight.set(0,x.height*.5,0),n.rectArea[M]=O,M++}else if(x.isPointLight){const O=e.get(x);if(O.color.copy(x.color).multiplyScalar(x.intensity),O.distance=x.distance,O.decay=x.decay,x.castShadow){const q=x.shadow,j=t.get(x);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=ne,n.pointShadowMatrix[m]=x.shadow.matrix,T++}n.point[m]=O,m++}else if(x.isHemisphereLight){const O=e.get(x);O.skyColor.copy(x.color).multiplyScalar(B),O.groundColor.copy(x.groundColor).multiplyScalar(B),n.hemi[_]=O,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==y||P.rectAreaLength!==M||P.hemiLength!==_||P.numSunShadows!==p||P.numDirectionalShadows!==A||P.numPointShadows!==T||P.numSpotShadows!==S||P.numSpotMaps!==w||P.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=M,n.point.length=m,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,P.sunLength=f,P.directionalLength=g,P.pointLength=m,P.spotLength=y,P.rectAreaLength=M,P.hemiLength=_,P.numSunShadows=p,P.numDirectionalShadows=A,P.numPointShadows=T,P.numSpotShadows=S,P.numSpotMaps=w,P.numLightProbes=C,n.version=DS++)}function l(h,c){let d=0,u=0,f=0,p=0,v=0,g=0;const m=c.matrixWorldInverse;for(let y=0,M=h.length;y<M;y++){const _=h[y];if(_.isSunLight){const A=n.sun[d];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(m),d++}else if(_.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),u++}else if(_.isSpotLight){const A=n.spot[p];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const A=n.rectArea[v];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),r.identity(),a.copy(_.matrixWorld),a.premultiply(m),r.extractRotation(a),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),v++}else if(_.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const A=n.hemi[g];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function od(s){const e=new kS(s),t=[],n=[],i=[];function a(d){c.camera=d,t.length=0,n.length=0,i.length=0}function r(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:l,setupLightsView:h,pushLight:r,pushShadow:o}}function NS(s){let e=new WeakMap;function t(i,a=0){const r=e.get(i);let o;return r===void 0?(o=new od(s),e.set(i,[o])):a>=r.length?(o=new od(s),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const US=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FS=`uniform sampler2D shadow_pass;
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
}`,BS=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],OS=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ld=new pt,Hs=new F,Uo=new F;function GS(s,e,t){let n=new ha;const i=new se,a=new se,r=new Rt,o=new Jm,l=new Zm,h={},c=t.maxTextureSize,d={[Wi]:ln,[ln]:Wi,[_n]:_n},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:US,fragmentShader:FS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new pn;p.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new oe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gr;let m=this.type;this.render=function(T,S,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Kd&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gr);const D=s.getRenderTarget(),C=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Hi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const G=m!==this.type;G&&S.traverse(function(x){x.material&&(Array.isArray(x.material)?x.material.forEach(L=>L.needsUpdate=!0):x.material.needsUpdate=!0)});for(let x=0,L=T.length;x<L;x++){const B=T[x],z=B.shadow;if(z===void 0){We("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const ne=z.getFrameExtents();i.multiply(ne),a.copy(z.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(a.x=Math.floor(c/ne.x),i.x=a.x*ne.x,z.mapSize.x=a.x),i.y>c&&(a.y=Math.floor(c/ne.y),i.y=a.y*ne.y,z.mapSize.y=a.y));const O=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||G===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Vs){if(B.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new fn(i.x,i.y,{format:Vi,type:un,minFilter:cn,magFilter:cn,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new Ts(i.x,i.y,Nn),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Ti,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Xt,z.map.depthTexture.magFilter=Xt}else B.isPointLight?(z.map=new Eh(i.x),z.map.depthTexture=new Mu(i.x,Yn)):(z.map=new fn(i.x,i.y),z.map.depthTexture=new Ts(i.x,i.y,Yn)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Ti,this.type===gr?(z.map.depthTexture.compareFunction=O?ru:au,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Xt,z.map.depthTexture.magFilter=Xt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);const q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,w);const j=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let Ee=0;Ee<q;Ee++){const Ie=z.getCamera(Ee);if(B.isPointLight){const $=z.camera,_e=z.matrix,Re=B.distance||$.far;Re!==$.far&&($.far=Re,$.updateProjectionMatrix()),Hs.setFromMatrixPosition(B.matrixWorld),$.position.copy(Hs),Uo.copy($.position),Uo.add(BS[Ee]),$.up.copy(OS[Ee]),$.lookAt(Uo),$.updateMatrixWorld(),_e.makeTranslation(-Hs.x,-Hs.y,-Hs.z),ld.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ld,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,Ee),s.clear();else{Ee===0&&(s.setRenderTarget(z.map),s.clear());const $=z.getViewport(Ee);r.set(a.x*$.x,a.y*$.y,a.x*$.z,a.y*$.w),I.viewport(r)}n=z.getFrustum(Ee),_(S,w,Ie,B,j,this.type)}z.isPointLightShadow!==!0&&this.type===Vs&&y(z,w),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(D,C,P)};function y(T,S){const w=e.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new fn(i.x,i.y,{format:Vi,type:un}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(S,null,w,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(S,null,w,f,v,null)}function M(T,S,w,D){let C=null;const P=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)C=P;else if(C=w.isPointLight===!0?l:o,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const I=C.uuid,G=S.uuid;let x=h[I];x===void 0&&(x={},h[I]=x);let L=x[G];L===void 0&&(L=C.clone(),x[G]=L,S.addEventListener("dispose",A)),C=L}if(C.visible=S.visible,C.wireframe=S.wireframe,D===Vs?C.side=S.shadowSide!==null?S.shadowSide:S.side:C.side=S.shadowSide!==null?S.shadowSide:d[S.side],C.alphaMap=S.alphaMap,C.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,C.map=S.map,C.clipShadows=S.clipShadows,C.clippingPlanes=S.clippingPlanes,C.clipIntersection=S.clipIntersection,C.displacementMap=S.displacementMap,C.displacementScale=S.displacementScale,C.displacementBias=S.displacementBias,C.wireframeLinewidth=S.wireframeLinewidth,C.linewidth=S.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const I=s.properties.get(C);I.light=w}return C}function _(T,S,w,D,C,P){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===Vs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const x=e.update(T),L=T.material;if(Array.isArray(L)){const B=x.groups;for(let z=0,ne=B.length;z<ne;z++){const O=B[z],q=L[O.materialIndex];if(q&&q.visible){const j=M(T,q,D,P);T.onBeforeShadow(s,T,S,w,x,j,O),s.renderBufferDirect(w,null,x,j,T,O),T.onAfterShadow(s,T,S,w,x,j,O)}}}else if(L.visible){const B=M(T,L,D,P);T.onBeforeShadow(s,T,S,w,x,B,null),s.renderBufferDirect(w,null,x,B,T,null),T.onAfterShadow(s,T,S,w,x,B,null)}}const G=T.children;for(let x=0,L=G.length;x<L;x++)_(G[x],S,w,D,C,P)}function A(T){T.target.removeEventListener("dispose",A);for(const w in h){const D=h[w],C=T.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function zS(s,e){function t(){let k=!1;const Q=new Rt;let K=null;const pe=new Rt(0,0,0,0);return{setMask:function(re){K!==re&&!k&&(s.colorMask(re,re,re,re),K=re)},setLocked:function(re){k=re},setClear:function(re,de,Ue,Ke,ae){ae===!0&&(re*=Ke,de*=Ke,Ue*=Ke),Q.set(re,de,Ue,Ke),pe.equals(Q)===!1&&(s.clearColor(re,de,Ue,Ke),pe.copy(Q))},reset:function(){k=!1,K=null,pe.set(-1,0,0,0)}}}function n(){let k=!1,Q=!1,K=null,pe=null,re=null;return{setReversed:function(de){if(Q!==de){const Ue=e.get("EXT_clip_control");de?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Q=de;const Ke=re;re=null,this.setClear(Ke)}},getReversed:function(){return Q},setTest:function(de){de?Me(s.DEPTH_TEST):Oe(s.DEPTH_TEST)},setMask:function(de){K!==de&&!k&&(s.depthMask(de),K=de)},setFunc:function(de){if(Q&&(de=R0[de]),pe!==de){switch(de){case Zo:s.depthFunc(s.NEVER);break;case Qo:s.depthFunc(s.ALWAYS);break;case jo:s.depthFunc(s.LESS);break;case ia:s.depthFunc(s.LEQUAL);break;case el:s.depthFunc(s.EQUAL);break;case tl:s.depthFunc(s.GEQUAL);break;case nl:s.depthFunc(s.GREATER);break;case il:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=de}},setLocked:function(de){k=de},setClear:function(de){re!==de&&(re=de,Q&&(de=1-de),s.clearDepth(de))},reset:function(){k=!1,K=null,pe=null,re=null,Q=!1}}}function i(){let k=!1,Q=null,K=null,pe=null,re=null,de=null,Ue=null,Ke=null,ae=null;return{setTest:function(Fe){k||(Fe?Me(s.STENCIL_TEST):Oe(s.STENCIL_TEST))},setMask:function(Fe){Q!==Fe&&!k&&(s.stencilMask(Fe),Q=Fe)},setFunc:function(Fe,$e,xe){(K!==Fe||pe!==$e||re!==xe)&&(s.stencilFunc(Fe,$e,xe),K=Fe,pe=$e,re=xe)},setOp:function(Fe,$e,xe){(de!==Fe||Ue!==$e||Ke!==xe)&&(s.stencilOp(Fe,$e,xe),de=Fe,Ue=$e,Ke=xe)},setLocked:function(Fe){k=Fe},setClear:function(Fe){ae!==Fe&&(s.clearStencil(Fe),ae=Fe)},reset:function(){k=!1,Q=null,K=null,pe=null,re=null,de=null,Ue=null,Ke=null,ae=null}}}const a=new t,r=new n,o=new i;let l={};const h=new WeakMap;let c={},d={},u={},f=new WeakMap,p=[],v=null,g=!1,m=null,y=null,M=null,_=null,A=null,T=null,S=null,w=new le(0,0,0),D=0,C=!1,P=null,I=null,G=null,x=null,L=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,ne=0;const O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=ne>=1):O.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=ne>=2);let q=null,j={};const Ee=s.getParameter(s.SCISSOR_BOX),Ie=s.getParameter(s.VIEWPORT),$=new Rt().fromArray(Ee),_e=new Rt().fromArray(Ie);function Re(k,Q,K,pe){const re=new Uint8Array(4),de=s.createTexture();s.bindTexture(k,de),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ue=0;Ue<K;Ue++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,re):s.texImage2D(Q+Ue,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,re);return de}const Be={};Be[s.TEXTURE_2D]=Re(s.TEXTURE_2D,s.TEXTURE_2D,1),Be[s.TEXTURE_CUBE_MAP]=Re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[s.TEXTURE_2D_ARRAY]=Re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Be[s.TEXTURE_3D]=Re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Me(s.DEPTH_TEST),r.setFunc(ia),Ae(!1),Se(ec),Me(s.CULL_FACE),ue(Hi);function Me(k){c[k]!==!0&&(s.enable(k),c[k]=!0)}function Oe(k){c[k]!==!1&&(s.disable(k),c[k]=!1)}function bt(k,Q){return u[k]!==Q?(s.bindFramebuffer(k,Q),u[k]=Q,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Q),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function ze(k,Q){let K=p,pe=!1;if(k){K=f.get(Q),K===void 0&&(K=[],f.set(Q,K));const re=k.textures;if(K.length!==re.length||K[0]!==s.COLOR_ATTACHMENT0){for(let de=0,Ue=re.length;de<Ue;de++)K[de]=s.COLOR_ATTACHMENT0+de;K.length=re.length,pe=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,pe=!0);pe&&s.drawBuffers(K)}function Ze(k){return v!==k?(s.useProgram(k),v=k,!0):!1}const tt={[gs]:s.FUNC_ADD,[Zp]:s.FUNC_SUBTRACT,[Qp]:s.FUNC_REVERSE_SUBTRACT};tt[jp]=s.MIN,tt[e0]=s.MAX;const te={[t0]:s.ZERO,[n0]:s.ONE,[i0]:s.SRC_COLOR,[Jd]:s.SRC_ALPHA,[h0]:s.SRC_ALPHA_SATURATE,[o0]:s.DST_COLOR,[a0]:s.DST_ALPHA,[s0]:s.ONE_MINUS_SRC_COLOR,[Zd]:s.ONE_MINUS_SRC_ALPHA,[l0]:s.ONE_MINUS_DST_COLOR,[r0]:s.ONE_MINUS_DST_ALPHA,[c0]:s.CONSTANT_COLOR,[d0]:s.ONE_MINUS_CONSTANT_COLOR,[u0]:s.CONSTANT_ALPHA,[f0]:s.ONE_MINUS_CONSTANT_ALPHA};function ue(k,Q,K,pe,re,de,Ue,Ke,ae,Fe){if(k===Hi){g===!0&&(Oe(s.BLEND),g=!1);return}if(g===!1&&(Me(s.BLEND),g=!0),k!==Jp){if(k!==m||Fe!==C){if((y!==gs||A!==gs)&&(s.blendEquation(s.FUNC_ADD),y=gs,A=gs),Fe)switch(k){case $s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qt:s.blendFunc(s.ONE,s.ONE);break;case tc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:lt("WebGLState: Invalid blending: ",k);break}else switch(k){case $s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qt:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case tc:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nc:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",k);break}M=null,_=null,T=null,S=null,w.set(0,0,0),D=0,m=k,C=Fe}return}re=re||Q,de=de||K,Ue=Ue||pe,(Q!==y||re!==A)&&(s.blendEquationSeparate(tt[Q],tt[re]),y=Q,A=re),(K!==M||pe!==_||de!==T||Ue!==S)&&(s.blendFuncSeparate(te[K],te[pe],te[de],te[Ue]),M=K,_=pe,T=de,S=Ue),(Ke.equals(w)===!1||ae!==D)&&(s.blendColor(Ke.r,Ke.g,Ke.b,ae),w.copy(Ke),D=ae),m=k,C=!1}function he(k,Q){k.side===_n?Oe(s.CULL_FACE):Me(s.CULL_FACE);let K=k.side===ln;Q&&(K=!K),Ae(K),k.blending===$s&&k.transparent===!1?ue(Hi):ue(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),a.setMask(k.colorWrite);const pe=k.stencilWrite;o.setTest(pe),pe&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ne(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Me(s.SAMPLE_ALPHA_TO_COVERAGE):Oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(k){P!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),P=k)}function Se(k){k!==$p?(Me(s.CULL_FACE),k!==I&&(k===ec?s.cullFace(s.BACK):k===Kp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Oe(s.CULL_FACE),I=k}function Ye(k){k!==G&&(z&&s.lineWidth(k),G=k)}function Ne(k,Q,K){k?(Me(s.POLYGON_OFFSET_FILL),(x!==Q||L!==K)&&(x=Q,L=K,r.getReversed()&&(Q=-Q,K=-K),s.polygonOffset(Q,K))):Oe(s.POLYGON_OFFSET_FILL)}function nt(k){k?Me(s.SCISSOR_TEST):Oe(s.SCISSOR_TEST)}function it(k){k===void 0&&(k=s.TEXTURE0+B-1),q!==k&&(s.activeTexture(k),q=k)}function ht(k,Q,K){K===void 0&&(q===null?K=s.TEXTURE0+B-1:K=q);let pe=j[K];pe===void 0&&(pe={type:void 0,texture:void 0},j[K]=pe),(pe.type!==k||pe.texture!==Q)&&(q!==K&&(s.activeTexture(K),q=K),s.bindTexture(k,Q||Be[k]),pe.type=k,pe.texture=Q)}function U(){const k=j[q];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Pt(){try{s.compressedTexImage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function je(){try{s.compressedTexImage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function vt(){try{s.texSubImage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function ge(){try{s.texSubImage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function At(){try{s.compressedTexSubImage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function Ge(){try{s.compressedTexSubImage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function Ve(){try{s.texStorage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function R(){try{s.texStorage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function b(){try{s.texImage2D(...arguments)}catch(k){lt("WebGLState:",k)}}function W(){try{s.texImage3D(...arguments)}catch(k){lt("WebGLState:",k)}}function ie(k){return d[k]!==void 0?d[k]:s.getParameter(k)}function ee(k,Q){d[k]!==Q&&(s.pixelStorei(k,Q),d[k]=Q)}function ce(k){$.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),$.copy(k))}function ve(k){_e.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),_e.copy(k))}function J(k,Q){let K=h.get(Q);K===void 0&&(K=new WeakMap,h.set(Q,K));let pe=K.get(k);pe===void 0&&(pe=s.getUniformBlockIndex(Q,k.name),s.uniformBlockBinding(Q,pe,pe),K.set(k,pe))}function Z(k,Q,K){const re=h.get(Q).get(k);l[re]!==K&&(s.bindBufferBase(s.UNIFORM_BUFFER,re,K),l[re]=K)}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},d={},q=null,j={},u={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,y=null,M=null,_=null,A=null,T=null,S=null,w=new le(0,0,0),D=0,C=!1,P=null,I=null,G=null,x=null,L=null,$.set(0,0,s.canvas.width,s.canvas.height),_e.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Me,disable:Oe,bindFramebuffer:bt,drawBuffers:ze,useProgram:Ze,setBlending:ue,setMaterial:he,setFlipSided:Ae,setCullFace:Se,setLineWidth:Ye,setPolygonOffset:Ne,setScissorTest:nt,activeTexture:it,bindTexture:ht,unbindTexture:U,compressedTexImage2D:Pt,compressedTexImage3D:je,texImage2D:b,texImage3D:W,pixelStorei:ee,getParameter:ie,updateUBOMapping:J,uniformBlockBinding:Z,texStorage2D:Ve,texStorage3D:R,texSubImage2D:vt,texSubImage3D:ge,compressedTexSubImage2D:At,compressedTexSubImage3D:Ge,scissor:ce,viewport:ve,reset:fe}}function HS(s,e,t,n,i,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new se,c=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return g?new OffscreenCanvas(R,b):Dr("canvas")}function y(R,b,W){let ie=1;const ee=Ve(R);if((ee.width>W||ee.height>W)&&(ie=W/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ce=Math.floor(ie*ee.width),ve=Math.floor(ie*ee.height);u===void 0&&(u=m(ce,ve));const J=b?m(ce,ve):u;return J.width=ce,J.height=ve,J.getContext("2d").drawImage(R,0,0,ce,ve),We("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ce+"x"+ve+")."),J}else return"data"in R&&We("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function M(R){return R.generateMipmaps}function _(R){s.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(R,b,W,ie,ee,ce=!1){if(R!==null){if(s[R]!==void 0)return s[R];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;ie&&(ve=e.get("EXT_texture_norm16"),ve||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===s.RED&&(W===s.FLOAT&&(J=s.R32F),W===s.HALF_FLOAT&&(J=s.R16F),W===s.UNSIGNED_BYTE&&(J=s.R8),W===s.UNSIGNED_SHORT&&ve&&(J=ve.R16_EXT),W===s.SHORT&&ve&&(J=ve.R16_SNORM_EXT)),b===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.R8UI),W===s.UNSIGNED_SHORT&&(J=s.R16UI),W===s.UNSIGNED_INT&&(J=s.R32UI),W===s.BYTE&&(J=s.R8I),W===s.SHORT&&(J=s.R16I),W===s.INT&&(J=s.R32I)),b===s.RG&&(W===s.FLOAT&&(J=s.RG32F),W===s.HALF_FLOAT&&(J=s.RG16F),W===s.UNSIGNED_BYTE&&(J=s.RG8),W===s.UNSIGNED_SHORT&&ve&&(J=ve.RG16_EXT),W===s.SHORT&&ve&&(J=ve.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RG8UI),W===s.UNSIGNED_SHORT&&(J=s.RG16UI),W===s.UNSIGNED_INT&&(J=s.RG32UI),W===s.BYTE&&(J=s.RG8I),W===s.SHORT&&(J=s.RG16I),W===s.INT&&(J=s.RG32I)),b===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGB8UI),W===s.UNSIGNED_SHORT&&(J=s.RGB16UI),W===s.UNSIGNED_INT&&(J=s.RGB32UI),W===s.BYTE&&(J=s.RGB8I),W===s.SHORT&&(J=s.RGB16I),W===s.INT&&(J=s.RGB32I)),b===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),W===s.UNSIGNED_INT&&(J=s.RGBA32UI),W===s.BYTE&&(J=s.RGBA8I),W===s.SHORT&&(J=s.RGBA16I),W===s.INT&&(J=s.RGBA32I)),b===s.RGB&&(W===s.UNSIGNED_SHORT&&ve&&(J=ve.RGB16_EXT),W===s.SHORT&&ve&&(J=ve.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),b===s.RGBA){const Z=ce?Lr:rt.getTransfer(ee);W===s.FLOAT&&(J=s.RGBA32F),W===s.HALF_FLOAT&&(J=s.RGBA16F),W===s.UNSIGNED_BYTE&&(J=Z===ut?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&ve&&(J=ve.RGBA16_EXT),W===s.SHORT&&ve&&(J=ve.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function S(R,b){let W;return R?b===null||b===Yn||b===ws?W=s.DEPTH24_STENCIL8:b===Nn?W=s.DEPTH32F_STENCIL8:b===ra&&(W=s.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Yn||b===ws?W=s.DEPTH_COMPONENT24:b===Nn?W=s.DEPTH_COMPONENT32F:b===ra&&(W=s.DEPTH_COMPONENT16),W}function w(R,b){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Xt&&R.minFilter!==cn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function D(R){const b=new WeakRef(R);n.get(R).__ref=b,p.add(b),v.register(R,b,b)}function C(R){const b=n.get(R).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function P(R){G(R.target)}function I(R){x(R.target)}function G(R){R.removeEventListener("dispose",P),C(R),B(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&d.delete(R)}function x(R){R.removeEventListener("dispose",I),C(R),ne(R)}function L(){for(const R of p){const b=R.deref();b!==void 0&&(b.isRenderTarget===!0?x(b):G(b))}p.clear(),d.clear()}function B(R){const b=n.get(R);if(b.__webglInit===void 0)return;const W=R.source,ie=f.get(W);if(ie){const ee=ie[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&z(R),Object.keys(ie).length===0&&f.delete(W)}n.remove(R)}function z(R){const b=n.get(R);s.deleteTexture(b.__webglTexture);const W=R.source,ie=f.get(W);delete ie[b.__cacheKey],r.memory.textures--}function ne(R){const b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();const W=R.depthTexture;if(W&&W.renderTarget===R&&G(W),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let ce=0;ce<b.__webglFramebuffer[ee].length;ce++)s.deleteFramebuffer(b.__webglFramebuffer[ee][ce]);else s.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)s.deleteFramebuffer(b.__webglFramebuffer[ee]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ie=R.textures;for(let ee=0,ce=ie.length;ee<ce;ee++){const ve=n.get(ie[ee]);ve.__webglTexture&&(s.deleteTexture(ve.__webglTexture),r.memory.textures--),n.remove(ie[ee])}n.remove(R)}let O=0;function q(){O=0}function j(){return O}function Ee(R){O=R}function Ie(){const R=O;return R>=i.maxTextures&&We("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,R}function $(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function _e(R,b){const W=n.get(R);if(R.isVideoTexture&&At(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const ie=R.image;if(ie===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{he(W,R,b);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+b)}function Re(R,b){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){he(W,R,b);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+b)}function Be(R,b){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){he(W,R,b);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+b)}function Me(R,b){const W=n.get(R);if(R.version>0&&W.__version!==R.version){Ae(W,R,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+b)}const Oe={[aa]:s.REPEAT,[ai]:s.CLAMP_TO_EDGE,[sl]:s.MIRRORED_REPEAT},bt={[Xt]:s.NEAREST,[g0]:s.NEAREST_MIPMAP_NEAREST,[Da]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[lo]:s.LINEAR_MIPMAP_NEAREST,[xi]:s.LINEAR_MIPMAP_LINEAR},ze={[_0]:s.NEVER,[ou]:s.ALWAYS,[M0]:s.LESS,[au]:s.LEQUAL,[x0]:s.EQUAL,[ru]:s.GEQUAL,[b0]:s.GREATER,[w0]:s.NOTEQUAL};function Ze(R,b){if(b.type===Nn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===cn||b.magFilter===lo||b.magFilter===Da||b.magFilter===xi||b.minFilter===cn||b.minFilter===lo||b.minFilter===Da||b.minFilter===xi)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Oe[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Oe[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Oe[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,bt[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,bt[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ze[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Xt||b.minFilter!==Da&&b.minFilter!==xi||b.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function tt(R,b){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",P),D(b));const ie=b.source;let ee=f.get(ie);ee===void 0&&(ee={},f.set(ie,ee));const ce=$(b);if(ce!==R.__cacheKey){ee[ce]===void 0&&(ee[ce]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,W=!0),ee[ce].usedTimes++;const ve=ee[R.__cacheKey];ve!==void 0&&(ee[R.__cacheKey].usedTimes--,ve.usedTimes===0&&z(b)),R.__cacheKey=ce,R.__webglTexture=ee[ce].texture}return W}function te(R,b,W){return Math.floor(Math.floor(R/W)/b)}function ue(R,b,W,ie){const ce=R.updateRanges;if(ce.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,W,ie,b.data);else{ce.sort((k,Q)=>k.start-Q.start);let ve=0;for(let k=1;k<ce.length;k++){const Q=ce[ve],K=ce[k],pe=Q.start+Q.count,re=te(K.start,b.width,4),de=te(Q.start,b.width,4);K.start<=pe+1&&re===de&&te(K.start+K.count-1,b.width,4)===re?Q.count=Math.max(Q.count,K.start+K.count-Q.start):(++ve,ce[ve]=K)}ce.length=ve+1;const J=t.getParameter(s.UNPACK_ROW_LENGTH),Z=t.getParameter(s.UNPACK_SKIP_PIXELS),fe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let k=0,Q=ce.length;k<Q;k++){const K=ce[k],pe=Math.floor(K.start/4),re=Math.ceil(K.count/4),de=pe%b.width,Ue=Math.floor(pe/b.width),Ke=re,ae=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,de),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(s.TEXTURE_2D,0,de,Ue,Ke,ae,W,ie,b.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,J),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(s.UNPACK_SKIP_ROWS,fe)}}function he(R,b,W){let ie=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=s.TEXTURE_3D);const ee=tt(R,b),ce=b.source;t.bindTexture(ie,R.__webglTexture,s.TEXTURE0+W);const ve=n.get(ce);if(ce.version!==ve.__version||ee===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ae=rt.getPrimaries(rt.workingColorSpace),Fe=b.colorSpace===Mi?null:rt.getPrimaries(b.colorSpace),$e=b.colorSpace===Mi||ae===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let Z=y(b.image,!1,i.maxTextureSize);Z=Ge(b,Z);const fe=a.convert(b.format,b.colorSpace),k=a.convert(b.type);let Q=T(b.internalFormat,fe,k,b.normalized,b.colorSpace,b.isVideoTexture);Ze(ie,b);let K;const pe=b.mipmaps,re=b.isVideoTexture!==!0,de=ve.__version===void 0||ee===!0,Ue=ce.dataReady,Ke=w(b,Z);if(b.isDepthTexture)Q=S(b.format===bi,b.type),de&&(re?t.texStorage2D(s.TEXTURE_2D,1,Q,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,Q,Z.width,Z.height,0,fe,k,null));else if(b.isDataTexture)if(pe.length>0){re&&de&&t.texStorage2D(s.TEXTURE_2D,Ke,Q,pe[0].width,pe[0].height);for(let ae=0,Fe=pe.length;ae<Fe;ae++)K=pe[ae],re?Ue&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,K.width,K.height,fe,k,K.data):t.texImage2D(s.TEXTURE_2D,ae,Q,K.width,K.height,0,fe,k,K.data);b.generateMipmaps=!1}else re?(de&&t.texStorage2D(s.TEXTURE_2D,Ke,Q,Z.width,Z.height),Ue&&ue(b,Z,fe,k)):t.texImage2D(s.TEXTURE_2D,0,Q,Z.width,Z.height,0,fe,k,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,Q,pe[0].width,pe[0].height,Z.depth);for(let ae=0,Fe=pe.length;ae<Fe;ae++)if(K=pe[ae],b.format!==Xn)if(fe!==null)if(re){if(Ue)if(b.layerUpdates.size>0){const $e=zc(K.width,K.height,b.format,b.type);for(const xe of b.layerUpdates){const ft=K.data.subarray(xe*$e/K.data.BYTES_PER_ELEMENT,(xe+1)*$e/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,xe,K.width,K.height,1,fe,ft)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,Z.depth,fe,K.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ae,Q,K.width,K.height,Z.depth,0,K.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Ue&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,Z.depth,fe,k,K.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ae,Q,K.width,K.height,Z.depth,0,fe,k,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{re&&de&&t.texStorage2D(s.TEXTURE_2D,Ke,Q,pe[0].width,pe[0].height);for(let ae=0,Fe=pe.length;ae<Fe;ae++)K=pe[ae],b.format!==Xn?fe!==null?re?Ue&&t.compressedTexSubImage2D(s.TEXTURE_2D,ae,0,0,K.width,K.height,fe,K.data):t.compressedTexImage2D(s.TEXTURE_2D,ae,Q,K.width,K.height,0,K.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Ue&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,K.width,K.height,fe,k,K.data):t.texImage2D(s.TEXTURE_2D,ae,Q,K.width,K.height,0,fe,k,K.data)}else if(b.isDataArrayTexture)if(re){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ke,Q,Z.width,Z.height,Z.depth),Ue)if(b.layerUpdates.size>0){const ae=zc(Z.width,Z.height,b.format,b.type);for(const Fe of b.layerUpdates){const $e=Z.data.subarray(Fe*ae/Z.data.BYTES_PER_ELEMENT,(Fe+1)*ae/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Fe,Z.width,Z.height,1,fe,k,$e)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,fe,k,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,Z.width,Z.height,Z.depth,0,fe,k,Z.data);else if(b.isData3DTexture)re?(de&&t.texStorage3D(s.TEXTURE_3D,Ke,Q,Z.width,Z.height,Z.depth),Ue&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,fe,k,Z.data)):t.texImage3D(s.TEXTURE_3D,0,Q,Z.width,Z.height,Z.depth,0,fe,k,Z.data);else if(b.isFramebufferTexture){if(de)if(re)t.texStorage2D(s.TEXTURE_2D,Ke,Q,Z.width,Z.height);else{let ae=Z.width,Fe=Z.height;for(let $e=0;$e<Ke;$e++)t.texImage2D(s.TEXTURE_2D,$e,Q,ae,Fe,0,fe,k,null),ae>>=1,Fe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){const ae=s.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),Z.parentNode!==ae){ae.appendChild(Z),d.add(b),ae.onpaint=Fe=>{const $e=Fe.changedElements;for(const xe of d)$e.includes(xe.image)&&(xe.needsUpdate=!0)},ae.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Z);else{const $e=s.RGBA,xe=s.RGBA,ft=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,$e,xe,ft,Z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pe.length>0){if(re&&de){const ae=Ve(pe[0]);t.texStorage2D(s.TEXTURE_2D,Ke,Q,ae.width,ae.height)}for(let ae=0,Fe=pe.length;ae<Fe;ae++)K=pe[ae],re?Ue&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,fe,k,K):t.texImage2D(s.TEXTURE_2D,ae,Q,fe,k,K);b.generateMipmaps=!1}else if(re){if(de){const ae=Ve(Z);t.texStorage2D(s.TEXTURE_2D,Ke,Q,ae.width,ae.height)}Ue&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,k,Z)}else t.texImage2D(s.TEXTURE_2D,0,Q,fe,k,Z);M(b)&&b.mipmapsAutoUpdate===!0&&_(ie),ve.__version=ce.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ae(R,b,W){if(b.image.length!==6)return;const ie=tt(R,b),ee=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);const ce=n.get(ee);if(ee.version!==ce.__version||ie===!0){t.activeTexture(s.TEXTURE0+W);const ve=rt.getPrimaries(rt.workingColorSpace),J=b.colorSpace===Mi?null:rt.getPrimaries(b.colorSpace),Z=b.colorSpace===Mi||ve===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const fe=b.isCompressedTexture||b.image[0].isCompressedTexture,k=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let xe=0;xe<6;xe++)!fe&&!k?Q[xe]=y(b.image[xe],!0,i.maxCubemapSize):Q[xe]=k?b.image[xe].image:b.image[xe],Q[xe]=Ge(b,Q[xe]);const K=Q[0],pe=a.convert(b.format,b.colorSpace),re=a.convert(b.type);let de=T(b.internalFormat,pe,re,b.normalized,b.colorSpace);const Ue=b.isVideoTexture!==!0,Ke=ce.__version===void 0||ie===!0,ae=ee.dataReady;let Fe=w(b,K);Ze(s.TEXTURE_CUBE_MAP,b);let $e;if(b.isDepthTexture){if(de=S(b.format===bi,b.type),Ke)if(Ue)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,de,K.width,K.height);else for(let xe=0;xe<6;xe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,de,K.width,K.height,0,pe,re,null)}else if(fe){Ue&&Ke&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Fe,de,K.width,K.height);for(let xe=0;xe<6;xe++){$e=Q[xe].mipmaps;for(let ft=0;ft<$e.length;ft++){const Ft=$e[ft];b.format!==Xn?pe!==null?Ue?ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft,0,0,Ft.width,Ft.height,pe,Ft.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft,de,Ft.width,Ft.height,0,Ft.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft,0,0,Ft.width,Ft.height,pe,re,Ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft,de,Ft.width,Ft.height,0,pe,re,Ft.data)}}}else{if($e=b.mipmaps,Ue&&Ke){$e.length>0&&Fe++;const xe=Ve(Q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Fe,de,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(k){Ue?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Q[xe].width,Q[xe].height,pe,re,Q[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,de,Q[xe].width,Q[xe].height,0,pe,re,Q[xe].data);for(let ft=0;ft<$e.length;ft++){const ci=$e[ft].image[xe].image;Ue?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft+1,0,0,ci.width,ci.height,pe,re,ci.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft+1,de,ci.width,ci.height,0,pe,re,ci.data)}}else{Ue?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,pe,re,Q[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,de,pe,re,Q[xe]);for(let ft=0;ft<$e.length;ft++){const Ft=$e[ft];Ue?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft+1,0,0,pe,re,Ft.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ft+1,de,pe,re,Ft.image[xe])}}}M(b)&&b.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ce.__version=ee.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Se(R,b,W,ie,ee,ce){const ve=a.convert(W.format,W.colorSpace),J=a.convert(W.type),Z=T(W.internalFormat,ve,J,W.normalized,W.colorSpace),fe=n.get(b),k=n.get(W);if(k.__renderTarget=b,!fe.__hasExternalTextures){const Q=Math.max(1,b.width>>ce),K=Math.max(1,b.height>>ce);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,ce,Z,Q,K,b.depth,0,ve,J,null):t.texImage2D(ee,ce,Z,Q,K,0,ve,J,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),ge(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,ee,k.__webglTexture,0,vt(b)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,ee,k.__webglTexture,ce),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(R,b,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){const ie=b.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,ce=S(b.stencilBuffer,ee),ve=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ge(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(b),ce,b.width,b.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(b),ce,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ce,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,R)}else{const ie=b.textures;for(let ee=0;ee<ie.length;ee++){const ce=ie[ee],ve=a.convert(ce.format,ce.colorSpace),J=a.convert(ce.type),Z=T(ce.internalFormat,ve,J,ce.normalized,ce.colorSpace);ge(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(b),Z,b.width,b.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(b),Z,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Z,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(R,b,W){const ie=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(b.depthTexture);ee.__renderTarget=b;const ce=ie?b.depthTexture.image[0]:b.depthTexture.image;(!ee.__webglTexture||ce.width!==b.width||ce.height!==b.height)&&(ce.width=b.width,ce.height=b.height,b.depthTexture.needsUpdate=!0),ie?Me(b.depthTexture,0):_e(b.depthTexture,0);const ve=ee.__webglTexture,J=vt(b),Z=ie?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,fe=b.depthTexture.format===bi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ti)ge(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,Z,ve,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,fe,Z,ve,0);else if(b.depthTexture.format===bi)ge(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,Z,ve,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,fe,Z,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(R){const b=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const ie=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ie){const ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=ie}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let ie=0;ie<6;ie++)Ne(b.__webglFramebuffer[ie],R,ie);else R.texture.mipmaps.length>0?Ne(b.__webglFramebuffer[0],R,0):Ne(b.__webglFramebuffer,R,0);else if(W){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]===void 0)b.__webglDepthbuffer[ie]=s.createRenderbuffer(),Ye(b.__webglDepthbuffer[ie],R,!1);else{const ee=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,ce)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Ye(b.__webglDepthbuffer,R,!1);else{const ee=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function it(R,b,W){const ie=n.get(R);b!==void 0&&Se(ie.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&nt(R)}function ht(R){const b=R.texture,W=n.get(R),ie=n.get(b);R.addEventListener("dispose",I),D(R);const ee=R.textures,ce=R.isWebGLCubeRenderTarget===!0,ve=ee.length>1;if(ve||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=b.version,r.memory.textures++),ce){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Z=0;Z<b.mipmaps.length;Z++)W.__webglFramebuffer[J][Z]=s.createFramebuffer()}else W.__webglFramebuffer[J]=s.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)W.__webglFramebuffer[J]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(ve)for(let J=0,Z=ee.length;J<Z;J++){const fe=n.get(ee[J]);fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture(),r.memory.textures++)}if(R.samples>0&&ge(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){const Z=ee[J];W.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[J]);const fe=a.convert(Z.format,Z.colorSpace),k=a.convert(Z.type),Q=T(Z.internalFormat,fe,k,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),K=vt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,Q,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,W.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Ye(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ce){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),Ze(s.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Se(W.__webglFramebuffer[J][Z],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else Se(W.__webglFramebuffer[J],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(b)?_(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let J=0,Z=ee.length;J<Z;J++){const fe=ee[J],k=n.get(fe);let Q=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,k.__webglTexture),Ze(Q,fe),Se(W.__webglFramebuffer,R,fe,s.COLOR_ATTACHMENT0+J,Q,0),M(fe)&&_(Q)}t.unbindTexture()}else{let J=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),Ze(J,b),b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Se(W.__webglFramebuffer[Z],R,b,s.COLOR_ATTACHMENT0,J,Z);else Se(W.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,J,0);M(b)?_(J):b.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&nt(R)}function U(R){const b=R.textures;for(let W=0,ie=b.length;W<ie;W++){const ee=b[W];if(M(ee)&&ee.mipmapsAutoUpdate===!0){const ce=A(R),ve=n.get(ee).__webglTexture;t.bindTexture(ce,ve),_(ce),t.unbindTexture()}}}const Pt=[];function je(R){if(R.samples>0){if(ge(R)===!1){const b=R.textures,W=R.width,ie=R.height;let ee=s.COLOR_BUFFER_BIT;const ce=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(R),J=b.length>1;if(J)for(let fe=0;fe<b.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let fe=0;fe<b.length;fe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);const k=n.get(b[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,k,0)}s.blitFramebuffer(0,0,W,ie,0,0,W,ie,ee,s.NEAREST),l===!0&&(Pt.length=0,Pt.push(s.COLOR_ATTACHMENT0+fe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Pt.push(ce),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let fe=0;fe<b.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,ve.__webglColorRenderbuffer[fe]);const k=n.get(b[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,k,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function vt(R){return Math.min(i.maxSamples,R.samples)}function ge(R){const b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function At(R){const b=r.render.frame;c.get(R)!==b&&(c.set(R,b),R.update())}function Ge(R,b){const W=R.colorSpace,ie=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Pr&&W!==Mi&&(rt.getTransfer(W)===ut?(ie!==Xn||ee!==Mn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",W)),b}function Ve(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=Ie,this.resetTextureUnits=q,this.getTextureUnits=j,this.setTextureUnits=Ee,this.setTexture2D=_e,this.setTexture2DArray=Re,this.setTexture3D=Be,this.setTextureCube=Me,this.rebindTextures=it,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ge,this.dispose=L}function WS(s,e){function t(n,i=Mi){let a;const r=rt.getTransfer(i);if(n===Mn)return s.UNSIGNED_BYTE;if(n===ah)return s.UNSIGNED_SHORT_4_4_4_4;if(n===rh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===jd)return s.BYTE;if(n===eu)return s.SHORT;if(n===ra)return s.UNSIGNED_SHORT;if(n===sh)return s.INT;if(n===Yn)return s.UNSIGNED_INT;if(n===Nn)return s.FLOAT;if(n===un)return s.HALF_FLOAT;if(n===iu)return s.ALPHA;if(n===su)return s.RGB;if(n===Xn)return s.RGBA;if(n===Ti)return s.DEPTH_COMPONENT;if(n===bi)return s.DEPTH_STENCIL;if(n===oh)return s.RED;if(n===lh)return s.RED_INTEGER;if(n===Vi)return s.RG;if(n===hh)return s.RG_INTEGER;if(n===ch)return s.RGBA_INTEGER;if(n===vr||n===yr||n===Sr||n===_r)if(r===ut)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===vr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===vr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===rl||n===ol||n===ll)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===al)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===cl||n===dl||n===ul||n===fl||n===Ar||n===pl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===hl||n===cl)return r===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===dl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===ul)return a.COMPRESSED_R11_EAC;if(n===fl)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return a.COMPRESSED_RG11_EAC;if(n===pl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===vl||n===yl||n===Sl||n===_l||n===Ml||n===xl||n===bl||n===wl||n===Tl||n===El||n===Al||n===Cl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===ml)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return r===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Pl||n===Ll)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Rl)return r===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Il||n===Cr||n===kl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Dl)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const VS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XS=`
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

}`;class YS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new xu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new dn({vertexShader:VS,fragmentShader:XS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oe(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qS extends $i{constructor(e,t){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",g=new YS,m={},y=t.getContextAttributes();let M=null,_=null;const A=[],T=[],S=new se;let w=null,D=null;const C=new Tn;C.viewport=new Rt;const P=new Tn;P.viewport=new Rt;const I=[C,P],G=new ng;let x=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let _e=A[$];return _e===void 0&&(_e=new go,A[$]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function($){let _e=A[$];return _e===void 0&&(_e=new go,A[$]=_e),_e.getGripSpace()},this.getHand=function($){let _e=A[$];return _e===void 0&&(_e=new go,A[$]=_e),_e.getHandSpace()};function B($){const _e=T.indexOf($.inputSource);if(_e===-1)return;const Re=A[_e];Re!==void 0&&(Re.update($.inputSource,$.frame,h||r),Re.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",ne);for(let $=0;$<A.length;$++){const _e=T[$];_e!==null&&(T[$]=null,A[$].disconnect(_e))}x=null,L=null,g.reset();for(const $ in m)delete m[$];if(e.setRenderTarget(M),f=null,u=null,d=null,i=null,_=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(S.width,S.height,!1),D!==null){const $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",z),i.addEventListener("inputsourceschange",ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Be=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=y.stencil?bi:Ti,Be=y.stencil?ws:Yn);const Oe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Oe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new fn(u.textureWidth,u.textureHeight,{format:Xn,type:Mn,depthTexture:new Ts(u.textureWidth,u.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(i,t,Re),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new fn(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await i.requestReferenceSpace(o),Ie.setContext(i),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne($){for(let _e=0;_e<$.removed.length;_e++){const Re=$.removed[_e],Be=T.indexOf(Re);Be>=0&&(T[Be]=null,A[Be].disconnect(Re))}for(let _e=0;_e<$.added.length;_e++){const Re=$.added[_e];let Be=T.indexOf(Re);if(Be===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=T.length){T.push(Re),Be=Oe;break}else if(T[Oe]===null){T[Oe]=Re,Be=Oe;break}if(Be===-1)break}const Me=A[Be];Me&&Me.connect(Re)}}function O($,_e){_e===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(_e.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let _e=$.near,Re=$.far;g.texture!==null&&(g.depthNear>0&&(_e=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),G.near=P.near=C.near=_e,G.far=P.far=C.far=Re,(x!==G.near||L!==G.far)&&(i.updateRenderState({depthNear:G.near,depthFar:G.far}),x=G.near,L=G.far),G.layers.mask=$.layers.mask|6,C.layers.mask=G.layers.mask&-5,P.layers.mask=G.layers.mask&-3;const Be=$.parent,Me=G.cameras;O(G,Be);for(let Oe=0;Oe<Me.length;Oe++)O(Me[Oe],Be);G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),q($,G,Be)};function q($,_e,Re){Re===null?$.matrix.copy(_e.matrixWorld):($.matrix.copy(Re.matrixWorld),$.matrix.invert(),$.matrix.multiply(_e.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(_e.projectionMatrix),$.projectionMatrixInverse.copy(_e.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=la*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function($){return m[$]};let j=null;function Ee($,_e){if(c=_e.getViewerPose(h||r),p=_e,c!==null){const Re=c.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Be=!1;Re.length!==G.cameras.length&&(G.cameras.length=0,Be=!0);for(let ze=0;ze<Re.length;ze++){const Ze=Re[ze];let tt=null;if(f!==null)tt=f.getViewport(Ze);else{const ue=d.getViewSubImage(u,Ze);tt=ue.viewport,ze===0&&(e.setRenderTargetTextures(_,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(_))}let te=I[ze];te===void 0&&(te=new Tn,te.layers.enable(ze),te.viewport=new Rt,I[ze]=te),te.matrix.fromArray(Ze.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ze.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(tt.x,tt.y,tt.width,tt.height),ze===0&&(G.matrix.copy(te.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Be===!0&&G.cameras.push(te)}const Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const ze=d.getDepthInformation(Re[0]);ze&&ze.isValid&&ze.texture&&g.init(ze,i.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let ze=0;ze<Re.length;ze++){const Ze=Re[ze].camera;if(Ze){let tt=m[Ze];tt||(tt=new xu,m[Ze]=tt);const te=d.getCameraImage(Ze);tt.sourceTexture=te}}}}for(let Re=0;Re<A.length;Re++){const Be=T[Re],Me=A[Re];Be!==null&&Me!==void 0&&Me.update(Be,_e,h||r)}j&&j($,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),p=null}const Ie=new Fu;Ie.setAnimationLoop(Ee),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}}const $S=new pt,qu=new qe;qu.set(-1,0,0,0,1,0,0,0,1);function KS(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Du(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),d(g,m)):m.isMeshPhongMaterial?(a(g,m),c(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),v(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,M):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=e.get(m),M=y.envMap,_=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4($S.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function JS(s,e,t,n){let i={},a={};function r(y,M){const _=M.program;n.uniformBlockBinding(y,_,i[y.id])}function o(y,M){let _=i[y.id];_===void 0&&(p(y),_=l(y),i[y.id]=_,y.addEventListener("dispose",g));const A=M.program;n.updateUBOMapping(y,A);const T=e.render.frame;a[y.id]!==T&&(h(y),a[y.id]=T)}function l(y){const M=s.createBuffer(),_=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,A),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function h(y){const M=i[y.id],_=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,S=_.length;T<S;T++){const w=_[T];if(Array.isArray(w))for(let D=0,C=w.length;D<C;D++)c(w[D],T,D,A);else c(w,T,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(y,M,_,A){if(u(y,M,_,A)===!0){const T=y.__offset,S=y.value;if(Array.isArray(S)){let w=0;for(let D=0;D<S.length;D++){const C=S[D],P=v(C,!0);d(C,y.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(S,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,y.__data)}}function d(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function u(y,M,_,A){const T=y.value,S=M+"_"+_;if(Array.isArray(T)){A[S]===void 0&&(A[S]=[]);const w=A[S];let D=!1;for(let C=0;C<T.length;C++)f(T[C],w,C)===!0&&(D=!0);return D}return f(T,A,S)}function f(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{const A=M[_];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){const M=y.uniforms;let _=0;const A=16;for(let S=0,w=M.length;S<w;S++){const D=Array.isArray(M[S])?M[S]:[M[S]];for(let C=0,P=D.length;C<P;C++){const I=D[C],G=Array.isArray(I.value)?I.value:[I.value],x=Array.isArray(M[S])||Array.isArray(I.value);let L=_;for(let z=0,ne=G.length;z<ne;z++){const O=G[z],q=v(O,x),j=_%A,Ee=j%q.boundary,Ie=j+Ee;_+=Ee,Ie!==0&&A-Ie<q.storage&&(_+=A-Ie),z===0&&(L=_),_+=q.storage}const B=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new B((_-L)/Float32Array.BYTES_PER_ELEMENT),I.__offset=L}}const T=_%A;return T>0&&(_+=A-T),y.__size=_,y.__cache={},this}function v(y,M){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):We("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(y){const M=y.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete a[M.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);i={},a={}}return{bind:r,update:o,dispose:m}}const ZS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let On=null;function QS(){return On===null&&(On=new Su(ZS,16,16,Vi,un),On.name="DFG_LUT",On.minFilter=cn,On.magFilter=cn,On.wrapS=ai,On.wrapT=ai,On.generateMipmaps=!1,On.needsUpdate=!0),On}class jS{constructor(e={}){const{canvas:t=A0(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Mn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const v=f,g=new Set([ch,hh,lh]),m=new Set([Mn,Yn,ra,ws,ah,rh]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let A=null,T=null;const S=[],w=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let P=!1,I=null,G=null,x=null,L=null;this._outputColorSpace=Ht;let B=0,z=0,ne=null,O=-1,q=null;const j=new Rt,Ee=new Rt;let Ie=null;const $=new le(0);let _e=0,Re=t.width,Be=t.height,Me=1,Oe=null,bt=null;const ze=new Rt(0,0,Re,Be),Ze=new Rt(0,0,Re,Be);let tt=!1;const te=new ha,ue=new gh;let he=!1,Ae=!1;const Se=new pt,Ye=new F,Ne=new Rt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function ht(){return ne===null?Me:1}let U=n;function Pt(E,N){return t.getContext(E,N)}let je,vt,ge,At,Ge,Ve,R,b,W,ie,ee,ce,ve,J,Z,fe,k,Q,K,pe,re,de,Ue;try{const E={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jl}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){const N="webgl2";if(U=Pt(N,E),U===null)throw Pt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(E){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),lt("WebGLRenderer: "+E.message),E}function Ke(){je=new ny(U),je.init(),re=new WS(U,je),vt=new X1(U,je,e,re),ge=new zS(U,je),vt.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),G=U.createFramebuffer(),x=U.createFramebuffer(),L=U.createFramebuffer(),At=new ay(U),Ge=new AS,Ve=new HS(U,je,ge,Ge,vt,re,At),R=new ty(C),b=new og(U),de=new W1(U,b),W=new iy(U,b,At,de),ie=new oy(U,W,b,de,At),Q=new ry(U,vt,Ve),Z=new Y1(Ge),ee=new ES(C,R,je,vt,de,Z),ce=new KS(C,Ge),ve=new RS,J=new NS(je),k=new H1(C,R,ge,ie,p,l),fe=new GS(C,ie,vt),Ue=new JS(U,At,vt,ge),K=new V1(U,je,At),pe=new sy(U,je,At),At.programs=ee.programs,C.capabilities=vt,C.extensions=je,C.properties=Ge,C.renderLists=ve,C.shadowMap=fe,C.state=ge,C.info=At}v!==Mn&&(D=new hy(v,t.width,t.height,o,i,a));const ae=new qS(C,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=je.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=je.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(E){E!==void 0&&(Me=E,this.setSize(Re,Be,!1))},this.getSize=function(E){return E.set(Re,Be)},this.setSize=function(E,N,Y=!0){if(ae.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=E,Be=N,t.width=Math.floor(E*Me),t.height=Math.floor(N*Me),Y===!0&&(t.style.width=E+"px",t.style.height=N+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(Re*Me,Be*Me).floor()},this.setDrawingBufferSize=function(E,N,Y){Re=E,Be=N,Me=Y,t.width=Math.floor(E*Y),t.height=Math.floor(N*Y),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(v===Mn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(ze)},this.setViewport=function(E,N,Y,H){E.isVector4?ze.set(E.x,E.y,E.z,E.w):ze.set(E,N,Y,H),ge.viewport(j.copy(ze).multiplyScalar(ht()).round())},this.getScissor=function(E){return E.copy(Ze)},this.setScissor=function(E,N,Y,H){E.isVector4?Ze.set(E.x,E.y,E.z,E.w):Ze.set(E,N,Y,H),ge.scissor(Ee.copy(Ze).multiplyScalar(ht()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(E){ge.setScissorTest(tt=E)},this.setOpaqueSort=function(E){Oe=E},this.setTransparentSort=function(E){bt=E},this.getClearColor=function(E){return E.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,Y=!0){let H=0;if(E){let V=!1;if(ne!==null){const ye=ne.texture.format;V=g.has(ye)}if(V){const ye=ne.texture.type,Pe=m.has(ye),me=k.getClearColor(),Te=k.getClearAlpha(),ke=me.r,Xe=me.g,st=me.b;Pe?(y[0]=ke,y[1]=Xe,y[2]=st,y[3]=Te,U.clearBufferuiv(U.COLOR,0,y)):(M[0]=ke,M[1]=Xe,M[2]=st,M[3]=Te,U.clearBufferiv(U.COLOR,0,M))}else H|=U.COLOR_BUFFER_BIT}N&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),k.dispose(),ve.dispose(),J.dispose(),Ve.dispose(),Ge.dispose(),R.dispose(),ie.dispose(),W.dispose(),de.dispose(),Ue.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Lh),ae.removeEventListener("sessionend",Dh),Ci.stop()};function Fe(E){E.preventDefault(),ac("WebGLRenderer: Context Lost."),P=!0}function $e(){ac("WebGLRenderer: Context Restored."),P=!1;const E=At.autoReset,N=fe.enabled,Y=fe.autoUpdate,H=fe.needsUpdate,V=fe.type;Ke(),At.autoReset=E,fe.enabled=N,fe.autoUpdate=Y,fe.needsUpdate=H,fe.type=V}function xe(E){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ft(E){const N=E.target;N.removeEventListener("dispose",ft),Ft(N)}function Ft(E){ci(E),Ge.remove(E)}function ci(E){const N=Ge.get(E).programs;N!==void 0&&(N.forEach(function(Y){ee.releaseProgram(Y)}),E.isShaderMaterial&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,Y,H,V,ye){N===null&&(N=nt);const Pe=V.isMesh&&V.matrixWorld.determinantAffine()<0,me=Tf(E,N,Y,H,V);ge.setMaterial(H,Pe);let Te=Y.index,ke=1;if(H.wireframe===!0){if(Te=W.getWireframeAttribute(Y),Te===void 0)return;ke=2}const Xe=Y.drawRange,st=Y.attributes.position;let Le=Xe.start*ke,at=(Xe.start+Xe.count)*ke;ye!==null&&(Le=Math.max(Le,ye.start*ke),at=Math.min(at,(ye.start+ye.count)*ke)),Te!==null?(Le=Math.max(Le,0),at=Math.min(at,Te.count)):st!=null&&(Le=Math.max(Le,0),at=Math.min(at,st.count));const Lt=at-Le;if(Lt<0||Lt===1/0)return;de.setup(V,H,me,Y,Te);let Mt,yt=K;if(Te!==null&&(Mt=b.get(Te),yt=pe,yt.setIndex(Mt)),V.isMesh)H.wireframe===!0?(ge.setLineWidth(H.wireframeLinewidth*ht()),yt.setMode(U.LINES)):yt.setMode(U.TRIANGLES);else if(V.isLine){let Yt=H.linewidth;Yt===void 0&&(Yt=1),ge.setLineWidth(Yt*ht()),V.isLineSegments?yt.setMode(U.LINES):V.isLineLoop?yt.setMode(U.LINE_LOOP):yt.setMode(U.LINE_STRIP)}else V.isPoints?yt.setMode(U.POINTS):V.isSprite&&yt.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(je.get("WEBGL_multi_draw"))yt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Yt=V._multiDrawStarts,De=V._multiDrawCounts,tn=V._multiDrawCount,dt=Te?b.get(Te).bytesPerElement:1,Ri=Ge.get(H).currentProgram.getUniforms();for(let qt=0;qt<tn;qt++)Ri.setValue(U,"_gl_DrawID",qt),yt.render(Yt[qt]/dt,De[qt])}else if(V.isInstancedMesh)yt.renderInstances(Le,Lt,V.count);else if(Y.isInstancedBufferGeometry){const Yt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,De=Math.min(Y.instanceCount,Yt);yt.renderInstances(Le,Lt,De)}else yt.render(Le,Lt)};function Ph(E,N,Y,H){I!==null&&E.isNodeMaterial&&I.setObject(H,E),he===!0&&Z.setState(E,Y,!1),E.transparent===!0&&E.side===_n&&E.forceSinglePass===!1?(E.side=ln,E.needsUpdate=!0,Is(E,N,H),E.side=Wi,E.needsUpdate=!0,Is(E,N,H),E.side=_n):Is(E,N,H)}this.compile=function(E,N,Y=null){Y===null&&(Y=E),I!==null&&I.renderStart(E,N,Y),T=J.get(Y),T.init(N),w.push(T),Y.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),E!==Y&&E.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),I!==null&&I.updateLights(T.state.lightsArray),Ae=this.localClippingEnabled,he=Z.init(this.clippingPlanes,Ae),he===!0&&Z.setGlobalState(this.clippingPlanes,N),I!==null&&fe.render(T.state.shadowsArray,Y,N);const H=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ye=V.material;if(ye)if(Array.isArray(ye))for(let Pe=0;Pe<ye.length;Pe++){const me=ye[Pe];Ph(me,Y,N,V),H.add(me)}else Ph(ye,Y,N,V),H.add(ye)}),T=w.pop(),I!==null&&I.renderEnd(),H},this.compileAsync=function(E,N,Y=null){const H=this.compile(E,N,Y);return new Promise(V=>{function ye(){if(H.forEach(function(Pe){const Te=Ge.get(Pe).currentProgram;(Te===void 0||Te.isReady())&&H.delete(Pe)}),H.size===0){V(E);return}setTimeout(ye,10)}je.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Jr=null;function bf(E){Jr&&Jr(E)}function Lh(){Ci.stop()}function Dh(){Ci.start()}const Ci=new Fu;Ci.setAnimationLoop(bf),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(E){Jr=E,ae.setAnimationLoop(E),E===null?Ci.stop():Ci.start()},ae.addEventListener("sessionstart",Lh),ae.addEventListener("sessionend",Dh),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(E,N);const Y=ae.enabled===!0&&ae.isPresenting===!0,H=D!==null&&(ne===null||Y)&&D.begin(C,ne);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(N),N=ae.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,N,ne),T=J.get(E,w.length),T.init(N),T.state.textureUnits=Ve.getTextureUnits(),w.push(T),Se.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ue.setFromArrayCamera(N):te.setFromProjectionMatrix(Se,Un,N.reversedDepth),Ae=this.localClippingEnabled,he=Z.init(this.clippingPlanes,Ae),A=ve.get(E,S.length),A.init(),S.push(A),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Pe=C.xr.getDepthSensingMesh();Pe!==null&&Zr(Pe,N,-1/0,C.sortObjects)}Zr(E,N,0,C.sortObjects),A.finish(),I!==null&&I.updateLights(T.state.lightsArray),C.sortObjects===!0&&A.sort(Oe,bt),it=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,it&&k.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),he===!0&&Z.beginShadows();const V=T.state.shadowsArray;if(fe.render(V,E,N),he===!0&&Z.endShadows(),(H&&D.hasRenderPass())===!1){const Pe=A.opaque,me=A.transmissive;if(T.setupLights(),N.isArrayCamera){const Te=N.cameras;if(me.length>0)for(let ke=0,Xe=Te.length;ke<Xe;ke++){const st=Te[ke];kh(Pe,me,E,st)}it&&k.render(E);for(let ke=0,Xe=Te.length;ke<Xe;ke++){const st=Te[ke];Ih(A,E,st,st.viewport)}}else me.length>0&&kh(Pe,me,E,N),it&&k.render(E),Ih(A,E,N)}ne!==null&&z===0&&(Ve.updateMultisampleRenderTarget(ne),Ve.updateRenderTargetMipmap(ne)),H&&D.end(C),E.isScene===!0&&E.onAfterRender(C,E,N),de.resetDefaultState(),O=-1,q=null,w.pop(),w.length>0?(T=w[w.length-1],Ve.setTextureUnits(T.state.textureUnits),he===!0&&Z.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,S.pop(),S.length>0?A=S[S.length-1]:A=null,I!==null&&I.renderEnd()};function Zr(E,N,Y,H){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){const Pe=N.isArrayCamera?ue:te;if(!E.frustumCulled||E.intersectsFrustum(Pe)){H&&Ne.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Se);const me=ie.update(E),Te=E.material;Te.visible&&A.push(E,me,Te,Y,Ne.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){const Pe=N.isArrayCamera?ue:te;if(!E.frustumCulled||E.intersectsFrustum(Pe)){const me=ie.update(E),Te=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ne.copy(E.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ne.copy(me.boundingSphere.center)),Ne.applyMatrix4(E.matrixWorld).applyMatrix4(Se)),Array.isArray(Te)){const ke=me.groups;for(let Xe=0,st=ke.length;Xe<st;Xe++){const Le=ke[Xe],at=Te[Le.materialIndex];at&&at.visible&&A.push(E,me,at,Y,Ne.z,Le,N)}}else Te.visible&&A.push(E,me,Te,Y,Ne.z,null,N)}}}const ye=E.children;for(let Pe=0,me=ye.length;Pe<me;Pe++)Zr(ye[Pe],N,Y,H)}function Ih(E,N,Y,H){const{opaque:V,transmissive:ye,transparent:Pe}=E;T.setupLightsView(Y),he===!0&&Z.setGlobalState(C.clippingPlanes,Y),H&&ge.viewport(j.copy(H)),V.length>0&&Ca(V,N,Y),ye.length>0&&Ca(ye,N,Y),Pe.length>0&&Ca(Pe,N,Y),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function kh(E,N,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){const Le=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new fn(1,1,{generateMipmaps:!0,type:Le?un:Mn,minFilter:xi,samples:Math.max(4,vt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}const ye=T.state.transmissionRenderTarget[H.id],Pe=H.viewport||j;ye.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);const me=C.getRenderTarget(),Te=C.getActiveCubeFace(),ke=C.getActiveMipmapLevel();C.setRenderTarget(ye),C.getClearColor($),_e=C.getClearAlpha(),_e<1&&C.setClearColor(16777215,.5),C.clear(),it&&k.render(Y);const Xe=C.toneMapping;C.toneMapping=oi;const st=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),he===!0&&Z.setGlobalState(C.clippingPlanes,H),Ca(E,Y,H),Ve.updateMultisampleRenderTarget(ye),Ve.updateRenderTargetMipmap(ye),je.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let at=0,Lt=N.length;at<Lt;at++){const Mt=N[at],{object:yt,geometry:Yt,material:De,group:tn}=Mt;if(De.side===_n&&yt.layers.test(H.layers)){const dt=De.side;De.side=ln,De.needsUpdate=!0,Nh(yt,Y,H,Yt,De,tn),De.side=dt,De.needsUpdate=!0,Le=!0}}Le===!0&&(Ve.updateMultisampleRenderTarget(ye),Ve.updateRenderTargetMipmap(ye))}C.setRenderTarget(me,Te,ke),C.setClearColor($,_e),st!==void 0&&(H.viewport=st),C.toneMapping=Xe}function Ca(E,N,Y){const H=N.isScene===!0?N.overrideMaterial:null;for(let V=0,ye=E.length;V<ye;V++){const Pe=E[V],{object:me,geometry:Te,group:ke}=Pe;let Xe=Pe.material;Xe.allowOverride===!0&&H!==null&&(Xe=H),me.layers.test(Y.layers)&&Nh(me,N,Y,Te,Xe,ke)}}function Nh(E,N,Y,H,V,ye){I!==null&&V.isNodeMaterial&&I.setObject(E,V),E.onBeforeRender(C,N,Y,H,V,ye),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(C,N,Y,H,E,ye),V.transparent===!0&&V.side===_n&&V.forceSinglePass===!1?(V.side=ln,V.needsUpdate=!0,C.renderBufferDirect(Y,N,H,V,E,ye),V.side=Wi,V.needsUpdate=!0,C.renderBufferDirect(Y,N,H,V,E,ye),V.side=_n):C.renderBufferDirect(Y,N,H,V,E,ye),E.onAfterRender(C,N,Y,H,V,ye)}function Uh(E){let N=0;for(const Y of E)Y.texture!==null&&N++;return N}function Is(E,N,Y){N.isScene!==!0&&(N=nt);const H=Ge.get(E),V=T.state.lights,ye=T.state.shadowsArray,Pe=V.state.version,me=ee.getParameters(E,V.state,ye,N,Y,T.state.lightProbeGridArray),Te=ee.getProgramCacheKey(me);let ke=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;const Xe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=R.get(E.envMap||H.environment,Xe),H.envMapRotation=H.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,ke===void 0&&(E.addEventListener("dispose",ft),ke=new Map,H.programs=ke,H.programVariants=new Map);let st=ke.get(Te);if(st!==void 0){if(H.currentProgram===st&&H.lightsStateVersion===Pe)return Bh(E,me),st}else me.uniforms=ee.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,Y,me),E.onBeforeCompile(me,C),st=ee.acquireProgram(me,Te),ke.set(Te,st),H.uniforms=me.uniforms;const Le=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Le.clippingPlanes=Z.uniform),Bh(E,me),H.needsLights=Af(E),H.lightsStateVersion=Pe,H.needsLights&&(Le.ambientLightColor.value=V.state.ambient,Le.lightProbe.value=V.state.probe,Le.sunLights.value=V.state.sun,Le.sunLightShadows.value=V.state.sunShadow,Le.directionalLights.value=V.state.directional,Le.directionalLightShadows.value=V.state.directionalShadow,Le.spotLights.value=V.state.spot,Le.spotLightShadows.value=V.state.spotShadow,Le.rectAreaLights.value=V.state.rectArea,Le.ltc_1.value=V.state.rectAreaLTC1,Le.ltc_2.value=V.state.rectAreaLTC2,Le.pointLights.value=V.state.point,Le.pointLightShadows.value=V.state.pointShadow,Le.hemisphereLights.value=V.state.hemi,Le.sunShadowMatrix.value=V.state.sunShadowMatrix,Le.sunShadowCascade.value=V.state.sunShadowCascade,Le.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Le.spotLightMatrix.value=V.state.spotLightMatrix,Le.spotLightMap.value=V.state.spotLightMap,Le.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Uh(T.state.lightProbeGridArray),H.currentProgram=st,H.uniformsList=null,st}function wf(E,N,Y,H,V){const ye=Ge.get(E),Pe=ye.currentProgram.id+","+H+","+V;let me=ye.programVariants.get(Pe);return me===void 0?(me=Is(E,N,Y),ye.programVariants.set(Pe,me)):(ye.currentProgram=me,ye.uniformsList=null,ye.outputColorSpace=H,ye.toneMapping=V),me}function Fh(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=Mr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Bh(E,N){const Y=Ge.get(E);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function Tf(E,N,Y,H,V){N.isScene!==!0&&(N=nt),Ve.resetTextureUnits();const ye=N.fog,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,me=ne===null?C.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:rt.workingColorSpace,Te=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ke=R.get(H.envMap||Pe,Te),Xe=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,st=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Le=!!Y.morphAttributes.position,at=!!Y.morphAttributes.normal,Lt=!!Y.morphAttributes.color;let Mt=oi;H.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Mt=C.toneMapping);const yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Yt=yt!==void 0?yt.length:0,De=Ge.get(H),tn=T.state.lights;if(he===!0&&(Ae===!0||E!==q)){const wt=E===q&&H.id===O;Z.setState(H,E,wt)}let dt=!1,Ri=!1;H.version===De.__version?De.needsLights&&De.lightsStateVersion!==tn.state.version||V.isBatchedMesh&&De.batching===!1||!V.isBatchedMesh&&De.batching===!0||V.isBatchedMesh&&De.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&De.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&De.instancing===!1||!V.isInstancedMesh&&De.instancing===!0||V.isSkinnedMesh&&De.skinning===!1||!V.isSkinnedMesh&&De.skinning===!0||V.isInstancedMesh&&De.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&De.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&De.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&De.instancingMorph===!1&&V.morphTexture!==null||De.envMap!==ke||H.fog===!0&&De.fog!==ye||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Z.numPlanes||De.numIntersection!==Z.numIntersection)||De.vertexAlphas!==Xe||De.vertexTangents!==st||De.morphTargets!==Le||De.morphNormals!==at||De.morphColors!==Lt||De.morphTargetsCount!==Yt||De.numLightProbeGrids!==Uh(T.state.lightProbeGridArray)?dt=!0:(De.outputColorSpace!==me||De.toneMapping!==Mt)&&(Ri=!0):(dt=!0,De.__version=H.version);let qt=De.currentProgram;(dt===!0||Ri===!0)&&(qt=Ri===!0?wf(H,N,V,me,Mt):Is(H,N,V),I&&H.isNodeMaterial&&I.onUpdateProgram(H,qt,De));let Ra=!1,di=!1,Pi=!1;const ot=qt.getUniforms(),Wt=De.uniforms;if(ge.useProgram(qt.program)&&(Ra=!0,di=!0,Pi=!0),H.id!==O&&(O=H.id,di=!0),Ra||q!==E){ge.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ot.setValue(U,"projectionMatrix",E.projectionMatrix),ot.setValue(U,"viewMatrix",E.matrixWorldInverse);const Bt=ot.map.cameraPosition;Bt!==void 0&&Bt.setValue(U,Ye.setFromMatrixPosition(E.matrixWorld)),vt.logarithmicDepthBuffer&&ot.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ot.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,di=!0,Pi=!0)}if(De.needsLights&&(tn.state.sunShadowMap.length>0&&ot.setValue(U,"sunShadowMap",tn.state.sunShadowMap,Ve),tn.state.directionalShadowMap.length>0&&ot.setValue(U,"directionalShadowMap",tn.state.directionalShadowMap,Ve),tn.state.spotShadowMap.length>0&&ot.setValue(U,"spotShadowMap",tn.state.spotShadowMap,Ve),tn.state.pointShadowMap.length>0&&ot.setValue(U,"pointShadowMap",tn.state.pointShadowMap,Ve)),V.isSkinnedMesh){ot.setOptional(U,V,"bindMatrix"),ot.setOptional(U,V,"bindMatrixInverse");const wt=V.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),ot.setValue(U,"boneTexture",wt.boneTexture,Ve))}V.isBatchedMesh&&(ot.setOptional(U,V,"batchingTexture"),ot.setValue(U,"batchingTexture",V._matricesTexture,Ve),ot.setOptional(U,V,"batchingIdTexture"),ot.setValue(U,"batchingIdTexture",V._indirectTexture,Ve),ot.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&ot.setValue(U,"batchingColorTexture",V._colorsTexture,Ve));const An=Y.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&Q.update(V,Y,qt),(di||De.receiveShadow!==V.receiveShadow)&&(De.receiveShadow=V.receiveShadow,ot.setValue(U,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Wt.envMapIntensity.value=N.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=QS()),di){if(ot.setValue(U,"toneMappingExposure",C.toneMappingExposure),De.needsLights&&Ef(Wt,Pi),ye&&H.fog===!0&&ce.refreshFogUniforms(Wt,ye),ce.refreshMaterialUniforms(Wt,H,Me,Be,T.state.transmissionRenderTarget[E.id]),De.needsLights&&De.numLightProbeGrids>0){const wt=_;let Bt=0;for(const Kn of T.state.lightProbeGridArray)Kn.texture!==null&&(wt.textures[Bt]=Kn.texture,wt.min[Bt]=Kn.boundingBox.min,wt.max[Bt]=Kn.boundingBox.max,wt.resolution[Bt]=Kn.resolution,Bt++);for(const Kn in wt)wt[Kn].length=Bt;Wt.probesSH.value=wt.textures,Wt.probesMin.value=wt.min,Wt.probesMax.value=wt.max,Wt.probesResolution.value=wt.resolution}Mr.upload(U,Fh(De),Wt,Ve)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Mr.upload(U,Fh(De),Wt,Ve),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ot.setValue(U,"center",V.center),ot.setValue(U,"modelViewMatrix",V.modelViewMatrix),ot.setValue(U,"normalMatrix",V.normalMatrix),ot.setValue(U,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const wt=H.uniformsGroups;for(let Bt=0,Kn=wt.length;Bt<Kn;Bt++){const Gh=wt[Bt];Ue.update(Gh,qt),Ue.bind(Gh,qt)}}return qt}function Ef(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Af(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(E,N,Y){const H=Ge.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ge.get(E.texture).__webglTexture=N,Ge.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){const Y=Ge.get(E);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,Y=0){ne=E,B=N,z=Y;let H=null,V=!1,ye=!1;if(E){const me=Ge.get(E);if(me.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(U.FRAMEBUFFER,me.__webglFramebuffer),j.copy(E.viewport),Ee.copy(E.scissor),Ie=E.scissorTest,ge.viewport(j),ge.scissor(Ee),ge.setScissorTest(Ie),O=-1;return}else if(me.__webglFramebuffer===void 0)Ve.setupRenderTarget(E);else if(me.__hasExternalTextures)Ve.rebindTextures(E,Ge.get(E.texture).__webglTexture,Ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Xe=E.depthTexture;if(me.__boundDepthTexture!==Xe){if(Xe!==null&&Ge.has(Xe)&&(E.width!==Xe.image.width||E.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(E)}}const Te=E.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ye=!0);const ke=Ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?H=ke[N][Y]:H=ke[N],V=!0):E.samples>0&&Ve.useMultisampledRTT(E)===!1?H=Ge.get(E).__webglMultisampledFramebuffer:Array.isArray(ke)?H=ke[Y]:H=ke,j.copy(E.viewport),Ee.copy(E.scissor),Ie=E.scissorTest}else j.copy(ze).multiplyScalar(Me).floor(),Ee.copy(Ze).multiplyScalar(Me).floor(),Ie=tt;if(Y!==0&&(H=G),ge.bindFramebuffer(U.FRAMEBUFFER,H)&&ge.drawBuffers(E,H),ge.viewport(j),ge.scissor(Ee),ge.setScissorTest(Ie),V){const me=Ge.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,me.__webglTexture,Y)}else if(ye){const me=N;for(let Te=0;Te<E.textures.length;Te++){const ke=Ge.get(E.textures[Te]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Te,ke.__webglTexture,Y,me)}}else if(E!==null&&Y!==0){const me=Ge.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,Y)}O=-1};function Oh(E){const N=Ge.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=vt.textureFormatReadable(E.format),N.__typeReadable=vt.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,Y,H,V,ye,Pe,me=0){if(!(E&&E.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe],Array.isArray(Te)&&(Te=Te[0])),Te){ge.bindFramebuffer(U.FRAMEBUFFER,Te);try{const ke=E.textures[me],Xe=ke.format,st=ke.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me);const Le=Oh(ke);if(Le.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-H&&Y>=0&&Y<=E.height-V&&U.readPixels(N,Y,H,V,re.convert(Xe),re.convert(st),ye)}finally{const ke=ne!==null?Ge.get(ne).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(E,N,Y,H,V,ye,Pe,me=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pe!==void 0&&(Te=Te[Pe],Array.isArray(Te)&&(Te=Te[0])),Te)if(N>=0&&N<=E.width-H&&Y>=0&&Y<=E.height-V){ge.bindFramebuffer(U.FRAMEBUFFER,Te);const ke=E.textures[me],Xe=ke.format,st=ke.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me);const Le=Oh(ke);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,at),U.bufferData(U.PIXEL_PACK_BUFFER,ye.byteLength,U.STREAM_READ),U.readPixels(N,Y,H,V,re.convert(Xe),re.convert(st),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const Lt=ne!==null?Ge.get(ne).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,Lt);const Mt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await C0(U,Mt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,at),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ye),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(at),U.deleteSync(Mt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,Y=0){const H=Math.pow(2,-Y),V=Math.floor(E.image.width*H),ye=Math.floor(E.image.height*H),Pe=N!==null?N.x:0,me=N!==null?N.y:0;Ve.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Pe,me,V,ye),ge.unbindTexture()},this.copyTextureToTexture=function(E,N,Y=null,H=null,V=0,ye=0){let Pe,me,Te,ke,Xe,st,Le,at,Lt;const Mt=E.isCompressedTexture?E.mipmaps[ye]:E.image;if(Y!==null)Pe=Y.max.x-Y.min.x,me=Y.max.y-Y.min.y,Te=Y.isBox3?Y.max.z-Y.min.z:1,ke=Y.min.x,Xe=Y.min.y,st=Y.isBox3?Y.min.z:0;else{const ot=Math.pow(2,-V);Pe=Math.floor(Mt.width*ot),me=Math.floor(Mt.height*ot),E.isDataArrayTexture?Te=Mt.depth:E.isData3DTexture?Te=Math.floor(Mt.depth*ot):Te=1,ke=0,Xe=0,st=0}H!==null?(Le=H.x,at=H.y,Lt=H.z):(Le=0,at=0,Lt=0);const yt=re.convert(N.format),Yt=re.convert(N.type);let De;N.isData3DTexture?(Ve.setTexture3D(N,0),De=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ve.setTexture2DArray(N,0),De=U.TEXTURE_2D_ARRAY):(Ve.setTexture2D(N,0),De=U.TEXTURE_2D),ge.activeTexture(U.TEXTURE0),ge.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ge.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ge.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);const tn=ge.getParameter(U.UNPACK_ROW_LENGTH),dt=ge.getParameter(U.UNPACK_IMAGE_HEIGHT),Ri=ge.getParameter(U.UNPACK_SKIP_PIXELS),qt=ge.getParameter(U.UNPACK_SKIP_ROWS),Ra=ge.getParameter(U.UNPACK_SKIP_IMAGES);ge.pixelStorei(U.UNPACK_ROW_LENGTH,Mt.width),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Mt.height),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,ke),ge.pixelStorei(U.UNPACK_SKIP_ROWS,Xe),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,st);const di=E.isDataArrayTexture||E.isData3DTexture,Pi=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const ot=Ge.get(E),Wt=Ge.get(N),An=Ge.get(ot.__renderTarget),wt=Ge.get(Wt.__renderTarget);ge.bindFramebuffer(U.READ_FRAMEBUFFER,An.__webglFramebuffer),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Bt=0;Bt<Te;Bt++)di&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.get(E).__webglTexture,V,st+Bt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.get(N).__webglTexture,ye,Lt+Bt)),U.blitFramebuffer(ke,Xe,ke+Pe,Xe+me,Le,at,Le+Pe,at+me,U.DEPTH_BUFFER_BIT,U.NEAREST);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Ge.has(E)){const ot=Ge.get(E),Wt=Ge.get(N);ge.bindFramebuffer(U.READ_FRAMEBUFFER,x),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,L);for(let An=0;An<Te;An++)di?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ot.__webglTexture,V,st+An):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ot.__webglTexture,V),Pi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wt.__webglTexture,ye,Lt+An):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wt.__webglTexture,ye),V!==0?U.blitFramebuffer(ke,Xe,ke+Pe,Xe+me,Le,at,Le+Pe,at+me,U.COLOR_BUFFER_BIT,U.NEAREST):Pi?U.copyTexSubImage3D(De,ye,Le,at,Lt+An,ke,Xe,Pe,me):U.copyTexSubImage2D(De,ye,Le,at,ke,Xe,Pe,me);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Pi?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(De,ye,Le,at,Lt,Pe,me,Te,yt,Yt,Mt.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(De,ye,Le,at,Lt,Pe,me,Te,yt,Mt.data):U.texSubImage3D(De,ye,Le,at,Lt,Pe,me,Te,yt,Yt,Mt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ye,Le,at,Pe,me,yt,Yt,Mt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ye,Le,at,Mt.width,Mt.height,yt,Mt.data):U.texSubImage2D(U.TEXTURE_2D,ye,Le,at,Pe,me,yt,Yt,Mt);ge.pixelStorei(U.UNPACK_ROW_LENGTH,tn),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,dt),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,Ri),ge.pixelStorei(U.UNPACK_SKIP_ROWS,qt),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,Ra),ye===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(De),ge.unbindTexture()},this.initRenderTarget=function(E){Ge.get(E).__webglFramebuffer===void 0&&Ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ve.setTextureCube(E,0):E.isData3DTexture?Ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ve.setTexture2DArray(E,0):Ve.setTexture2D(E,0),ge.unbindTexture()},this.resetState=function(){B=0,z=0,ne=null,ge.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}class e_ extends mu{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Ct;e.deleteAttribute("uv");const t=new vn({side:ln}),n=new vn,i=new eg(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const a=new oe(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new vs(e,n,6),o=new kt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);const l=new oe(e,fs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const h=new oe(e,fs(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);const c=new oe(e,fs(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const d=new oe(e,fs(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const u=new oe(e,fs(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const f=new oe(e,fs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function fs(s){return new ku({color:0,emissive:16777215,emissiveIntensity:s})}const xr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ls{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const t_=new Th(-1,1,1,-1,0,1);class n_ extends pn{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}}const i_=new n_;class Ah{constructor(e){this._mesh=new oe(i_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,t_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class $u extends Ls{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof dn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ma.clone(e.uniforms),this.material=new dn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ah(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class hd extends Ls{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class s_ extends Ls{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class a_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new se);this._width=n.width,this._height=n.height,t=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $u(xr),this.copyPass.material.blending=Hi,this.timer=new ig}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}hd!==void 0&&(r instanceof hd?n=!0:r instanceof s_&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const ir={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class r_ extends Ls{constructor(){super(),this.isOutputPass=!0,this.uniforms=ma.clone(ir.uniforms),this.material=new Iu({name:ir.name,uniforms:this.uniforms,vertexShader:ir.vertexShader,fragmentShader:ir.fragmentShader}),this._fsQuad=new Ah(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},rt.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ql?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===jl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===eh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===nh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ih?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===th&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class o_ extends Ls{constructor(e,t,n=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new le}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}}const l_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Cs extends Ls{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(a,r,{type:un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const d=new fn(a,r,{type:un,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new fn(a,r,{type:un,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),r=Math.round(r/2)}const o=l_;this.highPassUniforms=ma.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new dn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new se(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ma.clone(xr.uniforms),this.blendMaterial=new dn({uniforms:this.copyUniforms,vertexShader:xr.vertexShader,fragmentShader:xr.fragmentShader,premultipliedAlpha:!0,blending:Qt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new le,this._oldClearAlpha=1,this._basic=new St,this._fsQuad=new Ah(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,i),this.renderTargetsVertical[a].setSize(n,i),this.separableBlurMaterials[a].uniforms.invSize.value=new se(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Cs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Cs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);const i=[],a=[];for(let r=1;r<e;r+=2){const o=t[r],l=r+1<e?t[r+1]:0,h=o+l;i.push((r*o+(r+1)*l)/h),a.push(h)}return new dn({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new dn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Cs.BlurDirectionX=new se(1,0);Cs.BlurDirectionY=new se(0,1);const h_={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new se(1/1024,1/512)}},vertexShader:`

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

		}`},yn=.04,sr=X*.5*yn,ar=Ce*.5*yn;function rn(s){return(s-X*.5)*yn}function Vt(s){return(s-Ce*.5)*yn}function c_(s){return s/yn+X*.5}function d_(s){return s/yn+Ce*.5}function Jt(s,e,t){return s===void 0||t>=.999?e:s+(e-s)*t}const cd=[new F(-sr,0,-ar),new F(sr,0,-ar),new F(-sr,0,ar),new F(sr,0,ar)],Fo=new F;function u_(s,e=50,t=60){const n=uu.degToRad(t),i=Math.cos(n),a=Math.sin(n),r=1.4;s.fov=e,s.updateProjectionMatrix();let o=26,l=120;for(let c=0;c<18;c++){const d=(o+l)*.5;s.position.set(0,d*a,r+d*i),s.lookAt(0,0,r),s.updateMatrixWorld(!0);let u=!0;for(let f=0;f<cd.length;f++)if(Fo.copy(cd[f]).project(s),Math.abs(Fo.x)>.965||Math.abs(Fo.y)>.965){u=!1;break}u?l=d:o=d}const h=l;return{camY:h*a,camZ:r+h*i,lookZ:r}}const dd=240,Bo=360,ud=96,fd=260,rr=64,pd=64,md=96,gd=32,vd=12;class f_{group=new zt;playerBulletMesh;enemyBulletOuterMesh;enemyBulletCoreMesh;pickupMesh;sparkMesh;ringMesh;smokeMesh;debrisMesh;telegraphMesh;stormDroneMesh;playerLaserMesh;playerLaserCoreMesh;orbitalBeamOuter;orbitalBeamCore;hitboxCoreMesh;dummy=new kt;tmpColor=new le;disposables=[];constructor(e){const t=new Ct(.16,.14,.95),n=new St({color:16777215,blending:Qt,transparent:!0,opacity:.92,depthWrite:!1,toneMapped:!1});this.playerBulletMesh=this.makeInstanced(t,n,dd);const i=new xs(.5,10,8),a=new St({color:16777215,toneMapped:!1,depthTest:!1});this.enemyBulletOuterMesh=this.makeInstanced(i,a,Bo),this.enemyBulletOuterMesh.renderOrder=20;const r=new xs(.28,8,6),o=new St({color:new le(2.2,2.2,2.2),toneMapped:!1,depthTest:!1});this.enemyBulletCoreMesh=this.makeInstanced(r,o,Bo),this.enemyBulletCoreMesh.renderOrder=21;const l=new pa(.55,0),h=new St({color:16777215,toneMapped:!1});this.pickupMesh=this.makeInstanced(l,h,ud);const c=new on(1,1);c.rotateX(-Math.PI*.5);const d=new St({map:e.softGlow,color:16777215,transparent:!0,opacity:.95,blending:Qt,depthWrite:!1,toneMapped:!1});this.sparkMesh=this.makeInstanced(c,d,fd),this.sparkMesh.renderOrder=10;const u=new xh(.76,1,24);u.rotateX(-Math.PI*.5);const f=new St({color:16777215,transparent:!0,opacity:.85,blending:Qt,depthWrite:!1,side:_n,toneMapped:!1});this.ringMesh=this.makeInstanced(u,f,rr),this.ringMesh.renderOrder=11;const p=new on(1,1);p.rotateX(-Math.PI*.5);const v=new St({map:e.cloud,color:new le(2633792),transparent:!0,opacity:.55,depthWrite:!1});this.smokeMesh=this.makeInstanced(p,v,pd),this.smokeMesh.renderOrder=6;const g=new bh(.45,0),m=new vn({color:new le(4872304),metalness:.8,roughness:.35,emissive:new le(6693384),emissiveIntensity:.7});this.debrisMesh=this.makeInstanced(g,m,md);const y=new on(1,1);y.rotateX(-Math.PI*.5);const M=new St({color:new le(2.4,.35,.55),transparent:!0,opacity:.42,blending:Qt,depthWrite:!1,toneMapped:!1});this.telegraphMesh=this.makeInstanced(y,M,gd);const _=new pa(.42,0),A=new St({color:new le(.7,2.2,2.8),toneMapped:!1});this.stormDroneMesh=this.makeInstanced(_,A,vd);const T=new on(1,1);T.rotateX(-Math.PI*.5);const S=new St({map:e.beamStrip,color:new le(1.05,.58,1.85),transparent:!0,opacity:.78,blending:Qt,depthWrite:!1,toneMapped:!1}),w=new St({map:e.beamStrip,color:new le(1.55,1.55,1.75),transparent:!0,opacity:.92,blending:Qt,depthWrite:!1,toneMapped:!1});this.playerLaserMesh=new oe(T,S),this.playerLaserMesh.visible=!1,this.playerLaserCoreMesh=new oe(T,w),this.playerLaserCoreMesh.visible=!1,this.group.add(this.playerLaserMesh,this.playerLaserCoreMesh);const D=new St({map:e.beamStrip,color:new le(.32,1.25,1.85),transparent:!0,opacity:.78,blending:Qt,depthWrite:!1,toneMapped:!1}),C=new St({map:e.beamStrip,color:new le(1.45,1.65,1.85),transparent:!0,opacity:.92,blending:Qt,depthWrite:!1,toneMapped:!1});this.orbitalBeamOuter=new oe(T,D),this.orbitalBeamOuter.visible=!1,this.orbitalBeamCore=new oe(T,C),this.orbitalBeamCore.visible=!1,this.group.add(this.orbitalBeamOuter,this.orbitalBeamCore);const P=new xs(.18,10,8),I=new St({color:new le(.85,1.45,1.65),toneMapped:!1,depthTest:!1});this.hitboxCoreMesh=new oe(P,I),this.hitboxCoreMesh.renderOrder=22,this.group.add(this.hitboxCoreMesh),this.disposables.push(T,S,w,D,C,P,I)}makeInstanced(e,t,n){const i=new vs(e,t,n);return i.count=0,i.frustumCulled=!1,this.group.add(i),this.disposables.push(e,t),i}update(e,t){const n=this.dummy,i=this.tmpColor;let a=0;for(let g=0;g<e.playerBullets.length&&a<dd;g++){const m=e.playerBullets[g],y=Jt(m.prevX,m.x,t),M=Jt(m.prevY,m.y,t),_=rn(y),A=Vt(M),T=-Math.atan2(m.vy,m.vx)-Math.PI*.5;if(n.position.set(_,.35,A),n.rotation.set(0,T,0),m.kind==="missile")n.scale.set(1.25,1.1,1.15),i.setRGB(2.8,1.25,.35);else if(m.kind==="laser_bolt"||m.kind==="storm_laser")n.scale.set(.85,.9,1.65),i.setRGB(1.65,.85,2.9);else if(m.kind==="wingman")n.scale.set(.75,.8,.95),i.setRGB(.65,2.1,2.6);else{const S=m.pierce>0||m.width>=16;n.scale.set(S?1.35:.95,1,S?1.55:1.25),i.setRGB(.55,2.25,3)}n.updateMatrix(),this.playerBulletMesh.setMatrixAt(a,n.matrix),this.playerBulletMesh.setColorAt(a,i),a++}this.playerBulletMesh.count=a,a>0&&(this.playerBulletMesh.instanceMatrix.needsUpdate=!0,this.playerBulletMesh.instanceColor&&(this.playerBulletMesh.instanceColor.needsUpdate=!0));let r=0;for(let g=0;g<e.enemyBullets.length&&r<Bo;g++){const m=e.enemyBullets[g],y=Jt(m.prevX,m.x,t),M=Jt(m.prevY,m.y,t),_=rn(y),A=Vt(M),T=Math.max(.28,m.radius*yn*1.45),S=m.shape==="needle"?2.15:m.shape==="diamond"?1.35:1,w=m.shape==="needle"?-Math.atan2(m.vy,m.vx)-Math.PI*.5:m.shape==="diamond"||m.shape==="homing"?e.time*4+m.id:0;n.position.set(_,1.65,A),n.rotation.set(0,w,0),n.scale.set(T*1.75,T*1.35,T*1.75*S),n.updateMatrix(),this.enemyBulletOuterMesh.setMatrixAt(r,n.matrix),i.set(m.color||"#ff2e63"),i.multiplyScalar(1.45),this.enemyBulletOuterMesh.setColorAt(r,i),n.position.set(_,1.75,A),n.scale.set(T*1.35,T*1.2,T*1.35*S),n.updateMatrix(),this.enemyBulletCoreMesh.setMatrixAt(r,n.matrix),r++}this.enemyBulletOuterMesh.count=r,this.enemyBulletCoreMesh.count=r,r>0&&(this.enemyBulletOuterMesh.instanceMatrix.needsUpdate=!0,this.enemyBulletOuterMesh.instanceColor&&(this.enemyBulletOuterMesh.instanceColor.needsUpdate=!0),this.enemyBulletCoreMesh.instanceMatrix.needsUpdate=!0);let o=0;for(let g=0;g<e.pickups.length&&o<ud;g++){const m=e.pickups[g],y=rn(Jt(m.prevX,m.x,t)),M=Vt(Jt(m.prevY,m.y,t)),_=.85+.14*Math.sin(e.time*7+m.id),A=(m.kind==="score_gem"?.65:.95)*_;n.position.set(y,.65,M),n.rotation.set(e.time*1.5,e.time*2.4+m.id,0),n.scale.setScalar(A),n.updateMatrix(),this.pickupMesh.setMatrixAt(o,n.matrix),m.kind==="score_gem"?i.setRGB(.45,2.2,1.15):m.kind==="energy"?i.setRGB(.45,2,2.6):m.kind==="power_up"?i.setRGB(2.5,1.95,.45):m.kind==="heal"?i.setRGB(.45,2.4,1.2):m.kind==="weapon_laser"?i.setRGB(1.85,.75,2.7):m.kind==="weapon_missile"?i.setRGB(2.6,1.15,.35):i.setRGB(.55,2.1,2.8),this.pickupMesh.setColorAt(o,i),o++}this.pickupMesh.count=o,o>0&&(this.pickupMesh.instanceMatrix.needsUpdate=!0,this.pickupMesh.instanceColor&&(this.pickupMesh.instanceColor.needsUpdate=!0));let l=0,h=0,c=0,d=0;for(let g=0;g<e.particles.length;g++){const m=e.particles[g];if(!m.active)continue;const y=1-Math.max(0,Math.min(1,m.life/Math.max(.001,m.maxLife))),M=(m.size+(m.endSize-m.size)*y)*yn;if(M<=.02)continue;const _=rn(Jt(m.prevX,m.x,t)),A=Vt(Jt(m.prevY,m.y,t)),T=Math.max(0,1-y);if(m.kind==="spark"||m.kind==="glow"||m.kind==="trail"){if(l>=fd)continue;const S=Math.hypot(m.vx,m.vy),w=S>4?-Math.atan2(m.vy,m.vx):m.rotation,D=m.kind==="spark"?Math.max(1.8,Math.min(4.8,S*.015)):1;n.position.set(_,.85,A),n.rotation.set(0,w,0),n.scale.set(M*2.2*D,1,M*2.2),n.updateMatrix(),this.sparkMesh.setMatrixAt(l,n.matrix),i.set(m.color||"#ff9244"),i.multiplyScalar(T*(m.kind==="glow"?2.4:2)),this.sparkMesh.setColorAt(l,i),l++}else if(m.kind==="ring"){if(h>=rr)continue;n.position.set(_,.72,A),n.rotation.set(0,0,0),n.scale.setScalar(Math.max(.12,M)),n.updateMatrix(),this.ringMesh.setMatrixAt(h,n.matrix),i.set(m.color||"#56dcf8"),i.multiplyScalar(T*T*2.2),this.ringMesh.setColorAt(h,i),h++}else if(m.kind==="smoke"){if(c>=pd)continue;n.position.set(_,.32,A),n.rotation.set(0,m.rotation,0),n.scale.setScalar(M*1.55),n.updateMatrix(),this.smokeMesh.setMatrixAt(c,n.matrix),c++}else if(m.kind==="debris"){if(d>=md)continue;n.position.set(_,.52,A),n.rotation.set(m.rotation*1.3,m.rotation,m.rotation*.7),n.scale.setScalar(Math.max(.18,M*1.5)),n.updateMatrix(),this.debrisMesh.setMatrixAt(d,n.matrix),d++}}for(let g=0;g<e.skills.empWaves.length&&h<rr;g++){const m=e.skills.empWaves[g];!m.active||m.alpha<=.02||(n.position.set(rn(m.x),.9,Vt(m.y)),n.rotation.set(0,0,0),n.scale.setScalar(Math.max(.3,m.radius*yn)),n.updateMatrix(),this.ringMesh.setMatrixAt(h,n.matrix),i.setRGB(.6*m.alpha*2.4,2.2*m.alpha*2.4,3*m.alpha*2.4),this.ringMesh.setColorAt(h,i),h++)}this.sparkMesh.count=l,l>0&&(this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0)),this.ringMesh.count=h,h>0&&(this.ringMesh.instanceMatrix.needsUpdate=!0,this.ringMesh.instanceColor&&(this.ringMesh.instanceColor.needsUpdate=!0)),this.smokeMesh.count=c,c>0&&(this.smokeMesh.instanceMatrix.needsUpdate=!0),this.debrisMesh.count=d,d>0&&(this.debrisMesh.instanceMatrix.needsUpdate=!0);let u=0;for(let g=0;g<e.telegraphs.length&&u<gd;g++){const m=e.telegraphs[g];if(!m.active||m.timer<=0)continue;if(m.kind==="target_ring"){h<rr&&(n.position.set(rn(m.x1),.5,Vt(m.y1)),n.rotation.set(0,0,0),n.scale.setScalar(Math.max(.5,m.width*.5*yn)),n.updateMatrix(),this.ringMesh.setMatrixAt(h,n.matrix),i.setRGB(2.6,.4,.65),this.ringMesh.setColorAt(h,i),h++,this.ringMesh.count=h,this.ringMesh.instanceMatrix.needsUpdate=!0,this.ringMesh.instanceColor&&(this.ringMesh.instanceColor.needsUpdate=!0));continue}const y=rn(m.x1),M=Vt(m.y1),_=rn(m.x2),A=Vt(m.y2),T=_-y,S=A-M,w=Math.hypot(T,S);if(w<.1)continue;const D=-Math.atan2(S,T)+Math.PI*.5;n.position.set((y+_)*.5,-.35,(M+A)*.5),n.rotation.set(0,D,0),n.scale.set(Math.max(.25,m.width*yn*.85),1,w),n.updateMatrix(),this.telegraphMesh.setMatrixAt(u,n.matrix),u++}this.telegraphMesh.count=u,u>0&&(this.telegraphMesh.instanceMatrix.needsUpdate=!0);let f=0;if(e.skills.storm.active){const g=e.skills.storm.drones;for(let m=0;m<g.length&&f<vd;m++){const y=g[m];n.position.set(rn(y.x),.75,Vt(y.y)),n.rotation.set(0,e.time*4+m,0),n.scale.setScalar(1),n.updateMatrix(),this.stormDroneMesh.setMatrixAt(f,n.matrix),f++}}this.stormDroneMesh.count=f,f>0&&(this.stormDroneMesh.instanceMatrix.needsUpdate=!0);const p=e.playerLaser;if(p.active&&p.intensity>.02&&p.y-p.endY>4){const g=rn(p.x),m=Vt(p.y),y=Vt(p.endY),M=Math.abs(m-y),_=Math.max(.35,p.width*yn*(p.overloaded?1.4:1.05));this.playerLaserMesh.visible=!0,this.playerLaserMesh.position.set(g,.55,(m+y)*.5),this.playerLaserMesh.scale.set(_,1,M),this.playerLaserCoreMesh.visible=!0,this.playerLaserCoreMesh.position.set(g,.65,(m+y)*.5),this.playerLaserCoreMesh.scale.set(_*.36,1,M)}else this.playerLaserMesh.visible=!1,this.playerLaserCoreMesh.visible=!1;const v=e.skills.beam;if(v.active&&v.phase!=="charge"){const g=rn(v.x),m=Vt(v.y-28),y=Vt(-40),M=Math.abs(m-y),_=1+.06*Math.sin(e.time*54),A=Math.max(.6,v.width*yn*1.45*_);this.orbitalBeamOuter.visible=!0,this.orbitalBeamOuter.position.set(g,.9,(m+y)*.5),this.orbitalBeamOuter.scale.set(A,1,M),this.orbitalBeamCore.visible=!0,this.orbitalBeamCore.position.set(g,1.05,(m+y)*.5),this.orbitalBeamCore.scale.set(A*.38,1,M)}else this.orbitalBeamOuter.visible=!1,this.orbitalBeamCore.visible=!1;if(e.phase!=="title"&&e.player.alive){const g=rn(Jt(e.player.prevX,e.player.x,t)),m=Vt(Jt(e.player.prevY,e.player.y,t)),y=.92+.12*Math.sin(e.time*12);this.hitboxCoreMesh.visible=!0,this.hitboxCoreMesh.position.set(g,1.85,m),this.hitboxCoreMesh.scale.setScalar(y)}else this.hitboxCoreMesh.visible=!1}dispose(){for(let e=0;e<this.disposables.length;e++)this.disposables[e].dispose()}}const p_=30,yd=180,Oo=20;class m_{group=new zt;fogColor=new le(397342);skyUniforms;shadowPlane;cloudMesh;cityMesh;speedLineMesh;wispMesh;clouds=[];cityLights=[];speedLines=[];wisps=[];dummy=new kt;disposables=[];activeSpeedLines=14;wispsEnabled=!0;constructor(e){this.skyUniforms={uBossIntensity:{value:0},uTime:{value:0},uScroll:{value:0}};const t=new on(160,200);t.rotateX(-Math.PI*.5);const n=new dn({uniforms:this.skyUniforms,depthWrite:!1,fog:!1,vertexShader:`
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uBossIntensity;
        uniform float uTime;
        uniform float uScroll;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vec3 abyss = vec3(0.018, 0.042, 0.088);
          vec3 midSea = vec3(0.032, 0.082, 0.145);
          vec3 horizon = vec3(0.075, 0.165, 0.255);
          vec3 col = mix(abyss, midSea, smoothstep(0.0, 0.62, vUv.y));
          col = mix(col, horizon, smoothstep(0.58, 1.0, vUv.y));

          // 远景微弱科技航道网格，赋予强烈透视推进速度感
          vec2 gridCoord = vec2(vWorldPos.x * 0.18, (vWorldPos.z - uScroll * 14.0) * 0.14);
          vec2 gFrac = abs(fract(gridCoord - 0.5) - 0.5) / fwidth(gridCoord);
          float line = 1.0 - min(min(gFrac.x, gFrac.y), 1.0);
          float centerFade = smoothstep(0.05, 0.7, abs(vUv.x - 0.5) * 2.0);
          col += vec3(0.05, 0.20, 0.32) * line * (0.14 + 0.18 * centerFade);

          // 海面微弱波光高光带
          float wave = sin(vWorldPos.x * 0.45 + uTime * 0.8) * cos((vWorldPos.z - uScroll * 10.0) * 0.25);
          col += vec3(0.02, 0.06, 0.10) * smoothstep(0.4, 1.0, wave);

          // 左上柔和暖阳大气散射
          float sunDist = length(vUv - vec2(0.16, 0.90));
          col += vec3(0.16, 0.11, 0.05) * exp(-sunDist * 3.8);

          // Boss 战边缘暗红警戒脉冲
          float edge = smoothstep(0.35, 0.88, abs(vUv.x - 0.5) * 2.0);
          float pulse = 0.6 + 0.4 * sin(uTime * 3.8);
          col = mix(col, vec3(0.28, 0.03, 0.08), edge * uBossIntensity * 0.48 * pulse);

          gl_FragColor = vec4(col, 1.0);
        }
      `}),i=new oe(t,n);i.position.set(0,-18,-10),this.group.add(i),this.disposables.push(t,n);const a=new on(54,72);a.rotateX(-Math.PI*.5);const r=new Ym({opacity:.42});this.shadowPlane=new oe(a,r),this.shadowPlane.position.set(0,-3.4,0),this.shadowPlane.receiveShadow=!0,this.group.add(this.shadowPlane),this.disposables.push(a,r);const o=new on(1,1);o.rotateX(-Math.PI*.5);const l=new St({map:e.softGlow,color:16777215,transparent:!0,opacity:.68,blending:Qt,depthWrite:!1,fog:!0});this.cityMesh=new vs(o,l,yd),this.cityMesh.frustumCulled=!1,this.initCityLights(),this.group.add(this.cityMesh),this.disposables.push(o,l);const h=new on(1,1);h.rotateX(-Math.PI*.5);const c=new ku({map:e.cloud,color:new le(4945058),transparent:!0,opacity:.24,depthWrite:!1,fog:!0});this.cloudMesh=new vs(h,c,p_),this.cloudMesh.frustumCulled=!1,this.cloudMesh.receiveShadow=!0,this.initClouds(),this.group.add(this.cloudMesh),this.disposables.push(h,c);const d=new on(.055,1);d.rotateX(-Math.PI*.5);const u=new St({color:new le(.45,1.05,1.45),transparent:!0,opacity:.26,blending:Qt,depthWrite:!1,toneMapped:!1});this.speedLineMesh=new vs(d,u,Oo),this.speedLineMesh.frustumCulled=!1,this.initSpeedLines(),this.group.add(this.speedLineMesh),this.disposables.push(d,u);const f=new on(1,1);f.rotateX(-Math.PI*.5);const p=new St({map:e.cloud,color:new le(8961256),transparent:!0,opacity:.09,depthWrite:!1});this.wispMesh=new vs(f,p,6),this.wispMesh.frustumCulled=!1,this.initWisps(),this.group.add(this.wispMesh),this.disposables.push(f,p)}createSeededRand(e){let t=e;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}initCityLights(){const e=this.createSeededRand(7721),t=[new le(3848424),new le(16037452),new le(6855912),new le(16748106)];for(let n=0;n<yd;n++){const i=n%5===0?0:n%2===0?-1:1,a=i===0?(e()-.5)*14:i*(7.5+e()*19),r=t[Math.floor(e()*t.length)];this.cityLights.push({x:a,zOffset:e()*120,size:.55+e()*1.35,color:r}),this.cityMesh.setColorAt(n,r)}this.cityMesh.instanceColor&&(this.cityMesh.instanceColor.needsUpdate=!0)}initClouds(){const e=this.createSeededRand(9187),t=[{y:-4.2,count:9,speed:1.55,sizeMin:7.5,sizeMax:13},{y:-8.2,count:11,speed:1.05,sizeMin:10,sizeMax:16.5},{y:-12.6,count:10,speed:.65,sizeMin:13,sizeMax:20}];for(const n of t)for(let i=0;i<n.count;i++){const a=(i%3===0?0:i%2===0?-1:1)*(4+e()*14);this.clouds.push({x:a+(e()-.5)*8,y:n.y+(e()-.5)*.7,zOffset:e()*96,scaleX:n.sizeMin+e()*(n.sizeMax-n.sizeMin),scaleZ:(n.sizeMin+e()*(n.sizeMax-n.sizeMin))*(.72+e()*.35),rotY:e()*Math.PI*2,speedMult:n.speed})}}initSpeedLines(){const e=this.createSeededRand(3319);for(let t=0;t<Oo;t++){const i=(t%2===0?-1:1)*(9.2+e()*7.2);this.speedLines.push({x:i,y:-1.2+e()*2.8,zOffset:e()*68,length:2.6+e()*4.8,speedMult:2.6+e()*2})}}initWisps(){const e=this.createSeededRand(5521);for(let t=0;t<6;t++)this.wisps.push({x:(t%2===0?-1:1)*(8+e()*7),y:2.2+e()*.6,zOffset:e()*76,scaleX:6.5+e()*5,scaleZ:11+e()*7,rotY:(e()-.5)*.35,speedMult:3.4+e()*.8})}applyQuality(e){this.shadowPlane.visible=e.shadows,this.activeSpeedLines=Math.min(Oo,e.speedLineCount+2),this.speedLineMesh.count=this.activeSpeedLines,this.wispsEnabled=e.foregroundWisps,this.wispMesh.visible=this.wispsEnabled}update(e,t){const n=e.stage.bgOffset*.04;this.skyUniforms.uTime.value=e.time,this.skyUniforms.uBossIntensity.value=t,this.skyUniforms.uScroll.value=n*.055;const i=e.stage.cloudSpeedMult,a=this.dummy,r=120;for(let h=0;h<this.cityLights.length;h++){const c=this.cityLights[h],d=(c.zOffset+n*.55)%r-72;a.position.set(c.x,-16.8,d),a.rotation.set(0,0,0),a.scale.set(c.size,1,c.size),a.updateMatrix(),this.cityMesh.setMatrixAt(h,a.matrix)}this.cityMesh.instanceMatrix.needsUpdate=!0;const o=96;for(let h=0;h<this.clouds.length;h++){const c=this.clouds[h],d=(c.zOffset+n*c.speedMult*i)%o-56;a.position.set(c.x,c.y,d),a.rotation.set(0,c.rotY,0),a.scale.set(c.scaleX,1,c.scaleZ),a.updateMatrix(),this.cloudMesh.setMatrixAt(h,a.matrix)}this.cloudMesh.instanceMatrix.needsUpdate=!0;const l=68;for(let h=0;h<this.activeSpeedLines;h++){const c=this.speedLines[h],d=(c.zOffset+n*c.speedMult)%l-38;a.position.set(c.x,c.y,d),a.rotation.set(0,0,0),a.scale.set(1,1,c.length),a.updateMatrix(),this.speedLineMesh.setMatrixAt(h,a.matrix)}if(this.speedLineMesh.instanceMatrix.needsUpdate=!0,this.wispsEnabled){for(let c=0;c<this.wisps.length;c++){const d=this.wisps[c],u=(d.zOffset+n*d.speedMult*i)%76-42;a.position.set(d.x,d.y,u),a.rotation.set(0,d.rotY,0),a.scale.set(d.scaleX,1,d.scaleZ),a.updateMatrix(),this.wispMesh.setMatrixAt(c,a.matrix)}this.wispMesh.instanceMatrix.needsUpdate=!0}}dispose(){for(let e=0;e<this.disposables.length;e++)this.disposables[e].dispose()}}function sn(s,e,t=.06){const n=new Au;n.moveTo(s[0][0],s[0][1]);for(let a=1;a<s.length;a++)n.lineTo(s[a][0],s[a][1]);n.closePath();const i=new _h(n,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:2});return i.rotateX(-Math.PI*.5),i.translate(0,-e*.5,0),i.computeVertexNormals(),i}class g_{disposableGeos=[];disposableMats=[];matPlayerHull;matPlayerTrim;matEnemyHull;matEnemyDark;matEnemyRedTrim;matGunshipHull;matTransportGold;matBossHull;matBossArmor;matCanopyCyan;matCanopyRed;matGlowCyan;matGlowMagenta;matGlowOrange;matGlowGold;matFlamePlayer;matFlameEnemy;matShield;matHitFlash;geoFlameCone;geoCanopy;geoReactor;geoTurretBase;geoTurretBarrel;geoShieldPlane;constructor(e){this.matPlayerHull=this.trackMat(new vn({color:new le(10467540),metalness:.85,roughness:.26})),this.matPlayerTrim=this.trackMat(new vn({color:new le(2046297),metalness:.84,roughness:.32})),this.matEnemyHull=this.trackMat(new vn({color:new le(7240850),metalness:.82,roughness:.3})),this.matEnemyDark=this.trackMat(new vn({color:new le(2568258),metalness:.78,roughness:.38})),this.matEnemyRedTrim=this.trackMat(new vn({color:new le(10102332),metalness:.72,roughness:.34})),this.matGunshipHull=this.trackMat(new vn({color:new le(5596284),metalness:.84,roughness:.28})),this.matTransportGold=this.trackMat(new vn({color:new le(12095288),metalness:.86,roughness:.24})),this.matBossHull=this.trackMat(new vn({color:new le(8161438),metalness:.85,roughness:.28})),this.matBossArmor=this.trackMat(new vn({color:new le(3818584),metalness:.82,roughness:.34})),this.matCanopyCyan=this.trackMat(new Ic({color:new le(1460846),emissive:new le(669784),emissiveIntensity:.65,metalness:.12,roughness:.1,clearcoat:1,clearcoatRoughness:.06})),this.matCanopyRed=this.trackMat(new Ic({color:new le(5902374),emissive:new le(4852509),emissiveIntensity:.6,metalness:.14,roughness:.12,clearcoat:1,clearcoatRoughness:.08})),this.matGlowCyan=this.trackMat(new St({color:new le(.35,1.45,1.95),toneMapped:!1})),this.matGlowMagenta=this.trackMat(new St({color:new le(1.85,.32,1.45),toneMapped:!1})),this.matGlowOrange=this.trackMat(new St({color:new le(2,.85,.25),toneMapped:!1})),this.matGlowGold=this.trackMat(new St({color:new le(1.85,1.4,.32),toneMapped:!1})),this.matFlamePlayer=this.trackMat(new St({map:e.flameNoise,color:new le(.45,1.55,2.15),transparent:!0,opacity:.9,blending:Qt,depthWrite:!1,side:_n,toneMapped:!1})),this.matFlameEnemy=this.trackMat(new St({map:e.flameNoise,color:new le(2.1,.78,.28),transparent:!0,opacity:.86,blending:Qt,depthWrite:!1,side:_n,toneMapped:!1})),this.matShield=this.trackMat(new St({map:e.hexShield,color:new le(.28,.85,1.02),transparent:!0,opacity:.44,blending:Qt,depthWrite:!1,side:_n,toneMapped:!1})),this.matHitFlash=this.trackMat(new St({color:new le(1.55,1.65,1.85),toneMapped:!1})),this.geoFlameCone=this.trackGeo(new vh(.18,1.2,8,1,!0)),this.geoFlameCone.rotateX(Math.PI*.5),this.geoFlameCone.translate(0,0,.6),this.geoCanopy=this.trackGeo(new xs(.28,10,8)),this.geoReactor=this.trackGeo(new Mh(.45,1)),this.geoTurretBase=this.trackGeo(new ca(.55,.68,.36,10)),this.geoTurretBarrel=this.trackGeo(new Ct(.18,.16,.95)),this.geoShieldPlane=this.trackGeo(new on(3.4,3.4)),this.geoShieldPlane.rotateX(-Math.PI*.5)}trackGeo(e){return this.disposableGeos.push(e),e}trackMat(e){return this.disposableMats.push(e),e}enableShadow(e,t=!0){return e.castShadow=t,e.receiveShadow=!1,e}createPlayerRig(){const e=new zt,t=[],n=[],i=this.trackGeo(sn([[0,1.48],[.34,.45],[.44,-.82],[.24,-1.24],[-.24,-1.24],[-.44,-.82],[-.34,.45]],.3,.07)),a=this.enableShadow(new oe(i,this.matPlayerHull));e.add(a),t.push(a);const r=this.trackGeo(sn([[0,.35],[1.46,-.52],[1.38,-.94],[.36,-.78],[-.36,-.78],[-1.38,-.94],[-1.46,-.52]],.1,.03)),o=this.enableShadow(new oe(r,this.matPlayerHull));o.position.y=-.04,e.add(o),t.push(o);const l=this.trackGeo(sn([[0,.85],[.72,.42],[.64,.25],[-.64,.25],[-.72,.42]],.06,.02)),h=this.enableShadow(new oe(l,this.matPlayerTrim));h.position.y=.02,e.add(h);const c=this.trackGeo(new Ct(.08,.46,.68));for(const v of[-1,1]){const g=this.enableShadow(new oe(c,this.matPlayerTrim));g.position.set(v*.48,.24,.78),g.rotation.z=-v*.38,e.add(g)}const d=new oe(this.geoCanopy,this.matCanopyCyan);d.scale.set(.85,.75,2.15),d.position.set(0,.22,-.22),e.add(d);const u=this.trackGeo(new Ct(.06,.05,.45));for(const v of[-1,1]){const g=new oe(u,this.matGlowCyan);g.position.set(v*1.38,.02,.68),e.add(g)}const f=this.trackGeo(new ca(.16,.2,.48,8));f.rotateX(Math.PI*.5);for(const v of[-1,1]){const g=new oe(f,this.matEnemyDark);g.position.set(v*.28,-.02,1.12),e.add(g);const m=new oe(this.geoFlameCone,this.matFlamePlayer);m.position.set(v*.28,-.02,1.28),m.scale.set(.95,.95,1.25),e.add(m),n.push(m)}const p=new oe(this.geoShieldPlane,this.matShield);return p.position.y=.05,e.add(p),{root:e,flames:n,shieldMesh:p,hitFlashMeshes:t}}createWingmanRig(){const e=new zt,t=this.trackGeo(sn([[0,.72],[.64,-.45],[.24,-.64],[-.24,-.64],[-.64,-.45]],.16,.04)),n=this.enableShadow(new oe(t,this.matPlayerHull));e.add(n);const i=new oe(this.geoReactor,this.matGlowCyan);i.scale.set(.35,.22,.55),i.position.set(0,.12,-.04),e.add(i);const a=new oe(this.geoFlameCone,this.matFlamePlayer);return a.position.set(0,0,.62),a.scale.set(.58,.58,.72),e.add(a),{root:e,flames:[a],hitFlashMeshes:[n]}}createEnemyRig(e){switch(e){case"scout":case"interceptor":return this.buildScoutRig(e==="interceptor");case"laser_drone":return this.buildLaserDroneRig();case"gunship":return this.buildGunshipRig();case"transport":return this.buildTransportRig();case"shield_vanguard":return this.buildShieldVanguardRig();case"splitter":return this.buildSplitterRig();case"seeker_mine":return this.buildSeekerMineRig();case"midboss_cruiser":return this.buildMidBossRig();case"boss_carrier":return this.buildFinalBossRig()}}buildScoutRig(e){const t=new zt,n=[],i=this.trackGeo(sn([[0,-1.18],[.34,-.25],[1.12,.35],[.98,.68],[.3,.52],[0,.92],[-.3,.52],[-.98,.68],[-1.12,.35],[-.34,-.25]],.22,.05)),a=this.enableShadow(new oe(i,e?this.matEnemyRedTrim:this.matEnemyHull));t.add(a),n.push(a);const r=new oe(this.geoCanopy,this.matCanopyRed);r.scale.set(.68,.55,1.5),r.position.set(0,.16,.14),t.add(r);const o=new oe(this.geoReactor,this.matGlowOrange);o.scale.set(.28,.18,.35),o.position.set(0,.14,.68),t.add(o);const l=new oe(this.geoFlameCone,this.matFlameEnemy);return l.rotation.y=Math.PI,l.position.set(0,0,-.95),l.scale.set(.75,.75,.92),t.add(l),{root:t,flames:[l],hitFlashMeshes:n}}buildLaserDroneRig(){const e=new zt,t=[],n=this.trackGeo(new Ir(.88,.18,8,12));n.rotateX(Math.PI*.5);const i=this.enableShadow(new oe(n,this.matEnemyDark));e.add(i),t.push(i);const a=this.trackGeo(new Ct(.24,.24,1.35));for(const l of[-1,1]){const h=this.enableShadow(new oe(a,this.matEnemyHull));h.position.set(l*.66,0,.42),e.add(h),t.push(h)}const r=new oe(this.geoReactor,this.matGlowMagenta);r.scale.set(.85,.65,.85),r.position.set(0,.12,.15),e.add(r);const o=new oe(this.geoFlameCone,this.matFlameEnemy);return o.rotation.y=Math.PI,o.position.set(0,0,-.96),o.scale.set(.7,.7,.85),e.add(o),{root:e,flames:[o],reactor:r,hitFlashMeshes:t}}buildGunshipRig(){const e=new zt,t=[],n=[],i=this.trackGeo(sn([[0,-1.55],[.65,-.95],[1.68,-.15],[1.56,.62],[.68,.95],[0,1.32],[-.68,.95],[-1.56,.62],[-1.68,-.15],[-.65,-.95]],.42,.08)),a=this.enableShadow(new oe(i,this.matGunshipHull));e.add(a),t.push(a);const r=this.trackGeo(new Ct(1.15,.32,1.55)),o=this.enableShadow(new oe(r,this.matEnemyDark));o.position.set(0,.28,-.1),e.add(o),t.push(o);const l=new oe(this.geoCanopy,this.matCanopyRed);l.scale.set(1.2,.7,1.6),l.position.set(0,.44,.35),e.add(l);for(const c of[-1,1]){const d=new oe(this.geoTurretBarrel,this.matEnemyRedTrim);d.position.set(c*1.15,.08,.65),e.add(d);const u=new oe(this.geoFlameCone,this.matFlameEnemy);u.rotation.y=Math.PI,u.position.set(c*.68,0,-1.45),u.scale.set(.9,.9,1.1),e.add(u),n.push(u)}const h=new oe(this.geoShieldPlane,this.matShield);return h.scale.setScalar(1.35),h.position.y=.06,e.add(h),{root:e,flames:n,shieldMesh:h,hitFlashMeshes:t}}buildTransportRig(){const e=new zt,t=[],n=[],i=this.trackGeo(sn([[0,-1.35],[.95,-.85],[1.05,.85],[0,1.35],[-1.05,.85],[-.95,-.85]],.48,.09)),a=this.enableShadow(new oe(i,this.matTransportGold));e.add(a),t.push(a);const r=new oe(this.geoReactor,this.matGlowGold);r.scale.set(.8,.45,1.1),r.position.set(0,.34,0),e.add(r);for(const o of[-1,1]){const l=new oe(this.geoFlameCone,this.matFlamePlayer);l.rotation.y=Math.PI,l.position.set(o*.55,0,-1.35),l.scale.set(.8,.8,.9),e.add(l),n.push(l)}return{root:e,flames:n,reactor:r,hitFlashMeshes:t}}buildShieldVanguardRig(){const e=new zt,t=[],n=[],i=this.trackGeo(sn([[0,-1.3],[1.2,-.8],[1.55,.55],[.95,1.05],[-.95,1.05],[-1.55,.55],[-1.2,-.8]],.44,.08)),a=this.enableShadow(new oe(i,this.matGunshipHull));e.add(a),t.push(a);const r=this.trackGeo(new Ir(1.45,.12,8,16,Math.PI*.86));r.rotateX(Math.PI*.5),r.rotateY(Math.PI*.07);const o=new oe(r,this.matGlowCyan);o.position.set(0,.14,.65),e.add(o);for(const l of[-1,1]){const h=new oe(this.geoFlameCone,this.matFlameEnemy);h.rotation.y=Math.PI,h.position.set(l*.58,0,-1.25),h.scale.set(.85,.85,1),e.add(h),n.push(h)}return{root:e,flames:n,hitFlashMeshes:t}}buildSplitterRig(){const e=new zt,t=[],n=[],i=this.trackGeo(sn([[0,-.95],[.58,0],[0,.95],[-.58,0]],.3,.05));for(const h of[-1,1]){const c=this.enableShadow(new oe(i,this.matEnemyDark));c.position.set(h*.72,0,0),e.add(c),t.push(c);const d=new oe(this.geoReactor,this.matGlowMagenta);d.scale.set(.55,.45,.55),d.position.set(h*.72,.22,.08),e.add(d)}const a=this.trackGeo(new Ct(1.15,.16,.28)),r=this.enableShadow(new oe(a,this.matEnemyRedTrim));e.add(r),t.push(r);const o=new oe(this.geoReactor,this.matGlowOrange);o.scale.set(.65,.45,.65),o.position.set(0,.24,0),e.add(o);const l=new oe(this.geoFlameCone,this.matFlameEnemy);return l.rotation.y=Math.PI,l.position.set(0,0,-.88),l.scale.set(.72,.72,.85),e.add(l),n.push(l),{root:e,flames:n,reactor:o,hitFlashMeshes:t}}buildSeekerMineRig(){const e=new zt,t=[],n=this.trackGeo(new pa(.75,0)),i=this.enableShadow(new oe(n,this.matEnemyRedTrim));e.add(i),t.push(i);const a=this.trackGeo(new Ct(1.85,.16,.16)),r=this.enableShadow(new oe(a,this.matEnemyDark)),o=this.enableShadow(new oe(a,this.matEnemyDark));o.rotation.y=Math.PI*.5,e.add(r,o),t.push(r,o);const l=new oe(this.geoReactor,this.matGlowOrange);return l.scale.set(.78,.78,.78),l.position.y=.22,e.add(l),{root:e,flames:[],reactor:l,hitFlashMeshes:t}}createTurretAssembly(e){const t=new zt,n=this.enableShadow(new oe(this.geoTurretBase,this.matBossArmor));t.add(n);for(const a of[-.22,.22]){const r=this.enableShadow(new oe(this.geoTurretBarrel,this.matBossHull));r.position.set(a,.1,.55),t.add(r)}const i=new oe(this.geoReactor,e);return i.scale.set(.42,.32,.42),i.position.set(0,.24,0),t.add(i),t}buildMidBossRig(){const e=new zt,t=[],n=[],i=[],a=this.trackGeo(sn([[0,-5.8],[1.45,-4.6],[1.85,-1.2],[1.65,2.4],[.95,4.7],[0,5.8],[-.95,4.7],[-1.65,2.4],[-1.85,-1.2],[-1.45,-4.6]],.95,.16)),r=this.enableShadow(new oe(a,this.matBossHull));e.add(r),t.push(r);const o=this.trackGeo(sn([[1.5,-2.2],[5.1,-.8],[5.4,.9],[4.3,1.6],[1.5,1.5]],.48,.1)),l=this.trackGeo(sn([[-1.5,-2.2],[-1.5,1.5],[-4.3,1.6],[-5.4,.9],[-5.1,-.8]],.48,.1)),h=this.enableShadow(new oe(o,this.matBossArmor)),c=this.enableShadow(new oe(l,this.matBossArmor));h.position.y=-.08,c.position.y=-.08,e.add(h,c),t.push(h,c);const d=this.trackGeo(new Ct(2.1,.65,6.8)),u=this.enableShadow(new oe(d,this.matBossArmor));u.position.set(0,.65,-.5),e.add(u),t.push(u);const f=this.trackGeo(new Ct(1.45,.72,2.3)),p=this.enableShadow(new oe(f,this.matBossHull));p.position.set(0,1.18,-1.7),e.add(p);const v=new oe(this.geoCanopy,this.matCanopyCyan);v.scale.set(2,.72,1.65),v.position.set(0,1.38,-.95),e.add(v);const g=this.trackGeo(new Ct(.14,.08,3.4));for(const y of[-1,1]){const M=new oe(g,this.matGlowCyan);M.position.set(y*.62,.56,3),e.add(M)}const m=new oe(this.geoReactor,this.matGlowCyan);m.scale.set(1.35,.75,1.8),m.position.set(0,.98,.75),e.add(m);for(const y of[-1,1]){const M=this.createTurretAssembly(this.matGlowMagenta);M.position.set(y*3.28,.42,-.32),e.add(M),i.push(M);const _=new oe(this.geoFlameCone,this.matFlameEnemy);_.rotation.y=Math.PI,_.position.set(y*1.25,.08,-5.5),_.scale.set(1.6,1.6,2.1),e.add(_),n.push(_)}return{root:e,flames:n,turretMounts:i,reactor:m,hitFlashMeshes:t}}buildFinalBossRig(){const e=new zt,t=[],n=[],i=[],a=this.trackGeo(sn([[0,-6.5],[2.1,-5.6],[2.6,-2],[2.2,3.6],[1,6.6],[-1,6.6],[-2.2,3.6],[-2.6,-2],[-2.1,-5.6]],1.12,.18)),r=this.enableShadow(new oe(a,this.matBossHull));e.add(r),t.push(r);const o=this.trackGeo(sn([[2.1,-4],[7.4,-1.6],[7.6,1.4],[5.4,2.8],[2.1,2.6]],.64,.12)),l=this.trackGeo(sn([[-2.1,-4],[-2.1,2.6],[-5.4,2.8],[-7.6,1.4],[-7.4,-1.6]],.64,.12)),h=this.enableShadow(new oe(o,this.matBossArmor)),c=this.enableShadow(new oe(l,this.matBossArmor));h.position.y=-.1,c.position.y=-.1,e.add(h,c),t.push(h,c);const d=this.trackGeo(new Ct(1.15,.56,5.2));for(const _ of[-1,1]){const A=this.enableShadow(new oe(d,this.matBossHull));A.position.set(_*2.55,.16,2.2),e.add(A),t.push(A)}const u=this.trackGeo(new Ct(3.4,.72,8.6)),f=this.enableShadow(new oe(u,this.matBossArmor));f.position.set(0,.78,-.6),e.add(f),t.push(f);const p=this.trackGeo(new Ct(2.1,.92,3)),v=this.enableShadow(new oe(p,this.matBossHull));v.position.set(0,1.48,-2.4),e.add(v);const g=new oe(this.geoCanopy,this.matCanopyRed);g.scale.set(2.8,.72,1.7),g.position.set(0,1.65,-1.35),e.add(g);const m=this.trackGeo(new Ct(4.2,.08,.22)),y=this.trackGeo(new Ct(.16,.08,5.8));for(const _ of[-1,1]){const A=new oe(m,this.matGlowMagenta);A.position.set(_*5.2,.36,.4),A.rotation.y=_*.22,e.add(A);const T=new oe(y,this.matGlowCyan);T.position.set(_*1.4,1.16,.4),e.add(T)}const M=new oe(this.geoReactor,this.matGlowMagenta);M.scale.set(1.85,1,2.2),M.position.set(0,1.18,.95),e.add(M);for(const _ of[-1,1]){const A=this.createTurretAssembly(this.matGlowCyan);A.scale.setScalar(1.22),A.position.set(_*4.96,.56,.64),e.add(A),i.push(A);for(const T of[1.5,3]){const S=new oe(this.geoFlameCone,this.matFlameEnemy);S.rotation.y=Math.PI,S.position.set(_*T,.08,-5.8),S.scale.set(1.6,1.6,2.3),e.add(S),n.push(S)}}return{root:e,flames:n,turretMounts:i,reactor:M,hitFlashMeshes:t}}dispose(){for(let e=0;e<this.disposableGeos.length;e++)this.disposableGeos[e].dispose();for(let e=0;e<this.disposableMats.length;e++)this.disposableMats[e].dispose()}}function Ea(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const n=t.getContext("2d");if(!n)throw new Error("Failed to create 2D canvas for procedural 3D texture");return[t,n]}function v_(){const[s,e]=Ea(256,256);e.clearRect(0,0,256,256);const t=[{x:128,y:128,r:92,a:.42},{x:86,y:122,r:66,a:.36},{x:172,y:132,r:68,a:.34},{x:118,y:92,r:58,a:.3},{x:146,y:158,r:62,a:.28},{x:74,y:148,r:46,a:.24},{x:184,y:102,r:46,a:.22}];for(const i of t){const a=e.createRadialGradient(i.x,i.y,i.r*.08,i.x,i.y,i.r);a.addColorStop(0,`rgba(218, 236, 255, ${i.a})`),a.addColorStop(.5,`rgba(176, 206, 238, ${i.a*.55})`),a.addColorStop(1,"rgba(130, 168, 210, 0)"),e.fillStyle=a,e.beginPath(),e.arc(i.x,i.y,i.r,0,Math.PI*2),e.fill()}const n=new ba(s);return n.colorSpace=Ht,n.needsUpdate=!0,n}function y_(){const[s,e]=Ea(128,256),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(255, 255, 255, 1.0)"),t.addColorStop(.35,"rgba(160, 238, 255, 0.85)"),t.addColorStop(.75,"rgba(72, 190, 255, 0.45)"),t.addColorStop(1,"rgba(30, 120, 255, 0.05)"),e.fillStyle=t,e.fillRect(0,0,128,256);let n=1337;const i=()=>(n=n*16807%2147483647,(n-1)/2147483646);for(let r=0;r<48;r++){const o=i()*128,l=i()*256,h=6+i()*18,c=36+i()*88,d=e.createRadialGradient(o,l,1,o,l,c*.5);d.addColorStop(0,"rgba(255, 255, 255, 0.42)"),d.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=d,e.fillRect(o-h*.5,l-c*.5,h,c),e.fillRect(o-h*.5,l-c*.5+256,h,c),e.fillRect(o-h*.5,l-c*.5-256,h,c)}const a=new ba(s);return a.wrapS=aa,a.wrapT=aa,a.colorSpace=Ht,a.needsUpdate=!0,a}function S_(){const[s,e]=Ea(256,256);e.clearRect(0,0,256,256);const t=128,n=128,i=e.createRadialGradient(t,n,70,t,n,122);i.addColorStop(0,"rgba(86, 220, 248, 0.02)"),i.addColorStop(.75,"rgba(86, 220, 248, 0.28)"),i.addColorStop(.92,"rgba(170, 244, 255, 0.78)"),i.addColorStop(1,"rgba(86, 220, 248, 0)"),e.fillStyle=i,e.beginPath(),e.arc(t,n,122,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(140, 242, 255, 0.85)",e.lineWidth=2.5,e.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r-Math.PI/6,l=t+Math.cos(o)*104,h=n+Math.sin(o)*104;r===0?e.moveTo(l,h):e.lineTo(l,h)}e.closePath(),e.stroke();const a=new ba(s);return a.colorSpace=Ht,a.needsUpdate=!0,a}function __(){const[s,e]=Ea(128,128),t=e.createRadialGradient(64,64,2,64,64,62);t.addColorStop(0,"rgba(255, 255, 255, 1)"),t.addColorStop(.28,"rgba(255, 255, 255, 0.72)"),t.addColorStop(.65,"rgba(255, 255, 255, 0.18)"),t.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const n=new ba(s);return n.colorSpace=Ht,n.needsUpdate=!0,n}function M_(){const[s,e]=Ea(128,64),t=e.createLinearGradient(0,0,128,0);t.addColorStop(0,"rgba(56, 220, 255, 0)"),t.addColorStop(.22,"rgba(56, 220, 255, 0.38)"),t.addColorStop(.42,"rgba(180, 245, 255, 0.88)"),t.addColorStop(.5,"rgba(255, 255, 255, 1.0)"),t.addColorStop(.58,"rgba(180, 245, 255, 0.88)"),t.addColorStop(.78,"rgba(56, 220, 255, 0.38)"),t.addColorStop(1,"rgba(56, 220, 255, 0)"),e.fillStyle=t,e.fillRect(0,0,128,64);const n=new ba(s);return n.colorSpace=Ht,n.needsUpdate=!0,n}function x_(){const s=v_(),e=y_(),t=S_(),n=__(),i=M_();return{cloud:s,flameNoise:e,hexShield:t,softGlow:n,beamStrip:i,dispose:()=>{s.dispose(),e.dispose(),t.dispose(),n.dispose(),i.dispose()}}}const b_=uu.degToRad(35),or=50,w_=58,T_=60;function Ln(s,e,t){return s<e?e:s>t?t:s}class E_{hudCanvas;hudCtx;webglCanvas;webglRenderer;scene;camera;dirLight;envRT;composer;bloomPass;fxaaPass;outputPass;textures;models;env3d;effects3d;playerRig;wingmanRigs=[];enemyPool=new Map;activeEnemies=new Map;origMatMap=new WeakMap;hudRenderer;quality;viewport={cssW:X,cssH:Ce,scale:1,offsetX:0,offsetY:0,renderScale:1};cameraFit={camY:36,camZ:22,lookZ:1.4};camFollowX=0;currentFov=or;bossAtmosphere=0;lastDrawCalls=0;raycaster=new ag;ndcVec=new se;playPlane=new ni(new F(0,1,0),0);intersectPoint=new F;constructor(e){this.hudCanvas=e.hudCanvas,this.hudRenderer=e.hudRenderer??null,this.quality=e.quality??Ss.high,this.hudCanvas.style.position="relative",this.hudCanvas.style.zIndex="2",this.hudCanvas.style.background="transparent";const t=this.hudCanvas.getContext("2d",{alpha:!0});if(!t)throw new Error("Failed to create transparent 2D HUD context for Renderer3D");this.hudCtx=t;const n=this.hudCanvas.parentElement??document.body,i=n.querySelector("#game-canvas-3d");i&&i.remove();const a=document.createElement("canvas");a.id="game-canvas-3d",a.style.position="absolute",a.style.inset="0",a.style.width="100%",a.style.height="100%",a.style.display="block",a.style.pointerEvents="none",a.style.zIndex="1",n.insertBefore(a,this.hudCanvas),this.webglCanvas=a;const r=new jS({canvas:a,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});r.outputColorSpace=Ht,r.toneMapping=Wr,r.toneMappingExposure=1.02,r.shadowMap.enabled=!0,r.shadowMap.type=Kd,r.info.autoReset=!1,this.webglRenderer=r;const o=new mu;this.textures=x_(),this.env3d=new m_(this.textures),o.background=this.env3d.fogColor,o.fog=new mh(this.env3d.fogColor.getHex(),.0082);const l=new ga(r),h=new e_;this.envRT=l.fromScene(h,.04),o.environment=this.envRT.texture,h.dispose(),l.dispose();const c=new Bc(16773596,2.55);c.position.set(-14,28,-10),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),c.shadow.camera.near=6,c.shadow.camera.far=65,c.shadow.camera.left=-22,c.shadow.camera.right=22,c.shadow.camera.top=26,c.shadow.camera.bottom=-26,c.shadow.bias=-.001,o.add(c),this.dirLight=c;const d=new Qm(8047615,1452098,1.15);o.add(d);const u=new Bc(5425407,.9);u.position.set(14,10,18),o.add(u);const f=new Tn(or,X/Ce,1,160);this.camera=f,this.scene=o,o.add(this.env3d.group),this.models=new g_(this.textures),this.effects3d=new f_(this.textures),o.add(this.effects3d.group),this.playerRig=this.models.createPlayerRig(),this.cacheOrigMaterials(this.playerRig),o.add(this.playerRig.root);for(let M=0;M<4;M++){const _=this.models.createWingmanRig();_.root.visible=!1,this.cacheOrigMaterials(_),o.add(_.root),this.wingmanRigs.push(_)}this.prewarmEnemyPool("scout",10),this.prewarmEnemyPool("interceptor",4),this.prewarmEnemyPool("gunship",3),this.prewarmEnemyPool("laser_drone",3);const p=new a_(r),v=new o_(o,f),g=new Cs(new se(270,480),.46,.34,1.05),m=new $u(h_),y=new r_;p.addPass(v),p.addPass(g),p.addPass(m),p.addPass(y),this.composer=p,this.bloomPass=g,this.fxaaPass=m,this.outputPass=y,this.setQualityProfile(this.quality)}cacheOrigMaterials(e){for(let t=0;t<e.hitFlashMeshes.length;t++){const n=e.hitFlashMeshes[t];this.origMatMap.set(n,n.material)}}prewarmEnemyPool(e,t){const n=this.enemyPool.get(e)??[];for(let i=0;i<t;i++){const a=this.models.createEnemyRig(e);a.root.visible=!1,this.cacheOrigMaterials(a),this.scene.add(a.root),n.push(a)}this.enemyPool.set(e,n)}acquireEnemyRig(e){const t=this.enemyPool.get(e);if(t&&t.length>0){const i=t.pop();return i.root.visible=!0,i}const n=this.models.createEnemyRig(e);return this.cacheOrigMaterials(n),this.scene.add(n.root),n}releaseEnemyRig(e,t){t.root.visible=!1,this.setRigHitFlash(t,!1);const n=this.enemyPool.get(e)??[];n.push(t),this.enemyPool.set(e,n)}setRigHitFlash(e,t){for(let n=0;n<e.hitFlashMeshes.length;n++){const i=e.hitFlashMeshes[n];if(t)i.material=this.models.matHitFlash;else{const a=this.origMatMap.get(i);a&&(i.material=a)}}}setHudRenderer(e){this.hudRenderer=e}setExposure(e){this.webglRenderer.toneMappingExposure=Ln(e,.4,2.2)}getExposure(){return Number(this.webglRenderer.toneMappingExposure.toFixed(2))}getDrawCalls(){return this.lastDrawCalls}getViewportTransform(){return this.viewport}setQualityProfile(e){this.quality=e;const t=e.tier==="high",n=e.tier==="medium";this.webglRenderer.shadowMap.enabled=e.shadows&&t,this.dirLight.castShadow=e.shadows&&t,this.bloomPass.enabled=t||n,this.fxaaPass.enabled=t,this.env3d.applyQuality(e),this.resize()}resize(){const e=this.hudCanvas.parentElement,t=e?e.getBoundingClientRect():this.hudCanvas.getBoundingClientRect(),n=t.width>1?t.width:X,i=t.height>1?t.height:Ce,a=Math.min(n/X,i/Ce),r=(n-X*a)*.5,o=(i-Ce*a)*.5,l=Ln(window.devicePixelRatio||1,1,this.quality.dprCap);this.viewport={cssW:n,cssH:i,scale:a,offsetX:r,offsetY:o,renderScale:l};const h=Math.max(1,Math.round(n*l)),c=Math.max(1,Math.round(i*l));(this.hudCanvas.width!==h||this.hudCanvas.height!==c)&&(this.hudCanvas.width=h,this.hudCanvas.height=c),this.webglRenderer.setPixelRatio(l),this.webglRenderer.setSize(n,i,!1),this.camera.aspect=n/Math.max(1,i),this.cameraFit=u_(this.camera,or,T_),this.camera.position.set(this.camFollowX,this.cameraFit.camY,this.cameraFit.camZ),this.camera.lookAt(this.camFollowX*.45,0,this.cameraFit.lookZ),this.camera.updateProjectionMatrix(),this.composer.setPixelRatio(l),this.composer.setSize(n,i);const d=this.quality.tier==="high"?2:4,u=Math.max(64,Math.floor(n*l/d)),f=Math.max(64,Math.floor(i*l/d));this.bloomPass.resolution.set(u,f),this.bloomPass.setSize(u,f);const p=this.fxaaPass.material.uniforms.resolution;p&&p.value.set(1/Math.max(1,n*l),1/Math.max(1,i*l))}clientToGame(e,t,n){const i=Math.max(1,n.width),a=Math.max(1,n.height);this.ndcVec.set((e-n.left)/i*2-1,-((t-n.top)/a*2-1)),this.raycaster.setFromCamera(this.ndcVec,this.camera);const r=this.raycaster.ray.intersectPlane(this.playPlane,this.intersectPoint);return r?{x:c_(r.x),y:d_(r.z)}:null}render(e,t,n){const i=Ln(e.unscaledDt||.016666666666666666,.001,.05),a=Ln(e.renderAlpha??1,0,1);this.textures.flameNoise.offset.y=(this.textures.flameNoise.offset.y-i*6.5)%1;const r=e.boss.active||e.boss.warningActive?1:0;this.bossAtmosphere+=(r-this.bossAtmosphere)*Math.min(1,i*2.8);const o=Jt(e.player.prevX,e.player.x,a),l=Jt(e.player.prevY,e.player.y,a),h=rn(o),c=Vt(l),d=1-Math.exp(-i*10),u=Ln(h*.15,-1.65,1.65);this.camFollowX+=(u-this.camFollowX)*d;const p=e.skills.beam.active||e.skills.storm.active||e.skills.bulletTime.active||e.skills.empWaves.length>0?w_:or,v=this.currentFov+(p-this.currentFov)*Math.min(1,i*7.5);Math.abs(v-this.currentFov)>.02&&(this.currentFov=v,this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());let g=0,m=0,y=0;if(e.screen.shakeTime>0&&e.screen.shakeIntensity>0){const M=Math.max(0,e.screen.shakeDuration-e.screen.shakeTime),_=Math.exp(-M*7.5),A=e.screen.shakeIntensity*.045*_,T=e.time;g=(Math.sin(T*43.7)*.65+Math.sin(T*89.3)*.35)*A,m=(Math.cos(T*51.1)*.65+Math.sin(T*73.9)*.35)*A,y=Math.sin(T*37.9)*A*.022}this.camera.position.set(this.camFollowX+g,this.cameraFit.camY+m,this.cameraFit.camZ),this.camera.lookAt(this.camFollowX*.45,0,this.cameraFit.lookZ),y!==0&&this.camera.rotateZ(y),this.syncPlayerAndWingmen(e,h,c,a),this.syncEnemies(e,a),this.env3d.update(e,this.bossAtmosphere),this.effects3d.update(e,a),this.webglRenderer.info.reset(),this.quality.tier==="low"?this.webglRenderer.render(this.scene,this.camera):this.composer.render(),this.lastDrawCalls=this.webglRenderer.info.render.calls,this.render2DOverlay(e,n)}syncPlayerAndWingmen(e,t,n,i){const a=e.player,r=a.alive||e.phase==="title";if(this.playerRig.root.visible=r,r){this.playerRig.root.position.set(t,.15,n);const o=-Ln(a.roll,-1,1)*b_,l=Ln(-a.vy/650,-.14,.16);this.playerRig.root.rotation.set(l,0,o);const h=a.invulnTimer>0&&Math.sin(e.time*28)<-.25;this.setRigHitFlash(this.playerRig,a.hitFlashTimer>0||h);const c=1.1+Ln(-a.vy/500,-.15,.35)+Math.sin(e.time*42)*.14;for(let d=0;d<this.playerRig.flames.length;d++)this.playerRig.flames[d].scale.z=c;if(this.playerRig.shieldMesh&&(this.playerRig.shieldMesh.visible=a.shield>0,a.shield>0)){this.playerRig.shieldMesh.rotation.y=e.time*.65;const d=1+Math.sin(e.time*5)*.04;this.playerRig.shieldMesh.scale.setScalar(d)}}for(let o=0;o<this.wingmanRigs.length;o++){const l=this.wingmanRigs[o];if(r&&o<a.wingmanUnits.length){const h=a.wingmanUnits[o];l.root.visible=!0,l.root.position.set(rn(Jt(h.prevX,h.x,i)),.1,Vt(Jt(h.prevY,h.y,i))),l.root.rotation.set(0,-h.angle*.25,-a.roll*.35)}else l.root.visible=!1}}syncEnemies(e,t){const n=new Set;for(let i=0;i<e.enemies.length;i++){const a=e.enemies[i];n.add(a.id);let r=this.activeEnemies.get(a.id);(!r||r.kind!==a.kind)&&(r&&this.releaseEnemyRig(r.kind,r.rig),r={kind:a.kind,rig:this.acquireEnemyRig(a.kind)},this.activeEnemies.set(a.id,r));const o=r.rig,l=rn(Jt(a.prevX,a.x,t)),h=Vt(Jt(a.prevY,a.y,t)),c=a.isBoss?.35:a.isMidBoss?.28:.1;o.root.position.set(l,c,h);const d=a.kind==="splitter"&&(a.aiData.isChild??0)>0?.62:1;o.root.scale.setScalar(d);const u=Ln(-a.vx/260,-.42,.42);if(o.root.rotation.set(0,-a.angle,u),this.setRigHitFlash(o,a.hitFlash>0),o.shieldMesh&&(o.shieldMesh.visible=a.shielded,a.shielded&&(o.shieldMesh.rotation.y=-e.time*.9)),o.reactor){const p=a.isBoss?5+e.boss.phase*2.5:5.5,v=1+Math.sin(e.time*p+a.id)*.14;o.reactor.rotation.y=e.time*1.4,o.reactor.scale.y=v}if(o.turretMounts&&a.turrets.length>0)for(let p=0;p<o.turretMounts.length&&p<a.turrets.length;p++){const v=o.turretMounts[p],g=a.turrets[p];v.visible=!g.destroyed,g.destroyed||(v.rotation.y=-(g.angle-Math.PI*.5))}const f=.92+Math.sin(e.time*36+a.id*1.7)*.18;for(let p=0;p<o.flames.length;p++)o.flames[p].scale.z=(a.isBoss?2.6:a.isMidBoss?2.1:.95)*f}for(const[i,a]of this.activeEnemies.entries())n.has(i)||(this.releaseEnemyRig(a.kind,a.rig),this.activeEnemies.delete(i))}render2DOverlay(e,t){const n=this.hudCtx,i=this.viewport;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,this.hudCanvas.width,this.hudCanvas.height);const a=i.scale*i.renderScale;n.setTransform(a,0,0,a,i.offsetX*i.renderScale,i.offsetY*i.renderScale);const r=e.screen;if(r.flashAlpha>.01){n.save(),n.fillStyle=r.flashColor||"#ffffff",n.globalAlpha=Ln(r.flashAlpha*.55,0,.55);const o=-i.offsetX/Math.max(.001,i.scale),l=-i.offsetY/Math.max(.001,i.scale);n.fillRect(o,l,i.cssW/Math.max(.001,i.scale),i.cssH/Math.max(.001,i.scale)),n.restore()}r.bannerTimer>0&&r.bannerText&&this.renderBanner(n,e),t.renderFloatingTexts&&e.floatingTexts.length>0&&t.renderFloatingTexts(n,e),this.hudRenderer&&(n.save(),this.hudRenderer(n,e),n.restore())}renderBanner(e,t){const n=t.screen,i=Ln(n.bannerTimer/.35,0,1),a=248,r=n.bannerColor||"#38e8ff";e.save(),e.globalAlpha=i,e.fillStyle="rgba(5, 10, 22, 0.72)",e.fillRect(0,a-38,X,76),e.fillStyle=r,e.fillRect(0,a-38,X,2),e.fillRect(0,a+36,X,2),e.textAlign="center",e.textBaseline="middle",e.font='800 22px "PingFang SC", "Microsoft YaHei", sans-serif',e.fillStyle="#f2f9ff",e.fillText(n.bannerText,X*.5,a-9),n.bannerSubtext&&(e.font='600 12px "PingFang SC", "Microsoft YaHei", sans-serif',e.fillStyle=r,e.fillText(n.bannerSubtext,X*.5,a+17)),e.restore()}dispose(){this.bloomPass.dispose(),this.outputPass.dispose(),this.composer.dispose(),this.envRT.dispose(),this.env3d.dispose(),this.effects3d.dispose(),this.models.dispose(),this.textures.dispose(),this.webglRenderer.dispose(),this.webglCanvas.remove()}}function Yi(s){if(!(typeof navigator>"u")&&typeof navigator.vibrate=="function")try{navigator.vibrate(s)}catch{}}const lr=28,Sd=58,_d=42,hr=470,Md=3400,xd=3e3,Ku=140,bd=44,A_=3.2,wd={1:[{x:-50,y:14}],2:[{x:-52,y:14},{x:52,y:14}],3:[{x:-56,y:18},{x:56,y:18},{x:0,y:-46}],4:[{x:-48,y:12},{x:48,y:12},{x:-86,y:30},{x:86,y:30}]},Bi=[0,0,0,0];let br=0;function C_(){for(let s=0;s<Bi.length;s++)Bi[s]=0;br=0}function _t(s){return Math.max(-1,Math.min(1,s/X*2-1))}function In(s,e,t){return s<e?e:s>t?t:s}function R_(s){let e=s.input.moveX,t=s.input.moveY;if(e===0&&t===0){const i=s.input.keys;(i.KeyA||i.ArrowLeft||i.a||i.A)&&(e-=1),(i.KeyD||i.ArrowRight||i.d||i.D)&&(e+=1),(i.KeyW||i.ArrowUp||i.w||i.W)&&(t-=1),(i.KeyS||i.ArrowDown||i.s||i.S)&&(t+=1)}const n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),{dx:e,dy:t}}function Aa(s){const e=s.player,t=In(Math.floor(e.wingmen),0,Vn);for(e.wingmen=t;e.wingmanUnits.length<t;){const i=e.wingmanUnits.length,a=wd[t]?.[i]??{x:-50,y:14},r={x:e.x+a.x*.5,y:e.y+a.y*.5,targetOffsetX:a.x,targetOffsetY:a.y,fireCooldown:.08*i,angle:0};e.wingmanUnits.push(r),Bi[i]=0}e.wingmanUnits.length>t&&(e.wingmanUnits.length=t);const n=wd[t];if(n)for(let i=0;i<e.wingmanUnits.length;i++)e.wingmanUnits[i].targetOffsetX=n[i].x,e.wingmanUnits[i].targetOffsetY=n[i].y}function P_(s,e,t){const n=s.player;if(!n.alive)return;n.invulnTimer>0&&(n.invulnTimer=Math.max(0,n.invulnTimer-e)),n.hitFlashTimer>0&&(n.hitFlashTimer=Math.max(0,n.hitFlashTimer-e)),n.shieldBreakFlash>0&&(n.shieldBreakFlash=Math.max(0,n.shieldBreakFlash-e)),n.shield<n.maxShield?(n.shieldRechargeTimer+=e,n.shieldRechargeTimer>=n.shieldRechargeDelay&&(n.shield=n.maxShield,n.shieldRechargeTimer=0,s.pushAudio("shield_recharge",.9,_t(n.x)),s.spawnText(n.x,n.y-40,"护盾充满","#38e8ff",15,!0),t.spawn(s,{kind:"ring",x:n.x,y:n.y,size:16,endSize:64,color:"#38e8ff",alpha:.85,life:.36,additive:!0}))):n.shieldRechargeTimer=0;const i=n.x,a=n.y,{dx:r,dy:o}=R_(s),l=r!==0||o!==0||s.input.mode==="keyboard";if(s.input.mode==="pointer"&&s.input.pointerActive&&r===0&&o===0){const u=In(s.input.pointerX,lr,X-lr),f=In(s.input.pointerY,Sd,Ce-_d);n.targetX=u,n.targetY=f;const p=1-Math.exp(-24*e);n.x+=(u-n.x)*p,n.y+=(f-n.y)*p,e>1e-4&&(n.vx=(n.x-i)/e,n.vy=(n.y-a)/e)}else if(l){if(r!==0)n.vx+=r*Md*e,n.vx=In(n.vx,-hr,hr);else{const u=xd*e;Math.abs(n.vx)<=u?n.vx=0:n.vx-=Math.sign(n.vx)*u}if(o!==0)n.vy+=o*Md*e,n.vy=In(n.vy,-hr,hr);else{const u=xd*e;Math.abs(n.vy)<=u?n.vy=0:n.vy-=Math.sign(n.vy)*u}n.x+=n.vx*e,n.y+=n.vy*e,n.targetX=n.x,n.targetY=n.y}else n.vx*=Math.exp(-12*e),n.vy*=Math.exp(-12*e);const h=In(n.x,lr,X-lr),c=In(n.y,Sd,Ce-_d);h!==n.x&&(n.x=h,n.vx=0),c!==n.y&&(n.y=c,n.vy=0);const d=In(n.vx/340,-1,1);if(n.roll+=(d-n.roll)*(1-Math.exp(-15*e)),br+=e,br>=.045){br=0;const u=11-Math.abs(n.roll)*2.5;t.spawn(s,{kind:"trail",x:n.x-u,y:n.y+30,vx:-n.vx*.08+(Math.random()-.5)*18,vy:150+Math.random()*55,size:5,endSize:1,color:"#38e8ff",alpha:.72,life:.16,additive:!0}),t.spawn(s,{kind:"trail",x:n.x+u,y:n.y+30,vx:-n.vx*.08+(Math.random()-.5)*18,vy:150+Math.random()*55,size:5,endSize:1,color:"#38e8ff",alpha:.72,life:.16,additive:!0})}L_(s,e,t)}function L_(s,e,t){const n=s.player;if(Aa(s),n.wingmanUnits.length===0)return;const i=1-Math.exp(-13*e);for(let a=0;a<n.wingmanUnits.length;a++){const r=n.wingmanUnits[a],o=s.time*3.4+a*1.57,l=Math.sin(o)*4.5,h=Math.cos(o*1.3)*5,c=In(n.x+r.targetOffsetX+l,18,X-18),d=In(n.y+r.targetOffsetY+h,36,Ce-24),u=r.x;if(r.x+=(c-r.x)*i,r.y+=(d-r.y)*i,r.angle=In((r.x-u)*.06,-.35,.35),r.fireCooldown>0&&(r.fireCooldown=Math.max(0,r.fireCooldown-e)),Bi[a]=Math.max(0,(Bi[a]??0)-e),Bi[a]<=0&&s.enemyBullets.length>0){let f=-1,p=bd*bd;for(let v=0;v<s.enemyBullets.length;v++){const g=s.enemyBullets[v];if(g.y>n.y+32)continue;const m=g.x-r.x,y=g.y-r.y,M=m*m+y*y;M<=p&&(p=M,f=v)}if(f>=0){const v=s.enemyBullets[f];s.enemyBullets.splice(f,1),Bi[a]=A_,s.stats.bulletsCleared+=1,s.stats.score+=40,s.player.energy=Math.min(s.player.maxEnergy,s.player.energy+3*s.player.perks.energyGainMult),s.lightningArcs.push({x1:r.x,y1:r.y,x2:v.x,y2:v.y,color:"#67f5ff",life:.14,maxLife:.14,width:2.2}),t.spawnBulletClearBurst(s,v.x,v.y,"#67f5ff"),t.spawnHitSpark(s,v.x,v.y,"#ffffff",5),s.pushAudio("graze",.55,_t(r.x))}}}}function D_(s,e,t=Ku){const n=s.player.x,i=s.player.y,a=t*t;let r=0;for(let o=s.enemyBullets.length-1;o>=0;o--){const l=s.enemyBullets[o],h=l.x-n,c=l.y-i;h*h+c*c<=a&&(s.enemyBullets.splice(o,1),r++,s.stats.bulletsCleared+=1,e.spawnBulletClearBurst(s,l.x,l.y,"#38e8ff"))}return e.spawn(s,{kind:"ring",x:n,y:i,size:20,endSize:t,color:"#38e8ff",alpha:.85,life:.3,additive:!0}),r}function Ju(s,e,t=1,n="bullet"){const i=s.player;if(!i.alive||i.invulnTimer>0||s.skills.beam.active)return!1;const a=n==="collision";if(i.shieldRechargeTimer=0,i.invulnTimer=op,i.hitFlashTimer=.28,D_(s,e,Ku),i.shield>0){i.shield=Math.max(0,i.shield-1),i.shieldBreakFlash=.45,s.pushAudio("shield_break",1,_t(i.x)),s.addShake(a?12:8,a?.3:.25),s.addFlash(a?"#ff4d6d":"#38e8ff",a?.34:.26),Yi([30,20,35]),a?(e.spawnHitSpark(s,i.x,i.y-12,"#ff9b3d",8),s.spawnText(i.x,i.y-40,"机身碰撞!","#ff5c8a",18,!0)):s.spawnText(i.x,i.y-38,"护盾吸收!","#67f5ff",17,!0);const r=s.skills.bulletTime;return i.shield===0&&r.cooldown<=0&&(r.active=!0,r.duration=2,r.timer=2,r.timeScale=.3,r.cooldown=8,s.screen.slowMoScale=.3,s.screen.vignetteColor="#38bdf8",s.screen.vignetteAlpha=.42,s.pushAudio("bullet_time",.95),s.spawnText(i.x,i.y-64,"✦ 星辰凝滞","#a78bfa",18,!0)),!0}return i.hp=Math.max(0,i.hp-t),s.stats.damageTaken+=t,s.stats.noDamage=!1,s.stats.combo=Math.floor(s.stats.combo*.5),s.pushAudio("player_hit",1,_t(i.x)),s.addShake(a?15:13,.36),s.triggerHitStop(a?.07:.055),s.addFlash("#ff3b6b",a?.44:.38),Yi([45,25,55]),e.spawnExplosion(s,i.x,i.y,.85,"#ff5c8a"),a?(e.spawnHitSpark(s,i.x,i.y-10,"#ffb74d",10),s.spawnText(i.x,i.y-40,"机身碰撞!","#ff4d6d",19,!0)):s.spawnText(i.x,i.y-38,"护甲受损!","#ff5c8a",18,!0),i.hp<=0&&(i.alive=!1,s.playerLaser.active=!1,e.spawnExplosion(s,i.x,i.y,1.8,"#ff4d7d"),s.addShake(18,.5),s.pushAudio("gameover_jingle",1),s.phase="gameover"),!0}const It="#ff2e63",Fn="#ff4d9e",jt="#ff6b3d";function Zu(s){const e=s/X*2-1;return Math.max(-1,Math.min(1,e))}function et(s,e,t){return s<e?e:s>t?t:s}function Ei(s,e){const t=Math.hypot(e.vx,e.vy),n=Math.atan2(e.vy,e.vx),i=e.maxLife??8.5,a={id:s.allocId(),x:e.x,y:e.y,vx:e.vx,vy:e.vy,radius:e.radius??6.5,color:e.color??It,coreColor:e.coreColor??"#ffffff",shape:e.shape??"orb",angle:n,speed:t,homingTurnRate:e.homingTurnRate??0,grazed:!1,life:i,maxLife:i,damage:e.damage??1};return s.enemyBullets.push(a),a}function Qu(s,e,t,n,i,a,r={}){const o=Math.atan2(i-t,n-e);return Ei(s,{x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,...r})}function xn(s,e,t,n,i,a,r,o={}){if(i<=0)return;if(i===1){Ei(s,{x:e,y:t,vx:Math.cos(n)*r,vy:Math.sin(n)*r,...o});return}const l=n-a*.5,h=a/(i-1);for(let c=0;c<i;c++){const d=l+h*c;Ei(s,{x:e,y:t,vx:Math.cos(d)*r,vy:Math.sin(d)*r,...o})}}function js(s,e,t,n,i,a,r={}){if(n<=0)return;const o=Math.PI*2/n;for(let l=0;l<n;l++){const h=i+o*l;Ei(s,{x:e,y:t,vx:Math.cos(h)*a,vy:Math.sin(h)*a,...r})}}function Ai(s,e){const t={id:s.allocId(),kind:e.kind,x1:e.x1,y1:e.y1,x2:e.x2,y2:e.y2,width:e.width??12,timer:e.duration,duration:e.duration,color:e.color??It,ownerId:e.ownerId??null,active:!0};return s.telegraphs.push(t),t}function ii(s,e,t,n,i={}){const a=e==="score_gem",r={id:s.allocId(),kind:e,x:et(t,24,X-24),y:et(n,24,Ce-24),vx:i.vx??(Math.random()-.5)*80,vy:i.vy??-50-Math.random()*45,radius:a?12:16,value:i.value??(a?260:e==="energy"?35:250),age:0,magnetized:!!i.forceMagnet,forceMagnet:!!i.forceMagnet};return s.pickups.push(r),r}function kr(s,e,t=3){const n=s.enemyBullets.length;if(n===0)return 0;const i=Math.max(1,Math.ceil(n/14));let a=0,r=0;for(let u=0;u<n;u++){const f=s.enemyBullets[u];a+=f.x,r+=f.y,u%i===0&&e.spawnBulletClearBurst(s,f.x,f.y,"#34f59a")}const o=et(a/n,70,X-70),l=et(r/n,110,Ce*.65),h=Math.max(1,Math.min(t,Math.ceil(n/8))),c=n*120,d=Math.round(c/h);for(let u=0;u<h;u++){const f=h===1?0:(u/(h-1)-.5)*90;ii(s,"score_gem",o+f,l+(Math.random()-.5)*28,{vx:f*1.1,vy:-55-Math.random()*30,value:d,forceMagnet:!0})}return s.enemyBullets.length=0,s.stats.bulletsCleared+=n,s.stats.score+=n*60,n>=4&&s.spawnText(o,l-22,`清弹 x${n} +${c}`,"#34f59a",17,!0),n}function ju(s,e){for(let t=s.telegraphs.length-1;t>=0;t--)s.telegraphs[t].ownerId===e&&s.telegraphs.splice(t,1)}function ef(s,e,t,n=1150){return{x2:s+Math.cos(t)*n,y2:e+Math.sin(t)*n}}function tf(s,e,t,n={}){const i=n.hoverY??118+Math.random()*115,a={id:s.allocId(),kind:"scout",spriteKey:"enemy_scout",x:e,y:t,vx:n.vx??0,vy:n.vy??310,width:62,height:59,radius:24,hp:90,maxHp:90,scoreValue:150,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:.55+Math.random()*.25,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:n.guaranteedDrops?[...n.guaranteedDrops]:[],aiData:{step:0,pattern:n.pattern??0,baseX:et(e,56,X-56),hoverY:i,stayDuration:n.stayDuration??3.8+Math.random()*.9,cruiseVx:n.vx??0,waveAmp:n.waveAmp??54,waveFreq:n.waveFreq??2.1,wavePhase:n.wavePhase??Math.random()*Math.PI,canShoot:n.canShoot===!1?0:1,shotsFired:0,maxShots:2}};return s.enemies.push(a),s.stats.enemiesSpawned++,a}function ti(s,e,t,n={}){const i=n.hoverY??125+Math.random()*95,a={id:s.allocId(),kind:"interceptor",spriteKey:"enemy_scout",x:e,y:t,vx:0,vy:315,width:70,height:66,radius:27,hp:205,maxHp:205,scoreValue:280,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:999,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:n.guaranteedDrops?[...n.guaranteedDrops]:[],aiData:{step:0,hoverY:i,diveSpeed:n.diveSpeed??340,diveAngle:Math.PI*.5,telegraphId:0,sparkTimer:0}};return s.enemies.push(a),s.stats.enemiesSpawned++,a}function vi(s,e,t,n={}){const i=!!n.isSquadLeader,a=i?1350:700,r=i?["energy","score_gem","score_gem"]:["score_gem","score_gem"],o={id:s.allocId(),kind:"gunship",spriteKey:"enemy_gunship",x:e,y:t,vx:0,vy:265,width:i?110:94,height:i?97:83,radius:i?42:36,hp:a,maxHp:a,scoreValue:i?1500:520,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:i?.6:.65,firePatternIndex:0,shielded:!0,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:n.guaranteedDrops?[...n.guaranteedDrops]:r,aiData:{step:0,targetY:n.targetY??(i?182:145+Math.random()*85),anchorX:et(e,86,X-86),cruiseAmp:n.cruiseAmp??(i?110:68),cruisePhase:Math.random()*Math.PI*2,stayDuration:i?28:16,isSquadLeader:i?1:0}};return s.enemies.push(o),s.stats.enemiesSpawned++,o}function yi(s,e,t,n={}){const i={id:s.allocId(),kind:"laser_drone",spriteKey:"enemy_laser",x:e,y:t,vx:0,vy:290,width:78,height:70,radius:29,hp:580,maxHp:580,scoreValue:420,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:.55,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:n.guaranteedDrops?[...n.guaranteedDrops]:["energy","score_gem","score_gem"],aiData:{step:0,targetX:et(n.targetX??e,72,X-72),targetY:n.targetY??140+Math.random()*90,aimAngle:Math.PI*.5,telegraphId:0,burstTimer:0,burstTick:0,cyclesDone:0}};return s.enemies.push(i),s.stats.enemiesSpawned++,i}function Si(s,e={}){const t=e.fromRight??Math.random()>.5,n=t?X+54:-54,i=e.cruiseY??155+Math.random()*105,a=s.player.hp<=1,r=s.player.shield<=0,o=e.guaranteedDrops?[...e.guaranteedDrops]:[a?"heal":"energy",r?"shield":"energy","score_gem","score_gem","score_gem"],l={id:s.allocId(),kind:"transport",spriteKey:"enemy_gunship",x:n,y:i,vx:t?-64:64,vy:0,width:98,height:86,radius:37,hp:950,maxHp:950,scoreValue:800,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:999,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:o,aiData:{baseY:i,sparkleTimer:0,halfDropDone:0}};return s.enemies.push(l),s.stats.enemiesSpawned++,l}function Td(s){const e=[{id:"cruiser_turret_left",label:"左翼雷霆重炮",offsetX:-82,offsetY:-8,hp:3200,maxHp:3200,radius:27,destroyed:!1,hitFlash:0,fireTimer:1,angle:Math.PI*.5,scoreValue:1600},{id:"cruiser_turret_right",label:"右翼雷霆重炮",offsetX:82,offsetY:-8,hp:3200,maxHp:3200,radius:27,destroyed:!1,hitFlash:0,fireTimer:2.1,angle:Math.PI*.5,scoreValue:1600}],t={id:s.allocId(),kind:"midboss_cruiser",spriteKey:"midboss_cruiser",x:X*.5,y:-125,vx:0,vy:175,width:276,height:Math.round(276*360/332),radius:78,hp:13500,maxHp:13500,scoreValue:6e3,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:1,firePatternIndex:0,shielded:!0,isMidBoss:!0,isBoss:!1,turrets:e,guaranteedDrops:["power_up","wingman","energy","heal"],aiData:{step:0,invuln:1.5,smokeTimer:0,laserTimer:0,laserTick:0,attackCooldown:.9}};return s.enemies.push(t),s.stats.enemiesSpawned++,s.stage.midBossSpawned=!0,s.boss.active=!0,s.boss.enemyId=t.id,s.boss.name="雷霆级空中巡洋舰",s.boss.subtitle="THUNDER-CLASS AIR CRUISER // MID-BOSS",s.boss.phase=1,s.boss.maxPhases=3,s.boss.hp=t.hp,s.boss.maxHp=t.maxHp,s.boss.warningActive=!0,s.boss.warningTimer=2,s.boss.phaseTransitionTimer=0,s.boss.turretsRemaining=2,s.boss.turretsTotal=2,s.boss.defeated=!1,s.pushAudio("warning_siren",.9,0),s.showBanner("WARNING · 中段强敌接近","雷霆级空中巡洋舰 // 优先摧毁双翼重炮塔",2.6,"#ff6b3d"),s.addShake(6,.35),t}function I_(s,e,t){const n=e.aiData.step??0,i=e.aiData.pattern??0;if(n===0){const a=e.aiData.hoverY??150,r=a-e.y,o=et(r*4.2,160,335);if(e.vy=o,e.y+=e.vy*t,i===1){const l=(e.aiData.baseX??e.x)+Math.sin(e.age*(e.aiData.waveFreq??2.1)+(e.aiData.wavePhase??0))*(e.aiData.waveAmp??54)*.5;e.vx=(l-e.x)*4,e.x+=e.vx*t}else e.x+=(e.aiData.cruiseVx??0)*.4*t;e.y>=a-6&&(e.y=a,e.aiData.step=1,e.stateTimer=0,e.aiData.baseX=et(e.x,54,X-54))}else if(n===1){e.stateTimer+=t;const a=e.aiData.baseX??e.x,r=e.x;i===1?(e.x=et(a+Math.sin(e.stateTimer*(e.aiData.waveFreq??2.1)+(e.aiData.wavePhase??0))*(e.aiData.waveAmp??54),44,X-44),e.vy=26,e.y+=e.vy*t):i===2?(e.x=et(a+Math.sin(e.stateTimer*1.5+(e.aiData.wavePhase??0))*42,44,X-44),e.vy=32,e.y+=e.vy*t):(e.x=et(a+Math.sin(e.stateTimer*1.35+(e.aiData.wavePhase??0))*30,44,X-44),e.vy=28,e.y+=e.vy*t),e.vx=(e.x-r)/Math.max(t,.001),(e.aiData.canShoot??1)>0&&(e.aiData.shotsFired??0)<(e.aiData.maxShots??2)&&(e.fireTimer-=t,e.fireTimer<=0&&e.y>=85&&e.y<Ce*.56&&(e.aiData.shotsFired=(e.aiData.shotsFired??0)+1,e.fireTimer=1.85+Math.random()*.45,Qu(s,e.x,e.y+24,s.player.x,s.player.y,178,{radius:6,color:It,coreColor:"#ffffff",shape:"orb"}))),(e.stateTimer>=(e.aiData.stayDuration??4)||e.y>320)&&(e.aiData.step=2,e.vx=e.x<X*.5?-55:55,e.vy=210)}else e.x+=e.vx*t,e.y+=e.vy*t;e.angle=et(e.vx*.0022,-.34,.34)}function k_(s,e,t,n){const i=e.aiData.step??0;if(i===0){const a=e.aiData.hoverY??165,r=a-e.y;if(e.vy=et(r*4.5,165,340),e.y+=e.vy*t,e.y>=a-5){e.y=a,e.vy=0,e.aiData.step=1,e.stateTimer=0;const o=Math.atan2(s.player.y-e.y,s.player.x-e.x),l=et(o,Math.PI*.5-.9,Math.PI*.5+.9);e.aiData.diveAngle=l,e.angle=l-Math.PI*.5;const h=ef(e.x,e.y,l,1020),c=Ai(s,{kind:"dive_lane",x1:e.x,y1:e.y+16,x2:h.x2,y2:h.y2,width:22,duration:.9,color:It,ownerId:e.id});e.aiData.telegraphId=c.id}}else if(i===1){if(e.stateTimer+=t,e.aiData.sparkTimer=(e.aiData.sparkTimer??0)+t,e.aiData.sparkTimer>=.16&&(e.aiData.sparkTimer=0,n.spawn(s,{kind:"spark",x:e.x+(Math.random()-.5)*18,y:e.y-22,vx:(Math.random()-.5)*36,vy:-50-Math.random()*35,size:3.5,endSize:.5,color:jt,life:.22,additive:!0})),e.stateTimer>=.9){e.aiData.step=2;const a=e.aiData.diveAngle??Math.PI*.5,r=e.aiData.diveSpeed??340;e.vx=Math.cos(a)*r,e.vy=Math.sin(a)*r,e.angle=a-Math.PI*.5,Ei(s,{x:e.x,y:e.y+20,vx:Math.cos(a)*195,vy:Math.sin(a)*195,radius:6.5,color:jt,coreColor:"#ffffff",shape:"diamond"})}}else e.x+=e.vx*t,e.y+=e.vy*t,e.aiData.sparkTimer=(e.aiData.sparkTimer??0)+t,e.aiData.sparkTimer>=.08&&(e.aiData.sparkTimer=0,n.spawn(s,{kind:"trail",x:e.x,y:e.y-22,vx:-e.vx*.14,vy:-e.vy*.14,size:7.5,endSize:1,color:jt,alpha:.7,life:.2,additive:!0}))}function N_(s,e,t,n){const i=e.aiData.step??0,a=(e.aiData.isSquadLeader??0)>0;if(e.shielded&&e.hp<e.maxHp*.65&&(e.shielded=!1,n.spawnHitSpark(s,e.x,e.y,"#ff6b3d",10),s.spawnText(e.x,e.y-26,"护盾击破!","#ff9b54",15,!0)),i===0){const r=e.aiData.targetY??175,o=r-e.y;e.vy=et(o*3.6,130,275),e.y+=e.vy*t,e.y>=r-4&&(e.y=r,e.vy=0,e.aiData.step=1,e.stateTimer=0)}else if(i===1){e.stateTimer+=t;const r=e.aiData.anchorX??X*.5,o=e.aiData.cruiseAmp??68,l=e.aiData.cruisePhase??0,h=a?.95:.82,c=et(r+Math.sin(e.stateTimer*h+l)*o,64,X-64);if(e.vx=(c-e.x)*3.4,e.x+=e.vx*t,e.angle=et(e.vx*.0014,-.18,.18),e.fireTimer-=t,e.fireTimer<=0){const d=et(Math.atan2(s.player.y-e.y,s.player.x-e.x),Math.PI*.22,Math.PI*.78);if(a){const u=e.firePatternIndex%2===1;xn(s,e.x,e.y+34,d,u?5:3,u?.94:.58,u?162:182,{radius:7.5,color:u?jt:Fn,coreColor:"#ffffff",shape:"orb"}),e.firePatternIndex++,e.fireTimer=1.95}else xn(s,e.x,e.y+28,d,3,.64,168,{radius:7,color:Fn,coreColor:"#ffffff",shape:"orb"}),e.fireTimer=2.15}e.stateTimer>=(e.aiData.stayDuration??16)&&(e.aiData.step=2,e.vy=110)}else e.y+=e.vy*t,e.x+=e.vx*.4*t}function U_(s,e,t,n){const i=e.aiData.step??0;if(i===0){const a=e.aiData.targetX??e.x,r=e.aiData.targetY??175,o=a-e.x,l=r-e.y,h=Math.hypot(o,l);if(h<10)e.x=a,e.y=r,e.vx=0,e.vy=0,e.aiData.step=1,e.stateTimer=0;else{const c=et(h*4.2,150,310);e.vx=o/h*c,e.vy=l/h*c,e.x+=e.vx*t,e.y+=e.vy*t}}else if(i===1){if(e.stateTimer+=t,e.y+=Math.sin(e.age*3.2)*10*t,e.stateTimer>=e.fireTimer){e.aiData.step=2,e.stateTimer=0;const a=Math.atan2(s.player.y-e.y,s.player.x-e.x),r=et(a,Math.PI*.5-.52,Math.PI*.5+.52);e.aiData.aimAngle=r,e.angle=r-Math.PI*.5;const o=ef(e.x,e.y+26,r,1040),l=Ai(s,{kind:"laser_line",x1:e.x,y1:e.y+26,x2:o.x2,y2:o.y2,width:12,duration:1,color:It,ownerId:e.id});e.aiData.telegraphId=l.id}}else if(i===2)e.stateTimer+=t,Math.random()<t*12&&n.spawn(s,{kind:"glow",x:e.x+(Math.random()-.5)*14,y:e.y+26+(Math.random()-.5)*10,vx:0,vy:0,size:7.5,endSize:2,color:Fn,alpha:.78,life:.2,additive:!0}),e.stateTimer>=1&&(e.aiData.step=3,e.stateTimer=0,e.aiData.burstTimer=.36,e.aiData.burstTick=0,n.spawnHitSpark(s,e.x,e.y+28,It,6));else if(i===3){if(e.aiData.burstTimer=(e.aiData.burstTimer??0)-t,e.aiData.burstTick=(e.aiData.burstTick??0)-t,e.aiData.burstTick<=0){e.aiData.burstTick=.048;const a=e.aiData.aimAngle??Math.PI*.5;Ei(s,{x:e.x+Math.cos(a)*28,y:e.y+Math.sin(a)*28,vx:Math.cos(a)*470,vy:Math.sin(a)*470,radius:5.5,color:It,coreColor:"#ffffff",shape:"needle",maxLife:3})}if((e.aiData.burstTimer??0)<=0){const a=(e.aiData.cyclesDone??0)+1;if(e.aiData.cyclesDone=a,a>=3)e.aiData.step=4,e.vy=-140;else{e.aiData.step=0;const r=e.x<X*.5?95:-95;e.aiData.targetX=et(e.x+r,78,X-78),e.fireTimer=1.45}}}else e.y+=e.vy*t}function F_(s,e,t,n){e.x+=e.vx*t;const i=e.aiData.baseY??e.y;e.y=i+Math.sin(e.age*2.1)*18,e.angle=Math.sin(e.age*2.1)*.07,e.aiData.sparkleTimer=(e.aiData.sparkleTimer??0)+t,e.aiData.sparkleTimer>=.18&&(e.aiData.sparkleTimer=0,n.spawn(s,{kind:"glow",x:e.x+(Math.random()-.5)*58,y:e.y+(Math.random()-.5)*32,vx:(Math.random()-.5)*20,vy:24+Math.random()*20,size:6,endSize:1.5,color:"#ffd76a",alpha:.72,life:.36,additive:!0})),(e.aiData.halfDropDone??0)===0&&e.hp>0&&e.hp<=e.maxHp*.5&&(e.aiData.halfDropDone=1,ii(s,"score_gem",e.x,e.y+12,{vx:(Math.random()-.5)*70,vy:-45,value:450,forceMagnet:!0}))}function B_(s,e,t,n){(e.aiData.invuln??0)>0?(e.aiData.invuln=Math.max(0,(e.aiData.invuln??0)-t),e.shielded=!0,e.hp=e.maxHp):e.shielded=!1,s.boss.warningTimer>0&&(s.boss.warningTimer=Math.max(0,s.boss.warningTimer-t),s.boss.warningTimer<=0&&(s.boss.warningActive=!1));const i=e.aiData.step??0;if(i===0)e.y+=e.vy*t,e.y>=175&&(e.y=175,e.vy=0,e.aiData.step=1,e.stateTimer=0);else{e.stateTimer+=t;const o=X*.5+Math.sin(e.stateTimer*.62)*105,l=175+Math.sin(e.stateTimer*1.24)*18;e.vx=(o-e.x)*3,e.vy=(l-e.y)*3,e.x+=e.vx*t,e.y+=e.vy*t,e.angle=et(e.vx*7e-4,-.08,.08)}let a=0;e.aiData.smokeTimer=(e.aiData.smokeTimer??0)+t;const r=e.aiData.smokeTimer>=.18;r&&(e.aiData.smokeTimer=0);for(let o=0;o<e.turrets.length;o++){const l=e.turrets[o];if(l.hitFlash>0&&(l.hitFlash=Math.max(0,l.hitFlash-t)),l.destroyed||l.hp<=0){if(l.destroyed=!0,l.hp=0,r){const d=e.x+l.offsetX,u=e.y+l.offsetY;n.spawn(s,{kind:"smoke",x:d+(Math.random()-.5)*14,y:u+(Math.random()-.5)*10,vx:(Math.random()-.5)*18,vy:-26-Math.random()*18,size:10,endSize:22,color:"#5a637d",alpha:.45,life:.55}),Math.random()<.35&&n.spawn(s,{kind:"spark",x:d+(Math.random()-.5)*12,y:u+(Math.random()-.5)*8,vx:(Math.random()-.5)*65,vy:-25+Math.random()*55,size:3.5,endSize:.5,color:jt,life:.22,additive:!0})}continue}a++;const h=e.x+l.offsetX,c=e.y+l.offsetY;if(l.angle=Math.atan2(s.player.y-c,s.player.x-h),i>=1&&(e.aiData.invuln??0)<=0&&(l.fireTimer-=t,l.fireTimer<=0)){l.fireTimer=2.55;const d=et(l.angle,Math.PI*.25,Math.PI*.75);xn(s,h,c+18,d,3,.48,168,{radius:7,color:jt,coreColor:"#ffffff",shape:"orb"})}}if(i===1&&(e.aiData.invuln??0)<=0){if(e.aiData.attackCooldown=(e.aiData.attackCooldown??.9)-t,e.aiData.attackCooldown<=0){const o=e.firePatternIndex%3;if(e.firePatternIndex++,o===0||o===1){const l=et(Math.atan2(s.player.y-e.y,s.player.x-e.x),Math.PI*.3,Math.PI*.7);xn(s,e.x,e.y+56,l,5,.96,158,{radius:7.5,color:Fn,coreColor:"#ffffff",shape:"orb"}),e.aiData.attackCooldown=2.15}else{e.aiData.step=2,e.aiData.laserTimer=1;const l=e.x-88,h=e.x+88;Ai(s,{kind:"laser_line",x1:l,y1:e.y+44,x2:l,y2:Ce+20,width:14,duration:1,color:It,ownerId:e.id}),Ai(s,{kind:"laser_line",x1:h,y1:e.y+44,x2:h,y2:Ce+20,width:14,duration:1,color:It,ownerId:e.id})}}}else if(i===2){e.aiData.laserTimer=(e.aiData.laserTimer??0)-t;let o=0;for(const l of s.telegraphs)if(l.ownerId===e.id&&l.kind==="laser_line"){const h=e.x+(o===0?-88:88);l.x1=h,l.y1=e.y+44,l.x2=h,l.y2=Ce+20,o++}(e.aiData.laserTimer??0)<=0&&(e.aiData.step=3,e.aiData.laserTimer=.5,e.aiData.laserTick=0)}else if(i===3){if(e.aiData.laserTimer=(e.aiData.laserTimer??0)-t,e.aiData.laserTick=(e.aiData.laserTick??0)-t,e.aiData.laserTick<=0){e.aiData.laserTick=.055;for(const o of[-88,88])Ei(s,{x:e.x+o,y:e.y+46,vx:0,vy:465,radius:6,color:It,coreColor:"#ffffff",shape:"needle",maxLife:2.8})}(e.aiData.laserTimer??0)<=0&&(xn(s,e.x,e.y+58,Math.PI*.5,3,.72,145,{radius:7.5,color:jt,coreColor:"#ffffff",shape:"ring"}),e.aiData.step=1,e.aiData.attackCooldown=2)}s.boss.enemyId===e.id&&(s.boss.hp=Math.max(0,e.hp),s.boss.maxHp=e.maxHp,s.boss.turretsRemaining=a,s.boss.turretsTotal=e.turrets.length)}function wr(s,e,t,n={}){const i=Math.round(460*(n.hpScale??1)),a={id:s.allocId(),kind:"shield_vanguard",spriteKey:"enemy_shield_vanguard",x:et(e,60,X-60),y:t,vx:0,vy:170,width:84,height:74,radius:30,hp:i,maxHp:i,scoreValue:1350,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:1.5,firePatternIndex:0,shielded:!0,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:n.guaranteedDrops?[...n.guaranteedDrops]:[],aiData:{targetY:n.targetY??195,homeX:et(e,76,X-76),frontShield:1,step:0}};return s.enemies.push(a),s.stats.enemiesSpawned++,a}function Wn(s,e,t,n={}){const i=!!n.isChild,r=Math.round((i?95:290)*(n.hpScale??1)),o={id:s.allocId(),kind:"splitter",spriteKey:i?"enemy_splitter_child":"enemy_splitter",x:et(e,42,X-42),y:t,vx:n.vx??0,vy:i?135:205,width:i?44:70,height:i?44:65,radius:i?16:26,hp:r,maxHp:r,scoreValue:i?420:1100,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:i?1.15:1.4,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:n.guaranteedDrops?[...n.guaranteedDrops]:[],aiData:{targetY:n.targetY??185,isChild:i?1:0,canSplit:i?0:1,homeX:et(e,56,X-56),step:i?1:0}};return s.enemies.push(o),s.stats.enemiesSpawned++,o}function zl(s,e,t,n={}){const i=Math.round(135*(n.hpScale??1)),a={id:s.allocId(),kind:"seeker_mine",spriteKey:"enemy_seeker_mine",x:et(e,44,X-44),y:t,vx:0,vy:230,width:54,height:54,radius:20,hp:i,maxHp:i,scoreValue:880,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:0,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:n.guaranteedDrops?[...n.guaranteedDrops]:[],aiData:{step:0,lockTimer:.95,chaseTimer:2.3,telegraphCreated:0}};return s.enemies.push(a),s.stats.enemiesSpawned++,a}function O_(s,e,t){const n=e.aiData.targetY??195,i=e.aiData.homeX??X*.5;if(e.aiData.step===0){e.y+=e.vy*t,e.y>=n&&(e.y=n,e.aiData.step=1,e.stateTimer=0);return}e.stateTimer+=t;const a=e.x;e.x=et(i+Math.sin(e.stateTimer*.95)*62,56,X-56),e.vx=(e.x-a)/Math.max(.001,t),e.vy=14,e.y+=e.vy*t,e.fireTimer-=t,e.fireTimer<=0&&e.y<Ce-160&&(e.fireTimer=2.15,xn(s,e.x,e.y+30,Math.PI*.5,3,.55,165,{radius:6.5,color:jt,coreColor:"#ffffff",shape:"diamond"}))}function G_(s,e,t){const n=(e.aiData.isChild??0)>0;if(!n&&e.aiData.step===0){const i=e.aiData.targetY??185;e.y+=e.vy*t,e.y>=i&&(e.y=i,e.aiData.step=1,e.stateTimer=0);return}if(e.stateTimer+=t,n)e.vx*=Math.exp(-1.6*t),e.x=et(e.x+e.vx*t,34,X-34),e.y+=(86+e.stateTimer*28)*t,e.angle=Math.sin(e.stateTimer*6+e.id)*.28,e.fireTimer-=t,e.fireTimer<=0&&e.y<Ce-180&&(e.fireTimer=1.9,Qu(s,e.x,e.y+14,s.player.x,s.player.y,175,{radius:6,color:Fn,shape:"orb"}));else{const i=e.aiData.homeX??X*.5,a=e.x;e.x=et(i+Math.sin(e.stateTimer*1.45+e.id)*74,52,X-52),e.vx=(e.x-a)/Math.max(.001,t),e.y+=28*t,e.angle=Math.sin(e.stateTimer*2.5)*.14,e.fireTimer-=t,e.fireTimer<=0&&e.y<Ce-170&&(e.fireTimer=2,xn(s,e.x,e.y+24,Math.PI*.5,2,.42,160,{radius:6.5,color:Fn,shape:"diamond"}))}}function z_(s,e,t,n){const i=e.aiData.step??0;if(i===0){e.y+=e.vy*t,e.angle+=t*2.2,e.y>=155&&(e.aiData.step=1,e.vx=0,e.vy=0,e.aiData.lockTimer=.9,Ai(s,{kind:"target_ring",x1:e.x,y1:e.y,x2:e.x,y2:e.y,width:82,duration:.9,color:"#ff3b6b",ownerId:e.id}),Ai(s,{kind:"dive_lane",x1:e.x,y1:e.y,x2:s.player.x,y2:s.player.y,width:22,duration:.9,color:"#ff526c",ownerId:e.id}));return}if(i===1){if(e.angle+=t*7.5,e.aiData.lockTimer=(e.aiData.lockTimer??0)-t,(e.aiData.lockTimer??0)<=0){e.aiData.step=2;const r=s.player.x-e.x,o=s.player.y-e.y,l=Math.hypot(r,o)||1;e.vx=r/l*265,e.vy=o/l*265,ju(s,e.id)}return}if(e.angle+=t*11,e.aiData.chaseTimer=(e.aiData.chaseTimer??0)-t,s.player.alive){const r=Math.atan2(s.player.y-e.y,s.player.x-e.x),o=Math.atan2(e.vy,e.vx);let l=r-o;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;const h=1.65*t,c=o+et(l,-h,h),d=Math.min(340,Math.hypot(e.vx,e.vy)+120*t);e.vx=Math.cos(c)*d,e.vy=Math.sin(c)*d}e.x+=e.vx*t,e.y+=e.vy*t;const a=Math.hypot(s.player.x-e.x,s.player.y-e.y);if((e.aiData.chaseTimer??0)<=0||a<58||e.y>Ce-54){n.spawnExplosion(s,e.x,e.y,1.15,"#ff4d6d"),s.pushAudio("kill_small",.9,Zu(e.x)),s.addShake(4.5,.14),js(s,e.x,e.y,6,e.angle,148,{radius:6.5,color:It,shape:"orb"}),e.hp=0;const r=s.enemies.indexOf(e);r>=0&&s.enemies.splice(r,1)}}function H_(s,e){const t=new Set;for(let n=0;n<s.enemies.length;n++)s.enemies[n].hp>0&&t.add(s.enemies[n].id);for(let n=s.telegraphs.length-1;n>=0;n--){const i=s.telegraphs[n];if(i.ownerId!==null&&!t.has(i.ownerId)){s.telegraphs.splice(n,1);continue}i.timer-=e,(!i.active||i.timer<=0)&&s.telegraphs.splice(n,1)}}function W_(s,e,t){for(let n=s.enemies.length-1;n>=0;n--){const i=s.enemies[n];if(!i.isBoss){switch(i.age+=e,i.hitFlash>0&&(i.hitFlash=Math.max(0,i.hitFlash-e)),i.kind){case"scout":I_(s,i,e);break;case"interceptor":k_(s,i,e,t);break;case"gunship":N_(s,i,e,t);break;case"laser_drone":U_(s,i,e,t);break;case"transport":F_(s,i,e,t);break;case"shield_vanguard":O_(s,i,e);break;case"splitter":G_(s,i,e);break;case"seeker_mine":z_(s,i,e,t);break;case"midboss_cruiser":B_(s,i,e,t);break}i.isMidBoss||(i.y>Ce+125||i.age>3.5&&i.y<-125||i.x<-125||i.x>X+125)&&(ju(s,i.id),s.enemies.splice(n,1))}}}const V_=165,X_=30,Y_=760;let Nr=-20,Hl=-20;function q_(){Nr=-20,Hl=-20}function nf(s){switch(s){case 1:return{maxWeapon:2,maxWingmen:1};case 2:return{maxWeapon:3,maxWingmen:2};case 3:return{maxWeapon:4,maxWingmen:3};case 4:case 5:return{maxWeapon:hn,maxWingmen:Vn}}}const Wl=[{id:"chain_lightning",title:"雷霆连锁电弧",tag:"暴击电链",description:"命中概率迸发青紫闪电链，弹跳至周围敌机造成连锁电伤",icon:"⚡",accent:"#38e8ff",maxStacks:3},{id:"overclock_fire",title:"主炮极限超载",tag:"火力爆发",description:"主武器立刻 +1 级，全武器射速 +16%、伤害 +10%",icon:"🔥",accent:"#ff6b4a",maxStacks:2},{id:"extra_wingmen",title:"浮游护卫扩容",tag:"僚机协同",description:"增援 1 架拦截浮游僚机并提升全武器伤害 +8%（满编转 +16% 伤害）",icon:"🛸",accent:"#60f0ff",maxStacks:2},{id:"emp_nova",title:"EMP 超新星",tag:"消弹暴富",description:"EMP 消弹双倍得分并额外回能，冲击波半径与冷却全面强化",icon:"💠",accent:"#5ce1ff",maxStacks:2},{id:"missile_salvo",title:"微导弹齐射舱",tag:"自动锁敌",description:"全武器定时追加 +2 枚自动追踪微导弹，并提升全武器伤害 +6%",icon:"🚀",accent:"#ff9b3d",maxStacks:2},{id:"energy_boost",title:"超频能量核心",tag:"大招连发",description:"击杀、擦弹与拾取充能效率 +40%，并立刻回复 100 点技能能量",icon:"🔋",accent:"#c084fc",maxStacks:3},{id:"kill_shield",title:"猎杀护盾再生",tag:"续航护航",description:"护盾上限 +1 且脱战充能提速 25%，每击杀 12 敌机瞬间补盾",icon:"🛡️",accent:"#4ade80",maxStacks:2},{id:"magnet_convert",title:"全屏翠绿磁暴",tag:"高分连击",description:"极大幅扩张磁吸半径，星徽与道具额外 +35% 得分收益",icon:"🧲",accent:"#34f59a",maxStacks:2},{id:"armor_repair",title:"纳米装甲重构",tag:"生存托底",description:"护甲上限 +1 并立刻回满护甲与护盾，全武器伤害 +6%",icon:"💚",accent:"#34d399",maxStacks:2},{id:"graze_surge",title:"极光擦弹过载",tag:"技巧回能",description:"擦弹感应圈扩大 30%，擦弹获取 2.0 倍能量与高额连击分数",icon:"✨",accent:"#f472b6",maxStacks:2},{id:"pierce_rounds",title:"穿甲离子弹芯",tag:"破盾穿透",description:"主炮弹道穿透 +1 且伤害 +10%，可直接贯穿重盾先锋正面护盾",icon:"🔱",accent:"#38bdf8",maxStacks:2},{id:"cryo_field",title:"绝对零度力场",tag:"控场减速",description:"周围敌弹减速 18%，护盾恢复加快 15%，大幅拓展躲弹空间",icon:"❄️",accent:"#7dd3fc",maxStacks:2},{id:"drone_overdrive",title:"浮游战术超频",tag:"僚机火力",description:"僚机与浮游炮射速 +28%、伤害 +18%（与微导弹齐射舱可协同进化）",icon:"⚙️",accent:"#a78bfa",maxStacks:2},{id:"vampiric_core",title:"纳米汲取核心",tag:"战损回血",description:"每击杀 28 架敌机修复 1 点护甲，充能效率额外 +15%",icon:"💎",accent:"#34d399",maxStacks:2}],sf=[{id:"storm_thunder",pair:["chain_lightning","emp_nova"],title:"磁暴雷神",description:"EMP 触发全场高压雷暴，连锁闪电跳数 +2、伤害 +35%",accent:"#5ce1ff"},{id:"swarm_arsenal",pair:["missile_salvo","drone_overdrive"],title:"蜂群轨道阵",description:"僚机与浮游炮周期齐射追踪微导弹，导弹伤害 +30%",accent:"#ffb347"}];function $_(s,e){const t=s.player.perks.stacks;for(const n of sf){if(s.player.perks.synergies.includes(n.id))continue;const[i,a]=n.pair;if(e===i&&(t[a]??0)>0||e===a&&(t[i]??0)>0)return n}return null}function K_(s){return Wl.find(e=>e.id===s)}function af(s){return 1+Math.min(3.5,s*.04)}function J_(s,e=3){const t=s.player.perks.stacks,n=Wl.filter(r=>(t[r.id]??0)<r.maxStacks),i=n.length>=e?[...n]:[...Wl],a=[];for(;a.length<e&&i.length>0;){let r=0;const o=i.map(d=>{let u=1;return s.player.hp<=1&&(d.id==="armor_repair"||d.id==="kill_shield")&&(u*=2.4),s.player.wingmen<2&&d.id==="extra_wingmen"&&(u*=1.4),s.player.weaponLevel<4&&d.id==="overclock_fire"&&(u*=1.25),r+=u,u});let l=Math.random()*r,h=0;for(let d=0;d<o.length;d++)if(l-=o[d],l<=0){h=d;break}const[c]=i.splice(h,1);a.push(c)}return s.upgradeChoices=a,a}function Z_(s,e,t){const n=s.player,i=n.perks,a=(i.stacks[e]??0)+1;i.stacks[e]=a,s.stats.chosenUpgrades.push(e);const r=K_(e);switch(e){case"chain_lightning":i.chainLightningLevel+=1,i.damageMult=Number((i.damageMult*1.05).toFixed(3));break;case"overclock_fire":i.fireRateMult=Number((i.fireRateMult*1.16).toFixed(3)),i.damageMult=Number((i.damageMult*1.1).toFixed(3)),n.weaponLevel<hn&&(n.weaponLevel+=1);break;case"extra_wingmen":n.wingmen<Vn?(n.wingmen=Math.min(Vn,n.wingmen+1),Aa(s),i.damageMult=Number((i.damageMult*1.08).toFixed(3))):i.damageMult=Number((i.damageMult*1.16).toFixed(3));break;case"emp_nova":i.empConvertBonus+=1,n.skillMaxCooldowns.emp=Math.max(2.2,n.skillMaxCooldowns.emp*.78),n.skillCooldowns.emp=Math.min(n.skillCooldowns.emp,n.skillMaxCooldowns.emp);break;case"missile_salvo":i.extraSalvoMissiles+=2,i.damageMult=Number((i.damageMult*1.06).toFixed(3));break;case"energy_boost":i.energyGainMult=Number((i.energyGainMult*1.4).toFixed(3)),n.energy=Math.min(n.maxEnergy,n.energy+100);break;case"kill_shield":n.maxShield+=1,n.shield=n.maxShield,n.shieldRechargeDelay=Math.max(2.6,n.shieldRechargeDelay*.75),i.killsPerShieldCharge=i.killsPerShieldCharge>0?Math.max(7,i.killsPerShieldCharge-4):12;break;case"magnet_convert":i.pickupRadiusMult=Number((i.pickupRadiusMult*1.9).toFixed(3));break;case"armor_repair":n.maxHp+=1,n.hp=n.maxHp,n.shield=n.maxShield,n.shieldRechargeTimer=0,i.damageMult=Number((i.damageMult*1.06).toFixed(3));break;case"graze_surge":n.grazeRadius=Math.round(n.grazeRadius*1.3),i.grazeEnergyBonus=Number((i.grazeEnergyBonus*2).toFixed(3));break;case"pierce_rounds":i.bonusPierce+=1,i.damageMult=Number((i.damageMult*1.1).toFixed(3));break;case"cryo_field":i.cryoSlowFactor=Number(Math.max(.68,i.cryoSlowFactor*.84).toFixed(3)),n.shieldRechargeDelay=Math.max(2.6,n.shieldRechargeDelay*.85);break;case"drone_overdrive":i.droneFireRateMult=Number((i.droneFireRateMult*1.28).toFixed(3)),i.damageMult=Number((i.damageMult*1.08).toFixed(3));break;case"vampiric_core":i.killsPerHeal=i.killsPerHeal>0?Math.max(18,i.killsPerHeal-8):28,i.energyGainMult=Number((i.energyGainMult*1.15).toFixed(3));break}for(const o of sf){if(i.synergies.includes(o.id))continue;const[l,h]=o.pair;(i.stacks[l]??0)>0&&(i.stacks[h]??0)>0&&(i.synergies.push(o.id),o.id==="storm_thunder"?(i.chainLightningLevel+=2,i.damageMult=Number((i.damageMult*1.12).toFixed(3))):o.id==="swarm_arsenal"&&(i.extraSalvoMissiles+=2,i.droneFireRateMult=Number((i.droneFireRateMult*1.2).toFixed(3))),s.showBanner(`★ 协同进化 · ${o.title}`,o.description,3,o.accent),s.addFlash(o.accent,.32))}s.pushAudio("upgrade_pick",1,_t(n.x)),s.addFlash(r?.accent??"#38e8ff",.24),s.spawnText(n.x,n.y-52,`${r?.icon??"✦"} ${r?.title??"强化生效"}`,r?.accent??"#38e8ff",18,!0),t&&t.spawn(s,{kind:"ring",x:n.x,y:n.y,size:14,endSize:88,color:r?.accent??"#38e8ff",alpha:.85,life:.4,additive:!0})}function Zt(s,e,t,n,i){const a=e==="score_gem",r={id:s.allocId(),kind:e,x:Math.max(24,Math.min(X-24,t)),y:Math.max(24,Math.min(Ce-24,n)),vx:i?.vx??(Math.random()-.5)*70,vy:i?.vy??-(45+Math.random()*45),radius:a?12:17,value:i?.value??(a?220:1),age:0,magnetized:!!i?.forceMagnet,forceMagnet:!!i?.forceMagnet};return s.pickups.push(r),r}const Ed=["plasma","laser","missile"];function Ad(s,e=!1){let t;if(e){const n=Ed.filter(i=>i!==s);t=n[Math.floor(Math.random()*n.length)]}else if(Math.random()<.45)t=s;else{const n=Ed.filter(i=>i!==s);t=n[Math.floor(Math.random()*n.length)]}return t==="plasma"?"weapon_plasma":t==="laser"?"weapon_laser":"weapon_missile"}function Cd(s,e){const t=s.player,n=t.hp<=1,i=t.shield<=0,a=t.energy<100,r=nf(s.stage.act);for(let h=0;h<e.guaranteedDrops.length;h++){const c=e.guaranteedDrops[h],d=h/Math.max(1,e.guaranteedDrops.length)*Math.PI*2;Zt(s,c,e.x+Math.cos(d)*18,e.y+Math.sin(d)*14,{vx:Math.cos(d)*65,vy:-65+Math.sin(d)*30})}const o=e.isBoss?6:e.isMidBoss?5:e.kind==="transport"?3:e.kind==="gunship"||e.kind==="laser_drone"?2:1,l=e.isBoss?900:e.isMidBoss?650:e.kind==="transport"?480:e.kind==="gunship"||e.kind==="laser_drone"?300:220;for(let h=0;h<o;h++){const c=o===1?0:(h/(o-1)-.5)*1.4;Zt(s,"score_gem",e.x+c*14,e.y,{value:l,vx:Math.sin(c)*68,vy:-50-Math.random()*35,forceMagnet:e.isBoss||e.isMidBoss||e.kind==="transport"})}if(n&&s.time-Nr>=9.5){const h=e.isMidBoss||e.kind==="transport"?1:e.kind==="gunship"||e.kind==="laser_drone"?.5:.14;Math.random()<h&&(Nr=s.time,Zt(s,"heal",e.x,e.y,{forceMagnet:!0}))}else if(i&&s.time-Hl>=11){const h=e.kind==="gunship"||e.kind==="transport"?.35:.08;Math.random()<h&&(Hl=s.time,Zt(s,"shield",e.x,e.y))}if(e.guaranteedDrops.length===0){const h=a?.2:.09,c=Math.random();e.kind==="gunship"||e.kind==="laser_drone"?c<.16&&t.weaponLevel<r.maxWeapon?Zt(s,Ad(t.weaponType,!1),e.x,e.y):c<.26&&t.wingmen<r.maxWingmen?Zt(s,"wingman",e.x,e.y):c<.36?Zt(s,Ad(t.weaponType,!0),e.x,e.y):c<.62&&Zt(s,"energy",e.x,e.y):(e.kind==="scout"||e.kind==="interceptor")&&c<h&&Zt(s,"energy",e.x,e.y)}}function Q_(s,e,t){const n=s.player,i=nf(s.stage.act);n.hp<=1?(Nr=s.time,Zt(s,"heal",e,t,{forceMagnet:!0})):n.weaponLevel<i.maxWeapon?Zt(s,"power_up",e,t,{forceMagnet:!0}):n.wingmen<i.maxWingmen?Zt(s,"wingman",e,t,{forceMagnet:!0}):Zt(s,"energy",e,t,{forceMagnet:!0});for(let a=0;a<2;a++){const r=a===0?-1:1;Zt(s,"score_gem",e+r*14,t,{value:450,vx:r*75,vy:-55,forceMagnet:!0})}}function j_(s,e,t){const n=s.player,i=V_*n.perks.pickupRadiusMult,a=i*i,r=n.alive&&n.y<Ce*.36,o=s.stats.combo>=15||n.perks.pickupRadiusMult>=1.6||r;for(let l=s.pickups.length-1;l>=0;l--){const h=s.pickups[l];if(h.age+=e,n.alive){const c=n.x-h.x,d=n.y-h.y,u=c*c+d*d;if((h.forceMagnet||h.kind==="score_gem"&&o&&h.age>.16||r||u<=a)&&(h.magnetized=!0),h.magnetized){const p=Math.sqrt(u)||1,v=Math.min(Y_,420+h.age*360);h.vx=c/p*v,h.vy=d/p*v}else h.vx*=Math.exp(-3.5*e),h.vy=Math.min(115,h.vy+210*e);h.x+=h.vx*e,h.y+=h.vy*e;const f=X_+h.radius;if(c*c+d*d<=f*f){tM(s,h,t),s.pickups.splice(l,1);continue}}else h.vy=Math.min(110,h.vy+180*e),h.x+=h.vx*e,h.y+=h.vy*e;(h.y>Ce+50||h.x<-60||h.x>X+60)&&s.pickups.splice(l,1)}}function Rd(s){switch(s){case"plasma":return"散射等离子";case"laser":return"极光穿透激光";case"missile":return"追踪微导弹"}}function eM(s){switch(s){case"plasma":return"#38e8ff";case"laser":return"#c084fc";case"missile":return"#ff9b3d"}}function Go(s,e,t){const n=s.player,i=eM(e);if(n.weaponType===e)if(n.weaponLevel<hn){n.weaponLevel+=1;const a=n.weaponLevel>=hn?`${Rd(e)} MAX 超载!`:`火力升级 Lv.${n.weaponLevel}`;s.spawnText(n.x,n.y-44,a,i,17,!0)}else s.stats.score+=1200,n.energy=Math.min(n.maxEnergy,n.energy+25*n.perks.energyGainMult),s.spawnText(n.x,n.y-44,"MAX 超载 +1200","#34f59a",16,!0);else n.weaponType=e,s.spawnText(n.x,n.y-44,`切换 · ${Rd(e)} Lv.${n.weaponLevel}`,i,16,!0);s.pushAudio("pickup_power",.95,_t(n.x)),t.spawn(s,{kind:"ring",x:n.x,y:n.y,size:12,endSize:56,color:i,alpha:.78,life:.26,additive:!0})}function tM(s,e,t){const n=s.player,i=1+(n.perks.stacks.magnet_convert??0)*.35,a=n.perks.energyGainMult,r=_t(n.x);switch(e.kind){case"weapon_plasma":Go(s,"plasma",t);break;case"weapon_laser":Go(s,"laser",t);break;case"weapon_missile":Go(s,"missile",t);break;case"power_up":if(n.weaponLevel<hn){n.weaponLevel+=1;const o=n.weaponLevel>=hn?"武器 Lv.5 超载解放!":`主炮强化 Lv.${n.weaponLevel}`;s.spawnText(n.x,n.y-44,o,"#ffe074",17,!0)}else s.stats.score+=Math.round(1e3*i),n.energy=Math.min(n.maxEnergy,n.energy+28*a),s.spawnText(n.x,n.y-44,"超载充能 +1000","#34f59a",15,!0);s.pushAudio("pickup_power",.95,r),t.spawn(s,{kind:"ring",x:n.x,y:n.y,size:10,endSize:54,color:"#ffe074",alpha:.8,life:.26,additive:!0});break;case"wingman":n.wingmen<Vn?(n.wingmen+=1,Aa(s),s.spawnText(n.x,n.y-44,`僚机上线 (${n.wingmen}/${Vn})`,"#60f0ff",16,!0)):(s.stats.score+=Math.round(1e3*i),n.energy=Math.min(n.maxEnergy,n.energy+30*a),s.spawnText(n.x,n.y-44,"满编僚机 +1000","#60f0ff",15,!0)),s.pushAudio("pickup_power",.9,r);break;case"shield":n.shield<n.maxShield?(n.shield=n.maxShield,n.shieldRechargeTimer=0,s.spawnText(n.x,n.y-42,"护盾充满!","#38e8ff",16,!0)):(n.energy=Math.min(n.maxEnergy,n.energy+32*a),s.stats.score+=Math.round(500*i),s.spawnText(n.x,n.y-42,"护盾溢能 +32⚡","#38e8ff",15,!0)),s.pushAudio("shield_recharge",.9,r);break;case"heal":n.hp<n.maxHp?(n.hp=Math.min(n.maxHp,n.hp+1),s.spawnText(n.x,n.y-42,"护甲修复 +1","#4ade80",17,!0)):(n.shield=n.maxShield,n.energy=Math.min(n.maxEnergy,n.energy+36*a),s.stats.score+=Math.round(800*i),s.spawnText(n.x,n.y-42,"满血溢能 +800","#4ade80",16,!0)),s.pushAudio("pickup_heal",1,r),t.spawn(s,{kind:"ring",x:n.x,y:n.y,size:12,endSize:60,color:"#4ade80",alpha:.8,life:.28,additive:!0});break;case"energy":{const o=Math.round(38*a);n.energy=Math.min(n.maxEnergy,n.energy+o),s.stats.score+=Math.round(200*i),s.pushAudio("pickup_gem",.8,r);break}case"score_gem":{const o=Math.round(e.value*af(s.stats.combo)*i);s.stats.score+=o,n.energy=Math.min(n.maxEnergy,n.energy+4.5*a),s.pushAudio("pickup_gem",.48,r),t.spawnHitSpark(s,n.x,n.y,"#34f59a",2);break}}}const nM=4.6,zo=70,Pd=195,iM=56,sM=68;let ri=0,Oi=0,va=0;function aM(){ri=0,Oi=0,va=0}function Yr(s){return s.hp>0&&s.y>=iM&&s.y+s.height*.5>=sM&&s.y<=Ce+16}function qi(s){return Yr(s)&&(s.aiData.invuln??0)<=0}function rf(s,e,t=!0){const n=s.enemyBullets.length;if(n===0)return 0;const i=Math.max(1,Math.ceil(n/18));for(let a=0;a<n;a++){const r=s.enemyBullets[a];a%i===0&&e.spawnBulletClearBurst(s,r.x,r.y,t?"#34f59a":"#38e8ff")}if(t){const a=Math.min(3,Math.max(1,Math.ceil(n/8))),r=Math.round(n*120/a);for(let o=0;o<a;o++){const l=s.enemyBullets[Math.floor((o+.5)/a*n)];Zt(s,"score_gem",l.x,l.y,{value:r,forceMagnet:!0,vx:(Math.random()-.5)*60,vy:-45})}}return s.enemyBullets.length=0,s.stats.bulletsCleared+=n,n}function Ur(s,e,t=1){t>0&&(s.stats.combo+=t,s.stats.comboTimer=nM,s.stats.combo>s.stats.maxCombo&&(s.stats.maxCombo=s.stats.combo));const n=Math.round(e*af(s.stats.combo));return s.stats.score+=n,s.challenge&&s.stats.score>s.challenge.score&&(s.stats.challengeBeaten=!0),n}function Fr(s,e){const t=e*s.player.perks.energyGainMult;s.player.energy=Math.min(s.player.maxEnergy,s.player.energy+t)}function rM(s,e,t,n,i){const a=s.player.perks.chainLightningLevel;if(a<=0)return;const r=s.player.perks.synergies.includes("storm_thunder"),o=1+a+(r?1:0),l=(18+a*9)*s.player.perks.damageMult*(r?1.35:1),h=new Set([e.id]);let c=t,d=n;for(let u=0;u<o;u++){let f=null,p=Pd*Pd;for(let v=0;v<s.enemies.length;v++){const g=s.enemies[v];if(h.has(g.id)||!qi(g))continue;const m=g.x-c,y=g.y-d,M=m*m+y*y;M<p&&(p=M,f=g)}if(!f)break;h.add(f.id),s.lightningArcs.push({x1:c,y1:d,x2:f.x,y2:f.y,color:u%2===0?"#67f5ff":"#c084fc",life:.15,maxLife:.15,width:2.3}),i.spawnHitSpark(s,f.x,f.y,"#67f5ff",3),Qi(s,f,l,i,!1),c=f.x,d=f.y}}function Ch(s,e,t,n){const i=e.x+t.offsetX,a=e.y+t.offsetY;t.hp=0,t.destroyed=!0,t.hitFlash=0,e.isBoss&&s.boss.enemyId===e.id&&(s.boss.turretsRemaining=e.turrets.filter(l=>!l.destroyed).length);const r=Math.round(e.maxHp*.05);e.hp>1&&(e.hp=Math.max(1,e.hp-r),e.isBoss&&s.boss.enemyId===e.id&&(s.boss.hp=Math.max(0,e.hp)));const o=Ur(s,t.scoreValue||1500,5);Fr(s,20),Q_(s,i,a),s.triggerHitStop(.06),s.addShake(10,.28),s.addFlash("#ffb74d",.2),s.pushAudio("turret_break",1,_t(i)),n.spawnExplosion(s,i,a,1.4,"#ff9b3d"),s.spawnText(i,a-18,`部位破坏! +${o}`,"#ffe074",18,!0)}function oM(s,e,t){if(e.aiData.__combatKillAwarded){e.hp=0;return}if(e.aiData.__combatKillAwarded=1,e.isBoss){e.hp=0,s.boss.enemyId===e.id&&(s.boss.hp=0);const l=Ur(s,e.scoreValue||2e4,15);Fr(s,100),s.stats.enemiesKilled+=1,Cd(s,e),s.pushAudio("kill_boss",1,_t(e.x)),s.addShake(18,.55),s.triggerHitStop(.1),Yi([60,35,90]),s.spawnText(e.x,e.y-30,`BOSS 击破! +${l}`,"#ffe074",22,!0);return}e.kind==="splitter"&&(e.aiData.canSplit??0)>0&&(Wn(s,e.x-18,e.y,{isChild:!0,vx:-115}),Wn(s,e.x+18,e.y,{isChild:!0,vx:115}),s.spawnText(e.x,e.y-16,"裂变分裂!","#e879f9",14,!0));const n=e.isMidBoss?8:e.kind==="gunship"||e.kind==="laser_drone"||e.kind==="shield_vanguard"?2:1,i=Ur(s,e.scoreValue,n);s.stats.enemiesKilled+=1;const a=e.isMidBoss?75:e.kind==="gunship"||e.kind==="laser_drone"||e.kind==="shield_vanguard"?22:e.kind==="transport"?18:11;Fr(s,a);const r=s.player.perks;r.killsPerShieldCharge>0&&(r.killShieldCounter+=1,r.killShieldCounter>=r.killsPerShieldCharge&&(r.killShieldCounter=0,s.player.shield<s.player.maxShield&&(s.player.shield+=1,s.player.shieldRechargeTimer=0,s.pushAudio("shield_recharge",.85,_t(s.player.x)),s.spawnText(s.player.x,s.player.y-38,"猎杀充能 +1 护盾","#4ade80",15,!0)))),r.killsPerHeal>0&&(r.killHealCounter+=1,r.killHealCounter>=r.killsPerHeal&&(r.killHealCounter=0,s.player.hp<s.player.maxHp&&(s.player.hp+=1,s.pushAudio("pickup_heal",.85,_t(s.player.x)),s.spawnText(s.player.x,s.player.y-52,"纳米汲取 +1 护甲","#34d399",15,!0)))),Cd(s,e),e.isMidBoss?(s.stage.midBossDefeated=!0,rf(s,t,!0),t.spawnExplosion(s,e.x,e.y,2,"#ff7b29"),s.addShake(14,.42),s.triggerHitStop(.08),Yi([55,30,75]),s.addFlash("#ffe074",.3),s.pushAudio("kill_boss",1,_t(e.x)),s.spawnText(e.x,e.y-24,`巡洋舰击沉! +${i}`,"#ffe074",20,!0)):e.kind==="gunship"||e.kind==="laser_drone"||e.kind==="transport"||e.kind==="shield_vanguard"||e.kind==="splitter"&&(e.aiData.isChild??0)===0?(t.spawnExplosion(s,e.x,e.y,1.08,e.kind==="transport"?"#34f59a":"#ff6b9d"),s.addShake(5.5,.17),s.triggerHitStop(.03),s.pushAudio("kill_elite",.85,_t(e.x)),s.spawnText(e.x,e.y-12,`+${i}`,e.kind==="transport"?"#34f59a":"#ffffff",15,!0)):(t.spawnExplosion(s,e.x,e.y,.72,"#ff7b47"),s.addShake(2.2,.08),s.pushAudio("kill_small",.72,_t(e.x)),s.stats.combo>=10&&s.stats.combo%10===0&&s.spawnText(e.x,e.y-12,`${s.stats.combo} COMBO!`,"#ffe074",16,!0));const o=s.enemies.indexOf(e);o>=0&&s.enemies.splice(o,1)}function Qi(s,e,t,n,i=!0,a=e.x,r=e.y,o=!1){if(e.hp<=0||!o&&!Yr(e))return!1;if((e.aiData.invuln??0)>0)return n.spawnHitSpark(s,a,r,"#94a3b8",2),!1;let l=t;if(e.kind==="shield_vanguard"&&(e.aiData.frontShield??0)>0&&s.player.perks.bonusPierce<=0&&r>e.y+8&&Math.abs(a-e.x)<e.radius*.92&&(l=Math.max(1,t*.15),n.spawnHitSpark(s,a,r,"#67f5ff",3),s.time-(e.aiData.lastDeflectText??-10)>1.8&&(e.aiData.lastDeflectText=s.time,s.spawnText(e.x,e.y+34,"护盾偏转·绕射!","#67f5ff",13,!0))),e.hp-=l,e.hitFlash=.11,!e.isBoss&&!e.isMidBoss&&s.time-(e.aiData.lastKnock??-10)>=.09){e.aiData.lastKnock=s.time;const h=e.kind==="gunship"||e.kind==="shield_vanguard"?1.8:3.2;e.y=Math.max(58,e.y-h)}if(e.isBoss&&s.boss.enemyId===e.id&&(s.boss.hp=Math.max(0,e.hp)),i&&s.player.perks.chainLightningLevel>0){const h=.16+s.player.perks.chainLightningLevel*.06;Math.random()<h&&rM(s,e,a,r,n)}return e.hp<=0?(oM(s,e,n),!0):!1}function lM(s,e,t,n,i,a,r){if(e.turrets.length===0||!qi(e))return!1;for(let o=0;o<e.turrets.length;o++){const l=e.turrets[o];if(l.destroyed||l.hp<=0)continue;const h=e.x+l.offsetX,c=e.y+l.offsetY,d=l.radius+i,u=t-h,f=n-c;if(u*u+f*f<=d*d)return l.hp-=a,l.hitFlash=.13,r.spawnHitSpark(s,t,n,"#ffe074",3),e.hp>1&&(e.hp=Math.max(1,e.hp-a*.25),e.isBoss&&s.boss.enemyId===e.id&&(s.boss.hp=Math.max(0,e.hp))),l.hp<=0?Ch(s,e,l,r):ri<=0&&(ri=.055,s.pushAudio("hit_enemy",.42,_t(h))),!0}return!1}function of(s,e,t,n,i,a,r,o=!0){let l=0;const h=s.enemies.slice();for(let c=0;c<h.length;c++){const d=h[c];if(!Yr(d))continue;const u=typeof i=="function"?i(d):i;let f=!1;if((d.aiData.invuln??0)<=0)for(let p=0;p<d.turrets.length;p++){const v=d.turrets[p];if(v.destroyed||v.hp<=0)continue;const g=d.x+v.offsetX,m=d.y+v.offsetY;m-v.radius<=n&&Math.abs(g-e)<=t+v.radius&&(f=!0,v.hp-=u*.85,v.hitFlash=.11,l++,Oi<=0&&a.spawnHitSpark(s,g,m,r,3),v.hp<=0&&Ch(s,d,v,a))}if(d.y-d.radius<=n&&Math.abs(d.x-e)<=t+d.radius){l++;const p=Math.max(d.x-d.radius*.6,Math.min(d.x+d.radius*.6,e)),v=Math.min(n,d.y+d.radius*.35);Oi<=0&&a.spawnHitSpark(s,p,v,r,3);const g=o&&va<=0;Qi(s,d,f?u*.72:u,a,g,p,v),g&&s.player.perks.chainLightningLevel>0&&(va=.18)}}return l}function Ld(s,e,t,n,i,a){a.spawnExplosion(s,e,t,.48,"#ff9b3d");const r=zo*zo,o=s.enemies.slice();for(let l=0;l<o.length;l++){const h=o[l];if(h.id===i||!qi(h))continue;for(let f=0;f<h.turrets.length;f++){const p=h.turrets[f];if(p.destroyed||p.hp<=0)continue;const v=h.x+p.offsetX,g=h.y+p.offsetY,m=v-e,y=g-t;m*m+y*y<=r&&(p.hp-=n,p.hitFlash=.1,p.hp<=0&&Ch(s,h,p,a))}const c=h.x-e,d=h.y-t,u=zo+h.radius;c*c+d*d<=u*u&&Qi(s,h,n,a,!1,e,t)}}function hM(s,e){const t=s.skills.bulletTime,n=s.player.perks.cryoSlowFactor||1,i=s.stage.mode==="endless"||s.stage.mode==="daily"?Math.min(1.45,1+(s.stage.endlessLevel-1)*.06):1,a=(t.active?e*t.timeScale:e)*n*i;for(let r=s.enemyBullets.length-1;r>=0;r--){const o=s.enemyBullets[r];if(o.life-=a,o.life<=0){s.enemyBullets.splice(r,1);continue}if(o.homingTurnRate>0&&s.player.alive){const l=Math.atan2(o.vy,o.vx);let c=Math.atan2(s.player.y-o.y,s.player.x-o.x)-l;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;const d=o.homingTurnRate*a,u=l+Math.max(-d,Math.min(d,c)),f=o.speed||Math.hypot(o.vx,o.vy);o.vx=Math.cos(u)*f,o.vy=Math.sin(u)*f,o.angle=u+Math.PI*.5}o.x+=o.vx*a,o.y+=o.vy*a,(o.x<-70||o.x>X+70||o.y<-70||o.y>Ce+70)&&s.enemyBullets.splice(r,1)}}function cM(s,e,t){if(ri=Math.max(0,ri-e),Oi=Math.max(0,Oi-e),va=Math.max(0,va-e),s.stats.combo>0&&(s.stats.comboTimer-=e,s.stats.comboTimer<=0&&(s.stats.combo=0,s.stats.comboTimer=0)),dM(s,t),s.player.alive&&s.playerLaser.active&&s.playerLaser.damagePerSec>0){const n=s.playerLaser,i=n.damagePerSec*e;of(s,n.x,n.width*.55,n.y,i,t,n.overloaded?"#f0abfc":"#c084fc",!0)>0&&(Oi<=0&&(Oi=n.overloaded?.05:.075),ri<=0&&(ri=.09,s.pushAudio("hit_enemy",n.overloaded?.45:.34,_t(n.x))))}s.player.alive&&(uM(s,t),fM(s,t))}function dM(s,e){for(let t=s.playerBullets.length-1;t>=0;t--){const n=s.playerBullets[t];let i=!1;const a=s.enemies.slice();for(let r=0;r<a.length;r++){const o=a[r];if(!Yr(o)||n.hitEnemyIds.includes(o.id))continue;if(lM(s,o,n.x,n.y,n.radius,n.damage,e)){if(n.kind==="missile"&&Ld(s,n.x,n.y,n.damage*.5,-1,e),n.hitEnemyIds.push(o.id),n.pierce>0)n.pierce-=1;else{i=!0;break}continue}const h=o.radius+n.radius,c=n.x-o.x,d=n.y-o.y;if(c*c+d*d<=h*h){e.spawnHitSpark(s,n.x,n.y,n.color,2),ri<=0&&(ri=.05,s.pushAudio("hit_enemy",.34,_t(n.x)));const u=n.kind==="missile",f=n.damage,p=n.x,v=n.y,g=o.id;if(Qi(s,o,f,e,!0,p,v),u&&Ld(s,p,v,f*.5,g,e),n.hitEnemyIds.push(g),n.pierce>0)n.pierce-=1;else{i=!0;break}}}i&&s.playerBullets.splice(t,1)}}function uM(s,e){const t=s.player,n=t.x,i=t.y,a=t.hitboxRadius,r=t.grazeRadius;for(let o=s.enemyBullets.length-1;o>=0&&!(o>=s.enemyBullets.length&&(o=s.enemyBullets.length-1,o<0));o--){const l=s.enemyBullets[o],h=l.x-n,c=l.y-i,d=h*h+c*c,u=a+l.radius*.75;if(d<=u*u){s.enemyBullets.splice(o,1);const f=Ju(s,e,l.damage||1,"bullet");if(!t.alive||f)return;continue}if(!l.grazed){const f=r+l.radius;if(d<=f*f){l.grazed=!0,s.stats.grazeCount+=1;const p=t.perks.grazeEnergyBonus;Fr(s,6.5*p),Ur(s,Math.round(90*p),0),s.stats.combo>0&&(s.stats.comboTimer=Math.max(s.stats.comboTimer,3.8)),s.pushAudio("graze",.65,_t(n)),e.spawnHitSpark(s,n+h*.45,i+c*.45,"#67f5ff",3)}}}}function fM(s,e){const t=s.player;if(t.invulnTimer>0||s.skills.beam.active)return;const n=s.enemies.slice();for(let i=0;i<n.length;i++){const a=n[i];if(a.hp<=0||a.y+a.height*.5<12)continue;const r=20+a.radius*.78,o=a.x-t.x,l=a.y-t.y,h=o*o+l*l;if(h<=r*r){const c=Math.sqrt(h)||1,d=o/c,u=l/c,f=t.x+d*20,p=t.y+u*20;if(e.spawnHitSpark(s,f,p,"#ff9b3d",9),Ju(s,e,1,"collision"),!a.isBoss){const v=a.isMidBoss?8:26;a.x=Math.max(28,Math.min(X-28,a.x+d*v)),a.y=Math.max(28,Math.min(Ce-40,a.y+u*v));const g=a.isMidBoss?90:160;Qi(s,a,g,e,!1,f,p,!0)}return}}}const pM=6;let ya=0,qs=0,Sa=0,Vl=0;function mM(){ya=0,qs=0,Sa=0,Vl=0}function qr(s,e,t,n=null){if(n!==null)for(let r=0;r<s.enemies.length;r++){const o=s.enemies[r];if(o.id===n&&qi(o))return Dd(o)}let i=null,a=1/0;for(let r=0;r<s.enemies.length;r++){const o=s.enemies[r];if(!qi(o))continue;const l=Dd(o),h=l.x-e,c=l.y-t,d=h*h+c*c;d<a&&(a=d,i=l)}return i}function Dd(s){for(let e=0;e<s.turrets.length;e++){const t=s.turrets[e];if(!t.destroyed&&t.hp>0)return{id:s.id,x:s.x+t.offsetX,y:s.y+t.offsetY}}return{id:s.id,x:s.x,y:s.y}}function Hn(s,e){const t=e.kind==="plasma"||e.kind==="laser_bolt"?s.player.perks.bonusPierce:0,n=e.kind==="missile"&&s.player.perks.synergies.includes("swarm_arsenal")?1.3:1,i={id:s.allocId(),kind:e.kind,x:e.x,y:e.y,vx:e.vx,vy:e.vy,radius:e.radius??6,width:e.width??7,height:e.height??22,damage:e.damage*n,color:e.color,angle:e.angle??Math.atan2(e.vy,e.vx)+Math.PI*.5,pierce:(e.pierce??0)+t,hitEnemyIds:[],life:e.life??2.2,maxLife:e.maxLife??e.life??2.2,targetId:e.targetId??null,turnRate:e.turnRate??0,trail:[]};return s.playerBullets.push(i),i}function $r(s,e,t,n,i,a=510,r="#ff9b3d"){const o=-Math.PI*.5+n,l=qr(s,e,t);return Hn(s,{kind:"missile",x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,radius:7,width:8,height:18,damage:i,color:r,angle:o+Math.PI*.5,pierce:0,life:2.6,maxLife:2.6,targetId:l?l.id:null,turnRate:6.2})}function gM(s,e){const t=s.player.weaponType;s.stats.weaponUseTime[t]+=e;const n=s.stats.weaponUseTime;let i="plasma";n.laser>n[i]&&(i="laser"),n.missile>n[i]&&(i="missile"),s.stats.dominantWeapon=i}function vM(s,e,t){const n=s.player;if(!n.alive){s.playerLaser.active=!1;return}gM(s,e);const i=Math.max(1,Math.min(hn,n.weaponLevel)),a=n.perks.fireRateMult,r=n.perks.damageMult,o=i>=hn;if(n.fireCooldown=Math.max(0,n.fireCooldown-e),ya=Math.max(0,ya-e),qs=Math.max(0,qs-e),Sa=Math.max(0,Sa-e),n.weaponType==="laser"?SM(s,i,a,r,o):(s.playerLaser.active=!1,s.playerLaser.intensity=Math.max(0,s.playerLaser.intensity-e*6),n.weaponType==="plasma"?yM(s,i,a,r,o,t):_M(s,i,a,r,o)),n.perks.extraSalvoMissiles>0&&qs<=0){qs=Math.max(.65,1.35/a);const l=Math.min(4,n.perks.extraSalvoMissiles),h=(16+i*2)*r;for(let c=0;c<l;c++){const d=l===1?0:(c/(l-1)-.5)*.9;$r(s,n.x+Math.sin(d)*24,n.y-12,d,h,500,"#ffb347")}s.pushAudio("shoot_missile",.4,_t(n.x))}MM(s,i,a,r),xM(s,e,t)}function yM(s,e,t,n,i,a){const r=s.player;if(r.fireCooldown>0)return;const o=[.18,.172,.164,.154,.145][e-1];r.fireCooldown=Math.max(.085,o/t);const l=880,h=r.x,c=r.y-30;if(e===1)Hn(s,{kind:"plasma",x:h,y:c,vx:0,vy:-l,damage:26*n,color:"#38e8ff",radius:6,width:7,height:24});else if(e===2){const d=15*n;Hn(s,{kind:"plasma",x:h-11,y:c,vx:0,vy:-l,damage:d,color:"#38e8ff",radius:6,width:7,height:24}),Hn(s,{kind:"plasma",x:h+11,y:c,vx:0,vy:-l,damage:d,color:"#38e8ff",radius:6,width:7,height:24})}else if(e===3){const d=13*n,u=[-.085,0,.085];for(const f of u)Hn(s,{kind:"plasma",x:h+Math.sin(f)*16,y:c,vx:Math.sin(f)*l,vy:-Math.cos(f)*l,damage:d,color:"#4cf0ff",radius:6,width:7,height:25})}else if(e===4){const d=11.8*n,u=[-.14,-.045,.045,.14];for(const f of u)Hn(s,{kind:"plasma",x:h+Math.sin(f)*18,y:c,vx:Math.sin(f)*l,vy:-Math.cos(f)*l,damage:d,color:"#5cf5ff",radius:6.5,width:7.5,height:26})}else{const d=11.8*n,u=18*n,f=[-.19,-.095,0,.095,.19];for(const p of f){const v=p===0;Hn(s,{kind:"plasma",x:h+Math.sin(p)*20,y:v?c-5:c,vx:Math.sin(p)*(v?l*1.08:l),vy:-Math.cos(p)*(v?l*1.08:l),damage:v?u:d,color:v?"#b8ffff":"#4cf0ff",radius:v?9:6.5,width:v?11:7.5,height:v?34:26,pierce:v?2:0})}Vl++,Vl%3===0&&i&&a.spawn(s,{kind:"glow",x:h,y:c-6,size:12,endSize:2,color:"#80ffff",alpha:.55,life:.09,additive:!0})}s.pushAudio("shoot_plasma",i?.55:.42,_t(h))}function SM(s,e,t,n,i){const a=s.player,r=s.skills.beam.active&&s.skills.beam.phase==="firing",o=s.playerLaser;if(o.active=!r,o.x=a.x,o.y=a.y-34,o.endY=0,o.width=[9,14,16,20,24][e-1],o.color=i?"#e0aaff":"#c084fc",o.intensity=r?0:1,o.overloaded=i,o.damagePerSec=[144,174,152,180,260][e-1]*n*(.7+.3*t),Sa<=0&&!r&&(Sa=.25,s.pushAudio("shoot_laser",i?.5:.38,_t(a.x))),a.fireCooldown<=0&&e>=3){const l=[.28,.28,.26,.22,.185][e-1];a.fireCooldown=Math.max(.1,l/t);const h=e===4?[-14,14]:[-20,20],c=[0,0,11.2,13.8,16.8][e-1]*n;for(const d of h)Hn(s,{kind:"laser_bolt",x:a.x+d,y:a.y-26,vx:0,vy:-1200,radius:6,width:i?6.5:5,height:i?38:30,damage:c,color:i?"#f0abfc":"#c084fc",pierce:i?3:2,life:.95,maxLife:.95})}}function _M(s,e,t,n,i){const a=s.player,r=a.x,o=a.y-28;if(a.fireCooldown<=0){const l=[.18,.172,.164,.155,.145][e-1];a.fireCooldown=Math.max(.085,l/t);const h=[18,10,11.8,10.5,13.6][e-1]*n,c=e===1?[0]:e<=3?[-11,11]:[-15,0,15];for(const d of c)Hn(s,{kind:"plasma",x:r+d,y:o,vx:d*1.1,vy:-860,damage:h,color:"#ffb74d",radius:5.5,width:6.5,height:20});s.pushAudio("shoot_plasma",.34,_t(r))}if(ya<=0){const l=[.68,.64,.48,.52,.48][e-1];ya=Math.max(.24,l/t);const h=[1,2,2,3,4][e-1],c=[30,19.5,22.5,18,20][e-1]*n;for(let d=0;d<h;d++){const f=(h===1?0:d/(h-1)-.5)*(i?1.05:.85),p=r+Math.sin(f)*24;$r(s,p,o+8,f,c,i?555:510,i?"#ff7b29":"#ff9b3d")}s.pushAudio("shoot_missile",i?.55:.42,_t(r))}}function MM(s,e,t,n){const i=s.player;if(i.wingmanUnits.length===0)return;const a=i.perks.droneFireRateMult||1,r=Math.max(.18,.48/(t*a)),o=(12.5+e*1.8)*n*(a>1?1.18:1),l=i.perks.synergies.includes("swarm_arsenal"),h=i.weaponType==="laser"?"#d8b4fe":i.weaponType==="missile"?"#ffb347":"#67f5ff";for(let c=0;c<i.wingmanUnits.length;c++){const d=i.wingmanUnits[c];if(d.fireCooldown>0)continue;d.fireCooldown=r,l&&(c+Math.floor(s.time*4))%2===0&&$r(s,d.x,d.y-12,c%2===0?-.22:.22,o*1.35,530,"#ffb347");const u=i.weaponType==="missile"?qr(s,d.x,d.y):null;Hn(s,{kind:"wingman",x:d.x,y:d.y-14,vx:0,vy:i.weaponType==="laser"?-1020:-860,radius:4.5,width:5,height:i.weaponType==="laser"?24:18,damage:o,color:h,pierce:i.weaponType==="laser"?1:0,targetId:u?u.id:null,turnRate:i.weaponType==="missile"?4:0,life:1.7,maxLife:1.7})}}function xM(s,e,t){for(let n=s.playerBullets.length-1;n>=0;n--){const i=s.playerBullets[n];if(i.life-=e,i.life<=0){s.playerBullets.splice(n,1);continue}if(i.turnRate>0){const a=qr(s,i.x,i.y,i.targetId);if(a){i.targetId=a.id;const r=Math.hypot(i.vx,i.vy)||510,o=Math.atan2(i.vy,i.vx);let h=Math.atan2(a.y-i.y,a.x-i.x)-o;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;const c=i.turnRate*e,d=o+Math.max(-c,Math.min(c,h));i.vx=Math.cos(d)*r,i.vy=Math.sin(d)*r,i.angle=d+Math.PI*.5}}i.x+=i.vx*e,i.y+=i.vy*e,(i.kind==="missile"||i.kind==="storm_laser")&&(i.trail.push({x:i.x,y:i.y}),i.trail.length>pM&&i.trail.shift(),i.kind==="missile"&&Math.random()<.22&&t.spawn(s,{kind:"trail",x:i.x,y:i.y,vx:-i.vx*.06+(Math.random()-.5)*12,vy:-i.vy*.06+(Math.random()-.5)*12,size:3.8,endSize:1,color:"#ffb74d",alpha:.45,life:.12,additive:!0})),(i.y<-80||i.y>Ce+80||i.x<-80||i.x>X+80)&&s.playerBullets.splice(n,1)}}const lf=si,hf=si,cf=Yd,bM=940,wM=410,Id=4.2,TM=8,ea=.35,Tr=3,Xl=.25,EM=180,Br=new Map;let ta=0,Yl=0,na=0,Or=!1;function AM(){Br.clear(),ta=0,Yl=0,na=0,Or=!1}function df(s,e){const t=s.player;return t.alive?e==="emp"?t.energy>=lf&&t.skillCooldowns.emp<=0:e==="storm"?t.energy>=hf&&t.skillCooldowns.storm<=0&&!s.skills.storm.active:t.energy>=cf&&t.skillCooldowns.beam<=0&&!s.skills.beam.active:!1}function Er(s,e,t){return df(s,e)?e==="emp"?(CM(s,t),!0):e==="storm"?(RM(s,t),!0):(PM(s,t),!0):!1}function CM(s,e){const t=s.player;t.energy=Math.max(0,t.energy-lf),t.skillCooldowns.emp=t.skillMaxCooldowns.emp,s.stats.skillsUsed+=1;const n=t.perks.stacks.emp_nova??0,i=s.allocId(),a={id:i,x:t.x,y:t.y,radius:26,maxRadius:wM+n*95,alpha:1,active:!0};if(s.pushAudio("skill_emp",1,_t(t.x)),s.addShake(9,.28),s.addFlash("#38e8ff",.24),Yi(28),t.perks.synergies.includes("storm_thunder")){const l=95*t.perks.damageMult;for(let h=s.enemies.length-1;h>=0;h--){const c=s.enemies[h];qi(c)&&(s.lightningArcs.push({x1:t.x,y1:t.y,x2:c.x,y2:c.y,color:"#5ce1ff",life:.24,maxLife:.24,width:3.2}),Qi(s,c,l,e,!1))}}const r=Math.max(68,t.y-72);s.spawnText(t.x,r,"⚡ EMP 电磁震荡波","#67f5ff",17,!0);const o=s.floatingTexts[s.floatingTexts.length-1]?.id??null;s.skills.empWaves.push(a),Br.set(i,{hitEnemies:new Set,clearedCount:0,bonusScore:0,lastClearedX:t.x,lastClearedY:t.y-40,summarySpawned:!1,titleTextId:o}),e.spawn(s,{kind:"ring",x:t.x,y:t.y,size:20,endSize:150,color:"#38e8ff",alpha:.85,life:.3,additive:!0})}function RM(s,e){const t=s.player;t.energy=Math.max(0,t.energy-hf),t.skillCooldowns.storm=t.skillMaxCooldowns.storm,s.stats.skillsUsed+=1,Yi([20,20,28]);const n=[];for(let i=0;i<TM;i++){const a=i<4?-1:1,r=i%4,o=a*(46+r*26),l=-12+r*20;n.push({x:t.x+o*.25,y:t.y+l*.25,offsetX:o,offsetY:l,angle:0,fireTimer:.05*i,targetId:null})}s.skills.storm={active:!0,timer:Id,duration:Id,drones:n},ta=0,s.pushAudio("skill_storm",1,_t(t.x)),s.addShake(6,.2),s.addFlash("#67f5ff",.2),s.spawnText(t.x,t.y-48,"✦ 浮游炮风暴展开","#80ffff",17,!0),e.spawn(s,{kind:"ring",x:t.x,y:t.y,size:18,endSize:110,color:"#80ffff",alpha:.8,life:.32,additive:!0})}function PM(s,e){const t=s.player;t.energy=Math.max(0,t.energy-cf),t.skillCooldowns.beam=t.skillMaxCooldowns.beam,s.stats.skillsUsed+=1,Yi([45,25,65]);const n=ea+Tr+Xl;s.skills.beam={active:!0,phase:"charge",timer:0,duration:n,x:t.x,y:t.y-28,width:12,maxWidth:EM},Or=!1,na=0,s.pushAudio("skill_beam_charge",1,_t(t.x)),s.triggerHitStop(.085),s.addShake(7,.35),s.addFlash("#e0aaff",.3),s.showBanner("轨道歼星炮 · 天罚光柱","ORBITAL JUDGMENT BEAM // FULL POWER",1.9,"#ffe074"),e.spawn(s,{kind:"ring",x:t.x,y:t.y-28,size:130,endSize:12,color:"#ffe074",alpha:.88,life:ea,additive:!0})}function LM(s,e,t){const n=s.player;n.skillCooldowns.emp=Math.max(0,n.skillCooldowns.emp-e),n.skillCooldowns.storm=Math.max(0,n.skillCooldowns.storm-e),n.skillCooldowns.beam=Math.max(0,n.skillCooldowns.beam-e),n.alive&&s.enemies.length>0&&!s.skills.beam.active&&(n.energy=Math.min(n.maxEnergy,n.energy+2.2*n.perks.energyGainMult*e)),s.input.triggerBeam&&(s.input.triggerBeam=!1,Er(s,"beam",t)),s.input.triggerEmp&&(s.input.triggerEmp=!1,Er(s,"emp",t)),s.input.triggerStorm&&(s.input.triggerStorm=!1,Er(s,"storm",t)),IM(s,e,t),kM(s,e,t),NM(s,e,t),UM(s,e)}function DM(s,e){if(e.summarySpawned||e.clearedCount<=0)return;e.summarySpawned=!0;const t=Math.min(3,Math.max(1,Math.ceil(e.clearedCount/8))),n=Math.round(e.bonusScore*.4/t),i=e.bonusScore-n*t;i>0&&(s.stats.score+=i,s.challenge&&s.stats.score>s.challenge.score&&(s.stats.challengeBeaten=!0));for(let o=0;o<t;o++){const l=t===1?0:(o/(t-1)-.5)*2;Zt(s,"score_gem",e.lastClearedX+l*24,e.lastClearedY,{value:Math.max(120,n),forceMagnet:!0,vx:l*65,vy:-55})}const a=s.player.x;let r=Math.max(106,s.player.y-34);if(e.titleTextId!==null){const o=s.floatingTexts.find(l=>l.id===e.titleTextId);if(o&&Math.abs(a-o.x)<180&&Math.abs(r-o.y)<38){const h=o.y+38;r=h<=Ce-44?h:Math.max(60,o.y-38)}}s.spawnText(a,r,`EMP 消弹 x${e.clearedCount} +${e.bonusScore}`,"#34f59a",17,!0)}function IM(s,e,t){const n=s.skills.empWaves;if(n.length===0)return;const i=s.player.perks.empConvertBonus,a=s.player.perks.stacks.emp_nova??0,r=130*s.player.perks.damageMult*(1+a*.25);for(let o=n.length-1;o>=0;o--){const l=n[o];l.radius+=bM*e,l.alpha=Math.max(0,1-l.radius/l.maxRadius);const h=Br.get(l.id),c=l.radius*l.radius;let d=0;for(let u=s.enemyBullets.length-1;u>=0;u--){const f=s.enemyBullets[u],p=f.x-l.x,v=f.y-l.y;if(p*p+v*v<=c){s.enemyBullets.splice(u,1),s.stats.bulletsCleared+=1,d<14&&(t.spawnBulletClearBurst(s,f.x,f.y,"#67f5ff"),d++);const g=Math.round(150*i);h?(h.clearedCount+=1,h.bonusScore+=g,h.lastClearedX=f.x,h.lastClearedY=f.y):s.stats.score+=g,i>1&&(s.player.energy=Math.min(s.player.maxEnergy,s.player.energy+3.2*(i-1)*s.player.perks.energyGainMult))}}if(h){const u=s.enemies.slice();for(let f=0;f<u.length;f++){const p=u[f];if(!qi(p)||h.hitEnemies.has(p.id))continue;const v=p.x-l.x,g=p.y-l.y,m=l.radius+p.radius;v*v+g*g<=m*m&&(h.hitEnemies.add(p.id),s.lightningArcs.push({x1:l.x,y1:l.y,x2:p.x,y2:p.y,color:"#67f5ff",life:.16,maxLife:.16,width:2.6}),t.spawnHitSpark(s,p.x,p.y,"#67f5ff",4),Qi(s,p,r,t,!1))}}l.radius>=l.maxRadius&&(h&&DM(s,h),l.active=!1,Br.delete(l.id),n.splice(o,1))}}function kM(s,e,t){const n=s.skills.storm;if(!n.active)return;if(n.timer-=e,n.timer<=0||!s.player.alive){n.active=!1,n.timer=0,n.drones=[];return}const i=s.player,a=i.perks.damageMult,r=1-Math.exp(-15*e);for(let o=0;o<n.drones.length;o++){const l=n.drones[o],h=Math.sin(s.time*7+o*.9)*6,c=i.x+l.offsetX,d=i.y+l.offsetY+h;l.x+=(c-l.x)*r,l.y+=(d-l.y)*r;const u=qr(s,l.x,l.y,l.targetId);if(u?(l.targetId=u.id,l.angle=Math.atan2(u.y-l.y,u.x-l.x)+Math.PI*.5):(l.targetId=null,l.angle=0),l.fireTimer-=e,l.fireTimer<=0){l.fireTimer=.29,Yl++;const f=u?Math.atan2(u.y-l.y,u.x-l.x):-Math.PI*.5;Yl%4===0?$r(s,l.x,l.y-6,f+Math.PI*.5,19*a,590,"#67f5ff"):s.playerBullets.push({id:s.allocId(),kind:"storm_laser",x:l.x,y:l.y-6,vx:Math.cos(f)*1100,vy:Math.sin(f)*1100,radius:5.5,width:5.5,height:24,damage:13*a,color:"#67f5ff",angle:f+Math.PI*.5,pierce:1,hitEnemyIds:[],life:1.3,maxLife:1.3,targetId:u?u.id:null,turnRate:2,trail:[]})}}if(ta-=e,ta<=0&&s.enemyBullets.length>0){ta=.18;let o=0;const l=12544;for(let h=s.enemyBullets.length-1;h>=0&&o<2;h--){const c=s.enemyBullets[h],d=c.x-i.x,u=c.y-i.y;d*d+u*u<=l&&(s.enemyBullets.splice(h,1),s.stats.bulletsCleared+=1,s.stats.score+=60,t.spawnBulletClearBurst(s,c.x,c.y,"#80ffff"),o++)}}}function NM(s,e,t){const n=s.skills.beam;if(!n.active)return;const i=s.player;if(!i.alive){n.active=!1;return}if(n.timer+=e,n.x=i.x,n.y=i.y-26,n.timer<ea){n.phase="charge";const l=n.timer/ea;if(n.width=10+l*24,Math.random()<.65){const h=Math.random()*Math.PI*2,c=40+(1-l)*55;t.spawn(s,{kind:"spark",x:n.x+Math.cos(h)*c,y:n.y+Math.sin(h)*c,vx:-Math.cos(h)*190,vy:-Math.sin(h)*190,size:4.5,endSize:1,color:"#ffe074",alpha:.85,life:.16,additive:!0})}return}const a=n.timer-ea;if(a<Tr){n.phase="firing";const l=Math.sin(s.time*42)*10,h=Math.min(1,a/.12);if(n.width=n.maxWidth*h+l,!Or)Or=!0,s.pushAudio("skill_beam_fire",1,_t(n.x)),s.addFlash("#ffffff",.42),s.addShake(15,.6);else{const v=Math.max(4,10*(1-a/Tr));s.addShake(v,.12)}const c=n.width*.56;for(let v=s.enemyBullets.length-1;v>=0;v--){const g=s.enemyBullets[v];g.y<=n.y+28&&Math.abs(g.x-n.x)<=c&&(s.enemyBullets.splice(v,1),s.stats.bulletsCleared+=1,s.stats.score+=120,t.spawnBulletClearBurst(s,g.x,g.y,"#ffe074"))}const d=i.perks.damageMult,u=Math.min(1.15,d),f=Math.min(1.2,d),p=v=>v.isBoss?2200*u*e:v.isMidBoss?1150*f*e:1200*d*e;of(s,n.x,c,n.y+12,p,t,"#ffe074",!0),na-=e,na<=0&&(na=.045,t.spawnHitSpark(s,n.x+(Math.random()-.5)*n.width*.7,n.y-Math.random()*20,"#ffe074",2));return}const r=a-Tr;n.phase="fade";const o=Math.max(0,1-r/Xl);n.width=n.maxWidth*o,r>=Xl&&(n.active=!1,n.width=0,n.timer=0,n.phase="charge")}function UM(s,e){const t=s.skills.bulletTime;if(t.cooldown>0&&(t.cooldown=Math.max(0,t.cooldown-e)),!!t.active)if(t.timer-=e,t.timer<=0)t.active=!1,t.timer=0,s.screen.slowMoScale=1,s.screen.vignetteAlpha=0;else{s.screen.slowMoScale=t.timeScale;const n=Math.min(1,t.timer/.45);s.screen.vignetteColor="#38bdf8",s.screen.vignetteAlpha=.4*n}}class FM{lastParticles=null;reset(e){C_(),mM(),q_(),AM(),aM(),e.playerBullets.length=0,e.enemyBullets.length=0,e.pickups.length=0,e.playerLaser.active=!1,e.playerLaser.intensity=0,e.skills.empWaves.length=0,e.skills.storm={active:!1,timer:0,duration:4.2,drones:[]},e.skills.beam={active:!1,phase:"charge",timer:0,duration:3.6,x:e.player.x,y:e.player.y-26,width:0,maxWidth:180},e.skills.bulletTime={active:!1,timer:0,duration:2,timeScale:.3,cooldown:0},e.screen.slowMoScale=1,Aa(e)}update(e,t,n){if(this.lastParticles=n,e.phase!=="playing")return;const i=e.unscaledDt>0?e.unscaledDt:t;P_(e,i,n),LM(e,i,n),vM(e,i,n),hM(e,i),cM(e,i,n),j_(e,i,n)}applyUpgradeChoice(e,t){Z_(e,t,this.lastParticles??void 0)}rollUpgradeChoices(e,t=3){return J_(e,t)}clearAllEnemyBullets(e,t,n=!0){return rf(e,t,n)}triggerSkill(e,t,n){return Er(e,t,n)}canTriggerSkill(e,t){return df(e,t)}}const kd=8,BM=new Set(["ui_click","upgrade_open","upgrade_pick","warning_siren","victory_fanfare","gameover_jingle","skill_emp","skill_storm","skill_beam_charge"]);let cr=null;function OM(){if(cr)return cr;const s=8e3,t=4e3,n=new ArrayBuffer(44+t),i=new DataView(n),a=(l,h)=>{for(let c=0;c<h.length;c++)i.setUint8(l+c,h.charCodeAt(c))};a(0,"RIFF"),i.setUint32(4,36+t,!0),a(8,"WAVE"),a(12,"fmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,1,!0),i.setUint32(24,s,!0),i.setUint32(28,s,!0),i.setUint16(32,1,!0),i.setUint16(34,8,!0),a(36,"data"),i.setUint32(40,t,!0),new Uint8Array(n,44).fill(128);const r=new Uint8Array(n);let o="";for(let l=0;l<r.length;l++)o+=String.fromCharCode(r[l]);return cr=`data:audio/wav;base64,${btoa(o)}`,cr}function GM(){return typeof navigator>"u"?null:navigator.audioSession??null}function zM(){if(typeof window>"u")return null;const s=window;return s.AudioContext??s.webkitAudioContext??null}function ps(s,e,t){return Math.max(e,Math.min(t,s))}function dr(s){return 440*Math.pow(2,(s-69)/12)}const HM={shoot_plasma:.052,shoot_laser:.095,shoot_missile:.09,hit_enemy:.036,graze:.045,pickup_gem:.04,kill_small:.045},WM=[45,45,45,45,41,41,41,41,48,48,48,48,43,43,43,43],VM=[69,72,76,81,76,72,76,79,69,72,76,81,79,76,72,76,65,69,72,77,72,69,72,76,65,69,72,77,76,72,69,72,67,72,76,79,76,72,76,81,67,72,76,79,81,79,76,72,67,71,74,79,74,71,74,76,67,71,74,79,76,74,71,69],XM=[40,40,40,43,36,36,36,38,38,38,38,40,35,35,38,42],YM=[64,67,71,76,71,67,74,71,64,67,71,79,76,71,67,71,60,64,67,72,67,64,71,67,60,64,67,76,72,67,64,67,62,66,69,74,69,66,72,69,62,66,69,78,74,69,66,69,63,66,71,75,71,66,71,75,63,66,71,78,75,71,66,63],qM=[76,null,null,79,null,76,null,74,76,null,null,83,null,81,79,null,72,null,null,76,null,72,null,71,72,null,74,null,76,null,74,null,74,null,null,78,null,74,null,72,74,null,null,81,null,79,78,null,75,null,78,null,83,null,81,null,79,null,78,null,75,null,null,null];class $M{ac=null;masterGain=null;sfxGain=null;sfxFilter=null;bgmGain=null;bgmFilter=null;noiseBuffer=null;muted=!1;bgmVolume=.5;sfxVolume=.75;audioSessionBound=!1;silentAudio=null;keepAliveWanted=!0;pageHidden=!1;pendingUiEvents=[];stateChangeListeners=[];bgmRunning=!1;bgmMode="cruise";nextStepTime=0;stepIndex=0;currentBgmTargetGain=0;currentBulletTime=!1;lastPlayedAt={};gemStreak=0;lastGemAt=0;grazeStreak=0;lastGrazeAt=0;constructor(e=!1){this.muted=e}configureAudioSession(){const e=GM();if(e)try{e.type!=="playback"&&(e.type="playback"),!this.audioSessionBound&&typeof e.addEventListener=="function"&&(this.audioSessionBound=!0,e.addEventListener("statechange",()=>{e.state==="active"&&!this.pageHidden&&this.unlock()}))}catch{}}ensureSilentKeepAlive(){if(typeof document>"u"||typeof Audio>"u")return null;if(!this.silentAudio)try{const e=new Audio;e.src=OM(),e.loop=!0,e.preload="auto",e.volume=1,e.setAttribute("playsinline",""),e.setAttribute("webkit-playsinline",""),this.silentAudio=e}catch{return null}return this.silentAudio}syncSilentKeepAlive(e=!1){if(!(this.keepAliveWanted&&!this.muted&&!this.pageHidden)){if(this.silentAudio&&!this.silentAudio.paused)try{this.silentAudio.pause()}catch{}return}const n=e?this.ensureSilentKeepAlive():this.silentAudio;if(!(!n||!n.paused))try{const i=n.play();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}}notifyStateChange(){for(let e=0;e<this.stateChangeListeners.length;e++)this.stateChangeListeners[e]()}flushPendingUiEvents(){if(!this.ac||this.ac.state!=="running"||this.pendingUiEvents.length===0)return;const e=this.pendingUiEvents.splice(0,this.pendingUiEvents.length);if(!this.muted)for(let t=0;t<e.length;t++)this.playEvent(e[t])}onStateChange(e){this.stateChangeListeners.push(e)}onVisibilityChange(e){this.pageHidden=e,e?this.syncSilentKeepAlive(!1):(this.unlock(),this.syncSilentKeepAlive(!1))}isRunning(){return!!(this.ac&&this.ac.state==="running")}unlock(){this.configureAudioSession(),this.syncSilentKeepAlive(!0);const e=zM();if(e){if(!this.ac)try{const t=new e,n=t.createDynamicsCompressor();n.threshold.value=-14,n.knee.value=18,n.ratio.value=6,n.attack.value=.004,n.release.value=.16;const i=t.createGain();i.gain.value=this.muted?0:.92;const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=18e3,a.Q.value=.8;const r=t.createGain();r.gain.value=this.sfxVolume;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=14e3,o.Q.value=.9;const l=t.createGain();l.gain.value=0,r.connect(a),a.connect(i),l.connect(o),o.connect(i),i.connect(n),n.connect(t.destination),this.ac=t,this.masterGain=i,this.sfxGain=r,this.sfxFilter=a,this.bgmGain=l,this.bgmFilter=o,this.noiseBuffer=this.buildNoiseBuffer(t),t.onstatechange=()=>{t.state==="running"&&this.flushPendingUiEvents(),this.notifyStateChange()}}catch{return}this.ac.state!=="running"&&this.ac.state!=="closed"?this.ac.resume().then(()=>{this.ac&&this.ac.state==="running"&&(this.flushPendingUiEvents(),this.notifyStateChange())}).catch(()=>{}):this.ac.state==="running"&&this.flushPendingUiEvents()}}setMuted(e){if(this.muted=e,this.syncSilentKeepAlive(!1),!this.ac||!this.masterGain)return;const t=this.ac.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(e?0:.92,t,.03)}isMuted(){return this.muted}getState(){return this.ac?this.ac.state:"uninitialized"}setVolumes(e,t){this.bgmVolume=ps(e,0,1),this.sfxVolume=ps(t,0,1),this.ac&&this.sfxGain&&this.sfxGain.gain.setTargetAtTime(this.sfxVolume,this.ac.currentTime,.03)}stopBgm(){if(this.bgmRunning=!1,this.currentBgmTargetGain=0,this.ac&&this.bgmGain){const e=this.ac.currentTime;this.bgmGain.gain.cancelScheduledValues(e),this.bgmGain.gain.setTargetAtTime(0,e,.14)}}update(e){e.settings.muted!==this.muted&&this.setMuted(e.settings.muted),(Math.abs(e.settings.bgmVolume-this.bgmVolume)>.01||Math.abs(e.settings.sfxVolume-this.sfxVolume)>.01)&&this.setVolumes(e.settings.bgmVolume,e.settings.sfxVolume);const t=e.phase!=="paused";t!==this.keepAliveWanted&&(this.keepAliveWanted=t,this.syncSilentKeepAlive(!1));const n=e.audioQueue.length>0?e.audioQueue.splice(0,e.audioQueue.length):[];if(!this.ac||this.ac.state!=="running"){if(n.length>0){for(let a=0;a<n.length;a++)BM.has(n[a].type)&&this.pendingUiEvents.push(n[a]);this.pendingUiEvents.length>kd&&this.pendingUiEvents.splice(0,this.pendingUiEvents.length-kd)}return}if(this.flushPendingUiEvents(),!this.muted)for(const a of n)this.playEvent(a);const i=e.phase==="playing"&&e.skills.bulletTime.active;if(i!==this.currentBulletTime){this.currentBulletTime=i;const a=this.ac.currentTime;this.sfxFilter&&(this.sfxFilter.frequency.cancelScheduledValues(a),this.sfxFilter.frequency.setTargetAtTime(i?760:18e3,a,i?.06:.14)),this.bgmFilter&&(this.bgmFilter.frequency.cancelScheduledValues(a),this.bgmFilter.frequency.setTargetAtTime(i?540:14e3,a,i?.06:.16))}this.updateBgm(e)}updateBgm(e){if(!this.ac||!this.bgmGain||!this.bgmFilter)return;if(!(e.phase==="playing"||e.phase==="paused"||e.phase==="upgrade")){this.bgmRunning&&this.stopBgm();return}const n=e.enemies.some(f=>f.isMidBoss||f.isBoss),i=e.boss.active||n?"boss":"cruise";this.bgmMode=i;const a=this.ac.currentTime,r=e.phase==="paused"||e.phase==="upgrade",o=ps(e.enemies.length*.055+e.enemyBullets.length*.012+Math.min(.28,e.stats.combo*.008)+(i==="boss"?.35:0),0,1),l=i==="boss"?.5+o*.14:.38+o*.16,h=this.muted?0:this.bgmVolume*(r?.2:l);if(Math.abs(h-this.currentBgmTargetGain)>.005&&(this.currentBgmTargetGain=h,this.bgmGain.gain.setTargetAtTime(h,a,.12)),!this.currentBulletTime){const f=r?1300:i==="boss"?13500+o*3500:8200+o*5800;this.bgmFilter.frequency.setTargetAtTime(f,a,.15)}this.bgmRunning||(this.bgmRunning=!0,this.nextStepTime=a+.06,this.stepIndex=0),this.nextStepTime<a-.35&&(this.nextStepTime=a+.04);const d=60/(this.bgmMode==="boss"?136:122)/4,u=.13;for(;this.nextStepTime<a+u;)!this.muted&&this.currentBgmTargetGain>.002&&this.scheduleBgmStep(this.stepIndex,this.nextStepTime,d),this.nextStepTime+=d,this.stepIndex=(this.stepIndex+1)%64}scheduleBgmStep(e,t,n){const i=this.bgmMode==="boss",a=e%16,r=Math.floor(e/4)%16;if(i||e%2===0){const u=i?XM[r]:WM[r],f=e%4===2?12:0,p=dr(u+f);this.scheduleBassNote(t,p,n*(i?.92:1.7),i?.28:.24)}const o=i?YM[e]:VM[e],l=e%2===0?-.22:.22;if(this.scheduleArpNote(t,dr(o),n*1.15,i?.11:.105,l),i){const u=qM[e];u!==null&&this.scheduleLeadNote(t,dr(u),n*2.4,.125)}(i?a===0||a===4||a===8||a===10||a===12:a===0||a===8||e>=32&&a===10)&&this.scheduleKick(t,i?.34:.25),(a===4||a===12)&&this.scheduleSnare(t,i?.16:.1),(i?e%2===1||a===14:e%4===2)&&this.scheduleHat(t,i?.055:.036)}scheduleBassNote(e,t,n,i){if(!this.ac||!this.bgmGain)return;const a=this.ac.createOscillator(),r=this.ac.createBiquadFilter(),o=this.ac.createGain();a.type="sawtooth",a.frequency.setValueAtTime(t,e),r.type="lowpass",r.frequency.setValueAtTime(t*4.5,e),r.frequency.exponentialRampToValueAtTime(Math.max(180,t*1.6),e+n),r.Q.value=1.6,o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+.012),o.gain.exponentialRampToValueAtTime(8e-4,e+n),a.connect(r),r.connect(o),o.connect(this.bgmGain),a.start(e),a.stop(e+n+.02)}scheduleArpNote(e,t,n,i,a){if(!this.ac||!this.bgmGain)return;const r=this.ac.createOscillator(),o=this.ac.createGain();r.type="triangle",r.frequency.setValueAtTime(t,e),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+.008),o.gain.exponentialRampToValueAtTime(6e-4,e+n),r.connect(o),this.connectWithPan(o,this.bgmGain,a),r.start(e),r.stop(e+n+.02)}scheduleLeadNote(e,t,n,i){if(!this.ac||!this.bgmGain)return;const a=this.ac.createOscillator(),r=this.ac.createBiquadFilter(),o=this.ac.createGain();a.type="square",a.frequency.setValueAtTime(t,e),r.type="lowpass",r.frequency.setValueAtTime(2400,e),r.Q.value=1.2,o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(i,e+.016),o.gain.exponentialRampToValueAtTime(8e-4,e+n),a.connect(r),r.connect(o),o.connect(this.bgmGain),a.start(e),a.stop(e+n+.02)}scheduleKick(e,t){if(!this.ac||!this.bgmGain)return;const n=this.ac.createOscillator(),i=this.ac.createGain();n.type="sine",n.frequency.setValueAtTime(132,e),n.frequency.exponentialRampToValueAtTime(42,e+.11),i.gain.setValueAtTime(t,e),i.gain.exponentialRampToValueAtTime(8e-4,e+.15),n.connect(i),i.connect(this.bgmGain),n.start(e),n.stop(e+.16)}scheduleSnare(e,t){if(!this.ac||!this.bgmGain||!this.noiseBuffer)return;const n=this.ac.createBufferSource();n.buffer=this.noiseBuffer;const i=this.ac.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(1950,e),i.Q.value=.9;const a=this.ac.createGain();a.gain.setValueAtTime(t,e),a.gain.exponentialRampToValueAtTime(8e-4,e+.11),n.connect(i),i.connect(a),a.connect(this.bgmGain),n.start(e),n.stop(e+.12)}scheduleHat(e,t){if(!this.ac||!this.bgmGain||!this.noiseBuffer)return;const n=this.ac.createBufferSource();n.buffer=this.noiseBuffer;const i=this.ac.createBiquadFilter();i.type="highpass",i.frequency.setValueAtTime(7200,e);const a=this.ac.createGain();a.gain.setValueAtTime(t,e),a.gain.exponentialRampToValueAtTime(6e-4,e+.045),n.connect(i),i.connect(a),a.connect(this.bgmGain),n.start(e),n.stop(e+.05)}playEvent(e){if(!this.ac||!this.sfxGain)return;const t=this.ac.currentTime,n=HM[e.type];if(n!==void 0){const r=this.lastPlayedAt[e.type]??-10;if(t-r<n)return}this.lastPlayedAt[e.type]=t;const i=ps(e.intensity??1,.2,1.5),a=ps(e.pan??0,-.85,.85);switch(e.type){case"shoot_plasma":this.sfxShootPlasma(t,i,a);break;case"shoot_laser":this.sfxShootLaser(t,i,a);break;case"shoot_missile":this.sfxShootMissile(t,i,a);break;case"hit_enemy":this.sfxHitEnemy(t,i,a);break;case"kill_small":this.sfxKillSmall(t,i,a);break;case"kill_elite":this.sfxKillElite(t,i,a);break;case"kill_boss":this.sfxKillBoss(t,i);break;case"turret_break":this.sfxTurretBreak(t,i,a);break;case"player_hit":this.sfxPlayerHit(t,i);break;case"shield_break":this.sfxShieldBreak(t);break;case"shield_recharge":this.sfxShieldRecharge(t);break;case"graze":this.sfxGraze(t,a);break;case"pickup_gem":this.sfxPickupGem(t,a);break;case"pickup_power":this.sfxPickupPower(t);break;case"pickup_heal":this.sfxPickupHeal(t);break;case"skill_emp":this.sfxSkillEmp(t);break;case"skill_storm":this.sfxSkillStorm(t);break;case"skill_beam_charge":this.sfxSkillBeamCharge(t);break;case"skill_beam_fire":this.sfxSkillBeamFire(t);break;case"bullet_time":this.sfxBulletTime(t);break;case"warning_siren":this.sfxWarningSiren(t);break;case"upgrade_open":this.sfxUpgradeOpen(t);break;case"upgrade_pick":this.sfxUpgradePick(t);break;case"victory_fanfare":this.sfxVictoryFanfare(t);break;case"gameover_jingle":this.sfxGameOverJingle(t);break;case"ui_click":this.sfxUiClick(t);break}}jitter(e=.06){return 1+(Math.random()*2-1)*e}sfxShootPlasma(e,t,n){const i=this.jitter(.07);this.playTone(e,"triangle",940*i,250*i,.065,.14*t,n),this.playTone(e,"square",1420*i,520*i,.04,.055*t,n)}sfxShootLaser(e,t,n){if(!this.ac||!this.sfxGain)return;const i=this.jitter(.035),a=this.ac.createOscillator(),r=this.ac.createOscillator(),o=this.ac.createGain(),l=this.ac.createBiquadFilter(),h=this.ac.createGain();a.type="sawtooth",a.frequency.setValueAtTime(340*i,e),a.frequency.linearRampToValueAtTime(420*i,e+.11),r.type="sine",r.frequency.setValueAtTime(42,e),o.gain.setValueAtTime(28,e),r.connect(o),o.connect(a.frequency),l.type="bandpass",l.frequency.setValueAtTime(1150*i,e),l.Q.value=2.4,h.gain.setValueAtTime(.001,e),h.gain.linearRampToValueAtTime(.14*t,e+.015),h.gain.exponentialRampToValueAtTime(.001,e+.125),a.connect(l),l.connect(h),this.connectWithPan(h,this.sfxGain,n),a.start(e),r.start(e),a.stop(e+.13),r.stop(e+.13)}sfxShootMissile(e,t,n){const i=this.jitter(.06);this.playNoise(e,.14,.12*t,"bandpass",1500*i,1.1,n),this.playTone(e,"sawtooth",220*i,560*i,.12,.09*t,n)}sfxHitEnemy(e,t,n){const i=this.jitter(.1);this.playTone(e,"triangle",1750*i,780*i,.032,.09*t,n),this.playTone(e,"sine",2680*i,1420*i,.022,.045*t,n),this.playNoise(e,.034,.085*t,"bandpass",3600*i,1.4,n)}sfxKillSmall(e,t,n){const i=this.jitter(.08);this.playTone(e,"sine",195*i,42,.19,.27*t,n),this.playNoise(e,.17,.19*t,"bandpass",920*i,.7,n),this.playNoise(e+.015,.11,.09*t,"highpass",2800*i,.9,n)}sfxKillElite(e,t,n){const i=this.jitter(.05);this.playTone(e,"sine",165*i,32,.44,.38*t,n),this.playTone(e+.03,"sawtooth",260*i,52,.3,.17*t,n),this.playNoise(e,.4,.28*t,"lowpass",1850,.9,n),this.playNoise(e+.06,.24,.18*t,"bandpass",2400*i,1.4,n),this.playNoise(e,.14,.11*t,"highpass",4200*i,1.1,n)}sfxKillBoss(e,t){const n=[0,.14,.3,.52];for(let i=0;i<n.length;i++){const a=e+n[i],r=i===n.length-1?1.25:.85;this.playTone(a,"sine",140-i*12,28,.55*r,.38*t,i%2===0?-.25:.25),this.playNoise(a,.52*r,.28*t,"lowpass",1650-i*180,.8,0)}this.playTone(e+.52,"sawtooth",220,40,.85,.18*t,0)}sfxTurretBreak(e,t,n){const i=this.jitter(.06);this.playTone(e,"sine",170*i,38,.34,.32*t,n),this.playTone(e,"square",640*i,130,.16,.12*t,n),this.playNoise(e,.28,.24*t,"bandpass",1350*i,.8,n)}sfxPlayerHit(e,t){this.playTone(e,"sawtooth",280,58,.26,.28*t,0),this.playTone(e,"sine",135,36,.3,.32*t,0),this.playNoise(e,.2,.2*t,"lowpass",1200,1,0)}sfxShieldBreak(e){[1680,2120,1290,2540,940].forEach((n,i)=>{this.playTone(e+i*.022,"triangle",n,n*.42,.13,.12,(i-2)*.22)}),this.playTone(e,"sine",420,72,.32,.24,0),this.playNoise(e,.18,.16,"highpass",2600,1.2,0)}sfxShieldRecharge(e){this.playTone(e,"sine",523.25,659.25,.18,.16,-.15),this.playTone(e+.07,"triangle",783.99,1046.5,.24,.15,.15)}sfxGraze(e,t){e-this.lastGrazeAt<.7?this.grazeStreak=Math.min(8,this.grazeStreak+1):this.grazeStreak=0,this.lastGrazeAt=e;const n=1+this.grazeStreak*.045,i=this.jitter(.03);this.playTone(e,"sine",1860*n*i,2580*n*i,.055,.12,t),this.playTone(e,"triangle",2790*n*i,3420*n*i,.04,.06,t)}sfxPickupGem(e,t){e-this.lastGemAt<.55?this.gemStreak=Math.min(9,this.gemStreak+1):this.gemStreak=0,this.lastGemAt=e;const i=dr(72+[0,2,4,7,9,12,14,16,19,21][this.gemStreak]);this.playTone(e,"sine",i,i*1.18,.085,.125,t),this.playTone(e+.015,"triangle",i*2,i*2.04,.06,.045,t),this.playNoise(e,.03,.028,"highpass",6200,1.2,t)}sfxPickupPower(e){[523.25,659.25,783.99,1046.5].forEach((n,i)=>{this.playTone(e+i*.045,"triangle",n,n*1.02,.16,.15,(i-1.5)*.16)}),this.playNoise(e,.18,.055,"bandpass",4800,1.6,0)}sfxPickupHeal(e){[440,554.37,659.25,880].forEach((n,i)=>{this.playTone(e+i*.06,"sine",n,n,.22,.16,0)})}sfxSkillEmp(e){this.playTone(e,"sine",300,34,.65,.44,0),this.playTone(e,"sawtooth",180,42,.48,.19,0),this.playNoise(e,.48,.24,"bandpass",880,1.3,0),this.playNoise(e+.03,.26,.13,"highpass",3800,1,0),this.playTone(e+.08,"triangle",1180,320,.34,.14,-.2),this.playTone(e+.1,"triangle",1240,340,.34,.14,.2)}sfxSkillStorm(e){[480,640,860,1280].forEach((n,i)=>{this.playTone(e+i*.048,"square",n,n*1.12,.11,.11,i%2===0?-.35:.35)}),this.playTone(e+.18,"triangle",960,1440,.22,.14,0)}sfxSkillBeamCharge(e){this.playTone(e,"sawtooth",110,880,.68,.19,-.15),this.playTone(e,"sawtooth",112.5,892,.68,.19,.15),this.playTone(e,"sine",75,440,.68,.26,0),this.playNoise(e+.12,.56,.14,"bandpass",2100,2.2,0)}sfxSkillBeamFire(e){this.playTone(e,"sine",160,44,1.45,.42,0),this.playTone(e,"sawtooth",110,82,1.35,.22,-.22),this.playTone(e,"sawtooth",111.5,83.5,1.35,.22,.22),this.playNoise(e,1.4,.28,"lowpass",2400,.7,0),this.playTone(e,"triangle",960,320,.45,.16,0)}sfxBulletTime(e){this.playTone(e,"sine",420,62,.45,.28,0),this.playTone(e,"triangle",680,120,.38,.14,0)}sfxWarningSiren(e){for(let t=0;t<2;t++){const n=e+t*.42;this.playTone(n,"sawtooth",620,860,.19,.16,-.2),this.playTone(n+.2,"sawtooth",860,560,.19,.15,.2)}}sfxUpgradeOpen(e){this.playTone(e,"sine",392,523.25,.22,.14,-.2),this.playTone(e+.05,"triangle",587.33,783.99,.26,.14,.2)}sfxUpgradePick(e){[523.25,659.25,783.99,1046.5,1318.5].forEach((n,i)=>{this.playTone(e+i*.035,"triangle",n,n*1.01,.24,.14,(i-2)*.15)})}sfxVictoryFanfare(e){const t=[{time:0,freq:523.25,dur:.16},{time:.14,freq:659.25,dur:.16},{time:.28,freq:783.99,dur:.18},{time:.46,freq:1046.5,dur:.56}];for(const n of t)this.playTone(e+n.time,"triangle",n.freq,n.freq,n.dur,.19,-.15),this.playTone(e+n.time,"sawtooth",n.freq*.5,n.freq*.5,n.dur,.1,.15);this.playTone(e+.46,"sine",1318.5,1318.5,.62,.14,.25),this.playTone(e+.46,"sine",1567.98,1567.98,.68,.12,-.25)}sfxGameOverJingle(e){[440,392,349.23,329.63].forEach((n,i)=>{this.playTone(e+i*.17,"triangle",n,n*.96,.28,.16,0),this.playTone(e+i*.17,"sine",n*.5,n*.48,.3,.12,0)})}sfxUiClick(e){this.playTone(e,"triangle",680,960,.042,.11,0)}playTone(e,t,n,i,a,r,o){if(!this.ac||!this.sfxGain)return;const l=this.ac.createOscillator(),h=this.ac.createGain();l.type=t,l.frequency.setValueAtTime(Math.max(20,n),e),Math.abs(i-n)>.5&&l.frequency.exponentialRampToValueAtTime(Math.max(20,i),e+a),h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(r,e+Math.min(.012,a*.25)),h.gain.exponentialRampToValueAtTime(7e-4,e+a),l.connect(h),this.connectWithPan(h,this.sfxGain,o),l.start(e),l.stop(e+a+.02)}playNoise(e,t,n,i,a,r,o){if(!this.ac||!this.sfxGain||!this.noiseBuffer)return;const l=this.ac.createBufferSource();l.buffer=this.noiseBuffer;const h=this.ac.createBiquadFilter();h.type=i,h.frequency.setValueAtTime(a,e),h.Q.value=r;const c=this.ac.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(n,e+Math.min(.01,t*.2)),c.gain.exponentialRampToValueAtTime(7e-4,e+t),l.connect(h),h.connect(c),this.connectWithPan(c,this.sfxGain,o),l.start(e),l.stop(e+t+.02)}connectWithPan(e,t,n){if(!this.ac||Math.abs(n)<.02||typeof this.ac.createStereoPanner!="function"){e.connect(t);return}const i=this.ac.createStereoPanner();i.pan.value=ps(n,-.85,.85),e.connect(i),i.connect(t)}buildNoiseBuffer(e){const t=Math.floor(e.sampleRate*1.5),n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0);for(let a=0;a<t;a++)i[a]=Math.random()*2-1;return n}}const Gi={mute:{x:430,y:10,w:38,h:32},pause:{x:492,y:10,w:38,h:32},skills:{emp:{x:16,y:874,w:62,h:64},storm:{x:88,y:874,w:62,h:64},beam:{x:160,y:874,w:62,h:64}}},we={slateGlass:"rgba(6, 11, 20, 0.44)",slateGlassStrong:"rgba(7, 13, 24, 0.64)",slateDial:"rgba(6, 11, 20, 0.42)",slateDialReady:"rgba(10, 20, 34, 0.6)",titanium:"#eef5fb",steelText:"#8ea7c4",mutedText:"rgba(142, 167, 196, 0.72)",hairline:"rgba(130, 184, 224, 0.24)",hairlineCyan:"rgba(86, 220, 248, 0.36)",cyan:"#56dcf8",emerald:"#42e6ad",amber:"#f4b942",amberBright:"#ffe08a",crimson:"#ff526c",violet:"#b48cff"},KM=[{type:"emp",name:"EMP",keyHint:"Q/左键",cost:si,color:we.cyan},{type:"storm",name:"浮游炮",keyHint:"E/右键",cost:si*2,color:we.violet},{type:"beam",name:"歼星炮",keyHint:"空格",cost:si*3,color:we.amber}],JM={plasma:{name:"等离子双束",shortTag:"PLASMA",color:we.cyan,line:"rgba(86, 220, 248, 0.42)"},laser:{name:"极光激光",shortTag:"AURORA",color:we.violet,line:"rgba(180, 140, 255, 0.44)"},missile:{name:"蜂群导弹",shortTag:"SWARM",color:we.amber,line:"rgba(244, 185, 66, 0.46)"}},_a=52,Gr=_a*.5,uf=21.5,Ho=22,Nd=132,ql=166,Wo=(X-ql)*.5,Rh=X-40,ur=(X-Rh)*.5+10,Ud=Rh-20;function Gt(s,e,t){return Math.max(e,Math.min(t,s))}function ZM(s){return Math.max(0,Math.floor(s)).toLocaleString("en-US")}function Dn(s,e,t,n,i,a=7){const r=Math.min(a,n*.45,i*.45);s.beginPath(),s.moveTo(e+r,t),s.lineTo(e+n,t),s.lineTo(e+n,t+i-r),s.lineTo(e+n-r,t+i),s.lineTo(e,t+i),s.lineTo(e,t+r),s.closePath()}function Vo(s,e,t,n,i,a,r,o){s.strokeStyle=o,s.lineWidth=1,s.beginPath(),s.moveTo(e,t+a+r*.5),s.lineTo(e,t+a),s.lineTo(e+a,t),s.lineTo(e+a+r*.65,t),s.moveTo(e+n-r,t),s.lineTo(e+n,t),s.lineTo(e+n,t+r),s.moveTo(e,t+i-r),s.lineTo(e,t+i),s.lineTo(e+r,t+i),s.moveTo(e+n,t+i-a-r*.5),s.lineTo(e+n,t+i-a),s.lineTo(e+n-a,t+i),s.lineTo(e+n-a-r*.65,t+i),s.stroke()}function Xo(s,e,t,n,i,a,r=0){const l=(r%8+8)%8,h=e+n;s.strokeStyle=a,s.lineWidth=1.5,s.beginPath();for(let c=e+l;c<h+i+8;c+=8){const d=Math.max(e,c-i),u=Math.min(h,c);d<u&&(s.moveTo(d,c+t-d),s.lineTo(u,c+t-u))}s.stroke()}function Fd(s){if(typeof document>"u")return null;const e=2,t=document.createElement("canvas");t.width=_a*e,t.height=_a*e;const n=t.getContext("2d");if(!n)return null;n.scale(e,e);const i=Gr,a=Gr,r=uf;n.beginPath(),n.arc(i,a,r,0,Math.PI*2),n.fillStyle=s?we.slateDialReady:we.slateDial,n.fill(),n.strokeStyle="rgba(130, 184, 224, 0.22)",n.lineWidth=1,n.stroke(),n.strokeStyle=s?"rgba(238, 245, 251, 0.46)":"rgba(130, 184, 224, 0.24)",n.lineWidth=.9,n.beginPath();for(let o=0;o<12;o++){const l=o*Math.PI/6-Math.PI*.5,h=Math.cos(l),c=Math.sin(l),d=o%3===0?r-3.6:r-2.2;n.moveTo(i+h*d,a+c*d),n.lineTo(i+h*(r-.4),a+c*(r-.4))}return n.stroke(),t}class QM{displayScore=0;scorePulse=0;lastScore=0;lastCombo=0;comboPulse=0;lastHp=-1;lastDamagedSeg=-1;hpDamageFlash=0;lastShield=-1;shieldRecoveryFlash=0;bossBarLerp=0;bossHpSmooth=1;challengeSurpassedPulse=0;challengeWasSurpassed=!1;cachedCtx=null;topScrimGrad=null;botScrimGrad=null;shieldGrad=null;stageGrad=null;finalBossGrad=null;midBossGrad=null;dialIdleSprite=null;dialReadySprite=null;dialsInitialized=!1;cachedScoreInt=-1;cachedScoreText="0";cachedComboVal=-1;cachedComboMultW=0;cachedComboTagW=0;cachedChallengeText="";cachedChallengeTextW=0;reset(){this.displayScore=0,this.scorePulse=0,this.lastScore=0,this.lastCombo=0,this.comboPulse=0,this.lastHp=-1,this.lastDamagedSeg=-1,this.hpDamageFlash=0,this.lastShield=-1,this.shieldRecoveryFlash=0,this.bossBarLerp=0,this.bossHpSmooth=1,this.challengeSurpassedPulse=0,this.challengeWasSurpassed=!1,this.cachedScoreInt=-1,this.cachedScoreText="0"}ensureCaches(e){if(this.cachedCtx!==e){this.cachedCtx=e;const t=e.createLinearGradient(0,0,0,48);t.addColorStop(0,"rgba(4, 8, 16, 0.22)"),t.addColorStop(.6,"rgba(4, 8, 16, 0.06)"),t.addColorStop(1,"rgba(4, 8, 16, 0)"),this.topScrimGrad=t;const n=e.createLinearGradient(0,Ce-68,0,Ce);n.addColorStop(0,"rgba(4, 8, 16, 0)"),n.addColorStop(.5,"rgba(4, 8, 16, 0.08)"),n.addColorStop(1,"rgba(4, 8, 16, 0.26)"),this.botScrimGrad=n;const i=e.createLinearGradient(Ho,0,Ho+Nd,0);i.addColorStop(0,"#2abce8"),i.addColorStop(.7,"#64e6ff"),i.addColorStop(1,"#d8f9ff"),this.shieldGrad=i;const a=e.createLinearGradient(Wo,0,Wo+ql,0);a.addColorStop(0,"#36c7e8"),a.addColorStop(.7,"#7ee8ff"),a.addColorStop(1,we.amber),this.stageGrad=a;const r=e.createLinearGradient(ur,0,ur+Ud,0);r.addColorStop(0,"#e63956"),r.addColorStop(.6,"#ff5c77"),r.addColorStop(1,"#f4b942"),this.finalBossGrad=r;const o=e.createLinearGradient(ur,0,ur+Ud,0);o.addColorStop(0,"#d9822b"),o.addColorStop(.65,"#f4b942"),o.addColorStop(1,"#ffe494"),this.midBossGrad=o}this.dialsInitialized||(this.dialsInitialized=!0,this.dialIdleSprite=Fd(!1),this.dialReadySprite=Fd(!0))}render(e,t){if(t.phase==="title")return;const n=Gt(t.unscaledDt||1/60,.001,.05);this.updateAnimations(t,n),this.ensureCaches(e),e.save(),this.topScrimGrad&&(e.fillStyle=this.topScrimGrad,e.fillRect(0,0,X,48)),this.botScrimGrad&&(e.fillStyle=this.botScrimGrad,e.fillRect(0,Ce-68,X,68)),this.drawArmorAndShield(e,t),this.drawScoreAndControls(e,t),this.drawTopCenterProgressOrBoss(e,t),this.drawChallengeStrip(e,t),this.drawSkillDeck(e,t),this.drawWeaponAndWingmen(e,t),this.drawBulletTimeRails(e,t),e.restore()}updateAnimations(e,t){e.stats.score<this.lastScore&&this.reset(),e.stats.score>this.lastScore&&(this.scorePulse=Math.min(1,this.scorePulse+.42)),this.lastScore=e.stats.score;const n=e.stats.score-this.displayScore;Math.abs(n)<4?this.displayScore=e.stats.score:this.displayScore+=n*Math.min(1,t*15),this.scorePulse=Math.max(0,this.scorePulse-t*5.2);const i=Math.max(0,Math.floor(this.displayScore));i!==this.cachedScoreInt&&(this.cachedScoreInt=i,this.cachedScoreText=i.toLocaleString("en-US")),e.stats.combo>this.lastCombo&&(this.comboPulse=1),this.lastCombo=e.stats.combo,this.comboPulse=Math.max(0,this.comboPulse-t*5.6);const a=e.player.hp;this.lastHp>=0&&a<this.lastHp&&(this.lastDamagedSeg=Math.max(0,a),this.hpDamageFlash=1),this.lastHp=a,this.hpDamageFlash=Math.max(0,this.hpDamageFlash-t*2.4);const r=e.player.shield;this.lastShield>=0&&r>this.lastShield&&(this.shieldRecoveryFlash=1),this.lastShield=r,this.shieldRecoveryFlash=Math.max(0,this.shieldRecoveryFlash-t*1.8);const o=this.resolveBossBarData(e),l=o?1:0;if(this.bossBarLerp+=(l-this.bossBarLerp)*Math.min(1,t*7.5),o?this.bossHpSmooth+=(o.ratio-this.bossHpSmooth)*Math.min(1,t*8):this.bossHpSmooth=1,e.challenge){const h=e.stats.score>e.challenge.score;h&&!this.challengeWasSurpassed&&(this.challengeSurpassedPulse=1.4),this.challengeWasSurpassed=h}else this.challengeWasSurpassed=!1;this.challengeSurpassedPulse=Math.max(0,this.challengeSurpassedPulse-t*1.15)}drawArmorAndShield(e,t){const n=t.player,i=12,a=10,r=154,o=56,l=7,h=n.hp<=1,c=n.hitFlashTimer>0||this.hpDamageFlash>.35,d=h?.56+.44*Math.sin(t.time*11):1;Dn(e,i,a,r,o,l),e.fillStyle=we.slateGlass,e.fill(),e.strokeStyle=c?"rgba(255, 82, 108, 0.85)":this.shieldRecoveryFlash>.1?we.cyan:we.hairline,e.lineWidth=1,e.stroke();const u=c||h?we.crimson:this.shieldRecoveryFlash>.1?we.cyan:"rgba(86, 220, 248, 0.62)";h&&!c&&(e.globalAlpha=d),Vo(e,i,a,r,o,l,6,u),e.globalAlpha=1;const f=10,p=Ho,v=Nd;e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="left",e.textBaseline="top",h?(e.globalAlpha=d,e.fillStyle=we.crimson):e.fillStyle=we.steelText,e.fillText("ARM",p,a+5),e.globalAlpha=1,e.textAlign="right",e.fillStyle=h?"#ff7c90":we.titanium;const g=`${String(Math.max(0,n.hp)).padStart(2,"0")}/${String(n.maxHp).padStart(2,"0")}`;e.fillText(g,i+r-f,a+5);const m=Math.max(1,n.maxHp),y=a+20,M=3,_=(v-M*(m-1))/m,A=5;e.fillStyle="rgba(200, 228, 255, 0.08)",e.beginPath();for(let I=0;I<m;I++)e.rect(p+I*(_+M),y,_,A);e.fill(),e.strokeStyle="rgba(130, 184, 224, 0.22)",e.lineWidth=.75,e.stroke();const T=Gt(n.hp,0,m);if(T>0){e.fillStyle=h?we.crimson:we.emerald,e.beginPath();for(let I=0;I<T;I++)e.rect(p+I*(_+M),y,_,A);e.fill(),e.fillStyle="rgba(255, 255, 255, 0.42)",e.beginPath();for(let I=0;I<T;I++)e.rect(p+I*(_+M),y,_,1);e.fill()}if(this.hpDamageFlash>.02&&this.lastDamagedSeg>=T&&this.lastDamagedSeg<m){const I=p+this.lastDamagedSeg*(_+M);e.globalAlpha=this.hpDamageFlash*.78,e.fillStyle="#ff7686",e.fillRect(I,y,_,A),e.globalAlpha=1}const S=a+29,w=n.shield>0,D=w?1:Gt(1-n.shieldRechargeTimer/Math.max(.01,n.shieldRechargeDelay),0,1);e.textAlign="left",e.fillStyle=w?we.cyan:we.mutedText,e.fillText("SHD",p,S),e.textAlign="right",w?(e.fillStyle=this.shieldRecoveryFlash>.15?"#ffffff":"#9eeeff",e.fillText("ONLINE",i+r-f,S)):(e.fillStyle="rgba(128, 212, 238, 0.85)",e.fillText(`${String(Math.floor(D*100)).padStart(2,"0")}%`,i+r-f,S));const C=a+44,P=3.5;if(e.fillStyle="rgba(86, 220, 248, 0.11)",e.fillRect(p,C,v,P),w)if(e.fillStyle=this.shieldGrad||we.cyan,e.fillRect(p,C,v,P),this.shieldRecoveryFlash>.02){const I=p+(1-this.shieldRecoveryFlash)*(v-18);e.globalAlpha=this.shieldRecoveryFlash*.9,e.fillStyle="#ffffff",e.fillRect(I,C-.5,18,P+1),e.globalAlpha=1}else{const I=t.time*.42%1*(v-14);e.fillStyle="rgba(255, 255, 255, 0.48)",e.fillRect(p+I,C,14,1.2)}else if(D>.01){const I=v*D;e.globalAlpha=.45+.25*Math.sin(t.time*6.5),e.fillStyle=we.cyan,e.fillRect(p,C,I,P),e.globalAlpha=1,e.fillStyle=we.titanium,e.fillRect(p+Math.max(0,I-1.5),C-1,1.5,P+2)}e.fillStyle="rgba(130, 184, 224, 0.28)",e.beginPath();for(let I=0;I<=10;I++){const G=Math.round(p+v*I/10);e.rect(G,C+P+1,1,I%5===0?2.5:1.5)}e.fill(),n.shieldBreakFlash>0&&(e.globalAlpha=n.shieldBreakFlash*.28,Dn(e,i,a,r,o,l),e.fillStyle=we.cyan,e.fill(),e.globalAlpha=1)}drawScoreAndControls(e,t){this.drawMiniControlButton(e,Gi.mute,"mute",t.settings.muted),this.drawMiniControlButton(e,Gi.pause,"pause",t.phase==="paused");const n=X-14,i=Gi.mute.x-10;e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="right",e.textBaseline="top",e.fillStyle=we.steelText,e.fillText("SCORE",i,15),e.fillStyle="rgba(86, 220, 248, 0.35)",e.fillRect(i-38,29,38,1);const a=1+this.scorePulse*.055;if(e.save(),e.translate(n,46),a>1.001&&e.scale(a,a),e.font='800 22px "JetBrains Mono", ui-monospace, monospace',e.textAlign="right",e.textBaseline="top",e.fillStyle="rgba(4, 8, 16, 0.72)",e.fillText(this.cachedScoreText,1,1.5),e.fillStyle=this.scorePulse>.25?"#ffffff":we.titanium,e.fillText(this.cachedScoreText,0,0),e.restore(),t.stats.combo>=2){const r=1+this.comboPulse*.14,o=this.bossBarLerp>.25?114:72,l=`×${t.stats.combo}`;this.cachedComboTagW===0&&(e.font='700 11px "JetBrains Mono", ui-monospace, monospace',this.cachedComboTagW=e.measureText("COMBO").width),t.stats.combo!==this.cachedComboVal&&(this.cachedComboVal=t.stats.combo,e.font='800 13px "JetBrains Mono", ui-monospace, monospace',this.cachedComboMultW=e.measureText(l).width);const h=7,c=5,d=this.cachedComboMultW+this.cachedComboTagW+c+h*2+3,u=22;e.save(),e.translate(n,o),r>1.001&&e.scale(r,r),Dn(e,-d,0,d,u,5),e.fillStyle="rgba(14, 13, 10, 0.66)",e.fill(),e.strokeStyle="rgba(244, 185, 66, 0.68)",e.lineWidth=1,e.stroke(),e.fillStyle=we.amber,e.fillRect(-d+1,5,2,u-6),e.textAlign="right",e.textBaseline="middle",e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.fillStyle="rgba(244, 185, 66, 0.82)",e.fillText("COMBO",-h,u*.5+.5),e.font='800 13px "JetBrains Mono", ui-monospace, monospace',e.fillStyle=we.amberBright,e.fillText(l,-h-this.cachedComboTagW-c,u*.5);const f=Gt(t.stats.comboTimer/3.5,0,1);f>0&&(e.fillStyle=we.amber,e.fillRect(-d+4,u-2,(d-9)*f,1.5)),e.restore()}}drawMiniControlButton(e,t,n,i){Dn(e,t.x,t.y,t.w,t.h,4),e.fillStyle=i?"rgba(42, 12, 20, 0.64)":we.slateGlass,e.fill(),e.strokeStyle=i?"rgba(255, 82, 108, 0.78)":we.hairlineCyan,e.lineWidth=1,e.stroke();const a=t.x+t.w*.5,r=t.y+t.h*.5,o=i?"#ff8498":we.titanium;e.strokeStyle=o,e.fillStyle=o,e.lineWidth=1.3,e.lineCap="square",e.lineJoin="miter",n==="pause"?(e.fillRect(a-4.4,r-5.5,2.8,11),e.fillRect(a+1.6,r-5.5,2.8,11)):(e.beginPath(),e.moveTo(a-7.5,r-2.6),e.lineTo(a-3.6,r-2.6),e.lineTo(a+.6,r-6.2),e.lineTo(a+.6,r+6.2),e.lineTo(a-3.6,r+2.6),e.lineTo(a-7.5,r+2.6),e.closePath(),e.fill(),e.beginPath(),i?(e.moveTo(a+3.4,r-4),e.lineTo(a+8.6,r+4),e.moveTo(a+8.6,r-4),e.lineTo(a+3.4,r+4)):(e.arc(a+1.8,r,4,-Math.PI*.34,Math.PI*.34),e.moveTo(a+1.8+Math.cos(-Math.PI*.34)*7.2,r+Math.sin(-Math.PI*.34)*7.2),e.arc(a+1.8,r,7.2,-Math.PI*.34,Math.PI*.34)),e.stroke())}resolveBossBarData(e){if(e.boss.active&&!e.boss.defeated&&e.boss.maxHp>0)return{name:e.boss.name||"苍穹裁决者",subtitle:e.boss.subtitle||"FLAGSHIP CARRIER",ratio:Gt(e.boss.hp/e.boss.maxHp,0,1),phase:e.boss.phase,maxPhases:e.boss.maxPhases,turretsRemaining:e.boss.turretsRemaining,turretsTotal:e.boss.turretsTotal,isFinalBoss:!0,phaseTransition:e.boss.phaseTransitionTimer>0};const t=e.enemies.find(n=>n.isMidBoss&&n.hp>0);if(t&&t.maxHp>0){const n=t.turrets.filter(i=>!i.destroyed).length;return{name:"风暴重巡洋舰",subtitle:"HEAVY CRUISER",ratio:Gt(t.hp/t.maxHp,0,1),phase:t.phase||1,maxPhases:2,turretsRemaining:n,turretsTotal:t.turrets.length,isFinalBoss:!1,phaseTransition:!1}}return null}drawTopCenterProgressOrBoss(e,t){const n=this.resolveBossBarData(t);if(this.bossBarLerp<.96){const i=1-this.bossBarLerp,a=X*.5,r=Wo,o=ql,l=12,h=Gt(t.stage.elapsed/Math.max(1,t.stage.duration),0,1);e.globalAlpha=i,e.font='700 11px "PingFang SC", "Microsoft YaHei", sans-serif',e.textAlign="center",e.textBaseline="top",e.fillStyle=we.titanium,e.fillText(t.stage.actLabel||"第 1 关 · 霓虹天穹",a,l);const c=l+17,d=2.5;e.fillStyle="rgba(130, 184, 224, 0.22)",e.fillRect(r,c,o,d),e.fillStyle="rgba(130, 184, 224, 0.45)",e.beginPath();for(let v=0;v<=4;v++){const g=Math.round(r+o*v/4);e.rect(g,c-1.5,1,v===0||v===4?6.5:4)}e.fill();const u=Math.max(2,o*h);e.fillStyle=this.stageGrad||we.cyan,e.fillRect(r,c,u,d);const f=r+u,p=c+d*.5;e.fillStyle="#ffffff",e.beginPath(),e.moveTo(f,p-3),e.lineTo(f+2.8,p),e.lineTo(f,p+3),e.lineTo(f-2.8,p),e.closePath(),e.fill(),e.font='600 11px "JetBrains Mono", ui-monospace, monospace',e.fillStyle=we.mutedText,e.fillText(`STG-01 // ${String(Math.floor(h*100)).padStart(2,"0")}%`,a,c+6),e.globalAlpha=1}if(t.boss.warningActive&&!n){const r=(X-296)*.5,o=66,l=.55+.45*Math.sin(t.time*14);Dn(e,r,o,296,22,6),e.fillStyle="rgba(22, 8, 14, 0.72)",e.fill(),e.globalAlpha=.5+l*.42,e.strokeStyle=we.crimson,e.lineWidth=1,e.stroke(),Xo(e,r+7,o+3,28,16,we.crimson,t.time*42),Xo(e,r+296-35,o+3,28,16,we.crimson,-t.time*42),e.globalAlpha=.75+l*.25,e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillStyle="#ffe0e6",e.fillText("ALERT // HOSTILE CAPITAL INBOUND",X*.5,o+22*.5+.5),e.globalAlpha=1}if(n&&this.bossBarLerp>.04){const i=this.bossBarLerp,a=220+(Rh-220)*i,r=(X-a)*.5,o=70,l=38,h=7,c=n.isFinalBoss?we.crimson:we.amber,d=n.isFinalBoss?"rgba(255, 82, 108, 0.42)":"rgba(244, 185, 66, 0.42)";e.globalAlpha=Gt(i*1.15,0,1),Dn(e,r,o,a,l,h),e.fillStyle=we.slateGlassStrong,e.fill(),e.strokeStyle=d,e.lineWidth=1,e.stroke(),Vo(e,r,o,a,l,h,7,c),Xo(e,r+9,o+5,20,11,d,t.time*24),e.font='800 11px "PingFang SC", "Microsoft YaHei", sans-serif',e.textAlign="left",e.textBaseline="top",e.fillStyle=we.titanium,e.fillText(n.name,r+35,o+4.5);const u=[`P${n.phase}/${n.maxPhases}`];n.turretsTotal>0&&u.push(`TUR ${n.turretsRemaining}/${n.turretsTotal}`),u.push(`${Math.ceil(n.ratio*100)}%`),e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="right",e.fillStyle=n.isFinalBoss?"#ff9eb0":we.amberBright,e.fillText(u.join(" · "),r+a-10,o+4.5);const f=r+10,p=o+23,v=a-20,g=6;e.fillStyle="rgba(255, 255, 255, 0.07)",e.fillRect(f,p,v,g),e.strokeStyle="rgba(130, 184, 224, 0.22)",e.lineWidth=.75,e.strokeRect(f+.5,p+.5,v-1,g-1),this.bossHpSmooth>n.ratio&&(e.fillStyle="rgba(255, 224, 166, 0.45)",e.fillRect(f,p,v*Gt(this.bossHpSmooth,0,1),g));const m=Math.max(0,v*n.ratio);m>.5&&(e.fillStyle=n.isFinalBoss?this.finalBossGrad||we.crimson:this.midBossGrad||we.amber,e.fillRect(f,p,m,g),e.fillStyle="rgba(255, 255, 255, 0.35)",e.fillRect(f,p,m,1)),e.fillStyle="rgba(5, 9, 18, 0.65)",e.beginPath();for(let y=1;y<20;y++)e.rect(Math.round(f+v*y/20),p,1,g);if(e.fill(),n.maxPhases>1){e.strokeStyle=we.titanium,e.lineWidth=1,e.beginPath();for(let y=1;y<n.maxPhases;y++){const M=Math.round(f+v*y/n.maxPhases)+.5;e.moveTo(M,p-2),e.lineTo(M,p+g+2)}e.stroke(),e.fillStyle=we.amberBright,e.beginPath();for(let y=1;y<n.maxPhases;y++){const M=Math.round(f+v*y/n.maxPhases)+.5;e.moveTo(M,p-1),e.lineTo(M-2.5,p-4),e.lineTo(M+2.5,p-4),e.closePath()}e.fill()}n.phaseTransition&&(e.globalAlpha=.55+.45*Math.sin(t.time*16),e.fillStyle=we.amber,e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="top",e.fillText("▲ PHASE SHIFT DETECTED ▲",X*.5,o+l+3)),e.globalAlpha=1}}drawChallengeStrip(e,t){const n=t.challenge;if(!n)return;const a=this.bossBarLerp>.35?110:48,r=X*.5,o=n.score-Math.floor(t.stats.score),l=o<0,h=l?`TARGET CLEAR · 已超越 ${n.name}`:`TARGET ${n.name} · 差 ${ZM(o+1)}`;e.font='700 11px "JetBrains Mono", "PingFang SC", sans-serif',h!==this.cachedChallengeText&&(this.cachedChallengeText=h,this.cachedChallengeTextW=e.measureText(h).width);const c=Math.min(X-120,this.cachedChallengeTextW+24),d=22,u=r-c*.5,f=1+Math.min(.1,this.challengeSurpassedPulse*.06);if(e.save(),f>1.001&&(e.translate(r,a+d*.5),e.scale(f,f),e.translate(-r,-(a+d*.5))),Dn(e,u,a,c,d,5),e.fillStyle=l?"rgba(8, 30, 24, 0.72)":"rgba(18, 14, 8, 0.68)",e.fill(),e.strokeStyle=l?"rgba(66, 230, 173, 0.72)":"rgba(244, 185, 66, 0.58)",e.lineWidth=1,e.stroke(),!l&&n.score>0){const p=Gt(t.stats.score/n.score,0,1);e.fillStyle="rgba(244, 185, 66, 0.72)",e.fillRect(u+6,a+d-2,(c-12)*p,1.5)}e.textAlign="center",e.textBaseline="middle",e.fillStyle=l?"#7effcc":we.amberBright,e.fillText(h,r,a+d*.5+.5),e.restore()}drawSkillDeck(e,t){const n=t.player,i=16,a=852,r=206,o=5,l=(r-o*2)/3,h=5;e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="left",e.textBaseline="bottom",e.fillStyle=we.steelText,e.fillText("ENG",i,a-3);const c=Math.floor(n.energy/si);e.textAlign="right",e.fillStyle=c>=3?we.amberBright:we.cyan,e.fillText(c>=3?"MAX 3/3":`${c}/3`,i+r,a-3);for(let d=0;d<3;d++){const u=i+d*(l+o),f=Gt((n.energy-d*si)/si,0,1),p=f>=1;if(e.fillStyle="rgba(6, 11, 20, 0.56)",e.fillRect(u,a,l,h),e.strokeStyle=p?d===2?"rgba(244, 185, 66, 0.82)":"rgba(86, 220, 248, 0.72)":we.hairline,e.lineWidth=.85,e.strokeRect(u+.5,a+.5,l-1,h-1),f>.01){const v=(l-2)*f;e.fillStyle=d===2&&p?we.amber:we.cyan,e.fillRect(u+1,a+1,v,h-2),p&&(e.fillStyle="rgba(255, 255, 255, 0.45)",e.fillRect(u+1,a+1,v,1))}e.fillStyle="rgba(5, 9, 18, 0.58)",e.fillRect(Math.round(u+l*.5),a+1,1,h-2)}for(const d of KM){const u=Gi.skills[d.type],f=u.x+u.w*.5,p=u.y+24,v=uf,g=n.skillCooldowns[d.type],m=Math.max(.1,n.skillMaxCooldowns[d.type]),y=Gt(n.energy/d.cost,0,1),M=d.type==="storm"&&t.skills.storm.active||d.type==="beam"&&t.skills.beam.active,_=n.energy>=d.cost&&g<=.01&&!M,A=_||M?this.dialReadySprite:this.dialIdleSprite;if(A?e.drawImage(A,f-Gr,p-Gr,_a,_a):(e.beginPath(),e.arc(f,p,v,0,Math.PI*2),e.fillStyle=_||M?we.slateDialReady:we.slateDial,e.fill(),e.strokeStyle="rgba(130, 184, 224, 0.22)",e.lineWidth=1,e.stroke()),e.fillStyle=_||M?d.color:"rgba(130, 184, 224, 0.5)",e.fillRect(f-1,p-v-2,2,3),y>.01&&(e.beginPath(),e.arc(f,p,v,-Math.PI*.5,-Math.PI*.5+Math.PI*2*y),e.strokeStyle=_||M?d.color:"rgba(130, 184, 224, 0.46)",e.lineWidth=_||M?1.9:1.2,e.stroke()),_||M){const D=.5+.5*Math.sin(t.time*4.8+d.cost);e.beginPath(),e.arc(f,p,v+3.2,0,Math.PI*2),e.strokeStyle=d.color,e.globalAlpha=M?.55:.16+D*.24,e.lineWidth=1,e.stroke(),e.globalAlpha=1}if(M){const D=d.type==="storm"?Gt(t.skills.storm.timer/Math.max(.1,t.skills.storm.duration),0,1):Gt(t.skills.beam.timer/Math.max(.1,t.skills.beam.duration),0,1);e.beginPath(),e.arc(f,p,v-4.5,-Math.PI*.5,-Math.PI*.5+Math.PI*2*D),e.strokeStyle=we.titanium,e.lineWidth=1.5,e.stroke()}if(this.drawSkillGlyph(e,d.type,f,p,_||M?d.color:"rgba(142, 167, 196, 0.48)"),g>.05){const D=Gt(g/m,0,1),C=-Math.PI*.5+Math.PI*2*D;e.beginPath(),e.moveTo(f,p),e.arc(f,p,v-1,-Math.PI*.5,C),e.closePath(),e.fillStyle="rgba(4, 8, 16, 0.72)",e.fill(),e.beginPath(),e.arc(f,p,v+1.4,-Math.PI*.5,C),e.strokeStyle=we.amberBright,e.lineWidth=2.2,e.stroke(),e.beginPath(),e.moveTo(f,p),e.lineTo(f+Math.cos(C)*(v-1),p+Math.sin(C)*(v-1)),e.strokeStyle="rgba(238, 245, 251, 0.55)",e.lineWidth=1,e.stroke(),e.font='800 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillStyle=we.titanium,e.fillText(g.toFixed(1),f,p+.5)}const T=Math.round(d.cost/si),S=f+11,w=p-24;Dn(e,S,w,15,14,3),e.fillStyle=_?d.color:"rgba(8, 14, 26, 0.84)",e.fill(),_||(e.strokeStyle="rgba(130, 184, 224, 0.32)",e.lineWidth=.8,e.stroke()),e.font='800 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillStyle=_?"#050b14":we.steelText,e.fillText(`${T}`,S+7.5,w+7.2),e.font='700 11px "PingFang SC", "Microsoft YaHei", sans-serif',e.textAlign="center",e.textBaseline="top",e.fillStyle=_?we.titanium:we.mutedText,e.fillText(d.name,f,p+v+4),e.font='600 11px "JetBrains Mono", ui-monospace, monospace',e.fillStyle=_?d.color:"rgba(130, 158, 190, 0.62)",e.fillText(d.keyHint,f,p+v+18)}}drawSkillGlyph(e,t,n,i,a){e.strokeStyle=a,e.fillStyle=a,e.lineWidth=1.5,e.lineCap="square",e.lineJoin="miter",t==="emp"?(e.beginPath(),e.arc(n,i,2.5,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(n,i,7.2,-Math.PI*.72,Math.PI*.22),e.stroke(),e.beginPath(),e.arc(n,i,7.2,Math.PI*.34,Math.PI*1.18),e.stroke(),e.beginPath(),e.arc(n,i,11.4,-Math.PI*.28,Math.PI*.52),e.stroke(),e.beginPath(),e.arc(n,i,11.4,Math.PI*.74,Math.PI*1.52),e.stroke()):t==="storm"?(e.beginPath(),e.arc(n,i+.8,6.8,0,Math.PI*2),e.globalAlpha=.32,e.stroke(),e.globalAlpha=1,e.beginPath(),e.moveTo(n,i-12),e.lineTo(n+3.1,i-5.8),e.lineTo(n-3.1,i-5.8),e.closePath(),e.moveTo(n-7.6,i+1.6),e.lineTo(n-4.5,i+7.8),e.lineTo(n-10.7,i+7.8),e.closePath(),e.moveTo(n+7.6,i+1.6),e.lineTo(n+10.7,i+7.8),e.lineTo(n+4.5,i+7.8),e.closePath(),e.fill()):(e.fillRect(n-2.6,i-11,5.2,22),e.beginPath(),e.moveTo(n-9,i+5.5),e.lineTo(n,i-10.5),e.lineTo(n+9,i+5.5),e.stroke(),e.fillStyle=we.titanium,e.fillRect(n-1,i-11,2,22))}drawWeaponAndWingmen(e,t){const n=t.player,i=JM[n.weaponType],a=162,r=72,o=X-a-12,l=Ce-r-12,h=7;Dn(e,o,l,a,r,h),e.fillStyle=we.slateGlass,e.fill(),e.strokeStyle=we.hairline,e.lineWidth=1,e.stroke(),Vo(e,o,l,a,r,h,6,i.line);const c=o+9,d=l+9,u=30;Dn(e,c,d,u,u,4),e.fillStyle="rgba(8, 16, 28, 0.72)",e.fill(),e.strokeStyle=i.line,e.lineWidth=1,e.stroke(),this.drawWeaponGlyph(e,n.weaponType,c+u*.5,d+u*.5,i.color);const f=n.weaponLevel>=hn,p=c+u+8;e.font='700 11px "PingFang SC", "Microsoft YaHei", sans-serif',e.textAlign="left",e.textBaseline="top",e.fillStyle=we.titanium,e.fillText(i.name,p,d+.5),e.font='800 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="right",e.fillStyle=f?we.amberBright:i.color,e.fillText(f?"MAX":`LV.${n.weaponLevel}`,o+a-9,d+1);const v=d+20,g=a-(p-o)-9,m=3,y=(g-m*(hn-1))/hn,M=Gt(n.weaponLevel,0,hn);if(M<hn){e.fillStyle="rgba(130, 184, 224, 0.14)",e.beginPath();for(let S=M;S<hn;S++)e.rect(p+S*(y+m),v,y,4);e.fill()}if(M>0){e.fillStyle=f?we.amber:i.color,e.beginPath();for(let S=0;S<M;S++)e.rect(p+S*(y+m),v,y,4);e.fill(),e.fillStyle="rgba(255, 255, 255, 0.42)",e.beginPath();for(let S=0;S<M;S++)e.rect(p+S*(y+m),v,y,1);e.fill()}e.fillStyle="rgba(130, 184, 224, 0.16)",e.fillRect(o+9,l+47,a-18,1),e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="left",e.textBaseline="middle",e.fillStyle=we.steelText,e.fillText("WINGMAN",o+9,l+60);const _=Gt(n.wingmen,0,Vn),A=o+a-14-(Vn-1)*15,T=l+60;if(_>0){e.fillStyle=we.emerald,e.beginPath();for(let S=0;S<_;S++){const w=A+S*15;e.moveTo(w,T-5),e.lineTo(w+4.4,T+2.6),e.lineTo(w,T+1.1),e.lineTo(w-4.4,T+2.6),e.closePath()}e.fill()}if(_<Vn){e.fillStyle="rgba(130, 184, 224, 0.08)",e.strokeStyle="rgba(130, 184, 224, 0.34)",e.lineWidth=.9,e.beginPath();for(let S=_;S<Vn;S++){const w=A+S*15;e.moveTo(w,T-5),e.lineTo(w+4.4,T+2.6),e.lineTo(w,T+1.1),e.lineTo(w-4.4,T+2.6),e.closePath()}e.fill(),e.stroke()}}drawWeaponGlyph(e,t,n,i,a){if(e.strokeStyle=a,e.fillStyle=a,e.lineWidth=1.6,e.lineCap="square",t==="plasma")e.beginPath(),e.moveTo(n-4.5,i+7.5),e.lineTo(n-4.5,i-7.5),e.moveTo(n+4.5,i+7.5),e.lineTo(n+4.5,i-7.5),e.stroke(),e.fillStyle=we.titanium,e.fillRect(n-5.5,i-8.5,2,4),e.fillRect(n+3.5,i-8.5,2,4);else if(t==="laser")e.fillRect(n-2.2,i-9,4.4,18),e.fillStyle=we.titanium,e.fillRect(n-.7,i-9,1.4,18);else{e.beginPath();for(let r=0;r<3;r++){const o=(r-1)*5.5,l=r===1?-1.8:1.8;e.moveTo(n+o,i+l-6.2),e.lineTo(n+o+2.6,i+l+4.4),e.lineTo(n+o-2.6,i+l+4.4),e.closePath()}e.fill()}}drawBulletTimeRails(e,t){if(!t.skills.bulletTime.active)return;const i=216*Gt(t.skills.bulletTime.timer/Math.max(.1,t.skills.bulletTime.duration),0,1),a=(Ce-i)*.5;e.fillStyle="rgba(86, 220, 248, 0.78)",e.fillRect(6,a,1.5,i),e.fillRect(X-7.5,a,1.5,i),e.fillStyle="rgba(238, 245, 251, 0.58)",e.beginPath();for(let c=a;c<=a+i;c+=18){const d=Math.round(c);e.rect(8,d,4,1),e.rect(X-12,d,4,1)}e.fill();const r=114,o=22,l=(X-r)*.5,h=136;Dn(e,l,h,r,o,4),e.fillStyle="rgba(6, 14, 24, 0.64)",e.fill(),e.strokeStyle="rgba(86, 220, 248, 0.65)",e.lineWidth=1,e.stroke(),e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillStyle="#a4f3ff",e.fillText("BULLET TIME",X*.5,h+o*.5+.5)}}const Ma=4e4,Yo=Math.round(Ma*.65),qo=Math.round(Ma*.3),ff=2.8,fr=["#ff6b3d","#ff4d9e","#ff2e63","#ffd76a","#ffffff"];function pr(){return{lastX:X*.5,lastY:170,explosionTick:0,finalNovaTriggered:!1,victoryStarted:!1}}function Bd(s,e){const t=[{id:"boss_wing_cannon_left",label:"左舷双联重炮",offsetX:-124,offsetY:16,hp:5e3,maxHp:5e3,radius:29,destroyed:!1,hitFlash:0,fireTimer:1,angle:Math.PI*.5,scoreValue:2500},{id:"boss_wing_cannon_right",label:"右舷双联重炮",offsetX:124,offsetY:16,hp:5e3,maxHp:5e3,radius:29,destroyed:!1,hitFlash:0,fireTimer:2.1,angle:Math.PI*.5,scoreValue:2500}],n={id:s.allocId(),kind:"boss_carrier",spriteKey:"boss_carrier",x:X*.5,y:-170,vx:0,vy:165,width:380,height:Math.round(380*440/480),radius:96,hp:Ma,maxHp:Ma,scoreValue:25e3,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:.8,firePatternIndex:0,shielded:!0,isMidBoss:!1,isBoss:!0,turrets:t,guaranteedDrops:[],aiData:{introDone:0,invuln:2.2,smokeTimer:0,p2Step:0,p2Timer:.85,p2Tick:0,p2CrossMode:0,p2Lx1:0,p2Ly1:0,p2Lx2:0,p2Ly2:0,p2Rx1:0,p2Ry1:0,p2Rx2:0,p2Ry2:0,p3SpiralAngle:0,p3VolleyCount:0,p3RestTimer:0,p3RingCooldown:2}};return s.enemies.push(n),s.stats.enemiesSpawned++,s.stage.bossSpawned=!0,e.lastX=n.x,e.lastY=170,e.explosionTick=0,e.finalNovaTriggered=!1,e.victoryStarted=!1,s.boss.active=!0,s.boss.enemyId=n.id,s.boss.name="天穹母舰 · 苍穹裁决者",s.boss.subtitle="SKY ARBITER // FLAGSHIP CARRIER",s.boss.phase=1,s.boss.maxPhases=3,s.boss.hp=n.hp,s.boss.maxHp=n.maxHp,s.boss.warningActive=!0,s.boss.warningTimer=2.4,s.boss.phaseTransitionTimer=0,s.boss.turretsRemaining=2,s.boss.turretsTotal=2,s.boss.defeated=!1,s.pushAudio("warning_siren",1,0),s.addShake(9,.55),s.addFlash("#ff2e63",.22),s.showBanner("WARNING · 最终威胁","天穹母舰 · 苍穹裁决者 破云来袭",2.9,"#ff4d9e"),n}function pf(s,e){for(let t=s.telegraphs.length-1;t>=0;t--)s.telegraphs[t].ownerId===e&&s.telegraphs.splice(t,1)}function Od(s,e,t,n){if(e.phase=t,s.boss.phase=t,e.stateTimer=0,e.fireTimer=.85,e.firePatternIndex=0,e.aiData.invuln=t===2?1.3:1.45,e.shielded=!0,s.boss.phaseTransitionTimer=e.aiData.invuln,pf(s,e.id),kr(s,n,3),n.spawnExplosion(s,e.x,e.y+18,1.85,t===2?Fn:jt),s.addShake(12,.42),s.triggerHitStop(.08),s.addFlash(t===2?"#ff4d9e":"#ff6b3d",.32),s.pushAudio("kill_elite",1,0),t===2){for(const i of e.turrets)i.destroyed||(i.destroyed=!0,i.hp=0,n.spawnExplosion(s,e.x+i.offsetX,e.y+i.offsetY,1,"#ff6b3d"));s.boss.turretsRemaining=0,e.aiData.p2Step=0,e.aiData.p2Timer=.85,e.aiData.p2CrossMode=0,s.showBanner("PHASE II · 核心展开","交叉裁决光阵启动 — 沿安全光道穿行！",2.5,"#ff4d9e"),ii(s,"energy",e.x-38,e.y+42,{vx:-48,vy:-48,value:65}),ii(s,s.player.hp<=1?"heal":"shield",e.x+38,e.y+42,{vx:48,vy:-48})}else e.aiData.p3SpiralAngle=0,e.aiData.p3VolleyCount=0,e.aiData.p3RestTimer=0,e.aiData.p3RingCooldown=1.8,s.showBanner("FINAL PHASE · 终焉星环","全力开火！倾泻大招击溃苍穹裁决者！",2.7,"#ff6b3d"),ii(s,"energy",e.x-42,e.y+42,{vx:-52,vy:-52,value:90}),s.player.hp<s.player.maxHp?ii(s,"heal",e.x+42,e.y+42,{vx:52,vy:-52}):ii(s,"shield",e.x+42,e.y+42,{vx:52,vy:-52})}function jM(s,e,t,n){const i=X*.5+Math.sin(e.stateTimer*.55)*86,a=168+Math.sin(e.stateTimer*1.1)*14;e.vx=(i-e.x)*2.8,e.vy=(a-e.y)*2.8,e.x+=e.vx*t,e.y+=e.vy*t;let r=0;e.aiData.smokeTimer=(e.aiData.smokeTimer??0)+t;const o=e.aiData.smokeTimer>=.18;o&&(e.aiData.smokeTimer=0);for(let l=0;l<e.turrets.length;l++){const h=e.turrets[l];if(h.hitFlash>0&&(h.hitFlash=Math.max(0,h.hitFlash-t)),h.destroyed||h.hp<=0){if(h.destroyed=!0,h.hp=0,o){const u=e.x+h.offsetX,f=e.y+h.offsetY;n.spawn(s,{kind:"smoke",x:u+(Math.random()-.5)*16,y:f+(Math.random()-.5)*12,vx:(Math.random()-.5)*20,vy:-28-Math.random()*18,size:12,endSize:24,color:"#5a637d",alpha:.45,life:.55}),Math.random()<.35&&n.spawn(s,{kind:"spark",x:u+(Math.random()-.5)*14,y:f+(Math.random()-.5)*10,vx:(Math.random()-.5)*70,vy:-30+Math.random()*60,size:3.8,endSize:.5,color:jt,life:.24,additive:!0})}continue}r++;const c=e.x+h.offsetX,d=e.y+h.offsetY;if(h.angle=Math.atan2(s.player.y-d,s.player.x-c),h.fireTimer-=t,h.fireTimer<=0){h.fireTimer=2.45;const u=et(h.angle,Math.PI*.25,Math.PI*.75);xn(s,c,d+20,u,3,.46,162,{radius:7,color:jt,coreColor:"#ffffff",shape:"orb"})}}if(s.boss.turretsRemaining=r,e.fireTimer-=t,e.fireTimer<=0){const l=e.firePatternIndex%3;e.firePatternIndex++;const h=et(Math.atan2(s.player.y-e.y,s.player.x-e.x),Math.PI*.34,Math.PI*.66);l===0?(xn(s,e.x,e.y+74,h,5,1.05,152,{radius:7.5,color:Fn,coreColor:"#ffffff",shape:"orb"}),e.fireTimer=1.85):l===1?(xn(s,e.x,e.y+74,Math.PI*.5,7,1.55,142,{radius:7.5,color:It,coreColor:"#ffffff",shape:"orb"}),e.fireTimer=2.05):(xn(s,e.x-56,e.y+56,Math.PI*.5+.12,3,.5,148,{radius:7,color:jt,coreColor:"#ffffff",shape:"diamond"}),xn(s,e.x+56,e.y+56,Math.PI*.5-.12,3,.5,148,{radius:7,color:jt,coreColor:"#ffffff",shape:"diamond"}),e.fireTimer=2.1)}}function ex(s,e,t,n){const i=e.aiData.p2Step??0,a=i===0?.52:.14,r=X*.5+Math.sin(e.stateTimer*a)*62,o=162+Math.sin(e.stateTimer*.9)*10;if(e.vx=(r-e.x)*2.5,e.vy=(o-e.y)*2.5,e.x+=e.vx*t,e.y+=e.vy*t,e.aiData.p2Timer=(e.aiData.p2Timer??.9)-t,i===0){if((e.aiData.p2Timer??0)<=0){e.aiData.p2Step=1,e.aiData.p2Timer=1.1;const l=e.aiData.p2CrossMode??0;e.aiData.p2CrossMode=l===0?1:0;const h=e.x-132,c=e.y+44,d=e.x+132,u=e.y+44;let f,p;l===0?(f=e.x+125,p=e.x-125):(f=e.x-95,p=e.x+95);const v=Ce+30,g=Ce+30;e.aiData.p2Lx1=h,e.aiData.p2Ly1=c,e.aiData.p2Lx2=f,e.aiData.p2Ly2=v,e.aiData.p2Rx1=d,e.aiData.p2Ry1=u,e.aiData.p2Rx2=p,e.aiData.p2Ry2=g,Ai(s,{kind:"laser_line",x1:h,y1:c,x2:f,y2:v,width:16,duration:1.1,color:It,ownerId:e.id}),Ai(s,{kind:"laser_line",x1:d,y1:u,x2:p,y2:g,width:16,duration:1.1,color:It,ownerId:e.id}),js(s,e.x,e.y+52,8,e.stateTimer*.5,130,{radius:7.5,color:jt,coreColor:"#ffffff",shape:"ring"})}}else if(i===1){if(Math.random()<t*14)for(const l of[-132,132])n.spawn(s,{kind:"glow",x:e.x+l+(Math.random()-.5)*12,y:e.y+44+(Math.random()-.5)*10,vx:0,vy:0,size:9,endSize:2,color:Fn,alpha:.8,life:.22,additive:!0});(e.aiData.p2Timer??0)<=0&&(e.aiData.p2Step=2,e.aiData.p2Timer=.62,e.aiData.p2Tick=0,s.addShake(5,.25),n.spawnHitSpark(s,e.aiData.p2Lx1??e.x-132,e.aiData.p2Ly1??e.y+44,It,6),n.spawnHitSpark(s,e.aiData.p2Rx1??e.x+132,e.aiData.p2Ry1??e.y+44,It,6))}else{if(e.aiData.p2Tick=(e.aiData.p2Tick??0)-t,(e.aiData.p2Tick??0)<=0){e.aiData.p2Tick=.048;const l=[[e.aiData.p2Lx1??e.x-132,e.aiData.p2Ly1??e.y+44,e.aiData.p2Lx2??e.x+125,e.aiData.p2Ly2??Ce+30],[e.aiData.p2Rx1??e.x+132,e.aiData.p2Ry1??e.y+44,e.aiData.p2Rx2??e.x-125,e.aiData.p2Ry2??Ce+30]];for(const[h,c,d,u]of l){const f=Math.atan2(u-c,d-h);Ei(s,{x:h,y:c,vx:Math.cos(f)*505,vy:Math.sin(f)*505,radius:6.5,color:It,coreColor:"#ffffff",shape:"needle",maxLife:2.6})}}(e.aiData.p2Timer??0)<=0&&(xn(s,e.x,e.y+66,Math.PI*.5,5,1.25,138,{radius:7.5,color:Fn,coreColor:"#ffffff",shape:"orb"}),e.aiData.p2Step=0,e.aiData.p2Timer=1.55)}}function tx(s,e,t,n){const i=X*.5+Math.sin(e.stateTimer*.48)*58,a=166+Math.cos(e.stateTimer*.96)*14;if(e.vx=(i-e.x)*2.6,e.vy=(a-e.y)*2.6,e.x+=e.vx*t,e.y+=e.vy*t,Math.random()<t*10&&n.spawn(s,{kind:"glow",x:e.x+(Math.random()-.5)*44,y:e.y+26+(Math.random()-.5)*24,vx:(Math.random()-.5)*35,vy:(Math.random()-.5)*35,size:9,endSize:2,color:Math.random()>.5?It:jt,alpha:.78,life:.28,additive:!0}),(e.aiData.p3RestTimer??0)>0)e.aiData.p3RestTimer=Math.max(0,(e.aiData.p3RestTimer??0)-t);else if(e.fireTimer-=t,e.fireTimer<=0){e.fireTimer=.36;const r=e.aiData.p3SpiralAngle??0,o=(e.aiData.p3VolleyCount??0)+1;e.aiData.p3VolleyCount=o,e.aiData.p3SpiralAngle=r+.31;const l=o%2===0;js(s,e.x,e.y+42,4,r,138,{radius:7,color:l?Fn:It,coreColor:"#ffffff",shape:"orb"}),o%2===1&&js(s,e.x,e.y+42,4,-r*.85+.4,126,{radius:7,color:jt,coreColor:"#ffffff",shape:"ring"}),o>=6&&(e.aiData.p3VolleyCount=0,e.aiData.p3RestTimer=1.15)}e.aiData.p3RingCooldown=(e.aiData.p3RingCooldown??2)-t,(e.aiData.p3RingCooldown??0)<=0&&(e.aiData.p3RingCooldown=3.1,js(s,e.x,e.y+44,10,e.stateTimer*.7,124,{radius:7.5,color:It,coreColor:"#ffffff",shape:"diamond"}))}function nx(s,e,t,n){e.victoryStarted||(e.victoryStarted=!0,e.explosionTick=0,e.finalNovaTriggered=!1,t&&(e.lastX=t.x,e.lastY=t.y,t.hp=0,t.vx=0,t.vy=0,pf(s,t.id)),s.boss.hp=0,s.boss.defeated=!0,s.boss.warningActive=!1,s.boss.phaseTransitionTimer=0,s.boss.turretsRemaining=0,kr(s,n,3),s.stage.victorySequenceTimer=ff,s.screen.slowMoScale=.28,n.spawnExplosion(s,e.lastX,e.lastY,2.2,"#ff6b3d"),s.addShake(15,.7),s.addFlash("#ffffff",.48),t?.aiData.__combatKillAwarded||s.pushAudio("kill_boss",1,0),s.showBanner("天穹母舰击破！","SKY ARBITER DESTROYED // 苍穹已归于宁静",2.9,"#ffd76a"))}function ix(s,e,t,n,i){s.stage.victorySequenceTimer=Math.max(0,s.stage.victorySequenceTimer-n),e.explosionTick-=n;const a=s.stage.victorySequenceTimer;if(s.screen.slowMoScale=a>.5?.28:.45,t&&(t.x=e.lastX+(Math.random()-.5)*9,t.y=e.lastY+(ff-a)*12,t.hitFlash=.1),e.explosionTick<=0&&a>.35){e.explosionTick=.18;const r=(Math.random()-.5)*250,o=(Math.random()-.5)*145,l=et(e.lastX+r,40,X-40),h=et(e.lastY+o,40,Ce*.55),c=fr[Math.floor(Math.random()*fr.length)],d=1.15+Math.random()*.85;i.spawnExplosion(s,l,h,d,c),s.addShake(6.5,.16),s.pushAudio("kill_elite",.7,Zu(l))}if(!e.finalNovaTriggered&&a<=.35){e.finalNovaTriggered=!0;const r=e.lastX,o=e.lastY;i.spawnExplosion(s,r,o,2.8,"#ffffff");for(let l=0;l<4;l++){const h=l/4*Math.PI*2+.4;i.spawnExplosion(s,r+Math.cos(h)*86,o+Math.sin(h)*56,1.65,fr[l%fr.length])}for(let l=0;l<3;l++)ii(s,"score_gem",r+(l-1)*56,o,{vx:(l-1)*95,vy:-75,value:2e3,forceMagnet:!0});if(s.addFlash("#ffffff",.65),s.addShake(16,.48),s.pushAudio("kill_boss",1,0),t){const l=s.enemies.indexOf(t);l!==-1&&s.enemies.splice(l,1)}}a<=0&&(s.screen.slowMoScale=1,s.boss.active=!1,s.boss.enemyId=null,s.stage.stageCompleted=!0,s.stats.stageCleared=!0,s.phase="victory",s.pushAudio("victory_fanfare",1,0))}function sx(s,e,t,n){if(!s.stage.bossSpawned||s.stage.stageCompleted)return;const i=s.enemies.find(r=>r.isBoss)??null;if(e.victoryStarted){const r=s.unscaledDt>0?s.unscaledDt:t;ix(s,e,i,r,n);return}if(!i||i.hp<=0){nx(s,e,i,n);return}i.age+=t,e.lastX=i.x,e.lastY=i.y,i.hitFlash>0&&(i.hitFlash=Math.max(0,i.hitFlash-t)),s.boss.warningTimer>0&&(s.boss.warningTimer=Math.max(0,s.boss.warningTimer-t),s.boss.warningTimer<=0&&(s.boss.warningActive=!1)),s.boss.phaseTransitionTimer>0&&(s.boss.phaseTransitionTimer=Math.max(0,s.boss.phaseTransitionTimer-t));const a=i.aiData.invuln??0;if(a>0){i.aiData.invuln=Math.max(0,a-t),i.shielded=!0;const r=i.phase===1?Ma:i.phase===2?Yo:qo;i.hp<r&&(i.hp=r)}else i.shielded=!1;if((i.aiData.introDone??0)===0){i.y+=i.vy*t,i.y>=168&&(i.y=168,i.vy=0,i.aiData.introDone=1,i.stateTimer=0),s.boss.hp=Math.max(0,i.hp),s.boss.maxHp=i.maxHp;return}if(i.phase===1&&i.hp<=Yo){i.hp=Yo,Od(s,i,2,n),s.boss.hp=i.hp;return}if(i.phase===2&&i.hp<=qo){i.hp=qo,Od(s,i,3,n),s.boss.hp=i.hp;return}if((i.aiData.invuln??0)>0){s.boss.hp=Math.max(0,i.hp);return}i.stateTimer+=t,i.phase===1?jM(s,i,t,n):i.phase===2?ex(s,i,t,n):tx(s,i,t,n),s.boss.hp=Math.max(0,i.hp),s.boss.maxHp=i.maxHp}function mf(){const s=new Date,e=s.getFullYear(),t=String(s.getMonth()+1).padStart(2,"0"),n=String(s.getDate()).padStart(2,"0");return`${e}-${t}-${n}`}function ax(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Gd(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const zi=[{act:1,startSec:0,label:"ACT I · 云海突防",scrollSpeed:125,cloudSpeedMult:1},{act:2,startSec:45,label:"ACT II · 编队突击",scrollSpeed:148,cloudSpeedMult:1.18},{act:3,startSec:100,label:"ACT III · 雷霆巡洋舰",scrollSpeed:108,cloudSpeedMult:.92},{act:4,startSec:150,label:"ACT IV · 黄金补给狂欢",scrollSpeed:168,cloudSpeedMult:1.35},{act:5,startSec:185,label:"ACT V · 苍穹裁决者",scrollSpeed:96,cloudSpeedMult:.85}];function Gn(s,e,t,n,i,a,r=!0,o=185){const l=Math.floor(t/2);for(let h=0;h<t;h++){const c=h-l,d=Math.abs(c),u=Math.max(54,Math.min(X-54,e+c*n)),f=-36-d*i,p=Math.max(106,o-d*30),v=c===0;tf(s,u,f,{pattern:0,vx:c*5,vy:315,hoverY:p,stayDuration:4.1,wavePhase:h*.6,canShoot:r&&(v||d%2===1),guaranteedDrops:v&&a?[a]:[]})}}function ms(s,e,t,n,i,a=!0,r=128){for(let o=0;o<t;o++){const l=o===t-1;tf(s,e,-32-o*48,{pattern:1,vy:305,hoverY:Math.min(238,r+o*24),stayDuration:3.9,waveAmp:n,waveFreq:2,wavePhase:o*.55,canShoot:a&&o%2===0,guaranteedDrops:l&&i?[i]:[]})}}function rx(s){let e=zi[0];for(let t=0;t<zi.length;t++)s>=zi[t].startSec&&(e=zi[t]);return e}class ox{events;nextEventIndex=0;bossCtrl=pr();squadLeaderId=null;squadLeaderHandled=!1;midBossId=null;midBossRewardHandled=!1;midBossFightTimer=0;midBossMercyTransportSent=!1;upgradeDelayTimer=0;queuedUpgradeSlot=0;rng=Math.random;endlessWaveTimer=1.6;endlessUpgradeTimer=42;endlessLastBossLevel=0;endlessBossEnemyId=null;endlessWaveCount=0;constructor(){this.events=this.buildTimeline()}reset(e){this.nextEventIndex=0,this.bossCtrl=pr(),this.squadLeaderId=null,this.squadLeaderHandled=!1,this.midBossId=null,this.midBossRewardHandled=!1,this.midBossFightTimer=0,this.midBossMercyTransportSent=!1,this.upgradeDelayTimer=0,this.queuedUpgradeSlot=0;const t=e.settings.gameMode??"campaign",n=mf();t==="daily"?this.rng=Gd(ax(`neon-sky-daily-${n}`)):this.rng=Gd((Date.now()^Math.random()*4294967295)>>>0),this.endlessWaveTimer=1.6,this.endlessUpgradeTimer=42,this.endlessLastBossLevel=0,this.endlessBossEnemyId=null,this.endlessWaveCount=0,e.enemies.length=0,e.enemyBullets.length=0,e.telegraphs.length=0,e.stage.mode=t,e.stage.dailySeedDate=t==="daily"?n:void 0,e.stage.endlessLevel=1,e.stage.elapsed=0,e.stage.duration=mr,e.stage.act=1,e.stage.actLabel=t==="daily"?`每日挑战 · ${n}`:t==="endless"?"无尽突防 · LV.1":zi[0].label,e.stage.waveIndex=0,e.stage.scrollSpeed=zi[0].scrollSpeed,e.stage.cloudSpeedMult=zi[0].cloudSpeedMult,e.stage.midBossSpawned=!1,e.stage.midBossDefeated=!1,e.stage.bossSpawned=!1,e.stage.upgradeTriggersDone=0,e.stage.pendingUpgrade=!1,e.stage.stageCompleted=!1,e.stage.victorySequenceTimer=0,t==="daily"?e.showBanner(`每日挑战 · ${n}`,"全球同种子波次 · 刷新今日最高纪录！",2.6,"#f4b942"):t==="endless"&&e.showBanner("无尽突防模式","每 60 秒强化一级 · 每 3 级迎战随机 Boss！",2.6,"#56dcf8"),e.boss.active=!1,e.boss.enemyId=null,e.boss.name="天穹母舰 · 苍穹裁决者",e.boss.subtitle="SKY ARBITER // FLAGSHIP CARRIER",e.boss.phase=1,e.boss.maxPhases=3,e.boss.hp=0,e.boss.maxHp=0,e.boss.warningActive=!1,e.boss.warningTimer=0,e.boss.phaseTransitionTimer=0,e.boss.turretsRemaining=0,e.boss.turretsTotal=0,e.boss.defeated=!1}update(e,t,n){if(e.phase!=="playing"||e.stage.stageCompleted)return;if(this.upgradeDelayTimer>0&&(this.upgradeDelayTimer-=t,this.upgradeDelayTimer<=0&&this.queuedUpgradeSlot>0&&(e.stage.upgradeTriggersDone<this.queuedUpgradeSlot&&(e.stage.upgradeTriggersDone=this.queuedUpgradeSlot,e.requestUpgradeChoice()),this.queuedUpgradeSlot=0)),W_(e,t,n),H_(e,t),sx(e,this.bossCtrl,t,n),e.stage.mode==="endless"||e.stage.mode==="daily"){this.updateEndlessOrDaily(e,t,n);return}if(e.stage.stageCompleted)return;if(this.checkSquadLeaderDefeat(e),this.checkMidBossState(e,t,n),!this.isTimelinePaused(e)){let a=t;const r=this.events[this.nextEventIndex];if(r&&e.enemies.length===0&&r.time-e.stage.elapsed>1){const o=t*2.25,l=r.time-.65-e.stage.elapsed;l>0&&(a=Math.max(t,Math.min(o,l)))}e.stage.elapsed=Math.min(mr,e.stage.elapsed+a),this.syncActState(e),this.dispatchDueEvents(e)}}jumpToStageTime(e,t){const n=Math.max(0,Math.min(mr,t));for(e.enemies.length=0,e.enemyBullets.length=0,e.telegraphs.length=0,this.squadLeaderId=null,this.squadLeaderHandled=n>=100,this.midBossId=null,this.midBossRewardHandled=n>=150,this.midBossFightTimer=0,this.midBossMercyTransportSent=!1,this.upgradeDelayTimer=0,this.queuedUpgradeSlot=0,this.bossCtrl=pr(),e.stage.elapsed=n,e.stage.midBossSpawned=n>=150,e.stage.midBossDefeated=n>=150,e.stage.bossSpawned=!1,e.stage.stageCompleted=!1,e.stage.victorySequenceTimer=0,e.stage.upgradeTriggersDone=n>=150?2:n>=100?1:0,e.boss.active=!1,e.boss.enemyId=null,e.boss.warningActive=!1,e.boss.defeated=!1,this.nextEventIndex=0;this.nextEventIndex<this.events.length&&this.events[this.nextEventIndex].time<n-.001;)this.nextEventIndex++;e.stage.waveIndex=this.nextEventIndex,this.syncActState(e),this.dispatchDueEvents(e)}spawnMidBossNow(e){this.jumpToStageTime(e,100)}spawnBossNow(e){this.jumpToStageTime(e,185)}getDebugState(e){return{elapsed:Number(e.stage.elapsed.toFixed(2)),act:e.stage.act,actLabel:e.stage.actLabel,nextEventIndex:this.nextEventIndex,totalEvents:this.events.length,timelinePaused:this.isTimelinePaused(e),midBossSpawned:e.stage.midBossSpawned,midBossDefeated:e.stage.midBossDefeated,bossSpawned:e.stage.bossSpawned,upgradeTriggersDone:e.stage.upgradeTriggersDone,squadLeaderActive:this.squadLeaderId!==null&&e.enemies.some(t=>t.id===this.squadLeaderId)}}isTimelinePaused(e){return!!(e.stage.midBossSpawned&&!e.stage.midBossDefeated||e.stage.bossSpawned)}syncActState(e){const t=rx(e.stage.elapsed);e.stage.act=t.act,e.stage.actLabel=t.label,e.stage.scrollSpeed=t.scrollSpeed,e.stage.cloudSpeedMult=t.cloudSpeedMult}dispatchDueEvents(e){for(;this.nextEventIndex<this.events.length;){const t=this.events[this.nextEventIndex];if(t.time>e.stage.elapsed||(this.nextEventIndex++,e.stage.waveIndex=this.nextEventIndex,t.run(e,this),this.isTimelinePaused(e)))break}}checkSquadLeaderDefeat(e){if(this.squadLeaderHandled||this.squadLeaderId===null)return;e.enemies.some(n=>n.id===this.squadLeaderId&&n.hp>0)||(this.squadLeaderHandled=!0,this.squadLeaderId=null,e.spawnText(X*.5,220,"精英小队长击破 · 解锁战术强化!","#34f59a",19,!0),e.stage.upgradeTriggersDone<2&&(this.queuedUpgradeSlot=2,this.upgradeDelayTimer=.65))}checkMidBossState(e,t,n){if(!e.stage.midBossSpawned||this.midBossRewardHandled)return;if(this.midBossId!==null&&e.enemies.some(r=>r.id===this.midBossId&&r.hp>0)&&!e.stage.midBossDefeated){this.midBossFightTimer+=t,!this.midBossMercyTransportSent&&this.midBossFightTimer>=16&&e.player.hp<=1&&(this.midBossMercyTransportSent=!0,Si(e,{fromRight:e.player.x<X*.5,cruiseY:265,guaranteedDrops:["heal","shield","energy","score_gem","score_gem","score_gem"]}),e.spawnText(X*.5,255,"友军支援补给舰切入战场!","#ffd76a",15,!0));return}this.midBossRewardHandled=!0,this.midBossId=null,e.stage.midBossDefeated=!0,e.stage.bossSpawned||(e.boss.active=!1,e.boss.enemyId=null,e.boss.warningActive=!1,e.boss.turretsRemaining=0),kr(e,n,3);const a=160;e.player.energy=Math.min(e.player.maxEnergy,e.player.energy+a),e.addShake(11,.38),e.addFlash("#34f59a",.25),e.showBanner("雷霆级巡洋舰击破！","能量大幅充能 · 即将开启第 2 次战术三选一",2.4,"#34f59a"),e.spawnText(e.player.x,e.player.y-44,`能量 +${a}!`,"#38e8ff",18,!0);for(let r=0;r<3;r++)ii(e,"score_gem",X*.5+(r-1)*58,185,{vx:(r-1)*85,vy:-60,value:900,forceMagnet:!0});if(e.stage.upgradeTriggersDone<3&&(this.queuedUpgradeSlot=3,this.upgradeDelayTimer=.95),e.stage.elapsed<150)for(e.stage.elapsed=150,this.syncActState(e);this.nextEventIndex<this.events.length&&this.events[this.nextEventIndex].time<150;)this.nextEventIndex++}buildTimeline(){return[{time:.4,tag:"act1_intro",run:e=>{e.showBanner("ACT I · 云海突防","敌方先遣拦截编队切入空域 — 准备迎敌！",2.4,"#38e8ff")}},{time:1.5,tag:"act1_v_warmup",run:e=>{Gn(e,X*.5,5,68,32,void 0,!0,195)}},{time:9,tag:"act1_wave_left_powerup",run:e=>{ms(e,165,5,56,"power_up",!0,120)}},{time:16.5,tag:"act1_first_gunship_wingman",run:e=>{vi(e,X*.5,-55,{targetY:162,cruiseAmp:78,guaranteedDrops:["wingman","score_gem","score_gem"]}),Gn(e,130,3,52,28,void 0,!0,215),Gn(e,X-130,3,52,28,void 0,!0,215)}},{time:26,tag:"act1_wave_right_laser_swap",run:e=>{ms(e,X-165,5,-56,"weapon_laser",!0,125),Gn(e,155,3,56,30,"energy",!0,185)}},{time:34,tag:"act1_twin_gunships",run:e=>{vi(e,148,-55,{targetY:170,cruiseAmp:46,guaranteedDrops:["energy","score_gem","score_gem"]}),vi(e,X-148,-55,{targetY:170,cruiseAmp:46,guaranteedDrops:["score_gem","score_gem"]}),Gn(e,X*.5,3,62,28,void 0,!0,225)}},{time:40.5,tag:"act1_interceptor_preview",run:e=>{ti(e,145,-45,{hoverY:148}),ti(e,X-145,-45,{hoverY:148}),Gn(e,X*.5,3,60,28,"energy",!0,200)}},{time:43.5,tag:"act1_early_upgrade_choice",run:e=>{e.stage.upgradeTriggersDone<1&&(e.stage.upgradeTriggersDone=1,e.requestUpgradeChoice())}},{time:45,tag:"act2_banner",run:e=>{e.showBanner("ACT II · 编队突击","注意红虚线预警 — 激光无人机与俯冲机切入战区！",2.5,"#ff4d9e")}},{time:47,tag:"act2_laser_intro",run:e=>{yi(e,130,-55,{targetX:130,targetY:168,guaranteedDrops:["energy","score_gem","score_gem"]}),yi(e,X-130,-55,{targetX:X-130,targetY:168,guaranteedDrops:["score_gem","score_gem"]}),ms(e,X*.5,5,62,void 0,!0,128)}},{time:55.5,tag:"act2_dive_and_gunship_lv3",run:e=>{vi(e,X*.5,-60,{targetY:158,cruiseAmp:92,guaranteedDrops:["power_up","score_gem","score_gem"]}),ti(e,96,-45,{hoverY:142}),ti(e,X*.5,-80,{hoverY:196}),ti(e,X-96,-45,{hoverY:142})}},{time:64,tag:"act2_mid_supply_missile",run:e=>{Si(e,{fromRight:!1,cruiseY:198,guaranteedDrops:["weapon_missile",e.player.hp<=1?"heal":"energy","score_gem","score_gem","score_gem"]}),ms(e,135,4,48,void 0,!0,120),ms(e,X-135,4,-48,"energy",!0,120)}},{time:73,tag:"act2_combined_assault_wingman2",run:e=>{vi(e,152,-60,{targetY:182,cruiseAmp:42,guaranteedDrops:["energy","score_gem","score_gem"]}),vi(e,X-152,-60,{targetY:182,cruiseAmp:42,guaranteedDrops:["wingman","score_gem","score_gem"]}),yi(e,84,-80,{targetX:84,targetY:132}),yi(e,X-84,-80,{targetX:X-84,targetY:132})}},{time:81.5,tag:"act2_rush_wave",run:e=>{Gn(e,X*.5,5,62,30,"weapon_plasma",!0,195),wr(e,X*.5,-62,{targetY:176,guaranteedDrops:["energy","score_gem"]}),ti(e,118,-55,{hoverY:158}),ti(e,X-118,-55,{hoverY:158})}},{time:89,tag:"act2_squad_leader",run:(e,t)=>{const n=vi(e,X*.5,-68,{targetY:175,cruiseAmp:108,isSquadLeader:!0,guaranteedDrops:["energy","score_gem","score_gem"]});t.squadLeaderId=n.id,t.squadLeaderHandled=!1,yi(e,102,-55,{targetX:102,targetY:142}),yi(e,X-102,-55,{targetX:X-102,targetY:142}),e.showBanner("精英小队长来袭","击破中央重装旗舰解锁「战术三选一」！",2.4,"#ff6b3d")}},{time:100,tag:"act3_midboss_cruiser",run:(e,t)=>{e.stage.upgradeTriggersDone<2&&t.queuedUpgradeSlot===0&&(e.stage.upgradeTriggersDone=2,e.requestUpgradeChoice());const n=Td(e);t.midBossId=n.id,t.midBossRewardHandled=!1,t.midBossFightTimer=0,t.midBossMercyTransportSent=!1}},{time:150,tag:"act4_bonus_banner",run:e=>{e.showBanner("ACT IV · 黄金补给狂欢","拦截金色运输编队 — 武装升满迎战终极母舰！",2.6,"#34f59a")}},{time:151.5,tag:"act4_gold_pair_lv5",run:e=>{Si(e,{fromRight:!1,cruiseY:170,guaranteedDrops:["power_up","energy","score_gem","score_gem","score_gem"]}),Si(e,{fromRight:!0,cruiseY:245,guaranteedDrops:["heal","shield","score_gem","score_gem","score_gem"]})}},{time:159,tag:"act4_combo_scouts_wingman4",run:e=>{Gn(e,160,4,52,26,void 0,!1,185),Gn(e,X-160,4,52,26,void 0,!1,185),Si(e,{fromRight:!1,cruiseY:200,guaranteedDrops:["wingman","energy","score_gem","score_gem","score_gem"]})}},{time:167,tag:"act4_gold_pair_2",run:e=>{Si(e,{fromRight:!0,cruiseY:168,guaranteedDrops:["energy","score_gem","score_gem","score_gem"]}),Wn(e,148,-52,{targetY:175,guaranteedDrops:["energy"]}),Wn(e,X-148,-52,{targetY:175}),zl(e,X*.5,-48)}},{time:173.5,tag:"act4_preboss_care_package",run:e=>{Si(e,{fromRight:e.player.x<X*.5,cruiseY:205,guaranteedDrops:["heal","shield","energy","energy","score_gem","score_gem","score_gem"]})}},{time:178.5,tag:"act4_preboss_final_upgrade",run:e=>{e.stage.upgradeTriggersDone<4&&(e.stage.upgradeTriggersDone=4,e.requestUpgradeChoice())}},{time:180.5,tag:"act4_calm_before_storm",run:e=>{e.showBanner("高能反应逼近","检测到超巨型母舰信号正在突破云层…",2.6,"#ff4d9e")}},{time:185,tag:"act5_final_boss",run:(e,t)=>{Bd(e,t.bossCtrl)}}]}updateEndlessOrDaily(e,t,n){e.stage.stageCompleted&&(e.stage.stageCompleted=!1,e.stage.victorySequenceTimer=0),e.stage.elapsed+=t;const i=1+Math.floor(e.stage.elapsed/60);i>e.stage.endlessLevel&&(e.stage.endlessLevel=i,e.showBanner(`THREAT LV.${i} · 敌军强化`,e.stage.mode==="daily"?`每日挑战 ${e.stage.dailySeedDate??""} · 强度温和提升`:"无尽突防 · 火力与密集度小幅升级",2.3,"#f4b942"));const a=e.stage.endlessLevel;if(e.stage.act=Math.min(5,Math.max(1,(a-1)%5+1)),e.stage.actLabel=e.stage.mode==="daily"?`每日挑战 · LV.${a}`:`无尽突防 · LV.${a}`,e.stage.scrollSpeed=128+Math.min(60,(a-1)*8),e.stage.cloudSpeedMult=1+Math.min(.45,(a-1)*.06),this.endlessBossEnemyId!==null){e.enemies.some(l=>l.id===this.endlessBossEnemyId&&l.hp>0)||(this.endlessBossEnemyId=null,e.boss.active=!1,e.boss.enemyId=null,e.boss.defeated=!1,e.stage.bossSpawned=!1,e.stage.midBossSpawned=!1,e.stage.midBossDefeated=!1,kr(e,n,4),e.showBanner(`LV.${a} BOSS 击破！`,"进入新一轮战术三选一强化",2.4,"#34f59a"),e.stage.upgradeTriggersDone+=1,e.requestUpgradeChoice(),this.endlessWaveTimer=2.6);return}if(this.endlessUpgradeTimer-=t,this.endlessUpgradeTimer<=0&&e.enemies.length<=8){this.endlessUpgradeTimer=48,e.stage.upgradeTriggersDone+=1,e.requestUpgradeChoice();return}if(a>=3&&a%3===0&&this.endlessLastBossLevel<a){this.endlessLastBossLevel=a;const o=1+(a-3)*.14;if(this.rng()<.45){this.bossCtrl=pr();const h=Bd(e,this.bossCtrl);h.maxHp=Math.round(h.maxHp*.78*o),h.hp=h.maxHp,e.boss.maxHp=h.maxHp,e.boss.hp=h.hp,e.boss.name=`无尽旗舰 · 裁决者 Mk.${Math.floor(a/3)}`,this.endlessBossEnemyId=h.id}else{const h=Td(e);h.maxHp=Math.round(h.maxHp*o),h.hp=h.maxHp,e.boss.maxHp=h.maxHp,e.boss.hp=h.hp,e.boss.name=`雷霆巡洋舰 · 强化型 Mk.${Math.floor(a/3)}`,this.endlessBossEnemyId=h.id}return}const r=e.enemies.length===0?2.2:1;if(this.endlessWaveTimer-=t*r,this.endlessWaveTimer<=0){this.spawnEndlessWave(e,a);const o=Math.max(3.6,6.2-(a-1)*.35);this.endlessWaveTimer=o+this.rng()*1.4}}spawnEndlessWave(e,t){this.endlessWaveCount+=1,e.stage.waveIndex=this.endlessWaveCount;const n=1+(t-1)*.15,i=this.rng(),a=this.endlessWaveCount%4===1?"power_up":this.endlessWaveCount%4===3?"wingman":"energy";if(i<.2){const r=130+this.rng()*(X-260);Gn(e,r,5,62,28,a,!0,188),ti(e,110+this.rng()*120,-52,{hoverY:145}),ti(e,X-110-this.rng()*120,-52,{hoverY:145})}else if(i<.4)wr(e,X*.5,-58,{targetY:182,hpScale:n,guaranteedDrops:[a,"score_gem"]}),yi(e,110,-64,{targetX:110,targetY:145}),yi(e,X-110,-64,{targetX:X-110,targetY:145});else if(i<.6)Wn(e,145,-52,{targetY:175,hpScale:n,guaranteedDrops:[a]}),Wn(e,X-145,-52,{targetY:175,hpScale:n}),ms(e,X*.5,4,65,"energy",!0,125);else if(i<.8){vi(e,135+this.rng()*(X-270),-58,{targetY:165,cruiseAmp:70,guaranteedDrops:[a,"score_gem"]});const r=Math.min(4,2+Math.floor(t/2));for(let o=0;o<r;o++)zl(e,88+o/Math.max(1,r-1)*(X-176),-45-o*36,{hpScale:n})}else Si(e,{fromRight:this.rng()<.5,cruiseY:185,guaranteedDrops:[e.player.hp<e.player.maxHp?"heal":a??"energy","shield","score_gem","score_gem"]}),wr(e,140,-56,{targetY:170,hpScale:n}),Wn(e,X-140,-56,{targetY:170,hpScale:n})}}const $n={playerName:"neon_sky_player_name_v1",leaderboard:"neon_sky_leaderboard_v1",muted:"neon_sky_muted_v1",soundHintSeen:"neon_sky_sound_hint_seen_v1",tutorialDone:"neon_sky_tutorial_done_v1"},gf={plasma:"等离子双束",laser:"极光穿透激光",missile:"追踪蜂群导弹"},lx={chain_lightning:{name:"连锁电弧",color:"#38e8ff"},magnet_convert:{name:"磁力转晶",color:"#4dffb8"},kill_shield:{name:"击杀充盾",color:"#61d4ff"},energy_boost:{name:"高能回充",color:"#ffd15c"},extra_wingmen:{name:"双翼僚机",color:"#56ffa8"},overclock_fire:{name:"超频射速",color:"#ff70c8"},emp_nova:{name:"超载 EMP",color:"#38e8ff"},armor_repair:{name:"装甲抢修",color:"#74ff9e"},graze_surge:{name:"擦弹狂潮",color:"#ffcf5c"},missile_salvo:{name:"导弹齐射",color:"#ff9650"},pierce_rounds:{name:"穿甲光弹",color:"#38bdf8"},cryo_field:{name:"寒霜力场",color:"#7dd3fc"},drone_overdrive:{name:"浮游超频",color:"#a78bfa"},vampiric_core:{name:"纳米汲取",color:"#34d399"}},vf=new Set(["B","A","S","SS","SSS"]);function Ds(s){return s.replace(/[\u0000-\u001F\u007F<>]/g,"").trim().slice(0,14)||"王牌飞行员"}function hx(s){let e="";for(let t=0;t<s.length;t++)e+=String.fromCharCode(s[t]);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function cx(s){if(!s||s.length>512||!/^[A-Za-z0-9\-_+/=]+$/.test(s))return null;const e=s.replace(/-/g,"+").replace(/_/g,"/").replace(/=+$/g,""),t=e+"=".repeat((4-e.length%4)%4);try{const n=atob(t),i=new Uint8Array(n.length);for(let a=0;a<n.length;a++)i[a]=n.charCodeAt(a);return i}catch{return null}}function dx(s){const e=Ds(s.name),t=Math.max(0,Math.min(99999999,Math.floor(Number(s.score)||0))),n={n:e,s:t};s.rank&&vf.has(s.rank)&&(n.r=s.rank),s.title&&(n.t=s.title.replace(/[\u0000-\u001F\u007F<>]/g,"").trim().slice(0,16)),s.mode&&(s.mode==="campaign"||s.mode==="endless"||s.mode==="daily")&&(n.m=s.mode),s.dailyDate&&(n.d=s.dailyDate.slice(0,12));const i=JSON.stringify(n),a=new TextEncoder().encode(i);return hx(a)}function $o(s){try{const e=cx(s.trim());if(!e)return null;const t=new TextDecoder().decode(e),n=JSON.parse(t);if(!n||typeof n!="object")return null;const i=n,a=i.n??i.name,r=i.s??i.score,o=i.r??i.rank,l=i.t??i.title,h=typeof a=="string"?a:"",c=typeof r=="number"?r:Number(r);if(!Number.isFinite(c)||c<0||c>99999999)return null;const d={name:Ds(h),score:Math.floor(c)};typeof o=="string"&&vf.has(o)&&(d.rank=o),typeof l=="string"&&l.trim()&&(d.title=l.replace(/[\u0000-\u001F\u007F<>]/g,"").trim().slice(0,16));const u=i.m??i.mode;(u==="campaign"||u==="endless"||u==="daily")&&(d.mode=u);const f=i.d??i.dailyDate;return typeof f=="string"&&f.trim()&&(d.dailyDate=f.trim().slice(0,12)),d}catch{return null}}function zd(){if(typeof window>"u")return null;try{const s=window.location.hash.replace(/^#/,"");if(s){const i=new URLSearchParams(s).get("challenge");if(i){const a=$o(i);if(a)return a}if(s.startsWith("challenge=")){const a=$o(decodeURIComponent(s.slice(10)));if(a)return a}}const t=new URLSearchParams(window.location.search).get("challenge");if(t)return $o(t)}catch{return null}return null}function ux(s){const e=dx(s);return typeof window>"u"?`#challenge=${e}`:`${window.location.href.split("#")[0]}#challenge=${e}`}async function fx(s){if(typeof navigator<"u"&&navigator.clipboard?.writeText)try{return await navigator.clipboard.writeText(s),!0}catch{}if(typeof document>"u")return!1;try{const e=document.createElement("textarea");e.value=s,e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",document.body.appendChild(e),e.select();const t=document.execCommand("copy");return document.body.removeChild(e),t}catch{return!1}}async function px(s){const e=ux(s),t=`【霓虹天穹 · 午休挑战】我打出了 ${Math.floor(s.score).toLocaleString("en-US")} 分${s.rank?`（${s.rank} 级）`:""}，不服来战！👉 ${e}`,n=await fx(t);return{ok:n,url:e,message:n?"挑战链接已复制，发给同事约战吧！":"复制受限，已生成挑战链接"}}function Kr(s,e){const t=Math.max(0,Math.floor(s.score)),n=s.stageCleared,i=s.noDamage&&s.damageTaken===0,a=s.bulletsCleared,r=s.maxCombo;let o=0;n&&(o+=46),o+=Math.min(34,t/18e4*34),o+=Math.min(12,a/260*12),o+=Math.min(10,r/90*10),i&&n?o+=18:s.damageTaken<=1&&n&&(o+=6);let l="B";n&&(i||o>=88||t>=185e3)?l="SSS":n&&(o>=72||t>=125e3)?l="SS":n||o>=52||t>=85e3?l="S":o>=30||t>=4e4?l="A":l="B";const h=!!(e&&t>e.score);let c="天穹突防新星",d="手感已热，再来一局冲上 SSS！";return n&&i?(c="零伤云端幽灵",d="弹幕如雨，片叶不沾身！"):h&&(l==="SSS"||l==="SS")?(c="午休晒分终结者",d=`正面超越 ${e?.name??"好友"}，今天工位你最稳！`):a>=260&&s.skillsUsed>=5?(c="轨道光柱之神",d="一炮清屏，弹幕在光柱面前不值一提！"):a>=180?(c="弹幕粉碎机",d="把漫天敌弹全炼成高分水晶！"):n&&l==="SSS"?(c="午休摸鱼王牌",d="三分钟极速通关，下午干活更有劲！"):r>=85?(c="连击永动机",d="火力不停，倍率狂飙！"):n&&s.dominantWeapon==="laser"?(c="极光切割大师",d="笔直光束洞穿苍穹防线！"):n&&s.dominantWeapon==="missile"?(c="饱和火力狂魔",d="锁定即正义，追踪蜂群全屏洗地！"):n?(c="午休摸鱼王牌",d="成功击坠苍穹裁决者，晒图时间到！"):t>=7e4?(c="天穹突防新星",d="差一点就能掀翻旗舰，换套强化再冲！"):t>=3e4?(c="咖啡因过载机师",d="热身完毕，善用 EMP 消弹就能反杀！"):(c="霓虹试飞员",d="单手微操+擦弹攒能量，下一局起飞！"),{rank:l,title:c,tagline:d}}function yf(s){const e=Math.max(0,Math.floor(s)),t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function $l(){if(typeof window>"u")return"王牌飞行员";try{const s=window.localStorage.getItem($n.playerName);return s?Ds(s):"王牌飞行员"}catch{return"王牌飞行员"}}function Ko(s){const e=Ds(s);if(typeof window<"u")try{window.localStorage.setItem($n.playerName,e)}catch{}return e}function mx(){if(typeof window>"u")return!1;try{return window.localStorage.getItem($n.muted)==="1"}catch{return!1}}function Sf(s){if(!(typeof window>"u"))try{window.localStorage.setItem($n.muted,s?"1":"0")}catch{}}function gx(){if(typeof window>"u")return!0;try{return window.localStorage.getItem($n.soundHintSeen)==="1"}catch{return!0}}function vx(s){if(!(typeof window>"u"))try{window.localStorage.setItem($n.soundHintSeen,s?"1":"0")}catch{}}function yx(){if(typeof window>"u")return!0;try{return window.localStorage.getItem($n.tutorialDone)==="1"}catch{return!0}}function Sx(s){if(!(typeof window>"u"))try{window.localStorage.setItem($n.tutorialDone,s?"1":"0")}catch{}}function _x(s,e,t){const n=Math.max(0,Math.floor(s)),i=t>0&&n>t;let a;if(t<=0)a=`首局个人纪录确立：${n.toLocaleString("en-US")} PTS`;else if(i)a=`★ 刷新个人最好成绩！超越旧纪录 +${(n-t).toLocaleString("en-US")} PTS`;else{const c=Math.max(1,t-n+1);a=`距个人最好成绩 (${t.toLocaleString("en-US")}) 还差 ${c.toLocaleString("en-US")} 分`}const r=[{rank:"A",target:4e4},{rank:"S",target:85e3},{rank:"SS",target:125e3},{rank:"SSS",target:185e3}],o=["B","A","S","SS","SSS"],l=o.indexOf(e);let h;if(e==="SSS")h="★ 已登顶最高王牌评级 SSS！";else{const c=r.find(d=>o.indexOf(d.rank)>l);if(!c)h="★ 已登顶最高王牌评级 SSS！";else{const d=Math.max(1,c.target-n);h=n>=c.target?`通关战役或维持连击即可晋升 ${c.rank} 评级`:`距下一档 ${c.rank} 评级还差 ${d.toLocaleString("en-US")} 分`}}return{pbText:a,pbBroken:i,nextRankText:h}}function Kl(){if(typeof window>"u")return[];try{const s=window.localStorage.getItem($n.leaderboard);if(!s)return[];const e=JSON.parse(s);return Array.isArray(e)?e.filter(t=>{if(!t||typeof t!="object")return!1;const n=t;return typeof n.name=="string"&&typeof n.score=="number"&&Number.isFinite(n.score)}).sort((t,n)=>n.score-t.score).slice(0,5):[]}catch{return[]}}function Mx(s){const e=new Date,t=`${e.getMonth()+1}/${e.getDate()} ${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`,n={...s,name:Ds(s.name),score:Math.max(0,Math.floor(s.score)),id:`${Date.now()}_${Math.random().toString(36).slice(2,7)}`,date:t},i=[...Kl(),n].sort((a,r)=>r.score-a.score).slice(0,5);if(typeof window<"u")try{window.localStorage.setItem($n.leaderboard,JSON.stringify(i))}catch{}return i}const xx={SSS:{primary:"#ffe08a",secondary:"#f4b942",soft:"rgba(244, 185, 66, 0.14)",line:"rgba(244, 185, 66, 0.72)"},SS:{primary:"#d4beff",secondary:"#968cff",soft:"rgba(180, 140, 255, 0.14)",line:"rgba(180, 140, 255, 0.68)"},S:{primary:"#86e8ff",secondary:"#56dcf8",soft:"rgba(86, 220, 248, 0.14)",line:"rgba(86, 220, 248, 0.68)"},A:{primary:"#9ad8ff",secondary:"#42e6ad",soft:"rgba(74, 155, 232, 0.13)",line:"rgba(130, 184, 224, 0.6)"},B:{primary:"#86f2ca",secondary:"#56dcf8",soft:"rgba(66, 230, 173, 0.12)",line:"rgba(66, 230, 173, 0.54)"}};function _i(s,e,t,n,i,a){const r=Math.min(a,n*.45,i*.45);s.beginPath(),s.moveTo(e+r,t),s.lineTo(e+n,t),s.lineTo(e+n,t+i-r),s.lineTo(e+n-r,t+i),s.lineTo(e,t+i),s.lineTo(e,t+r),s.closePath()}function Hd(s,e,t,n){const i=n*.4142;s.beginPath(),s.moveTo(e-i,t-n),s.lineTo(e+i,t-n),s.lineTo(e+n,t-i),s.lineTo(e+n,t+i),s.lineTo(e+i,t+n),s.lineTo(e-i,t+n),s.lineTo(e-n,t+i),s.lineTo(e-n,t-i),s.closePath()}function Wd(s,e,t,n,i,a,r,o){s.save(),s.strokeStyle=o,s.lineWidth=1.5,s.beginPath(),s.moveTo(e,t+a+r*.5),s.lineTo(e,t+a),s.lineTo(e+a,t),s.lineTo(e+a+r*.6,t),s.moveTo(e+n-r,t),s.lineTo(e+n,t),s.lineTo(e+n,t+r),s.moveTo(e,t+i-r),s.lineTo(e,t+i),s.lineTo(e+r,t+i),s.moveTo(e+n,t+i-a-r*.5),s.lineTo(e+n,t+i-a),s.lineTo(e+n-a,t+i),s.lineTo(e+n-a-r*.6,t+i),s.stroke(),s.restore()}function bx(s){const n=document.createElement("canvas");n.width=640,n.height=860;const i=n.getContext("2d");if(!i)return n;const a=Kr(s.stats,s.challenge),r=s.stats.rank||a.rank,o=s.stats.title||a.title,l=xx[r],h=Ds(s.playerName),c=Math.max(0,Math.floor(s.stats.score)).toLocaleString("en-US"),d=i.createLinearGradient(0,0,640,860);d.addColorStop(0,"#040810"),d.addColorStop(.5,"#091321"),d.addColorStop(1,"#050912"),i.fillStyle=d,i.fillRect(0,0,640,860);const u=i.createRadialGradient(640*.5,224,16,640*.5,224,260);u.addColorStop(0,l.soft),u.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=u,i.fillRect(0,0,640,860);const f=i.createRadialGradient(640*.18,760,10,640*.18,760,220);f.addColorStop(0,"rgba(86, 220, 248, 0.08)"),f.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=f,i.fillRect(0,0,640,860),i.strokeStyle="rgba(130, 184, 224, 0.045)",i.lineWidth=1;for(let O=0;O<=640;O+=32)i.beginPath(),i.moveTo(O+.5,0),i.lineTo(O+.5,860),i.stroke();for(let O=0;O<=860;O+=32)i.beginPath(),i.moveTo(0,O+.5),i.lineTo(640,O+.5),i.stroke();_i(i,22,22,596,816,18),i.strokeStyle="rgba(130, 184, 224, 0.34)",i.lineWidth=1,i.stroke(),Wd(i,22,22,596,816,18,20,l.line),i.fillStyle="rgba(130, 184, 224, 0.28)";for(let O=80;O<=560;O+=16){const q=O%64===0?5:2.5;i.fillRect(O,22,1,q),i.fillRect(O,838-q,1,q)}i.fillStyle="#56dcf8",i.fillRect(48,49,6,6),i.font='700 12px "JetBrains Mono", ui-monospace, monospace',i.textAlign="left",i.textBaseline="top",i.fillStyle="#56dcf8",i.fillText("NEON SKY // TACTICAL FLIGHT DEBRIEF",62,46);const p=s.stats.stageCleared?"STAGE CLEAR":"MISSION REPORT";i.font='800 11px "JetBrains Mono", ui-monospace, monospace';const v=i.measureText(p).width+20;_i(i,592-v,41,v,23,5),i.fillStyle=s.stats.stageCleared?"rgba(66, 230, 173, 0.14)":"rgba(255, 82, 108, 0.14)",i.fill(),i.strokeStyle=s.stats.stageCleared?"rgba(66, 230, 173, 0.72)":"rgba(255, 82, 108, 0.72)",i.lineWidth=1,i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle=s.stats.stageCleared?"#8efad0":"#ff9eb0",i.fillText(p,592-v*.5,53);const g=i.createLinearGradient(48,72,440,108);g.addColorStop(0,"#f8fbff"),g.addColorStop(.65,"#d5e8f7"),g.addColorStop(1,"#7cdcf5"),i.font='900 31px "PingFang SC", "Microsoft YaHei", sans-serif',i.textAlign="left",i.textBaseline="top",i.fillStyle=g,i.fillText("霓虹天穹 · 苍穹截击",48,70),i.fillStyle="rgba(130, 184, 224, 0.2)",i.fillRect(48,114,544,1);const m=640*.5,y=216;i.save(),i.strokeStyle="rgba(130, 184, 224, 0.22)",i.lineWidth=1,i.beginPath(),i.arc(m,y,84,0,Math.PI*2),i.stroke(),i.strokeStyle=l.line,i.lineWidth=1;for(let O=0;O<24;O++){const q=O*Math.PI/12,j=O%6===0?75:O%3===0?78:80.5;i.beginPath(),i.moveTo(m+Math.cos(q)*j,y+Math.sin(q)*j),i.lineTo(m+Math.cos(q)*84,y+Math.sin(q)*84),i.stroke()}i.strokeStyle="rgba(130, 184, 224, 0.2)",i.beginPath(),i.moveTo(m-142,y),i.lineTo(m-94,y),i.moveTo(m+94,y),i.lineTo(m+142,y),i.stroke(),i.restore(),Hd(i,m,y,64);const M=i.createLinearGradient(m-60,y-60,m+60,y+60);M.addColorStop(0,"rgba(16, 26, 44, 0.96)"),M.addColorStop(1,"rgba(6, 11, 20, 0.98)"),i.fillStyle=M,i.fill(),i.lineWidth=1.5,i.strokeStyle=l.primary,i.stroke(),Hd(i,m,y,56),i.lineWidth=1,i.strokeStyle="rgba(238, 245, 251, 0.16)",i.stroke();const _=i.createLinearGradient(m-44,y-34,m+44,y+34);_.addColorStop(0,"#ffffff"),_.addColorStop(.55,l.primary),_.addColorStop(1,l.secondary),i.font=r.length>=3?'900 48px "JetBrains Mono", ui-monospace, monospace':'900 60px "JetBrains Mono", ui-monospace, monospace',i.textAlign="center",i.textBaseline="middle",i.fillStyle=_,i.fillText(r,m,y+2),i.font='800 20px "PingFang SC", "Microsoft YaHei", sans-serif';const A=Math.max(220,i.measureText(`「${o}」`).width+44);_i(i,m-A*.5,310,A,36,8),i.fillStyle=l.soft,i.fill(),i.strokeStyle=l.line,i.lineWidth=1,i.stroke(),i.fillStyle="#eef5fb",i.textAlign="center",i.textBaseline="middle",i.fillText(`「${o}」`,m,328.5),i.font='700 14.5px "JetBrains Mono", "PingFang SC", sans-serif',i.fillStyle="#9bb8d6";const T=s.stats.noDamage&&s.stats.stageCleared?`CALLSIGN · ${h}   //   ★ NO DAMAGE`:`CALLSIGN · ${h}`;i.fillText(T,m,368),_i(i,48,392,544,88,12),i.fillStyle="rgba(6, 12, 22, 0.88)",i.fill(),i.strokeStyle="rgba(86, 220, 248, 0.38)",i.lineWidth=1,i.stroke(),Wd(i,48,392,544,88,12,12,"rgba(86, 220, 248, 0.72)"),i.font='700 11px "JetBrains Mono", ui-monospace, monospace',i.fillStyle="#56dcf8",i.textAlign="center",i.textBaseline="top",i.fillText("FINAL SCORE // TOTAL TELEMETRY",m,404),i.font='900 44px "JetBrains Mono", ui-monospace, monospace',i.fillStyle="#f2f7fc",i.fillText(c,m,422);let S=494;if(s.challenge){const O=Math.floor(s.stats.score)-s.challenge.score,q=O>0,j=q?`★ TARGET CLEAR · 已击败 ${s.challenge.name}（领先 +${O.toLocaleString("en-US")}）`:`◆ TARGET · ${s.challenge.name}（还差 ${(Math.abs(O)+1).toLocaleString("en-US")} 反超）`;_i(i,48,S,544,34,8),i.fillStyle=q?"rgba(12, 42, 32, 0.84)":"rgba(34, 24, 10, 0.82)",i.fill(),i.strokeStyle=q?"rgba(66, 230, 173, 0.72)":"rgba(244, 185, 66, 0.68)",i.lineWidth=1,i.stroke(),i.font='700 13.5px "JetBrains Mono", "PingFang SC", sans-serif',i.fillStyle=q?"#9cffd8":"#ffe6a8",i.textAlign="center",i.textBaseline="middle",i.fillText(j,m,S+17.5),S+=44}const w=[{label:"MAX COMBO // 最高连击",value:`×${s.stats.maxCombo}`,color:"#f4b942"},{label:"CLEARED // 弹幕消除",value:`${s.stats.bulletsCleared.toLocaleString("en-US")}`,color:"#56dcf8"},{label:"SORTIE TIME // 用时",value:yf(s.stats.elapsedTime),color:"#eef5fb"},{label:"ARMAMENT // 主力武装",value:gf[s.stats.dominantWeapon],color:"#c9b2ff"}],D=12,C=(544-D)/2,P=62;w.forEach((O,q)=>{const j=q%2,Ee=Math.floor(q/2),Ie=48+j*(C+D),$=S+Ee*(P+10);_i(i,Ie,$,C,P,8),i.fillStyle="rgba(7, 13, 24, 0.86)",i.fill(),i.strokeStyle="rgba(130, 184, 224, 0.24)",i.lineWidth=1,i.stroke(),i.fillStyle=O.color,i.fillRect(Ie+1,$+9,2,P-12),i.font='700 10.5px "JetBrains Mono", "PingFang SC", sans-serif',i.textAlign="left",i.textBaseline="top",i.fillStyle="#718da8",i.fillText(O.label,Ie+14,$+10),i.font='800 20px "JetBrains Mono", "PingFang SC", sans-serif',i.fillStyle=O.color,i.fillText(O.value,Ie+14,$+30)}),S+=P*2+22;const I=800;i.font='700 11px "JetBrains Mono", "PingFang SC", sans-serif',i.textAlign="left",i.textBaseline="top",i.fillStyle="#7d98b5",i.fillText("TACTICAL LOADOUT // 本局强力构筑",48,S);const G=[];for(const O of s.stats.chosenUpgrades)G.includes(O)||G.push(O);const x=G.slice(0,6);let L=48,B=S+22;if(x.length===0)_i(i,L,B,184,26,5),i.fillStyle="rgba(86, 220, 248, 0.1)",i.fill(),i.strokeStyle="rgba(86, 220, 248, 0.42)",i.lineWidth=1,i.stroke(),i.font='700 12.5px "PingFang SC", "Microsoft YaHei", sans-serif',i.fillStyle="#c4ecfa",i.textBaseline="middle",i.fillText("◆ 纯粹街机裸装突防",L+12,B+13.5);else{i.font='700 12.5px "PingFang SC", "Microsoft YaHei", sans-serif',i.textBaseline="middle";for(const O of x){const q=lx[O]??{name:O,color:"#56dcf8"},j=s.stats.chosenUpgrades.filter($=>$===O).length,Ee=j>1?`◆ ${q.name} ×${j}`:`◆ ${q.name}`,Ie=i.measureText(Ee).width+22;if(L+Ie>592&&(L=48,B+=32),B+26>I-14)break;_i(i,L,B,Ie,26,5),i.fillStyle="rgba(8, 16, 28, 0.92)",i.fill(),i.strokeStyle=q.color,i.lineWidth=1,i.stroke(),i.fillStyle="#eef5fb",i.fillText(Ee,L+11,B+13.5),L+=Ie+9}}i.fillStyle="rgba(130, 184, 224, 0.2)",i.fillRect(48,I-12,544,1);const z=new Date,ne=s.dateText??`${z.getFullYear()}.${String(z.getMonth()+1).padStart(2,"0")}.${String(z.getDate()).padStart(2,"0")}`;return i.font='600 12.5px "PingFang SC", "Microsoft YaHei", sans-serif',i.textAlign="left",i.textBaseline="middle",i.fillStyle="#85a2c2",i.fillText("午休 3 分钟高燃空战 · 发给同事来接招",48,I+11),i.font='700 11.5px "JetBrains Mono", ui-monospace, monospace',i.textAlign="right",i.fillStyle="#5c7896",i.fillText(`DATE ${ne} // AEROSPACE`,592,I+11),n}function _f(s){const e=bx(s);return new Promise((t,n)=>{e.toBlob(i=>{i?t(i):n(new Error("无法导出战报 PNG"))},"image/png")})}function Mf(s,e){const t=URL.createObjectURL(s),n=document.createElement("a");n.href=t,n.download=e,n.style.display="none",document.body.appendChild(n),n.click(),document.body.removeChild(n),window.setTimeout(()=>URL.revokeObjectURL(t),1500)}async function wx(s){const e=await _f(s),t=s.stats.rank||Kr(s.stats,s.challenge).rank,n=Math.max(0,Math.floor(s.stats.score));Mf(e,`neon-sky-${t}-${n}.png`)}async function Tx(s){const e=await _f(s);if(typeof navigator<"u"&&navigator.clipboard?.write&&typeof window<"u"&&"ClipboardItem"in window)try{const i=new ClipboardItem({"image/png":e});return await navigator.clipboard.write([i]),{ok:!0,fallbackDownloaded:!1,message:"战报已复制，去群里晒分吧！"}}catch{}const t=s.stats.rank||Kr(s.stats,s.challenge).rank,n=Math.max(0,Math.floor(s.stats.score));return Mf(e,`neon-sky-${t}-${n}.png`),{ok:!1,fallbackDownloaded:!0,message:"剪贴板暂不支持直接复制图片，已为你下载战报 PNG！"}}const Vd="neon-sky-experience-styles",Ex=`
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
`;function Tt(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ax(s){const e=((s.x+s.w*.5)/X*100).toFixed(3),t=((s.y+s.h*.5)/Ce*100).toFixed(3),n=(s.w/X*100).toFixed(3),i=(s.h/Ce*100).toFixed(3);return`left:${e}%;top:${t}%;width:${n}%;height:${i}%;`}class Cx{hud=new QM;uiRoot=null;hotspotsEl=null;modalHostEl=null;toastEl=null;callbacks=null;lastCtx=null;renderedPhase=null;renderedUpgradeSig="";renderedMuted=null;renderedQualitySig="";renderedMode=null;renderedChallengeSig="";lastViewport=null;resultRecordedForPhase=!1;scoreAnimRaf=null;toastTimer=null;tutorialStep=0;tutorialDisabled=!1;handleKeyDown=e=>{if(!this.callbacks||!this.lastCtx)return;const t=e.target,n=t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||!!t?.isContentEditable,i=this.lastCtx.phase;if(i==="upgrade"){const a=e.code==="Digit1"||e.code==="Numpad1"?0:e.code==="Digit2"||e.code==="Numpad2"?1:e.code==="Digit3"||e.code==="Numpad3"?2:-1;if(a>=0&&a<this.lastCtx.upgradeChoices.length){e.preventDefault();const r=this.lastCtx.upgradeChoices[a];this.callbacks.onSelectUpgrade(r.id);return}}if(n){i==="title"&&e.key==="Enter"&&(e.preventDefault(),t.blur(),this.callbacks.onStartGame());return}if(e.code==="KeyM"){e.preventDefault(),this.callbacks.onToggleMute();return}if(i==="paused"&&(e.code==="Escape"||e.code==="KeyP")){e.preventDefault(),this.callbacks.onResumeGame();return}i==="title"&&e.key==="Enter"&&(e.preventDefault(),this.callbacks.onStartGame())};handleAutoPause=()=>{!this.callbacks||!this.lastCtx||this.lastCtx.phase==="playing"&&this.callbacks.onPauseGame()};handleVisibilityChange=()=>{typeof document<"u"&&document.hidden&&this.handleAutoPause()};mount(e,t){this.unmountListeners(),this.uiRoot=e,this.callbacks=t,this.ensureScopedStyles(),e.innerHTML="";const n=document.createElement("div");n.className="exp-hud-hotspots",n.style.display="none",this.buildHudHotspots(n);const i=document.createElement("div");i.className="exp-modal-host",i.style.display="none",e.appendChild(n),e.appendChild(i),this.hotspotsEl=n,this.modalHostEl=i,this.renderedPhase=null,this.renderedUpgradeSig="",this.renderedMuted=null,this.renderedChallengeSig="",typeof window<"u"&&(window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("blur",this.handleAutoPause)),typeof document<"u"&&document.addEventListener("visibilitychange",this.handleVisibilityChange)}syncViewport(e){this.lastViewport=e,this.hotspotsEl&&(this.hotspotsEl.style.left=`${e.offsetX.toFixed(2)}px`,this.hotspotsEl.style.top=`${e.offsetY.toFixed(2)}px`,this.hotspotsEl.style.right="auto",this.hotspotsEl.style.bottom="auto",this.hotspotsEl.style.width=`${(X*e.scale).toFixed(2)}px`,this.hotspotsEl.style.height=`${(Ce*e.scale).toFixed(2)}px`)}sync(e){if(this.lastCtx=e,!this.modalHostEl||!this.hotspotsEl)return;this.lastViewport&&this.syncViewport(this.lastViewport);const t=e.phase==="playing";this.hotspotsEl.style.display=t?"block":"none",this.modalHostEl.style.display=t?"none":"block",(e.phase==="playing"||e.phase==="title")&&(this.resultRecordedForPhase=!1);const n=e.phase==="upgrade"?e.upgradeChoices.map(f=>f.id).join("|"):"",i=e.challenge?`${e.challenge.name}:${e.challenge.score}`:"",a=`${e.settings.qualityPreference??"auto"}:${e.settings.qualityTier??"high"}`,r=e.settings.gameMode??"campaign",o=e.phase!==this.renderedPhase,l=e.phase==="upgrade"&&n!==this.renderedUpgradeSig,h=e.settings.muted!==this.renderedMuted,c=a!==this.renderedQualitySig,d=e.phase==="title"&&r!==this.renderedMode,u=e.phase==="title"&&i!==this.renderedChallengeSig;if(o||l||u||d){this.stopScoreAnim();const f=this.renderedPhase;this.renderedPhase=e.phase,this.renderedUpgradeSig=n,this.renderedMuted=e.settings.muted,this.renderedQualitySig=a,this.renderedMode=r,this.renderedChallengeSig=i,this.renderCurrentPhase(e),e.phase==="playing"&&f!=="playing"&&(this.tutorialDisabled=yx(),!e.settings.muted&&!gx()&&(vx(!0),this.showToast("可点右上角关闭声音")));return}if(e.phase==="playing"&&!this.tutorialDisabled&&this.tutorialStep<3){const f=e.stats.elapsedTime;this.tutorialStep===0&&f>=3.2?(this.tutorialStep=1,this.showToast("① 拖动屏幕操控战机，主炮自动持续开火")):this.tutorialStep===1&&(f>=9||e.stats.skillsUsed>0)?(this.tutorialStep=2,this.showToast("② 点击左下角技能环可释放 EMP 清屏消弹")):this.tutorialStep===2&&(f>=16||e.stats.grazeCount>0)&&(this.tutorialStep=3,this.tutorialDisabled=!0,Sx(!0),this.showToast("③ 贴近敌弹擦弹可快速充能并叠高连击倍率"))}h&&(this.renderedMuted=e.settings.muted,Sf(e.settings.muted),this.updateMuteButtonsText(e.settings.muted)),c&&(this.renderedQualitySig=a,this.updateQualityButtonsText(e.settings.qualityPreference??"auto",e.settings.qualityTier??"high"))}renderHud(e,t){this.hud.render(e,t)}showToast(e){if(!this.uiRoot)return;this.toastEl&&(this.toastEl.remove(),this.toastEl=null),this.toastTimer!==null&&(window.clearTimeout(this.toastTimer),this.toastTimer=null);const t=document.createElement("div");t.className="toast-pill",t.setAttribute("role","status"),t.textContent=e,this.uiRoot.appendChild(t),this.toastEl=t,this.toastTimer=window.setTimeout(()=>{this.toastEl===t&&(t.remove(),this.toastEl=null),this.toastTimer=null},2600)}dispose(){this.stopScoreAnim(),this.unmountListeners(),this.toastTimer!==null&&(window.clearTimeout(this.toastTimer),this.toastTimer=null)}buildHudHotspots(e){const t=(i,a,r,o)=>{const l=document.createElement("button");l.type="button",l.className=r?"exp-hotspot-btn exp-hotspot-btn--circle":"exp-hotspot-btn",l.setAttribute("aria-label",a),l.setAttribute("style",Ax(i));const h=c=>{c.stopPropagation()};l.addEventListener("pointerdown",c=>{c.stopPropagation(),c.preventDefault(),o()}),l.addEventListener("touchstart",h,{passive:!0}),l.addEventListener("click",c=>{c.stopPropagation()}),e.appendChild(l)};t(Gi.mute,"切换静音",!1,()=>{this.callbacks?.onToggleMute()}),t(Gi.pause,"暂停游戏",!1,()=>{this.callbacks?.onPauseGame()});const n=[{id:"emp",label:"释放 EMP 电磁脉冲"},{id:"storm",label:"释放浮游炮风暴"},{id:"beam",label:"释放轨道歼星炮"}];for(const i of n)t(Gi.skills[i.id],i.label,!0,()=>{this.callbacks?.onTriggerSkill(i.id)})}renderCurrentPhase(e){if(this.modalHostEl)switch(this.modalHostEl.innerHTML="",e.phase){case"playing":break;case"title":this.renderTitleScreen(e);break;case"paused":this.renderPauseOverlay(e);break;case"upgrade":this.renderUpgradeOverlay(e);break;case"victory":case"gameover":this.renderResultOverlay(e);break}}renderTitleScreen(e){if(!this.modalHostEl)return;const t=e.settings.playerName||$l(),n=Kl(),i=e.challenge?`
        <div class="challenge-banner exp-section">
          <span>◆ <strong>${Tt(e.challenge.name)}</strong> 发起战绩挑战</span>
          <strong style="font-family:var(--font-mono)">${e.challenge.score.toLocaleString("en-US")} PTS</strong>
        </div>
      `:"",a=n.length===0?'<div class="exp-lb-empty">今日榜首虚位以待，来打一局刷新纪录！</div>':`<div class="leaderboard-list">${n.map((l,h)=>`
              <div class="leaderboard-row">
                <span class="exp-lb-rank">#${h+1}</span>
                <span class="exp-lb-name" title="${Tt(l.title)}">${Tt(l.name)}</span>
                <span class="exp-lb-grade">${Tt(l.rank)}</span>
                <span class="exp-lb-score">${l.score.toLocaleString("en-US")}</span>
              </div>
            `).join("")}</div>`,r=document.createElement("div");r.className="overlay-backdrop",r.innerHTML=`
      <section class="glass-panel" aria-label="游戏主界面">
        <div class="exp-top-bar">
          <div class="panel-eyebrow" style="margin-bottom:0">NEON SKY // TACTICAL SORTIE</div>
          <button
            type="button"
            class="exp-mute-pill ${e.settings.muted?"exp-mute-pill--muted":"exp-mute-pill--on"}"
            data-action="toggle-mute"
            aria-pressed="${e.settings.muted?"true":"false"}"
          >
            ${e.settings.muted?"🔇 声音：已静音":"🔊 声音：已开启"}
          </button>
        </div>

        <h1 class="panel-title">霓虹天穹 · 苍穹截击</h1>
        <p class="panel-subtitle">午休 3 分钟高燃空战 · 单手穿梭弹幕，一炮清屏晒战报</p>

        ${i}

        <div class="exp-section">
          <label class="exp-label" for="exp-player-name">
            <span>机师呼号 CALLSIGN</span>
            <span style="color:var(--text-muted);font-weight:600">战报 / 榜单</span>
          </label>
          <input
            id="exp-player-name"
            class="input-cyber"
            type="text"
            maxlength="14"
            placeholder="输入你的昵称，如：午休王牌"
            value="${Tt(t)}"
          />
        </div>

        <div class="exp-section">
          <div class="exp-label">
            <span>出击模式 SORTIE MODE</span>
            <span style="color:var(--text-muted);font-weight:600">${Tt(mf())}</span>
          </div>
          <div class="exp-mode-tabs" role="radiogroup" aria-label="选择游戏模式">
            <button type="button" class="exp-mode-btn ${(e.settings.gameMode??"campaign")==="campaign"?"is-active":""}" data-mode="campaign">
              战役 · 5幕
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
            ▸ 立即出击 · ${e.settings.gameMode==="daily"?"每日挑战":e.settings.gameMode==="endless"?"无尽突防":"开始作战"}
          </button>
        </div>

        <div class="exp-controls-strip" aria-label="操作说明">
          <div class="exp-controls-item"><span class="exp-kbd">鼠标/触屏</span><span>单手移动·自动开火</span></div>
          <div class="exp-controls-item"><span class="exp-kbd">Q / 左键</span><span>EMP 清弹转分</span></div>
          <div class="exp-controls-item"><span class="exp-kbd">E / 右键</span><span>浮游炮火力风暴</span></div>
          <div class="exp-controls-item"><span class="exp-kbd">空格</span><span>轨道歼星光柱</span></div>
        </div>

        <div class="exp-section">
          <div class="exp-label">
            <span>本地王牌榜 TOP 5</span>
            <span style="color:var(--text-muted);font-weight:600">LOCAL RANK</span>
          </div>
          ${a}
        </div>
      </section>
    `;const o=r.querySelector("#exp-player-name");if(o){const l=()=>{const h=Ko(o.value);this.callbacks?.onUpdatePlayerName(h)};o.addEventListener("input",()=>{const h=o.value.replace(/[\u0000-\u001F\u007F<>]/g,"").slice(0,14);h.trim()&&(Ko(h),this.callbacks?.onUpdatePlayerName(h.trim()))}),o.addEventListener("blur",l)}r.querySelector('[data-action="start-game"]')?.addEventListener("click",()=>{if(o){const l=Ko(o.value);this.callbacks?.onUpdatePlayerName(l)}this.callbacks?.onStartGame()}),r.querySelectorAll("[data-mode]").forEach(l=>{l.addEventListener("click",()=>{const h=l.getAttribute("data-mode");h&&this.callbacks?.onSelectMode?.(h)})}),r.querySelector('[data-action="toggle-mute"]')?.addEventListener("click",()=>{this.callbacks?.onToggleMute()}),this.modalHostEl.appendChild(r)}renderPauseOverlay(e){if(!this.modalHostEl)return;const t=e.settings.qualityPreference??"auto",n=e.settings.qualityTier??"high",i=this.formatQualityButtonText(t,n),a=e.settings.rendererMode==="3d"?"渲染：3D 立体":"渲染：2D 经典",r=document.createElement("div");r.className="overlay-backdrop",r.innerHTML=`
      <section class="glass-panel" aria-label="暂停菜单">
        <div class="panel-eyebrow">SYSTEM PAUSED</div>
        <h2 class="panel-title">作战暂停</h2>
        <p class="panel-subtitle">
          当前幕次：${Tt(e.stage.actLabel)} · 得分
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
            <button type="button" class="btn-neon btn-neon--secondary exp-btn-sm" data-action="cycle-quality">
              ${Tt(i)}
            </button>
          </div>
          <button type="button" class="btn-neon btn-neon--secondary exp-btn-sm" data-action="toggle-renderer">
            ◈ ${Tt(a)}（切换重载）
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
        <div class="panel-eyebrow">TACTICAL OVERDRIVE // SELECT 1 OF 3</div>
        <h2 class="panel-title">战术强化三选一</h2>
        <p class="panel-subtitle">点击卡牌或按数字键 <strong>1 / 2 / 3</strong> 秒选，立即武装升格</p>
        <div class="upgrade-grid"></div>
      </section>
    `;const i=n.querySelector(".upgrade-grid");i&&t.forEach((a,r)=>{const o=a.accent||"#38e8ff",l=e.player.perks.stacks[a.id]??0,h=a.maxStacks>1?`<span class="exp-upgrade-stack">Lv.${l}/${a.maxStacks}</span>`:"",c=$_(e,a.id),d=c?`<span class="exp-synergy-badge">★ 协同进化 · ${Tt(c.title)}</span>`:"",u=document.createElement("button");u.type="button",u.className="upgrade-card",u.style.setProperty("--card-accent",`${c?"#f4b942":o}99`),u.innerHTML=`
          <div class="upgrade-card__icon" style="border-color:${o}70;color:${o}">
            ${Tt(a.icon||"⚡")}
          </div>
          <div>
            <div>
              <span class="upgrade-card__tag" style="color:${o};border-color:${o}55;background:${o}1a">
                ${Tt(a.tag)}
              </span>
              ${h}
              ${d}
            </div>
            <div class="upgrade-card__title">${Tt(a.title)}</div>
            <div class="upgrade-card__desc">${Tt(a.description)}</div>
          </div>
          <span class="exp-upgrade-key" style="color:${o};border-color:${o}77">${r+1}</span>
        `,u.addEventListener("click",()=>{this.callbacks?.onSelectUpgrade(a.id)}),i.appendChild(u)}),this.modalHostEl.appendChild(n)}renderResultOverlay(e){if(!this.modalHostEl)return;const t=e.phase==="victory";e.stats.stageCleared=t||e.stats.stageCleared;const n=Kr(e.stats,e.challenge);e.stats.rank=n.rank,e.stats.title=n.title,e.stats.challengeBeaten=!!(e.challenge&&e.stats.score>e.challenge.score);const i=e.settings.playerName||$l(),a=Kl(),r=a.length>0?a[0].score:0,o=_x(e.stats.score,n.rank,r);this.resultRecordedForPhase||(this.resultRecordedForPhase=!0,Mx({name:i,score:Math.floor(e.stats.score),rank:n.rank,title:n.title,weapon:e.stats.dominantWeapon,cleared:e.stats.stageCleared,mode:e.stage.mode}));const l=e.challenge?(()=>{const p=Math.floor(e.stats.score)-e.challenge.score;return p>0?`
              <div class="challenge-banner exp-section" style="border-color:rgba(66,230,173,0.62);border-left-color:#42e6ad;background:rgba(12,44,34,0.52);color:#aefee0">
                <span>★ TARGET CLEAR · 已超越 <strong>${Tt(e.challenge.name)}</strong></span>
                <strong style="font-family:var(--font-mono)">+${p.toLocaleString("en-US")}</strong>
              </div>
            `:`
            <div class="challenge-banner exp-section">
              <span>◆ 距离超越 <strong>${Tt(e.challenge.name)}</strong> 还差</span>
              <strong style="font-family:var(--font-mono)">${(Math.abs(p)+1).toLocaleString("en-US")} PTS</strong>
            </div>
          `})():"",h=e.stats.noDamage&&e.stats.stageCleared?" · ★ 全程无伤":"",c=document.createElement("div");c.className="overlay-backdrop",c.innerHTML=`
      <section class="glass-panel ${t?"glass-panel--gold":""}" aria-label="战绩结算">
        <div class="panel-eyebrow">${t?"MISSION ACCOMPLISHED":"SIGNAL LOST // DEBRIEF"}</div>
        <h2 class="panel-title">${t?"苍穹净空 · 作战胜利":"突防中止 · 战绩结算"}</h2>

        <div class="exp-result-hero">
          <div class="rank-badge">${Tt(n.rank)}</div>
          <div class="exp-result-meta">
            <div class="exp-result-title">「${Tt(n.title)}」</div>
            <div class="exp-result-score" data-role="animated-score">0</div>
            <div class="exp-result-tagline">${Tt(i)}${h} · ${Tt(n.tagline)}</div>
          </div>
        </div>

        ${l}

        <div class="exp-goal-box">
          <div class="${o.pbBroken?"exp-goal-box__pb--new":""}">◆ ${Tt(o.pbText)}</div>
          <div>▸ ${Tt(o.nextRankText)}</div>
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
            <div class="stat-box__value">${yf(e.stats.elapsedTime)}</div>
          </div>
          <div class="stat-box">
            <div class="stat-box__label">ARMAMENT // 主力武装</div>
            <div class="stat-box__value" style="font-size:13.5px;color:#c9b2ff">${Tt(gf[e.stats.dominantWeapon])}</div>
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
    `;const d={playerName:i,stats:{...e.stats,chosenUpgrades:[...e.stats.chosenUpgrades]},challenge:e.challenge?{...e.challenge}:null},u=c.querySelector('[data-action="copy-card"]');u?.addEventListener("click",()=>{u.disabled||(u.disabled=!0,Tx(d).then(p=>{this.showToast(p.message)}).catch(()=>{this.showToast("战报生成失败，请重试下载 PNG")}).finally(()=>{u.disabled=!1}))}),c.querySelector('[data-action="download-card"]')?.addEventListener("click",()=>{wx(d).then(()=>{this.showToast("战报 PNG 已开始下载！")}).catch(()=>{this.showToast("下载战报失败，请稍后重试")})}),c.querySelector('[data-action="copy-challenge"]')?.addEventListener("click",()=>{px({name:i,score:Math.floor(e.stats.score),rank:n.rank,title:n.title,mode:e.stage.mode,dailyDate:e.stage.dailySeedDate}).then(p=>{this.showToast(p.message)})}),c.querySelector('[data-action="restart"]')?.addEventListener("click",()=>{this.callbacks?.onRestartGame()}),c.querySelector('[data-action="title"]')?.addEventListener("click",()=>{this.callbacks?.onReturnTitle()}),this.modalHostEl.appendChild(c);const f=c.querySelector('[data-role="animated-score"]');f&&this.startScoreAnim(f,Math.max(0,Math.floor(e.stats.score)))}startScoreAnim(e,t){if(this.stopScoreAnim(),t<=0){e.textContent="0";return}const n=performance.now(),i=880,a=r=>{const o=Math.min(1,(r-n)/i),l=o>=1?1:1-Math.pow(2,-10*o);e.textContent=Math.floor(t*l).toLocaleString("en-US"),o<1?this.scoreAnimRaf=window.requestAnimationFrame(a):(e.textContent=t.toLocaleString("en-US"),this.scoreAnimRaf=null)};this.scoreAnimRaf=window.requestAnimationFrame(a)}stopScoreAnim(){this.scoreAnimRaf!==null&&typeof window<"u"&&(window.cancelAnimationFrame(this.scoreAnimRaf),this.scoreAnimRaf=null)}formatQualityButtonText(e,t){const n=Zh(e);return e==="auto"?`画质：${n} (${Zh(t)})`:`画质：${n}`}updateQualityButtonsText(e,t){if(!this.modalHostEl)return;const n=this.formatQualityButtonText(e,t);this.modalHostEl.querySelectorAll('[data-action="cycle-quality"]').forEach(a=>{a.textContent=n})}updateMuteButtonsText(e){if(!this.modalHostEl)return;this.modalHostEl.querySelectorAll('[data-action="toggle-mute"]').forEach(n=>{n.setAttribute("aria-pressed",e?"true":"false"),n.classList.contains("exp-mute-pill")&&(n.classList.toggle("exp-mute-pill--muted",e),n.classList.toggle("exp-mute-pill--on",!e)),n.textContent=e?"🔇 声音：已静音":"🔊 声音：已开启"})}ensureScopedStyles(){if(typeof document>"u"||document.getElementById(Vd))return;const e=document.createElement("style");e.id=Vd,e.textContent=Ex,document.head.appendChild(e)}unmountListeners(){typeof window<"u"&&(window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("blur",this.handleAutoPause)),typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange)}}const Rx=["bg_stage1","player_jet","wingman","enemy_scout","enemy_gunship","enemy_laser","enemy_shield_vanguard","enemy_splitter","enemy_splitter_child","enemy_seeker_mine","midboss_cruiser","boss_carrier"],xf="neon_sky_renderer_mode_v1",Px="2d";function Lx(s){if(s)return s;try{const e=window.localStorage.getItem(xf);if(e==="2d"||e==="3d")return e}catch{}return Px}function Dx(s){try{window.localStorage.setItem(xf,s)}catch{}}async function Ix(){const s=document.getElementById("game-canvas"),e=document.getElementById("ui-layer");if(!s||!e)throw new Error("Missing required DOM containers (#game-canvas or #ui-layer)");await Pa.loadAll();const t=ep(),n=zd(),i=$l(),a=mx(),r=new Hp,o=new np;let l=null;const h=Xp();h.setQualityProfile(r.getProfile());let c=Lx(t.renderer),d;if(c==="3d")try{d=new E_({hudCanvas:s,quality:r.getProfile()})}catch(x){console.warn("[NeonSky] WebGL 3D renderer unavailable, falling back to 2D:",x),c="2d",d=new jh({canvas:s,quality:r.getProfile()})}else d=new jh({canvas:s,quality:r.getProfile()});const u=new FM,f=new ox,p=new $M(a),v=new Cx;let g=t.autostart,m=!1;const y={reset(x){u.reset(x)},update(x,L,B){if(x.phase==="playing"){const z=x.unscaledDt>0?x.unscaledDt:L;x.stats.elapsedTime+=z,g&&(x.player.invulnTimer=Math.max(x.player.invulnTimer,.5)),t.autostart&&!m&&(x.input.isTouch||x.input.pointerDown||x.input.moveX!==0||x.input.moveY!==0?m=!0:(x.input.mode="pointer",x.input.isTouch=!1,x.input.pointerActive=!0,x.input.pointerX=270+Math.sin(x.time*1.45)*165,x.input.pointerY=740+Math.cos(x.time*.85)*36))}u.update(x,L,B)},applyUpgradeChoice(x,L){u.applyUpgradeChoice(x,L)},rollUpgradeChoices(x,L){return u.rollUpgradeChoices(x,L)},clearAllEnemyBullets(x,L,B){return u.clearAllEnemyBullets(x,L,B)}},M=new mp({canvas:s,assets:Pa,renderer:d,particles:h,combat:y,stage:f,audio:p,ui:v,challenge:n,playerName:i,onFrameSample:(x,L)=>{if(o.recordFrame(x),r.recordFrame(x),l?.refresh(L),t.autostart){const B=M.getContext();B.phase==="upgrade"&&B.upgradeChoices.length>0&&M.selectUpgrade(B.upgradeChoices[0].id)}},onViewportResize:()=>{v.syncViewport(d.getViewportTransform())}}),_=()=>{const x=M.getContext();x.settings.qualityPreference=r.getPreference(),x.settings.qualityTier=r.getTier(),x.settings.rendererMode=c};if(r.onChange(x=>{h.setQualityProfile(x),d.setQualityProfile(x),v.syncViewport(d.getViewportTransform()),_(),v.sync(M.getContext())}),t.debug){const x=s.parentElement??document.body;l=new ip(x,{getContext:()=>M.getContext(),getAudioState:()=>p.getState(),getQualityLabel:()=>r.getDebugLabel(c),getDrawCalls:()=>d.getDrawCalls(),getExposure:()=>d.getExposure?d.getExposure():null,getPerfTracker:()=>o}),window.addEventListener("keydown",L=>{!d.getExposure||!d.setExposure||(L.code==="BracketLeft"?(d.setExposure(d.getExposure()-.1),l?.refresh(performance.now(),!0)):L.code==="BracketRight"&&(d.setExposure(d.getExposure()+.1),l?.refresh(performance.now(),!0)))})}M.getContext().settings.muted=a,M.getContext().settings.gameMode=t.mode??n?.mode??"campaign",_(),p.setMuted(a);const A=M.getUICallbacks();v.mount(e,{...A,onToggleMute:()=>{A.onToggleMute(),Sf(M.getContext().settings.muted)},onCycleQuality:()=>{r.cyclePreference()},onSetQuality:x=>{r.setPreference(x)},onToggleRenderer:()=>{const x=c==="3d"?"2d":"3d";Dx(x);const L=new URL(window.location.href);L.searchParams.set("renderer",x),window.location.href=L.toString()},onSelectMode:x=>{const L=M.getContext();L.settings.gameMode=x,L.stage.mode=x,v.sync(L)}}),v.syncViewport(d.getViewportTransform()),v.sync(M.getContext());const T=["pointerup","touchend","click","keydown"];let S=!1;const w=()=>{if(S){S=!1;for(const x of T)window.removeEventListener(x,D,!0)}},D=()=>{p.unlock(),p.isRunning()&&w()},C=()=>{if(!(S||p.isRunning())){S=!0;for(const x of T)window.addEventListener(x,D,{capture:!0,passive:!0})}};C(),p.onStateChange(()=>{p.isRunning()?w():C()});const P=()=>{const x=document.hidden;p.onVisibilityChange(x),!x&&!p.isRunning()&&C()};document.addEventListener("visibilitychange",P),window.addEventListener("pageshow",()=>{p.onVisibilityChange(!1),p.isRunning()||C()}),window.addEventListener("focus",()=>{document.hidden||(p.unlock(),p.isRunning()||C())}),window.addEventListener("hashchange",()=>{const x=zd(),L=M.getContext();L.challenge=x,v.sync(L)});const I=()=>(M.getContext().phase!=="playing"&&M.startNewRun(),M.getContext()),G=()=>{const x=M.getContext(),L={};for(const B of Rx)L[B]=Pa.isUsingRealAsset(B);return{phase:x.phase,time:Number(x.time.toFixed(2)),player:{x:Math.round(x.player.x),y:Math.round(x.player.y),hp:x.player.hp,maxHp:x.player.maxHp,shield:x.player.shield,maxShield:x.player.maxShield,energy:Math.round(x.player.energy),maxEnergy:x.player.maxEnergy,weaponType:x.player.weaponType,weaponLevel:x.player.weaponLevel,wingmen:x.player.wingmen,alive:x.player.alive,invulnTimer:Number(x.player.invulnTimer.toFixed(2)),skillCooldowns:{...x.player.skillCooldowns},perks:{...x.player.perks.stacks}},stage:f.getDebugState(x),boss:{...x.boss},stats:{...x.stats,chosenUpgrades:[...x.stats.chosenUpgrades]},challenge:x.challenge?{...x.challenge}:null,upgradeChoices:x.upgradeChoices.map(B=>({...B})),counts:{enemies:x.enemies.length,playerBullets:x.playerBullets.length,enemyBullets:x.enemyBullets.length,pickups:x.pickups.length,particles:x.particles.filter(B=>B.active).length,telegraphs:x.telegraphs.length},assets:{progress:Pa.getLoadProgress(),realLoaded:L}}};if(window.__NEON_SKY_DEBUG__={getState:G,startGame:()=>M.startNewRun(),restartGame:()=>M.startNewRun(),pause:()=>M.pause(),resume:()=>M.resume(),returnToTitle:()=>M.returnToTitle(),jumpToStageTime:x=>{const L=I();return f.jumpToStageTime(L,x),L.stats.elapsedTime=Math.max(L.stats.elapsedTime,Math.max(0,x)),v.sync(L),G()},spawnMidBoss:()=>{const x=I();return f.spawnMidBossNow(x),x.stats.elapsedTime=Math.max(x.stats.elapsedTime,100),v.sync(x),G()},spawnBoss:()=>{const x=I();return f.spawnBossNow(x),x.stats.elapsedTime=Math.max(x.stats.elapsedTime,185),v.sync(x),G()},setBossPhase:x=>{const L=I();let B=L.enemies.find(z=>z.isBoss);return B||(f.spawnBossNow(L),L.stats.elapsedTime=Math.max(L.stats.elapsedTime,185),B=L.enemies.find(z=>z.isBoss)),B&&(B.aiData.introDone=1,B.aiData.invuln=0,B.y=Math.max(B.y,166),x===1?(B.phase=1,L.boss.phase=1,B.hp=B.maxHp):x===2?(B.phase=1,B.hp=Math.floor(B.maxHp*.64)):(B.phase=2,B.hp=Math.floor(B.maxHp*.29)),L.boss.hp=B.hp),G()},grantFullEnergy:()=>{const x=M.getContext();return x.player.energy=x.player.maxEnergy,x.player.skillCooldowns.emp=0,x.player.skillCooldowns.storm=0,x.player.skillCooldowns.beam=0,x.player.energy},setWeapon:(x,L=5,B)=>{const z=I();z.player.weaponType=x,z.player.weaponLevel=Math.max(1,Math.min(5,Math.floor(L))),typeof B=="number"&&(z.player.wingmen=Math.max(0,Math.min(4,Math.floor(B))),Aa(z))},triggerUpgrade:()=>{const x=I(),L=u.rollUpgradeChoices(x,3);return L.length>0&&(x.upgradeChoices=L,x.stage.pendingUpgrade=!1,x.phase="upgrade",x.pushAudio("upgrade_open",1),v.sync(x)),x.upgradeChoices.map(B=>({...B}))},selectUpgrade:x=>{const L=M.getContext();if(L.phase==="upgrade")if(typeof x=="number"){const B=L.upgradeChoices[x];B&&M.selectUpgrade(B.id)}else M.selectUpgrade(x)},triggerSkill:x=>{I(),M.triggerSkill(x)},finishBoss:()=>{const x=I();let L=x.enemies.find(B=>B.isBoss);if(L||(f.spawnBossNow(x),x.stats.elapsedTime=Math.max(x.stats.elapsedTime,185),L=x.enemies.find(B=>B.isBoss)),L){L.aiData.introDone=1,L.aiData.invuln=0,L.y=Math.max(L.y,166),L.phase=3,x.boss.phase=3;for(const B of L.turrets)B.destroyed=!0,B.hp=0;x.boss.turretsRemaining=0,L.hp>0&&(x.stats.score+=L.scoreValue,x.stats.enemiesKilled+=1),L.hp=0,x.boss.hp=0}return G()},triggerGameOver:()=>{const x=I();return x.player.shield=0,x.player.hp=0,x.player.alive=!1,x.phase="gameover",x.pushAudio("gameover_jingle",1),v.sync(x),G()},setInvincible:x=>{g=x},getPerfStats:()=>o.getSnapshot(),resetPerfStats:()=>o.reset(),getAudioState:()=>p.getState(),getQualityLabel:()=>r.getDebugLabel(c),setQualityPreference:x=>r.setPreference(x),getViewportTransform:()=>d.getViewportTransform(),getDrawCalls:()=>d.getDrawCalls(),getRendererMode:()=>c,setExposure:x=>d.setExposure?.(x),getExposure:()=>d.getExposure?d.getExposure():null,clientToGame:(x,L)=>d.clientToGame?d.clientToGame(x,L,s.getBoundingClientRect()):null,setMode:x=>{const L=M.getContext();L.settings.gameMode=x,L.stage.mode=x,v.sync(L)},spawnNewEnemiesShowcase:()=>{const x=I();x.enemies.length=0,x.enemyBullets.length=0,x.telegraphs.length=0,x.playerBullets.length=0,x.screen.bannerTimer=0,x.screen.bannerText="",x.screen.bannerSubtext="";const L=wr(x,108,265,{targetY:265,hpScale:6});L.aiData.step=1,L.aiData.homeX=108,L.fireTimer=9;const B=Wn(x,272,255,{targetY:255,hpScale:6});B.aiData.step=1,B.aiData.homeX=272,B.fireTimer=9;const z=Wn(x,218,378,{isChild:!0,vx:-10,hpScale:4});z.fireTimer=9;const ne=Wn(x,326,378,{isChild:!0,vx:10,hpScale:4});ne.fireTimer=9;const O=zl(x,434,270,{hpScale:6});return O.aiData.step=1,O.aiData.lockTimer=6,O.vy=0,G()}},d.resize(),v.syncViewport(d.getViewportTransform()),M.start(),(t.autostart||t.seek!==null)&&(M.startNewRun(),t.seek!==null)){const x=M.getContext();f.jumpToStageTime(x,t.seek),x.stats.elapsedTime=Math.max(x.stats.elapsedTime,t.seek),v.sync(x)}}Ix();
