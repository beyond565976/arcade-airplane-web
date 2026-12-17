(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(n){if(n.ep)return;n.ep=!0;const a=t(n);fetch(n.href,a)}})();const vf="/arcade-airplane-web/assets/bay-hd-D5t_6tnd.webp",Mf="/arcade-airplane-web/assets/boss_carrier-DR37SOrZ.png",yf="/arcade-airplane-web/assets/enemy_gunship-DfRp9Wgj.png",Sf="/arcade-airplane-web/assets/enemy_laser-CK2S3wRC.png",_f="/arcade-airplane-web/assets/enemy_scout-BD8QzKLN.png",xf="/arcade-airplane-web/assets/enemy_seeker_mine-C4BhS_rq.webp",bf="/arcade-airplane-web/assets/enemy_shield_vanguard-BQ8z7nov.webp",wf="/arcade-airplane-web/assets/enemy_splitter-Dyn3WNft.webp",Tf="/arcade-airplane-web/assets/midboss_cruiser-CasdaT7M.png",Ef="/arcade-airplane-web/assets/skylark-jI2gpmrp.svg",Af="/arcade-airplane-web/assets/wingman-DzeBK48H.png",Uh=Object.assign({"../assets/bay-hd.webp":vf,"../assets/boss_carrier.png":Mf,"../assets/enemy_gunship.png":yf,"../assets/enemy_laser.png":Sf,"../assets/enemy_scout.png":_f,"../assets/enemy_seeker_mine.webp":xf,"../assets/enemy_shield_vanguard.webp":bf,"../assets/enemy_splitter.webp":wf,"../assets/midboss_cruiser.png":Tf,"../assets/skylark.svg":Ef,"../assets/wingman.png":Af}),eo=["bg_stage1","player_jet","wingman","enemy_scout","enemy_gunship","enemy_laser","enemy_shield_vanguard","enemy_splitter","enemy_splitter_child","enemy_seeker_mine","midboss_cruiser","boss_carrier"],Cf={bg_stage1:"bay-hd.webp",player_jet:"skylark.svg",wingman:"wingman.png",enemy_scout:"enemy_scout.png",enemy_gunship:"enemy_gunship.png",enemy_laser:"enemy_laser.png",enemy_shield_vanguard:"enemy_shield_vanguard.webp",enemy_splitter:"enemy_splitter.webp",enemy_splitter_child:"enemy_splitter.webp",enemy_seeker_mine:"enemy_seeker_mine.webp",midboss_cruiser:"midboss_cruiser.png",boss_carrier:"boss_carrier.png"};function Rf(s){const e=Cf[s];if(!e)return;const t=`/${e}`;for(const[n,a]of Object.entries(Uh))if(n.endsWith(t))return a;const i=new RegExp(`/${s}\\.(png|jpg|webp)$`,"i");for(const[n,a]of Object.entries(Uh))if(i.test(n))return a}function xi(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const i=t.getContext("2d");if(!i)throw new Error("Failed to create offscreen 2D canvas context for sprite fallback");return[t,i]}function Pf(s){const e=s instanceof HTMLImageElement?s.naturalWidth:s.width,t=s instanceof HTMLImageElement?s.naturalHeight:s.height;if(e<=0||t<=0)return null;const i=Math.min(.62,240/Math.max(e,t)),n=Math.max(28,Math.round(e*i)),a=Math.max(28,Math.round(t*i)),r=2,[o,l]=xi(n+r*2,a+r*2);return l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high",l.drawImage(s,r,r,n,a),l.globalCompositeOperation="source-in",l.fillStyle="#000000",l.fillRect(0,0,o.width,o.height),l.globalCompositeOperation="source-over",o}function Df(){const[t,i]=xi(540,960),n=i.createLinearGradient(0,0,0,960);n.addColorStop(0,"#07112b"),n.addColorStop(.32,"#0d1b44"),n.addColorStop(.55,"#191b4c"),n.addColorStop(.78,"#0f1c42"),n.addColorStop(1,"#07112b"),i.fillStyle=n,i.fillRect(0,0,540,960);const a=[[95,190,90,"rgba(56, 232, 255, 0.10)"],[410,310,120,"rgba(255, 68, 204, 0.09)"],[160,580,110,"rgba(79, 141, 255, 0.11)"],[390,760,105,"rgba(56, 232, 255, 0.10)"]];for(const[h,c,d,u]of a){const f=i.createRadialGradient(h,c,4,h,c,d);f.addColorStop(0,u),f.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=f,i.fillRect(h-d,c-d,d*2,d*2)}const r=[[70,110,140,56,"rgba(84, 154, 255, 0.10)"],[430,220,170,66,"rgba(180, 96, 255, 0.09)"],[150,440,185,72,"rgba(66, 205, 255, 0.09)"],[400,640,165,62,"rgba(255, 86, 196, 0.08)"],[120,840,160,60,"rgba(92, 168, 255, 0.10)"]];for(const[h,c,d,u,f]of r)for(const p of[-960,0,960]){i.save(),i.translate(h,c+p),i.scale(1,u/d);const v=i.createRadialGradient(0,0,d*.1,0,0,d);v.addColorStop(0,f),v.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=v,i.beginPath(),i.arc(0,0,d,0,Math.PI*2),i.fill(),i.restore()}let o=1337;const l=()=>(o=o*16807%2147483647,(o-1)/2147483646);for(let h=0;h<85;h++){const c=l()*540,d=l()*960,u=.7+l()*1.6;i.fillStyle=h%5===0?"rgba(120, 240, 255, 0.65)":h%7===0?"rgba(255, 140, 225, 0.55)":"rgba(220, 238, 255, 0.45)",i.beginPath(),i.arc(c,d,u,0,Math.PI*2),i.fill()}return t}function Lf(){const[s,e]=xi(160,180);e.translate(80,90);const t=e.createLinearGradient(-64,0,64,0);t.addColorStop(0,"#5a80b8"),t.addColorStop(.5,"#eaf5ff"),t.addColorStop(1,"#5a80b8"),e.fillStyle=t,e.beginPath(),e.moveTo(0,-76),e.lineTo(18,-22),e.lineTo(66,28),e.lineTo(54,48),e.lineTo(18,34),e.lineTo(24,62),e.lineTo(8,72),e.lineTo(0,56),e.lineTo(-8,72),e.lineTo(-24,62),e.lineTo(-18,34),e.lineTo(-54,48),e.lineTo(-66,28),e.lineTo(-18,-22),e.closePath(),e.fill(),e.strokeStyle="#38e8ff",e.lineWidth=2.5,e.stroke(),e.fillStyle="#ffd15c",e.beginPath(),e.moveTo(-48,26),e.lineTo(-20,6),e.lineTo(-18,16),e.lineTo(-42,34),e.closePath(),e.moveTo(48,26),e.lineTo(20,6),e.lineTo(18,16),e.lineTo(42,34),e.closePath(),e.fill();const i=e.createLinearGradient(0,-74,0,62);i.addColorStop(0,"#ffffff"),i.addColorStop(.5,"#cde4ff"),i.addColorStop(1,"#3b588c"),e.fillStyle=i,e.beginPath(),e.moveTo(0,-76),e.lineTo(15,-18),e.lineTo(13,52),e.lineTo(0,62),e.lineTo(-13,52),e.lineTo(-15,-18),e.closePath(),e.fill();const n=e.createLinearGradient(0,-34,0,8);return n.addColorStop(0,"#a6fbff"),n.addColorStop(.5,"#25cfff"),n.addColorStop(1,"#1c4296"),e.fillStyle=n,e.beginPath(),e.ellipse(0,-14,7.5,22,0,0,Math.PI*2),e.fill(),e.fillStyle="#74f7ff",e.beginPath(),e.arc(-11,58,5,0,Math.PI*2),e.arc(11,58,5,0,Math.PI*2),e.fill(),s}function If(){const[s,e]=xi(88,96);return e.translate(44,48),e.fillStyle="#dceeff",e.strokeStyle="#38e8ff",e.lineWidth=2,e.beginPath(),e.moveTo(0,-34),e.lineTo(28,14),e.lineTo(12,28),e.lineTo(0,18),e.lineTo(-12,28),e.lineTo(-28,14),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#ffd15c",e.beginPath(),e.arc(0,-4,7,0,Math.PI*2),e.fill(),e.fillStyle="#38e8ff",e.beginPath(),e.arc(0,-4,3.5,0,Math.PI*2),e.fill(),s}function kf(){const[s,e]=xi(104,110);e.translate(52,55);const t=e.createLinearGradient(0,-44,0,46);return t.addColorStop(0,"#2a3758"),t.addColorStop(.55,"#475982"),t.addColorStop(1,"#1d2640"),e.fillStyle=t,e.beginPath(),e.moveTo(0,44),e.lineTo(14,10),e.lineTo(44,-20),e.lineTo(36,-34),e.lineTo(12,-18),e.lineTo(0,-40),e.lineTo(-12,-18),e.lineTo(-36,-34),e.lineTo(-44,-20),e.lineTo(-14,10),e.closePath(),e.fill(),e.strokeStyle="#38e8ff",e.lineWidth=2,e.stroke(),e.fillStyle="#ff44cc",e.beginPath(),e.ellipse(0,8,6,13,0,0,Math.PI*2),e.fill(),s}function Uf(){const[s,e]=xi(144,144);e.translate(72,72);const t=e.createLinearGradient(-56,-40,56,54);return t.addColorStop(0,"#2c294f"),t.addColorStop(.5,"#4f4a7f"),t.addColorStop(1,"#221f3d"),e.fillStyle=t,e.beginPath(),e.moveTo(0,56),e.lineTo(28,36),e.lineTo(58,12),e.lineTo(52,-32),e.lineTo(22,-48),e.lineTo(-22,-48),e.lineTo(-52,-32),e.lineTo(-58,12),e.lineTo(-28,36),e.closePath(),e.fill(),e.strokeStyle="#b46cff",e.lineWidth=2.5,e.stroke(),e.fillStyle="#1b1d36",e.fillRect(-34,12,12,36),e.fillRect(22,12,12,36),e.fillStyle="#ff54c8",e.beginPath(),e.arc(0,2,14,0,Math.PI*2),e.fill(),e.fillStyle="#ffe5ff",e.beginPath(),e.arc(0,2,6,0,Math.PI*2),e.fill(),s}function Nf(){const[s,e]=xi(124,126);return e.translate(62,63),e.fillStyle="#242347",e.strokeStyle="#ff44cc",e.lineWidth=2.4,e.beginPath(),e.moveTo(0,50),e.lineTo(20,14),e.lineTo(50,-6),e.lineTo(36,-42),e.lineTo(10,-28),e.lineTo(0,-46),e.lineTo(-10,-28),e.lineTo(-36,-42),e.lineTo(-50,-6),e.lineTo(-20,14),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#c86cff",e.beginPath(),e.moveTo(0,38),e.lineTo(12,0),e.lineTo(0,-18),e.lineTo(-12,0),e.closePath(),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(0,4,5,0,Math.PI*2),e.fill(),s}function Ff(){const[s,e]=xi(360,240);e.translate(180,118);const t=e.createLinearGradient(0,-96,0,100);t.addColorStop(0,"#242d4c"),t.addColorStop(.5,"#465884"),t.addColorStop(1,"#1b223b"),e.fillStyle=t,e.beginPath(),e.moveTo(0,96),e.lineTo(34,62),e.lineTo(66,26),e.lineTo(156,4),e.lineTo(166,-34),e.lineTo(118,-76),e.lineTo(44,-64),e.lineTo(24,-92),e.lineTo(-24,-92),e.lineTo(-44,-64),e.lineTo(-118,-76),e.lineTo(-166,-34),e.lineTo(-156,4),e.lineTo(-66,26),e.lineTo(-34,62),e.closePath(),e.fill(),e.strokeStyle="#4adfff",e.lineWidth=3,e.stroke();for(const n of[-98,98])e.fillStyle="#1b2038",e.strokeStyle="#b46cff",e.lineWidth=2.5,e.beginPath(),e.arc(n,-12,24,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#38e8ff",e.beginPath(),e.arc(n,-12,9,0,Math.PI*2),e.fill();const i=e.createRadialGradient(0,10,4,0,10,28);return i.addColorStop(0,"#ffffff"),i.addColorStop(.45,"#52e8ff"),i.addColorStop(1,"rgba(82, 232, 255, 0)"),e.fillStyle=i,e.beginPath(),e.arc(0,10,28,0,Math.PI*2),e.fill(),s}function Bf(){const[s,e]=xi(480,320);e.translate(240,152);const t=e.createLinearGradient(0,-135,0,145);t.addColorStop(0,"#1e213d"),t.addColorStop(.45,"#3b4570"),t.addColorStop(1,"#191b33"),e.fillStyle=t,e.beginPath(),e.moveTo(0,142),e.lineTo(48,104),e.lineTo(86,56),e.lineTo(208,34),e.lineTo(228,-24),e.lineTo(182,-108),e.lineTo(94,-84),e.lineTo(54,-130),e.lineTo(-54,-130),e.lineTo(-94,-84),e.lineTo(-182,-108),e.lineTo(-228,-24),e.lineTo(-208,34),e.lineTo(-86,56),e.lineTo(-48,104),e.closePath(),e.fill(),e.strokeStyle="#ff44cc",e.lineWidth=3.5,e.stroke(),e.strokeStyle="#38e8ff",e.lineWidth=2.5,e.beginPath(),e.moveTo(-170,-14),e.lineTo(-74,24),e.moveTo(170,-14),e.lineTo(74,24),e.stroke();for(const n of[-138,138])e.fillStyle="#171930",e.strokeStyle="#38e8ff",e.lineWidth=2.5,e.beginPath(),e.arc(n,-6,30,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#ff66d4",e.beginPath(),e.arc(n,-6,11,0,Math.PI*2),e.fill();const i=e.createRadialGradient(0,18,6,0,18,46);return i.addColorStop(0,"#ffffff"),i.addColorStop(.35,"#ff52cf"),i.addColorStop(.75,"rgba(255, 68, 204, 0.45)"),i.addColorStop(1,"rgba(255, 68, 204, 0)"),e.fillStyle=i,e.beginPath(),e.arc(0,18,46,0,Math.PI*2),e.fill(),s}function Of(s){let e=s;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}function Gn(s,e){s.beginPath();for(let t=0;t<e.length;t++){const[i,n]=e[t];t===0?s.moveTo(i,n):s.lineTo(i,n)}for(let t=e.length-1;t>=0;t--){const[i,n]=e[t];i===0&&(t===0||t===e.length-1)||s.lineTo(-i,n)}s.closePath()}function Ai(s,e){s.beginPath();for(let t=0;t<e.length;t++){const[i,n]=e[t];t===0?s.moveTo(i,n):s.lineTo(i,n)}s.closePath()}function Wr(s,e,t=1.45){for(let i=0;i<e.length;i++){const[n,a]=e[i];s.fillStyle="rgba(7, 11, 20, 0.78)",s.beginPath(),s.arc(n+.4,a+.5,t,0,Math.PI*2),s.fill(),s.fillStyle="rgba(224, 238, 255, 0.58)",s.beginPath(),s.arc(n-.35,a-.35,t*.58,0,Math.PI*2),s.fill()}}function Xd(s,e,t,i,n,a=4){s.fillStyle="#0c111d",s.fillRect(e,t,i,n),s.strokeStyle="rgba(180, 204, 232, 0.34)",s.lineWidth=1,s.strokeRect(e,t,i,n);const r=n/(a+1);for(let o=1;o<=a;o++){const l=t+r*o;s.strokeStyle="rgba(128, 152, 184, 0.52)",s.lineWidth=1.1,s.beginPath(),s.moveTo(e+1.5,l),s.lineTo(e+i-1.5,l),s.stroke()}}function Vr(s,e,t,i,n=120){const a=Of(i);s.save(),s.setTransform(1,0,0,1,0,0),s.globalCompositeOperation="source-atop";for(let o=0;o<n;o++){const l=a()*e,h=a()*t,c=5+a()*14,d=a()>.48;s.strokeStyle=d?`rgba(235, 245, 255, ${(.04+a()*.08).toFixed(3)})`:`rgba(6, 10, 18, ${(.06+a()*.11).toFixed(3)})`,s.lineWidth=.7+a()*.9,s.beginPath(),s.moveTo(l,h),s.lineTo(l+(a()-.5)*2.5,h+c),s.stroke()}for(let o=0;o<Math.floor(n*.25);o++){const l=a()*e,h=a()*t,c=.6+a()*1.1;s.fillStyle=a()>.5?"rgba(240, 248, 255, 0.14)":"rgba(10, 14, 24, 0.18)",s.fillRect(l,h,c,c)}const r=s.createLinearGradient(0,0,e,t);r.addColorStop(0,"rgba(255, 248, 232, 0.14)"),r.addColorStop(.42,"rgba(220, 236, 255, 0.03)"),r.addColorStop(.68,"rgba(12, 20, 38, 0.08)"),r.addColorStop(1,"rgba(6, 10, 22, 0.24)"),s.fillStyle=r,s.fillRect(0,0,e,t),s.restore()}function Gf(){const[t,i]=xi(192,168);i.translate(192*.5,168*.5);for(const u of[-1,1]){const f=u*24,p=i.createLinearGradient(f-12,-74,f+12,-48);p.addColorStop(0,u<0?"#a8bdd4":"#7387a0"),p.addColorStop(.45,"#3b4a62"),p.addColorStop(1,"#121928"),i.fillStyle=p,i.beginPath(),i.moveTo(f-10,-48),i.lineTo(f-8,-73),i.lineTo(f+8,-73),i.lineTo(f+10,-48),i.closePath(),i.fill(),i.strokeStyle="#0c111e",i.lineWidth=1.4,i.stroke();for(const g of[-68,-62,-56])i.strokeStyle=g===-68?"rgba(215, 232, 248, 0.45)":"rgba(12, 18, 30, 0.72)",i.lineWidth=1.4,i.beginPath(),i.moveTo(f-8.5,g),i.lineTo(f+8.5,g),i.stroke();const v=[[u*33,-44],[u*47,-70],[u*55,-62],[u*44,-30]];Ai(i,v);const m=i.createLinearGradient(-55,-70,55,-30);m.addColorStop(0,"#9fb4cb"),m.addColorStop(.5,"#4b5f7a"),m.addColorStop(1,"#1b263a"),i.fillStyle=m,i.fill(),i.strokeStyle="#0e1524",i.lineWidth=1.3,i.stroke()}Gn(i,[[0,-64],[16,-60],[38,-48],[76,-24],[86,4],[82,34],[62,52],[34,62],[0,66]]);const a=i.createLinearGradient(-84,-60,84,64);a.addColorStop(0,"#c0d2e6"),a.addColorStop(.28,"#839ab5"),a.addColorStop(.58,"#465b78"),a.addColorStop(.84,"#24334b"),a.addColorStop(1,"#141e30"),i.fillStyle=a,i.fill(),i.strokeStyle="rgba(13, 20, 34, 0.68)",i.lineWidth=1.2,i.stroke(),i.strokeStyle="rgba(238, 248, 255, 0.62)",i.lineWidth=1.4,i.beginPath(),i.moveTo(-16,-59),i.lineTo(-38,-47),i.lineTo(-75,-23),i.lineTo(-85,4),i.stroke();for(const u of[-1,1]){const f=[[u*28,-36],[u*68,-16],[u*76,12],[u*66,36],[u*34,34],[u*26,2]];i.save(),i.translate(1.8,2.2),Ai(i,f),i.fillStyle="rgba(5, 9, 18, 0.56)",i.fill(),i.restore(),Ai(i,f);const p=i.createLinearGradient(-74,-28,74,38);p.addColorStop(0,"#4f7aa8"),p.addColorStop(.35,"#2d4f7a"),p.addColorStop(.7,"#1c3456"),p.addColorStop(1,"#112038"),i.fillStyle=p,i.fill(),i.strokeStyle="rgba(12, 21, 38, 0.65)",i.lineWidth=1.1,i.stroke(),i.strokeStyle="rgba(9, 15, 28, 0.72)",i.lineWidth=1.2,i.beginPath(),i.moveTo(u*31,-10),i.lineTo(u*72,2),i.moveTo(u*46,-26),i.lineTo(u*52,34),i.stroke(),i.strokeStyle=u<0?"rgba(195, 228, 255, 0.42)":"rgba(150, 195, 238, 0.24)",i.lineWidth=1,i.beginPath(),i.moveTo(u*29,-35),i.lineTo(u*67,-15),i.stroke(),Xd(i,u<0?-56:36,-26,20,14,3)}const r=[[0,-58],[22,-46],[26,28],[16,48],[0,52]];i.save(),i.translate(1.5,2),Gn(i,r),i.fillStyle="rgba(5, 9, 18, 0.54)",i.fill(),i.restore(),Gn(i,r);const o=i.createLinearGradient(-26,-54,28,52);o.addColorStop(0,"#cfddec"),o.addColorStop(.4,"#7d94b0"),o.addColorStop(.75,"#3b4e69"),o.addColorStop(1,"#1e2a3f"),i.fillStyle=o,i.fill(),i.strokeStyle="rgba(14, 22, 38, 0.65)",i.lineWidth=1.1,i.stroke(),Gn(i,[[0,-18],[12,-10],[10,14],[0,20]]);const h=i.createLinearGradient(-12,-16,12,18);h.addColorStop(0,"#72b8e8"),h.addColorStop(.35,"#254c78"),h.addColorStop(1,"#0d1a2e"),i.fillStyle=h,i.fill(),i.strokeStyle="#0b1220",i.lineWidth=1.5,i.stroke(),i.strokeStyle="rgba(204, 232, 255, 0.65)",i.lineWidth=1.1,i.beginPath(),i.moveTo(-8,-8),i.lineTo(-4,11),i.stroke(),i.strokeStyle="#182438",i.lineWidth=1.8,i.beginPath(),i.moveTo(-11,2),i.lineTo(11,2),i.stroke();const c=[[0,32],[32,30],[68,22],[76,38],[54,56],[24,65],[0,68]];i.save(),i.translate(1.5,2.2),Gn(i,c),i.fillStyle="rgba(4, 8, 16, 0.62)",i.fill(),i.restore(),Gn(i,c);const d=i.createLinearGradient(-74,24,74,68);d.addColorStop(0,"#c6daf0"),d.addColorStop(.32,"#7390b2"),d.addColorStop(.66,"#334d72"),d.addColorStop(1,"#192842"),i.fillStyle=d,i.fill(),i.strokeStyle="rgba(12, 20, 36, 0.70)",i.lineWidth=1.2,i.stroke(),i.strokeStyle="rgba(8, 14, 26, 0.78)",i.lineWidth=1.5;for(const u of[-36,-14,14,36])i.beginPath(),i.moveTo(u,31),i.lineTo(u*.92,63-Math.abs(u)*.25),i.stroke();for(const u of[-1,1]){const f=u*62,p=42;i.fillStyle="#1b263b",i.strokeStyle="#0a101d",i.lineWidth=1.4,i.beginPath(),i.roundRect(f-9,p-16,18,26,4),i.fill(),i.stroke(),i.fillStyle="#a87d4c",i.fillRect(f-7,p-8,14,4),i.fillRect(f-7,p-1,14,3.5);const v=i.createRadialGradient(f,p+9,1,f,p+9,13);v.addColorStop(0,"#ffffff"),v.addColorStop(.32,"#62f2ff"),v.addColorStop(.68,"rgba(32, 200, 255, 0.42)"),v.addColorStop(1,"rgba(32, 200, 255, 0)"),i.fillStyle=v,i.beginPath(),i.arc(f,p+9,13,0,Math.PI*2),i.fill()}return i.strokeStyle="#3de8ff",i.lineWidth=3.2,i.lineCap="round",i.beginPath(),i.arc(0,12,54,Math.PI*.26,Math.PI*.74),i.stroke(),i.strokeStyle="#e8fdff",i.lineWidth=1.3,i.beginPath(),i.arc(0,12,54,Math.PI*.29,Math.PI*.71),i.stroke(),Wr(i,[[-16,-42],[16,-42],[-18,-24],[18,-24],[-44,-18],[44,-18],[-64,-4],[64,-4],[-64,20],[64,20],[-46,42],[46,42],[-22,48],[22,48],[-10,56],[10,56]]),Vr(i,192,168,3107,150),i.save(),i.strokeStyle="rgba(56, 232, 255, 0.36)",i.lineWidth=7,i.lineCap="round",i.beginPath(),i.arc(0,10,66,Math.PI*.16,Math.PI*.84),i.stroke(),i.strokeStyle="#4cecff",i.lineWidth=2.8,i.beginPath(),i.arc(0,10,66,Math.PI*.18,Math.PI*.82),i.stroke(),i.strokeStyle="#f0feff",i.lineWidth=1.2,i.beginPath(),i.arc(0,10,66,Math.PI*.23,Math.PI*.77),i.stroke(),i.restore(),t}function zf(){const[t,i]=xi(168,156);i.translate(168*.5,156*.5),i.fillStyle="#141022",i.strokeStyle="#090712",i.lineWidth=1.5;for(const a of[-30,0,26])i.fillRect(-18,a-5,36,10),i.strokeRect(-18,a-5,36,10);for(const a of[-1,1]){const r=a*26,o=i.createLinearGradient(r-9,-68,r+9,-46);o.addColorStop(0,a<0?"#9e8dc0":"#655585"),o.addColorStop(.5,"#352b4a"),o.addColorStop(1,"#141022"),i.fillStyle=o,i.beginPath(),i.moveTo(r-8,-46),i.lineTo(r-6,-67),i.lineTo(r+6,-67),i.lineTo(r+8,-46),i.closePath(),i.fill(),i.strokeStyle="#0b0816",i.lineWidth=1.3,i.stroke();const l=[[a*10,-52],[a*30,-56],[a*50,-34],[a*74,-6],[a*70,18],[a*46,40],[a*28,64],[a*14,58],[a*9,28],[a*13,2],[a*9,-24]];Ai(i,l);const h=i.createLinearGradient(-74,-56,74,64);h.addColorStop(0,"#b09bd4"),h.addColorStop(.32,"#69548f"),h.addColorStop(.65,"#3b2c59"),h.addColorStop(1,"#1a122b"),i.fillStyle=h,i.fill(),i.strokeStyle="rgba(12, 8, 24, 0.68)",i.lineWidth=1.2,i.stroke();const c=[[a*14,-40],[a*38,-32],[a*56,-2],[a*44,28],[a*18,44],[a*13,18],[a*17,2]];i.save(),i.translate(1.6,2),Ai(i,c),i.fillStyle="rgba(7, 4, 16, 0.56)",i.fill(),i.restore(),Ai(i,c);const d=i.createLinearGradient(-56,-40,56,44);d.addColorStop(0,"#9b86c4"),d.addColorStop(.42,"#544178"),d.addColorStop(.8,"#2b1f44"),d.addColorStop(1,"#160f26"),i.fillStyle=d,i.fill(),i.strokeStyle="#0e091b",i.lineWidth=1.4,i.stroke();const u=[[a*18,-46],[a*34,-44],[a*37,-34],[a*18,-36]];Ai(i,u),i.fillStyle=a<0?"#c49664":"#805a36",i.fill(),i.strokeStyle="#140c18",i.lineWidth=1.1,i.stroke(),i.strokeStyle="rgba(10, 6, 20, 0.72)",i.lineWidth=1.2,i.beginPath(),i.moveTo(a*20,-14),i.lineTo(a*66,2),i.moveTo(a*22,18),i.lineTo(a*52,26),i.stroke(),Xd(i,a<0?-48:34,-18,14,16,3),a<0&&(i.strokeStyle="rgba(235, 224, 255, 0.55)",i.lineWidth=1.3,i.beginPath(),i.moveTo(-30,-55),i.lineTo(-50,-33),i.lineTo(-73,-6),i.stroke())}Wr(i,[[-22,-26],[22,-26],[-34,-6],[34,-6],[-58,4],[58,4],[-34,24],[34,24],[-22,46],[22,46],[-14,10],[14,10]]),Vr(i,168,156,4219,130);for(const a of[-30,26]){const r=i.createLinearGradient(-16,a,16,a);r.addColorStop(0,"#ff44cc"),r.addColorStop(.5,"#ffffff"),r.addColorStop(1,"#ff44cc"),i.strokeStyle="rgba(255, 64, 208, 0.52)",i.lineWidth=6.5,i.beginPath(),i.moveTo(-14,a),i.lineTo(14,a),i.stroke(),i.strokeStyle=r,i.lineWidth=2.4,i.beginPath(),i.moveTo(-13,a),i.lineTo(13,a),i.stroke()}i.fillStyle="#120c1f",i.strokeStyle="#7c669e",i.lineWidth=2.2,i.beginPath(),i.ellipse(0,0,15,22,0,0,Math.PI*2),i.fill(),i.stroke();const n=i.createRadialGradient(0,0,2,0,0,24);n.addColorStop(0,"#ffffff"),n.addColorStop(.24,"#ffa8f4"),n.addColorStop(.52,"#ff33cc"),n.addColorStop(.8,"rgba(216, 36, 196, 0.35)"),n.addColorStop(1,"rgba(216, 36, 196, 0)"),i.fillStyle=n,i.beginPath(),i.arc(0,0,24,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(26, 18, 42, 0.88)",i.lineWidth=2;for(const a of[-10,0,10])i.beginPath(),i.moveTo(-13,a),i.lineTo(-4.5,a),i.moveTo(4.5,a),i.lineTo(13,a),i.stroke();for(const a of[-1,1])i.fillStyle="#ff6ae2",i.beginPath(),i.arc(a*66,12,2.5,0,Math.PI*2),i.fill();return t}function Hf(){const[t,i]=xi(112,112);i.translate(112*.5,112*.5);const n=i.createLinearGradient(-8,-46,8,-30);n.addColorStop(0,"#9684ba"),n.addColorStop(.5,"#3b2e56"),n.addColorStop(1,"#140f24"),i.fillStyle=n,i.beginPath(),i.moveTo(-7,-30),i.lineTo(-5,-45),i.lineTo(5,-45),i.lineTo(7,-30),i.closePath(),i.fill(),i.strokeStyle="#0c0818",i.lineWidth=1.3,i.stroke(),Gn(i,[[0,-38],[16,-32],[38,-8],[42,12],[22,34],[10,44],[5,22],[0,30]]);const r=i.createLinearGradient(-42,-38,42,44);r.addColorStop(0,"#b69fe0"),r.addColorStop(.35,"#685192"),r.addColorStop(.7,"#342552"),r.addColorStop(1,"#171029"),i.fillStyle=r,i.fill(),i.strokeStyle="rgba(11, 7, 22, 0.68)",i.lineWidth=1.15,i.stroke(),i.fillStyle="#b48758",i.fillRect(-10,-28,20,6),i.strokeStyle="#130c1e",i.lineWidth=1,i.strokeRect(-10,-28,20,6);for(const h of[-1,1])i.strokeStyle="rgba(11, 7, 22, 0.74)",i.lineWidth=1.2,i.beginPath(),i.moveTo(h*8,-20),i.lineTo(h*34,4),i.moveTo(h*12,6),i.lineTo(h*26,22),i.stroke();i.strokeStyle="rgba(240, 230, 255, 0.58)",i.lineWidth=1.2,i.beginPath(),i.moveTo(-16,-31),i.lineTo(-37,-8),i.lineTo(-41,12),i.stroke(),Wr(i,[[-16,-12],[16,-12],[-26,8],[26,8],[-12,24],[12,24]],1.2),Vr(i,112,112,5171,75);const o=i.createRadialGradient(0,2,1,0,2,18);return o.addColorStop(0,"#ffffff"),o.addColorStop(.3,"#ff9bf2"),o.addColorStop(.62,"#f032cc"),o.addColorStop(1,"rgba(240, 50, 204, 0)"),i.fillStyle=o,i.beginPath(),i.arc(0,2,18,0,Math.PI*2),i.fill(),Ai(i,[[0,-16],[6,0],[0,20],[-6,0]]),i.fillStyle="#ff6ce6",i.fill(),i.strokeStyle="#ffffff",i.lineWidth=1.1,i.stroke(),t}function Wf(){const[e,t]=xi(144,144),i=144*.5;t.translate(i,i);for(let h=0;h<4;h++){const c=Math.PI*.25+h*Math.PI*.5;t.save(),t.rotate(c),Ai(t,[[-8,-28],[-5,-48],[0,-61],[5,-48],[8,-28]]);const u=t.createLinearGradient(-8,-60,8,-28);u.addColorStop(0,"#a6b2c4"),u.addColorStop(.38,"#3b414f"),u.addColorStop(1,"#12151d"),t.fillStyle=u,t.fill(),t.strokeStyle="#07080d",t.lineWidth=1.5,t.stroke(),t.strokeStyle="rgba(220, 232, 248, 0.48)",t.lineWidth=1,t.beginPath(),t.moveTo(0,-58),t.lineTo(0,-32),t.stroke(),t.restore()}for(let h=0;h<4;h++){const c=h*Math.PI*.5;t.save(),t.rotate(c),Ai(t,[[-11,-30],[-9,-46],[-4,-55],[0,-67],[4,-55],[9,-46],[11,-30]]);const u=t.createLinearGradient(-10,-66,10,-30);u.addColorStop(0,"#eef4fc"),u.addColorStop(.32,"#8b97a8"),u.addColorStop(.68,"#3a404d"),u.addColorStop(1,"#14171f"),t.fillStyle=u,t.fill(),t.strokeStyle="#080a10",t.lineWidth=1.6,t.stroke(),Ai(t,[[-12,-26],[-9,-44],[0,-49],[9,-44],[12,-26]]);const p=t.createLinearGradient(-11,-48,11,-26);p.addColorStop(0,"#d83858"),p.addColorStop(.5,"#8a162e"),p.addColorStop(1,"#3d0814"),t.fillStyle=p,t.fill(),t.strokeStyle="#0b0910",t.lineWidth=1.4,t.stroke(),t.restore()}const n=[],a=40;for(let h=0;h<8;h++){const c=Math.PI*2*h/8+Math.PI/8;n.push([Math.cos(c)*a,Math.sin(c)*a])}Ai(t,n);const r=t.createLinearGradient(-38,-38,38,38);r.addColorStop(0,"#6a7284"),r.addColorStop(.32,"#343946"),r.addColorStop(.68,"#1b1e28"),r.addColorStop(1,"#0c0e14"),t.fillStyle=r,t.fill(),t.strokeStyle="rgba(6, 7, 12, 0.72)",t.lineWidth=1.25,t.stroke(),t.strokeStyle="rgba(228, 236, 248, 0.5)",t.lineWidth=1.3,t.beginPath(),t.moveTo(n[4][0],n[4][1]),t.lineTo(n[5][0],n[5][1]),t.lineTo(n[6][0],n[6][1]),t.stroke();for(let h=0;h<4;h++){const c=h*Math.PI*.5+.14,d=(h+1)*Math.PI*.5-.14;t.beginPath(),t.arc(0,0,32,c,d),t.arc(0,0,21,d,c,!0),t.closePath();const u=t.createLinearGradient(-32,-32,32,32);u.addColorStop(0,"#c92e4e"),u.addColorStop(.5,"#7c142a"),u.addColorStop(1,"#3b0713"),t.fillStyle=u,t.fill(),t.strokeStyle="#0a0910",t.lineWidth=1.4,t.stroke()}const o=[];for(let h=0;h<8;h++){const c=Math.PI*2*h/8+Math.PI/8;o.push([Math.cos(c)*33.5,Math.sin(c)*33.5])}Wr(t,o,1.5),Vr(t,144,144,6397,95),t.fillStyle="#11131b",t.strokeStyle="#6c7484",t.lineWidth=2,t.beginPath(),t.arc(0,0,19.5,0,Math.PI*2),t.fill(),t.stroke();const l=t.createRadialGradient(0,0,1.5,0,0,18.5);l.addColorStop(0,"#ffffff"),l.addColorStop(.24,"#ff9aa8"),l.addColorStop(.54,"#ff1f4c"),l.addColorStop(.84,"#8c0824"),l.addColorStop(1,"rgba(140, 8, 36, 0)"),t.fillStyle=l,t.beginPath(),t.arc(0,0,18.5,0,Math.PI*2),t.fill(),t.fillStyle="#181b24",t.strokeStyle="#8b94a4",t.lineWidth=.9;for(let h=0;h<4;h++){const c=h*Math.PI*.5+Math.PI*.25;t.save(),t.rotate(c),t.beginPath(),t.moveTo(-3.2,-19),t.lineTo(3.2,-19),t.lineTo(2,-10.5),t.lineTo(-2,-10.5),t.closePath(),t.fill(),t.stroke(),t.restore()}return e}const Vf={bg_stage1:Df,player_jet:Lf,wingman:If,enemy_scout:kf,enemy_gunship:Uf,enemy_laser:Nf,enemy_shield_vanguard:Gf,enemy_splitter:zf,enemy_splitter_child:Hf,enemy_seeker_mine:Wf,midboss_cruiser:Ff,boss_carrier:Bf};class Xf{sprites=new Map;shadows=new Map;loadedKeys=new Set;realAssetKeys=new Set;loadPromise=null;bakeAndCacheShadow(e,t){if(e==="bg_stage1")return null;const i=Pf(t);return i&&this.shadows.set(e,i),i}ensureFallback(e){const t=this.sprites.get(e);if(t instanceof HTMLCanvasElement)return e!=="bg_stage1"&&!this.shadows.has(e)&&this.bakeAndCacheShadow(e,t),t;const i=Vf[e]();return this.sprites.set(e,i),this.bakeAndCacheShadow(e,i),i}loadAll(e){if(this.loadPromise)return this.loadPromise;for(const i of eo)this.ensureFallback(i);const t=eo.map(i=>{const n=Rf(i);return n?new Promise(a=>{const r=new Image;r.decoding="async",r.onload=()=>{this.sprites.set(i,r),this.bakeAndCacheShadow(i,r),this.realAssetKeys.add(i),this.loadedKeys.add(i),a()},r.onerror=()=>{this.ensureFallback(i),this.loadedKeys.add(i),a()},r.src=n}):(this.loadedKeys.add(i),Promise.resolve())});return this.loadPromise=Promise.all(t.map(i=>i.then(()=>e?.(this.getLoadProgress())))).then(()=>{}),this.loadPromise}get(e){const t=this.sprites.get(e);return t||this.ensureFallback(e)}getShadow(e){if(e==="bg_stage1")return null;const t=this.shadows.get(e);if(t)return t;const i=this.get(e);return this.bakeAndCacheShadow(e,i)}isLoaded(e){return this.loadedKeys.has(e)}isUsingRealAsset(e){return this.realAssetKeys.has(e)}getLoadProgress(){return this.loadedKeys.size/eo.length}}const Ms=new Xf;function Yf(){if(typeof window>"u")return{debug:!1,autostart:!1,seek:null,renderer:null,mode:null};const s=new URLSearchParams(window.location.search),e=s.get("debug")==="1"||s.get("debug")==="true",t=s.get("autostart")==="1"||s.get("autostart")==="true",i=s.get("seek");let n=null;if(i!==null&&i.trim()!==""){const h=Number(i);Number.isFinite(h)&&h>=0&&(n=h)}const a=s.get("renderer"),r=a==="3d"||a==="2d"?a:null,o=s.get("mode");return{debug:e,autostart:t,seek:n,renderer:r,mode:o==="campaign"||o==="endless"||o==="daily"?o:null}}const to=120,qf=7200;class $f{windowBuf=new Float64Array(to);windowIdx=0;windowCount=0;samples=[];recordFrame(e){!Number.isFinite(e)||e<=0||e>1e3||(this.windowBuf[this.windowIdx]=e,this.windowIdx=(this.windowIdx+1)%to,this.windowCount<to&&this.windowCount++,this.samples.length>=qf&&this.samples.shift(),this.samples.push(e))}reset(){this.windowIdx=0,this.windowCount=0,this.samples.length=0}getWindowAvgMs(){if(this.windowCount===0)return 0;let e=0;for(let t=0;t<this.windowCount;t++)e+=this.windowBuf[t];return e/this.windowCount}getSnapshot(){const e=this.getWindowAvgMs(),t=e>0?1e3/e:0,i=this.samples.length;if(i===0)return{sampleCount:0,fps:0,avgFrameMs:0,worst1PctFrameMs:0,maxFrameMs:0,windowAvgMs:0};let n=0,a=0;for(let d=0;d<i;d++){const u=this.samples[d];n+=u,u>a&&(a=u)}const r=n/i,o=this.samples.slice().sort((d,u)=>u-d),l=Math.max(1,Math.ceil(i*.01));let h=0;for(let d=0;d<l;d++)h+=o[d];const c=h/l;return{sampleCount:i,fps:Number(t.toFixed(1)),avgFrameMs:Number(r.toFixed(2)),worst1PctFrameMs:Number(c.toFixed(2)),maxFrameMs:Number(a.toFixed(2)),windowAvgMs:Number(e.toFixed(2))}}}class Kf{el;sources;lastUpdateMs=0;constructor(e,t){this.sources=t;const i=document.createElement("div");i.id="debug-panel",i.setAttribute("aria-hidden","true"),i.style.position="absolute",i.style.top="6px",i.style.left="6px",i.style.zIndex="50",i.style.pointerEvents="none",i.style.padding="5px 8px",i.style.background="rgba(4, 10, 18, 0.78)",i.style.border="1px solid rgba(86, 220, 248, 0.5)",i.style.color="#d8f4ff",i.style.fontFamily='"JetBrains Mono", ui-monospace, monospace',i.style.fontSize="10px",i.style.lineHeight="1.35",i.style.whiteSpace="pre",i.style.letterSpacing="0.02em",e.appendChild(i),this.el=i,this.refresh(performance.now(),!0)}refresh(e,t=!1){if(!t&&e-this.lastUpdateMs<200)return;this.lastUpdateMs=e;const i=this.sources.getContext(),n=this.sources.getPerfTracker().getSnapshot(),a=i.enemies.length+i.playerBullets.length+i.enemyBullets.length+i.pickups.length;let r=0;for(let f=0;f<i.particles.length;f++)i.particles[f].active&&r++;const o=this.sources.getAudioState(),l=this.sources.getQualityLabel(),h=this.sources.getDrawCalls(),c=h===null?"n/a":String(h),d=this.sources.getExposure?this.sources.getExposure():null,u=d===null?"":` | EXP: ${d.toFixed(2)}`;this.el.textContent=[`FPS: ${n.fps.toFixed(1)} | AVG: ${n.windowAvgMs.toFixed(1)}ms`,`ENT: ${a} | PTC: ${r} | DC: ${c}${u}`,`AUD: ${o} | QUAL: ${l}`].join(`
`)}destroy(){this.el.remove()}}const Y=540,be=960,Zf=7,Jf=36,Nh=3,Fh=1,Qf=6,jf=1.8,Yd=300,on=100,ci=5,qi=4,hr=270;function ep(){return{x:Y*.5,y:be*.78,vx:0,vy:0,targetX:Y*.5,targetY:be*.78,roll:0,width:66,height:76,hitboxRadius:Zf,grazeRadius:Jf,hp:Nh,maxHp:Nh,shield:Fh,maxShield:Fh,shieldRechargeTimer:0,shieldRechargeDelay:Qf,shieldBreakFlash:0,invulnTimer:0,hitFlashTimer:0,weaponType:"plasma",weaponLevel:1,fireCooldown:0,wingmen:0,wingmanUnits:[],energy:100,maxEnergy:Yd,skillCooldowns:{emp:0,storm:0,beam:0},skillMaxCooldowns:{emp:4,storm:8,beam:12},perks:{stacks:{},fireRateMult:1,damageMult:1,energyGainMult:1,pickupRadiusMult:1,chainLightningLevel:0,empConvertBonus:1,killsPerShieldCharge:0,killShieldCounter:0,extraSalvoMissiles:0,grazeEnergyBonus:1,bonusPierce:0,cryoSlowFactor:1,droneFireRateMult:1,killsPerHeal:0,killHealCounter:0,synergies:[]},alive:!0}}function io(s=null,e="王牌飞行员"){const t={phase:"title",time:0,dt:0,unscaledDt:0,nextEntityId:1,input:{mode:"pointer",pointerActive:!1,pointerDown:!1,pointerX:Y*.5,pointerY:be*.78,isTouch:!1,moveX:0,moveY:0,keys:{},triggerEmp:!1,triggerStorm:!1,triggerBeam:!1,triggerPause:!1},player:ep(),visibleTop:0,playerBullets:[],playerLaser:{active:!1,x:Y*.5,y:be*.78,endY:0,width:14,color:"#b46cff",intensity:0,damagePerSec:0,overloaded:!1},enemyBullets:[],enemies:[],telegraphs:[],pickups:[],particles:[],lightningArcs:[],floatingTexts:[],skills:{empWaves:[],storm:{active:!1,timer:0,duration:4.2,drones:[]},beam:{active:!1,phase:"charge",timer:0,duration:3.35,x:Y*.5,y:be*.78,width:0,maxWidth:168},bulletTime:{active:!1,timer:0,duration:2.2,timeScale:.3,cooldown:0}},boss:{active:!1,enemyId:null,name:"苍穹裁决者",subtitle:"SKY ARBITER // FLAGSHIP CARRIER",phase:1,maxPhases:3,hp:0,maxHp:0,warningActive:!1,warningTimer:0,phaseTransitionTimer:0,turretsRemaining:0,turretsTotal:0,defeated:!1},stage:{mode:"campaign",endlessLevel:1,elapsed:0,duration:hr,act:1,actLabel:"ACT I · 破云升空",waveIndex:0,scrollSpeed:120,bgOffset:0,cloudSpeedMult:1,midBossSpawned:!1,midBossDefeated:!1,bossSpawned:!1,upgradeTriggersDone:0,pendingUpgrade:!1,stageCompleted:!1,victorySequenceTimer:0},screen:{shakeTime:0,shakeDuration:.25,shakeIntensity:0,hitStopTimer:0,flashAlpha:0,flashColor:"#ffffff",vignetteAlpha:0,vignetteColor:"#38e8ff",bannerText:"",bannerSubtext:"",bannerTimer:0,bannerColor:"#38e8ff",slowMoScale:1},stats:{score:0,combo:0,maxCombo:0,comboTimer:0,enemiesKilled:0,enemiesSpawned:0,bulletsCleared:0,grazeCount:0,damageTaken:0,noDamage:!0,elapsedTime:0,stageCleared:!1,rank:"B",title:"霓虹新翼",dominantWeapon:"plasma",weaponUseTime:{plasma:0,laser:0,missile:0},chosenUpgrades:[],skillsUsed:0,challengeBeaten:!1},challenge:s,upgradeChoices:[],audioQueue:[],settings:{muted:!1,bgmVolume:.5,sfxVolume:.75,playerName:e},allocId(){return t.nextEntityId++},pushAudio(i,n=1,a=0){t.audioQueue.push({type:i,intensity:n,pan:a})},addShake(i,n=.22){(i>=t.screen.shakeIntensity||t.screen.shakeTime<=0)&&(t.screen.shakeIntensity=i,t.screen.shakeDuration=n,t.screen.shakeTime=n)},triggerHitStop(i){t.screen.hitStopTimer=Math.max(t.screen.hitStopTimer,i)},addFlash(i,n=.35){t.screen.flashColor=i,t.screen.flashAlpha=Math.max(t.screen.flashAlpha,n)},showBanner(i,n="",a=2.6,r="#38e8ff"){t.screen.bannerText=i,t.screen.bannerSubtext=n,t.screen.bannerTimer=a,t.screen.bannerColor=r},spawnText(i,n,a,r="#ffe074",o=16,l=!0){t.floatingTexts.push({id:t.allocId(),x:i,y:n,vy:-48,text:a,color:r,size:o,life:.85,maxLife:.85,bold:l})},requestUpgradeChoice(){t.stage.pendingUpgrade=!0}};return t}const Ys=1/60,tp=Ys-.0015,ip=.05,np=3,sp=48,ap=180;function rp(s){return typeof s.setHudRenderer=="function"}function kn(s,e,t){return s<e?e:s>t?t:s}function Bh(s){if(!(s instanceof HTMLElement))return!1;const e=s.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||s.isContentEditable}class op{canvas;assets;renderer;particles;combat;stage;audio;ui;onFrameSample;onViewportResize;ctx;running=!1;destroyed=!1;rafId=null;resizeDebounceId=null;lastTimestamp=0;accumulator=0;needsInitialRender=!0;lastWheelTriggerMs=0;cleanupListeners=[];constructor(e){if(this.canvas=e.canvas,this.assets=e.assets,this.renderer=e.renderer,this.particles=e.particles,this.combat=e.combat,this.stage=e.stage,this.audio=e.audio,this.ui=e.ui,this.onFrameSample=e.onFrameSample,this.onViewportResize=e.onViewportResize,this.ctx=io(e.challenge??null,e.playerName??"王牌飞行员"),rp(this.renderer)){const t=e.hudRenderer??((i,n)=>{this.ui.renderHud(i,n)});this.renderer.setHudRenderer(t)}e.uiRoot&&this.ui.mount(e.uiRoot,this.getUICallbacks()),this.bindEvents(),this.renderer.resize(),this.ui.sync(this.ctx)}getContext(){return this.ctx}getUICallbacks(){return{onStartGame:()=>this.startNewRun(),onRestartGame:()=>this.startNewRun(),onResumeGame:()=>this.resume(),onPauseGame:()=>this.pause(),onReturnTitle:()=>this.returnToTitle(),onSelectUpgrade:e=>this.selectUpgrade(e),onTriggerSkill:e=>this.triggerSkill(e),onToggleMute:()=>this.toggleMute(),onUpdatePlayerName:e=>this.setPlayerName(e)}}start(){this.destroyed||this.running||(this.running=!0,this.lastTimestamp=0,this.accumulator=0,this.needsInitialRender=!0,this.rafId=requestAnimationFrame(this.frameLoop))}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}destroy(){this.stop(),this.destroyed=!0,this.resizeDebounceId!==null&&(window.clearTimeout(this.resizeDebounceId),this.resizeDebounceId=null),this.audio.stopBgm();for(let e=0;e<this.cleanupListeners.length;e++)this.cleanupListeners[e]();this.cleanupListeners.length=0}startNewRun(){const e={...this.ctx.settings},t=this.ctx.challenge?{...this.ctx.challenge}:null;this.ctx=io(t,e.playerName),this.ctx.settings=e,this.ctx.phase="playing",this.combat.reset(this.ctx),this.stage.reset(this.ctx),this.audio.unlock(),this.audio.setMuted(this.ctx.settings.muted),this.ctx.pushAudio("ui_click",.8),this.ui.sync(this.ctx)}pause(){this.ctx.phase==="playing"&&(this.ctx.phase="paused",this.clearTransientInputs(),this.ui.sync(this.ctx))}resume(){this.ctx.phase==="paused"&&(this.audio.unlock(),this.clearTransientInputs(),this.ctx.phase="playing",this.lastTimestamp=0,this.accumulator=0,this.needsInitialRender=!0,this.ctx.pushAudio("ui_click",.7),this.ui.sync(this.ctx))}returnToTitle(){const e={...this.ctx.settings},t=this.ctx.challenge?{...this.ctx.challenge}:null;this.ctx=io(t,e.playerName),this.ctx.settings=e,this.ctx.phase="title",this.clearTransientInputs(),this.audio.stopBgm(),this.ctx.pushAudio("ui_click",.7),this.ui.sync(this.ctx)}selectUpgrade(e){this.ctx.phase==="upgrade"&&(this.combat.applyUpgradeChoice(this.ctx,e),this.ctx.upgradeChoices=[],this.clearTransientInputs(),this.ctx.phase="playing",this.particles.spawn(this.ctx,{kind:"ring",x:this.ctx.player.x,y:this.ctx.player.y,size:16,endSize:112,color:"#48f5aa",alpha:.95,life:.42,additive:!0}),this.ctx.pushAudio("upgrade_pick",1),this.lastTimestamp=0,this.accumulator=0,this.needsInitialRender=!0,this.ui.sync(this.ctx))}triggerSkill(e){this.ctx.phase==="playing"&&(this.audio.unlock(),e==="emp"?this.ctx.input.triggerEmp=!0:e==="storm"?this.ctx.input.triggerStorm=!0:e==="beam"&&(this.ctx.input.triggerBeam=!0))}toggleMute(){this.audio.unlock(),this.ctx.settings.muted=!this.ctx.settings.muted,this.audio.setMuted(this.ctx.settings.muted),this.ctx.settings.muted||this.ctx.pushAudio("ui_click",.7),this.ui.sync(this.ctx)}setPlayerName(e){const t=e.trim().slice(0,16)||"王牌飞行员";this.ctx.settings.playerName=t,this.ui.sync(this.ctx)}frameLoop=e=>{if(!this.running||this.destroyed)return;if(this.lastTimestamp===0)this.lastTimestamp=e;else{const a=e-this.lastTimestamp;this.onFrameSample&&a>0&&this.onFrameSample(a,e)}const t=kn((e-this.lastTimestamp)/1e3,0,ip);this.lastTimestamp=e,this.accumulator+=t;let i=0;for(;this.accumulator>=tp&&i<np;)this.capturePrevPositions(this.ctx),this.stepFixed(Ys),this.accumulator=Math.max(0,this.accumulator-Ys),i++;this.accumulator>Ys*1.5&&(this.accumulator=0);const n=this.ctx.phase==="playing"&&this.ctx.screen.hitStopTimer<=0;this.ctx.renderAlpha=n?kn(this.accumulator/Ys,0,1):1,(i>0||this.needsInitialRender)&&(this.needsInitialRender=!1,this.audio.update(this.ctx),this.ui.sync(this.ctx)),this.renderer.render(this.ctx,this.assets,this.particles),this.rafId=requestAnimationFrame(this.frameLoop)};capturePrevPositions(e){const t=e.player;t.prevX=t.x,t.prevY=t.y;for(let i=0;i<t.wingmanUnits.length;i++){const n=t.wingmanUnits[i];n.prevX=n.x,n.prevY=n.y}for(let i=0;i<e.enemies.length;i++){const n=e.enemies[i];n.prevX=n.x,n.prevY=n.y}for(let i=0;i<e.playerBullets.length;i++){const n=e.playerBullets[i];n.prevX=n.x,n.prevY=n.y}for(let i=0;i<e.enemyBullets.length;i++){const n=e.enemyBullets[i];n.prevX=n.x,n.prevY=n.y}for(let i=0;i<e.pickups.length;i++){const n=e.pickups[i];n.prevX=n.x,n.prevY=n.y}}stepFixed(e){const t=this.ctx;if(t.unscaledDt=e,t.input.triggerPause){if(t.input.triggerPause=!1,t.phase==="playing"){this.pause();return}if(t.phase==="paused"){this.resume();return}}if(t.phase!=="playing"){t.dt=e,t.time+=e,t.phase==="title"?(t.stage.bgOffset+=72*e,t.player.x=Y*.5+Math.sin(t.time*1.35)*26,t.player.y=be*.77+Math.cos(t.time*2.1)*7,t.player.roll=Math.cos(t.time*1.35)*.35):(t.phase==="victory"||t.phase==="gameover")&&(t.stage.bgOffset+=52*e,this.particles.update(t,e*.65),this.updateScreenEffects(t,e));return}if(this.updateScreenEffects(t,e),t.screen.hitStopTimer>0){t.screen.hitStopTimer=Math.max(0,t.screen.hitStopTimer-e),t.dt=0,t.time+=e*.25;return}const i=t.skills.bulletTime.active?kn(t.skills.bulletTime.timeScale,.1,1):1,n=kn(t.screen.slowMoScale,.1,1),a=i*n,r=e*a;t.dt=r,t.time+=e;const o=t.stage.bgOffset;if(this.combat.update(t,r,this.particles),this.stage.update(t,r,this.particles),t.stage.bgOffset===o&&(t.stage.bgOffset+=t.stage.scrollSpeed*r),this.particles.update(t,Math.max(r,e*.45)),t.input.triggerEmp=!1,t.input.triggerStorm=!1,t.input.triggerBeam=!1,t.stage.pendingUpgrade&&t.phase==="playing"){t.stage.pendingUpgrade=!1;const l=this.combat.rollUpgradeChoices(t,3);if(l.length>0){t.upgradeChoices=l,t.phase="upgrade",this.clearTransientInputs(),t.pushAudio("upgrade_open",1);return}}if(t.phase==="playing"&&(!t.player.alive||t.player.hp<=0)){t.player.alive=!1,t.phase="gameover",this.clearTransientInputs(),t.pushAudio("gameover_jingle",1);return}t.phase==="playing"&&t.stage.stageCompleted&&t.stage.victorySequenceTimer<=0&&(t.stats.stageCleared=!0,t.phase="victory",this.clearTransientInputs(),t.pushAudio("victory_fanfare",1))}updateScreenEffects(e,t){const i=e.screen;i.shakeTime>0&&(i.shakeTime=Math.max(0,i.shakeTime-t),i.shakeTime===0&&(i.shakeIntensity=0)),i.flashAlpha>0&&(i.flashAlpha=Math.max(0,i.flashAlpha-t*2.4)),i.vignetteAlpha>0&&(i.vignetteAlpha=Math.max(0,i.vignetteAlpha-t*1.4)),i.bannerTimer>0&&(i.bannerTimer=Math.max(0,i.bannerTimer-t))}mapClientToGame(e,t){const i=this.canvas.getBoundingClientRect(),n=this.renderer.clientToGame?.(e,t,i);let a,r;if(n)a=n.x,r=n.y;else{const o=this.renderer.getViewportTransform?.();if(o&&o.scale>0)a=(e-i.left-o.offsetX)/o.scale,r=(t-i.top-o.offsetY)/o.scale;else{const l=Math.max(1,i.width),h=Math.max(1,i.height);a=(e-i.left)/l*Y,r=(t-i.top)/h*be}}return{x:kn(a,16,Y-16),y:kn(r,24,be-24)}}updateKeyboardMoveVector(){const e=this.ctx.input.keys;let t=0,i=0;if((e.KeyA||e.ArrowLeft)&&(t-=1),(e.KeyD||e.ArrowRight)&&(t+=1),(e.KeyW||e.ArrowUp)&&(i-=1),(e.KeyS||e.ArrowDown)&&(i+=1),t!==0&&i!==0){const n=Math.SQRT1_2;t*=n,i*=n}this.ctx.input.moveX=t,this.ctx.input.moveY=i,(t!==0||i!==0)&&(this.ctx.input.mode="keyboard")}clearTransientInputs(){const e=this.ctx.input;e.pointerDown=!1,e.moveX=0,e.moveY=0,e.keys={},e.triggerEmp=!1,e.triggerStorm=!1,e.triggerBeam=!1,e.triggerPause=!1}bindEvents(){const e=(l,h,c,d)=>{l.addEventListener(h,c,d),this.cleanupListeners.push(()=>l.removeEventListener(h,c,d))},t=(l,h,c)=>{document.addEventListener(l,h,c),this.cleanupListeners.push(()=>document.removeEventListener(l,h,c))},i=(l,h,c)=>{this.canvas.addEventListener(l,h,c),this.cleanupListeners.push(()=>this.canvas.removeEventListener(l,h,c))},n=()=>{this.resizeDebounceId!==null&&window.clearTimeout(this.resizeDebounceId),this.resizeDebounceId=window.setTimeout(()=>{this.resizeDebounceId=null,this.renderer.resize(),this.onViewportResize?.()},100)};if(e(window,"resize",n),window.visualViewport){const l=window.visualViewport;l.addEventListener("resize",n),this.cleanupListeners.push(()=>l.removeEventListener("resize",n))}const a=()=>{this.ctx.phase==="playing"?this.pause():this.clearTransientInputs()};e(window,"blur",a),t("visibilitychange",()=>{document.hidden&&a()}),i("contextmenu",l=>{l.preventDefault()}),i("dragstart",l=>{l.preventDefault()}),i("selectstart",l=>{l.preventDefault()}),e(window,"mousemove",l=>{const h=this.canvas.getBoundingClientRect();if(!(l.clientX>=h.left&&l.clientX<=h.right&&l.clientY>=h.top&&l.clientY<=h.bottom)&&!this.ctx.input.pointerDown&&this.ctx.phase!=="playing")return;const d=this.mapClientToGame(l.clientX,l.clientY);this.ctx.input.mode="pointer",this.ctx.input.isTouch=!1,this.ctx.input.pointerActive=!0,this.ctx.input.pointerX=d.x,this.ctx.input.pointerY=d.y}),i("mousedown",l=>{this.audio.unlock(),l.button===2&&l.preventDefault();const h=this.mapClientToGame(l.clientX,l.clientY);this.ctx.input.mode="pointer",this.ctx.input.isTouch=!1,this.ctx.input.pointerActive=!0,this.ctx.input.pointerX=h.x,this.ctx.input.pointerY=h.y,l.button===0?(this.ctx.input.pointerDown=!0,this.ctx.phase==="playing"&&(this.ctx.input.triggerEmp=!0)):l.button===2&&this.ctx.phase==="playing"&&(this.ctx.input.triggerStorm=!0)}),e(window,"mouseup",l=>{this.audio.unlock(),l.button===0&&(this.ctx.input.pointerDown=!1)}),i("wheel",l=>{if(this.ctx.phase!=="playing")return;l.preventDefault();const h=performance.now();h-this.lastWheelTriggerMs>=ap&&(this.lastWheelTriggerMs=h,this.audio.unlock(),this.ctx.input.triggerBeam=!0)},{passive:!1});const r=l=>{if(l.touches.length===0)return;l.preventDefault(),this.audio.unlock();const h=l.touches[0],c=this.mapClientToGame(h.clientX,h.clientY);this.ctx.input.mode="pointer",this.ctx.input.isTouch=!0,this.ctx.input.pointerActive=!0,this.ctx.input.pointerDown=!0,this.ctx.input.pointerX=c.x,this.ctx.input.pointerY=kn(c.y-sp,24,be-24)};i("touchstart",r,{passive:!1}),i("touchmove",r,{passive:!1});const o=l=>{this.audio.unlock(),l.touches.length===0&&(this.ctx.input.pointerDown=!1)};i("touchend",o,{passive:!0}),i("touchcancel",o,{passive:!0}),e(window,"keydown",l=>{if(Bh(l.target)||Bh(document.activeElement))return;this.audio.unlock();const h=l.code;if((h==="ArrowUp"||h==="ArrowDown"||h==="ArrowLeft"||h==="ArrowRight"||h==="Space")&&l.preventDefault(),this.ctx.input.keys[h]=!0,h==="KeyW"||h==="KeyS"||h==="KeyA"||h==="KeyD"||h==="ArrowUp"||h==="ArrowDown"||h==="ArrowLeft"||h==="ArrowRight"){this.updateKeyboardMoveVector();return}if(!l.repeat){if(h==="Escape"||h==="KeyP"){this.ctx.input.triggerPause=!0;return}this.ctx.phase==="playing"&&(h==="KeyQ"?this.ctx.input.triggerEmp=!0:h==="KeyE"?this.ctx.input.triggerStorm=!0:(h==="Space"||h==="ShiftLeft"||h==="ShiftRight")&&(this.ctx.input.triggerBeam=!0))}}),e(window,"keyup",l=>{delete this.ctx.input.keys[l.code],this.updateKeyboardMoveVector()})}}const yi={cyan:{r:56,g:232,b:255},purple:{r:180,g:108,b:255},magenta:{r:255,g:68,b:204},gold:{r:255,g:214,b:92},orange:{r:255,g:132,b:56},emerald:{r:52,g:245,b:154},red:{r:255,g:52,b:96},white:{r:240,g:248,b:255}},lp=64;function ht(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const i=t.getContext("2d");if(!i)throw new Error("Failed to create offscreen 2D canvas for GlowCache");return[t,i]}function no(s){const e=s.trim(),t=e.startsWith("#")?e.slice(1):e;if(t.length===3){const n=parseInt(t[0]+t[0],16),a=parseInt(t[1]+t[1],16),r=parseInt(t[2]+t[2],16);if(!Number.isNaN(n)&&!Number.isNaN(a)&&!Number.isNaN(r))return{r:n,g:a,b:r}}else if(t.length===6){const n=parseInt(t.slice(0,2),16),a=parseInt(t.slice(2,4),16),r=parseInt(t.slice(4,6),16);if(!Number.isNaN(n)&&!Number.isNaN(a)&&!Number.isNaN(r))return{r:n,g:a,b:r}}const i=e.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);return i?{r:Math.min(255,Number(i[1])),g:Math.min(255,Number(i[2])),b:Math.min(255,Number(i[3]))}:yi.cyan}function it(s,e){return`rgba(${s.r}, ${s.g}, ${s.b}, ${e})`}function Oh(s,e=64){const[t,i]=ht(e,e),n=e*.5,a=i.createRadialGradient(n,n,0,n,n,n);return a.addColorStop(0,"rgba(255, 255, 255, 0.92)"),a.addColorStop(.18,it(s,.85)),a.addColorStop(.44,it(s,.34)),a.addColorStop(.74,it(s,.09)),a.addColorStop(1,it(s,0)),i.fillStyle=a,i.fillRect(0,0,e,e),t}function so(s){const[i,n]=ht(256,112),a={r:Math.round(s.r*.28+135*.72),g:Math.round(s.g*.28+168*.72),b:Math.round(s.b*.28+206*.72)},r=[[128,56,118,44,.16],[82,50,76,30,.12],[176,62,78,30,.11]];for(const[o,l,h,c,d]of r){n.save(),n.translate(o,l),n.scale(1,c/h);const u=n.createRadialGradient(0,0,h*.08,0,0,h);u.addColorStop(0,it(a,d)),u.addColorStop(.5,it(a,d*.44)),u.addColorStop(1,it(a,0)),n.fillStyle=u,n.beginPath(),n.arc(0,0,h,0,Math.PI*2),n.fill(),n.restore()}return i}function hp(){const[t,i]=ht(340,92),n=[[170,48,160,30,.42,!1],[112,42,102,22,.34,!0],[228,52,96,20,.3,!1],[152,36,84,15,.24,!0]];for(const[a,r,o,l,h,c]of n){i.save(),i.translate(a,r),i.scale(1,l/o);const d=i.createRadialGradient(0,0,o*.06,0,0,o);c?(d.addColorStop(0,`rgba(232, 238, 246, ${h})`),d.addColorStop(.48,`rgba(176, 202, 232, ${h*.42})`),d.addColorStop(1,"rgba(130, 168, 212, 0)")):(d.addColorStop(0,`rgba(176, 204, 234, ${h})`),d.addColorStop(.55,`rgba(112, 150, 196, ${h*.38})`),d.addColorStop(1,"rgba(92, 128, 178, 0)")),i.fillStyle=d,i.beginPath(),i.arc(0,0,o,0,Math.PI*2),i.fill(),i.restore()}return t}function ao(s){const[t,i]=ht(96,96),n=96*.5,a={0:{core:{r:18,g:22,b:30},rim:{r:44,g:50,b:64},highlight:{r:112,g:120,b:136}},1:{core:{r:28,g:32,b:42},rim:{r:62,g:68,b:82},highlight:{r:132,g:138,b:150}},2:{core:{r:22,g:18,b:22},rim:{r:54,g:40,b:38},highlight:{r:126,g:98,b:86}}},r={0:[[0,0,32,.9],[-14,-9,24,.72],[15,-6,22,.68],[-10,13,21,.66],[12,14,23,.7]],1:[[0,2,30,.88],[-16,-4,23,.74],[13,-12,22,.66],[16,10,21,.68],[-7,15,22,.64]],2:[[0,0,31,.92],[-12,-13,22,.72],[16,-3,24,.7],[-14,10,22,.66],[8,15,20,.64]]},o=a[s],l=r[s];for(let c=0;c<l.length;c++){const[d,u,f,p]=l[c],v=n+d,m=n+u,g=i.createRadialGradient(v-f*.22,m-f*.22,f*.08,v,m,f);g.addColorStop(0,it(o.rim,p*.92)),g.addColorStop(.52,it(o.core,p*.78)),g.addColorStop(1,it(o.core,0)),i.fillStyle=g,i.beginPath(),i.arc(v,m,f,0,Math.PI*2),i.fill()}const h=i.createRadialGradient(n-12,n-12,2,n-10,n-10,26);return h.addColorStop(0,it(o.highlight,.26)),h.addColorStop(.6,it(o.highlight,.08)),h.addColorStop(1,it(o.highlight,0)),i.fillStyle=h,i.beginPath(),i.arc(n-10,n-10,26,0,Math.PI*2),i.fill(),t}function cp(){const[e,t]=ht(76,76),i=76*.5,n=t.createRadialGradient(i,i,8,i,i,36);n.addColorStop(0,"rgba(6, 7, 12, 0.96)"),n.addColorStop(.46,"rgba(12, 14, 20, 0.86)"),n.addColorStop(.74,"rgba(20, 20, 26, 0.42)"),n.addColorStop(1,"rgba(12, 14, 20, 0)"),t.fillStyle=n,t.fillRect(0,0,76,76);const a=13;t.beginPath();for(let o=0;o<a;o++){const l=Math.PI*2*o/a,h=18.5+Math.sin(o*4.7)*3.8+Math.cos(o*2.3)*2.2,c=i+Math.cos(l)*h,d=i+Math.sin(l)*h;o===0?t.moveTo(c,d):t.lineTo(c,d)}t.closePath(),t.fillStyle="#090b11",t.fill(),t.lineWidth=1.6,t.strokeStyle="rgba(72, 82, 98, 0.65)",t.stroke(),t.beginPath(),t.arc(i+1,i+1,13.5,0,Math.PI*2),t.fillStyle="#05060a",t.fill(),t.strokeStyle="rgba(148, 162, 182, 0.36)",t.lineWidth=1.1,t.beginPath(),t.arc(i,i,15.5,Math.PI*.9,Math.PI*1.55),t.stroke();const r=[[[0,0],[-6,-4],[-11,-8]],[[1,1],[7,-2],[12,3]],[[-1,2],[-3,8],[2,12]]];t.lineCap="round",t.strokeStyle="rgba(210, 74, 26, 0.58)",t.lineWidth=1.3;for(const o of r){t.beginPath(),t.moveTo(i+o[0][0],i+o[0][1]);for(let l=1;l<o.length;l++)t.lineTo(i+o[l][0],i+o[l][1]);t.stroke()}return e}function Gh(s,e=128){const[t,i]=ht(e,e),n=e*.5,a=i.createRadialGradient(n,n,0,n,n,n);return a.addColorStop(0,it(s,.76)),a.addColorStop(.26,it(s,.44)),a.addColorStop(.58,it(s,.14)),a.addColorStop(1,it(s,0)),i.fillStyle=a,i.fillRect(0,0,e,e),t}function dp(){const[e,t]=ht(128,128);t.save(),t.translate(128*.5,128*.5),t.rotate(-.62);const i=t.createLinearGradient(-22,0,22,0);i.addColorStop(0,"rgba(180, 224, 255, 0)"),i.addColorStop(.28,"rgba(204, 234, 255, 0.34)"),i.addColorStop(.5,"rgba(255, 250, 236, 0.94)"),i.addColorStop(.72,"rgba(204, 234, 255, 0.30)"),i.addColorStop(1,"rgba(180, 224, 255, 0)"),t.fillStyle=i,t.fillRect(-22,-128,44,256);const n=t.createLinearGradient(16,0,30,0);return n.addColorStop(0,"rgba(255, 245, 224, 0)"),n.addColorStop(.5,"rgba(255, 244, 218, 0.46)"),n.addColorStop(1,"rgba(255, 245, 224, 0)"),t.fillStyle=n,t.fillRect(16,-128,14,256),t.restore(),e}function up(){const[t,i]=ht(180,320),n=i.createRadialGradient(180*.5,320*.48,180*.48,180*.5,320*.5,320*.64);return n.addColorStop(0,"rgba(4, 9, 20, 0)"),n.addColorStop(.68,"rgba(4, 9, 20, 0)"),n.addColorStop(.88,"rgba(4, 9, 20, 0.08)"),n.addColorStop(1,"rgba(4, 9, 20, 0.19)"),i.fillStyle=n,i.fillRect(0,0,180,320),t}function fp(){const[e,t]=ht(160,160),i=t.createRadialGradient(0,0,4,8,8,160);return i.addColorStop(0,"rgba(255, 244, 214, 0.24)"),i.addColorStop(.42,"rgba(255, 232, 190, 0.09)"),i.addColorStop(1,"rgba(255, 224, 175, 0)"),t.fillStyle=i,t.fillRect(0,0,160,160),e}function zh(s){const[i,n]=ht(4,96),a=s?"176, 226, 255":"196, 214, 245",r=n.createLinearGradient(0,0,0,96);return r.addColorStop(0,`rgba(${a}, 0)`),r.addColorStop(.5,`rgba(${a}, 0.85)`),r.addColorStop(1,`rgba(${a}, 0)`),n.fillStyle=r,n.fillRect(1,0,2,96),i}function pp(){const[t,i]=ht(180,320),n=i.createRadialGradient(180*.5,320*.45,180*.42,180*.5,320*.5,320*.64);return n.addColorStop(0,"rgba(255, 48, 152, 0)"),n.addColorStop(.65,"rgba(255, 48, 152, 0)"),n.addColorStop(1,"rgba(255, 48, 152, 0.30)"),i.fillStyle=n,i.fillRect(0,0,180,320),t}function mp(){const[t,i]=ht(180,320),n=i.createRadialGradient(180*.5,320*.5,180*.34,180*.5,320*.5,320*.64);return n.addColorStop(0,"rgba(18, 140, 225, 0)"),n.addColorStop(.66,"rgba(18, 92, 168, 0.16)"),n.addColorStop(1,"rgba(24, 185, 245, 0.46)"),i.fillStyle=n,i.fillRect(0,0,180,320),t}function gp(){const[e,t]=ht(160,160),i=160*.5,n=i-4,a=t.createRadialGradient(i,i,n*.68,i,i,n);return a.addColorStop(0,"rgba(56, 232, 255, 0)"),a.addColorStop(.76,"rgba(56, 232, 255, 0.22)"),a.addColorStop(.95,"rgba(180, 250, 255, 0.68)"),a.addColorStop(1,"rgba(56, 232, 255, 0)"),t.fillStyle=a,t.beginPath(),t.arc(i,i,n,0,Math.PI*2),t.fill(),t.strokeStyle="#38e8ff",t.lineWidth=3.2,t.beginPath(),t.arc(i,i,n-2,0,Math.PI*2),t.stroke(),t.strokeStyle="#ffffff",t.lineWidth=1.4,t.beginPath(),t.arc(i,i,n-2,0,Math.PI*2),t.stroke(),e}function vp(){const[t,i]=ht(64,4),n=i.createLinearGradient(0,0,64,0);return n.addColorStop(0,"rgba(180, 108, 255, 0)"),n.addColorStop(.24,"rgba(148, 96, 255, 0.36)"),n.addColorStop(.46,"rgba(232, 132, 255, 0.72)"),n.addColorStop(.5,"rgba(255, 255, 255, 0.96)"),n.addColorStop(.54,"rgba(232, 132, 255, 0.72)"),n.addColorStop(.76,"rgba(148, 96, 255, 0.36)"),n.addColorStop(1,"rgba(180, 108, 255, 0)"),i.fillStyle=n,i.fillRect(0,0,64,4),t}function Mp(){const[t,i]=ht(128,4),n=i.createLinearGradient(0,0,128,0);return n.addColorStop(0,"rgba(36, 208, 255, 0)"),n.addColorStop(.16,"rgba(42, 214, 255, 0.34)"),n.addColorStop(.32,"rgba(138, 92, 255, 0.68)"),n.addColorStop(.41,"rgba(218, 248, 255, 0.92)"),n.addColorStop(.46,"rgba(255, 255, 255, 1)"),n.addColorStop(.54,"rgba(255, 255, 255, 1)"),n.addColorStop(.59,"rgba(218, 248, 255, 0.92)"),n.addColorStop(.68,"rgba(138, 92, 255, 0.68)"),n.addColorStop(.84,"rgba(42, 214, 255, 0.34)"),n.addColorStop(1,"rgba(36, 208, 255, 0)"),i.fillStyle=n,i.fillRect(0,0,128,4),t}function yp(s){const[t,i]=ht(48,48),n=48*.5,a=11.5,r=i.createRadialGradient(n,n,a*.7,n,n,n);return r.addColorStop(0,it(s,.58)),r.addColorStop(.52,it(s,.22)),r.addColorStop(1,it(s,0)),i.fillStyle=r,i.fillRect(0,0,48,48),i.fillStyle="rgba(28, 4, 20, 0.92)",i.beginPath(),i.arc(n,n,a+2.4,0,Math.PI*2),i.fill(),i.fillStyle=it(s,1),i.beginPath(),i.arc(n,n,a,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(n,n,a*.54,0,Math.PI*2),i.fill(),t}function Sp(){const[t,i]=ht(128,128),n=64,a=i.createRadialGradient(n,n,8,n,n,58);return a.addColorStop(0,"rgba(3, 6, 18, 0.92)"),a.addColorStop(.45,"rgba(3, 6, 18, 0.62)"),a.addColorStop(.76,"rgba(3, 6, 18, 0.22)"),a.addColorStop(1,"rgba(3, 6, 18, 0)"),i.fillStyle=a,i.fillRect(0,0,128,128),t}function Hh(s){const e=s?30:24,t=s?78:64,[i,n]=ht(e,t),a=e*.5,r=t*.5,o=s?yi.gold:yi.cyan;n.save(),n.translate(a,r),n.scale(.36,1);const l=n.createRadialGradient(0,0,1,0,0,t*.46);l.addColorStop(0,it(o,.72)),l.addColorStop(.42,it(yi.cyan,.3)),l.addColorStop(1,it(yi.cyan,0)),n.fillStyle=l,n.beginPath(),n.arc(0,0,t*.46,0,Math.PI*2),n.fill(),n.restore();const h=n.createLinearGradient(0,5,0,t-5);h.addColorStop(0,"#ffffff"),h.addColorStop(.24,s?"#ffe68c":"#8ef4ff"),h.addColorStop(.68,s?"#38dcff":"#1bb8ff"),h.addColorStop(1,"rgba(27, 184, 255, 0)"),n.fillStyle=h,n.beginPath(),n.moveTo(a,5),n.quadraticCurveTo(a+e*.18,r-6,a+e*.1,t-9),n.lineTo(a,t-3),n.lineTo(a-e*.1,t-9),n.quadraticCurveTo(a-e*.18,r-6,a,5),n.closePath(),n.fill();const c=n.createLinearGradient(0,9,0,t-16);return c.addColorStop(0,"rgba(255, 255, 255, 1)"),c.addColorStop(.65,"rgba(235, 252, 255, 0.85)"),c.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=c,n.beginPath(),n.ellipse(a,r-5,e*.072,t*.28,0,0,Math.PI*2),n.fill(),i}function _p(){const[e,t]=ht(40,40),i=40*.5,n=t.createRadialGradient(i,i,1,i,i,i);return n.addColorStop(0,"rgba(255, 255, 245, 0.96)"),n.addColorStop(.24,"rgba(255, 214, 102, 0.78)"),n.addColorStop(.55,"rgba(255, 108, 42, 0.34)"),n.addColorStop(1,"rgba(255, 72, 24, 0)"),t.fillStyle=n,t.fillRect(0,0,40,40),e}function qd(){const[e,t]=ht(40,40),i=40*.5,n=14.5,a=5.4;t.fillStyle="rgba(4, 34, 24, 0.45)",t.beginPath(),t.arc(i,i+1.5,11,0,Math.PI*2),t.fill();const r=(l,h)=>{t.beginPath();for(let c=0;c<8;c++){const d=Math.PI*.25*c-Math.PI*.5,u=c%2===0?l:h,f=i+Math.cos(d)*u,p=i+Math.sin(d)*u;c===0?t.moveTo(f,p):t.lineTo(f,p)}t.closePath()};r(n,a),t.lineJoin="round",t.lineWidth=4.2,t.strokeStyle="#065f46",t.stroke();const o=t.createLinearGradient(i-n,i-n,i+n,i+n);return o.addColorStop(0,"#9effcf"),o.addColorStop(.45,"#34f59a"),o.addColorStop(1,"#10b981"),t.fillStyle=o,t.fill(),r(n*.58,a*.58),t.fillStyle="rgba(236, 255, 246, 0.92)",t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.arc(i,i,2.3,0,Math.PI*2),t.fill(),e}function xp(s){if(s==="emerald")return qd();const e=40,[t,i]=ht(e,e),n=e*.5,a=yi[s],r=i.createRadialGradient(n,n,2,n,n,n*.88);return r.addColorStop(0,it(a,.45)),r.addColorStop(.55,it(a,.14)),r.addColorStop(1,it(a,0)),i.fillStyle=r,i.fillRect(0,0,e,e),i.beginPath(),i.moveTo(n,7),i.lineTo(e-9,n),i.lineTo(n,e-7),i.lineTo(9,n),i.closePath(),i.lineWidth=2.8,i.strokeStyle="rgba(8, 22, 46, 0.9)",i.stroke(),i.fillStyle=it(a,.95),i.fill(),i.fillStyle="rgba(255, 255, 255, 0.92)",i.beginPath(),i.moveTo(n,10.5),i.lineTo(n+5.5,n-.5),i.lineTo(n,n+3.5),i.lineTo(n-5.5,n-.5),i.closePath(),i.fill(),t}function Wh(s){const[t,i]=ht(96,96),n=96*.5,a=yi[s],r=i.createRadialGradient(n,n,n*.56,n,n,n);return r.addColorStop(0,it(a,0)),r.addColorStop(.55,it(a,.4)),r.addColorStop(.75,"rgba(255, 255, 255, 0.92)"),r.addColorStop(.86,it(a,.46)),r.addColorStop(1,it(a,0)),i.fillStyle=r,i.beginPath(),i.arc(n,n,n,0,Math.PI*2),i.fill(),t}function bp(){const[t,i]=ht(32,76),n=32*.5,a=i.createLinearGradient(0,4,0,76);a.addColorStop(0,"rgba(255, 255, 255, 0.96)"),a.addColorStop(.22,"rgba(110, 245, 255, 0.90)"),a.addColorStop(.58,"rgba(46, 152, 255, 0.48)"),a.addColorStop(1,"rgba(56, 108, 255, 0)"),i.fillStyle=a,i.beginPath(),i.moveTo(n-8.5,4),i.quadraticCurveTo(n-10,76*.45,n,76),i.quadraticCurveTo(n+10,76*.45,n+8.5,4),i.closePath(),i.fill();const r=i.createLinearGradient(0,4,0,76*.65);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.55,"rgba(186, 252, 255, 0.85)"),r.addColorStop(1,"rgba(120, 232, 255, 0)"),i.fillStyle=r,i.beginPath(),i.moveTo(n-4.2,4),i.quadraticCurveTo(n-4.8,76*.34,n,76*.65),i.quadraticCurveTo(n+4.8,76*.34,n+4.2,4),i.closePath(),i.fill(),t}function wp(){const[t,i]=ht(28,64),n=28*.5,a=i.createLinearGradient(0,60,0,2);a.addColorStop(0,"rgba(255, 248, 224, 0.96)"),a.addColorStop(.24,"rgba(255, 118, 62, 0.92)"),a.addColorStop(.58,"rgba(255, 46, 132, 0.55)"),a.addColorStop(1,"rgba(220, 24, 110, 0)"),i.fillStyle=a,i.beginPath(),i.moveTo(n-7.5,60),i.quadraticCurveTo(n-9.5,64*.55,n,2),i.quadraticCurveTo(n+9.5,64*.55,n+7.5,60),i.closePath(),i.fill();const r=i.createLinearGradient(0,60,0,64*.34);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.55,"rgba(255, 212, 134, 0.88)"),r.addColorStop(1,"rgba(255, 110, 62, 0)"),i.fillStyle=r,i.beginPath(),i.moveTo(n-3.6,60),i.quadraticCurveTo(n-4.2,64*.65,n,64*.34),i.quadraticCurveTo(n+4.2,64*.65,n+3.6,60),i.closePath(),i.fill(),t}function Tp(){const[e,t]=ht(44,44),i=44*.5,n=t.createRadialGradient(i,i,4,i,i,i);return n.addColorStop(0,"rgba(255, 255, 255, 1)"),n.addColorStop(.32,"rgba(84, 244, 255, 0.88)"),n.addColorStop(.58,"rgba(255, 224, 108, 0.38)"),n.addColorStop(1,"rgba(56, 232, 255, 0)"),t.fillStyle=n,t.fillRect(0,0,44,44),t.strokeStyle="rgba(255, 236, 130, 0.95)",t.lineWidth=1.8,t.beginPath(),t.arc(i,i,7,0,Math.PI*2),t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.arc(i,i,4.2,0,Math.PI*2),t.fill(),e}function Ep(){const[e,t]=ht(144,144),i=144*.5,n=56,a=t.createRadialGradient(i,i,n*.55,i,i,n+12);a.addColorStop(0,"rgba(56, 232, 255, 0.02)"),a.addColorStop(.7,"rgba(56, 232, 255, 0.14)"),a.addColorStop(.86,"rgba(140, 248, 255, 0.62)"),a.addColorStop(.95,"rgba(56, 232, 255, 0.22)"),a.addColorStop(1,"rgba(56, 232, 255, 0)"),t.fillStyle=a,t.beginPath(),t.arc(i,i,n+12,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(132, 245, 255, 0.78)",t.lineWidth=1.9,t.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r-Math.PI/6,l=i+Math.cos(o)*n,h=i+Math.sin(o)*n;r===0?t.moveTo(l,h):t.lineTo(l,h)}t.closePath(),t.stroke(),t.strokeStyle="rgba(84, 224, 255, 0.30)",t.lineWidth=1.1,t.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r-Math.PI/6,l=i+Math.cos(o)*(n-9),h=i+Math.sin(o)*(n-9);r===0?t.moveTo(l,h):t.lineTo(l,h)}return t.closePath(),t.stroke(),e}class Ap{orbs=new Map;hexOrbs=new Map;dynamicLights=new Map;hexDynamicLights=new Map;enemyOrbBullets=new Map;rings=new Map;gems=new Map;clouds=new Map;smokePuffs;whiteSilhouettes=new WeakMap;wingGlintFrames=new WeakMap;plasmaBolt;plasmaBoltOverloaded;missileFlare;engineFlame;enemyEngineFlame;hitboxCore;hexShield;scoreStarEmblem;aircraftShadow;foregroundWisp;scorchCrater;wingGlint;cinematicVignette;warmSunGrade;speedStreakCyan;speedStreakSlate;bossEdgeGlow;bulletTimeVignette;empWaveRing;playerLaserStrip;orbitalBeamStrip;constructor(){Object.keys(yi).forEach(e=>{this.orbs.set(e,Oh(yi[e],64)),this.dynamicLights.set(e,Gh(yi[e],128))}),["red","cyan","gold","magenta","purple","white"].forEach(e=>{this.rings.set(e,Wh(e))}),this.scoreStarEmblem=qd(),this.gems.set("emerald",this.scoreStarEmblem),["gold","cyan","magenta"].forEach(e=>{this.gems.set(e,xp(e))}),this.clouds.set("cyan",so(yi.cyan)),this.clouds.set("purple",so(yi.purple)),this.clouds.set("magenta",so(yi.magenta)),this.smokePuffs=[ao(0),ao(1),ao(2)],this.plasmaBolt=Hh(!1),this.plasmaBoltOverloaded=Hh(!0),this.missileFlare=_p(),this.engineFlame=bp(),this.enemyEngineFlame=wp(),this.hitboxCore=Tp(),this.hexShield=Ep(),this.aircraftShadow=Sp(),this.foregroundWisp=hp(),this.scorchCrater=cp(),this.wingGlint=dp(),this.cinematicVignette=up(),this.warmSunGrade=fp(),this.speedStreakCyan=zh(!0),this.speedStreakSlate=zh(!1),this.bossEdgeGlow=pp(),this.bulletTimeVignette=mp(),this.empWaveRing=gp(),this.playerLaserStrip=vp(),this.orbitalBeamStrip=Mp()}getGlowOrb(e){return this.orbs.get(e)??this.orbs.get("cyan")}getGlowOrbByColor(e){const t=e.trim().toLowerCase(),i=this.hexOrbs.get(t);if(i)return i;if(this.hexOrbs.size>=lp){const a=this.hexOrbs.keys().next().value;a!==void 0&&this.hexOrbs.delete(a)}const n=Oh(no(t),64);return this.hexOrbs.set(t,n),n}getWarningRing(e){const t=this.rings.get(e);if(t)return t;const i=Wh(e);return this.rings.set(e,i),i}getEnergyGem(e){return this.gems.get(e)??this.gems.get("cyan")}getScoreStarEmblem(){return this.scoreStarEmblem}getAircraftShadow(){return this.aircraftShadow}getForegroundWisp(){return this.foregroundWisp}getSmokePuff(e){const t=Math.abs(Math.floor(e))%3;return this.smokePuffs[t]}getScorchCrater(){return this.scorchCrater}getWingGlint(){return this.wingGlint}getCinematicVignette(){return this.cinematicVignette}getWarmSunGrade(){return this.warmSunGrade}getSpeedStreak(e){return e?this.speedStreakCyan:this.speedStreakSlate}getBossEdgeGlow(){return this.bossEdgeGlow}getBulletTimeVignette(){return this.bulletTimeVignette}getEmpWaveRing(){return this.empWaveRing}getPlayerLaserStrip(){return this.playerLaserStrip}getOrbitalBeamStrip(){return this.orbitalBeamStrip}getEnemyBulletOrb(e){const t=e.trim().toLowerCase(),i=this.enemyOrbBullets.get(t);if(i)return i;if(this.enemyOrbBullets.size>=24){const a=this.enemyOrbBullets.keys().next().value;a!==void 0&&this.enemyOrbBullets.delete(a)}const n=yp(no(t));return this.enemyOrbBullets.set(t,n),n}getWingGlintFrames(e){const t=this.wingGlintFrames.get(e);if(t)return t;const i=e instanceof HTMLImageElement?e.naturalWidth:e.width,n=e instanceof HTMLImageElement?e.naturalHeight:e.height;if(i<=0||n<=0)return null;const a=7,r=96,o=96,l=[];for(let h=0;h<a;h++){const c=h/(a-1)*2-1,[d,u]=ht(r,o);u.drawImage(e,0,0,r,o),u.globalCompositeOperation="source-in";const f=-c*(r*.3)-r*.04,p=-c*(o*.12);u.drawImage(this.wingGlint,f-r*.22,p-o*.22,r*1.44,o*1.44),u.globalCompositeOperation="source-over",l.push(d)}return this.wingGlintFrames.set(e,l),l}getDynamicLight(e){return this.dynamicLights.get(e)??this.dynamicLights.get("orange")}getDynamicLightByColor(e){const t=e.trim().toLowerCase(),i=this.hexDynamicLights.get(t);if(i)return i;if(this.hexDynamicLights.size>=32){const a=this.hexDynamicLights.keys().next().value;a!==void 0&&this.hexDynamicLights.delete(a)}const n=Gh(no(t),128);return this.hexDynamicLights.set(t,n),n}getCloud(e){return this.clouds.get(e)??this.clouds.get("cyan")}getPlasmaBolt(e=!1){return e?this.plasmaBoltOverloaded:this.plasmaBolt}getMissileFlare(){return this.missileFlare}getEngineFlame(){return this.engineFlame}getEnemyEngineFlame(){return this.enemyEngineFlame}getHitboxCore(){return this.hitboxCore}getHexShield(){return this.hexShield}getWhiteSilhouette(e){const t=this.whiteSilhouettes.get(e);if(t)return t;const i=e instanceof HTMLImageElement?e.naturalWidth:e.width,n=e instanceof HTMLImageElement?e.naturalHeight:e.height;if(i<=0||n<=0)return null;const[a,r]=ht(i,n);return r.drawImage(e,0,0,i,n),r.globalCompositeOperation="source-in",r.fillStyle="#ffffff",r.fillRect(0,0,i,n),r.globalCompositeOperation="source-over",this.whiteSilhouettes.set(e,a),a}}let ro=null;function Qo(){return ro||(ro=new Ap),ro}const Ss={high:{tier:"high",dprCap:2,maxParticles:260,maxSmoke:44,maxDynamicLights:5,speedLineCount:14,foregroundWisps:!0,shadows:!0,backdropBlur:!0},medium:{tier:"medium",dprCap:1.75,maxParticles:170,maxSmoke:28,maxDynamicLights:3,speedLineCount:10,foregroundWisps:!0,shadows:!0,backdropBlur:!0},low:{tier:"low",dprCap:1.25,maxParticles:100,maxSmoke:16,maxDynamicLights:1,speedLineCount:6,foregroundWisps:!1,shadows:!1,backdropBlur:!1}},$d="neon_sky_quality_pref_v1",xa=120,Cp=19,Rp=2,Pp=12,Dp=10,vt=typeof window<"u"&&window.matchMedia?.("(pointer: coarse)").matches===!0;function Kd(s){const e=window.devicePixelRatio||1;return vt?Math.max(1,Math.min(e,3)):Math.max(1,Math.min(e,s.dprCap))}function Vh(){if(typeof window>"u"||typeof navigator>"u")return"high";const s=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||""),e=Math.min(window.innerWidth||1280,window.innerHeight||800)<=560;if(!(vt||s||e))return"high";const i=typeof navigator.hardwareConcurrency=="number"?navigator.hardwareConcurrency:4,n=navigator,a=typeof n.deviceMemory=="number"?n.deviceMemory:null,r=window.devicePixelRatio||1,o=(window.screen?.width||window.innerWidth||390)*(window.screen?.height||window.innerHeight||844)*r*r;return i<=4&&(a===null||a<=4)||a!==null&&a<=3||o>35e5&&i<=6&&a!==null&&a<=4?"low":"medium"}function Lp(){if(typeof window>"u")return"auto";try{const s=window.localStorage.getItem($d);if(s==="auto"||s==="high"||s==="medium"||s==="low")return s}catch{}return"auto"}function Ip(s){if(!(typeof window>"u"))try{window.localStorage.setItem($d,s)}catch{}}function Xh(s){switch(s){case"auto":return"自动";case"high":return"高";case"medium":return"中";case"low":return"低"}}class kp{preference;activeTier;listeners=[];frameWindow=new Float64Array(xa);windowIdx=0;windowCount=0;windowSum=0;overBudgetSec=0;underBudgetSec=0;constructor(e){this.preference=vt?"high":e??Lp(),this.activeTier=this.preference==="auto"?Vh():this.preference,this.applyDomAttribute()}getPreference(){return this.preference}getTier(){return this.activeTier}getProfile(){return Ss[this.activeTier]}getDebugLabel(e="2d"){const t=this.preference==="auto"?"auto":"fixed";return`${this.activeTier} (${t}/${e})`}setPreference(e){if(vt)return;this.preference=e,Ip(e),this.resetAutoCounters();const t=e==="auto"?Vh():e,i=t!==this.activeTier;this.activeTier=t,this.applyDomAttribute(),i?this.emitChange():this.emitChange()}cyclePreference(){const e=["auto","high","medium","low"],t=e.indexOf(this.preference),i=e[(t+1)%e.length];return this.setPreference(i),this.preference}onChange(e){return this.listeners.push(e),()=>{const t=this.listeners.indexOf(e);t>=0&&this.listeners.splice(t,1)}}recordFrame(e){if(this.preference!=="auto"||!Number.isFinite(e)||e<=0||e>250||(this.windowCount===xa?this.windowSum-=this.frameWindow[this.windowIdx]:this.windowCount++,this.frameWindow[this.windowIdx]=e,this.windowSum+=e,this.windowIdx=(this.windowIdx+1)%xa,this.windowCount<xa))return;const t=this.windowSum/this.windowCount,i=e/1e3;t>Cp?(this.overBudgetSec+=i,this.underBudgetSec=0,this.overBudgetSec>=Rp&&this.stepDown()):t<Pp?(this.underBudgetSec+=i,this.overBudgetSec=0,this.underBudgetSec>=Dp&&this.stepUp()):(this.overBudgetSec=Math.max(0,this.overBudgetSec-i*.5),this.underBudgetSec=Math.max(0,this.underBudgetSec-i*.5))}stepDown(){const e=this.activeTier==="high"?"medium":(this.activeTier==="medium","low");this.resetAutoCounters(),e!==this.activeTier&&(this.activeTier=e,this.applyDomAttribute(),this.emitChange())}stepUp(){const e=this.activeTier==="low"?"medium":(this.activeTier==="medium","high");this.resetAutoCounters(),e!==this.activeTier&&(this.activeTier=e,this.applyDomAttribute(),this.emitChange())}resetAutoCounters(){this.windowIdx=0,this.windowCount=0,this.windowSum=0,this.overBudgetSec=0,this.underBudgetSec=0}applyDomAttribute(){typeof document<"u"&&document.documentElement&&(document.documentElement.dataset.quality=this.activeTier)}emitChange(){const e=this.getProfile();for(let t=0;t<this.listeners.length;t++)this.listeners[t](e,this.preference)}}const Up=24,oo=32,Ns=new Float32Array(20),Fs=new Float32Array(20);function ni(s,e,t){return s<e?e:s>t?t:s}class Np{glowCache;dynamicLights=[];maxParticles=Ss.high.maxParticles;maxSmokeActive=Ss.high.maxSmoke;maxDynamicLights=Ss.high.maxDynamicLights;constructor(e,t){this.glowCache=e??Qo(),t&&this.setQualityProfile(t)}setQualityProfile(e){this.maxParticles=e.maxParticles,this.maxSmokeActive=e.maxSmoke,this.maxDynamicLights=e.maxDynamicLights,this.dynamicLights.length>this.maxDynamicLights&&(this.dynamicLights.length=this.maxDynamicLights)}pushDynamicLight(e,t,i,n,a,r){if(!(this.maxDynamicLights<=0)){if(this.dynamicLights.length>=this.maxDynamicLights){let o=0,l=Number.POSITIVE_INFINITY;for(let h=0;h<this.dynamicLights.length;h++)this.dynamicLights[h].life<l&&(l=this.dynamicLights[h].life,o=h);this.dynamicLights.splice(o,1)}this.dynamicLights.push({x:e,y:t,radius:i,color:n,intensity:a,baseIntensity:a,life:r,maxLife:Math.max(.05,r)})}}getDynamicLights(){return this.dynamicLights}ensureParticleSlot(e,t){const i=e.particles;if(t==="smoke"){let r=0,o=-1,l=Number.POSITIVE_INFINITY;for(let h=0;h<i.length;h++){const c=i[h];if(!c.active||c.kind!=="smoke")continue;r++;const d=c.maxLife>0?c.life/c.maxLife:0;d<l&&(l=d,o=h)}if(r>=this.maxSmokeActive&&o>=0)return i[o]}if(i.length<this.maxParticles){const r={active:!0,kind:"spark",x:0,y:0,vx:0,vy:0,size:4,endSize:0,color:"#38e8ff",alpha:1,life:.4,maxLife:.4,rotation:0,vr:0,additive:!0};return i.push(r),r}let n=0,a=Number.POSITIVE_INFINITY;for(let r=0;r<i.length;r++){const o=i[r];if(!o.active){n=r;break}const l=o.maxLife>0?o.life/o.maxLife:0;l<a&&(a=l,n=r)}return i[n]}spawn(e,t){const i=this.ensureParticleSlot(e,t.kind),n=Math.max(.04,t.life??.32);i.active=!0,i.kind=t.kind,i.x=t.x,i.y=t.y,i.prevX=t.x,i.prevY=t.y,i.vx=t.vx??0,i.vy=t.vy??0,i.size=t.size??8,i.endSize=t.endSize??(t.kind==="ring"?(t.size??10)*3:0),i.color=t.color??"#38e8ff",i.alpha=t.alpha??1,i.life=n,i.maxLife=n,i.rotation=t.rotation??Math.random()*Math.PI*2,i.vr=t.vr??0,i.additive=t.additive??(t.kind!=="smoke"&&t.kind!=="debris")}spawnExplosion(e,t,i,n=1,a="#ff6b4a"){const r=ni(n,.35,3);this.pushDynamicLight(t,i,Math.min(230,82+86*r),a==="#ffffff"?"#ffe8c2":"#ff9848",ni(.28+.22*r,.24,.68),.15+.07*r),this.spawn(e,{kind:"glow",x:t,y:i,size:20*r,endSize:3*r,color:"#fffbe6",alpha:.88,life:.075+.025*r,additive:!0}),this.spawn(e,{kind:"glow",x:t,y:i,size:16*r,endSize:38*r,color:a,alpha:.6,life:.17+.05*r,additive:!0}),this.spawn(e,{kind:"ring",x:t,y:i,size:8*r,endSize:44*r,color:a,alpha:.66,life:.2+.04*r,additive:!0});const o=ni(Math.round(3+2*r),3,8),l=["#181c26","#222836","#2a2024"];for(let u=0;u<o;u++){const f=Math.PI*2*u/o+(Math.random()-.5)*.65,p=(18+Math.random()*48)*r,v=(14+Math.random()*11)*r;this.spawn(e,{kind:"smoke",x:t+Math.cos(f)*6*r,y:i+Math.sin(f)*6*r,vx:Math.cos(f)*p,vy:Math.sin(f)*p+16,size:v,endSize:Math.min(72,v*(1.95+Math.random()*.45)),color:l[u%3],alpha:.72,life:.4+Math.random()*.28,rotation:Math.random()*Math.PI*2,vr:(Math.random()-.5)*3.8,additive:!1})}const h=ni(Math.round(5+4.5*r),5,16);for(let u=0;u<h;u++){const f=Math.PI*2*u/h+(Math.random()-.5)*.48,p=(115+Math.random()*195)*Math.sqrt(r);this.spawn(e,{kind:"spark",x:t+Math.cos(f)*4*r,y:i+Math.sin(f)*4*r,vx:Math.cos(f)*p,vy:Math.sin(f)*p,size:(3+Math.random()*3)*Math.sqrt(r),endSize:.7,color:u%4===0?"#ffe7a6":u%2===0?"#ff6a2b":"#ffa242",alpha:.9,life:.19+Math.random()*.2,rotation:f,additive:!0})}const c=ni(Math.round(3+3*r),3,12),d=["#1d2433","#2d374a","#424f66"];for(let u=0;u<c;u++){const f=Math.random()*Math.PI*2,p=(52+Math.random()*135)*Math.sqrt(r);this.spawn(e,{kind:"debris",x:t+(Math.random()-.5)*12*r,y:i+(Math.random()-.5)*12*r,vx:Math.cos(f)*p,vy:Math.sin(f)*p+24,size:(3.8+Math.random()*4.6)*Math.sqrt(r),endSize:1.5,color:d[u%d.length],alpha:.98,life:.4+Math.random()*.34,rotation:Math.random()*Math.PI*2,vr:(Math.random()<.5?-1:1)*(8+Math.random()*14),additive:!1})}}spawnHitSpark(e,t,i,n="#38e8ff",a=4){const r=ni(Math.round(a),1,8);this.spawn(e,{kind:"glow",x:t,y:i,size:11,endSize:2,color:"#ffffff",alpha:.65,life:.07,additive:!0});for(let o=0;o<r;o++){const l=Math.random()*Math.PI*2,h=65+Math.random()*135;this.spawn(e,{kind:"spark",x:t,y:i,vx:Math.cos(l)*h,vy:Math.sin(l)*h,size:2.6+Math.random()*2.4,endSize:.7,color:o===0?"#ffffff":n,alpha:.82,life:.11+Math.random()*.1,rotation:l,additive:!0})}}spawnBulletClearBurst(e,t,i,n="#38e8ff"){this.spawn(e,{kind:"ring",x:t,y:i,size:5,endSize:20,color:n,alpha:.65,life:.16,additive:!0});for(let a=0;a<2;a++){const r=Math.random()*Math.PI*2,o=40+Math.random()*55;this.spawn(e,{kind:"spark",x:t,y:i,vx:Math.cos(r)*o,vy:Math.sin(r)*o-16,size:2.6+Math.random()*1.8,endSize:.6,color:a===0?"#e6fbff":n,alpha:.78,life:.15+Math.random()*.08,rotation:r,additive:!0})}}spawnThrusterTrail(e,t,i,n="#38e8ff"){this.spawn(e,{kind:"trail",x:t+(Math.random()-.5)*3.5,y:i,vx:(Math.random()-.5)*14,vy:135+Math.random()*70,size:4.2+Math.random()*3,endSize:.8,color:n,alpha:.56,life:.12+Math.random()*.07,additive:!0})}spawnUpgradeRing(e,t,i,n="#34f59a"){this.spawn(e,{kind:"ring",x:t,y:i,size:14,endSize:96,color:n,alpha:.85,life:.38,additive:!0}),this.spawn(e,{kind:"ring",x:t,y:i,size:22,endSize:68,color:"#ffffff",alpha:.72,life:.28,additive:!0});for(let a=0;a<8;a++){const r=Math.PI*2*a/8,o=85+Math.random()*65;this.spawn(e,{kind:"spark",x:t,y:i,vx:Math.cos(r)*o,vy:Math.sin(r)*o,size:4,endSize:.8,color:a%2===0?n:"#d8ffec",alpha:.85,life:.26+Math.random()*.12,rotation:r,additive:!0})}}spawnLightning(e,t,i,n,a,r="#74f5ff",o=2.4,l=.16){e.lightningArcs.length>=Up&&e.lightningArcs.shift(),e.lightningArcs.push({x1:t,y1:i,x2:n,y2:a,color:r,life:l,maxLife:l,width:o})}spawnFloatingText(e,t,i,n,a="#ffe074",r=16,o=!0){e.floatingTexts.length>=oo&&e.floatingTexts.shift(),e.floatingTexts.push({id:e.allocId(),x:t,y:i,vy:-54,text:n,color:a,size:r,life:.82,maxLife:.82,bold:o})}update(e,t){if(t<=0)return;const i=e.particles;let n=0;for(let c=0;c<i.length;c++){const d=i[c];if(d.active){if(d.life-=t,d.life<=0){d.active=!1;continue}if(d.prevX=d.x,d.prevY=d.y,d.x+=d.vx*t,d.y+=d.vy*t,d.rotation+=d.vr*t,d.kind==="spark"){const u=Math.pow(.14,t);d.vx*=u,d.vy*=u}else if(d.kind==="debris"){const u=Math.pow(.26,t);d.vx*=u,d.vy*=u,d.vy+=125*t}else if(d.kind==="smoke"){const u=Math.pow(.28,t);d.vx*=u,d.vy*=u,d.vy+=18*t}i[n++]=d}}i.length=n;const a=e.lightningArcs;let r=0;for(let c=0;c<a.length;c++){const d=a[c];d.life-=t,d.life>0&&(a[r++]=d)}a.length=r;const o=e.floatingTexts;o.length>oo&&o.splice(0,o.length-oo);let l=0;for(let c=0;c<o.length;c++){const d=o[c];d.life-=t,!(d.life<=0)&&(d.y+=d.vy*t,d.vy*=Math.pow(.28,t),o[l++]=d)}o.length=l;let h=0;for(let c=0;c<this.dynamicLights.length;c++){const d=this.dynamicLights[c];if(d.life-=t,d.life<=0)continue;const u=ni(d.life/d.maxLife,0,1);d.intensity=d.baseIntensity*u*u,this.dynamicLights[h++]=d}this.dynamicLights.length=h}renderEffects(e,t){const i=t.particles,n=t.renderAlpha??1;e.save(),e.globalCompositeOperation="source-over";for(let a=0;a<i.length;a++){const r=i[a];!r.active||r.additive||this.drawSingleParticle(e,r,n)}e.restore(),e.save(),e.globalCompositeOperation="lighter";for(let a=0;a<i.length;a++){const r=i[a];!r.active||!r.additive||this.drawSingleParticle(e,r,n)}t.lightningArcs.length>0&&this.renderLightningArcs(e,t),e.restore()}render(e,t){this.renderEffects(e,t),t.floatingTexts.length>0&&this.renderFloatingTexts(e,t)}drawSingleParticle(e,t,i){const n=1-ni(t.life/Math.max(.001,t.maxLife),0,1),a=t.size+(t.endSize-t.size)*n;if(a<=.3)return;const r=t.kind==="ring"?(1-n)*(1-n):1-n,o=ni(t.alpha*r,0,1);if(o<=.01)return;const l=t.prevX!==void 0?t.prevX+(t.x-t.prevX)*i:t.x,h=t.prevY!==void 0?t.prevY+(t.y-t.prevY)*i:t.y;switch(e.globalAlpha=o,t.kind){case"glow":case"trail":{const c=this.glowCache.getGlowOrbByColor(t.color),d=a*2;e.drawImage(c,l-a,h-a,d,d);break}case"spark":{const c=Math.hypot(t.vx,t.vy),d=c>4?Math.atan2(t.vy,t.vx):t.rotation,u=Math.max(a*2.4,Math.min(30,c*.085+a*1.45)),f=Math.max(1,a*.31);e.save(),e.translate(l,h),e.rotate(d),e.fillStyle=t.color,e.beginPath(),e.moveTo(u*.62,0),e.lineTo(u*.04,f),e.lineTo(-u*.68,0),e.lineTo(u*.04,-f),e.closePath(),e.fill(),e.fillStyle="#fff9e6",e.globalAlpha=o*.88,e.beginPath(),e.ellipse(u*.18,0,u*.24,f*.42,0,0,Math.PI*2),e.fill(),e.restore();break}case"ring":{e.strokeStyle=t.color,e.lineWidth=Math.max(1.1,(1-n)*3.4),e.beginPath(),e.arc(l,h,a,0,Math.PI*2),e.stroke(),e.strokeStyle="#ffffff",e.globalAlpha=o*.45,e.lineWidth=Math.max(.7,(1-n)*1.3),e.beginPath(),e.arc(l,h,Math.max(1,a-1.2),0,Math.PI*2),e.stroke();break}case"smoke":{const c=ni(n/.12,0,1),d=ni(t.alpha*c*(1-n)*(1-n*.3),0,1);if(d<=.01)return;const u=t.color.length>0?t.color.charCodeAt(t.color.length-1):0,f=this.glowCache.getSmokePuff(u),p=a*1.15;e.save(),e.translate(l,h),e.rotate(t.rotation),e.globalAlpha=d,e.drawImage(f,-p*.5,-p*.5,p,p),e.restore();break}case"debris":{e.save(),e.translate(l,h),e.rotate(t.rotation),e.fillStyle=t.color,e.beginPath(),e.moveTo(-a*.78,-a*.34),e.lineTo(a*.84,-a*.16),e.lineTo(a*.32,a*.58),e.lineTo(-a*.22,a*.44),e.lineTo(-a*.64,a*.24),e.closePath(),e.fill();const c=Math.abs(Math.sin(t.rotation*2.1));c>.72&&(e.strokeStyle="#cbd8ec",e.globalAlpha=o*((c-.72)/.28)*.62,e.lineWidth=1,e.beginPath(),e.moveTo(-a*.66,-a*.28),e.lineTo(a*.68,-a*.14),e.stroke()),n<.68&&(e.strokeStyle=n<.32?"#ff9e44":"#d64420",e.globalAlpha=o*(1-n/.68)*.9,e.lineWidth=1.4,e.beginPath(),e.moveTo(-a*.52,a*.22),e.lineTo(a*.32,a*.54),e.stroke()),e.restore();break}}}renderLightningArcs(e,t){const i=t.lightningArcs,n=Math.floor(t.time*42);e.lineCap="round",e.lineJoin="round";for(let a=0;a<i.length;a++){const r=i[a],o=ni(r.life/Math.max(.001,r.maxLife),0,1),l=r.x2-r.x1,h=r.y2-r.y1,c=Math.hypot(l,h);if(c<2)continue;const d=ni(Math.floor(c/24),4,12),u=-h/c,f=l/c,p=Math.min(18,c*.12);Ns[0]=r.x1,Fs[0]=r.y1;for(let g=1;g<d;g++){const M=g/d,_=Math.sin((a+1)*127.1+g*311.7+n*19.3)*43758.5453,S=((_-Math.floor(_))*2-1)*p*Math.sin(M*Math.PI);Ns[g]=r.x1+l*M+u*S,Fs[g]=r.y1+h*M+f*S}Ns[d]=r.x2,Fs[d]=r.y2,e.globalAlpha=o*.58,e.strokeStyle=r.color,e.lineWidth=r.width*2.4,e.beginPath(),e.moveTo(Ns[0],Fs[0]);for(let g=1;g<=d;g++)e.lineTo(Ns[g],Fs[g]);e.stroke(),e.globalAlpha=o*.95,e.strokeStyle="#ffffff",e.lineWidth=Math.max(1,r.width*.8),e.stroke();const v=this.glowCache.getGlowOrbByColor(r.color),m=12+r.width*2.4;e.globalAlpha=o*.62,e.drawImage(v,r.x2-m*.5,r.y2-m*.5,m,m)}}renderFloatingTexts(e,t){e.save(),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round";const i=t.floatingTexts;for(let n=0;n<i.length;n++){const a=i[n],r=1-ni(a.life/Math.max(.001,a.maxLife),0,1);let o=1;r<.16?o=.72+r/.16*.42:r<.3&&(o=1.14-(r-.16)/.14*.14);const l=r>.68?ni((1-r)/.32,0,1):1;e.save(),e.translate(a.x,a.y),e.scale(o,o),e.globalAlpha=l,e.font=`${a.bold?"800":"600"} ${Math.round(a.size)}px "Rajdhani", "Orbitron", "PingFang SC", "Microsoft YaHei", sans-serif`,e.lineWidth=3.5,e.strokeStyle="rgba(5, 10, 26, 0.92)",e.strokeText(a.text,0,0),e.fillStyle=a.color,e.fillText(a.text,0,0),e.restore()}e.restore()}}function Fp(s){return new Np(s)}const Bp=14,Op=22,Un=new Float32Array(32),ts=new Float32Array(32);function Be(s,e,t){return s<e?e:s>t?t:s}function pt(s,e,t){return s===void 0||t>=.999?e:s+(e-s)*t}function Gp(s){return s instanceof HTMLImageElement?{w:s.naturalWidth||s.width||1,h:s.naturalHeight||s.height||1}:{w:s.width||1,h:s.height||1}}class Yh{canvas;ctx2d;glowCache;hudRenderer;quality=Ss.high;viewport={cssW:Y,cssH:be,scale:1,offsetX:0,offsetY:0,renderScale:1};speedLines;cloudPatches;foregroundWisps;frameLights=[];leftContrail=[];rightContrail=[];bgParallaxX=0;bossAtmosphere=0;letterboxAmount=0;bulletTimeTint=0;lastGrazeCount=0;grazePulse=0;lastFireCooldown=0;muzzleFlashTimer=0;lastPhase="title";constructor(e){e instanceof HTMLCanvasElement?(this.canvas=e,this.hudRenderer=null,this.glowCache=Qo()):(this.canvas=e.canvas,this.hudRenderer=e.hudRenderer??null,this.glowCache=e.glowCache??Qo(),e.quality&&(this.quality=e.quality));const t=this.canvas.getContext("2d",{alpha:!1});if(!t)throw new Error("Failed to acquire 2D rendering context for GameRenderer");this.ctx2d=t,this.speedLines=this.buildSpeedLines(),this.cloudPatches=this.buildCloudPatches(),this.foregroundWisps=this.buildForegroundWisps(),this.resize()}getCanvas(){return this.canvas}getContext2D(){return this.ctx2d}setHudRenderer(e){this.hudRenderer=e}setQualityProfile(e){this.quality=e,this.resize()}getViewportTransform(){return this.viewport}getDrawCalls(){return null}resize(){const e=this.canvas.parentElement,t=e?e.getBoundingClientRect():this.canvas.getBoundingClientRect(),i=t.width>1?t.width:Y,n=t.height>1?t.height:be,a=Math.min(i/Y,n/be),r=(i-Y*a)*.5,o=(n-be*a)*.5,l=Kd(this.quality);this.viewport={cssW:i,cssH:n,scale:a,offsetX:r,offsetY:o,renderScale:l};const h=Math.max(1,Math.round(i*l)),c=Math.max(1,Math.round(n*l));(this.canvas.width!==h||this.canvas.height!==c)&&(this.canvas.width=h,this.canvas.height=c);const d=a*l;this.ctx2d.setTransform(d,0,0,d,r*l,o*l),this.ctx2d.imageSmoothingEnabled=!0,this.ctx2d.imageSmoothingQuality="medium"}buildSpeedLines(){const e=[];let t=4207;const i=()=>(t=t*16807%2147483647,(t-1)/2147483646);for(let n=0;n<14;n++)e.push({x:i()*Y,yOffset:i()*(be+240),length:55+i()*125,speedMult:1.7+i()*2,alpha:.06+i()*.1,cyan:n%3!==0});return e}buildCloudPatches(){return[{x:105,yOffset:150,width:320,height:138,speedMult:1.38,alpha:.22,tint:"cyan"},{x:435,yOffset:540,width:340,height:145,speedMult:1.62,alpha:.19,tint:"purple"},{x:245,yOffset:960,width:350,height:148,speedMult:1.92,alpha:.2,tint:"cyan"}]}buildForegroundWisps(){return[{x:110,yOffset:210,width:280,height:78,speedMult:3.15,alpha:.085,driftX:-8},{x:430,yOffset:880,width:300,height:84,speedMult:3.45,alpha:.095,driftX:10}]}render(e,t,i){const n=this.ctx2d,a=this.viewport,r=a.scale*a.renderScale;n.setTransform(r,0,0,r,a.offsetX*a.renderScale,a.offsetY*a.renderScale);const o=Be(e.unscaledDt||1/60,.001,.05),l=Be(e.renderAlpha??1,0,1);e.phase!==this.lastPhase&&((e.phase==="playing"||e.phase==="title")&&(this.leftContrail.length=0,this.rightContrail.length=0,this.muzzleFlashTimer=0),this.lastPhase=e.phase);const c=Be((Y*.5-e.player.x)/(Y*.5),-1,1)*Op;this.bgParallaxX+=(c-this.bgParallaxX)*Math.min(1,o*5.2);const d=e.boss.active||e.boss.warningActive?1:0;this.bossAtmosphere+=(d-this.bossAtmosphere)*Math.min(1,o*2.8);const u=e.skills.beam.active&&e.skills.beam.phase!=="fade"?1:0;this.letterboxAmount+=(u-this.letterboxAmount)*Math.min(1,o*10);const f=e.skills.bulletTime.active?1:0;this.bulletTimeTint+=(f-this.bulletTimeTint)*Math.min(1,o*9),e.stats.grazeCount>this.lastGrazeCount?(this.grazePulse=1,this.lastGrazeCount=e.stats.grazeCount):e.stats.grazeCount<this.lastGrazeCount&&(this.lastGrazeCount=e.stats.grazeCount),this.grazePulse=Math.max(0,this.grazePulse-o*3.8),e.phase==="playing"&&e.player.alive&&e.player.fireCooldown>this.lastFireCooldown+.025&&(this.muzzleFlashTimer=.055),this.lastFireCooldown=e.player.fireCooldown,this.muzzleFlashTimer=Math.max(0,this.muzzleFlashTimer-o),this.updateWingtipContrails(e,o);let p=0,v=0;if(e.screen.shakeTime>0&&e.screen.shakeIntensity>0){const m=Math.max(.01,e.screen.shakeDuration),g=Be(m-e.screen.shakeTime,0,m),M=Be(e.screen.shakeTime/Math.min(.06,m),0,1),_=Math.exp(-g*7.2)*M,S=e.screen.shakeIntensity*_,w=e.time;p=(Math.sin(w*43.7)*.62+Math.sin(w*89.3+1.3)*.38)*S,v=(Math.cos(w*51.1+.7)*.62+Math.sin(w*73.9+2.1)*.38)*S}this.collectFrameLights(e,i),this.renderBackground(n,e,t,p*.22,v*.22),n.save(),n.translate(p,v),e.visibleTop=-a.offsetY/a.scale,this.quality.shadows&&this.renderAllAircraftShadows(n,e,t,l),e.telegraphs.length>0&&this.renderTelegraphs(n,e),e.pickups.length>0&&this.renderPickups(n,e,l),e.enemies.length>0&&this.renderEnemies(n,e,t,i,l),e.playerBullets.length>0&&this.renderPlayerBullets(n,e,l),e.playerLaser.active&&e.playerLaser.intensity>.01&&this.renderPlayerLaser(n,e),(e.player.alive||e.phase==="title")&&this.renderPlayer(n,e,t,l),this.renderActiveSkills(n,e),this.frameLights.length>0&&this.renderDynamicAircraftLighting(n,e,t,l),i.renderEffects?i.renderEffects(n,e):i.render(n,e),this.quality.foregroundWisps&&this.renderForegroundWisps(n,e),e.enemyBullets.length>0&&this.renderEnemyBullets(n,e,l),n.restore(),this.renderCinematicGrade(n),this.renderScreenPostEffects(n,e),i.renderFloatingTexts&&e.floatingTexts.length>0&&(n.save(),n.translate(p*.45,v*.45),i.renderFloatingTexts(n,e),n.restore()),this.hudRenderer&&(n.save(),this.hudRenderer(n,e),n.restore())}collectFrameLights(e,t){const i=this.frameLights;i.length=0;const n=this.quality.maxDynamicLights;if(n<=0)return;const a=t.getDynamicLights?.();if(a&&a.length>0)for(let l=0;l<a.length&&i.length<n;l++){const h=a[l];h.intensity>.015&&i.push(h)}const r=e.skills.empWaves;for(let l=0;l<r.length&&i.length<n;l++){const h=r[l];!h.active||h.alpha<=.03||i.push({x:h.x,y:h.y,radius:Be(h.radius*.95,110,240),color:"#46e8ff",intensity:h.alpha*.42})}const o=e.skills.beam;if(i.length<n&&o.active&&o.phase!=="charge"){const l=o.phase==="fade"?Be(o.timer/.35,0,1):1;if(l>.03){const h=o.y-28,c=Math.min(230,Math.max(145,o.width*1.7));i.push({x:o.x,y:h*.48,radius:c,color:"#66e8ff",intensity:.32*l})}}}renderBackground(e,t,i,n,a){const r=i.get("bg_stage1"),o=Gp(r),l=this.viewport,h=-l.offsetX/Math.max(.001,l.scale),c=-l.offsetY/Math.max(.001,l.scale),d=l.cssW/Math.max(.001,l.scale),u=l.cssH/Math.max(.001,l.scale),f=c+u,v=Math.max(Y,d)+44*2,m=Math.max(be,Math.round(o.h/o.w*v)),g=(t.stage.bgOffset%m+m)%m,M=(Y-v)*.5+this.bgParallaxX+n;let _=g-m+a;for(;_>c-24;)_-=m;for(;_<f+24;)e.drawImage(r,M,_,v,m),_+=m;e.save(),e.globalCompositeOperation="lighter";const S=t.stage.bgOffset*(1+(t.stage.cloudSpeedMult-1)*.6),w=u+260,A=this.bgParallaxX*.45,y=Math.min(this.speedLines.length,this.quality.speedLineCount);for(let x=0;x<y;x++){const D=this.speedLines[x],I=c+(D.yOffset+S*D.speedMult)%w-140,B=D.x+A;e.globalAlpha=D.alpha,e.drawImage(this.glowCache.getSpeedStreak(D.cyan),B-1,I,2.6,D.length)}const b=u+380,R=this.bgParallaxX*.68;for(let x=0;x<this.cloudPatches.length;x++){const D=this.cloudPatches[x],I=c+(D.yOffset+t.stage.bgOffset*D.speedMult*t.stage.cloudSpeedMult)%b-180,B=this.glowCache.getCloud(D.tint);e.globalAlpha=D.alpha*.75,e.drawImage(B,D.x+R-D.width*.5,I-D.height*.5,D.width,D.height)}for(let x=0;x<this.frameLights.length;x++){const D=this.frameLights[x],I=this.glowCache.getDynamicLightByColor(D.color),B=D.radius;e.globalAlpha=Be(D.intensity*.34,0,.3),e.drawImage(I,D.x-B,D.y-B,B*2,B*2)}if(e.restore(),this.bossAtmosphere>.02){const x=.5+.5*Math.sin(t.time*4.2);e.save(),e.globalAlpha=(.35+x*.4)*this.bossAtmosphere,e.drawImage(this.glowCache.getBossEdgeGlow(),h,c,d,u),e.restore()}}renderForegroundWisps(e,t){const i=this.glowCache.getForegroundWisp(),n=this.viewport,a=-n.offsetY/Math.max(.001,n.scale),o=n.cssH/Math.max(.001,n.scale)+680,l=this.bgParallaxX*1.32;e.save(),e.globalCompositeOperation="source-over";for(let h=0;h<this.foregroundWisps.length;h++){const c=this.foregroundWisps[h],d=a+(c.yOffset+t.stage.bgOffset*c.speedMult*t.stage.cloudSpeedMult)%o-260,u=c.x+l+Math.sin(t.time*.4+h*2.1)*c.driftX;if(e.globalAlpha=c.alpha,e.drawImage(i,u-c.width*.5,d-c.height*.5,c.width,c.height),this.frameLights.length>0){let f=0;for(let p=0;p<this.frameLights.length;p++){const v=this.frameLights[p],m=Math.hypot(u-v.x,d-v.y),g=v.radius*1.25+c.width*.35;if(m<g){const M=1-m/g;f+=M*M*v.intensity}}f>.03&&(e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=Be(f*.22,0,.24),e.drawImage(i,u-c.width*.5,d-c.height*.5,c.width,c.height),e.restore())}}e.restore()}renderAllAircraftShadows(e,t,i,n){for(let a=0;a<t.enemies.length;a++){const r=t.enemies[a],o=pt(r.prevX,r.x,n),l=pt(r.prevY,r.y,n);let h=18,c=22,d=.86,u=.38;r.isBoss?(h=34,c=42,d=.92,u=.42):r.isMidBoss?(h=28,c=34,d=.9,u=.4):r.kind==="gunship"||r.kind==="shield_vanguard"?(h=22,c=26,d=.88,u=.38):u=.35,this.drawSpriteShadow(e,i,r.spriteKey,o,l,r.width*d,r.height*d,h,c,r.angle,u)}if(t.player.alive||t.phase==="title"){const a=t.player,r=pt(a.prevX,a.x,n),o=pt(a.prevY,a.y,n);for(let c=0;c<a.wingmanUnits.length;c++){const d=a.wingmanUnits[c],u=pt(d.prevX,d.x,n),f=pt(d.prevY,d.y,n);this.drawSpriteShadow(e,i,"wingman",u,f,34*.86,38*.86,15,19,d.angle*.25,.34)}const l=1-Math.min(.2,Math.abs(a.roll)*.16),h=a.roll*.15;this.drawSpriteShadow(e,i,"player_jet",r,o,a.width*l*.88,a.height*.88,18+a.roll*3.5,22,h,.4)}}drawSpriteShadow(e,t,i,n,a,r,o,l,h,c=0,d=.4){const u=t.getShadow?.(i)??this.glowCache.getAircraftShadow();e.save(),e.translate(n+l,a+h),c!==0&&e.rotate(c),e.globalAlpha=d,e.drawImage(u,-r*.5,-o*.5,r,o),e.restore()}renderDynamicAircraftLighting(e,t,i,n){const a=this.frameLights;if(a.length!==0){e.save(),e.globalCompositeOperation="lighter";for(let r=0;r<t.enemies.length;r++){const o=t.enemies[r],l=pt(o.prevX,o.x,n),h=pt(o.prevY,o.y,n);let c=0;for(let u=0;u<a.length;u++){const f=a[u],p=Math.hypot(f.x-l,f.y-h),v=f.radius*1.1+Math.max(o.width,o.height)*.4;if(p<v){const m=1-p/v;c+=m*m*f.intensity}}if(c<=.08)continue;const d=this.glowCache.getWhiteSilhouette(i.get(o.spriteKey));d&&(e.save(),e.translate(l,h),o.angle!==0&&e.rotate(o.angle),e.globalAlpha=Be(c*.24,0,.28),e.drawImage(d,-o.width*.5,-o.height*.5,o.width,o.height),e.restore())}if(t.player.alive){const r=t.player,o=pt(r.prevX,r.x,n),l=pt(r.prevY,r.y,n);let h=0;for(let c=0;c<a.length;c++){const d=a[c],u=Math.hypot(d.x-o,d.y-l),f=d.radius*1.1+r.width*.45;if(u<f){const p=1-u/f;h+=p*p*d.intensity}}if(h>.08){const c=this.glowCache.getWhiteSilhouette(i.get("player_jet"));if(c){const d=1-Math.min(.2,Math.abs(r.roll)*.16),u=r.roll*.15;e.save(),e.translate(o,l),e.rotate(u),e.scale(d,1),e.globalAlpha=Be(h*.24,0,.26),e.drawImage(c,-r.width*.5,-r.height*.5,r.width,r.height),e.restore()}}}e.restore()}}renderCinematicGrade(e){const t=this.viewport,i=-t.offsetX/Math.max(.001,t.scale),n=-t.offsetY/Math.max(.001,t.scale),a=t.cssW/Math.max(.001,t.scale),r=t.cssH/Math.max(.001,t.scale);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.72,e.drawImage(this.glowCache.getWarmSunGrade(),i,n,260,260),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.drawImage(this.glowCache.getCinematicVignette(),i,n,a,r),e.restore()}renderTelegraphs(e,t){e.save();for(let i=0;i<t.telegraphs.length;i++){const n=t.telegraphs[i];if(!n.active||n.timer<=0)continue;const a=1-Be(n.timer/Math.max(.01,n.duration),0,1),r=.65+.35*Math.sin(t.time*(14+a*24)),o=n.color||"#ff3b6b";if(n.kind==="target_ring"){const m=Math.max(12,n.width*.5),g=m*(1.5-a*.5);e.save(),e.translate(n.x1,n.y1),e.globalCompositeOperation="lighter",e.strokeStyle=o,e.globalAlpha=(.35+a*.55)*r,e.lineWidth=2,e.setLineDash([8,6]),e.beginPath(),e.arc(0,0,m,t.time*2,t.time*2+Math.PI*2),e.stroke(),e.setLineDash([]),e.strokeStyle="#ffd0e0",e.globalAlpha=.45+a*.45,e.lineWidth=1.6,e.beginPath(),e.arc(0,0,g,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(-m-8,0),e.lineTo(-m*.45,0),e.moveTo(m*.45,0),e.lineTo(m+8,0),e.moveTo(0,-m-8),e.lineTo(0,-m*.45),e.moveTo(0,m*.45),e.lineTo(0,m+8),e.stroke(),e.restore();continue}const l=n.x2-n.x1,h=n.y2-n.y1,c=Math.hypot(l,h);if(c<2)continue;const d=Math.atan2(h,l),u=Math.max(6,n.width*.5);if(e.save(),e.translate(n.x1,n.y1),e.rotate(d),n.kind==="laser_line"||n.kind==="sweep_laser"){e.globalCompositeOperation="lighter";const m=u*(1.2-a*.22);e.fillStyle=o,e.globalAlpha=(.09+a*.16)*r,e.fillRect(0,-m,c,m*2),e.globalAlpha=(.14+a*.24)*r,e.fillRect(0,-m*.45,c,m*.9);const g=u*(1-a*.72);if(e.strokeStyle=o,e.globalAlpha=(.3+a*.42)*r,e.lineWidth=1.2,e.beginPath(),e.moveTo(0,-g),e.lineTo(c,-g),e.moveTo(0,g),e.lineTo(c,g),e.stroke(),a>.45){const M=Be((a-.45)/.55,0,1)*r,_=2+Math.sin(t.time*48+n.id)*.6;e.lineWidth=1.6,e.strokeStyle="rgba(255, 58, 92, 0.72)",e.globalAlpha=M*.52,e.beginPath(),e.moveTo(0,-_),e.lineTo(c,-_),e.stroke(),e.strokeStyle="rgba(56, 240, 255, 0.72)",e.globalAlpha=M*.44,e.beginPath(),e.moveTo(0,_),e.lineTo(c,_),e.stroke()}if(e.strokeStyle=o,e.globalAlpha=(.5+a*.45)*r,e.lineWidth=2.2+a*2.8,e.beginPath(),e.moveTo(0,0),e.lineTo(c,0),e.stroke(),e.strokeStyle="#fff4f8",e.globalAlpha=(.45+a*.52)*r,e.lineWidth=1+a*1.4,e.beginPath(),e.moveTo(0,0),e.lineTo(c,0),e.stroke(),a>.52){const M=Be((a-.52)/.48,0,1),_=Math.floor(t.time*42);this.drawOrganicElectricArc(e,0,0,c,0,Be(Math.floor(c/52),6,16),3.5+M*6.5,n.id*31+_*7,"#ff9ad8",1.15,M*.72,M>.45)}}else{e.fillStyle=o,e.globalAlpha=(.08+a*.14)*r,e.fillRect(0,-u,c,u*2);const m=u*(1-a*.65);if(e.globalCompositeOperation="lighter",e.strokeStyle=o,e.globalAlpha=(.35+a*.45)*r,e.lineWidth=1.4,e.beginPath(),e.moveTo(0,-m),e.lineTo(c,-m),e.moveTo(0,m),e.lineTo(c,m),e.stroke(),e.strokeStyle=a>.78?"#fff0f6":o,e.globalAlpha=(.55+a*.45)*r,e.lineWidth=a>.78?2.6:1.8,e.setLineDash([12,10]),e.lineDashOffset=-t.time*140,e.beginPath(),e.moveTo(0,0),e.lineTo(c,0),e.stroke(),e.setLineDash([]),n.kind==="dive_lane"){e.strokeStyle="#ff8aa8",e.globalAlpha=.55*r,e.lineWidth=1.8;const g=56,M=t.time*180%g;for(let _=M;_<c-14;_+=g)e.beginPath(),e.moveTo(_-8,-7),e.lineTo(_,0),e.lineTo(_-8,7),e.stroke()}}const p=this.glowCache.getGlowOrbByColor(o),v=18+a*20;e.globalAlpha=.48+a*.42,e.drawImage(p,-v*.5,-v*.5,v,v),e.restore()}e.restore()}renderPickups(e,t,i){for(let n=0;n<t.pickups.length;n++){const a=t.pickups[n];this.drawSinglePickup(e,a,t.time,i)}}drawSinglePickup(e,t,i,n){const a=pt(t.prevX,t.x,n),r=pt(t.prevY,t.y,n),o=1+.08*Math.sin(i*7+t.id);if(t.kind==="score_gem"){e.save(),e.globalCompositeOperation="source-over",e.translate(a,r),e.rotate(i*1.9+t.id);const f=this.glowCache.getScoreStarEmblem(),p=Be(t.radius*2.55,22,34)*o;e.drawImage(f,-p*.5,-p*.5,p,p),e.restore();return}if(t.kind==="energy"){e.save(),e.globalCompositeOperation="source-over",e.translate(a,r),e.rotate(-i*2+t.id);const f=this.glowCache.getEnergyGem("cyan"),p=Be(t.radius*2.4,22,32)*o;e.drawImage(f,-p*.5,-p*.5,p,p),e.restore();return}let l="#38e8ff",h="P";switch(t.kind){case"weapon_plasma":l="#38e8ff",h="P";break;case"weapon_laser":l="#c070ff",h="L";break;case"weapon_missile":l="#ff9244",h="M";break;case"power_up":l="#ffd65c",h="UP";break;case"wingman":l="#62f2ff",h="W";break;case"shield":l="#44d8ff",h="S";break;case"heal":l="#34f59a",h="+";break}e.save(),e.translate(a,r),e.globalCompositeOperation="lighter";const c=this.glowCache.getGlowOrbByColor(l),d=t.radius*3*o;e.globalAlpha=.52,e.drawImage(c,-d*.5,-d*.5,d,d),e.globalCompositeOperation="source-over",e.globalAlpha=1;const u=Math.max(12,t.radius*.92)*o;e.fillStyle="rgba(8, 16, 38, 0.92)",e.strokeStyle=l,e.lineWidth=2.2,e.beginPath(),e.arc(0,0,u,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(255, 255, 255, 0.65)",e.lineWidth=1,e.beginPath(),e.arc(0,0,u-3,0,Math.PI*2),e.stroke(),e.fillStyle="#ffffff",e.font=`800 ${h.length>1?10:13}px "Orbitron", "Rajdhani", sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText(h,0,.5),e.restore()}renderEnemies(e,t,i,n,a){for(let r=0;r<t.enemies.length;r++){const o=t.enemies[r];this.drawSingleEnemy(e,o,t,i,n,a)}}drawSingleEnemy(e,t,i,n,a,r){const o=n.get(t.spriteKey),l=t.width,h=t.height,c=t.isBoss?16+h*.074:t.isMidBoss?-8+h*.13:0,d=pt(t.prevX,t.x,r),u=pt(t.prevY,t.y,r);if(e.save(),e.translate(d,u),t.isBoss||t.isMidBoss){const p=t.isBoss?"magenta":"cyan",v=this.glowCache.getGlowOrb(p),m=t.width*1.02,g=t.height*.84;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.18+.05*Math.sin(i.time*3.5),e.drawImage(v,-m*.5,-g*.5,m,g),e.restore()}else if(t.kind==="transport"){e.save(),e.globalCompositeOperation="lighter";const p=this.glowCache.getGlowOrb("gold"),v=Math.max(t.width,t.height)*1.38;e.globalAlpha=.34+.08*Math.sin(i.time*6.5+t.id),e.drawImage(p,-v*.5,-v*.5,v,v),e.restore()}if(e.save(),t.angle!==0&&e.rotate(t.angle),e.translate(0,c),this.drawEnemyThrusters(e,t,i.time),e.drawImage(o,-l*.5,-h*.5,l,h),t.hitFlash>0){const p=this.glowCache.getWhiteSilhouette(o);p&&(e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=Be(t.hitFlash*5,.2,.78),e.drawImage(p,-l*.5,-h*.5,l,h),e.restore())}if(t.isBoss)this.drawBossReactor(e,t,i);else if(t.isMidBoss){const p=.55+.45*Math.sin(i.time*5.5),v=this.glowCache.getGlowOrb("cyan"),m=42+p*14;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.58+p*.22,e.drawImage(v,-m*.5,-t.height*.13-m*.5,m,m),e.restore()}if(e.restore(),t.kind==="shield_vanguard"&&(t.aiData.frontShield??0)>0){const p=.5+.5*Math.sin(i.time*8.5+t.id),v=t.radius+13,m=4;e.save(),e.globalCompositeOperation="lighter",e.strokeStyle="rgba(56, 232, 255, 0.34)",e.lineWidth=9,e.lineCap="round",e.globalAlpha=.72+p*.22,e.beginPath(),e.arc(0,m,v,Math.PI*.12,Math.PI*.88),e.stroke(),e.strokeStyle="#56f0ff",e.lineWidth=3.6,e.globalAlpha=.88+p*.12,e.beginPath(),e.arc(0,m,v,Math.PI*.13,Math.PI*.87),e.stroke(),e.strokeStyle="rgba(210, 252, 255, 0.75)",e.lineWidth=1.6,e.setLineDash([8,6]),e.lineDashOffset=-i.time*26,e.beginPath(),e.arc(0,m,v-3.5,Math.PI*.18,Math.PI*.82),e.stroke(),e.setLineDash([]),e.strokeStyle="#ffffff",e.lineWidth=1.4,e.globalAlpha=.82+p*.16,e.beginPath(),e.arc(0,m,v,Math.PI*.2,Math.PI*.8),e.stroke();const g=this.glowCache.getGlowOrb("cyan"),M=18+p*5,_=t.width*.32,S=t.height*.27;e.globalAlpha=.68+p*.22,e.drawImage(g,-_-M*.5,S-M*.5,M,M),e.drawImage(g,_-M*.5,S-M*.5,M,M),e.restore()}else if(t.kind==="splitter"){const p=(t.aiData.isChild??0)>0,v=.5+.5*Math.sin(i.time*(p?12:8.5)+t.id),m=this.glowCache.getGlowOrb("magenta"),g=p?20+v*7:34+v*10;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=(p?.55:.62)+v*.28,e.drawImage(m,-g*.5,-g*.5,g,g),p||(e.strokeStyle="#ff9ef6",e.lineWidth=1.5,e.globalAlpha=.5+v*.42,e.beginPath(),e.moveTo(-7,-11),e.lineTo(7,-11),e.moveTo(-7,11),e.lineTo(7,11),e.stroke()),e.restore()}else if(t.kind==="seeker_mine"){const p=t.aiData.step??0,v=p>=2?28:p===1?18:11,m=.5+.5*Math.sin(i.time*v+t.id),g=this.glowCache.getGlowOrb("red"),M=this.glowCache.getGlowOrb("white"),_=(p>=2?32:24)+m*12,S=10+m*6;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.52+m*.44,e.drawImage(g,-_*.5,-_*.5,_,_),e.globalAlpha=.45+m*.5,e.drawImage(M,-S*.5,-S*.5,S,S),e.restore()}const f=t.aiData.invuln!==void 0&&t.aiData.invuln>0;if(t.shielded&&t.kind!=="shield_vanguard"||f){e.save(),e.globalCompositeOperation="lighter";const p=Math.max(t.width,t.height)*.54,v=this.glowCache.getWarningRing(f?"magenta":"cyan");e.globalAlpha=.48+.16*Math.sin(i.time*8),e.drawImage(v,-p,-p,p*2,p*2),e.restore()}if(t.turrets.length>0)for(let p=0;p<t.turrets.length;p++)this.drawEnemyTurret(e,t.turrets[p],t,i,a);if(!t.isBoss&&!t.isMidBoss&&t.hp>0&&t.hp<t.maxHp&&t.maxHp>25){const p=Be(t.width*.72,32,68),v=4,m=-t.height*.5-12,g=Be(t.hp/t.maxHp,0,1);e.fillStyle="rgba(8, 14, 32, 0.82)",e.fillRect(-p*.5,m,p,v),e.fillStyle=t.kind==="transport"?"#ffd65c":"#ff3d74",e.fillRect(-p*.5,m,p*g,v)}e.restore()}drawEnemyThrusters(e,t,i){const n=this.glowCache.getEnemyEngineFlame(),a=Math.sin(i*38+t.id*1.9),r=Be(Math.hypot(t.vx,t.vy)/260,0,.6);if(e.save(),e.globalCompositeOperation="lighter",t.kind==="scout"||t.kind==="interceptor"){const o=Math.max(10,t.width*.22),l=22+r*16+a*4,h=-t.height*.42;e.globalAlpha=.88,e.drawImage(n,-o*.5,h-l+4,o,l)}else if(t.kind==="gunship"||t.kind==="shield_vanguard"){const o=Math.max(11,t.width*.17),l=24+r*12+a*4,h=-t.height*.42,c=t.kind==="shield_vanguard"?t.width*.22:t.width*.177;e.globalAlpha=.85,e.drawImage(n,-c-o*.5,h-l+5,o,l),e.drawImage(n,c-o*.5,h-l+5,o,l)}else if(t.kind==="splitter"){const o=(t.aiData.isChild??0)>0,l=-t.height*.42;if(e.globalAlpha=.84,o){const h=Math.max(8,t.width*.22),c=16+a*3;e.drawImage(n,-h*.5,l-c+4,h,c)}else{const h=Math.max(9,t.width*.16),c=20+a*3.5,d=t.width*.16;e.drawImage(n,-d-h*.5,l-c+4,h,c),e.drawImage(n,d-h*.5,l-c+4,h,c)}}else if(t.kind==="laser_drone"){const o=Math.max(10,t.width*.2),l=20+a*3.5,h=-t.height*.43;e.globalAlpha=.86,e.drawImage(n,-o*.5,h-l+4,o,l)}else if(t.kind==="transport"){const o=Math.max(11,t.width*.18),l=20+a*3,h=-t.height*.42,c=t.width*.19;e.globalAlpha=.72,e.drawImage(n,-c-o*.5,h-l+5,o,l),e.drawImage(n,c-o*.5,h-l+5,o,l)}else if(t.isMidBoss||t.isBoss){const o=t.isBoss?26:18,l=(t.isBoss?40:30)+a*5,h=-t.height*.47;e.globalAlpha=.72;for(const c of t.isBoss?[-.21,-.07,.07,.21]:[-.125,.125])e.drawImage(n,c*t.width-o*.5,h-l+8,o,l)}e.restore()}drawBossReactor(e,t,i){const n=i.boss.phase,a=n===3?11:n===2?7.5:4.6,r=.5+.5*Math.sin(i.time*a),o=-t.height*.088;e.save(),e.globalCompositeOperation="lighter";const l=this.glowCache.getGlowOrb("magenta"),h=72+n*12+r*26;e.globalAlpha=.5+r*.3,e.drawImage(l,-h*.5,o-h*.5,h,h);const c=this.glowCache.getGlowOrb("white"),d=24+r*12;if(e.globalAlpha=.72+r*.22,e.drawImage(c,-d*.5,o-d*.5,d,d),n>=2){const u=26+n*5+r*4;e.strokeStyle=n===3?"#ff84e0":"#ff44cc",e.globalAlpha=.62+r*.28,e.lineWidth=2.2,e.setLineDash([10,8]),e.beginPath(),e.arc(0,o,u,i.time*2.4,i.time*2.4+Math.PI*2),e.stroke(),e.setLineDash([])}e.restore()}drawEnemyTurret(e,t,i,n,a){const r=n.time;if(e.save(),e.translate(t.offsetX,t.offsetY),t.destroyed){const u=this.glowCache.getScorchCrater(),f=t.radius*2.3;e.save(),e.rotate(t.offsetX*.09),e.drawImage(u,-f*.5,-f*.5,f,f),e.restore();const p=i.x+t.offsetX,v=i.y+t.offsetY;n.phase==="playing"&&n.dt>0&&Math.random()<n.dt*9.5&&a.spawn(n,{kind:"smoke",x:p+(Math.random()-.5)*t.radius*.6,y:v+(Math.random()-.5)*t.radius*.5,vx:(Math.random()-.5)*20,vy:-38-Math.random()*28,size:7+Math.random()*5,endSize:22+Math.random()*12,color:Math.random()<.6?"#141720":"#202430",alpha:.56,life:.52+Math.random()*.36,rotation:Math.random()*Math.PI*2,vr:(Math.random()-.5)*2.6,additive:!1});const m=Math.sin(r*5.8+t.offsetX*.73);if(m>.52){const M=Math.floor(r*36),_=t.radius*.62,S=(M*1.9+t.offsetX)%(Math.PI*2),w=S+2.1+Math.sin(M*3.1)*.9,A=Math.cos(S)*_,y=Math.sin(S)*_,b=Math.cos(w)*_,R=Math.sin(w)*_,x=Be((m-.52)/.48,.25,1);e.save(),e.globalCompositeOperation="lighter",this.drawOrganicElectricArc(e,A,y,b,R,5,4.2,M*17+Math.round(t.offsetX),"#78f0ff",1.3,.9*x,!1);const D=this.glowCache.getGlowOrb("cyan"),I=9+x*7;if(e.globalAlpha=.72*x,e.drawImage(D,b-I*.5,R-I*.5,I,I),e.restore(),n.phase==="playing"&&n.dt>0&&Math.random()<n.dt*12){const B=Math.random()*Math.PI*2,L=48+Math.random()*88;a.spawn(n,{kind:"spark",x:p+b,y:v+R,vx:Math.cos(B)*L,vy:Math.sin(B)*L,size:2+Math.random()*1.4,endSize:.4,color:Math.random()<.5?"#ffffff":"#7cf4ff",alpha:.92,life:.11+Math.random()*.09,rotation:B,additive:!0})}}e.restore();return}const o=Be(t.hp/Math.max(1,t.maxHp),0,1);e.save(),e.rotate(t.angle),e.fillStyle="#18223d",e.strokeStyle=t.hitFlash>0?"#ffffff":"#58dcff",e.lineWidth=2,e.beginPath(),e.arc(0,0,t.radius*.72,0,Math.PI*2),e.fill(),e.stroke(),e.globalCompositeOperation="lighter";const l=this.glowCache.getGlowOrb(t.hitFlash>0?"white":"magenta"),h=t.radius*1.35;e.globalAlpha=.74,e.drawImage(l,-h*.5,-h*.5,h,h),e.restore();const c=t.radius+4;e.lineWidth=3,e.strokeStyle="rgba(8, 14, 30, 0.78)",e.beginPath(),e.arc(0,0,c,0,Math.PI*2),e.stroke();const d=o>.5?"#38e8ff":o>.25?"#ffd65c":"#ff3d74";e.strokeStyle=t.hitFlash>0?"#ffffff":d,e.beginPath(),e.arc(0,0,c,-Math.PI*.5,-Math.PI*.5+Math.PI*2*o),e.stroke(),e.restore()}updateWingtipContrails(e,t){const i=e.player,n=(e.stage.scrollSpeed*1.45+95)*t,a=p=>{let v=0;for(let m=0;m<p.length;m++){const g=p[m];g.y+=n,g.alpha-=t*3.4,g.alpha>.015&&(p[v++]=g)}p.length=v};if(a(this.leftContrail),a(this.rightContrail),!i.alive&&e.phase!=="title")return;const r=Be(Math.max(Math.abs(i.vx)/260,Math.abs(i.roll)/.65)-.22,0,1);if(r<=.04)return;const o=1-Math.min(.2,Math.abs(i.roll)*.16),l=i.roll*.15,h=Math.cos(l),c=Math.sin(l),d=i.width*.44*o,u=i.height*.22,f=(p,v,m)=>{const g=i.x+v*h-m*c,M=i.y+v*c+m*h;p.push({x:g,y:M,alpha:.42*r}),p.length>Bp&&p.shift()};f(this.leftContrail,-d,u),f(this.rightContrail,d,u)}renderWingtipContrails(e){const t=i=>{if(!(i.length<2)){e.save(),e.lineCap="round";for(let n=1;n<i.length;n++){const a=i[n-1],r=i[n],o=n/i.length;e.strokeStyle="rgba(218, 244, 255, 1)",e.globalAlpha=r.alpha*o,e.lineWidth=.8+(1-o)*1.4,e.beginPath(),e.moveTo(a.x,a.y),e.lineTo(r.x,r.y),e.stroke()}e.restore()}};t(this.leftContrail),t(this.rightContrail)}renderPlayer(e,t,i,n){const a=t.player,r=pt(a.prevX,a.x,n),o=pt(a.prevY,a.y,n),l=i.get("wingman"),h=i.get("player_jet"),c=1-Math.min(.2,Math.abs(a.roll)*.16),d=a.roll*.15;this.renderWingtipContrails(e);for(let M=0;M<a.wingmanUnits.length;M++){const _=a.wingmanUnits[M],S=pt(_.prevX,_.x,n),w=pt(_.prevY,_.y,n);e.save(),e.globalCompositeOperation="lighter",e.strokeStyle="rgba(56, 232, 255, 0.14)",e.lineWidth=1,e.beginPath(),e.moveTo(r,o+6),e.lineTo(S,w),e.stroke();const A=this.glowCache.getEngineFlame(),y=16+Math.sin(t.time*28+M)*3.5;e.globalAlpha=.72,e.drawImage(A,S-4.5,w+12,9,y),e.restore(),e.save(),e.translate(S,w),e.rotate(_.angle*.25),e.drawImage(l,-17,-19,34,38),e.restore()}if(t.phase==="playing"){e.save(),e.globalCompositeOperation="lighter",e.translate(r,o);const M=.07+this.grazePulse*.38;e.strokeStyle=this.grazePulse>.1?"#ffe47a":"#38e8ff",e.globalAlpha=M,e.lineWidth=1.1+this.grazePulse*1.3,e.setLineDash([5,7]),e.beginPath(),e.arc(0,0,a.grazeRadius,t.time*1.2,t.time*1.2+Math.PI*2),e.stroke(),e.setLineDash([]),e.restore()}const u=a.invulnTimer>0?.45+.55*Math.abs(Math.sin(t.time*26)):1;e.save(),e.translate(r,o),e.rotate(d),e.scale(c,1),e.globalAlpha=u,e.save(),e.globalCompositeOperation="lighter";const f=this.glowCache.getEngineFlame(),v=32+Be(-a.vy/420,-.15,.35)*22+Math.sin(t.time*42)*4.5,m=13+Math.cos(t.time*36)*1.4,g=a.width*.086;if(e.drawImage(f,-g-m*.5,a.height*.42,m,v),e.drawImage(f,g-m*.5,a.height*.42,m,v),e.restore(),e.drawImage(h,-a.width*.5,-a.height*.5,a.width,a.height),this.drawPlayerWingBankingGlint(e,h,a.width,a.height,a.roll,a.vx),this.muzzleFlashTimer>0){const M=Be(this.muzzleFlashTimer/.055,0,1),_=a.weaponType==="laser"?"purple":a.weaponType==="missile"?"orange":"cyan",S=this.glowCache.getGlowOrb(_),w=18+M*12;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.65*M,e.drawImage(S,-w*.5,-a.height*.48-w*.5,w,w),e.restore()}if(a.hitFlashTimer>0){const M=this.glowCache.getWhiteSilhouette(h);M&&(e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=Be(a.hitFlashTimer*5,.25,.82),e.drawImage(M,-a.width*.5,-a.height*.5,a.width,a.height),e.restore())}if(e.restore(),e.save(),e.translate(r,o),e.globalCompositeOperation="lighter",a.shield>0){const M=this.glowCache.getHexShield(),_=90+Math.sin(t.time*4.5)*2.5;e.save(),e.rotate(t.time*.55),e.globalAlpha=.54+.12*Math.sin(t.time*5.2),e.drawImage(M,-_*.5,-_*.5,_,_),e.restore()}else if(a.shieldRechargeTimer>0&&a.shieldRechargeDelay>0){const M=Be(1-a.shieldRechargeTimer/a.shieldRechargeDelay,0,1);e.strokeStyle="rgba(72, 232, 255, 0.48)",e.lineWidth=2,e.beginPath(),e.arc(0,0,40,-Math.PI*.5,-Math.PI*.5+Math.PI*2*M),e.stroke()}if(a.shieldBreakFlash>0){const M=Be(a.shieldBreakFlash/.45,0,1),_=44+(1-M)*52,S=this.glowCache.getWarningRing("cyan");e.globalAlpha=M*.85,e.drawImage(S,-_,-_,_*2,_*2)}if(t.phase!=="title"){const M=this.glowCache.getHitboxCore(),S=34*(1+.08*Math.sin(t.time*12));e.globalAlpha=.94,e.drawImage(M,-S*.5,-S*.5,S,S)}e.restore()}drawPlayerWingBankingGlint(e,t,i,n,a,r){const o=Be(a*.78+r/400*.44,-1,1),l=Math.abs(o);if(l<.06)return;const h=this.glowCache.getWingGlintFrames(t);if(!h||h.length===0)return;const c=h.length-1,d=Be((o+1)*.5*c,0,c),u=Math.round(d);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha*=Be(.14+l*.42,0,.52),e.drawImage(h[u],-i*.5,-n*.5,i,n),e.restore()}renderPlayerBullets(e,t,i){e.save(),e.globalCompositeOperation="lighter";for(let n=0;n<t.playerBullets.length;n++){const a=t.playerBullets[n];this.drawSinglePlayerBullet(e,a,i)}e.restore()}drawSinglePlayerBullet(e,t,i){const n=pt(t.prevX,t.x,i),a=pt(t.prevY,t.y,i);switch(t.kind){case"plasma":{const r=t.pierce>0||t.width>=16,o=this.glowCache.getPlasmaBolt(r),l=Be(t.width*1.55,13,28),h=Be(t.height*1.68,28,56),c=Math.atan2(t.vy,t.vx)+Math.PI*.5;e.save(),e.translate(n,a),e.rotate(c),e.globalAlpha=.66,e.drawImage(o,-l*.5,-h*.5,l,h),e.restore();break}case"laser_bolt":case"storm_laser":{const r=Math.atan2(t.vy,t.vx)+Math.PI*.5,o=Math.max(13,t.height*.62),l=Be(t.width*.36,2.2,5.5),h=t.color||(t.kind==="storm_laser"?"#62f2ff":"#c070ff");e.save(),e.translate(n,a),e.rotate(r);const c=this.glowCache.getGlowOrbByColor(h);e.globalAlpha=.44,e.drawImage(c,-l*2.5,-o*1.25,l*5,o*2.5),e.globalAlpha=.68,e.fillStyle=h,e.beginPath(),e.ellipse(0,0,l,o,0,0,Math.PI*2),e.fill(),e.globalAlpha=.88,e.fillStyle="#ffffff",e.beginPath(),e.ellipse(0,0,l*.44,o*.76,0,0,Math.PI*2),e.fill(),e.restore();break}case"missile":{if(t.trail.length>=2){e.save(),e.lineCap="round";for(let l=1;l<t.trail.length;l++){const h=l/t.trail.length;e.strokeStyle=l>t.trail.length*.5?"#ffbe55":"#ff6b35",e.globalAlpha=h*.38,e.lineWidth=1.2+h*3.2,e.beginPath(),e.moveTo(t.trail[l-1].x,t.trail[l-1].y),e.lineTo(t.trail[l].x,t.trail[l].y),e.stroke()}e.restore()}const r=Math.atan2(t.vy,t.vx)+Math.PI*.5;e.save(),e.translate(n,a),e.rotate(r);const o=this.glowCache.getMissileFlare();e.globalAlpha=.62,e.drawImage(o,-11,-1,22,22),e.globalAlpha=.92,e.fillStyle="#ff9244",e.beginPath(),e.moveTo(0,-10.5),e.lineTo(3.8,3.8),e.lineTo(0,8.2),e.lineTo(-3.8,3.8),e.closePath(),e.fill(),e.fillStyle="#fff5d6",e.beginPath(),e.ellipse(0,-3,1.6,4.8,0,0,Math.PI*2),e.fill(),e.restore();break}case"wingman":{const r=Math.atan2(t.vy,t.vx)+Math.PI*.5,o=this.glowCache.getGlowOrb("cyan");e.save(),e.translate(n,a),e.rotate(r),e.globalAlpha=.44,e.drawImage(o,-8,-14,16,28),e.globalAlpha=.72,e.fillStyle="#d8fcff",e.beginPath(),e.ellipse(0,0,2.1,8.5,0,0,Math.PI*2),e.fill(),e.restore();break}}}renderPlayerLaser(e,t){const i=t.playerLaser,n=i.x,a=i.y,r=i.endY,o=a-r;if(o<=4)return;const l=.9+.12*Math.sin(t.time*48),h=i.width*l*(i.overloaded?1.15:.92),c=i.color||"#b46cff",d=Be(i.intensity,0,1);e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=d*.68,e.drawImage(this.glowCache.getPlayerLaserStrip(),n-h*1.25,r,h*2.5,o);const u=2+Math.sin(t.time*52)*.5;e.globalAlpha=d*.42,e.fillStyle="#ff4478",e.fillRect(n-h*.44-u,r,Math.max(1.5,h*.18),o),e.fillStyle="#42f2ff",e.fillRect(n+h*.26+u,r,Math.max(1.5,h*.18),o);const f=Math.max(2.4,h*.32);e.globalAlpha=d*.88,e.fillStyle="#ffffff",e.fillRect(n-f*.5,r,f,o);const p=Math.floor(t.time*40),v=i.overloaded?2:1;for(let M=0;M<v;M++)this.drawOrganicElectricArc(e,n,a,n,r,Be(Math.floor(o/34),6,18),h*(M===0?.62:.85),p*13+M*97,M===0?"#78f5ff":"#ff98f0",i.overloaded?1.45:1.15,d*.72,i.overloaded&&M===0);const m=this.glowCache.getGlowOrbByColor(c),g=h*1.9;if(e.globalAlpha=d*.65,e.drawImage(m,n-g*.5,a-g*.5,g,g),r>4){const M=h*(i.overloaded?2.6:2),_=this.glowCache.getGlowOrb("white");e.drawImage(m,n-M*.5,r-M*.5,M,M),e.drawImage(_,n-M*.25,r-M*.25,M*.5,M*.5)}e.restore()}renderActiveSkills(e,t){const i=t.skills.empWaves;if(i.length>0){e.save(),e.globalCompositeOperation="lighter";const a=this.glowCache.getEmpWaveRing();for(let r=0;r<i.length;r++){const o=i[r];if(!o.active||o.alpha<=.01)continue;const l=Math.max(4,o.radius);e.globalAlpha=Be(o.alpha*.96,0,1),e.drawImage(a,o.x-l,o.y-l,l*2,l*2);const h=8,c=Math.floor(t.time*36);e.strokeStyle="#a8f8ff",e.globalAlpha=o.alpha*.72,e.lineWidth=1.5,e.beginPath();for(let d=0;d<h;d++){const u=Math.PI*2*d/h+t.time*2.4,f=.24;for(let p=0;p<=3;p++){const v=u+f*p/3,m=Math.sin(d*37.2+p*91.7+c*13.1)*8,g=o.x+Math.cos(v)*(l+m),M=o.y+Math.sin(v)*(l+m);p===0?e.moveTo(g,M):e.lineTo(g,M)}}e.stroke()}e.restore()}const n=t.skills.storm;if(n.active&&n.drones.length>0){e.save(),e.globalCompositeOperation="lighter";const a=new Map;for(let o=0;o<t.enemies.length;o++)a.set(t.enemies[o].id,t.enemies[o]);const r=Be(n.timer/.35,0,1);for(let o=0;o<n.drones.length;o++){const l=n.drones[o];if(l.targetId!==null){const c=a.get(l.targetId);c&&(e.strokeStyle=o%2===0?"rgba(56, 232, 255, 0.28)":"rgba(192, 112, 255, 0.28)",e.globalAlpha=r,e.lineWidth=1.3,e.beginPath(),e.moveTo(l.x,l.y),e.lineTo(c.x,c.y),e.stroke())}const h=this.glowCache.getGlowOrb(o%2===0?"cyan":"purple");e.globalAlpha=.58*r,e.drawImage(h,l.x-16,l.y-16,32,32),e.save(),e.translate(l.x,l.y),e.rotate(l.angle+Math.PI*.5),e.globalAlpha=.92*r,e.fillStyle=o%2===0?"#74f5ff":"#d294ff",e.beginPath(),e.moveTo(0,-12),e.lineTo(8,2),e.lineTo(0,9),e.lineTo(-8,2),e.closePath(),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.moveTo(0,-7),e.lineTo(3,1),e.lineTo(0,4.5),e.lineTo(-3,1),e.closePath(),e.fill(),e.restore()}e.restore()}t.skills.beam.active&&this.renderOrbitalBeam(e,t)}renderOrbitalBeam(e,t){const i=t.skills.beam,n=i.x,a=i.y-28;if(e.save(),e.globalCompositeOperation="lighter",i.phase==="charge"){const A=Be(1-i.timer/.35,0,1),y=115*(1-A*.78);e.strokeStyle="#aef8ff",e.globalAlpha=.4+A*.55,e.lineWidth=2+A*6,e.beginPath(),e.moveTo(n,a),e.lineTo(n,t.visibleTop-20),e.stroke();const b=this.glowCache.getWarningRing("cyan");e.globalAlpha=.85,e.drawImage(b,n-y,a-y,y*2,y*2);const R=this.glowCache.getGlowOrb("white"),x=26+A*74;e.globalAlpha=.95,e.drawImage(R,n-x*.5,a-x*.5,x,x),e.restore();return}const r=1+.06*Math.sin(t.time*54),o=i.phase==="fade"?Be(i.timer/.35,0,1):1,l=Math.max(8,i.width*r),h=l*.5,c=t.visibleTop-40,d=a-c+20,u=h*1.72;e.globalAlpha=o,e.drawImage(this.glowCache.getOrbitalBeamStrip(),n-u,c,u*2,d);const f=3.6+Math.sin(t.time*68)*1.1,p=Math.max(3,h*.22);e.globalAlpha=.46*o,e.fillStyle="#ff3868",e.fillRect(n-h*.88-f,c,p,d),e.fillStyle="#38f6ff",e.fillRect(n+h*.88-p+f,c,p,d);const v=t.time*18;for(let A=-2;A<=2;A++){if(A===0)continue;const y=n+A*h*.26+Math.sin(v+A*2.1)*3.5;e.globalAlpha=.24*o,e.fillStyle=A%2===0?"#9ef8ff":"#d6b0ff",e.fillRect(y-1.1,c,2.2,d)}const m=Math.floor(t.time*44),g=Be(Math.floor(d/42),10,22);this.drawOrganicElectricArc(e,n-h*.62,a,n-h*.56,c,g,h*.34,m*17+11,"#68f4ff",2,.86*o,!0),this.drawOrganicElectricArc(e,n+h*.62,a,n+h*.56,c,g,h*.34,m*19+47,"#c88aff",2,.84*o,!0),this.drawOrganicElectricArc(e,n,a,n,c,g,h*.44,m*23+83,"#ffffff",1.35,.72*o,!1);const M=this.glowCache.getGlowOrb("cyan"),_=this.glowCache.getGlowOrb("gold"),S=this.glowCache.getGlowOrb("white"),w=l*1.75;e.globalAlpha=.8*o,e.drawImage(M,n-w*.5,a-w*.45,w,w*.9),e.drawImage(_,n-w*.32,a-w*.28,w*.64,w*.56),e.drawImage(S,n-w*.22,a-w*.2,w*.44,w*.4);for(let A=0;A<3;A++){const y=-Math.PI*.5+(A-1)*.95+Math.sin(m*1.7+A*4.3)*.35,b=h*(.9+(m+A*7)%5*.14);this.drawOrganicElectricArc(e,n,a,n+Math.cos(y)*b,a+Math.sin(y)*b,4,8,m*29+A*13,"#8cf8ff",1.2,.74*o,!1)}e.restore()}drawOrganicElectricArc(e,t,i,n,a,r,o,l,h,c,d,u){const f=n-t,p=a-i,v=Math.hypot(f,p);if(v<2||r<2||d<=.01)return;const m=Math.min(r,Un.length-1),g=-p/v,M=f/v,_=S=>{const w=Math.sin(S*127.1+l*311.7)*43758.5453;return(w-Math.floor(w))*2-1};Un[0]=t,ts[0]=i;for(let S=1;S<m;S++){const w=S/m,A=Math.sin(w*Math.PI),y=_(S*19.3)*o*(.35+.65*A);Un[S]=t+f*w+g*y,ts[S]=i+p*w+M*y}Un[m]=n,ts[m]=a,e.save(),e.lineCap="round",e.lineJoin="round",e.strokeStyle=h,e.globalAlpha=d*.62,e.lineWidth=c*2.1,e.beginPath(),e.moveTo(Un[0],ts[0]);for(let S=1;S<=m;S++)e.lineTo(Un[S],ts[S]);if(e.stroke(),e.strokeStyle="#ffffff",e.globalAlpha=d*.96,e.lineWidth=Math.max(.85,c*.72),e.stroke(),u&&m>=5)for(let S=0;S<2;S++){const w=Be(Math.floor((.25+S*.42+_(S*41+7)*.1)*m),1,m-2),A=Un[w],y=ts[w],b=_(S*73+3)>=0?1:-1,R=Math.min(44,Math.max(14,o*1.45)),x=f/v,D=p/v,I=A+(x*.35+g*b*.85)*R*.55,B=y+(D*.35+M*b*.85)*R*.55,L=I+(x*.55+g*b*.72)*R*.55+g*_(S*13)*5,O=B+(D*.55+M*b*.72)*R*.55+M*_(S*17)*5;e.strokeStyle=h,e.globalAlpha=d*.58,e.lineWidth=Math.max(.9,c*.9),e.beginPath(),e.moveTo(A,y),e.lineTo(I,B),e.lineTo(L,O),e.stroke(),e.strokeStyle="#ffffff",e.globalAlpha=d*.75,e.lineWidth=Math.max(.65,c*.45),e.stroke()}e.restore()}renderEnemyBullets(e,t,i){const n=t.enemyBullets;let a=!1;e.save(),e.globalCompositeOperation="source-over",e.globalAlpha=1;for(let r=0;r<n.length;r++){const o=n[r];if(o.shape!=="orb"){a=!0;continue}const l=pt(o.prevX,o.x,i),h=pt(o.prevY,o.y,i),c=this.glowCache.getEnemyBulletOrb(o.color||"#ff2e63"),d=Math.max(16,o.radius*4.18);e.drawImage(c,l-d*.5,h-d*.5,d,d)}if(e.restore(),!!a){e.save(),e.globalCompositeOperation="lighter";for(let r=0;r<n.length;r++){const o=n[r];if(o.shape==="orb")continue;const l=pt(o.prevX,o.x,i),h=pt(o.prevY,o.y,i),c=this.glowCache.getGlowOrbByColor(o.color||"#ff2e63"),d=Math.max(15,o.radius*3);e.globalAlpha=o.grazed?.54:.4,e.drawImage(c,l-d*.5,h-d*.5,d,d)}e.restore(),e.save();for(let r=0;r<n.length;r++){const o=n[r];o.shape!=="orb"&&this.drawEnemyBulletBody(e,o,t.time,i)}e.restore()}}drawEnemyBulletBody(e,t,i,n){const a=Math.max(3.8,t.radius),r=t.color||"#ff2e63",o=t.coreColor||"#ffffff",l="rgba(34, 4, 24, 0.90)",h=pt(t.prevX,t.x,n),c=pt(t.prevY,t.y,n);switch(e.save(),e.translate(h,c),t.shape){case"orb":{e.fillStyle=l,e.beginPath(),e.arc(0,0,a+1.6,0,Math.PI*2),e.fill(),e.fillStyle=r,e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.fill(),e.fillStyle=o,e.beginPath(),e.arc(0,0,a*.54,0,Math.PI*2),e.fill();break}case"needle":{const d=Math.atan2(t.vy,t.vx)+Math.PI*.5;e.rotate(d);const u=a*2.4,f=a*.72;e.fillStyle=l,e.beginPath(),e.moveTo(0,-u-1.6),e.lineTo(f+1.6,u*.45),e.lineTo(0,u*.85+1.6),e.lineTo(-f-1.6,u*.45),e.closePath(),e.fill(),e.fillStyle=r,e.beginPath(),e.moveTo(0,-u),e.lineTo(f,u*.42),e.lineTo(0,u*.78),e.lineTo(-f,u*.42),e.closePath(),e.fill(),e.fillStyle=o,e.beginPath(),e.ellipse(0,-u*.15,f*.45,u*.45,0,0,Math.PI*2),e.fill();break}case"diamond":{e.rotate(t.angle+i*4);const d=a*1.35;e.fillStyle=l,e.beginPath(),e.moveTo(0,-d-1.6),e.lineTo(d*.82+1.6,0),e.lineTo(0,d+1.6),e.lineTo(-d*.82-1.6,0),e.closePath(),e.fill(),e.fillStyle=r,e.beginPath(),e.moveTo(0,-d),e.lineTo(d*.78,0),e.lineTo(0,d),e.lineTo(-d*.78,0),e.closePath(),e.fill(),e.fillStyle=o,e.beginPath(),e.moveTo(0,-d*.55),e.lineTo(d*.42,0),e.lineTo(0,d*.55),e.lineTo(-d*.42,0),e.closePath(),e.fill();break}case"ring":{e.strokeStyle=l,e.lineWidth=4.6,e.beginPath(),e.arc(0,0,a*1.05,0,Math.PI*2),e.stroke(),e.strokeStyle=r,e.lineWidth=2.8,e.beginPath(),e.arc(0,0,a*1.05,0,Math.PI*2),e.stroke(),e.strokeStyle=o,e.lineWidth=1.2,e.beginPath(),e.arc(0,0,a*1.05,0,Math.PI*2),e.stroke();break}case"homing":{const d=i*8+t.id;e.rotate(d),e.fillStyle=l,e.beginPath(),e.arc(0,0,a*1.25,0,Math.PI*2),e.fill(),e.fillStyle=r,e.beginPath();for(let u=0;u<6;u++){const f=Math.PI/3*u,p=u%2===0?a*1.35:a*.65,v=Math.cos(f)*p,m=Math.sin(f)*p;u===0?e.moveTo(v,m):e.lineTo(v,m)}e.closePath(),e.fill(),e.fillStyle=o,e.beginPath(),e.arc(0,0,a*.5,0,Math.PI*2),e.fill();break}}e.restore()}renderScreenPostEffects(e,t){const i=Math.max(this.bulletTimeTint*.72,Be(t.screen.vignetteAlpha,0,.85));if(i>.01&&(e.save(),this.bulletTimeTint>=t.screen.vignetteAlpha?(e.globalAlpha=Be(i,0,1),e.drawImage(this.glowCache.getBulletTimeVignette(),0,0,Y,be)):(e.strokeStyle=t.screen.vignetteColor||"rgba(56, 232, 255, 0.4)",e.globalAlpha=Be(i*.65,0,.55),e.lineWidth=10,e.strokeRect(5,5,Y-10,be-10)),this.bulletTimeTint>.08&&(e.strokeStyle=`rgba(116, 245, 255, ${.42*this.bulletTimeTint})`,e.globalAlpha=1,e.lineWidth=4,e.strokeRect(2,2,Y-4,be-4)),e.restore()),this.letterboxAmount>.01){const n=44*this.letterboxAmount;e.save(),e.fillStyle="#040610",e.fillRect(0,0,Y,n),e.fillRect(0,be-n,Y,n),e.fillStyle=`rgba(56, 232, 255, ${.55*this.letterboxAmount})`,e.fillRect(0,n-1.5,Y,1.5),e.fillRect(0,be-n,Y,1.5),e.restore()}t.screen.flashAlpha>.008&&(e.save(),e.globalAlpha=Be(t.screen.flashAlpha,0,.85),e.fillStyle=t.screen.flashColor||"#ffffff",e.fillRect(0,0,Y,be),e.restore()),t.boss.warningActive?this.renderWarningBanner(e,t):t.screen.bannerTimer>0&&t.screen.bannerText&&this.renderStageBanner(e,t)}renderWarningBanner(e,t){const i=be*.36,n=128,a=.65+.35*Math.sin(t.time*14);e.save();const r=e.createLinearGradient(0,i-n*.5,0,i+n*.5);r.addColorStop(0,"rgba(32, 4, 24, 0)"),r.addColorStop(.18,"rgba(38, 6, 30, 0.84)"),r.addColorStop(.82,"rgba(38, 6, 30, 0.84)"),r.addColorStop(1,"rgba(32, 4, 24, 0)"),e.fillStyle=r,e.fillRect(0,i-n*.5,Y,n);const o=8,l=t.time*90%28;e.fillStyle=`rgba(255, 52, 132, ${.85*a})`;for(const h of[i-n*.5+10,i+n*.5-18]){e.save(),e.beginPath(),e.rect(0,h,Y,o),e.clip();for(let c=-40+l;c<Y+40;c+=28)e.beginPath(),e.moveTo(c,h+o),e.lineTo(c+12,h),e.lineTo(c+22,h),e.lineTo(c+10,h+o),e.closePath(),e.fill();e.restore()}e.textAlign="center",e.textBaseline="middle",e.font='900 42px "Orbitron", "Rajdhani", sans-serif',e.fillStyle=`rgba(255, 76, 152, ${a})`,e.fillText("WARNING",Y*.5,i-12),e.font='700 15px "Orbitron", "PingFang SC", sans-serif',e.fillStyle="#ffe5f3",e.fillText(`高能旗舰接近 · ${t.boss.name}`,Y*.5,i+26),e.restore()}renderStageBanner(e,t){const i=t.screen.bannerTimer,n=Be(i/.45,0,1),a=t.screen.bannerColor||"#38e8ff",r=be*.3,o=t.screen.bannerSubtext?88:64;e.save(),e.globalAlpha=n;const l=e.createLinearGradient(0,0,Y,0);l.addColorStop(0,"rgba(6, 12, 32, 0)"),l.addColorStop(.18,"rgba(8, 16, 40, 0.78)"),l.addColorStop(.82,"rgba(8, 16, 40, 0.78)"),l.addColorStop(1,"rgba(6, 12, 32, 0)"),e.fillStyle=l,e.fillRect(0,r-o*.5,Y,o);const h=e.createLinearGradient(40,0,Y-40,0);h.addColorStop(0,"rgba(56, 232, 255, 0)"),h.addColorStop(.5,a),h.addColorStop(1,"rgba(56, 232, 255, 0)"),e.fillStyle=h,e.fillRect(40,r-o*.5,Y-80,2),e.fillRect(40,r+o*.5-2,Y-80,2),e.textAlign="center",e.textBaseline="middle",e.font='800 24px "Orbitron", "PingFang SC", "Microsoft YaHei", sans-serif',e.fillStyle="#ffffff",e.fillText(t.screen.bannerText,Y*.5,t.screen.bannerSubtext?r-11:r),t.screen.bannerSubtext&&(e.font='600 13px "Rajdhani", "PingFang SC", "Microsoft YaHei", sans-serif',e.fillStyle=a,e.fillText(t.screen.bannerSubtext,Y*.5,r+18)),e.restore()}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $l="187",zp=0,qh=1,Hp=2,cr=1,Wp=2,qs=3,Yn=0,ri=1,kt=2,Xn=0,Zs=1,Dt=2,$h=3,Kh=4,Vp=5,ys=100,Xp=101,Yp=102,qp=103,$p=104,Kp=200,Zp=201,Jp=202,Qp=203,Zd=204,Jd=205,jp=206,e0=207,t0=208,i0=209,n0=210,s0=211,a0=212,r0=213,o0=214,jo=0,el=1,tl=2,sa=3,il=4,nl=5,sl=6,al=7,Kl=0,l0=1,h0=2,cn=0,Zl=1,Jl=2,Ql=3,Xr=4,jl=5,eh=6,th=7,Qd=300,bs=301,aa=302,lo=303,ho=304,ws=1e3,ln=1001,br=1002,$t=1003,c0=1004,ba=1005,Ht=1006,co=1007,Ci=1008,Si=1009,jd=1010,eu=1011,ra=1012,ih=1013,$i=1014,Fi=1015,ui=1016,nh=1017,sh=1018,Ts=1020,tu=35902,iu=35899,nu=1021,su=1022,Ri=1023,An=1026,En=1027,ah=1028,rh=1029,qn=1030,oh=1031,lh=1033,dr=33776,ur=33777,fr=33778,pr=33779,rl=35840,ol=35841,ll=35842,hl=35843,cl=36196,dl=37492,ul=37496,fl=37488,pl=37489,wr=37490,ml=37491,gl=37808,vl=37809,Ml=37810,yl=37811,Sl=37812,_l=37813,xl=37814,bl=37815,wl=37816,Tl=37817,El=37818,Al=37819,Cl=37820,Rl=37821,Pl=36492,Dl=36494,Ll=36495,Il=36283,kl=36284,Tr=36285,Ul=36286,d0=3200,Er=0,u0=1,Xi="",_t="srgb",Ar="srgb-linear",Cr="linear",st="srgb",uo=7680,f0=519,p0=512,m0=513,g0=514,au=515,v0=516,M0=517,ru=518,ou=519,y0=35044,Zh="300 es",Bi=2e3,oa=2001;function S0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _0(){const s=Rr("canvas");return s.style.display="block",s}const Jh={};function Qh(...s){const e="THREE."+s.shift();console.log(e,...s)}function lu(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ne(...s){s=lu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function tt(...s){s=lu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function mr(...s){const e=s.join(" ");e in Jh||(Jh[e]=!0,Ne(...s))}function x0(s,e,t){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const b0={[jo]:jo,[tl]:sl,[il]:il,[sa]:nl,[el]:el,[sl]:tl,[al]:al,[nl]:sa};class Zn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let jh=1234567;const Js=Math.PI/180,la=180/Math.PI;function Rs(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[s&255]+Jt[s>>8&255]+Jt[s>>16&255]+Jt[s>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function Ze(s,e,t){return Math.max(e,Math.min(t,s))}function hh(s,e){return(s%e+e)%e}function w0(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function T0(s,e,t){return s!==e?(t-s)/(e-s):0}function Qs(s,e,t){return(1-t)*s+t*e}function E0(s,e,t,i){return Qs(s,e,1-Math.exp(-t*i))}function A0(s,e=1){return e-Math.abs(hh(s,e*2)-e)}function C0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function R0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function P0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function D0(s,e){return s+Math.random()*(e-s)}function L0(s){return s*(.5-Math.random())}function I0(s){s!==void 0&&(jh=s);let e=jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function k0(s){return s*Js}function U0(s){return s*la}function N0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function F0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function hu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function B0(s,e,t,i,n){const a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),h=a((e+i)/2),c=r((e+i)/2),d=a((e-i)/2),u=r((e-i)/2),f=a((i-e)/2),p=r((i-e)/2);switch(n){case"XYX":s.set(o*c,l*d,l*u,o*h);break;case"YZY":s.set(l*u,o*c,l*d,o*h);break;case"ZXZ":s.set(l*d,l*u,o*c,o*h);break;case"XZX":s.set(o*c,l*p,l*f,o*h);break;case"YXY":s.set(l*f,o*c,l*p,o*h);break;case"ZYZ":s.set(l*p,l*f,o*c,o*h);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ch(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cu(s,e){if(e.constructor===Float32Array)return s;const t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function du(s,e){if(e.constructor===Float32Array)return s;const t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const vi={DEG2RAD:Js,RAD2DEG:la,generateUUID:Rs,clamp:Ze,euclideanModulo:hh,mapLinear:w0,inverseLerp:T0,lerp:Qs,damp:E0,pingpong:A0,smoothstep:C0,smootherstep:R0,randInt:P0,randFloat:D0,randFloatSpread:L0,seededRandom:I0,degToRad:k0,radToDeg:U0,isPowerOfTwo:N0,ceilPowerOfTwo:F0,floorPowerOfTwo:hu,setQuaternionFromProperEuler:B0,normalize:du,denormalize:cu};class Ie{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*n+e.x,this.y=a*n+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ps{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,r,o){let l=i[n+0],h=i[n+1],c=i[n+2],d=i[n+3],u=a[r+0],f=a[r+1],p=a[r+2],v=a[r+3];if(d!==v||l!==u||h!==f||c!==p){let m=l*u+h*f+c*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const M=Math.acos(m),_=Math.sin(M);g=Math.sin(g*M)/_,o=Math.sin(o*M)/_,l=l*g+u*o,h=h*g+f*o,c=c*g+p*o,d=d*g+v*o}else{l=l*g+u*o,h=h*g+f*o,c=c*g+p*o,d=d*g+v*o;const M=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=M,h*=M,c*=M,d*=M}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,a,r){const o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],d=a[r],u=a[r+1],f=a[r+2],p=a[r+3];return e[t]=o*p+c*d+l*f-h*u,e[t+1]=l*p+c*u+h*d-o*f,e[t+2]=h*p+c*f+o*u-l*d,e[t+3]=c*p-o*d-l*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),d=o(a/2),u=l(i/2),f=l(n/2),p=l(a/2);switch(r){case"XYZ":this._x=u*c*d+h*f*p,this._y=h*f*d-u*c*p,this._z=h*c*p+u*f*d,this._w=h*c*d-u*f*p;break;case"YXZ":this._x=u*c*d+h*f*p,this._y=h*f*d-u*c*p,this._z=h*c*p-u*f*d,this._w=h*c*d+u*f*p;break;case"ZXY":this._x=u*c*d-h*f*p,this._y=h*f*d+u*c*p,this._z=h*c*p+u*f*d,this._w=h*c*d-u*f*p;break;case"ZYX":this._x=u*c*d-h*f*p,this._y=h*f*d+u*c*p,this._z=h*c*p-u*f*d,this._w=h*c*d+u*f*p;break;case"YZX":this._x=u*c*d+h*f*p,this._y=h*f*d+u*c*p,this._z=h*c*p-u*f*d,this._w=h*c*d-u*f*p;break;case"XZY":this._x=u*c*d-h*f*p,this._y=h*f*d-u*c*p,this._z=h*c*p+u*f*d,this._w=h*c*d+u*f*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],a=t[8],r=t[1],o=t[5],l=t[9],h=t[2],c=t[6],d=t[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(a-h)*f,this._z=(r-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(a+h)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(a-h)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(r-n)/f,this._x=(a+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,a=e._z,r=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+r*o+n*h-a*l,this._y=n*c+r*l+a*o-i*h,this._z=a*c+r*h+i*l-n*o,this._w=r*c-i*o-n*l-a*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,t=Math.sin(t*h)/c,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ec.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ec.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,a=e.x,r=e.y,o=e.z,l=e.w,h=2*(r*n-o*i),c=2*(o*t-a*n),d=2*(a*i-r*t);return this.x=t+l*h+r*d-o*c,this.y=i+l*c+o*h-a*d,this.z=n+l*d+a*c-r*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=n*l-a*o,this.y=a*r-i*l,this.z=i*o-n*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fo.copy(this).projectOnVector(e),this.sub(fo)}reflect(e){return this.sub(fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fo=new H,ec=new Ps;class Ge{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,a,r,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,r,o,l,h)}set(e,t,i,n,a,r,o,l,h){const c=this.elements;return c[0]=e,c[1]=n,c[2]=o,c[3]=t,c[4]=a,c[5]=l,c[6]=i,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],h=i[1],c=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=n[0],m=n[3],g=n[6],M=n[1],_=n[4],S=n[7],w=n[2],A=n[5],y=n[8];return a[0]=r*v+o*M+l*w,a[3]=r*m+o*_+l*A,a[6]=r*g+o*S+l*y,a[1]=h*v+c*M+d*w,a[4]=h*m+c*_+d*A,a[7]=h*g+c*S+d*y,a[2]=u*v+f*M+p*w,a[5]=u*m+f*_+p*A,a[8]=u*g+f*S+p*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*r*c-t*o*h-i*a*c+i*o*l+n*a*h-n*r*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=c*r-o*h,u=o*l-c*a,f=h*a-r*l,p=t*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(n*h-c*i)*v,e[2]=(o*i-n*r)*v,e[3]=u*v,e[4]=(c*t-n*l)*v,e[5]=(n*a-o*t)*v,e[6]=f*v,e[7]=(i*l-h*t)*v,e[8]=(r*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,r,o){const l=Math.cos(a),h=Math.sin(a);return this.set(i*l,i*h,-i*(l*r+h*o)+r+e,-n*h,n*l,-n*(-h*r+l*o)+o+t,0,0,1),this}scale(e,t){return mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(po.makeScale(e,t)),this}rotate(e){return mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(po.makeRotation(-e)),this}translate(e,t){return mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const po=new Ge,tc=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O0(){const s={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===st&&(n.r=dn(n.r),n.g=dn(n.g),n.b=dn(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===st&&(n.r=_s(n.r),n.g=_s(n.g),n.b=_s(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xi?Cr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ar]:{primaries:e,whitePoint:i,transfer:Cr,toXYZ:tc,fromXYZ:ic,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:i,transfer:st,toXYZ:tc,fromXYZ:ic,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),s}const Ke=O0();function dn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _s(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let is;class G0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{is===void 0&&(is=Rr("canvas")),is.width=e.width,is.height=e.height;const n=is.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=is}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Rr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=dn(a[r]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(dn(t[i]/255)*255):t[i]=dn(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let z0=0;class dh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(mo(n[r].image)):a.push(mo(n[r]))}else a=mo(n);i.url=a}return t||(e.images[this.uuid]=i),i}}function mo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?G0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let H0=0;const go=new H;class Vt extends Zn{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,i=ln,n=ln,a=Ht,r=Ci,o=Ri,l=Si,h=Vt.DEFAULT_ANISOTROPY,c=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Rs(),this.name="",this.source=new dh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(go).x}get height(){return this.source.getSize(go).y}get depth(){return this.source.getSize(go).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ws:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ws:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Qd;Vt.DEFAULT_ANISOTROPY=1;class bt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*n+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a;const l=e.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(h+1)/2,S=(f+1)/2,w=(g+1)/2,A=(c+u)/4,y=(d+v)/4,b=(p+m)/4;return _>S&&_>w?_<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(_),n=A/i,a=y/i):S>w?S<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(S),i=A/n,a=b/n):w<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(w),i=y/a,n=b/a),this.set(i,n,a,t),this}let M=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-c)*(u-c));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-v)/M,this.z=(u-c)/M,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class W0 extends Zn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];const n=i.count;for(let a=0;a<n;a++)this.textures[a]=new Vt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new dh(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fi extends W0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class uu extends Vt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=$t,this.minFilter=$t,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class V0 extends Vt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=$t,this.minFilter=$t,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class lt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,n,a,r,o,l,h,c,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,r,o,l,h,c,d,u,f,p,v,m)}set(e,t,i,n,a,r,o,l,h,c,d,u,f,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/ns.setFromMatrixColumn(e,0).length(),a=1/ns.setFromMatrixColumn(e,1).length(),r=1/ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const u=r*c,f=r*d,p=o*c,v=o*d;t[0]=l*c,t[4]=-l*d,t[8]=h,t[1]=f+p*h,t[5]=u-v*h,t[9]=-o*l,t[2]=v-u*h,t[6]=p+f*h,t[10]=r*l}else if(e.order==="YXZ"){const u=l*c,f=l*d,p=h*c,v=h*d;t[0]=u+v*o,t[4]=p*o-f,t[8]=r*h,t[1]=r*d,t[5]=r*c,t[9]=-o,t[2]=f*o-p,t[6]=v+u*o,t[10]=r*l}else if(e.order==="ZXY"){const u=l*c,f=l*d,p=h*c,v=h*d;t[0]=u-v*o,t[4]=-r*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=r*c,t[9]=v-u*o,t[2]=-r*h,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const u=r*c,f=r*d,p=o*c,v=o*d;t[0]=l*c,t[4]=p*h-f,t[8]=u*h+v,t[1]=l*d,t[5]=v*h+u,t[9]=f*h-p,t[2]=-h,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,f=r*h,p=o*l,v=o*h;t[0]=l*c,t[4]=v-u*d,t[8]=p*d+f,t[1]=d,t[5]=r*c,t[9]=-o*c,t[2]=-h*c,t[6]=f*d+p,t[10]=u-v*d}else if(e.order==="XZY"){const u=r*l,f=r*h,p=o*l,v=o*h;t[0]=l*c,t[4]=-d,t[8]=h*c,t[1]=u*d+v,t[5]=r*c,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*c,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X0,e,Y0)}lookAt(e,t,i){const n=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),mn.crossVectors(i,mi),mn.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),mn.crossVectors(i,mi)),mn.normalize(),wa.crossVectors(mi,mn),n[0]=mn.x,n[4]=wa.x,n[8]=mi.x,n[1]=mn.y,n[5]=wa.y,n[9]=mi.y,n[2]=mn.z,n[6]=wa.z,n[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],h=i[12],c=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],M=i[3],_=i[7],S=i[11],w=i[15],A=n[0],y=n[4],b=n[8],R=n[12],x=n[1],D=n[5],I=n[9],B=n[13],L=n[2],O=n[6],C=n[10],k=n[14],z=n[3],N=n[7],X=n[11],Z=n[15];return a[0]=r*A+o*x+l*L+h*z,a[4]=r*y+o*D+l*O+h*N,a[8]=r*b+o*I+l*C+h*X,a[12]=r*R+o*B+l*k+h*Z,a[1]=c*A+d*x+u*L+f*z,a[5]=c*y+d*D+u*O+f*N,a[9]=c*b+d*I+u*C+f*X,a[13]=c*R+d*B+u*k+f*Z,a[2]=p*A+v*x+m*L+g*z,a[6]=p*y+v*D+m*O+g*N,a[10]=p*b+v*I+m*C+g*X,a[14]=p*R+v*B+m*k+g*Z,a[3]=M*A+_*x+S*L+w*z,a[7]=M*y+_*D+S*O+w*N,a[11]=M*b+_*I+S*C+w*X,a[15]=M*R+_*B+S*k+w*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],r=e[1],o=e[5],l=e[9],h=e[13],c=e[2],d=e[6],u=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],M=l*f-h*u,_=o*f-h*d,S=o*u-l*d,w=r*f-h*c,A=r*u-l*c,y=r*d-o*c;return t*(v*M-m*_+g*S)-i*(p*M-m*w+g*A)+n*(p*_-v*w+g*y)-a*(p*S-v*A+m*y)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[1],r=e[5],o=e[9],l=e[2],h=e[6],c=e[10];return t*(r*c-o*h)-i*(a*c-o*l)+n*(a*h-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],r=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=e[9],u=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],M=t*o-i*r,_=t*l-n*r,S=t*h-a*r,w=i*l-n*o,A=i*h-a*o,y=n*h-a*l,b=c*v-d*p,R=c*m-u*p,x=c*g-f*p,D=d*m-u*v,I=d*g-f*v,B=u*g-f*m,L=M*B-_*I+S*D+w*x-A*R+y*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return e[0]=(o*B-l*I+h*D)*O,e[1]=(n*I-i*B-a*D)*O,e[2]=(v*y-m*A+g*w)*O,e[3]=(u*A-d*y-f*w)*O,e[4]=(l*x-r*B-h*R)*O,e[5]=(t*B-n*x+a*R)*O,e[6]=(m*S-p*y-g*_)*O,e[7]=(c*y-u*S+f*_)*O,e[8]=(r*I-o*x+h*b)*O,e[9]=(i*x-t*I-a*b)*O,e[10]=(p*A-v*S+g*M)*O,e[11]=(d*S-c*A-f*M)*O,e[12]=(o*R-r*D-l*b)*O,e[13]=(t*D-i*R+n*b)*O,e[14]=(v*_-p*w-m*M)*O,e[15]=(c*w-d*_+u*M)*O,this}scale(e){const t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,h=a*r,c=a*o;return this.set(h*r+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*r,0,h*l-n*o,c*l+n*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,r){return this.set(1,i,a,0,e,1,r,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,h=a+a,c=r+r,d=o+o,u=a*h,f=a*c,p=a*d,v=r*c,m=r*d,g=o*d,M=l*h,_=l*c,S=l*d,w=i.x,A=i.y,y=i.z;return n[0]=(1-(v+g))*w,n[1]=(f+S)*w,n[2]=(p-_)*w,n[3]=0,n[4]=(f-S)*A,n[5]=(1-(u+g))*A,n[6]=(m+M)*A,n[7]=0,n[8]=(p+_)*y,n[9]=(m-M)*y,n[10]=(1-(u+v))*y,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=ns.set(n[0],n[1],n[2]).length();const o=ns.set(n[4],n[5],n[6]).length(),l=ns.set(n[8],n[9],n[10]).length();a<0&&(r=-r),Li.copy(this);const h=1/r,c=1/o,d=1/l;return Li.elements[0]*=h,Li.elements[1]*=h,Li.elements[2]*=h,Li.elements[4]*=c,Li.elements[5]*=c,Li.elements[6]*=c,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,t.setFromRotationMatrix(Li),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,n,a,r,o=Bi,l=!1){const h=this.elements,c=2*a/(t-e),d=2*a/(i-n),u=(t+e)/(t-e),f=(i+n)/(i-n);let p,v;if(l)p=a/(r-a),v=r*a/(r-a);else if(o===Bi)p=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===oa)p=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,n,a,r,o=Bi,l=!1){const h=this.elements,c=2/(t-e),d=2/(i-n),u=-(t+e)/(t-e),f=-(i+n)/(i-n);let p,v;if(l)p=1/(r-a),v=r/(r-a);else if(o===Bi)p=-2/(r-a),v=-(r+a)/(r-a);else if(o===oa)p=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ns=new H,Li=new lt,X0=new H(0,0,0),Y0=new H(1,1,1),mn=new H,wa=new H,mi=new H,nc=new lt,sc=new Ps;class un{constructor(e=0,t=0,i=0,n=un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,a=n[0],r=n[4],o=n[8],l=n[1],h=n[5],c=n[9],d=n[2],u=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sc.setFromEuler(this),this.setFromQuaternion(sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}un.DEFAULT_ORDER="XYZ";class uh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let q0=0;const ac=new H,ss=new Ps,Ji=new lt,Ta=new H,Bs=new H,$0=new H,K0=new Ps,rc=new H(1,0,0),oc=new H(0,1,0),lc=new H(0,0,1),hc={type:"added"},Z0={type:"removed"},as={type:"childadded",child:null},vo={type:"childremoved",child:null};class Tt extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new H,t=new un,i=new Ps,n=new H(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ge}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(rc,e)}rotateY(e){return this.rotateOnAxis(oc,e)}rotateZ(e){return this.rotateOnAxis(lc,e)}translateOnAxis(e,t){return ac.copy(e).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rc,e)}translateY(e){return this.translateOnAxis(oc,e)}translateZ(e){return this.translateOnAxis(lc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ta.copy(e):Ta.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Bs,Ta,this.up):Ji.lookAt(Ta,Bs,this.up),this.quaternion.setFromRotationMatrix(Ji),n&&(Ji.extractRotation(n.matrixWorld),ss.setFromRotationMatrix(Ji),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hc),as.child=e,this.dispatchEvent(as),as.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Z0),vo.child=e,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hc),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,$0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,K0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*n,a[13]+=i-a[1]*t-a[5]*i-a[9]*n,a[14]+=n-a[2]*t-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(a(e.materials,this.material[l]));n.material=o}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),h=r(e.textures),c=r(e.images),d=r(e.shapes),u=r(e.skeletons),f=r(e.animations),p=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new H(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ei extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const J0={type:"move"};class Mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,r=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){r=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),g=this._getHandJoint(h,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,p=.005;h.inputState.pinching&&u>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(J0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ei;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function yo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class pe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Ke.workingColorSpace){if(e=hh(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=yo(r,a,e+1/3),this.g=yo(r,a,e),this.b=yo(r,a,e-1/3)}return Ke.colorSpaceToWorking(this,n),this}setStyle(e,t=_t){function i(a){a!==void 0&&parseFloat(a)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){const i=fu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dn(e.r),this.g=dn(e.g),this.b=dn(e.b),this}copyLinearToSRGB(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return Ke.workingToColorSpace(Qt.copy(this),e),Math.round(Ze(Qt.r*255,0,255))*65536+Math.round(Ze(Qt.g*255,0,255))*256+Math.round(Ze(Qt.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Qt.copy(this),t);const i=Qt.r,n=Qt.g,a=Qt.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let l,h;const c=(o+r)/2;if(o===r)l=0,h=0;else{const d=r-o;switch(h=c<=.5?d/(r+o):d/(2-r-o),r){case i:l=(n-a)/d+(n<a?6:0);break;case n:l=(a-i)/d+2;break;case a:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=_t){Ke.workingToColorSpace(Qt.copy(this),e);const t=Qt.r,i=Qt.g,n=Qt.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(gn),this.setHSL(gn.h+e,gn.s+t,gn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gn),e.getHSL(Ea);const i=Qs(gn.h,Ea.h,t),n=Qs(gn.s,Ea.s,t),a=Qs(gn.l,Ea.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new pe;pe.NAMES=fu;class pu extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ii=new H,Qi=new H,So=new H,ji=new H,rs=new H,os=new H,cc=new H,_o=new H,xo=new H,bo=new H,wo=new bt,To=new bt,Eo=new bt;class Ni{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Ii.subVectors(e,t),n.cross(Ii);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){Ii.subVectors(n,t),Qi.subVectors(i,t),So.subVectors(e,t);const r=Ii.dot(Ii),o=Ii.dot(Qi),l=Ii.dot(So),h=Qi.dot(Qi),c=Qi.dot(So),d=r*h-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(h*l-o*c)*u,p=(r*c-o*l)*u;return a.set(1-f-p,p,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,n,a,r,o,l){return this.getBarycoord(e,t,i,n,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ji.x),l.addScaledVector(r,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,t,i,n,a,r){return wo.setScalar(0),To.setScalar(0),Eo.setScalar(0),wo.fromBufferAttribute(e,t),To.fromBufferAttribute(e,i),Eo.fromBufferAttribute(e,n),r.setScalar(0),r.addScaledVector(wo,a.x),r.addScaledVector(To,a.y),r.addScaledVector(Eo,a.z),r}static isFrontFacing(e,t,i,n){return Ii.subVectors(i,t),Qi.subVectors(e,t),Ii.cross(Qi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Ii.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return Ni.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return Ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,a=this.c;let r,o;rs.subVectors(n,i),os.subVectors(a,i),_o.subVectors(e,i);const l=rs.dot(_o),h=os.dot(_o);if(l<=0&&h<=0)return t.copy(i);xo.subVectors(e,n);const c=rs.dot(xo),d=os.dot(xo);if(c>=0&&d<=c)return t.copy(n);const u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return r=l/(l-c),t.copy(i).addScaledVector(rs,r);bo.subVectors(e,a);const f=rs.dot(bo),p=os.dot(bo);if(p>=0&&f<=p)return t.copy(a);const v=f*h-l*p;if(v<=0&&h>=0&&p<=0)return o=h/(h-p),t.copy(i).addScaledVector(os,o);const m=c*p-f*d;if(m<=0&&d-c>=0&&f-p>=0)return cc.subVectors(a,n),o=(d-c)/(d-c+(f-p)),t.copy(n).addScaledVector(cc,o);const g=1/(m+v+u);return r=v*g,o=u*g,t.copy(i).addScaledVector(rs,r).addScaledVector(os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Jn{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ki):ki.fromBufferAttribute(a,r),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Aa.copy(i.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}const n=e.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),Ca.subVectors(this.max,Os),ls.subVectors(e.a,Os),hs.subVectors(e.b,Os),cs.subVectors(e.c,Os),vn.subVectors(hs,ls),Mn.subVectors(cs,hs),Nn.subVectors(ls,cs);let t=[0,-vn.z,vn.y,0,-Mn.z,Mn.y,0,-Nn.z,Nn.y,vn.z,0,-vn.x,Mn.z,0,-Mn.x,Nn.z,0,-Nn.x,-vn.y,vn.x,0,-Mn.y,Mn.x,0,-Nn.y,Nn.x,0];return!Ao(t,ls,hs,cs,Ca)||(t=[1,0,0,0,1,0,0,0,1],!Ao(t,ls,hs,cs,Ca))?!1:(Ra.crossVectors(vn,Mn),t=[Ra.x,Ra.y,Ra.z],Ao(t,ls,hs,cs,Ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(en[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),en[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),en[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),en[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),en[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),en[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),en[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),en[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(en),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const en=[new H,new H,new H,new H,new H,new H,new H,new H],ki=new H,Aa=new Jn,ls=new H,hs=new H,cs=new H,vn=new H,Mn=new H,Nn=new H,Os=new H,Ca=new H,Ra=new H,Fn=new H;function Ao(s,e,t,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){Fn.fromArray(s,a);const o=n.x*Math.abs(Fn.x)+n.y*Math.abs(Fn.y)+n.z*Math.abs(Fn.z),l=e.dot(Fn),h=t.dot(Fn),c=i.dot(Fn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Ct=new H,Pa=new Ie;let Q0=0;class di extends Zn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=y0,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=e!==void 0?ch(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):du(e,this.array)}}class mu extends di{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class gu extends di{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class je extends di{constructor(e,t,i){super(new Float32Array(e),t,i)}}const j0=new Jn,Gs=new H,Co=new H;class Ds{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):j0.setFromPoints(e).getCenter(i);let n=0;for(let a=0,r=e.length;a<r;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);const t=Gs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Gs,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(Co)),this.expandByPoint(Gs.copy(e.center).sub(Co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let em=0;const bi=new lt,Ro=new Tt,ds=new H,gi=new Jn,zs=new Jn,Gt=new H;class Ut extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(S0(e)?gu:mu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Ge().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,i){return bi.makeTranslation(e,t,i),this.applyMatrix4(bi),this}scale(e,t,i){return bi.makeScale(e,t,i),this.applyMatrix4(bi),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,a=e.length;n<a;n++){const r=e[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new je(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const a=t[i];gi.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(gi.min,zs.min),gi.expandByPoint(Gt),Gt.addVectors(gi.max,zs.max),gi.expandByPoint(Gt)):(gi.expandByPoint(zs.min),gi.expandByPoint(zs.max))}gi.getCenter(i);let n=0;for(let a=0,r=e.count;a<r;a++)Gt.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(Gt));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Gt.fromBufferAttribute(o,h),l&&(ds.fromBufferAttribute(e,h),Gt.add(ds)),n=Math.max(n,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new di(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],h=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new H,l[R]=new H;const c=new H,d=new H,u=new H,f=new Ie,p=new Ie,v=new Ie,m=new H,g=new H;function M(R,x,D){h[R]=h[x]=h[D]=1,c.fromBufferAttribute(i,R),d.fromBufferAttribute(i,x),u.fromBufferAttribute(i,D),f.fromBufferAttribute(a,R),p.fromBufferAttribute(a,x),v.fromBufferAttribute(a,D),d.sub(c),u.sub(c),p.sub(f),v.sub(f);const I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(I),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(I),o[R].add(m),o[x].add(m),o[D].add(m),l[R].add(g),l[x].add(g),l[D].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,x=_.length;R<x;++R){const D=_[R],I=D.start,B=D.count;for(let L=I,O=I+B;L<O;L+=3)M(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const S=new H,w=new H,A=new H,y=new H;function b(R){A.fromBufferAttribute(n,R),y.copy(A);const x=o[R];S.copy(x),S.sub(A.multiplyScalar(A.dot(x))).normalize(),w.crossVectors(y,x);const I=w.dot(l[R])<0?-1:1;r.setXYZW(R,S.x,S.y,S.z,I)}for(let R=0,x=i.count;R<x;++R)h[R]&&b(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new di(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new H,a=new H,r=new H,o=new H,l=new H,h=new H,c=new H,d=new H;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),c.subVectors(r,a),d.subVectors(n,a),c.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)n.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,a),d.subVectors(n,a),c.cross(d),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){const h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c);let f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*c;for(let g=0;g<c;g++)u[p++]=h[f++]}return new di(u,c,d)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],h=e(l,i);t.setAttribute(o,h)}const a=this.morphAttributes;for(const o in a){const l=[],h=a[o];for(let c=0,d=h.length;c<d;c++){const u=h[c],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const h=r[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const h=i[l];e.data.attributes[l]=h.toJSON(e.data)}const n={};let a=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){const f=h[d];c.push(f.toJSON(e.data))}c.length>0&&(n[l]=c,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const h in n){const c=n[h];this.setAttribute(h,c.clone(t))}const a=e.morphAttributes;for(const h in a){const c=[],d=a[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let h=0,c=r.length;h<c;h++){const d=r[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Po=new H,tm=new H,im=new Ge;class sn{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Po.subVectors(i,t).cross(tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(Po),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||im.getNormalMatrix(e),n=this.coplanarPoint(Po).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let nm=0;class Qn extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=Zs,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zd,this.blendDst=Jd,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=n(e.textures),r=n(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new sn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ie().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const tn=new H,Do=new H,Da=new H,La=new H;class fh{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tn.copy(this.origin).addScaledVector(this.direction,t),tn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Do.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),La.copy(this.origin).sub(Do);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Da),o=La.dot(this.direction),l=-La.dot(Da),h=La.lengthSq(),c=Math.abs(1-r*r);let d,u,f,p;if(c>0)if(d=r*l-o,u=r*o-l,p=a*c,d>=0)if(u>=-p)if(u<=p){const v=1/c;d*=v,u*=v,f=d*(d+r*u+2*o)+u*(r*d+u+2*l)+h}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+h;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+h;else u<=-p?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+h):u<=p?(d=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+h):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+h);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Do).addScaledVector(Da,u),f}intersectSphere(e,t){if(e.radius<0)return null;tn.subVectors(e.center,this.origin);const i=tn.dot(this.direction),n=tn.dot(tn)-i*i,a=e.radius*e.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,r,o,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,n=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,n=(e.min.x-u.x)*h),c>=0?(a=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c):(a=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,tn)!==null}intersectTriangle(e,t,i,n,a){const r=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,d=e.x-r.x,u=e.y-r.y,f=e.z-r.z,p=t.x-r.x,v=t.y-r.y,m=t.z-r.z,g=i.x-r.x,M=i.y-r.y,_=i.z-r.z,S=Math.abs(l),w=Math.abs(h),A=Math.abs(c);let y,b,R,x,D,I,B,L,O,C,k,z;if(S>=w&&S>=A?(R=l,I=d,O=p,z=g,l>=0?(y=h,b=c,x=u,D=f,B=v,L=m,C=M,k=_):(y=c,b=h,x=f,D=u,B=m,L=v,C=_,k=M)):w>=A?(R=h,I=u,O=v,z=M,h>=0?(y=c,b=l,x=f,D=d,B=m,L=p,C=_,k=g):(y=l,b=c,x=d,D=f,B=p,L=m,C=g,k=_)):(R=c,I=f,O=m,z=_,c>=0?(y=l,b=h,x=d,D=u,B=p,L=v,C=g,k=M):(y=h,b=l,x=u,D=d,B=v,L=p,C=M,k=g)),R===0)return null;const N=y/R,X=b/R,Z=1/R,re=x-N*I,xe=D-X*I,$=B-N*O,ie=L-X*O,_e=C-N*z,Ae=k-X*z,me=_e*ie-Ae*$,Ue=re*Ae-xe*_e,mt=$*xe-ie*re;if(n){if(me<0||Ue<0||mt<0)return null}else if((me<0||Ue<0||mt<0)&&(me>0||Ue>0||mt>0))return null;const ke=me+Ue+mt;if(ke===0)return null;const et=Z*(me*I+Ue*O+mt*z);return(ke>0?et<0:et>0)?null:this.at(et/ke,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dc=new lt,Bn=new fh,Ia=new Ds,uc=new H,ka=new H,Ua=new H,Na=new H,Lo=new H,Fa=new H,fc=new H,Ba=new H;class Pe extends Tt{constructor(e=new Ut,t=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(a&&o){Fa.set(0,0,0);for(let l=0,h=a.length;l<h;l++){const c=o[l],d=a[l];c!==0&&(Lo.fromBufferAttribute(d,e),r?Fa.addScaledVector(Lo,c):Fa.addScaledVector(Lo.sub(t),c))}t.add(Fa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ia.copy(i.boundingSphere),Ia.applyMatrix4(a),Bn.copy(e.ray).recast(e.near),!(Ia.containsPoint(Bn.origin)===!1&&(Bn.intersectSphere(Ia,uc)===null||Bn.origin.distanceToSquared(uc)>(e.far-e.near)**2))&&(dc.copy(a).invert(),Bn.copy(e.ray).applyMatrix4(dc),!(i.boundingBox!==null&&Bn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bn)))}_computeIntersections(e,t,i){let n;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,h=a.attributes.uv,c=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=r[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,w=_;S<w;S+=3){const A=o.getX(S),y=o.getX(S+1),b=o.getX(S+2);n=Oa(this,g,e,i,h,c,d,A,y,b),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const M=o.getX(m),_=o.getX(m+1),S=o.getX(m+2);n=Oa(this,r,e,i,h,c,d,M,_,S),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=r[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,w=_;S<w;S+=3){const A=S,y=S+1,b=S+2;n=Oa(this,g,e,i,h,c,d,A,y,b),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const M=m,_=m+1,S=m+2;n=Oa(this,r,e,i,h,c,d,M,_,S),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function sm(s,e,t,i,n,a,r,o){let l;if(e.side===ri?l=i.intersectTriangle(r,a,n,!0,o):l=i.intersectTriangle(n,a,r,e.side===Yn,o),l===null)return null;Ba.copy(o),Ba.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(Ba);return h<t.near||h>t.far?null:{distance:h,point:Ba.clone(),object:s}}function Oa(s,e,t,i,n,a,r,o,l,h){s.getVertexPosition(o,ka),s.getVertexPosition(l,Ua),s.getVertexPosition(h,Na);const c=sm(s,e,t,i,ka,Ua,Na,fc);if(c){const d=new H;Ni.getBarycoord(fc,ka,Ua,Na,d),n&&(c.uv=Ni.getInterpolatedAttribute(n,o,l,h,d,new Ie)),a&&(c.uv1=Ni.getInterpolatedAttribute(a,o,l,h,d,new Ie)),r&&(c.normal=Ni.getInterpolatedAttribute(r,o,l,h,d,new H),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const u={a:o,b:l,c:h,normal:new H,materialIndex:0};Ni.getNormal(ka,Ua,Na,u.normal),c.face=u,c.barycoord=d}return c}class Pr extends Vt{constructor(e=null,t=1,i=1,n,a,r,o,l,h=$t,c=$t,d,u){super(null,r,o,l,h,c,n,a,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pc extends di{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const us=new lt,mc=new lt,Ga=[],gc=new Jn,am=new lt,Hs=new Pe,Ws=new Ds;class js extends Pe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,am)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,us),gc.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(gc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ds),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,us),Ws.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(i),e.ray.intersectsSphere(Ws)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,us),mc.multiplyMatrices(i,us),Hs.matrixWorld=mc,Hs.raycast(e,Ga);for(let r=0,o=Ga.length;r<o;r++){const l=Ga[r];l.instanceId=a,l.object=this,t.push(l)}Ga.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(n*this.count),n,this.count,ah,Fi));const a=this.morphTexture.source.data.data;let r=0;for(let h=0;h<i.length;h++)r+=i[h];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const On=new Ds,rm=new Ie(.5,.5),za=new H;class ha{constructor(e=new sn,t=new sn,i=new sn,n=new sn,a=new sn,r=new sn){this.planes=[e,t,i,n,a,r]}set(e,t,i,n,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){const n=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],h=a[3],c=a[4],d=a[5],u=a[6],f=a[7],p=a[8],v=a[9],m=a[10],g=a[11],M=a[12],_=a[13],S=a[14],w=a[15];if(n[0].setComponents(h-r,f-c,g-p,w-M).normalize(),n[1].setComponents(h+r,f+c,g+p,w+M).normalize(),n[2].setComponents(h+o,f+d,g+v,w+_).normalize(),n[3].setComponents(h-o,f-d,g-v,w-_).normalize(),i)n[4].setComponents(l,u,m,S).normalize(),n[5].setComponents(h-l,f-u,g-m,w-S).normalize();else if(n[4].setComponents(h-l,f-u,g-m,w-S).normalize(),t===Bi)n[5].setComponents(h+l,f+u,g+m,w+S).normalize();else if(t===oa)n[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),On.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),On.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(On)}intersectsSprite(e){On.center.set(0,0,0);const t=rm.distanceTo(e.center);return On.radius=.7071067811865476+t,On.applyMatrix4(e.matrixWorld),this.intersectsSphere(On)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(za.x=n.normal.x>0?e.max.x:e.min.x,za.y=n.normal.y>0?e.max.y:e.min.y,za.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const vc=new lt;class ph{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){const a=t[n];vc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[n]===void 0&&(i[n]=new ha),i[n].setFromProjectionMatrix(vc,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new ha),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new ph().copy(this)}}class vu extends Qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Dr=new H,Lr=new H,Mc=new lt,Vs=new fh,Ha=new Ds,Io=new H,yc=new H;class om extends Tt{constructor(e=new Ut,t=new vu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)Dr.fromBufferAttribute(t,n-1),Lr.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Dr.distanceTo(Lr);e.setAttribute("lineDistance",new je(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ha.copy(i.boundingSphere),Ha.applyMatrix4(n),Ha.radius+=a,e.ray.intersectsSphere(Ha)===!1)return;Mc.copy(n).invert(),Vs.copy(e.ray).applyMatrix4(Mc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let v=f,m=p-1;v<m;v+=h){const g=c.getX(v),M=c.getX(v+1),_=Wa(this,e,Vs,l,g,M,v);_&&t.push(_)}if(this.isLineLoop){const v=c.getX(p-1),m=c.getX(f),g=Wa(this,e,Vs,l,v,m,p-1);g&&t.push(g)}}else{const f=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let v=f,m=p-1;v<m;v+=h){const g=Wa(this,e,Vs,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=Wa(this,e,Vs,l,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Wa(s,e,t,i,n,a,r){const o=s.geometry.attributes.position;if(Dr.fromBufferAttribute(o,n),Lr.fromBufferAttribute(o,a),t.distanceSqToSegment(Dr,Lr,Io,yc)>i)return;Io.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Io);if(!(h<e.near||h>e.far))return{distance:h,point:yc.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Sc=new H,_c=new H;class lm extends om{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)Sc.fromBufferAttribute(t,n),_c.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Sc.distanceTo(_c);e.setAttribute("lineDistance",new je(i,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Mu extends Vt{constructor(e=[],t=bs,i,n,a,r,o,l,h,c){super(e,t,i,n,a,r,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pn extends Vt{constructor(e,t,i,n,a,r,o,l,h){super(e,t,i,n,a,r,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Es extends Vt{constructor(e,t,i=$i,n,a,r,o=$t,l=$t,h,c=An,d=1){if(c!==An&&c!==En)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,n,a,r,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class yu extends Es{constructor(e,t=$i,i=bs,n,a,r=$t,o=$t,l,h=An){const c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,i,n,a,r,o,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Su extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pi extends Ut{constructor(e=1,t=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const l=[],h=[],c=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,i,t,e,r,a,0),p("z","y","x",1,-1,i,t,-e,r,a,1),p("x","z","y",1,1,e,i,t,n,r,2),p("x","z","y",1,-1,e,i,-t,n,r,3),p("x","y","z",1,-1,e,t,i,n,a,4),p("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(d,2));function p(v,m,g,M,_,S,w,A,y,b,R){const x=S/y,D=w/b,I=S/2,B=w/2,L=A/2,O=y+1,C=b+1;let k=0,z=0;const N=new H;for(let X=0;X<C;X++){const Z=X*D-B;for(let re=0;re<O;re++){const xe=re*x-I;N[v]=xe*M,N[m]=Z*_,N[g]=L,h.push(N.x,N.y,N.z),N[v]=0,N[m]=0,N[g]=A>0?1:-1,c.push(N.x,N.y,N.z),d.push(re/y),d.push(1-X/b),k+=1}}for(let X=0;X<b;X++)for(let Z=0;Z<y;Z++){const re=u+Z+O*X,xe=u+Z+O*(X+1),$=u+(Z+1)+O*(X+1),ie=u+(Z+1)+O*X;l.push(re,xe,ie),l.push(xe,$,ie),z+=6}o.addGroup(f,z,R),f+=z,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ir extends Ut{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);const a=[],r=[],o=[],l=[],h=new H,c=new Ie;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=i+d/t*n;h.x=e*Math.cos(f),h.y=e*Math.sin(f),r.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(r[u]/e+1)/2,c.y=(r[u+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ir(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Mi extends Ut{constructor(e=1,t=1,i=1,n=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const h=this;n=Math.floor(n),a=Math.floor(a);const c=[],d=[],u=[],f=[];let p=0;const v=[],m=i/2;let g=0;M(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2));function M(){const S=new H,w=new H;let A=0;const y=(t-e)/i;for(let b=0;b<=a;b++){const R=[],x=b/a,D=x*(t-e)+e;for(let I=0;I<=n;I++){const B=I/n,L=B*l+o,O=Math.sin(L),C=Math.cos(L);w.x=D*O,w.y=-x*i+m,w.z=D*C,d.push(w.x,w.y,w.z),S.set(O,y,C).normalize(),u.push(S.x,S.y,S.z),f.push(B,1-x),R.push(p++)}v.push(R)}for(let b=0;b<n;b++)for(let R=0;R<a;R++){const x=v[R][b],D=v[R+1][b],I=v[R+1][b+1],B=v[R][b+1];(e>0||R!==0)&&(c.push(x,D,B),A+=3),(t>0||R!==a-1)&&(c.push(D,I,B),A+=3)}h.addGroup(g,A,0),g+=A}function _(S){const w=p,A=new Ie,y=new H;let b=0;const R=S===!0?e:t,x=S===!0?1:-1;for(let I=1;I<=n;I++)d.push(0,m*x,0),u.push(0,x,0),f.push(.5,.5),p++;const D=p;for(let I=0;I<=n;I++){const L=I/n*l+o,O=Math.cos(L),C=Math.sin(L);y.x=R*C,y.y=m*x,y.z=R*O,d.push(y.x,y.y,y.z),u.push(0,x,0),A.x=O*.5+.5,A.y=C*.5*x+.5,f.push(A.x,A.y),p++}for(let I=0;I<n;I++){const B=w+I,L=D+I;S===!0?c.push(L,L+1,B):c.push(L+1,L,B),b+=3}h.addGroup(g,b,S===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kr extends Mi{constructor(e=1,t=1,i=32,n=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,n,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new kr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class va extends Ut{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};const a=[],r=[];o(n),h(i),c(),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(a.slice(),3)),this.setAttribute("uv",new je(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const _=new H,S=new H,w=new H;for(let A=0;A<t.length;A+=3)f(t[A+0],_),f(t[A+1],S),f(t[A+2],w),l(_,S,w,M)}function l(M,_,S,w){const A=w+1,y=[];for(let b=0;b<=A;b++){y[b]=[];const R=M.clone().lerp(S,b/A),x=_.clone().lerp(S,b/A),D=A-b;for(let I=0;I<=D;I++)I===0&&b===A?y[b][I]=R:y[b][I]=R.clone().lerp(x,I/D)}for(let b=0;b<A;b++)for(let R=0;R<2*(A-b)-1;R++){const x=Math.floor(R/2);R%2===0?(u(y[b][x+1]),u(y[b+1][x]),u(y[b][x])):(u(y[b][x+1]),u(y[b+1][x+1]),u(y[b+1][x]))}}function h(M){const _=new H;for(let S=0;S<a.length;S+=3)_.x=a[S+0],_.y=a[S+1],_.z=a[S+2],_.normalize().multiplyScalar(M),a[S+0]=_.x,a[S+1]=_.y,a[S+2]=_.z}function c(){const M=new H;for(let _=0;_<a.length;_+=3){M.x=a[_+0],M.y=a[_+1],M.z=a[_+2];const S=m(M)/2/Math.PI+.5,w=g(M)/Math.PI+.5;r.push(S,1-w)}p(),d()}function d(){for(let M=0;M<r.length;M+=6){const _=r[M+0],S=r[M+2],w=r[M+4],A=Math.max(_,S,w),y=Math.min(_,S,w);A>.9&&y<.1&&(_<.2&&(r[M+0]+=1),S<.2&&(r[M+2]+=1),w<.2&&(r[M+4]+=1))}}function u(M){a.push(M.x,M.y,M.z)}function f(M,_){const S=M*3;_.x=e[S+0],_.y=e[S+1],_.z=e[S+2]}function p(){const M=new H,_=new H,S=new H,w=new H,A=new Ie,y=new Ie,b=new Ie;for(let R=0,x=0;R<a.length;R+=9,x+=6){M.set(a[R+0],a[R+1],a[R+2]),_.set(a[R+3],a[R+4],a[R+5]),S.set(a[R+6],a[R+7],a[R+8]),A.set(r[x+0],r[x+1]),y.set(r[x+2],r[x+3]),b.set(r[x+4],r[x+5]),w.copy(M).add(_).add(S).divideScalar(3);const D=m(w);v(A,x+0,M,D),v(y,x+2,_,D),v(b,x+4,S,D)}}function v(M,_,S,w){w<0&&M.x===1&&(r[_]=M.x-1),S.x===0&&S.z===0&&(r[_]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new va(e.vertices,e.indices,e.radius,e.detail)}}class mh extends va{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new mh(e.radius,e.detail)}}class Tn extends va{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Tn(e.radius,e.detail)}}class qt extends Ut{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,d=e/o,u=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<c;g++){const M=g*u-r;for(let _=0;_<h;_++){const S=_*d-a;p.push(S,-M,0),v.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const _=M+h*g,S=M+h*(g+1),w=M+1+h*(g+1),A=M+1+h*g;f.push(_,S,A),f.push(S,w,A)}this.setIndex(f),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.width,e.height,e.widthSegments,e.heightSegments)}}class gh extends Ut{constructor(e=.5,t=1,i=32,n=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],h=[],c=[];let d=e;const u=(t-e)/n,f=new H,p=new Ie;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const g=a+m/i*r;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,c.push(p.x,p.y)}d+=u}for(let v=0;v<n;v++){const m=v*(i+1);for(let g=0;g<i;g++){const M=g+m,_=M,S=M+i+1,w=M+i+2,A=M+1;o.push(_,S,A),o.push(S,w,A)}}this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ur extends Ut{constructor(e=1,t=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let h=0;const c=[],d=new H,u=new H,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){const M=[],_=g/i,S=r+_*o,w=e*Math.cos(S),A=Math.sqrt(e*e-w*w);let y=0;g===0&&r===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){const R=b/t,x=n+R*a;d.x=-A*Math.cos(x),d.y=w,d.z=A*Math.sin(x),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(R+y,1-_),M.push(h++)}c.push(M)}for(let g=0;g<i;g++)for(let M=0;M<t;M++){const _=c[g][M+1],S=c[g][M],w=c[g+1][M],A=c[g+1][M+1];(g!==0||r>0)&&f.push(_,S,A),(g!==i-1||l<Math.PI)&&f.push(S,w,A)}this.setIndex(f),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vh extends va{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vh(e.radius,e.detail)}}class xs extends Ut{constructor(e=1,t=.4,i=12,n=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const l=[],h=[],c=[],d=[],u=new H,f=new H,p=new H;for(let v=0;v<=i;v++){const m=r+v/i*o;for(let g=0;g<=n;g++){const M=g/n*a;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),h.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),p.subVectors(f,u).normalize(),c.push(p.x,p.y,p.z),d.push(g/n),d.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=n;m++){const g=(n+1)*v+m-1,M=(n+1)*(v-1)+m-1,_=(n+1)*(v-1)+m,S=(n+1)*v+m;l.push(g,M,S),l.push(M,_,S)}this.setIndex(l),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function As(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const n=s[t][i];if(xc(n))n.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(xc(n[0])){const a=[];for(let r=0,o=n.length;r<o;r++)a[r]=n[r].clone();e[t][i]=a}else e[t][i]=n.slice();else e[t][i]=n}}return e}function ai(s){const e={};for(let t=0;t<s.length;t++){const i=As(s[t]);for(const n in i)e[n]=i[n]}return e}function xc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function hm(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function _u(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const ca={clone:As,merge:ai};var cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wt extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new pe().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ie().fromArray(n.value);break;case"v3":this.uniforms[i].value=new H().fromArray(n.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(n.value);break;case"m4":this.uniforms[i].value=new lt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class xu extends Wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class an extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Er,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class um extends Qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Er,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Kl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fm extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=d0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pm extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mh extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class mm extends Mh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ko=new lt,bc=new H,wc=new H;class bu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(bc),wc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ko,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=n?n.z/a.x:1,o=n?n.w/a.y:1,l=n?n.x/a.x:0,h=n?n.y/a.y:0;e.coordinateSystem===oa||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(ko)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Va=new H,Xa=new Ps,Gi=new H;class wu extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Va,Xa,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Xa,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Va,Xa,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Xa,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const yn=new H,Tc=new Ie,Ec=new Ie;class Ti extends wu{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=la*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return la*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yn.x,yn.y).multiplyScalar(-e/yn.z),yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yn.x,yn.y).multiplyScalar(-e/yn.z)}getViewSize(e,t){return this.getViewBounds(e,Tc,Ec),t.subVectors(Ec,Tc)}setViewOffset(e,t,i,n,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Js*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;a+=r.offsetX*n/l,t-=r.offsetY*i/h,n*=r.width/l,i*=r.height/h}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class gm extends bu{constructor(){super(new Ti(90,1,.5,500)),this.isPointLightShadow=!0}}class vm extends Mh{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new gm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class yh extends wu{constructor(e=-1,t=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,r=a+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Mm extends bu{constructor(){super(new yh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ac extends Mh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Mm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const fs=-90,ps=1;class Nl extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ti(fs,ps,e,t);n.layers=this.layers,this.add(n);const a=new Ti(fs,ps,e,t);a.layers=this.layers,this.add(a);const r=new Ti(fs,ps,e,t);r.layers=this.layers,this.add(r);const o=new Ti(fs,ps,e,t);o.layers=this.layers,this.add(o);const l=new Ti(fs,ps,e,t);l.layers=this.layers,this.add(l);const h=new Ti(fs,ps,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,a,r,o,l]=t;for(const h of t)this.remove(h);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,h,c]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,u,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class ym extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Sm{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_m.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function _m(){this._document.hidden===!1&&this.reset()}const Cc=new lt;class xm{constructor(e,t,i=0,n=1/0){this.ray=new fh(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new uh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cc),this}intersectObject(e,t=!0,i=[]){return Fl(e,this,i,t),i.sort(Rc),i}intersectObjects(e,t=!0,i=[]){for(let n=0,a=e.length;n<a;n++)Fl(e[n],this,i,t);return i.sort(Rc),i}}function Rc(s,e){return s.distance-e.distance}function Fl(s,e,t,i){let n=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)Fl(a[r],e,t,!0)}}function Pc(s,e,t,i){const n=bm(i);switch(t){case nu:return s*e;case ah:return s*e/n.components*n.byteLength;case rh:return s*e/n.components*n.byteLength;case qn:return s*e*2/n.components*n.byteLength;case oh:return s*e*2/n.components*n.byteLength;case su:return s*e*3/n.components*n.byteLength;case Ri:return s*e*4/n.components*n.byteLength;case lh:return s*e*4/n.components*n.byteLength;case dr:case ur:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fr:case pr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ol:case hl:return Math.max(s,16)*Math.max(e,8)/4;case rl:case ll:return Math.max(s,8)*Math.max(e,8)/2;case cl:case dl:case fl:case pl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ul:case wr:case ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case yl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case _l:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Dl:case Ll:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Il:case kl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Tr:case Ul:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bm(s){switch(s){case Si:case jd:return{byteLength:1,components:1};case ra:case eu:case ui:return{byteLength:2,components:1};case nh:case sh:return{byteLength:2,components:4};case $i:case ih:case Fi:return{byteLength:4,components:1};case tu:case iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$l}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$l);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Tu(){let s=null,e=!1,t=null,i=null;function n(a,r){i=s.requestAnimationFrame(n),t(a,r)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){s=a}}}function wm(s){const e=new WeakMap;function t(o,l){const h=o.array,c=o.usage,d=h.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){const c=l.array,d=l.updateRanges;if(s.bindBuffer(h,o),d.length===0)s.bufferSubData(h,0,c);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const v=d[f];s.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:n,remove:a,update:r}}var Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$m=`#define PI 3.141592653589793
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
} // validated`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gg=`#ifdef USE_ENVMAP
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
#endif`,vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_g=`PhysicalMaterial material;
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
#endif`,xg=`uniform sampler2D dfgLUT;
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
}`,bg=`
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
#endif`,wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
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
#endif`,zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h1=`float getShadowMask() {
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
}`,c1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d1=`#ifdef USE_SKINNING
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
#endif`,u1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f1=`#ifdef USE_SKINNING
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
#endif`,p1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,y1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const w1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T1=`uniform sampler2D t2D;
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`uniform float backgroundBlurriness;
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`#include <common>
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
}`,D1=`#if DEPTH_PACKING == 3200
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
}`,L1=`#define DISTANCE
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
}`,I1=`#define DISTANCE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`uniform float scale;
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
}`,F1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,O1=`uniform vec3 diffuse;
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
}`,G1=`#define LAMBERT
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
}`,z1=`#define LAMBERT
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
}`,H1=`#define MATCAP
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
}`,W1=`#define MATCAP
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
}`,V1=`#define NORMAL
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
}`,X1=`#define NORMAL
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
}`,Y1=`#define PHONG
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
}`,q1=`#define PHONG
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
}`,$1=`#define STANDARD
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
}`,K1=`#define STANDARD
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
}`,Z1=`#define TOON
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
}`,J1=`#define TOON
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
}`,Q1=`uniform float size;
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
}`,j1=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,iv=`uniform float rotation;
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
}`,nv=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Tm,alphahash_pars_fragment:Em,alphamap_fragment:Am,alphamap_pars_fragment:Cm,alphatest_fragment:Rm,alphatest_pars_fragment:Pm,aomap_fragment:Dm,aomap_pars_fragment:Lm,batching_pars_vertex:Im,batching_vertex:km,begin_vertex:Um,beginnormal_vertex:Nm,bsdfs:Fm,iridescence_fragment:Bm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Gm,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Wm,color_fragment:Vm,color_pars_fragment:Xm,color_pars_vertex:Ym,color_vertex:qm,common:$m,defaultnormal_vertex:Km,displacementmap_pars_vertex:Zm,displacementmap_vertex:Jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:jm,colorspace_fragment:eg,colorspace_pars_fragment:tg,envmap_fragment:ig,envmap_common_pars_fragment:ng,envmap_pars_fragment:sg,envmap_pars_vertex:ag,envmap_physical_pars_fragment:gg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:lg,fog_fragment:hg,fog_pars_fragment:cg,gradientmap_pars_fragment:dg,lightmap_pars_fragment:ug,lights_lambert_fragment:fg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:vg,lights_toon_pars_fragment:Mg,lights_phong_fragment:yg,lights_phong_pars_fragment:Sg,lights_physical_fragment:_g,lights_physical_pars_fragment:xg,lights_fragment_begin:bg,lights_fragment_maps:wg,lights_fragment_end:Tg,lightprobes_pars_fragment:Eg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Pg,map_fragment:Dg,map_pars_fragment:Lg,map_particle_fragment:Ig,map_particle_pars_fragment:kg,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Ng,morphinstance_vertex:Fg,morphcolor_vertex:Bg,morphnormal_vertex:Og,morphtarget_pars_vertex:Gg,morphtarget_vertex:zg,normal_fragment_begin:Hg,normal_fragment_maps:Wg,normal_pars_fragment:Vg,normal_pars_vertex:Xg,normal_vertex:Yg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Jg,opaque_fragment:Qg,packing:jg,premultiplied_alpha_fragment:e1,project_vertex:t1,dithering_fragment:i1,dithering_pars_fragment:n1,roughnessmap_fragment:s1,roughnessmap_pars_fragment:a1,shadowmap_pars_fragment:r1,shadowmap_pars_vertex:o1,shadowmap_vertex:l1,shadowmask_pars_fragment:h1,skinbase_vertex:c1,skinning_pars_vertex:d1,skinning_vertex:u1,skinnormal_vertex:f1,specularmap_fragment:p1,specularmap_pars_fragment:m1,tonemapping_fragment:g1,tonemapping_pars_fragment:v1,transmission_fragment:M1,transmission_pars_fragment:y1,uv_pars_fragment:S1,uv_pars_vertex:_1,uv_vertex:x1,worldpos_vertex:b1,background_vert:w1,background_frag:T1,backgroundCube_vert:E1,backgroundCube_frag:A1,cube_vert:C1,cube_frag:R1,depth_vert:P1,depth_frag:D1,distance_vert:L1,distance_frag:I1,equirect_vert:k1,equirect_frag:U1,linedashed_vert:N1,linedashed_frag:F1,meshbasic_vert:B1,meshbasic_frag:O1,meshlambert_vert:G1,meshlambert_frag:z1,meshmatcap_vert:H1,meshmatcap_frag:W1,meshnormal_vert:V1,meshnormal_frag:X1,meshphong_vert:Y1,meshphong_frag:q1,meshphysical_vert:$1,meshphysical_frag:K1,meshtoon_vert:Z1,meshtoon_frag:J1,points_vert:Q1,points_frag:j1,shadow_vert:ev,shadow_frag:tv,sprite_vert:iv,sprite_frag:nv},ye={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Wi={basic:{uniforms:ai([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:ai([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:ai([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:ai([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:ai([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new pe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:ai([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:ai([ye.points,ye.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:ai([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:ai([ye.common,ye.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:ai([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:ai([ye.sprite,ye.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:ai([ye.common,ye.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:ai([ye.lights,ye.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Wi.physical={uniforms:ai([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Ya={r:0,b:0,g:0},sv=new lt,Eu=new Ge;Eu.set(-1,0,0,0,1,0,0,0,1);function av(s,e,t,i,n,a){const r=new pe(0);let o=n===!0?0:1,l,h,c=null,d=0,u=null;function f(M){let _=M.isScene===!0?M.background:null;if(_&&_.isTexture){const S=M.backgroundBlurriness>0;_=e.get(_,S)}return _}function p(M){let _=!1;const S=f(M);S===null?m(r,o):S&&S.isColor&&(m(S,1),_=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(M,_){const S=f(_);S&&S.isCubeTexture?(h===void 0&&(h=new Pe(new Pi(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:As(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=S,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(_.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Eu),h.material.toneMapped=Ke.getTransfer(S.colorSpace)!==st,(c!==S||d!==S.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,c=S,d=S.version,u=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Pe(new qt(2,2),new Wt({name:"BackgroundMaterial",uniforms:As(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(S.colorSpace)!==st,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||d!==S.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,c=S,d=S.version,u=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,_){M.getRGB(Ya,_u(s)),t.buffers.color.setClear(Ya.r,Ya.g,Ya.b,_,a)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(M,_=1){r.set(M),o=_,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(r,o)},render:p,addToRenderList:v,dispose:g}}function rv(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let a=n,r=!1;function o(D,I,B,L,O){let C=!1;const k=d(D,L,B,I);a!==k&&(a=k,h(a.object)),C=f(D,L,B,O),C&&p(D,L,B,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(C||r)&&(r=!1,S(D,I,B,L),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return s.createVertexArray()}function h(D){return s.bindVertexArray(D)}function c(D){return s.deleteVertexArray(D)}function d(D,I,B,L){const O=L.wireframe===!0;let C=i[I.id];C===void 0&&(C={},i[I.id]=C);const k=D.isInstancedMesh===!0?D.id:0;let z=C[k];z===void 0&&(z={},C[k]=z);let N=z[B.id];N===void 0&&(N={},z[B.id]=N);let X=N[O];return X===void 0&&(X=u(l()),N[O]=X),X}function u(D){const I=[],B=[],L=[];for(let O=0;O<t;O++)I[O]=0,B[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:L,object:D,attributes:{},index:null}}function f(D,I,B,L){const O=a.attributes,C=I.attributes;let k=0;const z=B.getAttributes();for(const N in z)if(z[N].location>=0){const Z=O[N];let re=C[N];if(re===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),Z===void 0||Z.attribute!==re||re&&Z.data!==re.data)return!0;k++}return a.attributesNum!==k||a.index!==L}function p(D,I,B,L){const O={},C=I.attributes;let k=0;const z=B.getAttributes();for(const N in z)if(z[N].location>=0){let Z=C[N];Z===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor));const re={};re.attribute=Z,Z&&Z.data&&(re.data=Z.data),O[N]=re,k++}a.attributes=O,a.attributesNum=k,a.index=L}function v(){const D=a.newAttributes;for(let I=0,B=D.length;I<B;I++)D[I]=0}function m(D){g(D,0)}function g(D,I){const B=a.newAttributes,L=a.enabledAttributes,O=a.attributeDivisors;B[D]=1,L[D]===0&&(s.enableVertexAttribArray(D),L[D]=1),O[D]!==I&&(s.vertexAttribDivisor(D,I),O[D]=I)}function M(){const D=a.newAttributes,I=a.enabledAttributes;for(let B=0,L=I.length;B<L;B++)I[B]!==D[B]&&(s.disableVertexAttribArray(B),I[B]=0)}function _(D,I,B,L,O,C,k){k===!0?s.vertexAttribIPointer(D,I,B,O,C):s.vertexAttribPointer(D,I,B,L,O,C)}function S(D,I,B,L){v();const O=L.attributes,C=B.getAttributes(),k=I.defaultAttributeValues;for(const z in C){const N=C[z];if(N.location>=0){let X=O[z];if(X===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),X!==void 0){const Z=X.normalized,re=X.itemSize,xe=e.get(X);if(xe===void 0)continue;const $=xe.buffer,ie=xe.type,_e=xe.bytesPerElement,Ae=ie===s.INT||ie===s.UNSIGNED_INT||X.gpuType===ih;if(X.isInterleavedBufferAttribute){const me=X.data,Ue=me.isInterleavedBuffer===!0?me.stride:me.itemSize,mt=X.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let ke=0;ke<N.locationSize;ke++)g(N.location+ke,me.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ke=0;ke<N.locationSize;ke++)m(N.location+ke);s.bindBuffer(s.ARRAY_BUFFER,$);for(let ke=0;ke<N.locationSize;ke++)_(N.location+ke,re/N.locationSize,ie,Z,Ue*_e,(mt+re/N.locationSize*ke)*_e,Ae)}else{if(X.isInstancedBufferAttribute){for(let me=0;me<N.locationSize;me++)g(N.location+me,X.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let me=0;me<N.locationSize;me++)m(N.location+me);s.bindBuffer(s.ARRAY_BUFFER,$);for(let me=0;me<N.locationSize;me++)_(N.location+me,re/N.locationSize,ie,Z,re*_e,re/N.locationSize*me*_e,Ae)}}else if(k!==void 0){const Z=k[z];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(N.location,Z);break;case 3:s.vertexAttrib3fv(N.location,Z);break;case 4:s.vertexAttrib4fv(N.location,Z);break;default:s.vertexAttrib1fv(N.location,Z)}}}}M()}function w(){R();for(const D in i){const I=i[D];for(const B in I){const L=I[B];for(const O in L){const C=L[O];for(const k in C)c(C[k].object),delete C[k];delete L[O]}}delete i[D]}}function A(D){if(i[D.id]===void 0)return;const I=i[D.id];for(const B in I){const L=I[B];for(const O in L){const C=L[O];for(const k in C)c(C[k].object),delete C[k];delete L[O]}}delete i[D.id]}function y(D){for(const I in i){const B=i[I];for(const L in B){const O=B[L];if(O[D.id]===void 0)continue;const C=O[D.id];for(const k in C)c(C[k].object),delete C[k];delete O[D.id]}}}function b(D){for(const I in i){const B=i[I],L=D.isInstancedMesh===!0?D.id:0,O=B[L];if(O!==void 0){for(const C in O){const k=O[C];for(const z in k)c(k[z].object),delete k[z];delete O[C]}delete B[L],Object.keys(B).length===0&&delete i[I]}}}function R(){x(),r=!0,a!==n&&(a=n,h(a.object))}function x(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:x,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function ov(s,e,t){let i;function n(l){i=l}function a(l,h){s.drawArrays(i,l,h),t.update(h,i,1)}function r(l,h,c){c!==0&&(s.drawArraysInstanced(i,l,h,c),t.update(h,i,c))}function o(l,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let u=0;for(let f=0;f<c;f++)u+=h[f];t.update(u,i,1)}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function lv(s,e,t,i){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(y){return!(y!==Ri&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){const b=y===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Si&&y!==Fi&&!b&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const c=l(h);c!==h&&(Ne("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:S,maxSamples:w,samples:A}}function hv(s){const e=this;let t=null,i=0,n=!1,a=!1;const r=new sn,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){t=c(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!n||p===null||p.length===0||a&&!m)a?c(null):h();else{const M=a?0:i,_=M*4;let S=g.clippingState||null;l.value=S,S=c(p,u,_,f);for(let w=0;w!==_;++w)S[w]=t[w];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,u,f,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=f+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,S=f;_!==v;++_,S+=4)r.copy(d[_]).applyMatrix4(M,o),r.normal.toArray(m,S),m[S+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class Sh extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Mu(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Pi(5,5,5),a=new Wt({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:Xn});a.uniforms.tEquirect.value=t;const r=new Pe(n,a),o=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Ht),new Nl(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,n);e.setRenderTarget(a)}}const Dc=256,cv=3,dv=20,Au=256,Cu=16,uv=3,fv=new H,pv=new pe;class da{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Nl(1,10,null),this._boxMesh=new Pe(new Pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,a={}){const{size:r=256,position:o=fv}=a,l=this._renderer;this._setSize(r);const h=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(pv));const m=new Nl(i,n,c);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dc,hu(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===aa?this._setSize(e.image.length===0?Dc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Lc(e,!1,!1),i=Math.log2(e)-cv;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const n=this._boxMesh,a=this._cubeCamera;n.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===bs||e.mapping===aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ic()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mv(),this._integrationMaterial=gv());const t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Cu);for(let r=0;r<=i;r++){const o=da.lodToRoughness(r,i);if(r>i-uv)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Au*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vv());const i=this._blurMaterial,n=i.uniforms,a=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=a.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(a,0,i)}}function Lc(s,e,t){return new Sh(s,{minFilter:Ci,generateMipmaps:e,type:ui,colorSpace:Ar,depthBuffer:t})}function Ma(s,e,t){return new Wt({name:s,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:ri,blending:Xn,depthTest:!1,depthWrite:!1})}function mv(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Au}u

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
	`)}function gv(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cu}},`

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
	`)}function vv(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dv}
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
	`)}function Ic(){return Ma("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kc(){return Ma("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mv(s){let e=new WeakMap,t=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===lo||f===ho)if(e.has(u)){const p=e.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new Sh(p.height);return v.fromEquirectangularTexture(s,u),e.set(u,v),u.addEventListener("dispose",h),o(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===lo||f===ho,v=f===bs||f===aa;if(p||v){let m=t.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new da(s)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const M=u.image;return p&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new da(s)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",c),m.texture):null}}}return u}function o(u,f){return f===lo?u.mapping=bs:f===ho&&(u.mapping=aa),u}function l(u){let f=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function yv(s){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&mr("WebGLRenderer: "+i+" extension not supported."),n}}}function Sv(s,e,t,i){const n={},a=new WeakMap,r=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],r.unregister(p);const v=a.get(p);v&&(e.remove(v),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function h(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function c(p){const v=p.attributes;for(const m in v)e.update(v[m],s.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const M=v!==null?v.array.length:m.array.length/3-1,_=m.count>=65535?gu:mu,S=new _(Math.ceil(M/3)*6,1),w=S.array;if(v!==null){const y=v.array;g=v.version;for(let b=0,R=0;b<M;b+=3){const x=y[b+0],D=y[b+1],I=y[b+2];w[R++]=x,w[R++]=D,w[R++]=D,w[R++]=I,w[R++]=I,w[R++]=x}}else{g=m.version;for(let y=0,b=0;y<M;y+=3){const R=y+0,x=y+1,D=y+2;w[b++]=R,w[b++]=x,w[b++]=x,w[b++]=D,w[b++]=D,w[b++]=R}}S.version=g;const A=a.get(p);A&&e.remove(A),a.set(p,S)}function u(p){const v=a.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return a.get(p)}function f(){for(const p in n){const v=n[p].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:u,dispose:f}}function _v(s,e,t){let i;function n(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){s.drawElements(i,u,a,d*r),t.update(u,i,1)}function h(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,a,d*r,f),t.update(u,i,f))}function c(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];t.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function xv(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=o*(a/3);break;case s.LINES:t.lines+=o*(a/2);break;case s.LINE_STRIP:t.lines+=o*(a-1);break;case s.LINE_LOOP:t.lines+=o*a;break;case s.POINTS:t.points+=o*a;break;default:tt("WebGLInfo: Unknown draw mode:",r);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function bv(s,e,t){const i=new WeakMap,n=new bt;function a(r,o,l){const h=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let x=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let S=0;p===!0&&(S=1),v===!0&&(S=2),m===!0&&(S=3);let w=o.attributes.position.count*S,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const y=new Float32Array(w*A*4*d),b=new uu(y,w,A,d);b.type=Fi,b.needsUpdate=!0;const R=S*4;for(let D=0;D<d;D++){const I=g[D],B=M[D],L=_[D],O=w*A*4*D;for(let C=0;C<I.count;C++){const k=C*R;p===!0&&(n.fromBufferAttribute(I,C),y[O+k+0]=n.x,y[O+k+1]=n.y,y[O+k+2]=n.z,y[O+k+3]=0),v===!0&&(n.fromBufferAttribute(B,C),y[O+k+4]=n.x,y[O+k+5]=n.y,y[O+k+6]=n.z,y[O+k+7]=0),m===!0&&(n.fromBufferAttribute(L,C),y[O+k+8]=n.x,y[O+k+9]=n.y,y[O+k+10]=n.z,y[O+k+11]=L.itemSize===4?n.w:1)}}u={count:d,texture:b,size:new Ie(w,A)},i.set(o,u),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let p=0;for(let m=0;m<h.length;m++)p+=h[m];const v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function wv(s,e,t,i,n){let a=new WeakMap;function r(h){const c=n.render.frame,d=h.geometry,u=e.get(h,d);if(a.get(u)!==c&&(e.update(u),a.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),a.get(h)!==c&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,c))),h.isSkinnedMesh){const f=h.skeleton;a.get(f)!==c&&(f.update(),a.set(f,c))}return u}function o(){a=new WeakMap}function l(h){const c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Tv={[Zl]:"LINEAR_TONE_MAPPING",[Jl]:"REINHARD_TONE_MAPPING",[Ql]:"CINEON_TONE_MAPPING",[Xr]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[th]:"NEUTRAL_TONE_MAPPING",[jl]:"CUSTOM_TONE_MAPPING"};function Ev(s,e,t,i,n,a){const r=new fi(e,t,{type:s,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,h=null;const c=new Ut;c.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new je([0,2,0,0,2,0],2));const d=new xu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Pe(c,d),f=new yh(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,M=null,_=[],S=!1;this.setSize=function(w,A){r.setSize(w,A),o!==null&&o.setSize(w,A),l!==null&&l.setSize(w,A);for(let y=0;y<_.length;y++){const b=_[y];b.setSize&&b.setSize(w,A)}},this.setEffects=function(w){_=w,S=_.length>0&&_[0].isRenderPass===!0;const A=r.width,y=r.height;_.length>0&&o===null&&(o=new fi(A,y,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new fi(A,y,{type:ui,depthBuffer:!1,stencilBuffer:!1}));const b=n===!0&&_.some(R=>R.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&h===null&&(h=new Es(A,y),a===!0&&(h.format=En,h.type=Ts)),r.dispose(),r.depthTexture=b?h:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let R=0;R<_.length;R++){const x=_[R];x.setSize&&x.setSize(A,y),b&&x.needsDepthTexture===!0&&x.setDepthTexture&&x.setDepthTexture(h)}},this.begin=function(w,A){if(m||w.toneMapping===cn&&_.length===0)return!1;if(M=A,A!==null){const y=A.width,b=A.height;(r.width!==y||r.height!==b)&&this.setSize(y,b)}return S===!1&&w.setRenderTarget(r),g=w.toneMapping,w.toneMapping=cn,!0},this.hasRenderPass=function(){return S},this.end=function(w,A){w.toneMapping=g,m=!0;let y=r,b=o;for(let R=0;R<_.length;R++){const x=_[R];x.enabled!==!1&&(x.render(w,b,y,A),x.needsSwap!==!1&&(y=b,b=b===o?l:o))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,d.defines={},Ke.getTransfer(p)===st&&(d.defines.SRGB_TRANSFER="");const R=Tv[v];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(M),w.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const Ru=new Vt,Pu=new Es(1,1),Du=new yu(1),Lu=new uu,Iu=new V0,ku=new Mu,Uc=[],Nc=[],Fc=new Float32Array(16),Bc=new Float32Array(9),Oc=new Float32Array(4);function Ls(s,e,t){const i=s[0];if(i<=0||i>0)return s;const n=e*t;let a=Uc[n];if(a===void 0&&(a=new Float32Array(n),Uc[n]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,s[r].toArray(a,o)}return a}function Nt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Ft(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Yr(s,e){let t=Nc[e];t===void 0&&(t=new Int32Array(e),Nc[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Av(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Cv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2fv(this.addr,e),Ft(t,e)}}function Rv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;s.uniform3fv(this.addr,e),Ft(t,e)}}function Pv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4fv(this.addr,e),Ft(t,e)}}function Dv(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Oc.set(i),s.uniformMatrix2fv(this.addr,!1,Oc),Ft(t,i)}}function Lv(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Bc.set(i),s.uniformMatrix3fv(this.addr,!1,Bc),Ft(t,i)}}function Iv(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,i))return;Fc.set(i),s.uniformMatrix4fv(this.addr,!1,Fc),Ft(t,i)}}function kv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Uv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2iv(this.addr,e),Ft(t,e)}}function Nv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3iv(this.addr,e),Ft(t,e)}}function Fv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4iv(this.addr,e),Ft(t,e)}}function Bv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ov(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2uiv(this.addr,e),Ft(t,e)}}function Gv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3uiv(this.addr,e),Ft(t,e)}}function zv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4uiv(this.addr,e),Ft(t,e)}}function qr(s){return s.version===0&&(s.compareFunction=ou,s.needsUpdate=!0),s}function Hv(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?a=qr(Pu):a=Ru,t.setTexture2D(e||a,n)}function Wv(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Iu,n)}function Vv(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=qr(Du):a=ku,t.setTextureCube(e||a,n)}function Xv(s,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Lu,n)}function Yv(s){switch(s){case 5126:return Av;case 35664:return Cv;case 35665:return Rv;case 35666:return Pv;case 35674:return Dv;case 35675:return Lv;case 35676:return Iv;case 5124:case 35670:return kv;case 35667:case 35671:return Uv;case 35668:case 35672:return Nv;case 35669:case 35673:return Fv;case 5125:return Bv;case 36294:return Ov;case 36295:return Gv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Xv}}function qv(s,e){s.uniform1fv(this.addr,e)}function $v(s,e){const t=Ls(e,this.size,2);s.uniform2fv(this.addr,t)}function Kv(s,e){const t=Ls(e,this.size,3);s.uniform3fv(this.addr,t)}function Zv(s,e){const t=Ls(e,this.size,4);s.uniform4fv(this.addr,t)}function Jv(s,e){const t=Ls(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Qv(s,e){const t=Ls(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function jv(s,e){const t=Ls(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function eM(s,e){s.uniform1iv(this.addr,e)}function tM(s,e){s.uniform2iv(this.addr,e)}function iM(s,e){s.uniform3iv(this.addr,e)}function nM(s,e){s.uniform4iv(this.addr,e)}function sM(s,e){s.uniform1uiv(this.addr,e)}function aM(s,e){s.uniform2uiv(this.addr,e)}function rM(s,e){s.uniform3uiv(this.addr,e)}function oM(s,e){s.uniform4uiv(this.addr,e)}function lM(s,e,t){const i=this.cache,n=e.length,a=Yr(t,n);Nt(i,a)||(s.uniform1iv(this.addr,a),Ft(i,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=qr(Pu):r=Ru;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||r,a[o])}function hM(s,e,t){const i=this.cache,n=e.length,a=Yr(t,n);Nt(i,a)||(s.uniform1iv(this.addr,a),Ft(i,a));for(let r=0;r!==n;++r)t.setTexture3D(e[r]||Iu,a[r])}function cM(s,e,t){const i=this.cache,n=e.length,a=Yr(t,n);Nt(i,a)||(s.uniform1iv(this.addr,a),Ft(i,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=qr(Du):r=ku;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||r,a[o])}function dM(s,e,t){const i=this.cache,n=e.length,a=Yr(t,n);Nt(i,a)||(s.uniform1iv(this.addr,a),Ft(i,a));for(let r=0;r!==n;++r)t.setTexture2DArray(e[r]||Lu,a[r])}function uM(s){switch(s){case 5126:return qv;case 35664:return $v;case 35665:return Kv;case 35666:return Zv;case 35674:return Jv;case 35675:return Qv;case 35676:return jv;case 5124:case 35670:return eM;case 35667:case 35671:return tM;case 35668:case 35672:return iM;case 35669:case 35673:return nM;case 5125:return sM;case 36294:return aM;case 36295:return rM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return dM}}class fM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Yv(t.type)}}class pM{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uM(t.type)}}class mM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(e,t[o.id],i)}}}const Uo=/(\w+)(\])?(\[|\.)?/g;function Gc(s,e){s.seq.push(e),s.map[e.id]=e}function gM(s,e,t){const i=s.name,n=i.length;for(Uo.lastIndex=0;;){const a=Uo.exec(i),r=Uo.lastIndex;let o=a[1];const l=a[2]==="]",h=a[3];if(l&&(o=o|0),h===void 0||h==="["&&r+2===n){Gc(t,h===void 0?new fM(o,s,e):new pM(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new mM(o),Gc(t,d)),t=d}}}class gr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);gM(o,l,this)}const n=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(r):a.push(r);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,i,n){const a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,a=e.length;n!==a;++n){const r=e[n];r.id in t&&i.push(r)}return i}}function zc(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const vM=37297;let MM=0;function yM(s,e){const t=s.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const Hc=new Ge;function SM(s){Ke._getMatrix(Hc,Ke.workingColorSpace,s);const e=`mat3( ${Hc.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case Cr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Wc(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),a=(s.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+yM(s.getShaderSource(e),o)}else return a}function _M(s,e){const t=SM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const xM={[Zl]:"Linear",[Jl]:"Reinhard",[Ql]:"Cineon",[Xr]:"ACESFilmic",[eh]:"AgX",[th]:"Neutral",[jl]:"Custom"};function bM(s,e){const t=xM[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const qa=new H;function wM(){Ke.getLuminanceCoefficients(qa);const s=qa.x.toFixed(4),e=qa.y.toFixed(4),t=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function EM(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function AM(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(e,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:s.getAttribLocation(e,r),locationSize:o}}return t}function $s(s){return s!==""}function Vc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const CM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(s){return s.replace(CM,RM)}function RM(s,e){const t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bl(t)}const PM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yc(s){return s.replace(PM,DM)}function DM(s,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function qc(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const LM={[cr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function IM(s){return LM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const kM={[aa]:"ENVMAP_MODE_REFRACTION"};function UM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":kM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const NM={[Kl]:"ENVMAP_BLENDING_MULTIPLY",[l0]:"ENVMAP_BLENDING_MIX",[h0]:"ENVMAP_BLENDING_ADD"};function FM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":NM[s.combine]||"ENVMAP_BLENDING_NONE"}function BM(s,e,t,i){const n=s.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=IM(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=UM(t),d=FM(t),u=TM(t),f=EM(a),p=n.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($s).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($s).join(`
`),m.length>0&&(m+=`
`)):(v=[qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),m=[qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cn?"#define TONE_MAPPING":"",t.toneMapping!==cn?We.tonemapping_pars_fragment:"",t.toneMapping!==cn?bM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,_M("linearToOutputTexel",t.outputColorSpace),wM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),r=Bl(r),r=Vc(r,t),r=Xc(r,t),o=Bl(o),o=Vc(o,t),o=Xc(o,t),r=Yc(r),o=Yc(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=g+v+r,_=g+m+o,S=zc(n,n.VERTEX_SHADER,M),w=zc(n,n.FRAGMENT_SHADER,_);n.attachShader(p,S),n.attachShader(p,w),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function A(x){if(s.debug.checkShaderErrors){const D=n.getProgramInfoLog(p)||"",I=n.getShaderInfoLog(S)||"",B=n.getShaderInfoLog(w)||"",L=D.trim(),O=I.trim(),C=B.trim();let k=!0,z=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,S,w);else{const N=Wc(n,S,"vertex"),X=Wc(n,w,"fragment");tt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+L+`
`+N+`
`+X)}else L!==""?Ne("WebGLProgram: Program Info Log:",L):(O===""||C==="")&&(z=!1);z&&(x.diagnostics={runnable:k,programLog:L,vertexShader:{log:O,prefix:v},fragmentShader:{log:C,prefix:m}})}n.deleteShader(S),n.deleteShader(w),y=new gr(n,p),b=AM(n,p)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(p,vM)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=MM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=w,this}let OM=0;class GM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new zM(e),t.set(e,i)),i}}class zM{constructor(e){this.id=OM++,this.code=e,this.usedTimes=0}}function HM(s){return s===qn||s===wr||s===Tr}function WM(s,e,t,i,n,a){const r=new uh,o=new GM,l=new Set,h=[],c=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,b,R,x,D,I){const B=x.fog,L=D.geometry,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?x.environment:null,C=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||O,C),z=u[y.type];let N=i.precision;y.precision!==null&&(N=i.getMaxPrecision(y.precision),N!==y.precision&&Ne("WebGLProgram.getParameters:",y.precision,"not supported, using",N,"instead."));const X=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=X!==void 0?X.length:0;let re=0;L.morphAttributes.position!==void 0&&(re=1),L.morphAttributes.normal!==void 0&&(re=2),L.morphAttributes.color!==void 0&&(re=3);let xe,$,ie,_e;if(z){const Me=Wi[z];xe=Me.vertexShader,$=Me.fragmentShader}else{xe=y.vertexShader,$=y.fragmentShader;const Me=o.getVertexShaderStage(y),rt=o.getFragmentShaderStage(y);o.update(y,Me,rt),ie=Me.id,_e=rt.id}const Ae=s.getRenderTarget(),me=s.state.buffers.depth.getReversed(),Ue=D.isInstancedMesh===!0,mt=D.isBatchedMesh===!0,ke=!!y.map,et=!!y.matcap,at=!!k,Ve=at&&k.isPMREMTexture===!0,It=!!y.aoMap,wt=!!y.lightMap,Xt=!!y.bumpMap&&y.wireframe===!1,gt=!!y.normalMap,pi=!!y.displacementMap,Et=!!y.emissiveMap,oi=!!y.metalnessMap,ti=!!y.roughnessMap,li=y.anisotropy>0,G=y.clearcoat>0,hi=y.diffuseRoughness>0,ut=y.dispersion>0,ot=y.retroreflectivity>0,ue=y.iridescence>0,Mt=y.sheen>0,De=y.transmission>0,Fe=li&&!!y.anisotropyMap,P=G&&!!y.clearcoatMap,T=G&&!!y.clearcoatNormalMap,W=G&&!!y.clearcoatRoughnessMap,ne=hi&&!!y.diffuseRoughnessMap,te=ue&&!!y.iridescenceMap,oe=ue&&!!y.iridescenceThicknessMap,ce=Mt&&!!y.sheenColorMap,Q=Mt&&!!y.sheenRoughnessMap,j=!!y.specularMap,le=!!y.specularColorMap,U=!!y.specularIntensityMap,ee=De&&!!y.transmissionMap,J=De&&!!y.thicknessMap,de=!!y.gradientMap,ae=!!y.alphaMap,he=y.alphaTest>0,Re=!!y.alphaHash,He=!!y.extensions;let se=cn;y.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(se=s.toneMapping);const Le=Ve?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ze={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:xe,fragmentShader:$,defines:y.defines,customVertexShaderID:ie,customFragmentShaderID:_e,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:N,batching:mt,batchingColor:mt&&D._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&D.instanceColor!==null,instancingMorph:Ue&&D.morphTexture!==null,outputColorSpace:Ae===null?s.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ke,matcap:et,envMap:at,envMapMode:at&&k.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?Le.length-1:null,envMapSize:Ve?Le[0].width:null,aoMap:It,lightMap:wt,bumpMap:Xt,normalMap:gt,displacementMap:pi,emissiveMap:Et,normalMapObjectSpace:gt&&y.normalMapType===u0,normalMapTangentSpace:gt&&y.normalMapType===Er,packedNormalMap:gt&&y.normalMapType===Er&&HM(y.normalMap.format),metalnessMap:oi,roughnessMap:ti,anisotropy:li,anisotropyMap:Fe,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:hi,diffuseRoughnessMap:ne,dispersion:ut,retroreflection:ot,iridescence:ue,iridescenceMap:te,iridescenceThicknessMap:oe,sheen:Mt,sheenColorMap:ce,sheenRoughnessMap:Q,specularMap:j,specularColorMap:le,specularIntensityMap:U,transmission:De,transmissionMap:ee,thicknessMap:J,gradientMap:de,opaque:y.transparent===!1&&y.blending===Zs&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:he,alphaHash:Re,combine:y.combine,mapUv:ke&&f(y.map.channel),aoMapUv:It&&f(y.aoMap.channel),lightMapUv:wt&&f(y.lightMap.channel),bumpMapUv:Xt&&f(y.bumpMap.channel),normalMapUv:gt&&f(y.normalMap.channel),displacementMapUv:pi&&f(y.displacementMap.channel),emissiveMapUv:Et&&f(y.emissiveMap.channel),metalnessMapUv:oi&&f(y.metalnessMap.channel),roughnessMapUv:ti&&f(y.roughnessMap.channel),anisotropyMapUv:Fe&&f(y.anisotropyMap.channel),clearcoatMapUv:P&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:le&&f(y.specularColorMap.channel),specularIntensityMapUv:U&&f(y.specularIntensityMap.channel),transmissionMapUv:ee&&f(y.transmissionMap.channel),thicknessMapUv:J&&f(y.thicknessMap.channel),alphaMapUv:ae&&f(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(gt||li),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(ke||ae),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&gt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:re,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(Me=>Me.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:se,decodeVideoTexture:ke&&y.map.isVideoTexture===!0&&Ke.getTransfer(y.map.colorSpace)===st,decodeVideoTextureEmissive:Et&&y.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(y.emissiveMap.colorSpace)===st,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===kt,flipSided:y.side===ri,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:He&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&y.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function v(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)b.push(R),b.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(m(b,y),g(b,y),b.push(s.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function M(y){const b=u[y.type];let R;if(b){const x=Wi[b];R=ca.clone(x.uniforms)}else R=y.uniforms;return R}function _(y,b){let R=c.get(b);return R!==void 0?++R.usedTimes:(R=new BM(s,b,y,n),h.push(R),c.set(b,R)),R}function S(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),c.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:M,acquireProgram:_,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:A}}function VM(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:a}}function XM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function $c(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Kc(){const s=[];let e=0;const t=[],i=[],n=[];function a(){e=0,t.length=0,i.length=0,n.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,m,g){let M=s[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:p,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},s[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=p,M.materialVariant=r(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=m,M.group=g),e++,M}function l(u,f,p,v,m,g,M){M.reversedDepth===!0&&(m=-m);const _=o(u,f,p,v,m,g);p.transmission>0?i.push(_):p.transparent===!0?n.push(_):t.push(_)}function h(u,f,p,v,m,g){const M=o(u,f,p,v,m,g);p.transmission>0?i.unshift(M):p.transparent===!0?n.unshift(M):t.unshift(M)}function c(u,f){t.length>1&&t.sort(u||XM),i.length>1&&i.sort(f||$c),n.length>1&&n.sort(f||$c)}function d(){for(let u=e,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:a,push:l,unshift:h,finish:d,sort:c}}function YM(){let s=new WeakMap;function e(i,n){const a=s.get(i);let r;return a===void 0?(r=new Kc,s.set(i,[r])):n>=a.length?(r=new Kc,a.push(r)):r=a[n],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function qM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new pe};break;case"SpotLight":t={position:new H,direction:new H,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new H,halfWidth:new H,halfHeight:new H};break}return s[e.id]=t,t}}}function $M(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let KM=0;function ZM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function JM(s){const e=new qM,t=$M(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new H);const n=new H,a=new lt,r=new lt;function o(h){let c=0,d=0,u=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,M=0,_=0,S=0,w=0,A=0,y=0,b=0,R=0,x=0;h.sort(ZM);for(let I=0,B=h.length;I<B;I++){const L=h[I],O=L.color,C=L.intensity,k=L.distance;let z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===qn?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=O.r*C,d+=O.g*C,u+=O.b*C;else if(L.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(L.sh.coefficients[N],C);x++}else if(L.isSunLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,Z=t.get(L);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=Z,i.sunShadowMap[p]=z;const re=X.getViewportCount();for(let xe=0;xe<re;xe++)i.sunShadowMatrix[v+xe]=X.getMatrix(xe),i.sunShadowCascade[v+xe]=X._cascadeData[xe];v+=re,p++}i.sun[f]=N,f++}else if(L.isDirectionalLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const X=L.shadow,Z=t.get(L);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=L.shadow.matrix,w++}i.directional[m]=N,m++}else if(L.isSpotLight){const N=e.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(O).multiplyScalar(C),N.distance=k,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,i.spot[M]=N;const X=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,X.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[M]=X.matrix,L.castShadow){const Z=t.get(L);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,i.spotShadow[M]=Z,i.spotShadowMap[M]=z,y++}M++}else if(L.isRectAreaLight){const N=e.get(L);N.color.copy(O).multiplyScalar(C),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=N,_++}else if(L.isPointLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){const X=L.shadow,Z=t.get(L);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=L.shadow.matrix,A++}i.point[g]=N,g++}else if(L.isHemisphereLight){const N=e.get(L);N.skyColor.copy(L.color).multiplyScalar(C),N.groundColor.copy(L.groundColor).multiplyScalar(C),i.hemi[S]=N,S++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;const D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==M||D.rectAreaLength!==_||D.hemiLength!==S||D.numSunShadows!==p||D.numDirectionalShadows!==w||D.numPointShadows!==A||D.numSpotShadows!==y||D.numSpotMaps!==b||D.numLightProbes!==x)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=_,i.point.length=g,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=x,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=M,D.rectAreaLength=_,D.hemiLength=S,D.numSunShadows=p,D.numDirectionalShadows=w,D.numPointShadows=A,D.numSpotShadows=y,D.numSpotMaps=b,D.numLightProbes=x,i.version=KM++)}function l(h,c){let d=0,u=0,f=0,p=0,v=0,m=0;const g=c.matrixWorldInverse;for(let M=0,_=h.length;M<_;M++){const S=h[M];if(S.isSunLight){const w=i.sun[d];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),d++}else if(S.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),u++}else if(S.isSpotLight){const w=i.spot[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),p++}else if(S.isRectAreaLight){const w=i.rectArea[v];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),r.identity(),a.copy(S.matrixWorld),a.premultiply(g),r.extractRotation(a),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),v++}else if(S.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const w=i.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Zc(s){const e=new JM(s),t=[],i=[],n=[];function a(d){c.camera=d,t.length=0,i.length=0,n.length=0}function r(d){d.isLightProbeGrid?n.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:l,setupLightsView:h,pushLight:r,pushShadow:o}}function QM(s){let e=new WeakMap;function t(n,a=0){const r=e.get(n);let o;return r===void 0?(o=new Zc(s),e.set(n,[o])):a>=r.length?(o=new Zc(s),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const jM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ey=`uniform sampler2D shadow_pass;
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
}`,ty=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],iy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Jc=new lt,Xs=new H,No=new H;function ny(s,e,t){let i=new ha;const n=new Ie,a=new Ie,r=new bt,o=new fm,l=new pm,h={},c=t.maxTextureSize,d={[Yn]:ri,[ri]:Yn,[kt]:kt},u=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:jM,fragmentShader:ey}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new Ut;p.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Pe(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let g=this.type;this.render=function(A,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Wp&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);const R=s.getRenderTarget(),x=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Xn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const B=g!==this.type;B&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=A.length;L<O;L++){const C=A[L],k=C.shadow;if(k===void 0){Ne("WebGLShadowMap:",C,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);const z=k.getFrameExtents();n.multiply(z),a.copy(k.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(a.x=Math.floor(c/z.x),n.x=a.x*z.x,k.mapSize.x=a.x),n.y>c&&(a.y=Math.floor(c/z.y),n.y=a.y*z.y,k.mapSize.y=a.y));const N=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=N,k.map===null||B===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===qs){if(C.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new fi(n.x,n.y,{format:qn,type:ui,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),k.map.texture.name=C.name+".shadowMap",k.map.depthTexture=new Es(n.x,n.y,Fi),k.map.depthTexture.name=C.name+".shadowMapDepth",k.map.depthTexture.format=An,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$t,k.map.depthTexture.magFilter=$t}else C.isPointLight?(k.map=new Sh(n.x),k.map.depthTexture=new yu(n.x,$i)):(k.map=new fi(n.x,n.y),k.map.depthTexture=new Es(n.x,n.y,$i)),k.map.depthTexture.name=C.name+".shadowMap",k.map.depthTexture.format=An,this.type===cr?(k.map.depthTexture.compareFunction=N?ru:au,k.map.depthTexture.minFilter=Ht,k.map.depthTexture.magFilter=Ht):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$t,k.map.depthTexture.magFilter=$t);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);const X=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();C.isPointLight!==!0&&k.updateMatrices(C,b);const Z=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let re=0;re<X;re++){const xe=k.getCamera(re);if(C.isPointLight){const $=k.camera,ie=k.matrix,_e=C.distance||$.far;_e!==$.far&&($.far=_e,$.updateProjectionMatrix()),Xs.setFromMatrixPosition(C.matrixWorld),$.position.copy(Xs),No.copy($.position),No.add(ty[re]),$.up.copy(iy[re]),$.lookAt(No),$.updateMatrixWorld(),ie.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Jc.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Jc,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,re),s.clear();else{re===0&&(s.setRenderTarget(k.map),s.clear());const $=k.getViewport(re);r.set(a.x*$.x,a.y*$.y,a.x*$.z,a.y*$.w),I.viewport(r)}i=k.getFrustum(re),S(y,b,xe,C,Z,this.type)}k.isPointLightShadow!==!0&&this.type===qs&&M(k,b),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,x,D)};function M(A,y){const b=e.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new fi(n.x,n.y,{format:qn,type:ui}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(y,null,b,u,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(y,null,b,f,v,null)}function _(A,y,b,R){let x=null;const D=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)x=D;else if(x=b.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const I=x.uuid,B=y.uuid;let L=h[I];L===void 0&&(L={},h[I]=L);let O=L[B];O===void 0&&(O=x.clone(),L[B]=O,y.addEventListener("dispose",w)),x=O}if(x.visible=y.visible,x.wireframe=y.wireframe,R===qs?x.side=y.shadowSide!==null?y.shadowSide:y.side:x.side=y.shadowSide!==null?y.shadowSide:d[y.side],x.alphaMap=y.alphaMap,x.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,x.map=y.map,x.clipShadows=y.clipShadows,x.clippingPlanes=y.clippingPlanes,x.clipIntersection=y.clipIntersection,x.displacementMap=y.displacementMap,x.displacementScale=y.displacementScale,x.displacementBias=y.displacementBias,x.wireframeLinewidth=y.wireframeLinewidth,x.linewidth=y.linewidth,b.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const I=s.properties.get(x);I.light=b}return x}function S(A,y,b,R,x,D){if(A.visible===!1)return;if(A.layers.test(x)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===qs)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);const L=e.update(A),O=A.material;if(Array.isArray(O)){const C=L.groups;for(let k=0,z=C.length;k<z;k++){const N=C[k],X=O[N.materialIndex];if(X&&X.visible){const Z=_(A,X,R,D);A.onBeforeShadow(s,A,y,b,L,Z,N),s.renderBufferDirect(b,null,L,Z,A,N),A.onAfterShadow(s,A,y,b,L,Z,N)}}}else if(O.visible){const C=_(A,O,R,D);A.onBeforeShadow(s,A,y,b,L,C,null),s.renderBufferDirect(b,null,L,C,A,null),A.onAfterShadow(s,A,y,b,L,C,null)}}const B=A.children;for(let L=0,O=B.length;L<O;L++)S(B[L],y,b,R,x,D)}function w(A){A.target.removeEventListener("dispose",w);for(const b in h){const R=h[b],x=A.target.uuid;x in R&&(R[x].dispose(),delete R[x])}}}function sy(s,e){function t(){let U=!1;const ee=new bt;let J=null;const de=new bt(0,0,0,0);return{setMask:function(ae){J!==ae&&!U&&(s.colorMask(ae,ae,ae,ae),J=ae)},setLocked:function(ae){U=ae},setClear:function(ae,he,Re,He,se){se===!0&&(ae*=He,he*=He,Re*=He),ee.set(ae,he,Re,He),de.equals(ee)===!1&&(s.clearColor(ae,he,Re,He),de.copy(ee))},reset:function(){U=!1,J=null,de.set(-1,0,0,0)}}}function i(){let U=!1,ee=!1,J=null,de=null,ae=null;return{setReversed:function(he){if(ee!==he){const Re=e.get("EXT_clip_control");he?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ee=he;const He=ae;ae=null,this.setClear(He)}},getReversed:function(){return ee},setTest:function(he){he?me(s.DEPTH_TEST):Ue(s.DEPTH_TEST)},setMask:function(he){J!==he&&!U&&(s.depthMask(he),J=he)},setFunc:function(he){if(ee&&(he=b0[he]),de!==he){switch(he){case jo:s.depthFunc(s.NEVER);break;case el:s.depthFunc(s.ALWAYS);break;case tl:s.depthFunc(s.LESS);break;case sa:s.depthFunc(s.LEQUAL);break;case il:s.depthFunc(s.EQUAL);break;case nl:s.depthFunc(s.GEQUAL);break;case sl:s.depthFunc(s.GREATER);break;case al:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=he}},setLocked:function(he){U=he},setClear:function(he){ae!==he&&(ae=he,ee&&(he=1-he),s.clearDepth(he))},reset:function(){U=!1,J=null,de=null,ae=null,ee=!1}}}function n(){let U=!1,ee=null,J=null,de=null,ae=null,he=null,Re=null,He=null,se=null;return{setTest:function(Le){U||(Le?me(s.STENCIL_TEST):Ue(s.STENCIL_TEST))},setMask:function(Le){ee!==Le&&!U&&(s.stencilMask(Le),ee=Le)},setFunc:function(Le,ze,Me){(J!==Le||de!==ze||ae!==Me)&&(s.stencilFunc(Le,ze,Me),J=Le,de=ze,ae=Me)},setOp:function(Le,ze,Me){(he!==Le||Re!==ze||He!==Me)&&(s.stencilOp(Le,ze,Me),he=Le,Re=ze,He=Me)},setLocked:function(Le){U=Le},setClear:function(Le){se!==Le&&(s.clearStencil(Le),se=Le)},reset:function(){U=!1,ee=null,J=null,de=null,ae=null,he=null,Re=null,He=null,se=null}}}const a=new t,r=new i,o=new n;let l={};const h=new WeakMap;let c={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,g=null,M=null,_=null,S=null,w=null,A=null,y=null,b=new pe(0,0,0),R=0,x=!1,D=null,I=null,B=null,L=null,O=null;const C=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,z=0;const N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),k=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),k=z>=2);let X=null,Z={};const re=s.getParameter(s.SCISSOR_BOX),xe=s.getParameter(s.VIEWPORT),$=new bt().fromArray(re),ie=new bt().fromArray(xe);function _e(U,ee,J,de){const ae=new Uint8Array(4),he=s.createTexture();s.bindTexture(U,he),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Re=0;Re<J;Re++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,ae):s.texImage2D(ee+Re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ae);return he}const Ae={};Ae[s.TEXTURE_2D]=_e(s.TEXTURE_2D,s.TEXTURE_2D,1),Ae[s.TEXTURE_CUBE_MAP]=_e(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[s.TEXTURE_2D_ARRAY]=_e(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ae[s.TEXTURE_3D]=_e(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),me(s.DEPTH_TEST),r.setFunc(sa),Xt(!1),gt(qh),me(s.CULL_FACE),It(Xn);function me(U){c[U]!==!0&&(s.enable(U),c[U]=!0)}function Ue(U){c[U]!==!1&&(s.disable(U),c[U]=!1)}function mt(U,ee){return u[U]!==ee?(s.bindFramebuffer(U,ee),u[U]=ee,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ee),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ee),!0):!1}function ke(U,ee){let J=p,de=!1;if(U){J=f.get(ee),J===void 0&&(J=[],f.set(ee,J));const ae=U.textures;if(J.length!==ae.length||J[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Re=ae.length;he<Re;he++)J[he]=s.COLOR_ATTACHMENT0+he;J.length=ae.length,de=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,de=!0);de&&s.drawBuffers(J)}function et(U){return v!==U?(s.useProgram(U),v=U,!0):!1}const at={[ys]:s.FUNC_ADD,[Xp]:s.FUNC_SUBTRACT,[Yp]:s.FUNC_REVERSE_SUBTRACT};at[qp]=s.MIN,at[$p]=s.MAX;const Ve={[Kp]:s.ZERO,[Zp]:s.ONE,[Jp]:s.SRC_COLOR,[Zd]:s.SRC_ALPHA,[n0]:s.SRC_ALPHA_SATURATE,[t0]:s.DST_COLOR,[jp]:s.DST_ALPHA,[Qp]:s.ONE_MINUS_SRC_COLOR,[Jd]:s.ONE_MINUS_SRC_ALPHA,[i0]:s.ONE_MINUS_DST_COLOR,[e0]:s.ONE_MINUS_DST_ALPHA,[s0]:s.CONSTANT_COLOR,[a0]:s.ONE_MINUS_CONSTANT_COLOR,[r0]:s.CONSTANT_ALPHA,[o0]:s.ONE_MINUS_CONSTANT_ALPHA};function It(U,ee,J,de,ae,he,Re,He,se,Le){if(U===Xn){m===!0&&(Ue(s.BLEND),m=!1);return}if(m===!1&&(me(s.BLEND),m=!0),U!==Vp){if(U!==g||Le!==x){if((M!==ys||w!==ys)&&(s.blendEquation(s.FUNC_ADD),M=ys,w=ys),Le)switch(U){case Zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dt:s.blendFunc(s.ONE,s.ONE);break;case $h:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:tt("WebGLState: Invalid blending: ",U);break}else switch(U){case Zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dt:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case $h:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",U);break}_=null,S=null,A=null,y=null,b.set(0,0,0),R=0,g=U,x=Le}return}ae=ae||ee,he=he||J,Re=Re||de,(ee!==M||ae!==w)&&(s.blendEquationSeparate(at[ee],at[ae]),M=ee,w=ae),(J!==_||de!==S||he!==A||Re!==y)&&(s.blendFuncSeparate(Ve[J],Ve[de],Ve[he],Ve[Re]),_=J,S=de,A=he,y=Re),(He.equals(b)===!1||se!==R)&&(s.blendColor(He.r,He.g,He.b,se),b.copy(He),R=se),g=U,x=!1}function wt(U,ee){U.side===kt?Ue(s.CULL_FACE):me(s.CULL_FACE);let J=U.side===ri;ee&&(J=!J),Xt(J),U.blending===Zs&&U.transparent===!1?It(Xn):It(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),a.setMask(U.colorWrite);const de=U.stencilWrite;o.setTest(de),de&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Et(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?me(s.SAMPLE_ALPHA_TO_COVERAGE):Ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(U){D!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),D=U)}function gt(U){U!==zp?(me(s.CULL_FACE),U!==I&&(U===qh?s.cullFace(s.BACK):U===Hp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ue(s.CULL_FACE),I=U}function pi(U){U!==B&&(k&&s.lineWidth(U),B=U)}function Et(U,ee,J){U?(me(s.POLYGON_OFFSET_FILL),(L!==ee||O!==J)&&(L=ee,O=J,r.getReversed()&&(ee=-ee,J=-J),s.polygonOffset(ee,J))):Ue(s.POLYGON_OFFSET_FILL)}function oi(U){U?me(s.SCISSOR_TEST):Ue(s.SCISSOR_TEST)}function ti(U){U===void 0&&(U=s.TEXTURE0+C-1),X!==U&&(s.activeTexture(U),X=U)}function li(U,ee,J){J===void 0&&(X===null?J=s.TEXTURE0+C-1:J=X);let de=Z[J];de===void 0&&(de={type:void 0,texture:void 0},Z[J]=de),(de.type!==U||de.texture!==ee)&&(X!==J&&(s.activeTexture(J),X=J),s.bindTexture(U,ee||Ae[U]),de.type=U,de.texture=ee)}function G(){const U=Z[X];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function hi(){try{s.compressedTexImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function ut(){try{s.compressedTexImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function ot(){try{s.texSubImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function ue(){try{s.texSubImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function Mt(){try{s.compressedTexSubImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function Fe(){try{s.texStorage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function P(){try{s.texStorage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function T(){try{s.texImage2D(...arguments)}catch(U){tt("WebGLState:",U)}}function W(){try{s.texImage3D(...arguments)}catch(U){tt("WebGLState:",U)}}function ne(U){return d[U]!==void 0?d[U]:s.getParameter(U)}function te(U,ee){d[U]!==ee&&(s.pixelStorei(U,ee),d[U]=ee)}function oe(U){$.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function ce(U){ie.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ie.copy(U))}function Q(U,ee){let J=h.get(ee);J===void 0&&(J=new WeakMap,h.set(ee,J));let de=J.get(U);de===void 0&&(de=s.getUniformBlockIndex(ee,U.name),s.uniformBlockBinding(ee,de,de),J.set(U,de))}function j(U,ee,J){const ae=h.get(ee).get(U);l[ae]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,ae,J),l[ae]=J)}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},d={},X=null,Z={},u={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,M=null,_=null,S=null,w=null,A=null,y=null,b=new pe(0,0,0),R=0,x=!1,D=null,I=null,B=null,L=null,O=null,$.set(0,0,s.canvas.width,s.canvas.height),ie.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:me,disable:Ue,bindFramebuffer:mt,drawBuffers:ke,useProgram:et,setBlending:It,setMaterial:wt,setFlipSided:Xt,setCullFace:gt,setLineWidth:pi,setPolygonOffset:Et,setScissorTest:oi,activeTexture:ti,bindTexture:li,unbindTexture:G,compressedTexImage2D:hi,compressedTexImage3D:ut,texImage2D:T,texImage3D:W,pixelStorei:te,getParameter:ne,updateUBOMapping:Q,uniformBlockBinding:j,texStorage2D:Fe,texStorage3D:P,texSubImage2D:ot,texSubImage3D:ue,compressedTexSubImage2D:Mt,compressedTexSubImage3D:De,scissor:oe,viewport:ce,reset:le}}function ay(s,e,t,i,n,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ie,c=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):Rr("canvas")}function M(P,T,W){let ne=1;const te=Fe(P);if((te.width>W||te.height>W)&&(ne=W/Math.max(te.width,te.height)),ne<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const oe=Math.floor(ne*te.width),ce=Math.floor(ne*te.height);u===void 0&&(u=g(oe,ce));const Q=T?g(oe,ce):u;return Q.width=oe,Q.height=ce,Q.getContext("2d").drawImage(P,0,0,oe,ce),Ne("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+oe+"x"+ce+")."),Q}else return"data"in P&&Ne("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function _(P){return P.generateMipmaps}function S(P){s.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(P,T,W,ne,te,oe=!1){if(P!==null){if(s[P]!==void 0)return s[P];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ce;ne&&(ce=e.get("EXT_texture_norm16"),ce||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===s.RED&&(W===s.FLOAT&&(Q=s.R32F),W===s.HALF_FLOAT&&(Q=s.R16F),W===s.UNSIGNED_BYTE&&(Q=s.R8),W===s.UNSIGNED_SHORT&&ce&&(Q=ce.R16_EXT),W===s.SHORT&&ce&&(Q=ce.R16_SNORM_EXT)),T===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(Q=s.R8UI),W===s.UNSIGNED_SHORT&&(Q=s.R16UI),W===s.UNSIGNED_INT&&(Q=s.R32UI),W===s.BYTE&&(Q=s.R8I),W===s.SHORT&&(Q=s.R16I),W===s.INT&&(Q=s.R32I)),T===s.RG&&(W===s.FLOAT&&(Q=s.RG32F),W===s.HALF_FLOAT&&(Q=s.RG16F),W===s.UNSIGNED_BYTE&&(Q=s.RG8),W===s.UNSIGNED_SHORT&&ce&&(Q=ce.RG16_EXT),W===s.SHORT&&ce&&(Q=ce.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(Q=s.RG8UI),W===s.UNSIGNED_SHORT&&(Q=s.RG16UI),W===s.UNSIGNED_INT&&(Q=s.RG32UI),W===s.BYTE&&(Q=s.RG8I),W===s.SHORT&&(Q=s.RG16I),W===s.INT&&(Q=s.RG32I)),T===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),W===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),W===s.UNSIGNED_INT&&(Q=s.RGB32UI),W===s.BYTE&&(Q=s.RGB8I),W===s.SHORT&&(Q=s.RGB16I),W===s.INT&&(Q=s.RGB32I)),T===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),W===s.UNSIGNED_INT&&(Q=s.RGBA32UI),W===s.BYTE&&(Q=s.RGBA8I),W===s.SHORT&&(Q=s.RGBA16I),W===s.INT&&(Q=s.RGBA32I)),T===s.RGB&&(W===s.UNSIGNED_SHORT&&ce&&(Q=ce.RGB16_EXT),W===s.SHORT&&ce&&(Q=ce.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),T===s.RGBA){const j=oe?Cr:Ke.getTransfer(te);W===s.FLOAT&&(Q=s.RGBA32F),W===s.HALF_FLOAT&&(Q=s.RGBA16F),W===s.UNSIGNED_BYTE&&(Q=j===st?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&ce&&(Q=ce.RGBA16_EXT),W===s.SHORT&&ce&&(Q=ce.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(P,T){let W;return P?T===null||T===$i||T===Ts?W=s.DEPTH24_STENCIL8:T===Fi?W=s.DEPTH32F_STENCIL8:T===ra&&(W=s.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$i||T===Ts?W=s.DEPTH_COMPONENT24:T===Fi?W=s.DEPTH_COMPONENT32F:T===ra&&(W=s.DEPTH_COMPONENT16),W}function b(P,T){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==$t&&P.minFilter!==Ht?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){const T=new WeakRef(P);i.get(P).__ref=T,p.add(T),v.register(P,T,T)}function x(P){const T=i.get(P).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function D(P){B(P.target)}function I(P){L(P.target)}function B(P){P.removeEventListener("dispose",D),x(P),C(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&d.delete(P)}function L(P){P.removeEventListener("dispose",I),x(P),z(P)}function O(){for(const P of p){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):B(T))}p.clear(),d.clear()}function C(P){const T=i.get(P);if(T.__webglInit===void 0)return;const W=P.source,ne=f.get(W);if(ne){const te=ne[T.__cacheKey];te.usedTimes--,te.usedTimes===0&&k(P),Object.keys(ne).length===0&&f.delete(W)}i.remove(P)}function k(P){const T=i.get(P);s.deleteTexture(T.__webglTexture);const W=P.source,ne=f.get(W);delete ne[T.__cacheKey],r.memory.textures--}function z(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const W=P.depthTexture;if(W&&W.renderTarget===P&&B(W),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let oe=0;oe<T.__webglFramebuffer[te].length;oe++)s.deleteFramebuffer(T.__webglFramebuffer[te][oe]);else s.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)s.deleteFramebuffer(T.__webglFramebuffer[te]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ne=P.textures;for(let te=0,oe=ne.length;te<oe;te++){const ce=i.get(ne[te]);ce.__webglTexture&&(s.deleteTexture(ce.__webglTexture),r.memory.textures--),i.remove(ne[te])}i.remove(P)}let N=0;function X(){N=0}function Z(){return N}function re(P){N=P}function xe(){const P=N;return P>=n.maxTextures&&Ne("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),N+=1,P}function $(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ie(P,T){const W=i.get(P);if(P.isVideoTexture&&Mt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){const ne=P.image;if(ne===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(W,P,T);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+T)}function _e(P,T){const W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){wt(W,P,T);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+T)}function Ae(P,T){const W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){wt(W,P,T);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+T)}function me(P,T){const W=i.get(P);if(P.version>0&&W.__version!==P.version){Xt(W,P,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+T)}const Ue={[ws]:s.REPEAT,[ln]:s.CLAMP_TO_EDGE,[br]:s.MIRRORED_REPEAT},mt={[$t]:s.NEAREST,[c0]:s.NEAREST_MIPMAP_NEAREST,[ba]:s.NEAREST_MIPMAP_LINEAR,[Ht]:s.LINEAR,[co]:s.LINEAR_MIPMAP_NEAREST,[Ci]:s.LINEAR_MIPMAP_LINEAR},ke={[p0]:s.NEVER,[ou]:s.ALWAYS,[m0]:s.LESS,[au]:s.LEQUAL,[g0]:s.EQUAL,[ru]:s.GEQUAL,[v0]:s.GREATER,[M0]:s.NOTEQUAL};function et(P,T){if(T.type===Fi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ht||T.magFilter===co||T.magFilter===ba||T.magFilter===Ci||T.minFilter===Ht||T.minFilter===co||T.minFilter===ba||T.minFilter===Ci)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Ue[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ue[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ue[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,mt[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,mt[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ke[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$t||T.minFilter!==ba&&T.minFilter!==Ci||T.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function at(P,T){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",D),R(T));const ne=T.source;let te=f.get(ne);te===void 0&&(te={},f.set(ne,te));const oe=$(T);if(oe!==P.__cacheKey){te[oe]===void 0&&(te[oe]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,W=!0),te[oe].usedTimes++;const ce=te[P.__cacheKey];ce!==void 0&&(te[P.__cacheKey].usedTimes--,ce.usedTimes===0&&k(T)),P.__cacheKey=oe,P.__webglTexture=te[oe].texture}return W}function Ve(P,T,W){return Math.floor(Math.floor(P/W)/T)}function It(P,T,W,ne){const oe=P.updateRanges;if(oe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,W,ne,T.data);else{oe.sort((U,ee)=>U.start-ee.start);let ce=0;for(let U=1;U<oe.length;U++){const ee=oe[ce],J=oe[U],de=ee.start+ee.count,ae=Ve(J.start,T.width,4),he=Ve(ee.start,T.width,4);J.start<=de+1&&ae===he&&Ve(J.start+J.count-1,T.width,4)===ae?ee.count=Math.max(ee.count,J.start+J.count-ee.start):(++ce,oe[ce]=J)}oe.length=ce+1;const Q=t.getParameter(s.UNPACK_ROW_LENGTH),j=t.getParameter(s.UNPACK_SKIP_PIXELS),le=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let U=0,ee=oe.length;U<ee;U++){const J=oe[U],de=Math.floor(J.start/4),ae=Math.ceil(J.count/4),he=de%T.width,Re=Math.floor(de/T.width),He=ae,se=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(s.TEXTURE_2D,0,he,Re,He,se,W,ne,T.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,j),t.pixelStorei(s.UNPACK_SKIP_ROWS,le)}}function wt(P,T,W){let ne=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=s.TEXTURE_3D);const te=at(P,T),oe=T.source;t.bindTexture(ne,P.__webglTexture,s.TEXTURE0+W);const ce=i.get(oe);if(oe.version!==ce.__version||te===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const se=Ke.getPrimaries(Ke.workingColorSpace),Le=T.colorSpace===Xi?null:Ke.getPrimaries(T.colorSpace),ze=T.colorSpace===Xi||se===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let j=M(T.image,!1,n.maxTextureSize);j=De(T,j);const le=a.convert(T.format,T.colorSpace),U=a.convert(T.type);let ee=A(T.internalFormat,le,U,T.normalized,T.colorSpace,T.isVideoTexture);et(ne,T);let J;const de=T.mipmaps,ae=T.isVideoTexture!==!0,he=ce.__version===void 0||te===!0,Re=oe.dataReady,He=b(T,j);if(T.isDepthTexture)ee=y(T.format===En,T.type),he&&(ae?t.texStorage2D(s.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(s.TEXTURE_2D,0,ee,j.width,j.height,0,le,U,null));else if(T.isDataTexture)if(de.length>0){ae&&he&&t.texStorage2D(s.TEXTURE_2D,He,ee,de[0].width,de[0].height);for(let se=0,Le=de.length;se<Le;se++)J=de[se],ae?Re&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,J.width,J.height,le,U,J.data):t.texImage2D(s.TEXTURE_2D,se,ee,J.width,J.height,0,le,U,J.data);T.generateMipmaps=!1}else ae?(he&&t.texStorage2D(s.TEXTURE_2D,He,ee,j.width,j.height),Re&&It(T,j,le,U)):t.texImage2D(s.TEXTURE_2D,0,ee,j.width,j.height,0,le,U,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ae&&he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,ee,de[0].width,de[0].height,j.depth);for(let se=0,Le=de.length;se<Le;se++)if(J=de[se],T.format!==Ri)if(le!==null)if(ae){if(Re)if(T.layerUpdates.size>0){const ze=Pc(J.width,J.height,T.format,T.type);for(const Me of T.layerUpdates){const rt=J.data.subarray(Me*ze/J.data.BYTES_PER_ELEMENT,(Me+1)*ze/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,Me,J.width,J.height,1,le,rt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,j.depth,le,J.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,ee,J.width,J.height,j.depth,0,J.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Re&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,j.depth,le,U,J.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,ee,J.width,J.height,j.depth,0,le,U,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ae&&he&&t.texStorage2D(s.TEXTURE_2D,He,ee,de[0].width,de[0].height);for(let se=0,Le=de.length;se<Le;se++)J=de[se],T.format!==Ri?le!==null?ae?Re&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,J.width,J.height,le,J.data):t.compressedTexImage2D(s.TEXTURE_2D,se,ee,J.width,J.height,0,J.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Re&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,J.width,J.height,le,U,J.data):t.texImage2D(s.TEXTURE_2D,se,ee,J.width,J.height,0,le,U,J.data)}else if(T.isDataArrayTexture)if(ae){if(he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,He,ee,j.width,j.height,j.depth),Re)if(T.layerUpdates.size>0){const se=Pc(j.width,j.height,T.format,T.type);for(const Le of T.layerUpdates){const ze=j.data.subarray(Le*se/j.data.BYTES_PER_ELEMENT,(Le+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Le,j.width,j.height,1,le,U,ze)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,le,U,j.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,le,U,j.data);else if(T.isData3DTexture)ae?(he&&t.texStorage3D(s.TEXTURE_3D,He,ee,j.width,j.height,j.depth),Re&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,le,U,j.data)):t.texImage3D(s.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,le,U,j.data);else if(T.isFramebufferTexture){if(he)if(ae)t.texStorage2D(s.TEXTURE_2D,He,ee,j.width,j.height);else{let se=j.width,Le=j.height;for(let ze=0;ze<He;ze++)t.texImage2D(s.TEXTURE_2D,ze,ee,se,Le,0,le,U,null),se>>=1,Le>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){const se=s.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),j.parentNode!==se){se.appendChild(j),d.add(T),se.onpaint=Le=>{const ze=Le.changedElements;for(const Me of d)ze.includes(Me.image)&&(Me.needsUpdate=!0)},se.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,j);else{const ze=s.RGBA,Me=s.RGBA,rt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ze,Me,rt,j)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(de.length>0){if(ae&&he){const se=Fe(de[0]);t.texStorage2D(s.TEXTURE_2D,He,ee,se.width,se.height)}for(let se=0,Le=de.length;se<Le;se++)J=de[se],ae?Re&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,le,U,J):t.texImage2D(s.TEXTURE_2D,se,ee,le,U,J);T.generateMipmaps=!1}else if(ae){if(he){const se=Fe(j);t.texStorage2D(s.TEXTURE_2D,He,ee,se.width,se.height)}Re&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le,U,j)}else t.texImage2D(s.TEXTURE_2D,0,ee,le,U,j);_(T)&&T.mipmapsAutoUpdate===!0&&S(ne),ce.__version=oe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Xt(P,T,W){if(T.image.length!==6)return;const ne=at(P,T),te=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+W);const oe=i.get(te);if(te.version!==oe.__version||ne===!0){t.activeTexture(s.TEXTURE0+W);const ce=Ke.getPrimaries(Ke.workingColorSpace),Q=T.colorSpace===Xi?null:Ke.getPrimaries(T.colorSpace),j=T.colorSpace===Xi||ce===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const le=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,ee=[];for(let Me=0;Me<6;Me++)!le&&!U?ee[Me]=M(T.image[Me],!0,n.maxCubemapSize):ee[Me]=U?T.image[Me].image:T.image[Me],ee[Me]=De(T,ee[Me]);const J=ee[0],de=a.convert(T.format,T.colorSpace),ae=a.convert(T.type);let he=A(T.internalFormat,de,ae,T.normalized,T.colorSpace);const Re=T.isVideoTexture!==!0,He=oe.__version===void 0||ne===!0,se=te.dataReady;let Le=b(T,J);et(s.TEXTURE_CUBE_MAP,T);let ze;if(T.isDepthTexture){if(he=y(T.format===En,T.type),He)if(Re)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,he,J.width,J.height);else for(let Me=0;Me<6;Me++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,J.width,J.height,0,de,ae,null)}else if(le){Re&&He&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,he,J.width,J.height);for(let Me=0;Me<6;Me++){ze=ee[Me].mipmaps;for(let rt=0;rt<ze.length;rt++){const Bt=ze[rt];T.format!==Ri?de!==null?Re?se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt,0,0,Bt.width,Bt.height,de,Bt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt,he,Bt.width,Bt.height,0,Bt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt,0,0,Bt.width,Bt.height,de,ae,Bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt,he,Bt.width,Bt.height,0,de,ae,Bt.data)}}}else{if(ze=T.mipmaps,Re&&He){ze.length>0&&Le++;const Me=Fe(ee[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,he,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(U){Re?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ee[Me].width,ee[Me].height,de,ae,ee[Me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,ee[Me].width,ee[Me].height,0,de,ae,ee[Me].data);for(let rt=0;rt<ze.length;rt++){const fn=ze[rt].image[Me].image;Re?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt+1,0,0,fn.width,fn.height,de,ae,fn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt+1,he,fn.width,fn.height,0,de,ae,fn.data)}}else{Re?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,de,ae,ee[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,he,de,ae,ee[Me]);for(let rt=0;rt<ze.length;rt++){const Bt=ze[rt];Re?se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt+1,0,0,de,ae,Bt.image[Me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt+1,he,de,ae,Bt.image[Me])}}}_(T)&&T.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),oe.__version=te.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function gt(P,T,W,ne,te,oe){const ce=a.convert(W.format,W.colorSpace),Q=a.convert(W.type),j=A(W.internalFormat,ce,Q,W.normalized,W.colorSpace),le=i.get(T),U=i.get(W);if(U.__renderTarget=T,!le.__hasExternalTextures){const ee=Math.max(1,T.width>>oe),J=Math.max(1,T.height>>oe);te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?t.texImage3D(te,oe,j,ee,J,T.depth,0,ce,Q,null):t.texImage2D(te,oe,j,ee,J,0,ce,Q,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),ue(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,te,U.__webglTexture,0,ot(T)):(te===s.TEXTURE_2D||te>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,te,U.__webglTexture,oe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function pi(P,T,W){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const ne=T.depthTexture,te=ne&&ne.isDepthTexture?ne.type:null,oe=y(T.stencilBuffer,te),ce=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ue(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot(T),oe,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot(T),oe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,oe,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,P)}else{const ne=T.textures;for(let te=0;te<ne.length;te++){const oe=ne[te],ce=a.convert(oe.format,oe.colorSpace),Q=a.convert(oe.type),j=A(oe.internalFormat,ce,Q,oe.normalized,oe.colorSpace);ue(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot(T),j,T.width,T.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot(T),j,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,j,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(P,T,W){const ne=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(T.depthTexture);te.__renderTarget=T;const oe=ne?T.depthTexture.image[0]:T.depthTexture.image;(!te.__webglTexture||oe.width!==T.width||oe.height!==T.height)&&(oe.width=T.width,oe.height=T.height,T.depthTexture.needsUpdate=!0),ne?me(T.depthTexture,0):ie(T.depthTexture,0);const ce=te.__webglTexture,Q=ot(T),j=ne?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,le=T.depthTexture.format===En?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===An)ue(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,j,ce,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,le,j,ce,0);else if(T.depthTexture.format===En)ue(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,j,ce,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,le,j,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oi(P){const T=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const ne=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){const te=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",te)};ne.addEventListener("dispose",te),T.__depthDisposeCallback=te}T.__boundDepthTexture=ne}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let ne=0;ne<6;ne++)Et(T.__webglFramebuffer[ne],P,ne);else P.texture.mipmaps.length>0?Et(T.__webglFramebuffer[0],P,0):Et(T.__webglFramebuffer,P,0);else if(W){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=s.createRenderbuffer(),pi(T.__webglDepthbuffer[ne],P,!1);else{const te=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,oe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),pi(T.__webglDepthbuffer,P,!1);else{const te=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,oe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ti(P,T,W){const ne=i.get(P);T!==void 0&&gt(ne.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&oi(P)}function li(P){const T=P.texture,W=i.get(P),ne=i.get(T);P.addEventListener("dispose",I),R(P);const te=P.textures,oe=P.isWebGLCubeRenderTarget===!0,ce=te.length>1;if(ce||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=T.version,r.memory.textures++),oe){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let j=0;j<T.mipmaps.length;j++)W.__webglFramebuffer[Q][j]=s.createFramebuffer()}else W.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)W.__webglFramebuffer[Q]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(ce)for(let Q=0,j=te.length;Q<j;Q++){const le=i.get(te[Q]);le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&ue(P)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){const j=te[Q];W.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);const le=a.convert(j.format,j.colorSpace),U=a.convert(j.type),ee=A(j.internalFormat,le,U,j.normalized,j.colorSpace,P.isXRRenderTarget===!0),J=ot(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,ee,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),pi(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(oe){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),et(s.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)gt(W.__webglFramebuffer[Q][j],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,j);else gt(W.__webglFramebuffer[Q],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);_(T)?S(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Q=0,j=te.length;Q<j;Q++){const le=te[Q],U=i.get(le);let ee=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,U.__webglTexture),et(ee,le),gt(W.__webglFramebuffer,P,le,s.COLOR_ATTACHMENT0+Q,ee,0),_(le)&&S(ee)}t.unbindTexture()}else{let Q=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,ne.__webglTexture),et(Q,T),T.mipmaps.length>0)for(let j=0;j<T.mipmaps.length;j++)gt(W.__webglFramebuffer[j],P,T,s.COLOR_ATTACHMENT0,Q,j);else gt(W.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,Q,0);_(T)?S(Q):T.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&oi(P)}function G(P){const T=P.textures;for(let W=0,ne=T.length;W<ne;W++){const te=T[W];if(_(te)&&te.mipmapsAutoUpdate===!0){const oe=w(P),ce=i.get(te).__webglTexture;t.bindTexture(oe,ce),S(oe),t.unbindTexture()}}}const hi=[];function ut(P){if(P.samples>0){if(ue(P)===!1){const T=P.textures,W=P.width,ne=P.height;let te=s.COLOR_BUFFER_BIT;const oe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=i.get(P),Q=T.length>1;if(Q)for(let le=0;le<T.length;le++)t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let le=0;le<T.length;le++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ce.__webglColorRenderbuffer[le]);const U=i.get(T[le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,W,ne,0,0,W,ne,te,s.NEAREST),l===!0&&(hi.length=0,hi.push(s.COLOR_ATTACHMENT0+le),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&hi.push(oe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,hi))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let le=0;le<T.length;le++){t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,ce.__webglColorRenderbuffer[le]);const U=i.get(T[le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,U,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ot(P){return Math.min(n.maxSamples,P.samples)}function ue(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Mt(P){const T=r.render.frame;c.get(P)!==T&&(c.set(P,T),P.update())}function De(P,T){const W=P.colorSpace,ne=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Ar&&W!==Xi&&(Ke.getTransfer(W)===st?(ne!==Ri||te!==Si)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",W)),T}function Fe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=xe,this.resetTextureUnits=X,this.getTextureUnits=Z,this.setTextureUnits=re,this.setTexture2D=ie,this.setTexture2DArray=_e,this.setTexture3D=Ae,this.setTextureCube=me,this.rebindTextures=ti,this.setupRenderTarget=li,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=oi,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ue,this.dispose=O}function ry(s,e){function t(i,n=Xi){let a;const r=Ke.getTransfer(n);if(i===Si)return s.UNSIGNED_BYTE;if(i===nh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===sh)return s.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===iu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===jd)return s.BYTE;if(i===eu)return s.SHORT;if(i===ra)return s.UNSIGNED_SHORT;if(i===ih)return s.INT;if(i===$i)return s.UNSIGNED_INT;if(i===Fi)return s.FLOAT;if(i===ui)return s.HALF_FLOAT;if(i===nu)return s.ALPHA;if(i===su)return s.RGB;if(i===Ri)return s.RGBA;if(i===An)return s.DEPTH_COMPONENT;if(i===En)return s.DEPTH_STENCIL;if(i===ah)return s.RED;if(i===rh)return s.RED_INTEGER;if(i===qn)return s.RG;if(i===oh)return s.RG_INTEGER;if(i===lh)return s.RGBA_INTEGER;if(i===dr||i===ur||i===fr||i===pr)if(r===st)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===dr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===dr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ur)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rl||i===ol||i===ll||i===hl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===rl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ol)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ll)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cl||i===dl||i===ul||i===fl||i===pl||i===wr||i===ml)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===cl||i===dl)return r===st?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ul)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===fl)return a.COMPRESSED_R11_EAC;if(i===pl)return a.COMPRESSED_SIGNED_R11_EAC;if(i===wr)return a.COMPRESSED_RG11_EAC;if(i===ml)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gl||i===vl||i===Ml||i===yl||i===Sl||i===_l||i===xl||i===bl||i===wl||i===Tl||i===El||i===Al||i===Cl||i===Rl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===gl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ml)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_l)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===El)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rl)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===Dl||i===Ll)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Pl)return r===st?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ll)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Il||i===kl||i===Tr||i===Ul)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Il)return a.COMPRESSED_RED_RGTC1_EXT;if(i===kl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ul)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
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

}`;class hy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Su(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Wt({vertexShader:oy,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cy extends Zn{constructor(e,t){super();const i=this;let n=null,a=1,r=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",m=new hy,g={},M=t.getContextAttributes();let _=null,S=null;const w=[],A=[],y=new Ie;let b=null,R=null;const x=new Ti;x.viewport=new bt;const D=new Ti;D.viewport=new bt;const I=[x,D],B=new ym;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ie=w[$];return ie===void 0&&(ie=new Mo,w[$]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function($){let ie=w[$];return ie===void 0&&(ie=new Mo,w[$]=ie),ie.getGripSpace()},this.getHand=function($){let ie=w[$];return ie===void 0&&(ie=new Mo,w[$]=ie),ie.getHandSpace()};function C($){const ie=A.indexOf($.inputSource);if(ie===-1)return;const _e=w[ie];_e!==void 0&&(_e.update($.inputSource,$.frame,h||r),_e.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){n.removeEventListener("select",C),n.removeEventListener("selectstart",C),n.removeEventListener("selectend",C),n.removeEventListener("squeeze",C),n.removeEventListener("squeezestart",C),n.removeEventListener("squeezeend",C),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",z);for(let $=0;$<w.length;$++){const ie=A[$];ie!==null&&(A[$]=null,w[$].disconnect(ie))}L=null,O=null,m.reset();for(const $ in g)delete g[$];if(e.setRenderTarget(_),f=null,u=null,d=null,n=null,S=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),R!==null){const $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(_=e.getRenderTarget(),n.addEventListener("select",C),n.addEventListener("selectstart",C),n.addEventListener("selectend",C),n.addEventListener("squeeze",C),n.addEventListener("squeezestart",C),n.addEventListener("squeezeend",C),n.addEventListener("end",k),n.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ae=null,me=null;M.depth&&(me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?En:An,Ae=M.stencil?Ts:$i);const Ue={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(Ue),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new fi(u.textureWidth,u.textureHeight,{format:Ri,type:Si,depthTexture:new Es(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(n,t,_e),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new fi(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await n.requestReferenceSpace(o),xe.setContext(n),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z($){for(let ie=0;ie<$.removed.length;ie++){const _e=$.removed[ie],Ae=A.indexOf(_e);Ae>=0&&(A[Ae]=null,w[Ae].disconnect(_e))}for(let ie=0;ie<$.added.length;ie++){const _e=$.added[ie];let Ae=A.indexOf(_e);if(Ae===-1){for(let Ue=0;Ue<w.length;Ue++)if(Ue>=A.length){A.push(_e),Ae=Ue;break}else if(A[Ue]===null){A[Ue]=_e,Ae=Ue;break}if(Ae===-1)break}const me=w[Ae];me&&me.connect(_e)}}function N($,ie){ie===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ie.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let ie=$.near,_e=$.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),B.near=D.near=x.near=ie,B.far=D.far=x.far=_e,(L!==B.near||O!==B.far)&&(n.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,O=B.far),B.layers.mask=$.layers.mask|6,x.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;const Ae=$.parent,me=B.cameras;N(B,Ae);for(let Ue=0;Ue<me.length;Ue++)N(me[Ue],Ae);B.projectionMatrix.copy(x.projectionMatrix),B.projectionMatrixInverse.copy(x.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),X($,B,Ae)};function X($,ie,_e){_e===null?$.matrix.copy(ie.matrixWorld):($.matrix.copy(_e.matrixWorld),$.matrix.invert(),$.matrix.multiply(ie.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=la*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function($){return g[$]};let Z=null;function re($,ie){if(c=ie.getViewerPose(h||r),p=ie,c!==null){const _e=c.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Ae=!1;_e.length!==B.cameras.length&&(B.cameras.length=0,Ae=!0);for(let ke=0;ke<_e.length;ke++){const et=_e[ke];let at=null;if(f!==null)at=f.getViewport(et);else{const It=d.getViewSubImage(u,et);at=It.viewport,ke===0&&(e.setRenderTargetTextures(S,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(S))}let Ve=I[ke];Ve===void 0&&(Ve=new Ti,Ve.layers.enable(ke),Ve.viewport=new bt,I[ke]=Ve),Ve.matrix.fromArray(et.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(et.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(at.x,at.y,at.width,at.height),ke===0&&(B.matrix.copy(Ve.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ae===!0&&B.cameras.push(Ve)}const me=n.enabledFeatures;if(me&&me.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const ke=d.getDepthInformation(_e[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,n.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let ke=0;ke<_e.length;ke++){const et=_e[ke].camera;if(et){let at=g[et];at||(at=new Su,g[et]=at);const Ve=d.getCameraImage(et);at.sourceTexture=Ve}}}}for(let _e=0;_e<w.length;_e++){const Ae=A[_e],me=w[_e];Ae!==null&&me!==void 0&&me.update(Ae,ie,h||r)}Z&&Z($,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),p=null}const xe=new Tu;xe.setAnimationLoop(re),this.setAnimationLoop=function($){Z=$},this.dispose=function(){}}}const dy=new lt,Uu=new Ge;Uu.set(-1,0,0,0,1,0,0,0,1);function uy(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,_u(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,M,_,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),d(m,g)):g.isMeshPhongMaterial?(a(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),v(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,_):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ri&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ri&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=e.get(g),_=M.envMap,S=M.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(dy.makeRotationFromEuler(S)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Uu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ri&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function fy(s,e,t,i){let n={},a={};function r(M,_){const S=_.program;i.uniformBlockBinding(M,S,n[M.id])}function o(M,_){let S=n[M.id];S===void 0&&(p(M),S=l(M),n[M.id]=S,M.addEventListener("dispose",m));const w=_.program;i.updateUBOMapping(M,w);const A=e.render.frame;a[M.id]!==A&&(h(M),a[M.id]=A)}function l(M){const _=s.createBuffer(),S=M.__size,w=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,S,w),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function h(M){const _=n[M.id],S=M.uniforms,w=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let A=0,y=S.length;A<y;A++){const b=S[A];if(Array.isArray(b))for(let R=0,x=b.length;R<x;R++)c(b[R],A,R,w);else c(b,A,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(M,_,S,w){if(u(M,_,S,w)===!0){const A=M.__offset,y=M.value;if(Array.isArray(y)){let b=0;for(let R=0;R<y.length;R++){const x=y[R],D=v(x,!0);d(x,M.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,M.__data)}}function d(M,_,S){typeof M=="number"||typeof M=="boolean"?_[S]=M:M.isMatrix3?(_[S]=M.elements[0],_[S+1]=M.elements[1],_[S+2]=M.elements[2],_[S+3]=0,_[S+4]=M.elements[3],_[S+5]=M.elements[4],_[S+6]=M.elements[5],_[S+7]=0,_[S+8]=M.elements[6],_[S+9]=M.elements[7],_[S+10]=M.elements[8],_[S+11]=0):ArrayBuffer.isView(M)?_.set(M.subarray(0,_.length-S),S):M.toArray(_,S)}function u(M,_,S,w){const A=M.value,y=_+"_"+S;if(Array.isArray(A)){w[y]===void 0&&(w[y]=[]);const b=w[y];let R=!1;for(let x=0;x<A.length;x++)f(A[x],b,x)===!0&&(R=!0);return R}return f(A,w,y)}function f(M,_,S){if(_[S]===void 0)return typeof M=="number"||typeof M=="boolean"?_[S]=M:ArrayBuffer.isView(M)?_[S]=M.slice():_[S]=M.clone(),!0;{const w=_[S];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return _[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function p(M){const _=M.uniforms;let S=0;const w=16;for(let y=0,b=_.length;y<b;y++){const R=Array.isArray(_[y])?_[y]:[_[y]];for(let x=0,D=R.length;x<D;x++){const I=R[x],B=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(_[y])||Array.isArray(I.value);let O=S;for(let k=0,z=B.length;k<z;k++){const N=B[k],X=v(N,L),Z=S%w,re=Z%X.boundary,xe=Z+re;S+=re,xe!==0&&w-xe<X.storage&&(S+=w-xe),k===0&&(O=S),S+=X.storage}const C=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new C((S-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}const A=S%w;return A>0&&(S+=w-A),M.__size=S,M.__cache={},this}function v(M,_){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",M),_===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){const _=M.target;_.removeEventListener("dispose",m),s.deleteBuffer(n[_.id]),delete n[_.id],delete a[_.id]}function g(){for(const M in n)s.deleteBuffer(n[M]);n={},a={}}return{bind:r,update:o,dispose:g}}const py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zi=null;function my(){return zi===null&&(zi=new Pr(py,16,16,qn,ui),zi.name="DFG_LUT",zi.minFilter=Ht,zi.magFilter=Ht,zi.wrapS=ln,zi.wrapT=ln,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}class gy{constructor(e={}){const{canvas:t=_0(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Si}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const v=f,m=new Set([lh,oh,rh]),g=new Set([Si,$i,ra,Ts,nh,sh]),M=new Uint32Array(4),_=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let w=null,A=null;const y=[],b=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let D=!1,I=null,B=null,L=null,O=null;this._outputColorSpace=_t;let C=0,k=0,z=null,N=-1,X=null;const Z=new bt,re=new bt;let xe=null;const $=new pe(0);let ie=0,_e=t.width,Ae=t.height,me=1,Ue=null,mt=null;const ke=new bt(0,0,_e,Ae),et=new bt(0,0,_e,Ae);let at=!1;const Ve=new ha,It=new ph;let wt=!1,Xt=!1;const gt=new lt,pi=new H,Et=new bt,oi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ti=!1;function li(){return z===null?me:1}let G=i;function hi(E,F){return t.getContext(E,F)}let ut,ot,ue,Mt,De,Fe,P,T,W,ne,te,oe,ce,Q,j,le,U,ee,J,de,ae,he,Re;try{const E={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$l}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Me,!1),G===null){const F="webgl2";if(G=hi(F,E),G===null)throw hi(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(E){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),tt("WebGLRenderer: "+E.message),E}function He(){ut=new yv(G),ut.init(),ae=new ry(G,ut),ot=new lv(G,ut,e,ae),ue=new sy(G,ut),ot.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),B=G.createFramebuffer(),L=G.createFramebuffer(),O=G.createFramebuffer(),Mt=new xv(G),De=new VM,Fe=new ay(G,ut,ue,De,ot,ae,Mt),P=new Mv(x),T=new wm(G),he=new rv(G,T),W=new Sv(G,T,Mt,he),ne=new wv(G,W,T,he,Mt),ee=new bv(G,ot,Fe),j=new hv(De),te=new WM(x,P,ut,ot,he,j),oe=new uy(x,De),ce=new YM,Q=new QM(ut),U=new av(x,P,ue,ne,p,l),le=new ny(x,ne,ot),Re=new fy(G,Mt,ot,ue),J=new ov(G,ut,Mt),de=new _v(G,ut,Mt),Mt.programs=te.programs,x.capabilities=ot,x.extensions=ut,x.properties=De,x.renderLists=ce,x.shadowMap=le,x.state=ue,x.info=Mt}v!==Si&&(R=new Ev(v,t.width,t.height,o,n,a));const se=new cy(x,G);this.xr=se,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const E=ut.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ut.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(E){E!==void 0&&(me=E,this.setSize(_e,Ae,!1))},this.getSize=function(E){return E.set(_e,Ae)},this.setSize=function(E,F,K=!0){if(se.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=E,Ae=F,t.width=Math.floor(E*me),t.height=Math.floor(F*me),K===!0&&(t.style.width=E+"px",t.style.height=F+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(_e*me,Ae*me).floor()},this.setDrawingBufferSize=function(E,F,K){_e=E,Ae=F,me=K,t.width=Math.floor(E*K),t.height=Math.floor(F*K),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(v===Si){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(ke)},this.setViewport=function(E,F,K,V){E.isVector4?ke.set(E.x,E.y,E.z,E.w):ke.set(E,F,K,V),ue.viewport(Z.copy(ke).multiplyScalar(li()).round())},this.getScissor=function(E){return E.copy(et)},this.setScissor=function(E,F,K,V){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,F,K,V),ue.scissor(re.copy(et).multiplyScalar(li()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(E){ue.setScissorTest(at=E)},this.setOpaqueSort=function(E){Ue=E},this.setTransparentSort=function(E){mt=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,K=!0){let V=0;if(E){let q=!1;if(z!==null){const ge=z.texture.format;q=m.has(ge)}if(q){const ge=z.texture.type,we=g.has(ge),fe=U.getClearColor(),Se=U.getClearAlpha(),Ce=fe.r,Oe=fe.g,qe=fe.b;we?(M[0]=Ce,M[1]=Oe,M[2]=qe,M[3]=Se,G.clearBufferuiv(G.COLOR,0,M)):(_[0]=Ce,_[1]=Oe,_[2]=qe,_[3]=Se,G.clearBufferiv(G.COLOR,0,_))}else V|=G.COLOR_BUFFER_BIT}F&&(V|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&G.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),U.dispose(),ce.dispose(),Q.dispose(),Fe.dispose(),De.dispose(),P.dispose(),ne.dispose(),W.dispose(),he.dispose(),Re.dispose(),te.dispose(),se.dispose(),se.removeEventListener("sessionstart",Th),se.removeEventListener("sessionend",Eh),Dn.stop()};function Le(E){E.preventDefault(),Qh("WebGLRenderer: Context Lost."),D=!0}function ze(){Qh("WebGLRenderer: Context Restored."),D=!1;const E=Mt.autoReset,F=le.enabled,K=le.autoUpdate,V=le.needsUpdate,q=le.type;He(),Mt.autoReset=E,le.enabled=F,le.autoUpdate=K,le.needsUpdate=V,le.type=q}function Me(E){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function rt(E){const F=E.target;F.removeEventListener("dispose",rt),Bt(F)}function Bt(E){fn(E),De.remove(E)}function fn(E){const F=De.get(E).programs;F!==void 0&&(F.forEach(function(K){te.releaseProgram(K)}),E.isShaderMaterial&&te.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,K,V,q,ge){F===null&&(F=oi);const we=q.isMesh&&q.matrixWorld.determinantAffine()<0,fe=pf(E,F,K,V,q);ue.setMaterial(V,we);let Se=K.index,Ce=1;if(V.wireframe===!0){if(Se=W.getWireframeAttribute(K),Se===void 0)return;Ce=2}const Oe=K.drawRange,qe=K.attributes.position;let Te=Oe.start*Ce,$e=(Oe.start+Oe.count)*Ce;ge!==null&&(Te=Math.max(Te,ge.start*Ce),$e=Math.min($e,(ge.start+ge.count)*Ce)),Se!==null?(Te=Math.max(Te,0),$e=Math.min($e,Se.count)):qe!=null&&(Te=Math.max(Te,0),$e=Math.min($e,qe.count));const At=$e-Te;if(At<0||At===1/0)return;he.setup(q,V,fe,K,Se);let ft,ct=J;if(Se!==null&&(ft=T.get(Se),ct=de,ct.setIndex(ft)),q.isMesh)V.wireframe===!0?(ue.setLineWidth(V.wireframeLinewidth*li()),ct.setMode(G.LINES)):ct.setMode(G.TRIANGLES);else if(q.isLine){let Kt=V.linewidth;Kt===void 0&&(Kt=1),ue.setLineWidth(Kt*li()),q.isLineSegments?ct.setMode(G.LINES):q.isLineLoop?ct.setMode(G.LINE_LOOP):ct.setMode(G.LINE_STRIP)}else q.isPoints?ct.setMode(G.POINTS):q.isSprite&&ct.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))ct.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Kt=q._multiDrawStarts,Ee=q._multiDrawCounts,ii=q._multiDrawCount,nt=Se?T.get(Se).bytesPerElement:1,Ln=De.get(V).currentProgram.getUniforms();for(let Zt=0;Zt<ii;Zt++)Ln.setValue(G,"_gl_DrawID",Zt),ct.render(Kt[Zt]/nt,Ee[Zt])}else if(q.isInstancedMesh)ct.renderInstances(Te,At,q.count);else if(K.isInstancedBufferGeometry){const Kt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ee=Math.min(K.instanceCount,Kt);ct.renderInstances(Te,At,Ee)}else ct.render(Te,At)};function wh(E,F,K,V){I!==null&&E.isNodeMaterial&&I.setObject(V,E),wt===!0&&j.setState(E,K,!1),E.transparent===!0&&E.side===kt&&E.forceSinglePass===!1?(E.side=ri,E.needsUpdate=!0,Us(E,F,V),E.side=Yn,E.needsUpdate=!0,Us(E,F,V),E.side=kt):Us(E,F,V)}this.compile=function(E,F,K=null){K===null&&(K=E),I!==null&&I.renderStart(E,F,K),A=Q.get(K),A.init(F),b.push(A),K.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),E!==K&&E.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(A.pushLight(q),q.castShadow&&A.pushShadow(q))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),Xt=this.localClippingEnabled,wt=j.init(this.clippingPlanes,Xt),wt===!0&&j.setGlobalState(this.clippingPlanes,F),I!==null&&le.render(A.state.shadowsArray,K,F);const V=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const ge=q.material;if(ge)if(Array.isArray(ge))for(let we=0;we<ge.length;we++){const fe=ge[we];wh(fe,K,F,q),V.add(fe)}else wh(ge,K,F,q),V.add(ge)}),A=b.pop(),I!==null&&I.renderEnd(),V},this.compileAsync=function(E,F,K=null){const V=this.compile(E,F,K);return new Promise(q=>{function ge(){if(V.forEach(function(we){const Se=De.get(we).currentProgram;(Se===void 0||Se.isReady())&&V.delete(we)}),V.size===0){q(E);return}setTimeout(ge,10)}ut.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Qr=null;function uf(E){Qr&&Qr(E)}function Th(){Dn.stop()}function Eh(){Dn.start()}const Dn=new Tu;Dn.setAnimationLoop(uf),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(E){Qr=E,se.setAnimationLoop(E),E===null?Dn.stop():Dn.start()},se.addEventListener("sessionstart",Th),se.addEventListener("sessionend",Eh),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(E,F);const K=se.enabled===!0&&se.isPresenting===!0,V=R!==null&&(z===null||K)&&R.begin(x,z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,F,z),A=Q.get(E,b.length),A.init(F),A.state.textureUnits=Fe.getTextureUnits(),b.push(A),gt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?It.setFromArrayCamera(F):Ve.setFromProjectionMatrix(gt,Bi,F.reversedDepth),Xt=this.localClippingEnabled,wt=j.init(this.clippingPlanes,Xt),w=ce.get(E,y.length),w.init(),y.push(w),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const we=x.xr.getDepthSensingMesh();we!==null&&jr(we,F,-1/0,x.sortObjects)}jr(E,F,0,x.sortObjects),w.finish(),I!==null&&I.updateLights(A.state.lightsArray),x.sortObjects===!0&&w.sort(Ue,mt),ti=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ti&&U.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),wt===!0&&j.beginShadows();const q=A.state.shadowsArray;if(le.render(q,E,F),wt===!0&&j.endShadows(),(V&&R.hasRenderPass())===!1){const we=w.opaque,fe=w.transmissive;if(A.setupLights(),F.isArrayCamera){const Se=F.cameras;if(fe.length>0)for(let Ce=0,Oe=Se.length;Ce<Oe;Ce++){const qe=Se[Ce];Ch(we,fe,E,qe)}ti&&U.render(E);for(let Ce=0,Oe=Se.length;Ce<Oe;Ce++){const qe=Se[Ce];Ah(w,E,qe,qe.viewport)}}else fe.length>0&&Ch(we,fe,E,F),ti&&U.render(E),Ah(w,E,F)}z!==null&&k===0&&(Fe.updateMultisampleRenderTarget(z),Fe.updateRenderTargetMipmap(z)),V&&R.end(x),E.isScene===!0&&E.onAfterRender(x,E,F),he.resetDefaultState(),N=-1,X=null,b.pop(),b.length>0?(A=b[b.length-1],Fe.setTextureUnits(A.state.textureUnits),wt===!0&&j.setGlobalState(x.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,I!==null&&I.renderEnd()};function jr(E,F,K,V){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){const we=F.isArrayCamera?It:Ve;if(!E.frustumCulled||E.intersectsFrustum(we)){V&&Et.setFromMatrixPosition(E.matrixWorld).applyMatrix4(gt);const fe=ne.update(E),Se=E.material;Se.visible&&w.push(E,fe,Se,K,Et.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){const we=F.isArrayCamera?It:Ve;if(!E.frustumCulled||E.intersectsFrustum(we)){const fe=ne.update(E),Se=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Et.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Et.copy(fe.boundingSphere.center)),Et.applyMatrix4(E.matrixWorld).applyMatrix4(gt)),Array.isArray(Se)){const Ce=fe.groups;for(let Oe=0,qe=Ce.length;Oe<qe;Oe++){const Te=Ce[Oe],$e=Se[Te.materialIndex];$e&&$e.visible&&w.push(E,fe,$e,K,Et.z,Te,F)}}else Se.visible&&w.push(E,fe,Se,K,Et.z,null,F)}}}const ge=E.children;for(let we=0,fe=ge.length;we<fe;we++)jr(ge[we],F,K,V)}function Ah(E,F,K,V){const{opaque:q,transmissive:ge,transparent:we}=E;A.setupLightsView(K),wt===!0&&j.setGlobalState(x.clippingPlanes,K),V&&ue.viewport(Z.copy(V)),q.length>0&&Sa(q,F,K),ge.length>0&&Sa(ge,F,K),we.length>0&&Sa(we,F,K),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Ch(E,F,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){const Te=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new fi(1,1,{generateMipmaps:!0,type:Te?ui:Si,minFilter:Ci,samples:Math.max(4,ot.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const ge=A.state.transmissionRenderTarget[V.id],we=V.viewport||Z;ge.setSize(we.z*x.transmissionResolutionScale,we.w*x.transmissionResolutionScale);const fe=x.getRenderTarget(),Se=x.getActiveCubeFace(),Ce=x.getActiveMipmapLevel();x.setRenderTarget(ge),x.getClearColor($),ie=x.getClearAlpha(),ie<1&&x.setClearColor(16777215,.5),x.clear(),ti&&U.render(K);const Oe=x.toneMapping;x.toneMapping=cn;const qe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),wt===!0&&j.setGlobalState(x.clippingPlanes,V),Sa(E,K,V),Fe.updateMultisampleRenderTarget(ge),Fe.updateRenderTargetMipmap(ge),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let $e=0,At=F.length;$e<At;$e++){const ft=F[$e],{object:ct,geometry:Kt,material:Ee,group:ii}=ft;if(Ee.side===kt&&ct.layers.test(V.layers)){const nt=Ee.side;Ee.side=ri,Ee.needsUpdate=!0,Rh(ct,K,V,Kt,Ee,ii),Ee.side=nt,Ee.needsUpdate=!0,Te=!0}}Te===!0&&(Fe.updateMultisampleRenderTarget(ge),Fe.updateRenderTargetMipmap(ge))}x.setRenderTarget(fe,Se,Ce),x.setClearColor($,ie),qe!==void 0&&(V.viewport=qe),x.toneMapping=Oe}function Sa(E,F,K){const V=F.isScene===!0?F.overrideMaterial:null;for(let q=0,ge=E.length;q<ge;q++){const we=E[q],{object:fe,geometry:Se,group:Ce}=we;let Oe=we.material;Oe.allowOverride===!0&&V!==null&&(Oe=V),fe.layers.test(K.layers)&&Rh(fe,F,K,Se,Oe,Ce)}}function Rh(E,F,K,V,q,ge){I!==null&&q.isNodeMaterial&&I.setObject(E,q),E.onBeforeRender(x,F,K,V,q,ge),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(x,F,K,V,E,ge),q.transparent===!0&&q.side===kt&&q.forceSinglePass===!1?(q.side=ri,q.needsUpdate=!0,x.renderBufferDirect(K,F,V,q,E,ge),q.side=Yn,q.needsUpdate=!0,x.renderBufferDirect(K,F,V,q,E,ge),q.side=kt):x.renderBufferDirect(K,F,V,q,E,ge),E.onAfterRender(x,F,K,V,q,ge)}function Ph(E){let F=0;for(const K of E)K.texture!==null&&F++;return F}function Us(E,F,K){F.isScene!==!0&&(F=oi);const V=De.get(E),q=A.state.lights,ge=A.state.shadowsArray,we=q.state.version,fe=te.getParameters(E,q.state,ge,F,K,A.state.lightProbeGridArray),Se=te.getProgramCacheKey(fe);let Ce=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;const Oe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=P.get(E.envMap||V.environment,Oe),V.envMapRotation=V.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ce===void 0&&(E.addEventListener("dispose",rt),Ce=new Map,V.programs=Ce,V.programVariants=new Map);let qe=Ce.get(Se);if(qe!==void 0){if(V.currentProgram===qe&&V.lightsStateVersion===we)return Lh(E,fe),qe}else fe.uniforms=te.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,K,fe),E.onBeforeCompile(fe,x),qe=te.acquireProgram(fe,Se),Ce.set(Se,qe),V.uniforms=fe.uniforms;const Te=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Te.clippingPlanes=j.uniform),Lh(E,fe),V.needsLights=gf(E),V.lightsStateVersion=we,V.needsLights&&(Te.ambientLightColor.value=q.state.ambient,Te.lightProbe.value=q.state.probe,Te.sunLights.value=q.state.sun,Te.sunLightShadows.value=q.state.sunShadow,Te.directionalLights.value=q.state.directional,Te.directionalLightShadows.value=q.state.directionalShadow,Te.spotLights.value=q.state.spot,Te.spotLightShadows.value=q.state.spotShadow,Te.rectAreaLights.value=q.state.rectArea,Te.ltc_1.value=q.state.rectAreaLTC1,Te.ltc_2.value=q.state.rectAreaLTC2,Te.pointLights.value=q.state.point,Te.pointLightShadows.value=q.state.pointShadow,Te.hemisphereLights.value=q.state.hemi,Te.sunShadowMatrix.value=q.state.sunShadowMatrix,Te.sunShadowCascade.value=q.state.sunShadowCascade,Te.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Te.spotLightMatrix.value=q.state.spotLightMatrix,Te.spotLightMap.value=q.state.spotLightMap,Te.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=Ph(A.state.lightProbeGridArray),V.currentProgram=qe,V.uniformsList=null,qe}function ff(E,F,K,V,q){const ge=De.get(E),we=ge.currentProgram.id+","+V+","+q;let fe=ge.programVariants.get(we);return fe===void 0?(fe=Us(E,F,K),ge.programVariants.set(we,fe)):(ge.currentProgram=fe,ge.uniformsList=null,ge.outputColorSpace=V,ge.toneMapping=q),fe}function Dh(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=gr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Lh(E,F){const K=De.get(E);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function pf(E,F,K,V,q){F.isScene!==!0&&(F=oi),Fe.resetTextureUnits();const ge=F.fog,we=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,fe=z===null?x.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ke.workingColorSpace,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ce=P.get(V.envMap||we,Se),Oe=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,qe=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Te=!!K.morphAttributes.position,$e=!!K.morphAttributes.normal,At=!!K.morphAttributes.color;let ft=cn;V.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ft=x.toneMapping);const ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Kt=ct!==void 0?ct.length:0,Ee=De.get(V),ii=A.state.lights;if(wt===!0&&(Xt===!0||E!==X)){const yt=E===X&&V.id===N;j.setState(V,E,yt)}let nt=!1,Ln=!1;V.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==ii.state.version||q.isBatchedMesh&&Ee.batching===!1||!q.isBatchedMesh&&Ee.batching===!0||q.isBatchedMesh&&Ee.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ee.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ee.instancing===!1||!q.isInstancedMesh&&Ee.instancing===!0||q.isSkinnedMesh&&Ee.skinning===!1||!q.isSkinnedMesh&&Ee.skinning===!0||q.isInstancedMesh&&Ee.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ee.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ee.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ee.instancingMorph===!1&&q.morphTexture!==null||Ee.envMap!==Ce||V.fog===!0&&Ee.fog!==ge||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==j.numPlanes||Ee.numIntersection!==j.numIntersection)||Ee.vertexAlphas!==Oe||Ee.vertexTangents!==qe||Ee.morphTargets!==Te||Ee.morphNormals!==$e||Ee.morphColors!==At||Ee.morphTargetsCount!==Kt||Ee.numLightProbeGrids!==Ph(A.state.lightProbeGridArray)?nt=!0:(Ee.outputColorSpace!==fe||Ee.toneMapping!==ft)&&(Ln=!0):(nt=!0,Ee.__version=V.version);let Zt=Ee.currentProgram;(nt===!0||Ln===!0)&&(Zt=Ln===!0?ff(V,F,q,fe,ft):Us(V,F,q),I&&V.isNodeMaterial&&I.onUpdateProgram(V,Zt,Ee));let _a=!1,pn=!1,In=!1;const Je=Zt.getUniforms(),Yt=Ee.uniforms;if(ue.useProgram(Zt.program)&&(_a=!0,pn=!0,In=!0),V.id!==N&&(N=V.id,pn=!0),_a||X!==E){ue.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Je.setValue(G,"projectionMatrix",E.projectionMatrix),Je.setValue(G,"viewMatrix",E.matrixWorldInverse);const Ot=Je.map.cameraPosition;Ot!==void 0&&Ot.setValue(G,pi.setFromMatrixPosition(E.matrixWorld)),ot.logarithmicDepthBuffer&&Je.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Je.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,pn=!0,In=!0)}if(Ee.needsLights&&(ii.state.sunShadowMap.length>0&&Je.setValue(G,"sunShadowMap",ii.state.sunShadowMap,Fe),ii.state.directionalShadowMap.length>0&&Je.setValue(G,"directionalShadowMap",ii.state.directionalShadowMap,Fe),ii.state.spotShadowMap.length>0&&Je.setValue(G,"spotShadowMap",ii.state.spotShadowMap,Fe),ii.state.pointShadowMap.length>0&&Je.setValue(G,"pointShadowMap",ii.state.pointShadowMap,Fe)),q.isSkinnedMesh){Je.setOptional(G,q,"bindMatrix"),Je.setOptional(G,q,"bindMatrixInverse");const yt=q.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),Je.setValue(G,"boneTexture",yt.boneTexture,Fe))}q.isBatchedMesh&&(Je.setOptional(G,q,"batchingTexture"),Je.setValue(G,"batchingTexture",q._matricesTexture,Fe),Je.setOptional(G,q,"batchingIdTexture"),Je.setValue(G,"batchingIdTexture",q._indirectTexture,Fe),Je.setOptional(G,q,"batchingColorTexture"),q._colorsTexture!==null&&Je.setValue(G,"batchingColorTexture",q._colorsTexture,Fe));const Di=K.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&ee.update(q,K,Zt),(pn||Ee.receiveShadow!==q.receiveShadow)&&(Ee.receiveShadow=q.receiveShadow,Je.setValue(G,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Yt.envMapIntensity.value=F.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=my()),pn){if(Je.setValue(G,"toneMappingExposure",x.toneMappingExposure),Ee.needsLights&&mf(Yt,In),ge&&V.fog===!0&&oe.refreshFogUniforms(Yt,ge),oe.refreshMaterialUniforms(Yt,V,me,Ae,A.state.transmissionRenderTarget[E.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const yt=S;let Ot=0;for(const Zi of A.state.lightProbeGridArray)Zi.texture!==null&&(yt.textures[Ot]=Zi.texture,yt.min[Ot]=Zi.boundingBox.min,yt.max[Ot]=Zi.boundingBox.max,yt.resolution[Ot]=Zi.resolution,Ot++);for(const Zi in yt)yt[Zi].length=Ot;Yt.probesSH.value=yt.textures,Yt.probesMin.value=yt.min,Yt.probesMax.value=yt.max,Yt.probesResolution.value=yt.resolution}gr.upload(G,Dh(Ee),Yt,Fe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(gr.upload(G,Dh(Ee),Yt,Fe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Je.setValue(G,"center",q.center),Je.setValue(G,"modelViewMatrix",q.modelViewMatrix),Je.setValue(G,"normalMatrix",q.normalMatrix),Je.setValue(G,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){const yt=V.uniformsGroups;for(let Ot=0,Zi=yt.length;Ot<Zi;Ot++){const kh=yt[Ot];Re.update(kh,Zt),Re.bind(kh,Zt)}}return Zt}function mf(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function gf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,F,K){const V=De.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),De.get(E.texture).__webglTexture=F,De.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){const K=De.get(E);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,K=0){z=E,C=F,k=K;let V=null,q=!1,ge=!1;if(E){const fe=De.get(E);if(fe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(G.FRAMEBUFFER,fe.__webglFramebuffer),Z.copy(E.viewport),re.copy(E.scissor),xe=E.scissorTest,ue.viewport(Z),ue.scissor(re),ue.setScissorTest(xe),N=-1;return}else if(fe.__webglFramebuffer===void 0)Fe.setupRenderTarget(E);else if(fe.__hasExternalTextures)Fe.rebindTextures(E,De.get(E.texture).__webglTexture,De.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Oe=E.depthTexture;if(fe.__boundDepthTexture!==Oe){if(Oe!==null&&De.has(Oe)&&(E.width!==Oe.image.width||E.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(E)}}const Se=E.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ge=!0);const Ce=De.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ce[F])?V=Ce[F][K]:V=Ce[F],q=!0):E.samples>0&&Fe.useMultisampledRTT(E)===!1?V=De.get(E).__webglMultisampledFramebuffer:Array.isArray(Ce)?V=Ce[K]:V=Ce,Z.copy(E.viewport),re.copy(E.scissor),xe=E.scissorTest}else Z.copy(ke).multiplyScalar(me).floor(),re.copy(et).multiplyScalar(me).floor(),xe=at;if(K!==0&&(V=B),ue.bindFramebuffer(G.FRAMEBUFFER,V)&&ue.drawBuffers(E,V),ue.viewport(Z),ue.scissor(re),ue.setScissorTest(xe),q){const fe=De.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+F,fe.__webglTexture,K)}else if(ge){const fe=F;for(let Se=0;Se<E.textures.length;Se++){const Ce=De.get(E.textures[Se]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,K,fe)}}else if(E!==null&&K!==0){const fe=De.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,fe.__webglTexture,K)}N=-1};function Ih(E){const F=De.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=ot.textureFormatReadable(E.format),F.__typeReadable=ot.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,K,V,q,ge,we,fe=0){if(!(E&&E.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we],Array.isArray(Se)&&(Se=Se[0])),Se){ue.bindFramebuffer(G.FRAMEBUFFER,Se);try{const Ce=E.textures[fe],Oe=Ce.format,qe=Ce.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+fe);const Te=Ih(Ce);if(Te.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-V&&K>=0&&K<=E.height-q&&G.readPixels(F,K,V,q,ae.convert(Oe),ae.convert(qe),ge)}finally{const Ce=z!==null?De.get(z).__webglFramebuffer:null;ue.bindFramebuffer(G.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,F,K,V,q,ge,we,fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we],Array.isArray(Se)&&(Se=Se[0])),Se)if(F>=0&&F<=E.width-V&&K>=0&&K<=E.height-q){ue.bindFramebuffer(G.FRAMEBUFFER,Se);const Ce=E.textures[fe],Oe=Ce.format,qe=Ce.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+fe);const Te=Ih(Ce);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,$e),G.bufferData(G.PIXEL_PACK_BUFFER,ge.byteLength,G.STREAM_READ),G.readPixels(F,K,V,q,ae.convert(Oe),ae.convert(qe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const At=z!==null?De.get(z).__webglFramebuffer:null;ue.bindFramebuffer(G.FRAMEBUFFER,At);const ft=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await x0(G,ft,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,$e),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ge),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer($e),G.deleteSync(ft),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,K=0){const V=Math.pow(2,-K),q=Math.floor(E.image.width*V),ge=Math.floor(E.image.height*V),we=F!==null?F.x:0,fe=F!==null?F.y:0;Fe.setTexture2D(E,0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,we,fe,q,ge),ue.unbindTexture()},this.copyTextureToTexture=function(E,F,K=null,V=null,q=0,ge=0){let we,fe,Se,Ce,Oe,qe,Te,$e,At;const ft=E.isCompressedTexture?E.mipmaps[ge]:E.image;if(K!==null)we=K.max.x-K.min.x,fe=K.max.y-K.min.y,Se=K.isBox3?K.max.z-K.min.z:1,Ce=K.min.x,Oe=K.min.y,qe=K.isBox3?K.min.z:0;else{const Je=Math.pow(2,-q);we=Math.floor(ft.width*Je),fe=Math.floor(ft.height*Je),E.isDataArrayTexture?Se=ft.depth:E.isData3DTexture?Se=Math.floor(ft.depth*Je):Se=1,Ce=0,Oe=0,qe=0}V!==null?(Te=V.x,$e=V.y,At=V.z):(Te=0,$e=0,At=0);const ct=ae.convert(F.format),Kt=ae.convert(F.type);let Ee;F.isData3DTexture?(Fe.setTexture3D(F,0),Ee=G.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Fe.setTexture2DArray(F,0),Ee=G.TEXTURE_2D_ARRAY):(Fe.setTexture2D(F,0),Ee=G.TEXTURE_2D),ue.activeTexture(G.TEXTURE0),ue.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,F.flipY),ue.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ue.pixelStorei(G.UNPACK_ALIGNMENT,F.unpackAlignment);const ii=ue.getParameter(G.UNPACK_ROW_LENGTH),nt=ue.getParameter(G.UNPACK_IMAGE_HEIGHT),Ln=ue.getParameter(G.UNPACK_SKIP_PIXELS),Zt=ue.getParameter(G.UNPACK_SKIP_ROWS),_a=ue.getParameter(G.UNPACK_SKIP_IMAGES);ue.pixelStorei(G.UNPACK_ROW_LENGTH,ft.width),ue.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ft.height),ue.pixelStorei(G.UNPACK_SKIP_PIXELS,Ce),ue.pixelStorei(G.UNPACK_SKIP_ROWS,Oe),ue.pixelStorei(G.UNPACK_SKIP_IMAGES,qe);const pn=E.isDataArrayTexture||E.isData3DTexture,In=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const Je=De.get(E),Yt=De.get(F),Di=De.get(Je.__renderTarget),yt=De.get(Yt.__renderTarget);ue.bindFramebuffer(G.READ_FRAMEBUFFER,Di.__webglFramebuffer),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Ot=0;Ot<Se;Ot++)pn&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,De.get(E).__webglTexture,q,qe+Ot),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,De.get(F).__webglTexture,ge,At+Ot)),G.blitFramebuffer(Ce,Oe,Ce+we,Oe+fe,Te,$e,Te+we,$e+fe,G.DEPTH_BUFFER_BIT,G.NEAREST);ue.bindFramebuffer(G.READ_FRAMEBUFFER,null),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||De.has(E)){const Je=De.get(E),Yt=De.get(F);ue.bindFramebuffer(G.READ_FRAMEBUFFER,L),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,O);for(let Di=0;Di<Se;Di++)pn?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Je.__webglTexture,q,qe+Di):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Je.__webglTexture,q),In?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Yt.__webglTexture,ge,At+Di):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Yt.__webglTexture,ge),q!==0?G.blitFramebuffer(Ce,Oe,Ce+we,Oe+fe,Te,$e,Te+we,$e+fe,G.COLOR_BUFFER_BIT,G.NEAREST):In?G.copyTexSubImage3D(Ee,ge,Te,$e,At+Di,Ce,Oe,we,fe):G.copyTexSubImage2D(Ee,ge,Te,$e,Ce,Oe,we,fe);ue.bindFramebuffer(G.READ_FRAMEBUFFER,null),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else In?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(Ee,ge,Te,$e,At,we,fe,Se,ct,Kt,ft.data):F.isCompressedArrayTexture?G.compressedTexSubImage3D(Ee,ge,Te,$e,At,we,fe,Se,ct,ft.data):G.texSubImage3D(Ee,ge,Te,$e,At,we,fe,Se,ct,Kt,ft):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ge,Te,$e,we,fe,ct,Kt,ft.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ge,Te,$e,ft.width,ft.height,ct,ft.data):G.texSubImage2D(G.TEXTURE_2D,ge,Te,$e,we,fe,ct,Kt,ft);ue.pixelStorei(G.UNPACK_ROW_LENGTH,ii),ue.pixelStorei(G.UNPACK_IMAGE_HEIGHT,nt),ue.pixelStorei(G.UNPACK_SKIP_PIXELS,Ln),ue.pixelStorei(G.UNPACK_SKIP_ROWS,Zt),ue.pixelStorei(G.UNPACK_SKIP_IMAGES,_a),ge===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&G.generateMipmap(Ee),ue.unbindTexture()},this.initRenderTarget=function(E){De.get(E).__webglFramebuffer===void 0&&Fe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Fe.setTextureCube(E,0):E.isData3DTexture?Fe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Fe.setTexture2DArray(E,0):Fe.setTexture2D(E,0),ue.unbindTexture()},this.resetState=function(){C=0,k=0,z=null,ue.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}class vy extends pu{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Pi;e.deleteAttribute("uv");const t=new an({side:ri}),i=new an,n=new vm(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);const a=new Pe(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const r=new js(e,i,6),o=new Tt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);const l=new Pe(e,ms(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const h=new Pe(e,ms(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);const c=new Pe(e,ms(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const d=new Pe(e,ms(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const u=new Pe(e,ms(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);const f=new Pe(e,ms(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ms(s){return new um({color:0,emissive:16777215,emissiveIntensity:s})}const vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Is{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const My=new yh(-1,1,1,-1,0,1);class yy extends Ut{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}}const Sy=new yy;class _h{constructor(e){this._mesh=new Pe(Sy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,My)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Nu extends Is{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ca.clone(e.uniforms),this.material=new Wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new _h(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Qc extends Is{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const n=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}}class _y extends Is{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class xy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ie);this._width=i.width,this._height=i.height,t=new fi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ui}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Nu(vr),this.copyPass.material.blending=Xn,this.timer=new Sm}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let n=0,a=this.passes.length;n<a;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Qc!==void 0&&(r instanceof Qc?i=!0:r instanceof _y&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const $a={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class by extends Is{constructor(){super(),this.isOutputPass=!0,this.uniforms=ca.clone($a.uniforms),this.material=new xu({name:$a.name,uniforms:this.uniforms,vertexShader:$a.vertexShader,fragmentShader:$a.fragmentShader}),this._fsQuad=new _h(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ke.getTransfer(this._outputColorSpace)===st&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Jl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ql?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===eh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===th?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===jl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wy extends Is{constructor(e,t,i=null,n=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new pe}render(e,t,i){const n=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=n}}const Ty={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Cs extends Is{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new Ie(e.x,e.y):new Ie(256,256),this.clearColor=new pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new fi(a,r,{type:ui,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const d=new fi(a,r,{type:ui,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new fi(a,r,{type:ui,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),r=Math.round(r/2)}const o=Ty;this.highPassUniforms=ca.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ie(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ca.clone(vr.uniforms),this.blendMaterial=new Wt({uniforms:this.copyUniforms,vertexShader:vr.vertexShader,fragmentShader:vr.fragmentShader,premultipliedAlpha:!0,blending:Dt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new pe,this._oldClearAlpha=1,this._basic=new Qe,this._fsQuad=new _h(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,n),this.renderTargetsVertical[a].setSize(i,n),this.separableBlurMaterials[a].uniforms.invSize.value=new Ie(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Cs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Cs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const n=[],a=[];for(let r=1;r<e;r+=2){const o=t[r],l=r+1<e?t[r+1]:0,h=o+l;n.push((r*o+(r+1)*l)/h),a.push(h)}return new Wt({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Cs.BlurDirectionX=new Ie(1,0);Cs.BlurDirectionY=new Ie(0,1);const Ey={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ie(1/1024,1/512)}},vertexShader:`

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

		}`},Xe=.04,Ka=Y*.5*Xe,Za=be*.5*Xe;function Rt(s){return(s-Y*.5)*Xe}function xt(s){return(s-be*.5)*Xe}function Ay(s){return s/Xe+Y*.5}function jc(s){return s/Xe+be*.5}function Pt(s,e,t){return s===void 0||t>=.999?e:s+(e-s)*t}const ed=[new H(-Ka,0,-Za),new H(Ka,0,-Za),new H(-Ka,0,Za),new H(Ka,0,Za)],Fo=new H;function Cy(s,e=44,t=70){const i=vi.degToRad(t),n=Math.cos(i),a=Math.sin(i),r=.65;s.fov=e,s.updateProjectionMatrix();let o=24,l=140;for(let c=0;c<20;c++){const d=(o+l)*.5;s.position.set(0,d*a,r+d*n),s.lookAt(0,0,r),s.updateMatrixWorld(!0);let u=!0;for(let f=0;f<ed.length;f++)if(Fo.copy(ed[f]).project(s),Math.abs(Fo.x)>.985||Math.abs(Fo.y)>.985){u=!1;break}u?l=d:o=d}const h=l;return{camY:h*a,camZ:r+h*n,lookZ:r}}const td=240,Mr=1.85,id=360,Ja=160,nd=80,sd=96,ad=280,Qa=64,rd=72,od=96,ld=32,hd=12,cd=18,Bo=520;function Fu(s){const e=Math.max(.24,s.radius*Xe);return s.shape==="orb"?Math.max(.38,e*1.675):s.shape==="ring"?Math.max(.45,e*1.45):Math.max(.36,e*1.55)}function Sn(s,e,t){return s<e?e:s>t?t:s}function dd(s=!1){return new Wt({defines:{HOLLOW:s?1:0},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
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

        // 深色轮廓隔开母舰的亮甲板和紧邻的弹体，环弹保持中空。
        vec3 rim = vec3(.009, .002, .016);
        #if HOLLOW
          float alpha = smoothstep(.45, .53, r) * (1. - smoothstep(.94, 1., r));
          float body = smoothstep(.54, .61, r) * (1. - smoothstep(.8, .86, r));
          vec3 col = mix(rim, vCol * 1.18, body);
          col += vec3(.38, .31, .15) * (1. - smoothstep(.0, .08, abs(r - .67)));
        #else
          float edge = 1. - smoothstep(.78, .88, r);
          float alpha = max(edge, .24 * (1. - smoothstep(.8, 1., r)));
          vec3 col = mix(vCol * .65, rim, edge);
          col = mix(col, vCol * 1.14, 1. - smoothstep(.54, .63, r));
          col = mix(col, vec3(1.1, 1.07, 1.04), 1. - smoothstep(.30, .40, r));
        #endif
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function ud(s){const e={uTime:{value:0},uAlpha:{value:1},uOverload:{value:0}};return{material:new Wt({uniforms:e,transparent:!0,depthWrite:!1,blending:Dt,side:kt,vertexShader:`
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
    `}),uniforms:e}}class Ry{group=new Ei;playerBulletMesh;enemyBulletOrbMesh;enemySpecialRimMesh;enemySpecialBodyMesh;enemySpecialCoreMesh;enemyRingBulletMesh;pickupMesh;sparkMesh;ringMesh;smokeMesh;debrisMesh;telegraphMesh;stormDroneMesh;playerLaserMesh;playerLaserUniforms;orbitalBeamMesh;orbitalBeamUniforms;beamFlareMesh;beamChargeRing;hitboxOuterMesh;hitboxCoreMesh;leftContrail=[];rightContrail=[];contrailGeo;contrailPosArr;contrailColArr;contrailMesh;lastPhase="title";arcGeo;arcPosArr;arcColArr;arcLines;arcVertexCursor=0;dummy=new Tt;tmpColor=new pe;disposables=[];constructor(e){const t=new Tn(.16,0);t.scale(.82,.65,3.6);const i=new Qe({color:16777215,blending:Dt,transparent:!0,opacity:.88,depthWrite:!1,toneMapped:!1});this.playerBulletMesh=this.makeInstanced(t,i,td,6);const n=new qt(1,1);n.rotateX(-Math.PI*.5);const a=dd();this.enemyBulletOrbMesh=this.makeInstanced(n,a,id,30),this.enemyBulletOrbMesh.setColorAt(0,new pe("#ff2e63"));const r=new Tn(.56,0),o=new Qe({transparent:!0,color:new pe(1573394),depthTest:!1,depthWrite:!1});this.enemySpecialRimMesh=this.makeInstanced(r,o,Ja,31);const l=new Tn(.41,0),h=new Qe({transparent:!0,color:16777215,depthTest:!1,depthWrite:!1,toneMapped:!1});this.enemySpecialBodyMesh=this.makeInstanced(l,h,Ja,32),this.enemySpecialBodyMesh.setColorAt(0,new pe("#ff2e63"));const c=new Tn(.21,0),d=new Qe({transparent:!0,color:new pe(1.12,1.12,1.12),depthTest:!1,depthWrite:!1,toneMapped:!1});this.enemySpecialCoreMesh=this.makeInstanced(c,d,Ja,33);const u=new qt(2,2).rotateX(-Math.PI*.5),f=dd(!0);this.enemyRingBulletMesh=this.makeInstanced(u,f,nd,31),this.enemyRingBulletMesh.setColorAt(0,new pe("#ff4d9e"));const p=new Tn(.48,0),v=new Qe({color:16777215,toneMapped:!1});this.pickupMesh=this.makeInstanced(p,v,sd,8),this.pickupMesh.setColorAt(0,new pe("#34f59a"));const m=new qt(1,1);m.rotateX(-Math.PI*.5);const g=new Qe({map:e.softGlow,color:16777215,transparent:!0,opacity:.76,blending:Dt,depthWrite:!1,toneMapped:!1});this.sparkMesh=this.makeInstanced(m,g,ad,12),this.sparkMesh.setColorAt(0,new pe("#ff9244"));const M=new gh(.76,1,28);M.rotateX(-Math.PI*.5);const _=new Qe({color:16777215,transparent:!0,opacity:.82,blending:Dt,depthWrite:!1,side:kt,toneMapped:!1});this.ringMesh=this.makeInstanced(M,_,Qa,13),this.ringMesh.setColorAt(0,new pe("#56dcf8"));const S=new qt(1,1);S.rotateX(-Math.PI*.5);const w=new Qe({map:e.smoke,color:16777215,transparent:!0,opacity:.68,depthWrite:!1});this.smokeMesh=this.makeInstanced(S,w,rd,7);const A=new vh(.42,0),y=new an({color:new pe(5398644),metalness:.82,roughness:.34,emissive:new pe(8925198),emissiveIntensity:.65});this.debrisMesh=this.makeInstanced(A,y,od,9);const b=new qt(1,1);b.rotateX(-Math.PI*.5);const R=new Qe({color:new pe(1.45,.24,.42),transparent:!0,opacity:.36,blending:Dt,depthWrite:!1,toneMapped:!1});this.telegraphMesh=this.makeInstanced(b,R,ld,3);const x=new Tn(.4,0),D=new Qe({color:new pe(.55,1.48,1.75),toneMapped:!1});this.stormDroneMesh=this.makeInstanced(x,D,hd,10);const I=new qt(1,1);I.rotateX(-Math.PI*.5);const B=ud(!1);this.playerLaserUniforms=B.uniforms,this.playerLaserMesh=new Pe(I,B.material),this.playerLaserMesh.visible=!1,this.playerLaserMesh.renderOrder=11,this.group.add(this.playerLaserMesh);const L=ud(!0);this.orbitalBeamUniforms=L.uniforms,this.orbitalBeamMesh=new Pe(I,L.material),this.orbitalBeamMesh.visible=!1,this.orbitalBeamMesh.renderOrder=15,this.group.add(this.orbitalBeamMesh);const O=new Qe({map:e.softGlow,color:new pe(.36,.88,1.06),transparent:!0,opacity:.72,blending:Dt,depthWrite:!1,toneMapped:!1});this.beamFlareMesh=new Pe(I,O),this.beamFlareMesh.visible=!1,this.beamFlareMesh.renderOrder=16,this.group.add(this.beamFlareMesh);const C=new Qe({color:new pe(.55,1.42,1.65),transparent:!0,opacity:.8,blending:Dt,depthWrite:!1,side:kt,toneMapped:!1});this.beamChargeRing=new Pe(M,C),this.beamChargeRing.visible=!1,this.beamChargeRing.renderOrder=16,this.group.add(this.beamChargeRing);const k=new Ir(.24,16);k.rotateX(-Math.PI*.5);const z=new Qe({color:new pe(731718),transparent:!0,opacity:.85,depthTest:!1,depthWrite:!1});this.hitboxOuterMesh=new Pe(k,z),this.hitboxOuterMesh.renderOrder=34,this.group.add(this.hitboxOuterMesh);const N=new Ir(.14,14);N.rotateX(-Math.PI*.5);const X=new Qe({color:new pe(.75,1.25,1.38),depthTest:!1,depthWrite:!1,toneMapped:!1});this.hitboxCoreMesh=new Pe(N,X),this.hitboxCoreMesh.renderOrder=35,this.group.add(this.hitboxCoreMesh);const re=(cd-1)*2*6;this.contrailPosArr=new Float32Array(re*3),this.contrailColArr=new Float32Array(re*4),this.contrailGeo=new Ut,this.contrailGeo.setAttribute("position",new di(this.contrailPosArr,3)),this.contrailGeo.setAttribute("color",new di(this.contrailColArr,4)),this.contrailGeo.setDrawRange(0,0);const xe=new Qe({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Dt,side:kt});this.contrailMesh=new Pe(this.contrailGeo,xe),this.contrailMesh.frustumCulled=!1,this.contrailMesh.renderOrder=8,this.group.add(this.contrailMesh),this.arcPosArr=new Float32Array(Bo*2*3),this.arcColArr=new Float32Array(Bo*2*3),this.arcGeo=new Ut,this.arcGeo.setAttribute("position",new di(this.arcPosArr,3)),this.arcGeo.setAttribute("color",new di(this.arcColArr,3)),this.arcGeo.setDrawRange(0,0);const $=new vu({vertexColors:!0,transparent:!0,opacity:.92,blending:Dt,depthWrite:!1,toneMapped:!1});this.arcLines=new lm(this.arcGeo,$),this.arcLines.frustumCulled=!1,this.arcLines.renderOrder=18,this.group.add(this.arcLines),this.disposables.push(I,B.material,L.material,O,C,k,z,N,X,this.contrailGeo,xe,this.arcGeo,$)}makeInstanced(e,t,i,n){const a=new js(e,t,i);return a.count=0,a.frustumCulled=!1,a.renderOrder=n,this.group.add(a),this.disposables.push(e,t),a}pushArcSegment(e,t,i,n,a,r,o,l,h){if(this.arcVertexCursor>>1>=Bo)return;const d=this.arcVertexCursor*3;this.arcPosArr[d]=e,this.arcPosArr[d+1]=t,this.arcPosArr[d+2]=i,this.arcPosArr[d+3]=n,this.arcPosArr[d+4]=a,this.arcPosArr[d+5]=r,this.arcColArr[d]=o,this.arcColArr[d+1]=l,this.arcColArr[d+2]=h,this.arcColArr[d+3]=o,this.arcColArr[d+4]=l,this.arcColArr[d+5]=h,this.arcVertexCursor+=2}addOrganicArc3D(e,t,i,n,a,r,o,l,h,c,d,u,f){const p=n-e,v=r-i,m=Math.hypot(p,v);if(m<.08||o<2)return;const g=-v/m,M=p/m,_=y=>{const b=Math.sin(y*127.1+h*311.7)*43758.5453;return(b-Math.floor(b))*2-1};let S=e,w=t,A=i;for(let y=1;y<=o;y++){const b=y/o,R=Math.sin(b*Math.PI),x=y===o?0:_(y*19.3)*l*(.35+.65*R),D=y===o?0:_(y*37.7)*l*.25*R,I=e+p*b+g*x,B=t+(a-t)*b+D,L=i+v*b+M*x;if(this.pushArcSegment(S,w,A,I,B,L,c,d,u),f&&y>1&&y<o-1&&(y===Math.floor(o*.35)||y===Math.floor(o*.72))){const O=_(y*53.1)>=0?1:-1,C=Math.min(1.6,Math.max(.45,l*1.45)),k=p/m,z=v/m,N=I+(k*.35+g*O*.85)*C*.55,X=L+(z*.35+M*O*.85)*C*.55,Z=N+(k*.55+g*O*.7)*C*.55,re=X+(z*.55+M*O*.7)*C*.55;this.pushArcSegment(I,B,L,N,B+.05,X,c*.82,d*.82,u*.88),this.pushArcSegment(N,B+.05,X,Z,B+.08,re,c*.62,d*.62,u*.72)}S=I,w=B,A=L}}updateWingtipContrails(e,t,i,n,a,r,o){e.phase!==this.lastPhase&&((e.phase==="playing"||e.phase==="title")&&(this.leftContrail.length=0,this.rightContrail.length=0),this.lastPhase=e.phase);const l=(e.stage.scrollSpeed*1.55+105)*Xe*t,h=f=>{let p=0;for(let v=0;v<f.length;v++){const m=f[v];m.z+=l,m.alpha-=t*3.1,m.alpha>.015&&(f[p++]=m)}f.length=p};h(this.leftContrail),h(this.rightContrail);const c=e.player;if(c.alive||e.phase==="title"){const f=Sn(Math.max(Math.abs(c.vx)/240,Math.abs(c.roll)/.55)*.88+.14,0,1),p=Math.cos(a),v=Math.sin(a),m=.24,g=(M,_)=>{const S=_*r,w=i+S*p,A=m+S*v,y=n+o;M.push({x:w,y:A,z:y,alpha:.44*f}),M.length>cd&&M.shift()};g(this.leftContrail,-1),g(this.rightContrail,1)}let d=0;const u=f=>{if(!(f.length<2))for(let p=1;p<f.length;p++){const v=f[p-1],m=f[p],g=(p-1)/(f.length-1),M=p/(f.length-1),_=.018+g*.045,S=.018+M*.045,w=v.alpha*g,A=m.alpha*M,y=(b,R,x,D)=>{const I=d*3,B=d*4;this.contrailPosArr[I]=b,this.contrailPosArr[I+1]=R,this.contrailPosArr[I+2]=x,this.contrailColArr[B]=.86,this.contrailColArr[B+1]=.96,this.contrailColArr[B+2]=1,this.contrailColArr[B+3]=D,d++};y(v.x-_,v.y,v.z,w),y(v.x+_,v.y,v.z,w),y(m.x-S,m.y,m.z,A),y(v.x+_,v.y,v.z,w),y(m.x+S,m.y,m.z,A),y(m.x-S,m.y,m.z,A)}};u(this.leftContrail),u(this.rightContrail),this.contrailGeo.setDrawRange(0,d),d>0&&(this.contrailGeo.attributes.position.needsUpdate=!0,this.contrailGeo.attributes.color.needsUpdate=!0)}update(e,t,i,n,a,r,o,l,h){const c=this.dummy,d=this.tmpColor;this.arcVertexCursor=0,this.updateWingtipContrails(e,n,a,r,o,l,h);let u=0;for(let R=0;R<e.playerBullets.length&&u<td;R++){const x=e.playerBullets[R],D=Rt(Pt(x.prevX,x.x,i)),I=xt(Pt(x.prevY,x.y,i)),B=-Math.atan2(x.vy,x.vx)-Math.PI*.5;if(c.position.set(D,.36,I),c.rotation.set(0,B,0),x.kind==="missile")c.scale.set(1.25,1.05,1.15),d.setRGB(1.85,.92,.28);else if(x.kind==="laser_bolt"||x.kind==="storm_laser")c.scale.set(.82,.85,1.65),d.setRGB(1.25,.65,1.85);else if(x.kind==="wingman")c.scale.set(.72,.78,.95),d.setRGB(.45,1.45,1.72);else{const L=x.pierce>0||x.width>=16;c.scale.set(L?1.3:.92,.95,L?1.52:1.24),d.setRGB(.4,1.48,1.85)}c.updateMatrix(),this.playerBulletMesh.setMatrixAt(u,c.matrix),this.playerBulletMesh.setColorAt(u,d),u++}this.playerBulletMesh.count=u,u>0&&(this.playerBulletMesh.instanceMatrix.needsUpdate=!0,this.playerBulletMesh.instanceColor&&(this.playerBulletMesh.instanceColor.needsUpdate=!0));let f=0,p=0,v=0;for(let R=0;R<e.enemyBullets.length;R++){const x=e.enemyBullets[R],D=Rt(Pt(x.prevX,x.x,i)),I=xt(Pt(x.prevY,x.y,i)),B=Fu(x);if(x.shape==="orb"){if(f>=id)continue;const L=B*2;c.position.set(D,Mr,I),c.rotation.set(0,0,0),c.scale.set(L,1,L),c.updateMatrix(),this.enemyBulletOrbMesh.setMatrixAt(f,c.matrix),d.set(x.color||"#ff2e63"),this.enemyBulletOrbMesh.setColorAt(f,d),f++}else if(x.shape==="ring"){if(v>=nd)continue;c.position.set(D,Mr,I),c.rotation.set(0,0,0),c.scale.setScalar(B),c.updateMatrix(),this.enemyRingBulletMesh.setMatrixAt(v,c.matrix),d.set(x.color||"#ff4d9e").multiplyScalar(1.12),this.enemyRingBulletMesh.setColorAt(v,d),v++}else{if(p>=Ja)continue;const L=x.shape==="needle"?2.25:x.shape==="diamond"?1.38:1.1,O=x.shape==="needle"?-Math.atan2(x.vy,x.vx)-Math.PI*.5:e.time*4.5+x.id;c.position.set(D,Mr,I),c.rotation.set(0,O,0),c.scale.set(B,B*.8,B*L),c.updateMatrix(),this.enemySpecialRimMesh.setMatrixAt(p,c.matrix),this.enemySpecialBodyMesh.setMatrixAt(p,c.matrix),this.enemySpecialCoreMesh.setMatrixAt(p,c.matrix),d.set(x.color||"#ff2e63").multiplyScalar(1.12),this.enemySpecialBodyMesh.setColorAt(p,d),p++}}this.enemyBulletOrbMesh.count=f,f>0&&(this.enemyBulletOrbMesh.instanceMatrix.needsUpdate=!0,this.enemyBulletOrbMesh.instanceColor&&(this.enemyBulletOrbMesh.instanceColor.needsUpdate=!0)),this.enemySpecialRimMesh.count=p,this.enemySpecialBodyMesh.count=p,this.enemySpecialCoreMesh.count=p,p>0&&(this.enemySpecialRimMesh.instanceMatrix.needsUpdate=!0,this.enemySpecialBodyMesh.instanceMatrix.needsUpdate=!0,this.enemySpecialCoreMesh.instanceMatrix.needsUpdate=!0,this.enemySpecialBodyMesh.instanceColor&&(this.enemySpecialBodyMesh.instanceColor.needsUpdate=!0)),this.enemyRingBulletMesh.count=v,v>0&&(this.enemyRingBulletMesh.instanceMatrix.needsUpdate=!0,this.enemyRingBulletMesh.instanceColor&&(this.enemyRingBulletMesh.instanceColor.needsUpdate=!0));let m=0;for(let R=0;R<e.pickups.length&&m<sd;R++){const x=e.pickups[R],D=Rt(Pt(x.prevX,x.x,i)),I=xt(Pt(x.prevY,x.y,i)),B=.88+.12*Math.sin(e.time*7+x.id),L=(x.kind==="score_gem"?.72:1)*B;c.position.set(D,.65,I),c.rotation.set(e.time*1.4,e.time*2.4+x.id,0),c.scale.setScalar(L),c.updateMatrix(),this.pickupMesh.setMatrixAt(m,c.matrix),x.kind==="score_gem"?d.setRGB(.22,1.18,.62):x.kind==="energy"?d.setRGB(.25,1.18,1.45):x.kind==="power_up"?d.setRGB(1.45,1.15,.25):x.kind==="heal"?d.setRGB(.26,1.32,.68):x.kind==="weapon_laser"?d.setRGB(1.05,.48,1.52):x.kind==="weapon_missile"?d.setRGB(1.48,.7,.22):d.setRGB(.32,1.25,1.55),this.pickupMesh.setColorAt(m,d),m++}this.pickupMesh.count=m,m>0&&(this.pickupMesh.instanceMatrix.needsUpdate=!0,this.pickupMesh.instanceColor&&(this.pickupMesh.instanceColor.needsUpdate=!0));for(let R=0;R<e.enemies.length;R++){const x=e.enemies[R];if(x.turrets.length===0)continue;const D=Pt(x.prevX,x.x,i),I=Pt(x.prevY,x.y,i),B=x.isBoss?.88:.64;for(let L=0;L<x.turrets.length;L++){const O=x.turrets[L];if(!O.destroyed)continue;const C=D+O.offsetX,k=I+O.offsetY;if(e.phase==="playing"&&e.dt>0&&Math.random()<e.dt*9&&t.spawn(e,{kind:"smoke",x:C+(Math.random()-.5)*O.radius*.55,y:k+(Math.random()-.5)*O.radius*.45,vx:(Math.random()-.5)*20,vy:-36-Math.random()*26,size:7+Math.random()*5,endSize:22+Math.random()*12,color:"#1a1e28",alpha:.62,life:.5+Math.random()*.35,rotation:Math.random()*Math.PI*2,vr:(Math.random()-.5)*2.4,additive:!1}),Math.sin(e.time*5.8+O.offsetX*.73)>.45){const N=Math.floor(e.time*32),X=Rt(C),Z=xt(k),re=O.radius*Xe*.68,xe=(N*1.9+O.offsetX)%(Math.PI*2),$=xe+2.2+Math.sin(N*3.1)*.85,ie=X+Math.cos(xe)*re,_e=Z+Math.sin(xe)*re,Ae=X+Math.cos($)*re,me=Z+Math.sin($)*re;if(this.addOrganicArc3D(ie,B,_e,Ae,B+.08,me,5,.22,N*17+Math.round(O.offsetX),.65,1.42,1.65,!1),e.phase==="playing"&&e.dt>0&&Math.random()<e.dt*11){const Ue=Math.random()*Math.PI*2,mt=50+Math.random()*82;t.spawn(e,{kind:"spark",x:C+Math.cos($)*O.radius*.6,y:k+Math.sin($)*O.radius*.6,vx:Math.cos(Ue)*mt,vy:Math.sin(Ue)*mt,size:2.1+Math.random()*1.3,endSize:.4,color:Math.random()<.5?"#ffffff":"#7cf4ff",alpha:.92,life:.12+Math.random()*.09,rotation:Ue,additive:!0})}}}}let g=0,M=0,_=0,S=0;for(let R=0;R<e.particles.length;R++){const x=e.particles[R];if(!x.active)continue;const D=1-Sn(x.life/Math.max(.001,x.maxLife),0,1),I=(x.size+(x.endSize-x.size)*D)*Xe;if(I<=.02)continue;const B=Rt(Pt(x.prevX,x.x,i)),L=xt(Pt(x.prevY,x.y,i)),O=Math.max(0,1-D);if(x.kind==="spark"||x.kind==="glow"||x.kind==="trail"){if(g>=ad)continue;const C=Math.hypot(x.vx,x.vy),k=C>4?-Math.atan2(x.vy,x.vx):x.rotation,z=x.kind==="spark",N=z?Math.max(2.2,Math.min(5.5,C*.018)):1;c.position.set(B,x.kind==="glow"?.95:.85,L),c.rotation.set(0,k,0),z?c.scale.set(I*1.55*N,1,I*.72):c.scale.set(I*1.42,1,I*1.42),c.updateMatrix(),this.sparkMesh.setMatrixAt(g,c.matrix),d.set(x.color||"#ff9244");const X=x.kind==="glow"?.88:z?1.48:.92;d.multiplyScalar(O*X),this.sparkMesh.setColorAt(g,d),g++}else if(x.kind==="ring"){if(M>=Qa)continue;c.position.set(B,.78,L),c.rotation.set(0,0,0),c.scale.setScalar(Math.max(.14,I)),c.updateMatrix(),this.ringMesh.setMatrixAt(M,c.matrix),d.set(x.color||"#56dcf8"),d.multiplyScalar(O*O*1.55),this.ringMesh.setColorAt(M,d),M++}else if(x.kind==="smoke"){if(_>=rd)continue;c.position.set(B,.42,L),c.rotation.set(0,x.rotation,0),c.scale.setScalar(I*1.65*(.75+.35*O)),c.updateMatrix(),this.smokeMesh.setMatrixAt(_,c.matrix),_++}else if(x.kind==="debris"){if(S>=od)continue;c.position.set(B,.56,L),c.rotation.set(x.rotation*1.35,x.rotation,x.rotation*.75),c.scale.setScalar(Math.max(.16,I*1.45)),c.updateMatrix(),this.debrisMesh.setMatrixAt(S,c.matrix),S++}}for(let R=0;R<e.skills.empWaves.length&&M<Qa;R++){const x=e.skills.empWaves[R];!x.active||x.alpha<=.02||(c.position.set(Rt(x.x),.92,xt(x.y)),c.rotation.set(0,0,0),c.scale.setScalar(Math.max(.3,x.radius*Xe)),c.updateMatrix(),this.ringMesh.setMatrixAt(M,c.matrix),d.setRGB(.45*x.alpha*1.75,1.45*x.alpha*1.75,1.85*x.alpha*1.75),this.ringMesh.setColorAt(M,d),M++)}for(let R=0;R<e.lightningArcs.length;R++){const x=e.lightningArcs[R];if(x.life<=0)continue;const D=Sn(x.life/Math.max(.01,x.maxLife),0,1);d.set(x.color||"#68f4ff"),this.addOrganicArc3D(Rt(x.x1),.95,xt(x.y1),Rt(x.x2),.95,xt(x.y2),6,.34,Math.floor(e.time*40)+R*19,d.r*1.45*D,d.g*1.45*D,d.b*1.45*D,!0)}let w=0;for(let R=0;R<e.telegraphs.length&&w<ld;R++){const x=e.telegraphs[R];if(!x.active||x.timer<=0)continue;if(x.kind==="target_ring"){M<Qa&&(c.position.set(Rt(x.x1),.52,xt(x.y1)),c.rotation.set(0,0,0),c.scale.setScalar(Math.max(.5,x.width*.5*Xe)),c.updateMatrix(),this.ringMesh.setMatrixAt(M,c.matrix),d.setRGB(1.65,.28,.45),this.ringMesh.setColorAt(M,d),M++);continue}const D=Rt(x.x1),I=xt(x.y1),B=Rt(x.x2),L=xt(x.y2),O=B-D,C=L-I,k=Math.hypot(O,C);if(k<.1)continue;const z=-Math.atan2(C,O)+Math.PI*.5;c.position.set((D+B)*.5,-.25,(I+L)*.5),c.rotation.set(0,z,0),c.scale.set(Math.max(.24,x.width*Xe*.85),1,k),c.updateMatrix(),this.telegraphMesh.setMatrixAt(w,c.matrix),w++}this.sparkMesh.count=g,g>0&&(this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0)),this.ringMesh.count=M,M>0&&(this.ringMesh.instanceMatrix.needsUpdate=!0,this.ringMesh.instanceColor&&(this.ringMesh.instanceColor.needsUpdate=!0)),this.smokeMesh.count=_,_>0&&(this.smokeMesh.instanceMatrix.needsUpdate=!0),this.debrisMesh.count=S,S>0&&(this.debrisMesh.instanceMatrix.needsUpdate=!0),this.telegraphMesh.count=w,w>0&&(this.telegraphMesh.instanceMatrix.needsUpdate=!0);let A=0;if(e.skills.storm.active){const R=e.skills.storm.drones;for(let x=0;x<R.length&&A<hd;x++){const D=R[x];c.position.set(Rt(D.x),.78,xt(D.y)),c.rotation.set(0,e.time*4+x,0),c.scale.setScalar(1),c.updateMatrix(),this.stormDroneMesh.setMatrixAt(A,c.matrix),A++}}this.stormDroneMesh.count=A,A>0&&(this.stormDroneMesh.instanceMatrix.needsUpdate=!0);const y=e.playerLaser;if(y.active&&y.intensity>.02&&y.y-y.endY>4){const R=Rt(y.x),x=xt(y.y),D=xt(y.endY),I=Math.abs(x-D),B=Math.max(.45,y.width*Xe*(y.overloaded?2.1:1.65));this.playerLaserUniforms.uTime.value=e.time,this.playerLaserUniforms.uAlpha.value=Sn(y.intensity,0,1),this.playerLaserUniforms.uOverload.value=y.overloaded?1:0,this.playerLaserMesh.visible=!0,this.playerLaserMesh.position.set(R,.62,(x+D)*.5),this.playerLaserMesh.scale.set(B,1,I);const L=Math.floor(e.time*40);this.addOrganicArc3D(R,.72,x,R,.72,D,Sn(Math.floor(I/1.4),6,16),B*.34,L*13+7,.55,1.38,1.65,y.overloaded)}else this.playerLaserMesh.visible=!1;const b=e.skills.beam;if(b.active){const R=Rt(b.x),x=xt(b.y-28),D=xt(e.visibleTop-40);if(b.phase==="charge"){const I=Sn(1-b.timer/.35,0,1),B=Math.max(.4,4.4*(1-I*.78));this.orbitalBeamMesh.visible=!1,this.beamChargeRing.visible=!0,this.beamChargeRing.position.set(R,.95,x),this.beamChargeRing.scale.setScalar(B),this.beamFlareMesh.visible=!0;const L=1.4+I*2.8;this.beamFlareMesh.position.set(R,1,x),this.beamFlareMesh.scale.set(L,1,L),this.addOrganicArc3D(R,.95,x,R,.95,D,10,.14,Math.floor(e.time*48),.55,1.35,1.6,!1)}else{const I=Math.abs(x-D),B=1+.05*Math.sin(e.time*54),L=b.phase==="fade"?Sn(b.timer/.35,0,1):1,O=Math.max(1.2,b.width*Xe*1.9*B),C=O*.5;this.orbitalBeamUniforms.uTime.value=e.time,this.orbitalBeamUniforms.uAlpha.value=L*.86,this.orbitalBeamUniforms.uOverload.value=1,this.orbitalBeamMesh.visible=!0,this.orbitalBeamMesh.position.set(R,1.05,(x+D)*.5),this.orbitalBeamMesh.scale.set(O,1,I),this.beamChargeRing.visible=!1,this.beamFlareMesh.visible=!0;const k=Math.max(1.8,C*1.75);this.beamFlareMesh.position.set(R,1.12,x),this.beamFlareMesh.scale.set(k,1,k*.82);const z=Math.floor(e.time*42),N=Sn(Math.floor(I/1.8),10,20);this.addOrganicArc3D(R-C*.48,1.15,x,R-C*.44,1.15,D,N,C*.28,z*17+11,.42*L,1.38*L,1.62*L,!0),this.addOrganicArc3D(R+C*.48,1.15,x,R+C*.44,1.15,D,N,C*.28,z*19+47,1.12*L,.52*L,1.58*L,!0),this.addOrganicArc3D(R,1.22,x,R,1.22,D,N,C*.22,z*23+83,1.15*L,1.28*L,1.38*L,!1);for(let X=0;X<3;X++){const Z=-Math.PI*.5+(X-1)*.92+Math.sin(z*1.7+X*4.3)*.3,re=C*(.72+(z+X*5)%4*.12);this.addOrganicArc3D(R,1.18,x,R+Math.cos(Z)*re,1.18,x+Math.sin(Z)*re,4,.25,z*29+X*13,.55*L,1.35*L,1.55*L,!1)}}}else this.orbitalBeamMesh.visible=!1,this.beamFlareMesh.visible=!1,this.beamChargeRing.visible=!1;if(this.arcGeo.setDrawRange(0,this.arcVertexCursor),this.arcVertexCursor>0&&(this.arcGeo.attributes.position.needsUpdate=!0,this.arcGeo.attributes.color.needsUpdate=!0),e.phase!=="title"&&e.player.alive){const R=.92+.1*Math.sin(e.time*12);this.hitboxOuterMesh.visible=!0,this.hitboxOuterMesh.position.set(a,1.92,r),this.hitboxOuterMesh.scale.setScalar(R),this.hitboxCoreMesh.visible=!0,this.hitboxCoreMesh.position.set(a,1.94,r),this.hitboxCoreMesh.scale.setScalar(R)}else this.hitboxOuterMesh.visible=!1,this.hitboxCoreMesh.visible=!1}dispose(){for(let e=0;e<this.disposables.length;e++)this.disposables[e].dispose()}}const ja=7,er=3,fd=2,pd=4,Py=-11.5,md=35.5;class Dy{group=new Ei;fogColor=new pe(792874);bayUniforms;cloudMesh;speedLineMesh;wispMesh;clouds=[];speedLines=[];wisps=[];dummy=new Tt;tmpColor=new pe;disposables=[];bgParallaxX=0;bulletTimeAmount=0;activeClouds=ja;activeSpeedLines=er;wispsEnabled=!0;constructor(e,t,i){const n=t.get("bg_stage1"),a=n instanceof HTMLImageElement?n.naturalWidth||720:n.width||720,r=n instanceof HTMLImageElement?n.naturalHeight||1280:n.height||1280,o=md*(r/Math.max(1,a)),l=new Vt(n);l.colorSpace=_t,l.wrapS=br,l.wrapT=ws,l.anisotropy=Math.min(12,i),l.minFilter=Ci,l.magFilter=Ht,l.needsUpdate=!0,this.disposables.push(l);const h=[],c=[];for(let S=0;S<pd;S++)h.push(new bt(0,0,1,0)),c.push(new H(0,0,0));this.bayUniforms={uMap:{value:l},uAircraft:{value:new H},uTileSize:{value:new Ie(md,o)},uScroll:{value:0},uParallaxX:{value:0},uTime:{value:0},uBossIntensity:{value:0},uBulletTime:{value:0},uLightPos:{value:h},uLightCol:{value:c}};const d=new qt(148,210);d.rotateX(-Math.PI*.5);const u=new Wt({uniforms:this.bayUniforms,depthWrite:!1,fog:!1,vertexShader:`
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
      `}),f=new Pe(d,u);f.position.set(0,Py,-4),f.renderOrder=-10,this.group.add(f),this.disposables.push(d,u);const p=new qt(1,1);p.rotateX(-Math.PI*.5);const v=new Qe({map:e.cloud,color:16777215,transparent:!0,opacity:.075,depthWrite:!1});this.cloudMesh=new js(p,v,ja),this.cloudMesh.frustumCulled=!1,this.cloudMesh.renderOrder=-4,this.initClouds(),this.group.add(this.cloudMesh),this.disposables.push(p,v);const m=new qt(.048,1);m.rotateX(-Math.PI*.5);const g=new Qe({color:16777215,transparent:!0,opacity:.085,blending:Dt,depthWrite:!1});this.speedLineMesh=new js(m,g,er),this.speedLineMesh.frustumCulled=!1,this.speedLineMesh.renderOrder=2,this.initSpeedLines(),this.group.add(this.speedLineMesh),this.disposables.push(m,g);const M=new qt(1,1);M.rotateX(-Math.PI*.5);const _=new Qe({map:e.cloud,color:new pe(13427960),transparent:!0,opacity:.034,depthWrite:!1});this.wispMesh=new js(M,_,fd),this.wispMesh.frustumCulled=!1,this.wispMesh.renderOrder=14,this.initWisps(),this.group.add(this.wispMesh),this.disposables.push(M,_)}createSeededRand(e){let t=e;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}initClouds(){const e=this.createSeededRand(9187),t=[{y:-2.6,count:2,speed:1.55,sizeMin:6.2,sizeMax:10.5,tint:new pe(14215414)},{y:-5.4,count:3,speed:1.12,sizeMin:8,sizeMax:13.5,tint:new pe(12112104)},{y:-8.2,count:2,speed:.78,sizeMin:10.5,sizeMax:16,tint:new pe(9482962)}];let i=0;for(const n of t)for(let a=0;a<n.count&&i<ja;a++){const o=(i%2===0?-1:1)*(7.5+e()*8.5),l=n.sizeMin+e()*(n.sizeMax-n.sizeMin),h=l*(.68+e()*.34);this.clouds.push({x:o,y:n.y+(e()-.5)*.5,zOffset:e()*92,scaleX:l,scaleZ:h,rotY:(e()-.5)*.8,speedMult:n.speed,tint:n.tint}),this.cloudMesh.setColorAt(i,n.tint),i++}this.cloudMesh.instanceColor&&(this.cloudMesh.instanceColor.needsUpdate=!0)}initSpeedLines(){const e=this.createSeededRand(3319),t=new pe(8972031),i=new pe(14218495);for(let n=0;n<er;n++){const r=(n%2===0?-1:1)*(8.6+e()*6.5),o=n%3===0?i:t;this.speedLines.push({x:r,y:-.6+e()*2.2,zOffset:e()*66,length:2.2+e()*4.4,speedMult:2.5+e()*2,tint:o}),this.speedLineMesh.setColorAt(n,o)}this.speedLineMesh.instanceColor&&(this.speedLineMesh.instanceColor.needsUpdate=!0)}initWisps(){const e=this.createSeededRand(5521);for(let t=0;t<fd;t++)this.wisps.push({x:(t%2===0?-1:1)*(8.2+e()*6.4),y:2.5+e()*.6,zOffset:e()*78,scaleX:5.5+e()*4.2,scaleZ:9+e()*5.8,rotY:(e()-.5)*.3,speedMult:3.1+e()*.8,tint:new pe(14216447)})}applyQuality(e){this.activeClouds=e.tier==="low"?3:ja,this.cloudMesh.count=this.activeClouds,this.activeSpeedLines=Math.min(er,e.speedLineCount),this.speedLineMesh.count=this.activeSpeedLines,this.wispsEnabled=e.foregroundWisps,this.wispMesh.visible=this.wispsEnabled}update(e,t,i,n,a){const r=e.stage.bgOffset*Xe,l=Math.max(-1,Math.min(1,(270-e.player.x)/270))*1.45;this.bgParallaxX+=(l-this.bgParallaxX)*Math.min(1,i*5.5);const h=e.skills.bulletTime.active?1:0;this.bulletTimeAmount+=(h-this.bulletTimeAmount)*Math.min(1,i*8),this.bayUniforms.uAircraft.value.copy(n),this.bayUniforms.uTime.value=e.time,this.bayUniforms.uBossIntensity.value=t,this.bayUniforms.uBulletTime.value=this.bulletTimeAmount,this.bayUniforms.uParallaxX.value=this.bgParallaxX,this.bayUniforms.uScroll.value=r*.92/this.bayUniforms.uTileSize.value.y;const c=this.bayUniforms.uLightPos.value,d=this.bayUniforms.uLightCol.value;for(let m=0;m<pd;m++)if(m<a.length){const g=a[m];c[m].set(Rt(g.x),xt(g.y),Math.max(2.5,g.radius*Xe*1.4),Math.min(1.2,g.intensity)),this.tmpColor.set(g.color||"#ff9244"),d[m].set(this.tmpColor.r,this.tmpColor.g,this.tmpColor.b)}else c[m].w=0;const u=e.stage.cloudSpeedMult,f=this.dummy,p=92;for(let m=0;m<this.activeClouds;m++){const g=this.clouds[m],M=(g.zOffset+r*g.speedMult*u)%p-52;f.position.set(g.x+this.bgParallaxX*.55,g.y,M),f.rotation.set(0,g.rotY,0),f.scale.set(g.scaleX,1,g.scaleZ),f.updateMatrix(),this.cloudMesh.setMatrixAt(m,f.matrix)}this.cloudMesh.instanceMatrix.needsUpdate=!0;const v=66;for(let m=0;m<this.activeSpeedLines;m++){const g=this.speedLines[m],M=(g.zOffset+r*g.speedMult)%v-36;f.position.set(g.x,g.y,M),f.rotation.set(0,0,0),f.scale.set(1,1,g.length),f.updateMatrix(),this.speedLineMesh.setMatrixAt(m,f.matrix)}if(this.speedLineMesh.instanceMatrix.needsUpdate=!0,this.wispsEnabled){for(let g=0;g<this.wisps.length;g++){const M=this.wisps[g],_=(M.zOffset+r*M.speedMult*u)%78-42;f.position.set(M.x+this.bgParallaxX*.9,M.y,_),f.rotation.set(0,M.rotY,0),f.scale.set(M.scaleX,1,M.scaleZ),f.updateMatrix(),this.wispMesh.setMatrixAt(g,f.matrix)}this.wispMesh.instanceMatrix.needsUpdate=!0}}dispose(){for(let e=0;e<this.disposables.length;e++)this.disposables[e].dispose()}}function Ly(s,e=!1){const t=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,l=new Ut;l.morphTargetsRelative=o;let h=0;for(let c=0;c<s.length;++c){const d=s[c];let u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(t){let c=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+c);c+=s[u].attributes.position.count}l.setIndex(d)}for(const c in a){const d=gd(a[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(const c in r){const d=r[c][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<r[c].length;++v)f.push(r[c][v][u]);const p=gd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function gd(s){let e,t,i,n=-1,a=0;for(let h=0;h<s.length;++h){const c=s[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=c.count*t}const r=new e(a),o=new di(r,t,i);let l=0;for(let h=0;h<s.length;++h){const c=s[h];if(c.isInterleavedBufferAttribute){const d=l/t;for(let u=0,f=c.count;u<f;u++)for(let p=0;p<t;p++){const v=c.getComponent(u,p);o.setComponent(u+d,p,v)}}else r.set(c.array,l);l+=c.count*t}return n!==void 0&&(o.gpuType=n),o}function Iy(s){return new Wt({uniforms:{uMap:{value:s}},transparent:!0,depthWrite:!0,vertexShader:`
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
    `})}function ky(){const s={uRatio:{value:1},uFlash:{value:0}};return{material:new Wt({uniforms:s,transparent:!0,depthWrite:!1,side:kt,vertexShader:`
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
    `}),uniforms:s}}function Uy(){const s=[];function e(r,o,l,h,c){const d=new pe(o),u=new di(new Float32Array(r.attributes.position.count*3),3);for(let f=0;f<u.count;f++)u.setXYZ(f,d.r,d.g,d.b);r.setAttribute("color",u),s.push(r.translate(l,h,c))}const t=2831687,i=12633806,n=14395751;e(new Mi(.73,.79,.16,24),t,0,-.09,0),e(new Mi(.64,.71,.08,24),n,0,.015,0),e(new Mi(.51,.65,.24,12),6714246,0,.16,0),e(new Mi(.43,.52,.08,12),i,0,.31,0),e(new Mi(.32,.38,.07,12),t,0,.38,0),e(new xs(.265,.038,6,20).rotateX(Math.PI/2),n,0,.425,0);for(const r of[-1,1]){const o=r*.26;e(new Mi(.083,.083,.76,12).rotateX(Math.PI/2),i,o,.19,.84),e(new Mi(.115,.115,.23,12).rotateX(Math.PI/2),t,o,.19,1.14),e(new Mi(.118,.118,.055,12).rotateX(Math.PI/2),n,o,.19,1.2),e(new Pi(.25,.22,.48),t,o,.21,.55),e(new Pi(.17,.05,.37),10726842,o,.34,.55),e(new Pi(.14,.09,.42),11153718,r*.46,.29,-.07);for(const l of[-.17,-.03,.11])e(new Pi(.12,.03,.05),i,r*.46,.345,l)}const a=Ly(s);for(const r of s)r.dispose();return a}class Ny{pbrCache;spriteMats=new Map;disposableGeos=[];disposableMats=[];matMetalDark;matMetalTurret;matGlowCyan;matCapitalLens;matGlowMagenta;matGlowCrimson;matFlamePlayer;matFlameEnemy;matShield;matFrontShield;matCrater;matGoldHalo;matPurpleHalo;geoUnitPlane;geoFlameCone;geoNozzle;geoTurretBase;matTurretArmor;geoTurretEye;geoReactorCore;geoReactorRing;geoShieldPlane;geoFrontArcShield;geoFrontArcRim;geoSpikeCone;geoMineRing;geoGlowOrb;constructor(e,t){this.pbrCache=t,this.matMetalDark=this.trackMat(new an({color:new pe(1976116),metalness:.85,roughness:.34})),this.matMetalTurret=this.trackMat(new an({color:new pe(4872558),metalness:.82,roughness:.3})),this.matGlowCyan=this.trackMat(new Qe({color:new pe(.32,1.32,1.65),toneMapped:!1})),this.matCapitalLens=this.trackMat(new Qe({color:5411785,toneMapped:!1})),this.matGlowMagenta=this.trackMat(new Qe({color:new pe(1.58,.28,1.35),toneMapped:!1})),this.matGlowCrimson=this.trackMat(new Qe({color:new pe(1.68,.24,.42),toneMapped:!1})),this.matFlamePlayer=this.trackMat(new Qe({map:e.flameNoise,color:new pe(.36,1.28,1.72),transparent:!0,opacity:.92,blending:Dt,depthWrite:!1,side:kt,toneMapped:!1})),this.matFlameEnemy=this.trackMat(new Qe({map:e.flameNoise,color:new pe(1.68,.62,.22),transparent:!0,opacity:.88,blending:Dt,depthWrite:!1,side:kt,toneMapped:!1})),this.matShield=this.trackMat(new Qe({map:e.hexShield,color:new pe(.45,.98,1.12),transparent:!0,opacity:.56,blending:Dt,depthWrite:!1,side:kt})),this.matFrontShield=this.trackMat(new Qe({color:new pe(.28,1.18,1.48),transparent:!0,opacity:.48,blending:Dt,depthWrite:!1,side:kt,toneMapped:!1})),this.matCrater=this.trackMat(new Qe({map:e.scorchCrater,transparent:!0,depthWrite:!1})),this.matGoldHalo=this.trackMat(new Qe({map:e.hexShield,color:new pe(1.05,.82,.28),transparent:!0,opacity:.45,blending:Dt,depthWrite:!1})),this.matPurpleHalo=this.trackMat(new Qe({map:e.hexShield,color:new pe(.95,.36,1.12),transparent:!0,opacity:.48,blending:Dt,depthWrite:!1})),this.geoUnitPlane=this.trackGeo(new qt(1,1)),this.geoUnitPlane.rotateX(-Math.PI*.5),this.geoFlameCone=this.trackGeo(new kr(.17,1.18,10,1,!0)),this.geoFlameCone.rotateX(Math.PI*.5),this.geoFlameCone.translate(0,0,.59),this.geoNozzle=this.trackGeo(new Mi(.14,.19,.4,10)),this.geoNozzle.rotateX(Math.PI*.5),this.geoTurretBase=this.trackGeo(Uy()),this.matTurretArmor=this.trackMat(new an({vertexColors:!0,metalness:.62,roughness:.36})),this.geoTurretEye=this.trackGeo(new Ur(.22,10,8)),this.geoReactorCore=this.trackGeo(new mh(.46,1)),this.geoReactorRing=this.trackGeo(new xs(.82,.06,8,24)),this.geoReactorRing.rotateX(Math.PI*.5),this.geoShieldPlane=this.trackGeo(new qt(3.7,3.7)),this.geoShieldPlane.rotateX(-Math.PI*.5),this.geoFrontArcShield=this.trackGeo(new Mi(1.95,1.95,.56,20,1,!0,-Math.PI*.38,Math.PI*.76)),this.geoFrontArcRim=this.trackGeo(new xs(1.96,.06,8,24,Math.PI*.76)),this.geoFrontArcRim.rotateX(Math.PI*.5),this.geoFrontArcRim.rotateY(Math.PI*.12),this.geoSpikeCone=this.trackGeo(new kr(.14,.48,6)),this.geoSpikeCone.rotateX(Math.PI*.5),this.geoMineRing=this.trackGeo(new xs(.95,.055,8,20)),this.geoMineRing.rotateX(Math.PI*.5),this.geoGlowOrb=this.trackGeo(new Ur(.24,10,8))}trackGeo(e){return this.disposableGeos.push(e),e}trackMat(e){return this.disposableMats.push(e),e}getSpriteMaterials(e,t=16777215,i=0){const n=`${e}_${t.toString(16)}`,a=this.pbrCache.get(e),r=this.spriteMats.get(n);if(r)return{bundle:a,mats:r};const o=this.trackMat(new an({map:a.albedoMap,normalMap:a.normalMap,aoMap:a.ormMap,aoMapIntensity:.65,roughnessMap:a.ormMap,metalnessMap:a.ormMap,metalness:Math.min(1,.92+i),roughness:1,color:new pe(t).multiplyScalar(.8),alphaTest:.06,transparent:!0,depthWrite:!0}));o.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>","diffuseColor *= texture2D(map, vMapUv, -0.65);")},e==="player_jet"&&(o.color.setScalar(1.08),o.metalness=.82,o.roughness=.91,o.normalScale.setScalar(.59),o.envMapIntensity=.59);const l=e==="boss_carrier"||e==="midboss_cruiser";e==="boss_carrier"&&o.color.setRGB(.54,.6,.68);const h=e.startsWith("enemy_"),c=this.trackMat(new an({map:l||h?null:a.albedoMap,color:new pe(l?6845058:h?8688808:2899026),emissive:h?3161161:0,metalness:.72,roughness:.44,side:kt,depthWrite:!0})),d=l?this.trackMat(o.clone()):this.trackMat(Iy(a.albedoMap));d instanceof an&&(d.onBeforeCompile=o.onBeforeCompile,d.emissiveMap=a.albedoMap,d.emissive.setRGB(.12,.075,.045));const u=this.trackMat(new Qe({map:a.shadowMap,transparent:!0,opacity:h?.23:.36,depthWrite:!1})),f={topMat:o,underMat:c,hitFlashMat:d,shadowMat:u};return this.spriteMats.set(n,f),{bundle:a,mats:f}}buildAirframeRig(e,t,i,n=16777215){const{bundle:a,mats:r}=this.getSpriteMaterials(e,n),o=t,l=e==="boss_carrier",h=e==="midboss_cruiser",c=l?346*Xe:h?266*Xe:o/a.aspect,d=l?16*Xe+.074*c:h?-8*Xe+.13*c:0,u=new Ei,f=new Pe(a.mesh.skin,r.topMat);f.scale.set(o,i,c),f.position.z=d,f.renderOrder=4;const p=new Pe(a.mesh.hull,r.underMat);p.scale.copy(f.scale),p.position.z=d,p.renderOrder=3,u.add(f,p);const v=new Pe(this.geoUnitPlane,r.shadowMat);return v.scale.set(o*.92,1,c*.92),v.renderOrder=-2,{root:u,shadowMesh:v,topMesh:f,hitFlashMat:r.hitFlashMat,origTopMat:r.topMat,w:o,h:c}}createPlayerRig(){const e=this.buildAirframeRig("player_jet",88*Xe,.47),t=[],i=e.w*.133,n=e.h*.411;for(const l of[-1,1]){const h=new Pe(this.geoNozzle,this.matMetalDark);h.position.set(l*i,-.02,n),h.scale.set(1.02,1.02,.78),e.root.add(h);const c=new Pe(this.geoFlameCone,this.matFlamePlayer);c.position.set(l*i,-.02,n+.12),c.scale.set(.96,.96,1),c.renderOrder=5,e.root.add(c),t.push(c)}const a=this.trackGeo(new Pi(.06,.05,.32));for(const l of[-1,1]){const h=new Pe(a,this.matGlowCyan);h.position.set(l*e.w*.473,.1,e.h*.092),e.root.add(h)}const r=this.trackMat(new Qe({map:this.pbrCache.get("player_jet").shadowMap,color:new pe(.025,.62,1),transparent:!0,depthWrite:!1,blending:Dt}));r.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`
        float field = texture2D(map, vMapUv).a;
        float rim = 1.0 - smoothstep(.0, .135, abs(field - .42));
        diffuseColor.a *= .14 * smoothstep(.0, .4, field) + rim;
      `)};const o=new Pe(this.trackGeo(new qt(e.w*1.22,e.h*1.22).rotateX(-Math.PI/2)),r);return o.position.y=-.02,o.renderOrder=7,e.root.add(o),{root:e.root,shadowMesh:e.shadowMesh,topMesh:e.topMesh,hitFlashMat:e.hitFlashMat,origTopMat:e.origTopMat,flames:t,shieldMesh:o,baseShadowScaleX:e.w*1.12,baseShadowScaleZ:e.h*1.12,wingSpanWorld:e.w*.47,wingTailZWorld:e.h*.19}}createWingmanRig(){const e=this.buildAirframeRig("wingman",38*Xe,.18),t=new Pe(this.geoFlameCone,this.matFlamePlayer);return t.position.set(0,-.02,e.h*.42),t.scale.set(.55,.55,.85),t.renderOrder=5,e.root.add(t),{root:e.root,shadowMesh:e.shadowMesh,topMesh:e.topMesh,hitFlashMat:e.hitFlashMat,origTopMat:e.origTopMat,flames:[t],baseShadowScaleX:e.w*.88,baseShadowScaleZ:e.h*.88,wingSpanWorld:e.w*.45,wingTailZWorld:e.h*.2}}createEnemyRig(e){switch(e){case"scout":return this.createStandardEnemy("enemy_scout",64,.32,[0],.95);case"interceptor":return this.createInterceptorRig();case"gunship":return this.createStandardEnemy("enemy_gunship",98,.46,[-.177,.177],1.15);case"laser_drone":return this.createLaserDroneRig();case"transport":return this.createTransportRig();case"shield_vanguard":return this.createShieldVanguardRig();case"splitter":return this.createSplitterRig();case"seeker_mine":return this.createSeekerMineRig();case"midboss_cruiser":return this.createMidBossRig();case"boss_carrier":return this.createFinalBossRig()}}addEnemyFlame(e,t,i,n,a,r){const o=new Pe(this.geoFlameCone,this.matFlameEnemy);return o.position.set(t,i,n),o.rotation.y=Math.PI,o.scale.set(a,a,r),o.renderOrder=5,e.add(o),o}createStandardEnemy(e,t,i,n,a,r=16777215){const o=this.buildAirframeRig(e,t*Xe,i,r),l=[];for(let h=0;h<n.length;h++)l.push(this.addEnemyFlame(o.root,n[h]*o.w,0,-o.h*(e==="enemy_scout"?.48:.42),.78*a,1.05*a));return{root:o.root,shadowMesh:o.shadowMesh,topMesh:o.topMesh,hitFlashMat:o.hitFlashMat,origTopMat:o.origTopMat,flames:l,baseShadowScaleX:o.w*.9,baseShadowScaleZ:o.h*.9,wingSpanWorld:o.w*.45,wingTailZWorld:-o.h*.2}}createInterceptorRig(){const e=this.createStandardEnemy("enemy_scout",72,.26,[0],1.05,15915228),t=this.trackGeo(new Pi(.06,.05,.44));for(const i of[-1,1]){const n=new Pe(t,this.matGlowCrimson);n.position.set(i*1.12,.14,-.12),e.root.add(n)}return e}createLaserDroneRig(){const e=this.createStandardEnemy("enemy_laser",80,.28,[0],1),t=new Pe(this.geoGlowOrb,this.matGlowMagenta);return t.scale.set(.75,.55,1.35),t.position.set(0,.22,-.26),e.root.add(t),e.accentMeshes=[t],e}createTransportRig(){const e=this.createStandardEnemy("enemy_gunship",100,.36,[-.177,.177],1,16768918),t=new Pe(this.geoShieldPlane,this.matGoldHalo);return t.scale.setScalar(1.18),t.position.y=.04,t.renderOrder=2,e.root.add(t),e.shieldMesh=t,e}createShieldVanguardRig(){const e=this.createStandardEnemy("enemy_shield_vanguard",84,.38,[-.22,.22],1.05),t=new Pe(this.geoFrontArcShield,this.matFrontShield);t.position.set(0,.12,.28),t.renderOrder=8;const i=new Pe(this.geoFrontArcRim,this.matGlowCyan);i.position.y=.26,t.add(i),e.root.add(t),e.frontShieldMesh=t;const n=new Pe(this.geoGlowOrb,this.matGlowCyan);return n.scale.set(.9,.55,.9),n.position.set(0,.25,-.19),e.root.add(n),e.accentMeshes=[n],e}createSplitterRig(){const e=this.createStandardEnemy("enemy_splitter",72,.3,[-.22,.22],.92),t=[];for(const n of[-1,1]){const a=new Pe(this.geoGlowOrb,this.matGlowMagenta);a.scale.set(.75,.65,1.12),a.position.set(n*.65,.2,-.36),e.root.add(a),t.push(a)}const i=new Pe(this.geoShieldPlane,this.matPurpleHalo);return i.scale.setScalar(.88),i.position.y=.06,i.renderOrder=2,e.root.add(i),e.shieldMesh=i,e.accentMeshes=t,e}createSeekerMineRig(){const e=this.buildAirframeRig("enemy_seeker_mine",56*Xe,.34),t=new Ei;t.position.y=.16;const i=new Pe(this.geoMineRing,this.matMetalTurret);t.add(i);for(let a=0;a<6;a++){const r=a/6*Math.PI*2,o=new Pe(this.geoSpikeCone,this.matGlowCrimson);o.position.set(Math.cos(r)*1.12,0,Math.sin(r)*1.12),o.rotation.y=-r+Math.PI*.5,t.add(o)}e.root.add(t);const n=new Pe(this.geoGlowOrb,this.matGlowCrimson);return n.scale.set(1.15,.85,1.15),n.position.set(0,.22,0),e.root.add(n),{root:e.root,shadowMesh:e.shadowMesh,topMesh:e.topMesh,hitFlashMat:e.hitFlashMat,origTopMat:e.origTopMat,flames:[],spinner:t,accentMeshes:[n],baseShadowScaleX:e.w*.9,baseShadowScaleZ:e.h*.9,wingSpanWorld:e.w*.48,wingTailZWorld:0}}create3DTurret(e,t,i,n,a,r,o){const l=new Ei;l.position.set(t,n+.16,i);const h=new Pe(this.geoTurretBase,this.matTurretArmor);l.scale.setScalar(r);const c=new Pe(this.geoTurretEye,o);c.scale.set(.76,.46,.76),c.position.set(0,.42,0),l.add(h,c),e.add(l);const d=ky();this.trackMat(d.material);const u=new Pe(this.geoUnitPlane,d.material),f=Math.max(a*2.35,2*r);u.scale.set(f,1,f),u.position.set(t,n+.34,i),u.renderOrder=9,e.add(u);const p=new Pe(this.geoUnitPlane,this.matCrater),v=Math.max(a*2.4,2.1*r);return p.scale.set(v,1,v),p.position.set(t,n+.04,i),p.rotation.y=t*.45,p.visible=!1,p.renderOrder=6,e.add(p),{mount:l,hpRingMesh:u,hpUniforms:d.uniforms,craterMesh:p,offsetX:t,offsetZ:i}}createMidBossRig(){const e=this.buildAirframeRig("midboss_cruiser",316*Xe,.72),t=.36,i=[];for(const h of[-1,1])i.push(this.addEnemyFlame(e.root,h*e.w*.125,.04,e.topMesh.position.z-e.h*.47,1.45,2));const n=[this.create3DTurret(e.root,-94*Xe,-8*Xe,t,24*Xe,1.02,this.matCapitalLens),this.create3DTurret(e.root,94*Xe,-8*Xe,t,24*Xe,1.02,this.matCapitalLens)],a=new Ei;a.position.set(0,t+.14,e.topMesh.position.z-e.h*.13);const r=new Pe(this.geoReactorCore,this.matGlowCyan);r.scale.set(.56,.36,.72),a.add(r);const o=new Pe(this.geoReactorRing,this.matGlowCyan);o.scale.setScalar(.62),a.add(o),e.root.add(a);const l=new Pe(this.geoShieldPlane,this.matShield);return l.scale.setScalar(3.55),l.position.y=t+.22,l.visible=!1,l.renderOrder=8,e.root.add(l),{root:e.root,shadowMesh:e.shadowMesh,topMesh:e.topMesh,hitFlashMat:e.hitFlashMat,origTopMat:e.origTopMat,flames:i,turrets:n,reactor:a,shieldMesh:l,baseShadowScaleX:e.w*.94,baseShadowScaleZ:e.h*.94,wingSpanWorld:e.w*.46,wingTailZWorld:-e.h*.42}}createFinalBossRig(){const e=this.buildAirframeRig("boss_carrier",432*Xe,.96),t=.48,i=[];for(const c of[-1,1])i.push(this.addEnemyFlame(e.root,c*e.w*.07,.06,e.topMesh.position.z-e.h*.47,1.85,2.45)),i.push(this.addEnemyFlame(e.root,c*e.w*.21,.02,e.topMesh.position.z-e.h*.47,1.32,1.85));const n=[this.create3DTurret(e.root,-124*Xe,16*Xe,t,29*Xe,1.28,this.matCapitalLens),this.create3DTurret(e.root,124*Xe,16*Xe,t,29*Xe,1.28,this.matCapitalLens)],a=new Ei;a.position.set(0,t+.18,e.topMesh.position.z-e.h*.088);const r=new Pe(this.geoReactorCore,this.matCapitalLens);r.scale.set(.55,.42,.55),a.add(r);const o=new Pe(this.geoReactorRing,this.matCapitalLens);o.scale.setScalar(.61),a.add(o);const l=new Pe(this.geoReactorRing,this.matMetalTurret);l.scale.setScalar(1.02),l.position.y=.05,a.add(l),e.root.add(a);const h=new Pe(this.geoShieldPlane,this.matPurpleHalo);return h.scale.setScalar(4.65),h.position.y=t+.26,h.visible=!1,h.renderOrder=8,e.root.add(h),{root:e.root,shadowMesh:e.shadowMesh,topMesh:e.topMesh,hitFlashMat:e.hitFlashMat,origTopMat:e.origTopMat,flames:i,turrets:n,reactor:a,shieldMesh:h,baseShadowScaleX:e.w*.94,baseShadowScaleZ:e.h*.94,wingSpanWorld:e.w*.46,wingTailZWorld:-e.h*.45}}dispose(){for(let e=0;e<this.disposableGeos.length;e++)this.disposableGeos[e].dispose();for(let e=0;e<this.disposableMats.length;e++)this.disposableMats[e].dispose();this.spriteMats.clear()}}function Fy(s,e,t){const i=Math.abs(e),n=(o,l)=>Math.max(0,1-((i-o)/l)**2),a=(o,l)=>Math.max(0,1-((t-o)/l)**2),r=.13+.28*(1-2*i);if(s==="player_jet")return r+.55*n(0,.093)*a(-.07,.49)+.66*n(0,.063)*a(-.17,.145)+.52*n(.133,.067)*a(.16,.34)+.74*n(.209,.035)*a(.19,.125)+.12*n(.46,.032)*a(.09,.15);if(s==="wingman")return r+.57*n(0,.09)*a(-.05,.53)+.62*n(0,.047)*a(-.17,.14)+.54*n(.086,.057)*a(.27,.34);if(s==="enemy_scout"||s==="enemy_gunship"){const o=s==="enemy_gunship";return r+.62*n(0,.125)*a(0,.52)+.63*n(0,.056)*a(o?.18:.016,.13)+.56*n(o?.176:0,.084)*a(-.31,.32)}return r+.53*n(0,.16)*a(0,.5)+.32*n(.21,.072)*a(-.16,.43)}function By(s,e,t,i){const n=s==="boss_carrier"||s==="midboss_cruiser"?180:s==="player_jet"?100:64,a=[],r=[],o=[],l=[],h=[];function c(g,M){const _=a.length/3,S=g-.5,w=M-.5,A=Fy(s,S,w);return a.push(S,A*.62,w,S,-A*.38,w),r.push(g,1-M,g,1-M),_}for(let g=0;g<=n;g++)for(let M=0;M<=n;M++){const _=M/n,S=g/n,w=c(_,S);h[w]=M===0||g===0||M===n||g===n?-.48:e[Math.round(S*(i-1))*t+Math.round(_*(t-1))]-.48}const d=new Map;function u(g,M){const _=Math.min(g,M)*(2*(n+1)**2)+Math.max(g,M),S=d.get(_);if(S!==void 0)return S;const w=h[g]/(h[g]-h[M]),A=c(vi.lerp(r[2*g],r[2*M],w),1-vi.lerp(r[2*g+1],r[2*M+1],w));if(s.startsWith("enemy_")){const y=A*3+1;a[y+3]=vi.lerp(a[y+3],a[y],.72)}return d.set(_,A),A}function f(g,M,_){const S=[];let w=-1,A=-1,y=_;for(const b of[g,M,_]){if(h[y]>0!=h[b]>0){const R=u(y,b);h[b]>0?w=R:A=R,S.push(R)}h[b]>0&&S.push(b),y=b}for(let b=2;b<S.length;b++)o.push(S[0],S[b-1],S[b]),l.push(S[0]+1,S[b]+1,S[b-1]+1);w>=0&&l.push(w,A,A+1,w,A+1,w+1)}for(let g=0;g<n;g++)for(let M=0;M<n;M++){const _=2*(g*(n+1)+M),S=_+2*(n+1);f(_,S,_+2),f(_+2,S,S+2)}const p=new je(a,3),v=new je(r,2);function m(g){const M=new Ut;return M.setAttribute("position",p),M.setAttribute("uv",v),M.setIndex(g),M.computeVertexNormals(),M}return{skin:m(o),hull:m(l)}}function Oy(s){return s instanceof HTMLImageElement?{w:s.naturalWidth||s.width||128,h:s.naturalHeight||s.height||128}:{w:s.width||128,h:s.height||128}}function vd(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const i=t.getContext("2d");if(!i)throw new Error("Failed to create offscreen canvas for PBR sprite generation");return[t,i]}function Md(s,e,t,i,n,a){const o=1/(a*2+1);for(let l=0;l<n;l++){const h=l*i;let c=s[h]*a;for(let d=0;d<=a;d++)c+=s[h+Math.min(i-1,d)];for(let d=0;d<i;d++){t[h+d]=c*o;const u=Math.min(i-1,d+a+1),f=Math.max(0,d-a);c+=s[h+u]-s[h+f]}}for(let l=0;l<i;l++){let h=t[l]*a;for(let c=0;c<=a;c++)h+=t[Math.min(n-1,c)*i+l];for(let c=0;c<n;c++){e[c*i+l]=h*o;const d=Math.min(n-1,c+a+1),u=Math.max(0,c-a);h+=t[d*i+l]-t[u*i+l]}}}function Gy(s,e,t){const{w:i,h:n}=Oy(e),r=Math.min(1,(s==="boss_carrier"||s==="midboss_cruiser"?1024:512)/Math.max(i,n)),o=Math.max(32,Math.round(i*r)),l=Math.max(32,Math.round(n*r)),[,h]=vd(o,l);h.imageSmoothingEnabled=!0,h.imageSmoothingQuality="high",h.clearRect(0,0,o,l),h.drawImage(e,0,0,o,l);const c=h.getImageData(0,0,o,l),d=c.data,u=s==="enemy_scout"||s==="enemy_gunship"||s==="enemy_laser",f=o*l,p=new Float32Array(f),v=new Float32Array(f);for(let z=0;z<f;z++){const N=z*4,X=d[N+3]/255;if(p[z]=X,X>.04){if(u){const $=Math.abs(z%o/o-.5),ie=d[N]-d[N+1],_e=vi.smoothstep(ie,15,75),Ae=d[N]*(.43+d[N+1]/650),me=$>.39&&ie>42;d[N]=me?d[N]:vi.lerp(d[N]*.76,Ae*.73,_e),d[N+1]=me?43:vi.lerp(d[N+1]*.8,Ae*.91,_e),d[N+2]=me?40:vi.lerp(d[N+2]*.87,Ae*1.12,_e)}const Z=d[N]/255,re=d[N+1]/255,xe=d[N+2]/255;v[z]=.299*Z+.587*re+.114*xe}}const m=new Float32Array(f),g=new Float32Array(f),M=new Float32Array(f),_=Math.max(4,Math.min(14,Math.round(Math.min(o,l)*.055)));Md(p,m,M,o,l,_),Md(m,g,M,o,l,Math.max(3,Math.round(_*.65)));const S=new Uint8Array(f*4),w=new Uint8Array(f*4),A=.48,y=.9;for(let z=0;z<l;z++){const N=Math.max(0,z-1),X=Math.min(l-1,z+1);for(let Z=0;Z<o;Z++){const re=Math.max(0,Z-1),xe=Math.min(o-1,Z+1),$=z*o+Z,ie=$*4;if(p[$]<=.02){S[ie]=128,S[ie+1]=128,S[ie+2]=255,S[ie+3]=255,w[ie]=255,w[ie+1]=180,w[ie+2]=0,w[ie+3]=255;continue}if(u&&m[$]<.94){const ee=(1-vi.smoothstep(m[$],.58,.94))*.46;d[ie]=vi.lerp(d[ie],244,ee),d[ie+1]=vi.lerp(d[ie+1],195,ee),d[ie+2]=vi.lerp(d[ie+2],133,ee)}const Ae=v[N*o+re],me=v[N*o+Z],Ue=v[N*o+xe],mt=v[z*o+re],ke=v[z*o+xe],et=v[X*o+re],at=v[X*o+Z],Ve=v[X*o+xe],It=-Ae+Ue-2*mt+2*ke-et+Ve,wt=-Ae-2*me-Ue+et+2*at+Ve,Xt=g[N*o+re],gt=g[N*o+Z],pi=g[N*o+xe],Et=g[z*o+re],oi=g[z*o+xe],ti=g[X*o+re],li=g[X*o+Z],G=g[X*o+xe],hi=-Xt+pi-2*Et+2*oi-ti+G,ut=-Xt-2*gt-pi+ti+2*li+G;let ot=-(It*A+hi*y),ue=wt*A+ut*y,Mt=1;const De=1/Math.hypot(ot,ue,Mt);ot*=De,ue*=De,Mt*=De,S[ie]=Math.max(0,Math.min(255,Math.round((ot*.5+.5)*255))),S[ie+1]=Math.max(0,Math.min(255,Math.round((ue*.5+.5)*255))),S[ie+2]=Math.max(0,Math.min(255,Math.round((Mt*.5+.5)*255))),S[ie+3]=255;const Fe=v[$],P=d[ie]/255,T=d[ie+1]/255,W=d[ie+2]/255,ne=Math.max(P,T,W),te=Math.min(P,T,W),oe=ne>.01?(ne-te)/ne:0,ce=.34+Fe*.52-oe*.22,Q=Math.max(.22,Math.min(.84,ce)),j=.62-Fe*.34+(1-g[$])*.14,le=Math.max(.22,Math.min(.82,j)),U=Math.max(.55,Math.min(1,.72+g[$]*.28));w[ie]=Math.round(U*255),w[ie+1]=Math.round(le*255),w[ie+2]=Math.round(Q*255),w[ie+3]=255}}u&&h.putImageData(c,0,0);const b=new Vt(u?h.canvas:e);b.colorSpace=_t,b.anisotropy=Math.min(8,t),b.minFilter=Ci,b.magFilter=Ht,b.needsUpdate=!0;const R=new Pr(S,o,l,Ri);R.colorSpace=Xi,R.flipY=!0,R.magFilter=Ht,R.minFilter=Ci,R.generateMipmaps=!0,R.needsUpdate=!0;const x=new Pr(w,o,l,Ri);x.colorSpace=Xi,x.flipY=!0,x.magFilter=Ht,x.minFilter=Ci,x.generateMipmaps=!0,x.needsUpdate=!0;const D=28,I=Math.max(48,Math.round(o*.72)),B=Math.max(48,Math.round(l*.72)),[L,O]=vd(I+D*2,B+D*2);O.clearRect(0,0,L.width,L.height),O.filter=`blur(${Math.round(I*.032)}px)`,O.drawImage(e,D,D,I,B),O.filter="none",O.globalCompositeOperation="source-in",O.fillStyle="#040a16",O.fillRect(0,0,L.width,L.height),O.globalCompositeOperation="source-over";const C=new Pn(L);C.colorSpace=_t,C.needsUpdate=!0;const k=By(s,p,o,l);return{id:s,mesh:k,naturalWidth:i,naturalHeight:n,aspect:i/Math.max(1,n),albedoMap:b,normalMap:R,ormMap:x,shadowMap:C,dispose:()=>{k.skin.dispose(),k.hull.dispose(),b.dispose(),R.dispose(),x.dispose(),C.dispose()}}}class zy{bundles=new Map;assets;maxAnisotropy;constructor(e,t){this.assets=e,this.maxAnisotropy=t}get(e){const t=this.bundles.get(e);if(t)return t;const i=this.assets.get(e),n=Gy(e,i,this.maxAnisotropy);return this.bundles.set(e,n),n}prewarmAll(e){const t=["player_jet","wingman","enemy_scout","enemy_gunship","enemy_laser","midboss_cruiser","boss_carrier","enemy_shield_vanguard","enemy_splitter","enemy_seeker_mine"];for(let i=0;i<t.length;i++){const n=this.get(t[i]);e.initTexture(n.albedoMap),e.initTexture(n.normalMap),e.initTexture(n.ormMap),e.initTexture(n.shadowMap)}}dispose(){for(const e of this.bundles.values())e.dispose();this.bundles.clear()}}function jn(s,e){const t=document.createElement("canvas");t.width=s,t.height=e;const i=t.getContext("2d");if(!i)throw new Error("Failed to create 2D canvas for procedural 3D texture");return[t,i]}function Hy(){const[s,e]=jn(256,256);e.clearRect(0,0,256,256);const t=[{x:138,y:142,r:84,a:.24},{x:96,y:146,r:62,a:.2},{x:180,y:148,r:60,a:.18}];for(const a of t){const r=e.createRadialGradient(a.x,a.y,a.r*.08,a.x,a.y,a.r);r.addColorStop(0,`rgba(92, 126, 162, ${a.a})`),r.addColorStop(.55,`rgba(74, 108, 146, ${a.a*.5})`),r.addColorStop(1,"rgba(60, 92, 128, 0)"),e.fillStyle=r,e.beginPath(),e.arc(a.x,a.y,a.r,0,Math.PI*2),e.fill()}const i=[{x:124,y:122,r:82,a:.44},{x:84,y:120,r:60,a:.36},{x:168,y:128,r:62,a:.34},{x:112,y:88,r:54,a:.34},{x:148,y:98,r:48,a:.28},{x:74,y:140,r:42,a:.22},{x:184,y:108,r:40,a:.2}];for(const a of i){const r=e.createRadialGradient(a.x-a.r*.16,a.y-a.r*.16,a.r*.06,a.x,a.y,a.r);r.addColorStop(0,`rgba(248, 250, 255, ${a.a})`),r.addColorStop(.45,`rgba(218, 232, 246, ${a.a*.62})`),r.addColorStop(.78,`rgba(170, 198, 224, ${a.a*.22})`),r.addColorStop(1,"rgba(140, 172, 206, 0)"),e.fillStyle=r,e.beginPath(),e.arc(a.x,a.y,a.r,0,Math.PI*2),e.fill()}const n=new Pn(s);return n.colorSpace=_t,n.needsUpdate=!0,n}function Wy(){const[s,e]=jn(192,192);e.clearRect(0,0,192,192);const t=[{x:96,y:96,r:70,a:.62},{x:72,y:86,r:48,a:.48},{x:122,y:102,r:46,a:.45},{x:94,y:66,r:42,a:.4},{x:104,y:124,r:40,a:.36}];for(const n of t){const a=e.createRadialGradient(n.x,n.y,n.r*.08,n.x,n.y,n.r);a.addColorStop(0,`rgba(42, 46, 56, ${n.a})`),a.addColorStop(.55,`rgba(26, 30, 38, ${n.a*.55})`),a.addColorStop(1,"rgba(16, 18, 24, 0)"),e.fillStyle=a,e.beginPath(),e.arc(n.x,n.y,n.r,0,Math.PI*2),e.fill()}const i=new Pn(s);return i.colorSpace=_t,i.needsUpdate=!0,i}function Vy(){const[s,e]=jn(128,256),t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(255, 255, 255, 1.0)"),t.addColorStop(.28,"rgba(210, 246, 255, 0.90)"),t.addColorStop(.68,"rgba(92, 204, 255, 0.46)"),t.addColorStop(1,"rgba(30, 110, 255, 0.02)"),e.fillStyle=t,e.fillRect(0,0,128,256);let i=1337;const n=()=>(i=i*16807%2147483647,(i-1)/2147483646);for(let r=0;r<44;r++){const o=n()*128,l=n()*256,h=6+n()*16,c=36+n()*88,d=e.createRadialGradient(o,l,1,o,l,c*.5);d.addColorStop(0,"rgba(255, 255, 255, 0.42)"),d.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=d,e.fillRect(o-h*.5,l-c*.5,h,c),e.fillRect(o-h*.5,l-c*.5+256,h,c),e.fillRect(o-h*.5,l-c*.5-256,h,c)}const a=new Pn(s);return a.wrapS=ws,a.wrapT=ws,a.colorSpace=_t,a.needsUpdate=!0,a}function Xy(){const[s,e]=jn(256,256);e.clearRect(0,0,256,256);const t=128,i=128,n=e.createRadialGradient(t,i,86,t,i,122);n.addColorStop(0,"rgba(86, 220, 248, 0)"),n.addColorStop(.55,"rgba(86, 220, 248, 0.08)"),n.addColorStop(.84,"rgba(116, 232, 255, 0.55)"),n.addColorStop(.93,"rgba(215, 250, 255, 0.85)"),n.addColorStop(1,"rgba(86, 220, 248, 0)"),e.fillStyle=n,e.beginPath(),e.arc(t,i,122,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(130, 238, 255, 0.78)",e.lineWidth=2,e.beginPath();for(let r=0;r<6;r++){const o=Math.PI/3*r-Math.PI/6,l=t+Math.cos(o)*108,h=i+Math.sin(o)*108;r===0?e.moveTo(l,h):e.lineTo(l,h)}e.closePath(),e.stroke(),e.strokeStyle="rgba(92, 224, 255, 0.35)",e.lineWidth=1.2,e.setLineDash([8,10]),e.beginPath(),e.arc(t,i,98,0,Math.PI*2),e.stroke(),e.setLineDash([]);const a=new Pn(s);return a.colorSpace=_t,a.needsUpdate=!0,a}function Yy(){const[s,e]=jn(128,128),t=e.createRadialGradient(64,64,2,64,64,62);t.addColorStop(0,"rgba(255, 255, 255, 1)"),t.addColorStop(.24,"rgba(255, 255, 255, 0.72)"),t.addColorStop(.58,"rgba(255, 255, 255, 0.18)"),t.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const i=new Pn(s);return i.colorSpace=_t,i.needsUpdate=!0,i}function qy(){const[s,e]=jn(256,64),t=e.createLinearGradient(0,0,256,0);t.addColorStop(0,"rgba(130, 80, 255, 0)"),t.addColorStop(.14,"rgba(138, 86, 255, 0.28)"),t.addColorStop(.28,"rgba(42, 214, 255, 0.62)"),t.addColorStop(.42,"rgba(176, 246, 255, 0.90)"),t.addColorStop(.5,"rgba(255, 255, 255, 1.0)"),t.addColorStop(.58,"rgba(176, 246, 255, 0.90)"),t.addColorStop(.72,"rgba(42, 214, 255, 0.62)"),t.addColorStop(.86,"rgba(138, 86, 255, 0.28)"),t.addColorStop(1,"rgba(130, 80, 255, 0)"),e.fillStyle=t,e.fillRect(0,0,256,64);const i=new Pn(s);return i.colorSpace=_t,i.needsUpdate=!0,i}function $y(){const[s,e]=jn(160,160);e.clearRect(0,0,160,160);const t=80,i=80,n=e.createRadialGradient(t,i,18,t,i,74);n.addColorStop(0,"rgba(8, 10, 14, 0.96)"),n.addColorStop(.45,"rgba(14, 16, 22, 0.86)"),n.addColorStop(.76,"rgba(22, 24, 30, 0.42)"),n.addColorStop(1,"rgba(18, 20, 26, 0)"),e.fillStyle=n,e.beginPath(),e.arc(t,i,74,0,Math.PI*2),e.fill(),e.fillStyle="#0d1016",e.strokeStyle="#38404d",e.lineWidth=2.2,e.beginPath();const a=14;for(let l=0;l<a;l++){const h=l/a*Math.PI*2,c=l%2===0?44+Math.sin(l*3.7)*5:29+Math.cos(l*5.1)*4,d=t+Math.cos(h)*c,u=i+Math.sin(h)*c;l===0?e.moveTo(d,u):e.lineTo(d,u)}e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(10, 12, 16, 0.9)",e.lineWidth=1.8;for(let l=0;l<8;l++){const h=l*.78+.2;e.beginPath(),e.moveTo(t+Math.cos(h)*16,i+Math.sin(h)*16),e.lineTo(t+Math.cos(h+.08)*42,i+Math.sin(h+.08)*42),e.lineTo(t+Math.cos(h-.05)*62,i+Math.sin(h-.05)*62),e.stroke()}const r=e.createRadialGradient(t,i,2,t,i,22);r.addColorStop(0,"rgba(255, 118, 46, 0.58)"),r.addColorStop(.5,"rgba(140, 38, 16, 0.28)"),r.addColorStop(1,"rgba(20, 10, 8, 0)"),e.fillStyle=r,e.beginPath(),e.arc(t,i,22,0,Math.PI*2),e.fill();const o=new Pn(s);return o.colorSpace=_t,o.needsUpdate=!0,o}function Ky(){const s=Hy(),e=Wy(),t=Vy(),i=Xy(),n=Yy(),a=qy(),r=$y();return{cloud:s,smoke:e,flameNoise:t,hexShield:i,softGlow:n,beamStrip:a,scorchCrater:r,dispose:()=>{s.dispose(),e.dispose(),t.dispose(),i.dispose(),n.dispose(),a.dispose(),r.dispose()}}}const Zy=vi.degToRad(34),tr=44,Jy=50,Qy=70,Oo=-1.05,Go=.43,zo=.38;function si(s,e,t){return s<e?e:s>t?t:s}class jy{hudCanvas;hudCtx;webglCanvas;webglRenderer;scene;camera;envRT;shadowGroup=new Ei;composer;bloomPass;fxaaPass;outputPass;textures;pbrCache;models;env3d;effects3d;playerRig;wingmanRigs=[];enemyPool=new Map;activeEnemies=new Map;hudRenderer;quality;viewport={cssW:Y,cssH:be,scale:1,offsetX:0,offsetY:0,renderScale:1};cameraFit={camY:42,camZ:16,lookZ:.65};camFollowX=0;currentFov=tr;bossAtmosphere=0;letterboxAmount=0;lastDrawCalls=0;contextLost=!1;onContextLost=e=>{e.preventDefault(),this.contextLost=!0};onContextRestored=()=>{this.contextLost=!1,this.resize()};frameLights=[];projVec=new H;raycaster=new xm;ndcVec=new Ie;playPlane=new sn(new H(0,1,0),0);intersectPoint=new H;constructor(e){this.hudCanvas=e.hudCanvas,this.hudRenderer=e.hudRenderer??null,this.quality=e.quality??Ss.high;const t=e.assets??Ms;this.hudCanvas.style.position="relative",this.hudCanvas.style.zIndex="2",this.hudCanvas.style.background="transparent";const i=this.hudCanvas.getContext("2d",{alpha:!0});if(!i)throw new Error("Failed to create transparent 2D HUD context for Renderer3D");this.hudCtx=i;const n=this.hudCanvas.parentElement??document.body,a=n.querySelector("#game-canvas-3d");a&&a.remove();const r=document.createElement("canvas");r.id="game-canvas-3d",r.style.position="absolute",r.style.inset="0",r.style.width="100%",r.style.height="100%",r.style.display="block",r.style.pointerEvents="none",r.style.zIndex="1",n.insertBefore(r,this.hudCanvas),this.webglCanvas=r,r.addEventListener("webglcontextlost",this.onContextLost,!1),r.addEventListener("webglcontextrestored",this.onContextRestored,!1);const o=new gy({canvas:r,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});o.outputColorSpace=_t,o.toneMapping=Xr,o.toneMappingExposure=1.04,o.shadowMap.enabled=!1,o.info.autoReset=!1,this.webglRenderer=o;const l=o.capabilities.getMaxAnisotropy(),h=new pu;this.textures=Ky(),this.pbrCache=new zy(t,l),this.pbrCache.prewarmAll(o),this.env3d=new Dy(this.textures,t,l),h.background=this.env3d.fogColor;const c=new da(o),d=new vy;this.envRT=c.fromScene(d,.04),h.environment=this.envRT.texture,h.environmentIntensity=.38,d.dispose(),c.dispose();const u=new Ac(16773596,1.52);u.position.set(-16,26,-12),h.add(u);const f=new mm(8965375,1715268,.92);h.add(f);const p=new Ac(5425407,.65);p.position.set(14,12,18),h.add(p);const v=new Ti(tr,Y/be,1,180);this.camera=v,this.scene=h,h.add(this.env3d.group),h.add(this.shadowGroup),this.models=new Ny(this.textures,this.pbrCache),this.effects3d=new Ry(this.textures),h.add(this.effects3d.group),this.playerRig=this.models.createPlayerRig(),h.add(this.playerRig.root),this.shadowGroup.add(this.playerRig.shadowMesh);for(let w=0;w<4;w++){const A=this.models.createWingmanRig();A.root.visible=!1,A.shadowMesh.visible=!1,h.add(A.root),this.shadowGroup.add(A.shadowMesh),this.wingmanRigs.push(A)}this.prewarmEnemyPool("scout",10),this.prewarmEnemyPool("interceptor",4),this.prewarmEnemyPool("gunship",3),this.prewarmEnemyPool("laser_drone",3),this.prewarmEnemyPool("shield_vanguard",2),this.prewarmEnemyPool("splitter",3),this.prewarmEnemyPool("seeker_mine",4);const m=new xy(o),g=new wy(h,v),M=new Cs(new Ie(270,480),.17,.13,1.15),_=new Nu(Ey),S=new by;m.addPass(g),m.addPass(M),m.addPass(_),m.addPass(S),this.composer=m,this.bloomPass=M,this.fxaaPass=_,this.outputPass=S,this.setQualityProfile(this.quality)}prewarmEnemyPool(e,t){const i=this.enemyPool.get(e)??[];for(let n=0;n<t;n++){const a=this.models.createEnemyRig(e);a.root.visible=!1,a.shadowMesh.visible=!1,this.scene.add(a.root),this.shadowGroup.add(a.shadowMesh),i.push(a)}this.enemyPool.set(e,i)}acquireEnemyRig(e){const t=this.enemyPool.get(e);if(t&&t.length>0){const n=t.pop();return n.root.visible=!0,n.shadowMesh.visible=!0,n}const i=this.models.createEnemyRig(e);return this.scene.add(i.root),this.shadowGroup.add(i.shadowMesh),i}releaseEnemyRig(e,t){t.root.visible=!1,t.shadowMesh.visible=!1,t.topMesh.material=t.origTopMat;const i=this.enemyPool.get(e)??[];i.push(t),this.enemyPool.set(e,i)}setRigHitFlash(e,t){const i=t?e.hitFlashMat:e.origTopMat;e.topMesh.material!==i&&(e.topMesh.material=i)}setHudRenderer(e){this.hudRenderer=e}setExposure(e){this.webglRenderer.toneMappingExposure=si(e,.4,2.2)}getExposure(){return Number(this.webglRenderer.toneMappingExposure.toFixed(2))}getDrawCalls(){return this.lastDrawCalls}getViewportTransform(){return this.viewport}setQualityProfile(e){this.quality=e;const t=e.tier==="high",i=e.tier==="medium";this.shadowGroup.visible=e.shadows,this.bloomPass.enabled=t||i,this.fxaaPass.enabled=t,this.env3d.applyQuality(e),this.resize()}resize(){const e=this.hudCanvas.parentElement,t=e?e.getBoundingClientRect():this.hudCanvas.getBoundingClientRect(),i=t.width>1?t.width:Y,n=t.height>1?t.height:be,a=Math.min(i/Y,n/be),r=(i-Y*a)*.5,o=(n-be*a)*.5,l=Kd(this.quality);this.viewport={cssW:i,cssH:n,scale:a,offsetX:r,offsetY:o,renderScale:l};const h=Math.max(1,Math.round(i*l)),c=Math.max(1,Math.round(n*l));if((this.hudCanvas.width!==h||this.hudCanvas.height!==c)&&(this.hudCanvas.width=h,this.hudCanvas.height=c),this.webglRenderer.setPixelRatio(l),this.webglRenderer.setSize(i,n,!1),this.camera.aspect=i/Math.max(1,n),this.cameraFit=Cy(this.camera,tr,Qy),this.camera.position.set(this.camFollowX,this.cameraFit.camY,this.cameraFit.camZ),this.camera.lookAt(this.camFollowX*.45,0,this.cameraFit.lookZ),this.camera.updateProjectionMatrix(),!this.bloomPass.enabled&&!this.fxaaPass.enabled)return;this.composer.setPixelRatio(l),this.composer.setSize(i,n);const d=this.quality.tier==="high"?2:4,u=Math.max(64,Math.floor(i*l/d)),f=Math.max(64,Math.floor(n*l/d));this.bloomPass.resolution.set(u,f),this.bloomPass.setSize(u,f);const p=this.fxaaPass.material.uniforms.resolution;p&&p.value.set(1/Math.max(1,i*l),1/Math.max(1,n*l))}clientToGame(e,t,i){const n=Math.max(1,i.width),a=Math.max(1,i.height);this.ndcVec.set((e-i.left)/n*2-1,-((t-i.top)/a*2-1)),this.raycaster.setFromCamera(this.ndcVec,this.camera);const r=this.raycaster.ray.intersectPlane(this.playPlane,this.intersectPoint);return r?{x:Ay(r.x),y:jc(r.z)}:null}collectFrameLights(e,t){const i=this.frameLights;i.length=0;const n=Math.min(4,this.quality.maxDynamicLights);if(n<=0)return;const a=t.getDynamicLights?.();if(a&&a.length>0)for(let r=0;r<a.length&&i.length<n;r++){const o=a[r];o.intensity>.02&&i.push(o)}for(let r=0;r<e.skills.empWaves.length&&i.length<n;r++){const o=e.skills.empWaves[r];!o.active||o.alpha<=.03||i.push({x:o.x,y:o.y,radius:Math.max(120,o.radius*1.15),color:"#38e8ff",intensity:o.alpha*.85})}if(e.skills.beam.active&&i.length<n){const r=e.skills.beam,o=r.phase==="charge"?.55:r.phase==="fade"?.45:.95;i.push({x:r.x,y:Math.max(120,r.y-220),radius:260,color:"#4de4ff",intensity:o})}}render(e,t,i){const n=si(e.unscaledDt||.016666666666666666,.001,.05),a=si(e.renderAlpha??1,0,1);this.textures.flameNoise.offset.y=(this.textures.flameNoise.offset.y-n*6.8)%1;const r=e.boss.active||e.boss.warningActive?1:0;this.bossAtmosphere+=(r-this.bossAtmosphere)*Math.min(1,n*2.8);const o=e.skills.beam.active&&e.skills.beam.phase!=="fade"?1:0;this.letterboxAmount+=(o-this.letterboxAmount)*Math.min(1,n*9);const l=Pt(e.player.prevX,e.player.x,a),h=Pt(e.player.prevY,e.player.y,a),c=Rt(l),d=xt(h),u=1-Math.exp(-n*10),f=si(c*.14,-1.55,1.55);this.camFollowX+=(f-this.camFollowX)*u;const v=e.skills.beam.active||e.skills.storm.active||e.skills.bulletTime.active||e.skills.empWaves.length>0?Jy:tr,m=this.currentFov+(v-this.currentFov)*Math.min(1,n*7.5);Math.abs(m-this.currentFov)>.02&&(this.currentFov=m,this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());let g=0,M=0,_=0;if(e.screen.shakeTime>0&&e.screen.shakeIntensity>0){const A=Math.max(0,e.screen.shakeDuration-e.screen.shakeTime),y=Math.exp(-A*7.5),b=e.screen.shakeIntensity*.042*y,R=e.time;g=(Math.sin(R*43.7)*.65+Math.sin(R*89.3)*.35)*b,M=(Math.cos(R*51.1)*.65+Math.sin(R*73.9)*.35)*b,_=Math.sin(R*37.9)*b*.018}this.camera.position.set(this.camFollowX+g,this.cameraFit.camY+M,this.cameraFit.camZ),this.camera.lookAt(this.camFollowX*.45,0,this.cameraFit.lookZ),_!==0&&this.camera.rotateZ(_),this.camera.updateMatrixWorld(),this.ndcVec.set(0,1),this.raycaster.setFromCamera(this.ndcVec,this.camera);const S=this.raycaster.ray.intersectPlane(this.playPlane,this.intersectPoint);e.visibleTop=S?Math.min(0,jc(S.z)):0,this.collectFrameLights(e,i);const w=this.syncPlayerAndWingmen(e,c,d,a);this.syncEnemies(e,a),this.env3d.update(e,this.bossAtmosphere,n,this.playerRig.root.position,this.frameLights),this.effects3d.update(e,i,a,n,c,d,w,this.playerRig.wingSpanWorld,this.playerRig.wingTailZWorld),this.contextLost||(this.webglRenderer.info.reset(),!this.bloomPass.enabled&&!this.fxaaPass.enabled?this.webglRenderer.render(this.scene,this.camera):this.composer.render(),this.lastDrawCalls=this.webglRenderer.info.render.calls),this.render2DOverlay(e,i,a)}syncPlayerAndWingmen(e,t,i,n){const a=e.player,r=a.alive||e.phase==="title";this.playerRig.root.visible=r,this.playerRig.shadowMesh.visible=r;const o=-si(a.roll,-1,1)*Zy;if(r){this.playerRig.root.position.set(t,.22,i);const l=si(-a.vy/680,-.13,.15);this.playerRig.root.rotation.set(l,0,o);const h=1-Math.abs(Math.sin(o))*.28;this.playerRig.shadowMesh.position.set(t+Go,Oo,i+zo),this.playerRig.shadowMesh.rotation.set(0,0,0),this.playerRig.shadowMesh.scale.set(this.playerRig.baseShadowScaleX*h,1,this.playerRig.baseShadowScaleZ),this.setRigHitFlash(this.playerRig,a.hitFlashTimer>0);const c=this.playerRig.origTopMat;c.opacity=a.invulnTimer>0?.9+.1*Math.abs(Math.sin(e.time*9)):1;const d=.92+si(-a.vy/500,-.15,.35)+Math.sin(e.time*29)*.065;for(let u=0;u<this.playerRig.flames.length;u++)this.playerRig.flames[u].scale.z=d;if(this.playerRig.shieldMesh){const u=this.playerRig.shieldMesh,f=si(a.shieldBreakFlash/.45,0,1);u.visible=a.shield>0||f>0,u.scale.setScalar(f>0?1+(1-f)*.32:1),u.material.opacity=f>0?f:.66+Math.sin(e.time*3.2)*.09}}for(let l=0;l<this.wingmanRigs.length;l++){const h=this.wingmanRigs[l];if(r&&l<a.wingmanUnits.length){const c=a.wingmanUnits[l],d=Rt(Pt(c.prevX,c.x,n)),u=xt(Pt(c.prevY,c.y,n));h.root.visible=!0,h.root.position.set(d,.14,u),h.root.rotation.set(0,-c.angle*.25,-a.roll*.35),h.shadowMesh.visible=!0,h.shadowMesh.position.set(d+Go*.85,Oo,u+zo*.85),h.shadowMesh.rotation.set(0,-c.angle*.25,0)}else h.root.visible=!1,h.shadowMesh.visible=!1}return o}syncEnemies(e,t){const i=new Set;for(let n=0;n<e.enemies.length;n++){const a=e.enemies[n];i.add(a.id);let r=this.activeEnemies.get(a.id);(!r||r.kind!==a.kind)&&(r&&this.releaseEnemyRig(r.kind,r.rig),r={kind:a.kind,rig:this.acquireEnemyRig(a.kind)},this.activeEnemies.set(a.id,r));const o=r.rig,l=Rt(Pt(a.prevX,a.x,t)),h=xt(Pt(a.prevY,a.y,t)),c=a.isBoss?.44:a.isMidBoss?.34:.16;o.root.position.set(l,c,h);let d=1;a.kind==="splitter"&&(a.aiData.isChild??0)>0?d=.62:a.kind==="gunship"&&a.width>100&&(d=1.12),o.root.scale.setScalar(d);const u=a.isBoss||a.isMidBoss?si(-a.vx/480,-.14,.14):si(-a.vx/260,-.38,.38);o.root.rotation.set(0,-a.angle,u);const f=a.isBoss?1.35:a.isMidBoss?1.18:.95;if(o.shadowMesh.position.set(l+Go*f,Oo,h+o.topMesh.position.z+zo*f),o.shadowMesh.rotation.set(0,-a.angle,0),o.shadowMesh.scale.set(o.baseShadowScaleX*d,1,o.baseShadowScaleZ*d),this.setRigHitFlash(o,a.hitFlash>0),o.frontShieldMesh){const v=(a.aiData.frontShield??0)>0;if(o.frontShieldMesh.visible=v,v){const m=1+Math.sin(e.time*9+a.id)*.035;o.frontShieldMesh.scale.set(m,1,m)}}if(o.shieldMesh){const v=a.aiData.invuln!==void 0&&a.aiData.invuln>0,m=a.kind==="transport"||a.kind==="splitter"||v||a.shielded&&a.kind!=="shield_vanguard";o.shieldMesh.visible=m,m&&(o.shieldMesh.rotation.y=-e.time*(a.kind==="transport"?1.1:.85))}if(o.spinner&&(o.spinner.rotation.y=e.time*3.6+a.id),o.accentMeshes){const v=a.kind==="seeker_mine"?14:8.5,m=.88+Math.sin(e.time*v+a.id)*.22;for(let g=0;g<o.accentMeshes.length;g++)o.accentMeshes[g].scale.y=m*.72}if(o.reactor){const v=a.isBoss?4.8+e.boss.phase*2.6:5.5,m=1+Math.sin(e.time*v+a.id)*.14;o.reactor.rotation.y=e.time*(a.isBoss?1.3+e.boss.phase*.45:1.4),o.reactor.scale.set(m,1,m)}if(o.turrets&&a.turrets.length>0)for(let v=0;v<o.turrets.length&&v<a.turrets.length;v++){const m=o.turrets[v],g=a.turrets[v];m.mount.visible=!g.destroyed,m.hpRingMesh.visible=!g.destroyed,m.craterMesh.visible=g.destroyed,g.destroyed||(m.mount.rotation.y=-(g.angle-Math.PI*.5),m.hpUniforms.uRatio.value=si(g.hp/Math.max(1,g.maxHp),0,1),m.hpUniforms.uFlash.value=g.hitFlash>0?1:0)}const p=.9+Math.sin(e.time*36+a.id*1.7)*.18;for(let v=0;v<o.flames.length;v++){const m=a.isBoss?v%2===0?1.35:1.05:a.isMidBoss?1.45:1.02;o.flames[v].scale.z=m*p}}for(const[n,a]of this.activeEnemies.entries())i.has(n)||(this.releaseEnemyRig(a.kind,a.rig),this.activeEnemies.delete(n))}render2DOverlay(e,t,i){const n=this.hudCtx,a=this.viewport;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,this.hudCanvas.width,this.hudCanvas.height);const r=a.scale*a.renderScale;n.setTransform(r,0,0,r,a.offsetX*a.renderScale,a.offsetY*a.renderScale);const o=-a.offsetX/Math.max(.001,a.scale),l=-a.offsetY/Math.max(.001,a.scale),h=a.cssW/Math.max(.001,a.scale),c=a.cssH/Math.max(.001,a.scale);for(let u=0;u<e.enemies.length;u++){const f=e.enemies[u];if(f.isBoss||f.isMidBoss||f.hp<=0||f.hp>=f.maxHp||f.maxHp<=25)continue;const p=Rt(Pt(f.prevX,f.x,i)),v=xt(Pt(f.prevY,f.y,i)-f.height*.55-8);if(this.projVec.set(p,.45,v).project(this.camera),this.projVec.z>1)continue;const m=(this.projVec.x*.5+.5)*a.cssW,g=(-this.projVec.y*.5+.5)*a.cssH,M=(m-a.offsetX)/Math.max(.001,a.scale),_=(g-a.offsetY)/Math.max(.001,a.scale),S=si(f.width*.5,22,54),w=3,A=si(f.hp/f.maxHp,0,1);n.fillStyle="rgba(6, 12, 26, 0.82)",n.fillRect(M-S*.5,_,S,w),n.fillStyle=f.kind==="transport"?"#ffd65c":"#ff3d74",n.fillRect(M-S*.5,_,S*A,w)}if(this.letterboxAmount>.02){const u=20*this.letterboxAmount;n.fillStyle=`rgba(3, 6, 14, ${(.58*this.letterboxAmount).toFixed(3)})`,n.fillRect(o,l,h,u),n.fillRect(o,l+c-u,h,u)}const d=e.screen;if(d.flashAlpha>.01&&(n.save(),n.fillStyle=d.flashColor||"#ffffff",n.globalAlpha=si(d.flashAlpha*.42,0,.42),n.fillRect(o,l,h,c),n.restore()),d.bannerTimer>0&&d.bannerText&&this.renderBanner(n,e),t.renderFloatingTexts&&e.floatingTexts.length>0&&t.renderFloatingTexts(n,e),this.hudRenderer){n.save(),this.hudRenderer(n,e),n.restore(),n.save(),n.globalCompositeOperation="destination-out",n.fillStyle="rgba(0, 0, 0, 0.95)",n.beginPath();const u=.5*c*this.camera.projectionMatrix.elements[5];for(const f of e.enemyBullets){const p=Rt(Pt(f.prevX,f.x,i)),v=xt(Pt(f.prevY,f.y,i));this.projVec.set(p,Mr,v).applyMatrix4(this.camera.matrixWorldInverse);const m=Fu(f)*u/-this.projVec.z;this.projVec.applyMatrix4(this.camera.projectionMatrix);const g=l+(.5-this.projVec.y*.5)*c;if(g-m>110&&g+m<be-140)continue;const M=o+(.5+this.projVec.x*.5)*h;n.moveTo(M+m,g),n.arc(M,g,m,0,Math.PI*2)}n.fill(),n.restore()}}renderBanner(e,t){const i=t.screen,n=si(i.bannerTimer/.35,0,1),a=i.bannerColor||"#38e8ff";if(e.save(),e.globalAlpha=n,e.textAlign="center",e.textBaseline="middle",t.stage.elapsed<3&&i.bannerText===t.stage.actLabel&&i.bannerSubtext){e.font='600 14px "PingFang SC", "Microsoft YaHei", sans-serif';const o=e.measureText(i.bannerSubtext).width+36,l=(Y-o)/2;e.fillStyle="rgba(5, 14, 27, 0.68)",e.fillRect(l,74,o,30),e.fillStyle=a,e.fillRect(l,74,2,30),e.fillRect(l+o-2,74,2,30),e.fillText(i.bannerSubtext,Y/2,89),e.restore();return}const r=248;e.fillStyle="rgba(5, 10, 22, 0.74)",e.fillRect(0,r-38,Y,76),e.fillStyle=a,e.fillRect(0,r-38,Y,2),e.fillRect(0,r+36,Y,2),e.font='800 22px "PingFang SC", "Microsoft YaHei", sans-serif',e.fillStyle="#f2f9ff",e.fillText(i.bannerText,Y*.5,r-9),i.bannerSubtext&&(e.font='600 12px "PingFang SC", "Microsoft YaHei", sans-serif',e.fillStyle=a,e.fillText(i.bannerSubtext,Y*.5,r+17)),e.restore()}dispose(){this.webglCanvas.removeEventListener("webglcontextlost",this.onContextLost,!1),this.webglCanvas.removeEventListener("webglcontextrestored",this.onContextRestored,!1),this.bloomPass.dispose(),this.outputPass.dispose(),this.composer.dispose(),this.envRT.dispose(),this.env3d.dispose(),this.effects3d.dispose(),this.models.dispose(),this.pbrCache.dispose(),this.textures.dispose(),this.webglRenderer.dispose(),this.webglCanvas.remove()}}function $n(s){if(!(typeof navigator>"u")&&typeof navigator.vibrate=="function")try{navigator.vibrate(s)}catch{}}const ir=28,yd=58,Sd=42,nr=470,_d=3400,xd=3e3,Bu=140,bd=44,eS=3.2,wd={1:[{x:-50,y:14}],2:[{x:-52,y:14},{x:52,y:14}],3:[{x:-56,y:18},{x:56,y:18},{x:0,y:-46}],4:[{x:-48,y:12},{x:48,y:12},{x:-86,y:30},{x:86,y:30}]},zn=[0,0,0,0];let yr=0;function tS(){for(let s=0;s<zn.length;s++)zn[s]=0;yr=0}function dt(s){return Math.max(-1,Math.min(1,s/Y*2-1))}function Ui(s,e,t){return s<e?e:s>t?t:s}function iS(s){let e=s.input.moveX,t=s.input.moveY;if(e===0&&t===0){const n=s.input.keys;(n.KeyA||n.ArrowLeft||n.a||n.A)&&(e-=1),(n.KeyD||n.ArrowRight||n.d||n.D)&&(e+=1),(n.KeyW||n.ArrowUp||n.w||n.W)&&(t-=1),(n.KeyS||n.ArrowDown||n.s||n.S)&&(t+=1)}const i=Math.hypot(e,t);return i>1&&(e/=i,t/=i),{dx:e,dy:t}}function ya(s){const e=s.player,t=Ui(Math.floor(e.wingmen),0,qi);for(e.wingmen=t;e.wingmanUnits.length<t;){const n=e.wingmanUnits.length,a=wd[t]?.[n]??{x:-50,y:14},r={x:e.x+a.x*.5,y:e.y+a.y*.5,targetOffsetX:a.x,targetOffsetY:a.y,fireCooldown:.08*n,angle:0};e.wingmanUnits.push(r),zn[n]=0}e.wingmanUnits.length>t&&(e.wingmanUnits.length=t);const i=wd[t];if(i)for(let n=0;n<e.wingmanUnits.length;n++)e.wingmanUnits[n].targetOffsetX=i[n].x,e.wingmanUnits[n].targetOffsetY=i[n].y}function nS(s,e,t){const i=s.player;if(!i.alive)return;i.invulnTimer>0&&(i.invulnTimer=Math.max(0,i.invulnTimer-e)),i.hitFlashTimer>0&&(i.hitFlashTimer=Math.max(0,i.hitFlashTimer-e)),i.shieldBreakFlash>0&&(i.shieldBreakFlash=Math.max(0,i.shieldBreakFlash-e)),i.shield<i.maxShield?(i.shieldRechargeTimer+=e,i.shieldRechargeTimer>=i.shieldRechargeDelay&&(i.shield=i.maxShield,i.shieldRechargeTimer=0,s.pushAudio("shield_recharge",.9,dt(i.x)),s.spawnText(i.x,i.y-40,"护盾充满","#38e8ff",15,!0),t.spawn(s,{kind:"ring",x:i.x,y:i.y,size:16,endSize:64,color:"#38e8ff",alpha:.85,life:.36,additive:!0}))):i.shieldRechargeTimer=0;const n=i.x,a=i.y,{dx:r,dy:o}=iS(s),l=r!==0||o!==0||s.input.mode==="keyboard";if(s.input.mode==="pointer"&&s.input.pointerActive&&r===0&&o===0){const u=Ui(s.input.pointerX,ir,Y-ir),f=Ui(s.input.pointerY,yd,be-Sd);i.targetX=u,i.targetY=f;const p=1-Math.exp(-24*e);i.x+=(u-i.x)*p,i.y+=(f-i.y)*p,e>1e-4&&(i.vx=(i.x-n)/e,i.vy=(i.y-a)/e)}else if(l){if(r!==0)i.vx+=r*_d*e,i.vx=Ui(i.vx,-nr,nr);else{const u=xd*e;Math.abs(i.vx)<=u?i.vx=0:i.vx-=Math.sign(i.vx)*u}if(o!==0)i.vy+=o*_d*e,i.vy=Ui(i.vy,-nr,nr);else{const u=xd*e;Math.abs(i.vy)<=u?i.vy=0:i.vy-=Math.sign(i.vy)*u}i.x+=i.vx*e,i.y+=i.vy*e,i.targetX=i.x,i.targetY=i.y}else i.vx*=Math.exp(-12*e),i.vy*=Math.exp(-12*e);const h=Ui(i.x,ir,Y-ir),c=Ui(i.y,yd,be-Sd);h!==i.x&&(i.x=h,i.vx=0),c!==i.y&&(i.y=c,i.vy=0);const d=Ui(i.vx/340,-1,1);if(i.roll+=(d-i.roll)*(1-Math.exp(-15*e)),yr+=e,yr>=.045){yr=0;const u=11-Math.abs(i.roll)*2.5;t.spawn(s,{kind:"trail",x:i.x-u,y:i.y+30,vx:-i.vx*.08+(Math.random()-.5)*18,vy:150+Math.random()*55,size:5,endSize:1,color:"#38e8ff",alpha:.72,life:.16,additive:!0}),t.spawn(s,{kind:"trail",x:i.x+u,y:i.y+30,vx:-i.vx*.08+(Math.random()-.5)*18,vy:150+Math.random()*55,size:5,endSize:1,color:"#38e8ff",alpha:.72,life:.16,additive:!0})}sS(s,e,t)}function sS(s,e,t){const i=s.player;if(ya(s),i.wingmanUnits.length===0)return;const n=1-Math.exp(-13*e);for(let a=0;a<i.wingmanUnits.length;a++){const r=i.wingmanUnits[a],o=s.time*3.4+a*1.57,l=Math.sin(o)*4.5,h=Math.cos(o*1.3)*5,c=Ui(i.x+r.targetOffsetX+l,18,Y-18),d=Ui(i.y+r.targetOffsetY+h,36,be-24),u=r.x;if(r.x+=(c-r.x)*n,r.y+=(d-r.y)*n,r.angle=Ui((r.x-u)*.06,-.35,.35),r.fireCooldown>0&&(r.fireCooldown=Math.max(0,r.fireCooldown-e)),zn[a]=Math.max(0,(zn[a]??0)-e),zn[a]<=0&&s.enemyBullets.length>0){let f=-1,p=bd*bd;for(let v=0;v<s.enemyBullets.length;v++){const m=s.enemyBullets[v];if(m.y>i.y+32)continue;const g=m.x-r.x,M=m.y-r.y,_=g*g+M*M;_<=p&&(p=_,f=v)}if(f>=0){const v=s.enemyBullets[f];s.enemyBullets.splice(f,1),zn[a]=eS,s.stats.bulletsCleared+=1,s.stats.score+=40,s.player.energy=Math.min(s.player.maxEnergy,s.player.energy+3*s.player.perks.energyGainMult),s.lightningArcs.push({x1:r.x,y1:r.y,x2:v.x,y2:v.y,color:"#67f5ff",life:.14,maxLife:.14,width:2.2}),t.spawnBulletClearBurst(s,v.x,v.y,"#67f5ff"),t.spawnHitSpark(s,v.x,v.y,"#ffffff",5),s.pushAudio("graze",.55,dt(r.x))}}}}function aS(s,e,t=Bu){const i=s.player.x,n=s.player.y,a=t*t;let r=0;for(let o=s.enemyBullets.length-1;o>=0;o--){const l=s.enemyBullets[o],h=l.x-i,c=l.y-n;h*h+c*c<=a&&(s.enemyBullets.splice(o,1),r++,s.stats.bulletsCleared+=1,e.spawnBulletClearBurst(s,l.x,l.y,"#38e8ff"))}return e.spawn(s,{kind:"ring",x:i,y:n,size:20,endSize:t,color:"#38e8ff",alpha:.85,life:.3,additive:!0}),r}function Ou(s,e,t=1,i="bullet"){const n=s.player;if(!n.alive||n.invulnTimer>0||s.skills.beam.active)return!1;const a=i==="collision";if(n.shieldRechargeTimer=0,n.invulnTimer=jf,n.hitFlashTimer=.28,aS(s,e,Bu),n.shield>0){n.shield=Math.max(0,n.shield-1),n.shieldBreakFlash=.45,s.pushAudio("shield_break",1,dt(n.x)),s.addShake(a?12:8,a?.3:.25),s.addFlash(a?"#ff4d6d":"#38e8ff",a?.34:.26),$n([30,20,35]),a?(e.spawnHitSpark(s,n.x,n.y-12,"#ff9b3d",8),s.spawnText(n.x,n.y-40,"机身碰撞!","#ff5c8a",18,!0)):s.spawnText(n.x,n.y-38,"护盾吸收!","#67f5ff",17,!0);const r=s.skills.bulletTime;return n.shield===0&&r.cooldown<=0&&(r.active=!0,r.duration=2,r.timer=2,r.timeScale=.3,r.cooldown=8,s.screen.slowMoScale=.3,s.screen.vignetteColor="#38bdf8",s.screen.vignetteAlpha=.42,s.pushAudio("bullet_time",.95),s.spawnText(n.x,n.y-64,"✦ 星辰凝滞","#a78bfa",18,!0)),!0}return n.hp=Math.max(0,n.hp-t),s.stats.damageTaken+=t,s.stats.noDamage=!1,s.stats.combo=Math.floor(s.stats.combo*.5),s.pushAudio("player_hit",1,dt(n.x)),s.addShake(a?15:13,.36),s.triggerHitStop(a?.07:.055),s.addFlash("#ff3b6b",a?.44:.38),$n([45,25,55]),e.spawnExplosion(s,n.x,n.y,.85,"#ff5c8a"),a?(e.spawnHitSpark(s,n.x,n.y-10,"#ffb74d",10),s.spawnText(n.x,n.y-40,"机身碰撞!","#ff4d6d",19,!0)):s.spawnText(n.x,n.y-38,"护甲受损!","#ff5c8a",18,!0),n.hp<=0&&(n.alive=!1,s.playerLaser.active=!1,e.spawnExplosion(s,n.x,n.y,1.8,"#ff4d7d"),s.addShake(18,.5),s.pushAudio("gameover_jingle",1),s.phase="gameover"),!0}const Lt="#ff2e63",Oi="#ff4d9e",ei="#ff6b3d";function Gu(s){const e=s/Y*2-1;return Math.max(-1,Math.min(1,e))}function Ye(s,e,t){return s<e?e:s>t?t:s}function Cn(s,e){const t=Math.hypot(e.vx,e.vy),i=Math.atan2(e.vy,e.vx),n=e.maxLife??8.5,a={id:s.allocId(),x:e.x,y:e.y,vx:e.vx,vy:e.vy,radius:e.radius??6.5,color:e.color??Lt,coreColor:e.coreColor??"#ffffff",shape:e.shape??"orb",angle:i,speed:t,homingTurnRate:e.homingTurnRate??0,grazed:!1,life:n,maxLife:n,damage:e.damage??1};return s.enemyBullets.push(a),a}function zu(s,e,t,i,n,a,r={}){const o=Math.atan2(n-t,i-e);return Cn(s,{x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,...r})}function _i(s,e,t,i,n,a,r,o={}){if(n<=0)return;if(n===1){Cn(s,{x:e,y:t,vx:Math.cos(i)*r,vy:Math.sin(i)*r,...o});return}const l=i-a*.5,h=a/(n-1);for(let c=0;c<n;c++){const d=l+h*c;Cn(s,{x:e,y:t,vx:Math.cos(d)*r,vy:Math.sin(d)*r,...o})}}function ea(s,e,t,i,n,a,r={}){if(i<=0)return;const o=Math.PI*2/i;for(let l=0;l<i;l++){const h=n+o*l;Cn(s,{x:e,y:t,vx:Math.cos(h)*a,vy:Math.sin(h)*a,...r})}}function Rn(s,e){const t={id:s.allocId(),kind:e.kind,x1:e.x1,y1:e.y1,x2:e.x2,y2:e.y2,width:e.width??12,timer:e.duration,duration:e.duration,color:e.color??Lt,ownerId:e.ownerId??null,active:!0};return s.telegraphs.push(t),t}function rn(s,e,t,i,n={}){const a=e==="score_gem",r={id:s.allocId(),kind:e,x:Ye(t,24,Y-24),y:Ye(i,24,be-24),vx:n.vx??(Math.random()-.5)*80,vy:n.vy??-50-Math.random()*45,radius:a?12:16,value:n.value??(a?260:e==="energy"?35:250),age:0,magnetized:!!n.forceMagnet,forceMagnet:!!n.forceMagnet};return s.pickups.push(r),r}function Nr(s,e,t=3){const i=s.enemyBullets.length;if(i===0)return 0;const n=Math.max(1,Math.ceil(i/14));let a=0,r=0;for(let u=0;u<i;u++){const f=s.enemyBullets[u];a+=f.x,r+=f.y,u%n===0&&e.spawnBulletClearBurst(s,f.x,f.y,"#34f59a")}const o=Ye(a/i,70,Y-70),l=Ye(r/i,110,be*.65),h=Math.max(1,Math.min(t,Math.ceil(i/8))),c=i*120,d=Math.round(c/h);for(let u=0;u<h;u++){const f=h===1?0:(u/(h-1)-.5)*90;rn(s,"score_gem",o+f,l+(Math.random()-.5)*28,{vx:f*1.1,vy:-55-Math.random()*30,value:d,forceMagnet:!0})}return s.enemyBullets.length=0,s.stats.bulletsCleared+=i,s.stats.score+=i*60,i>=4&&s.spawnText(o,l-22,`清弹 x${i} +${c}`,"#34f59a",17,!0),i}function Hu(s,e){for(let t=s.telegraphs.length-1;t>=0;t--)s.telegraphs[t].ownerId===e&&s.telegraphs.splice(t,1)}function Wu(s,e,t,i=1150){return{x2:s+Math.cos(t)*i,y2:e+Math.sin(t)*i}}function Vu(s,e,t,i={}){const n=i.hoverY??118+Math.random()*115,a={id:s.allocId(),kind:"scout",spriteKey:"enemy_scout",x:e,y:t,vx:i.vx??0,vy:i.vy??310,width:62,height:59,radius:24,hp:90,maxHp:90,scoreValue:150,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:.55+Math.random()*.25,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:i.guaranteedDrops?[...i.guaranteedDrops]:[],aiData:{step:0,pattern:i.pattern??0,baseX:Ye(e,56,Y-56),hoverY:n,stayDuration:i.stayDuration??3.8+Math.random()*.9,cruiseVx:i.vx??0,waveAmp:i.waveAmp??54,waveFreq:i.waveFreq??2.1,wavePhase:i.wavePhase??Math.random()*Math.PI,canShoot:i.canShoot===!1?0:1,shotsFired:0,maxShots:2}};return s.enemies.push(a),s.stats.enemiesSpawned++,a}function nn(s,e,t,i={}){const n=i.hoverY??125+Math.random()*95,a={id:s.allocId(),kind:"interceptor",spriteKey:"enemy_scout",x:e,y:t,vx:0,vy:315,width:70,height:66,radius:27,hp:205,maxHp:205,scoreValue:280,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:999,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:i.guaranteedDrops?[...i.guaranteedDrops]:[],aiData:{step:0,hoverY:n,diveSpeed:i.diveSpeed??340,diveAngle:Math.PI*.5,telegraphId:0,sparkTimer:0}};return s.enemies.push(a),s.stats.enemiesSpawned++,a}function _n(s,e,t,i={}){const n=!!i.isSquadLeader,a=n?1350:700,r=n?["energy","score_gem","score_gem"]:["score_gem","score_gem"],o={id:s.allocId(),kind:"gunship",spriteKey:"enemy_gunship",x:e,y:t,vx:0,vy:265,width:n?110:94,height:n?97:83,radius:n?42:36,hp:a,maxHp:a,scoreValue:n?1500:520,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:n?.6:.65,firePatternIndex:0,shielded:!0,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:i.guaranteedDrops?[...i.guaranteedDrops]:r,aiData:{step:0,targetY:i.targetY??(n?182:145+Math.random()*85),anchorX:Ye(e,86,Y-86),cruiseAmp:i.cruiseAmp??(n?110:68),cruisePhase:Math.random()*Math.PI*2,stayDuration:n?28:16,isSquadLeader:n?1:0}};return s.enemies.push(o),s.stats.enemiesSpawned++,o}function xn(s,e,t,i={}){const n={id:s.allocId(),kind:"laser_drone",spriteKey:"enemy_laser",x:e,y:t,vx:0,vy:290,width:78,height:70,radius:29,hp:580,maxHp:580,scoreValue:420,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:.55,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:i.guaranteedDrops?[...i.guaranteedDrops]:["energy","score_gem","score_gem"],aiData:{step:0,targetX:Ye(i.targetX??e,72,Y-72),targetY:i.targetY??140+Math.random()*90,aimAngle:Math.PI*.5,telegraphId:0,burstTimer:0,burstTick:0,cyclesDone:0}};return s.enemies.push(n),s.stats.enemiesSpawned++,n}function bn(s,e={}){const t=e.fromRight??Math.random()>.5,i=t?Y+54:-54,n=e.cruiseY??155+Math.random()*105,a=s.player.hp<=1,r=s.player.shield<=0,o=e.guaranteedDrops?[...e.guaranteedDrops]:[a?"heal":"energy",r?"shield":"energy","score_gem","score_gem","score_gem"],l={id:s.allocId(),kind:"transport",spriteKey:"enemy_gunship",x:i,y:n,vx:t?-64:64,vy:0,width:98,height:86,radius:37,hp:950,maxHp:950,scoreValue:800,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:999,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:o,aiData:{baseY:n,sparkleTimer:0,halfDropDone:0}};return s.enemies.push(l),s.stats.enemiesSpawned++,l}function Td(s){const e=[{id:"cruiser_turret_left",label:"左翼雷霆重炮",offsetX:-82,offsetY:-8,hp:3200,maxHp:3200,radius:27,destroyed:!1,hitFlash:0,fireTimer:1,angle:Math.PI*.5,scoreValue:1600},{id:"cruiser_turret_right",label:"右翼雷霆重炮",offsetX:82,offsetY:-8,hp:3200,maxHp:3200,radius:27,destroyed:!1,hitFlash:0,fireTimer:2.1,angle:Math.PI*.5,scoreValue:1600}],t={id:s.allocId(),kind:"midboss_cruiser",spriteKey:"midboss_cruiser",x:Y*.5,y:-125,vx:0,vy:175,width:276,height:Math.round(276*360/332),radius:78,hp:13500,maxHp:13500,scoreValue:6e3,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:1,firePatternIndex:0,shielded:!0,isMidBoss:!0,isBoss:!1,turrets:e,guaranteedDrops:["power_up","wingman","energy","heal"],aiData:{step:0,invuln:1.5,smokeTimer:0,laserTimer:0,laserTick:0,attackCooldown:.9}};return s.enemies.push(t),s.stats.enemiesSpawned++,s.stage.midBossSpawned=!0,s.boss.active=!0,s.boss.enemyId=t.id,s.boss.name="雷霆级空中巡洋舰",s.boss.subtitle="THUNDER-CLASS AIR CRUISER // MID-BOSS",s.boss.phase=1,s.boss.maxPhases=3,s.boss.hp=t.hp,s.boss.maxHp=t.maxHp,s.boss.warningActive=!0,s.boss.warningTimer=2,s.boss.phaseTransitionTimer=0,s.boss.turretsRemaining=2,s.boss.turretsTotal=2,s.boss.defeated=!1,s.pushAudio("warning_siren",.9,0),s.showBanner("WARNING · 中段强敌接近","雷霆级空中巡洋舰 // 优先摧毁双翼重炮塔",2.6,"#ff6b3d"),s.addShake(6,.35),t}function rS(s,e,t){const i=e.aiData.step??0,n=e.aiData.pattern??0;if(i===0){const a=e.aiData.hoverY??150,r=a-e.y,o=Ye(r*4.2,160,335);if(e.vy=o,e.y+=e.vy*t,n===1){const l=(e.aiData.baseX??e.x)+Math.sin(e.age*(e.aiData.waveFreq??2.1)+(e.aiData.wavePhase??0))*(e.aiData.waveAmp??54)*.5;e.vx=(l-e.x)*4,e.x+=e.vx*t}else e.x+=(e.aiData.cruiseVx??0)*.4*t;e.y>=a-6&&(e.y=a,e.aiData.step=1,e.stateTimer=0,e.aiData.baseX=Ye(e.x,54,Y-54))}else if(i===1){e.stateTimer+=t;const a=e.aiData.baseX??e.x,r=e.x;n===1?(e.x=Ye(a+Math.sin(e.stateTimer*(e.aiData.waveFreq??2.1)+(e.aiData.wavePhase??0))*(e.aiData.waveAmp??54),44,Y-44),e.vy=26,e.y+=e.vy*t):n===2?(e.x=Ye(a+Math.sin(e.stateTimer*1.5+(e.aiData.wavePhase??0))*42,44,Y-44),e.vy=32,e.y+=e.vy*t):(e.x=Ye(a+Math.sin(e.stateTimer*1.35+(e.aiData.wavePhase??0))*30,44,Y-44),e.vy=28,e.y+=e.vy*t),e.vx=(e.x-r)/Math.max(t,.001),(e.aiData.canShoot??1)>0&&(e.aiData.shotsFired??0)<(e.aiData.maxShots??2)&&(e.fireTimer-=t,e.fireTimer<=0&&e.y>=85&&e.y<be*.56&&(e.aiData.shotsFired=(e.aiData.shotsFired??0)+1,e.fireTimer=1.85+Math.random()*.45,zu(s,e.x,e.y+24,s.player.x,s.player.y,178,{radius:6,color:Lt,coreColor:"#ffffff",shape:"orb"}))),(e.stateTimer>=(e.aiData.stayDuration??4)||e.y>320)&&(e.aiData.step=2,e.vx=e.x<Y*.5?-55:55,e.vy=210)}else e.x+=e.vx*t,e.y+=e.vy*t;e.angle=Ye(e.vx*.0022,-.34,.34)}function oS(s,e,t,i){const n=e.aiData.step??0;if(n===0){const a=e.aiData.hoverY??165,r=a-e.y;if(e.vy=Ye(r*4.5,165,340),e.y+=e.vy*t,e.y>=a-5){e.y=a,e.vy=0,e.aiData.step=1,e.stateTimer=0;const o=Math.atan2(s.player.y-e.y,s.player.x-e.x),l=Ye(o,Math.PI*.5-.9,Math.PI*.5+.9);e.aiData.diveAngle=l,e.angle=l-Math.PI*.5;const h=Wu(e.x,e.y,l,1020),c=Rn(s,{kind:"dive_lane",x1:e.x,y1:e.y+16,x2:h.x2,y2:h.y2,width:22,duration:.9,color:Lt,ownerId:e.id});e.aiData.telegraphId=c.id}}else if(n===1){if(e.stateTimer+=t,e.aiData.sparkTimer=(e.aiData.sparkTimer??0)+t,e.aiData.sparkTimer>=.16&&(e.aiData.sparkTimer=0,i.spawn(s,{kind:"spark",x:e.x+(Math.random()-.5)*18,y:e.y-22,vx:(Math.random()-.5)*36,vy:-50-Math.random()*35,size:3.5,endSize:.5,color:ei,life:.22,additive:!0})),e.stateTimer>=.9){e.aiData.step=2;const a=e.aiData.diveAngle??Math.PI*.5,r=e.aiData.diveSpeed??340;e.vx=Math.cos(a)*r,e.vy=Math.sin(a)*r,e.angle=a-Math.PI*.5,Cn(s,{x:e.x,y:e.y+20,vx:Math.cos(a)*195,vy:Math.sin(a)*195,radius:6.5,color:ei,coreColor:"#ffffff",shape:"diamond"})}}else e.x+=e.vx*t,e.y+=e.vy*t,e.aiData.sparkTimer=(e.aiData.sparkTimer??0)+t,e.aiData.sparkTimer>=.08&&(e.aiData.sparkTimer=0,i.spawn(s,{kind:"trail",x:e.x,y:e.y-22,vx:-e.vx*.14,vy:-e.vy*.14,size:7.5,endSize:1,color:ei,alpha:.7,life:.2,additive:!0}))}function lS(s,e,t,i){const n=e.aiData.step??0,a=(e.aiData.isSquadLeader??0)>0;if(e.shielded&&e.hp<e.maxHp*.65&&(e.shielded=!1,i.spawnHitSpark(s,e.x,e.y,"#ff6b3d",10),s.spawnText(e.x,e.y-26,"护盾击破!","#ff9b54",15,!0)),n===0){const r=e.aiData.targetY??175,o=r-e.y;e.vy=Ye(o*3.6,130,275),e.y+=e.vy*t,e.y>=r-4&&(e.y=r,e.vy=0,e.aiData.step=1,e.stateTimer=0)}else if(n===1){e.stateTimer+=t;const r=e.aiData.anchorX??Y*.5,o=e.aiData.cruiseAmp??68,l=e.aiData.cruisePhase??0,h=a?.95:.82,c=Ye(r+Math.sin(e.stateTimer*h+l)*o,64,Y-64);if(e.vx=(c-e.x)*3.4,e.x+=e.vx*t,e.angle=Ye(e.vx*.0014,-.18,.18),e.fireTimer-=t,e.fireTimer<=0){const d=Ye(Math.atan2(s.player.y-e.y,s.player.x-e.x),Math.PI*.22,Math.PI*.78);if(a){const u=e.firePatternIndex%2===1;_i(s,e.x,e.y+34,d,u?5:3,u?.94:.58,u?162:182,{radius:7.5,color:u?ei:Oi,coreColor:"#ffffff",shape:"orb"}),e.firePatternIndex++,e.fireTimer=1.95}else _i(s,e.x,e.y+28,d,3,.64,168,{radius:7,color:Oi,coreColor:"#ffffff",shape:"orb"}),e.fireTimer=2.15}e.stateTimer>=(e.aiData.stayDuration??16)&&(e.aiData.step=2,e.vy=110)}else e.y+=e.vy*t,e.x+=e.vx*.4*t}function hS(s,e,t,i){const n=e.aiData.step??0;if(n===0){const a=e.aiData.targetX??e.x,r=e.aiData.targetY??175,o=a-e.x,l=r-e.y,h=Math.hypot(o,l);if(h<10)e.x=a,e.y=r,e.vx=0,e.vy=0,e.aiData.step=1,e.stateTimer=0;else{const c=Ye(h*4.2,150,310);e.vx=o/h*c,e.vy=l/h*c,e.x+=e.vx*t,e.y+=e.vy*t}}else if(n===1){if(e.stateTimer+=t,e.y+=Math.sin(e.age*3.2)*10*t,e.stateTimer>=e.fireTimer){e.aiData.step=2,e.stateTimer=0;const a=Math.atan2(s.player.y-e.y,s.player.x-e.x),r=Ye(a,Math.PI*.5-.52,Math.PI*.5+.52);e.aiData.aimAngle=r,e.angle=r-Math.PI*.5;const o=Wu(e.x,e.y+26,r,1040),l=Rn(s,{kind:"laser_line",x1:e.x,y1:e.y+26,x2:o.x2,y2:o.y2,width:12,duration:1,color:Lt,ownerId:e.id});e.aiData.telegraphId=l.id}}else if(n===2)e.stateTimer+=t,Math.random()<t*12&&i.spawn(s,{kind:"glow",x:e.x+(Math.random()-.5)*14,y:e.y+26+(Math.random()-.5)*10,vx:0,vy:0,size:7.5,endSize:2,color:Oi,alpha:.78,life:.2,additive:!0}),e.stateTimer>=1&&(e.aiData.step=3,e.stateTimer=0,e.aiData.burstTimer=.36,e.aiData.burstTick=0,i.spawnHitSpark(s,e.x,e.y+28,Lt,6));else if(n===3){if(e.aiData.burstTimer=(e.aiData.burstTimer??0)-t,e.aiData.burstTick=(e.aiData.burstTick??0)-t,e.aiData.burstTick<=0){e.aiData.burstTick=.048;const a=e.aiData.aimAngle??Math.PI*.5;Cn(s,{x:e.x+Math.cos(a)*28,y:e.y+Math.sin(a)*28,vx:Math.cos(a)*470,vy:Math.sin(a)*470,radius:5.5,color:Lt,coreColor:"#ffffff",shape:"needle",maxLife:3})}if((e.aiData.burstTimer??0)<=0){const a=(e.aiData.cyclesDone??0)+1;if(e.aiData.cyclesDone=a,a>=3)e.aiData.step=4,e.vy=-140;else{e.aiData.step=0;const r=e.x<Y*.5?95:-95;e.aiData.targetX=Ye(e.x+r,78,Y-78),e.fireTimer=1.45}}}else e.y+=e.vy*t}function cS(s,e,t,i){e.x+=e.vx*t;const n=e.aiData.baseY??e.y;e.y=n+Math.sin(e.age*2.1)*18,e.angle=Math.sin(e.age*2.1)*.07,e.aiData.sparkleTimer=(e.aiData.sparkleTimer??0)+t,e.aiData.sparkleTimer>=.18&&(e.aiData.sparkleTimer=0,i.spawn(s,{kind:"glow",x:e.x+(Math.random()-.5)*58,y:e.y+(Math.random()-.5)*32,vx:(Math.random()-.5)*20,vy:24+Math.random()*20,size:6,endSize:1.5,color:"#ffd76a",alpha:.72,life:.36,additive:!0})),(e.aiData.halfDropDone??0)===0&&e.hp>0&&e.hp<=e.maxHp*.5&&(e.aiData.halfDropDone=1,rn(s,"score_gem",e.x,e.y+12,{vx:(Math.random()-.5)*70,vy:-45,value:450,forceMagnet:!0}))}function dS(s,e,t,i){(e.aiData.invuln??0)>0?(e.aiData.invuln=Math.max(0,(e.aiData.invuln??0)-t),e.shielded=!0,e.hp=e.maxHp):e.shielded=!1,s.boss.warningTimer>0&&(s.boss.warningTimer=Math.max(0,s.boss.warningTimer-t),s.boss.warningTimer<=0&&(s.boss.warningActive=!1));const n=e.aiData.step??0;if(n===0)e.y+=e.vy*t,e.y>=175&&(e.y=175,e.vy=0,e.aiData.step=1,e.stateTimer=0);else{e.stateTimer+=t;const o=Y*.5+Math.sin(e.stateTimer*.62)*105,l=175+Math.sin(e.stateTimer*1.24)*18;e.vx=(o-e.x)*3,e.vy=(l-e.y)*3,e.x+=e.vx*t,e.y+=e.vy*t,e.angle=Ye(e.vx*7e-4,-.08,.08)}let a=0;e.aiData.smokeTimer=(e.aiData.smokeTimer??0)+t;const r=e.aiData.smokeTimer>=.18;r&&(e.aiData.smokeTimer=0);for(let o=0;o<e.turrets.length;o++){const l=e.turrets[o];if(l.hitFlash>0&&(l.hitFlash=Math.max(0,l.hitFlash-t)),l.destroyed||l.hp<=0){if(l.destroyed=!0,l.hp=0,r){const d=e.x+l.offsetX,u=e.y+l.offsetY;i.spawn(s,{kind:"smoke",x:d+(Math.random()-.5)*14,y:u+(Math.random()-.5)*10,vx:(Math.random()-.5)*18,vy:-26-Math.random()*18,size:10,endSize:22,color:"#5a637d",alpha:.45,life:.55}),Math.random()<.35&&i.spawn(s,{kind:"spark",x:d+(Math.random()-.5)*12,y:u+(Math.random()-.5)*8,vx:(Math.random()-.5)*65,vy:-25+Math.random()*55,size:3.5,endSize:.5,color:ei,life:.22,additive:!0})}continue}a++;const h=e.x+l.offsetX,c=e.y+l.offsetY;if(l.angle=Math.atan2(s.player.y-c,s.player.x-h),n>=1&&(e.aiData.invuln??0)<=0&&(l.fireTimer-=t,l.fireTimer<=0)){l.fireTimer=2.55;const d=Ye(l.angle,Math.PI*.25,Math.PI*.75);_i(s,h,c+18,d,3,.48,168,{radius:7,color:ei,coreColor:"#ffffff",shape:"orb"})}}if(n===1&&(e.aiData.invuln??0)<=0){if(e.aiData.attackCooldown=(e.aiData.attackCooldown??.9)-t,e.aiData.attackCooldown<=0){const o=e.firePatternIndex%3;if(e.firePatternIndex++,o===0||o===1){const l=Ye(Math.atan2(s.player.y-e.y,s.player.x-e.x),Math.PI*.3,Math.PI*.7);_i(s,e.x,e.y+56,l,5,.96,158,{radius:7.5,color:Oi,coreColor:"#ffffff",shape:"orb"}),e.aiData.attackCooldown=2.15}else{e.aiData.step=2,e.aiData.laserTimer=1;const l=e.x-88,h=e.x+88;Rn(s,{kind:"laser_line",x1:l,y1:e.y+44,x2:l,y2:be+20,width:14,duration:1,color:Lt,ownerId:e.id}),Rn(s,{kind:"laser_line",x1:h,y1:e.y+44,x2:h,y2:be+20,width:14,duration:1,color:Lt,ownerId:e.id})}}}else if(n===2){e.aiData.laserTimer=(e.aiData.laserTimer??0)-t;let o=0;for(const l of s.telegraphs)if(l.ownerId===e.id&&l.kind==="laser_line"){const h=e.x+(o===0?-88:88);l.x1=h,l.y1=e.y+44,l.x2=h,l.y2=be+20,o++}(e.aiData.laserTimer??0)<=0&&(e.aiData.step=3,e.aiData.laserTimer=.5,e.aiData.laserTick=0)}else if(n===3){if(e.aiData.laserTimer=(e.aiData.laserTimer??0)-t,e.aiData.laserTick=(e.aiData.laserTick??0)-t,e.aiData.laserTick<=0){e.aiData.laserTick=.055;for(const o of[-88,88])Cn(s,{x:e.x+o,y:e.y+46,vx:0,vy:465,radius:6,color:Lt,coreColor:"#ffffff",shape:"needle",maxLife:2.8})}(e.aiData.laserTimer??0)<=0&&(_i(s,e.x,e.y+58,Math.PI*.5,3,.72,145,{radius:7.5,color:ei,coreColor:"#ffffff",shape:"ring"}),e.aiData.step=1,e.aiData.attackCooldown=2)}s.boss.enemyId===e.id&&(s.boss.hp=Math.max(0,e.hp),s.boss.maxHp=e.maxHp,s.boss.turretsRemaining=a,s.boss.turretsTotal=e.turrets.length)}function Sr(s,e,t,i={}){const n=Math.round(460*(i.hpScale??1)),a={id:s.allocId(),kind:"shield_vanguard",spriteKey:"enemy_shield_vanguard",x:Ye(e,60,Y-60),y:t,vx:0,vy:170,width:84,height:74,radius:30,hp:n,maxHp:n,scoreValue:1350,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:1.5,firePatternIndex:0,shielded:!0,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:i.guaranteedDrops?[...i.guaranteedDrops]:[],aiData:{targetY:i.targetY??195,homeX:Ye(e,76,Y-76),frontShield:1,step:0}};return s.enemies.push(a),s.stats.enemiesSpawned++,a}function Yi(s,e,t,i={}){const n=!!i.isChild,r=Math.round((n?95:290)*(i.hpScale??1)),o={id:s.allocId(),kind:"splitter",spriteKey:n?"enemy_splitter_child":"enemy_splitter",x:Ye(e,42,Y-42),y:t,vx:i.vx??0,vy:n?135:205,width:n?44:70,height:n?44:65,radius:n?16:26,hp:r,maxHp:r,scoreValue:n?420:1100,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:n?1.15:1.4,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:i.guaranteedDrops?[...i.guaranteedDrops]:[],aiData:{targetY:i.targetY??185,isChild:n?1:0,canSplit:n?0:1,homeX:Ye(e,56,Y-56),step:n?1:0}};return s.enemies.push(o),s.stats.enemiesSpawned++,o}function Ol(s,e,t,i={}){const n=Math.round(135*(i.hpScale??1)),a={id:s.allocId(),kind:"seeker_mine",spriteKey:"enemy_seeker_mine",x:Ye(e,44,Y-44),y:t,vx:0,vy:230,width:54,height:54,radius:20,hp:n,maxHp:n,scoreValue:880,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:0,firePatternIndex:0,shielded:!1,isMidBoss:!1,isBoss:!1,turrets:[],guaranteedDrops:i.guaranteedDrops?[...i.guaranteedDrops]:[],aiData:{step:0,lockTimer:.95,chaseTimer:2.3,telegraphCreated:0}};return s.enemies.push(a),s.stats.enemiesSpawned++,a}function uS(s,e,t){const i=e.aiData.targetY??195,n=e.aiData.homeX??Y*.5;if(e.aiData.step===0){e.y+=e.vy*t,e.y>=i&&(e.y=i,e.aiData.step=1,e.stateTimer=0);return}e.stateTimer+=t;const a=e.x;e.x=Ye(n+Math.sin(e.stateTimer*.95)*62,56,Y-56),e.vx=(e.x-a)/Math.max(.001,t),e.vy=14,e.y+=e.vy*t,e.fireTimer-=t,e.fireTimer<=0&&e.y<be-160&&(e.fireTimer=2.15,_i(s,e.x,e.y+30,Math.PI*.5,3,.55,165,{radius:6.5,color:ei,coreColor:"#ffffff",shape:"diamond"}))}function fS(s,e,t){const i=(e.aiData.isChild??0)>0;if(!i&&e.aiData.step===0){const n=e.aiData.targetY??185;e.y+=e.vy*t,e.y>=n&&(e.y=n,e.aiData.step=1,e.stateTimer=0);return}if(e.stateTimer+=t,i)e.vx*=Math.exp(-1.6*t),e.x=Ye(e.x+e.vx*t,34,Y-34),e.y+=(86+e.stateTimer*28)*t,e.angle=Math.sin(e.stateTimer*6+e.id)*.28,e.fireTimer-=t,e.fireTimer<=0&&e.y<be-180&&(e.fireTimer=1.9,zu(s,e.x,e.y+14,s.player.x,s.player.y,175,{radius:6,color:Oi,shape:"orb"}));else{const n=e.aiData.homeX??Y*.5,a=e.x;e.x=Ye(n+Math.sin(e.stateTimer*1.45+e.id)*74,52,Y-52),e.vx=(e.x-a)/Math.max(.001,t),e.y+=28*t,e.angle=Math.sin(e.stateTimer*2.5)*.14,e.fireTimer-=t,e.fireTimer<=0&&e.y<be-170&&(e.fireTimer=2,_i(s,e.x,e.y+24,Math.PI*.5,2,.42,160,{radius:6.5,color:Oi,shape:"diamond"}))}}function pS(s,e,t,i){const n=e.aiData.step??0;if(n===0){e.y+=e.vy*t,e.angle+=t*2.2,e.y>=155&&(e.aiData.step=1,e.vx=0,e.vy=0,e.aiData.lockTimer=.9,Rn(s,{kind:"target_ring",x1:e.x,y1:e.y,x2:e.x,y2:e.y,width:82,duration:.9,color:"#ff3b6b",ownerId:e.id}),Rn(s,{kind:"dive_lane",x1:e.x,y1:e.y,x2:s.player.x,y2:s.player.y,width:22,duration:.9,color:"#ff526c",ownerId:e.id}));return}if(n===1){if(e.angle+=t*7.5,e.aiData.lockTimer=(e.aiData.lockTimer??0)-t,(e.aiData.lockTimer??0)<=0){e.aiData.step=2;const r=s.player.x-e.x,o=s.player.y-e.y,l=Math.hypot(r,o)||1;e.vx=r/l*265,e.vy=o/l*265,Hu(s,e.id)}return}if(e.angle+=t*11,e.aiData.chaseTimer=(e.aiData.chaseTimer??0)-t,s.player.alive){const r=Math.atan2(s.player.y-e.y,s.player.x-e.x),o=Math.atan2(e.vy,e.vx);let l=r-o;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;const h=1.65*t,c=o+Ye(l,-h,h),d=Math.min(340,Math.hypot(e.vx,e.vy)+120*t);e.vx=Math.cos(c)*d,e.vy=Math.sin(c)*d}e.x+=e.vx*t,e.y+=e.vy*t;const a=Math.hypot(s.player.x-e.x,s.player.y-e.y);if((e.aiData.chaseTimer??0)<=0||a<58||e.y>be-54){i.spawnExplosion(s,e.x,e.y,1.15,"#ff4d6d"),s.pushAudio("kill_small",.9,Gu(e.x)),s.addShake(4.5,.14),ea(s,e.x,e.y,6,e.angle,148,{radius:6.5,color:Lt,shape:"orb"}),e.hp=0;const r=s.enemies.indexOf(e);r>=0&&s.enemies.splice(r,1)}}function mS(s,e){const t=new Set;for(let i=0;i<s.enemies.length;i++)s.enemies[i].hp>0&&t.add(s.enemies[i].id);for(let i=s.telegraphs.length-1;i>=0;i--){const n=s.telegraphs[i];if(n.ownerId!==null&&!t.has(n.ownerId)){s.telegraphs.splice(i,1);continue}n.timer-=e,(!n.active||n.timer<=0)&&s.telegraphs.splice(i,1)}}function gS(s,e,t){for(let i=s.enemies.length-1;i>=0;i--){const n=s.enemies[i];if(!n.isBoss){switch(n.age+=e,n.hitFlash>0&&(n.hitFlash=Math.max(0,n.hitFlash-e)),n.kind){case"scout":rS(s,n,e);break;case"interceptor":oS(s,n,e,t);break;case"gunship":lS(s,n,e,t);break;case"laser_drone":hS(s,n,e,t);break;case"transport":cS(s,n,e,t);break;case"shield_vanguard":uS(s,n,e);break;case"splitter":fS(s,n,e);break;case"seeker_mine":pS(s,n,e,t);break;case"midboss_cruiser":dS(s,n,e,t);break}n.isMidBoss||(n.y>be+125||n.age>3.5&&n.y<-125||n.x<-125||n.x>Y+125)&&(Hu(s,n.id),s.enemies.splice(i,1))}}}const vS=165,MS=30,yS=760;let Fr=-20,Gl=-20;function SS(){Fr=-20,Gl=-20}function Xu(s){switch(s){case 1:return{maxWeapon:2,maxWingmen:1};case 2:return{maxWeapon:3,maxWingmen:2};case 3:return{maxWeapon:4,maxWingmen:3};case 4:case 5:return{maxWeapon:ci,maxWingmen:qi}}}const zl=[{id:"chain_lightning",title:"雷霆连锁电弧",tag:"暴击电链",description:"命中概率迸发青紫闪电链，弹跳至周围敌机造成连锁电伤",icon:"⚡",accent:"#38e8ff",maxStacks:3},{id:"overclock_fire",title:"主炮极限超载",tag:"火力爆发",description:"主武器立刻 +1 级，全武器射速 +16%、伤害 +10%",icon:"🔥",accent:"#ff6b4a",maxStacks:2},{id:"extra_wingmen",title:"浮游护卫扩容",tag:"僚机协同",description:"增援 1 架拦截浮游僚机并提升全武器伤害 +8%（满编转 +16% 伤害）",icon:"🛸",accent:"#60f0ff",maxStacks:2},{id:"emp_nova",title:"EMP 超新星",tag:"消弹暴富",description:"EMP 消弹双倍得分并额外回能，冲击波半径与冷却全面强化",icon:"💠",accent:"#5ce1ff",maxStacks:2},{id:"missile_salvo",title:"微导弹齐射舱",tag:"自动锁敌",description:"全武器定时追加 +2 枚自动追踪微导弹，并提升全武器伤害 +6%",icon:"🚀",accent:"#ff9b3d",maxStacks:2},{id:"energy_boost",title:"超频能量核心",tag:"大招连发",description:"击杀、擦弹与拾取充能效率 +40%，并立刻回复 100 点技能能量",icon:"🔋",accent:"#c084fc",maxStacks:3},{id:"kill_shield",title:"猎杀护盾再生",tag:"续航护航",description:"护盾上限 +1 且脱战充能提速 25%，每击杀 12 敌机瞬间补盾",icon:"🛡️",accent:"#4ade80",maxStacks:2},{id:"magnet_convert",title:"全屏翠绿磁暴",tag:"高分连击",description:"极大幅扩张磁吸半径，星徽与道具额外 +35% 得分收益",icon:"🧲",accent:"#34f59a",maxStacks:2},{id:"armor_repair",title:"纳米装甲重构",tag:"生存托底",description:"护甲上限 +1 并立刻回满护甲与护盾，全武器伤害 +6%",icon:"💚",accent:"#34d399",maxStacks:2},{id:"graze_surge",title:"极光擦弹过载",tag:"技巧回能",description:"擦弹感应圈扩大 30%，擦弹获取 2.0 倍能量与高额连击分数",icon:"✨",accent:"#f472b6",maxStacks:2},{id:"pierce_rounds",title:"穿甲离子弹芯",tag:"破盾穿透",description:"主炮弹道穿透 +1 且伤害 +10%，可直接贯穿重盾先锋正面护盾",icon:"🔱",accent:"#38bdf8",maxStacks:2},{id:"cryo_field",title:"绝对零度力场",tag:"控场减速",description:"周围敌弹减速 18%，护盾恢复加快 15%，大幅拓展躲弹空间",icon:"❄️",accent:"#7dd3fc",maxStacks:2},{id:"drone_overdrive",title:"浮游战术超频",tag:"僚机火力",description:"僚机与浮游炮射速 +28%、伤害 +18%（与微导弹齐射舱可协同进化）",icon:"⚙️",accent:"#a78bfa",maxStacks:2},{id:"vampiric_core",title:"纳米汲取核心",tag:"战损回血",description:"每击杀 28 架敌机修复 1 点护甲，充能效率额外 +15%",icon:"💎",accent:"#34d399",maxStacks:2}],Yu=[{id:"storm_thunder",pair:["chain_lightning","emp_nova"],title:"磁暴雷神",description:"EMP 触发全场高压雷暴，连锁闪电跳数 +2、伤害 +35%",accent:"#5ce1ff"},{id:"swarm_arsenal",pair:["missile_salvo","drone_overdrive"],title:"蜂群轨道阵",description:"僚机与浮游炮周期齐射追踪微导弹，导弹伤害 +30%",accent:"#ffb347"}];function _S(s,e){const t=s.player.perks.stacks;for(const i of Yu){if(s.player.perks.synergies.includes(i.id))continue;const[n,a]=i.pair;if(e===n&&(t[a]??0)>0||e===a&&(t[n]??0)>0)return i}return null}function xS(s){return zl.find(e=>e.id===s)}function qu(s){return 1+Math.min(3.5,s*.04)}function bS(s,e=3){const t=s.player.perks.stacks,i=zl.filter(r=>(t[r.id]??0)<r.maxStacks),n=i.length>=e?[...i]:[...zl],a=[];for(;a.length<e&&n.length>0;){let r=0;const o=n.map(d=>{let u=1;return s.player.hp<=1&&(d.id==="armor_repair"||d.id==="kill_shield")&&(u*=2.4),s.player.wingmen<2&&d.id==="extra_wingmen"&&(u*=1.4),s.player.weaponLevel<4&&d.id==="overclock_fire"&&(u*=1.25),r+=u,u});let l=Math.random()*r,h=0;for(let d=0;d<o.length;d++)if(l-=o[d],l<=0){h=d;break}const[c]=n.splice(h,1);a.push(c)}return s.upgradeChoices=a,a}function wS(s,e,t){const i=s.player,n=i.perks,a=(n.stacks[e]??0)+1;n.stacks[e]=a,s.stats.chosenUpgrades.push(e);const r=xS(e);switch(e){case"chain_lightning":n.chainLightningLevel+=1,n.damageMult=Number((n.damageMult*1.05).toFixed(3));break;case"overclock_fire":n.fireRateMult=Number((n.fireRateMult*1.16).toFixed(3)),n.damageMult=Number((n.damageMult*1.1).toFixed(3)),i.weaponLevel<ci&&(i.weaponLevel+=1);break;case"extra_wingmen":i.wingmen<qi?(i.wingmen=Math.min(qi,i.wingmen+1),ya(s),n.damageMult=Number((n.damageMult*1.08).toFixed(3))):n.damageMult=Number((n.damageMult*1.16).toFixed(3));break;case"emp_nova":n.empConvertBonus+=1,i.skillMaxCooldowns.emp=Math.max(2.2,i.skillMaxCooldowns.emp*.78),i.skillCooldowns.emp=Math.min(i.skillCooldowns.emp,i.skillMaxCooldowns.emp);break;case"missile_salvo":n.extraSalvoMissiles+=2,n.damageMult=Number((n.damageMult*1.06).toFixed(3));break;case"energy_boost":n.energyGainMult=Number((n.energyGainMult*1.4).toFixed(3)),i.energy=Math.min(i.maxEnergy,i.energy+100);break;case"kill_shield":i.maxShield+=1,i.shield=i.maxShield,i.shieldRechargeDelay=Math.max(2.6,i.shieldRechargeDelay*.75),n.killsPerShieldCharge=n.killsPerShieldCharge>0?Math.max(7,n.killsPerShieldCharge-4):12;break;case"magnet_convert":n.pickupRadiusMult=Number((n.pickupRadiusMult*1.9).toFixed(3));break;case"armor_repair":i.maxHp+=1,i.hp=i.maxHp,i.shield=i.maxShield,i.shieldRechargeTimer=0,n.damageMult=Number((n.damageMult*1.06).toFixed(3));break;case"graze_surge":i.grazeRadius=Math.round(i.grazeRadius*1.3),n.grazeEnergyBonus=Number((n.grazeEnergyBonus*2).toFixed(3));break;case"pierce_rounds":n.bonusPierce+=1,n.damageMult=Number((n.damageMult*1.1).toFixed(3));break;case"cryo_field":n.cryoSlowFactor=Number(Math.max(.68,n.cryoSlowFactor*.84).toFixed(3)),i.shieldRechargeDelay=Math.max(2.6,i.shieldRechargeDelay*.85);break;case"drone_overdrive":n.droneFireRateMult=Number((n.droneFireRateMult*1.28).toFixed(3)),n.damageMult=Number((n.damageMult*1.08).toFixed(3));break;case"vampiric_core":n.killsPerHeal=n.killsPerHeal>0?Math.max(18,n.killsPerHeal-8):28,n.energyGainMult=Number((n.energyGainMult*1.15).toFixed(3));break}for(const o of Yu){if(n.synergies.includes(o.id))continue;const[l,h]=o.pair;(n.stacks[l]??0)>0&&(n.stacks[h]??0)>0&&(n.synergies.push(o.id),o.id==="storm_thunder"?(n.chainLightningLevel+=2,n.damageMult=Number((n.damageMult*1.12).toFixed(3))):o.id==="swarm_arsenal"&&(n.extraSalvoMissiles+=2,n.droneFireRateMult=Number((n.droneFireRateMult*1.2).toFixed(3))),s.showBanner(`★ 协同进化 · ${o.title}`,o.description,3,o.accent),s.addFlash(o.accent,.32))}s.pushAudio("upgrade_pick",1,dt(i.x)),s.addFlash(r?.accent??"#38e8ff",.24),s.spawnText(i.x,i.y-52,`${r?.icon??"✦"} ${r?.title??"强化生效"}`,r?.accent??"#38e8ff",18,!0),t&&t.spawn(s,{kind:"ring",x:i.x,y:i.y,size:14,endSize:88,color:r?.accent??"#38e8ff",alpha:.85,life:.4,additive:!0})}function jt(s,e,t,i,n){const a=e==="score_gem",r={id:s.allocId(),kind:e,x:Math.max(24,Math.min(Y-24,t)),y:Math.max(24,Math.min(be-24,i)),vx:n?.vx??(Math.random()-.5)*70,vy:n?.vy??-(45+Math.random()*45),radius:a?12:17,value:n?.value??(a?220:1),age:0,magnetized:!!n?.forceMagnet,forceMagnet:!!n?.forceMagnet};return s.pickups.push(r),r}const Ed=["plasma","laser","missile"];function Ad(s,e=!1){let t;if(e){const i=Ed.filter(n=>n!==s);t=i[Math.floor(Math.random()*i.length)]}else if(Math.random()<.45)t=s;else{const i=Ed.filter(n=>n!==s);t=i[Math.floor(Math.random()*i.length)]}return t==="plasma"?"weapon_plasma":t==="laser"?"weapon_laser":"weapon_missile"}function Cd(s,e){const t=s.player,i=t.hp<=1,n=t.shield<=0,a=t.energy<100,r=Xu(s.stage.act);for(let h=0;h<e.guaranteedDrops.length;h++){const c=e.guaranteedDrops[h],d=h/Math.max(1,e.guaranteedDrops.length)*Math.PI*2;jt(s,c,e.x+Math.cos(d)*18,e.y+Math.sin(d)*14,{vx:Math.cos(d)*65,vy:-65+Math.sin(d)*30})}const o=e.isBoss?6:e.isMidBoss?5:e.kind==="transport"?3:e.kind==="gunship"||e.kind==="laser_drone"?2:1,l=e.isBoss?900:e.isMidBoss?650:e.kind==="transport"?480:e.kind==="gunship"||e.kind==="laser_drone"?300:220;for(let h=0;h<o;h++){const c=o===1?0:(h/(o-1)-.5)*1.4;jt(s,"score_gem",e.x+c*14,e.y,{value:l,vx:Math.sin(c)*68,vy:-50-Math.random()*35,forceMagnet:e.isBoss||e.isMidBoss||e.kind==="transport"})}if(i&&s.time-Fr>=9.5){const h=e.isMidBoss||e.kind==="transport"?1:e.kind==="gunship"||e.kind==="laser_drone"?.5:.14;Math.random()<h&&(Fr=s.time,jt(s,"heal",e.x,e.y,{forceMagnet:!0}))}else if(n&&s.time-Gl>=11){const h=e.kind==="gunship"||e.kind==="transport"?.35:.08;Math.random()<h&&(Gl=s.time,jt(s,"shield",e.x,e.y))}if(e.guaranteedDrops.length===0){const h=a?.2:.09,c=Math.random();e.kind==="gunship"||e.kind==="laser_drone"?c<.16&&t.weaponLevel<r.maxWeapon?jt(s,Ad(t.weaponType,!1),e.x,e.y):c<.26&&t.wingmen<r.maxWingmen?jt(s,"wingman",e.x,e.y):c<.36?jt(s,Ad(t.weaponType,!0),e.x,e.y):c<.62&&jt(s,"energy",e.x,e.y):(e.kind==="scout"||e.kind==="interceptor")&&c<h&&jt(s,"energy",e.x,e.y)}}function TS(s,e,t){const i=s.player,n=Xu(s.stage.act);i.hp<=1?(Fr=s.time,jt(s,"heal",e,t,{forceMagnet:!0})):i.weaponLevel<n.maxWeapon?jt(s,"power_up",e,t,{forceMagnet:!0}):i.wingmen<n.maxWingmen?jt(s,"wingman",e,t,{forceMagnet:!0}):jt(s,"energy",e,t,{forceMagnet:!0});for(let a=0;a<2;a++){const r=a===0?-1:1;jt(s,"score_gem",e+r*14,t,{value:450,vx:r*75,vy:-55,forceMagnet:!0})}}function ES(s,e,t){const i=s.player,n=vS*i.perks.pickupRadiusMult,a=n*n,r=i.alive&&i.y<be*.36,o=s.stats.combo>=15||i.perks.pickupRadiusMult>=1.6||r;for(let l=s.pickups.length-1;l>=0;l--){const h=s.pickups[l];if(h.age+=e,i.alive){const c=i.x-h.x,d=i.y-h.y,u=c*c+d*d;if((h.forceMagnet||h.kind==="score_gem"&&o&&h.age>.16||r||u<=a)&&(h.magnetized=!0),h.magnetized){const p=Math.sqrt(u)||1,v=Math.min(yS,420+h.age*360);h.vx=c/p*v,h.vy=d/p*v}else h.vx*=Math.exp(-3.5*e),h.vy=Math.min(115,h.vy+210*e);h.x+=h.vx*e,h.y+=h.vy*e;const f=MS+h.radius;if(c*c+d*d<=f*f){CS(s,h,t),s.pickups.splice(l,1);continue}}else h.vy=Math.min(110,h.vy+180*e),h.x+=h.vx*e,h.y+=h.vy*e;(h.y>be+50||h.x<-60||h.x>Y+60)&&s.pickups.splice(l,1)}}function Rd(s){switch(s){case"plasma":return"散射等离子";case"laser":return"极光穿透激光";case"missile":return"追踪微导弹"}}function AS(s){switch(s){case"plasma":return"#38e8ff";case"laser":return"#c084fc";case"missile":return"#ff9b3d"}}function Ho(s,e,t){const i=s.player,n=AS(e);if(i.weaponType===e)if(i.weaponLevel<ci){i.weaponLevel+=1;const a=i.weaponLevel>=ci?`${Rd(e)} MAX 超载!`:`火力升级 Lv.${i.weaponLevel}`;s.spawnText(i.x,i.y-44,a,n,17,!0)}else s.stats.score+=1200,i.energy=Math.min(i.maxEnergy,i.energy+25*i.perks.energyGainMult),s.spawnText(i.x,i.y-44,"MAX 超载 +1200","#34f59a",16,!0);else i.weaponType=e,s.spawnText(i.x,i.y-44,`切换 · ${Rd(e)} Lv.${i.weaponLevel}`,n,16,!0);s.pushAudio("pickup_power",.95,dt(i.x)),t.spawn(s,{kind:"ring",x:i.x,y:i.y,size:12,endSize:56,color:n,alpha:.78,life:.26,additive:!0})}function CS(s,e,t){const i=s.player,n=1+(i.perks.stacks.magnet_convert??0)*.35,a=i.perks.energyGainMult,r=dt(i.x);switch(e.kind){case"weapon_plasma":Ho(s,"plasma",t);break;case"weapon_laser":Ho(s,"laser",t);break;case"weapon_missile":Ho(s,"missile",t);break;case"power_up":if(i.weaponLevel<ci){i.weaponLevel+=1;const o=i.weaponLevel>=ci?"武器 Lv.5 超载解放!":`主炮强化 Lv.${i.weaponLevel}`;s.spawnText(i.x,i.y-44,o,"#ffe074",17,!0)}else s.stats.score+=Math.round(1e3*n),i.energy=Math.min(i.maxEnergy,i.energy+28*a),s.spawnText(i.x,i.y-44,"超载充能 +1000","#34f59a",15,!0);s.pushAudio("pickup_power",.95,r),t.spawn(s,{kind:"ring",x:i.x,y:i.y,size:10,endSize:54,color:"#ffe074",alpha:.8,life:.26,additive:!0});break;case"wingman":i.wingmen<qi?(i.wingmen+=1,ya(s),s.spawnText(i.x,i.y-44,`僚机上线 (${i.wingmen}/${qi})`,"#60f0ff",16,!0)):(s.stats.score+=Math.round(1e3*n),i.energy=Math.min(i.maxEnergy,i.energy+30*a),s.spawnText(i.x,i.y-44,"满编僚机 +1000","#60f0ff",15,!0)),s.pushAudio("pickup_power",.9,r);break;case"shield":i.shield<i.maxShield?(i.shield=i.maxShield,i.shieldRechargeTimer=0,s.spawnText(i.x,i.y-42,"护盾充满!","#38e8ff",16,!0)):(i.energy=Math.min(i.maxEnergy,i.energy+32*a),s.stats.score+=Math.round(500*n),s.spawnText(i.x,i.y-42,"护盾溢能 +32⚡","#38e8ff",15,!0)),s.pushAudio("shield_recharge",.9,r);break;case"heal":i.hp<i.maxHp?(i.hp=Math.min(i.maxHp,i.hp+1),s.spawnText(i.x,i.y-42,"护甲修复 +1","#4ade80",17,!0)):(i.shield=i.maxShield,i.energy=Math.min(i.maxEnergy,i.energy+36*a),s.stats.score+=Math.round(800*n),s.spawnText(i.x,i.y-42,"满血溢能 +800","#4ade80",16,!0)),s.pushAudio("pickup_heal",1,r),t.spawn(s,{kind:"ring",x:i.x,y:i.y,size:12,endSize:60,color:"#4ade80",alpha:.8,life:.28,additive:!0});break;case"energy":{const o=Math.round(38*a);i.energy=Math.min(i.maxEnergy,i.energy+o),s.stats.score+=Math.round(200*n),s.pushAudio("pickup_gem",.8,r);break}case"score_gem":{const o=Math.round(e.value*qu(s.stats.combo)*n);s.stats.score+=o,i.energy=Math.min(i.maxEnergy,i.energy+4.5*a),s.pushAudio("pickup_gem",.48,r),t.spawnHitSpark(s,i.x,i.y,"#34f59a",2);break}}}const RS=4.6,Wo=70,Pd=195,PS=56,DS=68;let hn=0,Hn=0,ua=0;function LS(){hn=0,Hn=0,ua=0}function $r(s,e=0){return s.hp>0&&s.y>=e+PS&&s.y+s.height*.5>=e+DS&&s.y<=be+16}function Kn(s,e=0){return $r(s,e)&&(s.aiData.invuln??0)<=0}function $u(s,e,t=!0){const i=s.enemyBullets.length;if(i===0)return 0;const n=Math.max(1,Math.ceil(i/18));for(let a=0;a<i;a++){const r=s.enemyBullets[a];a%n===0&&e.spawnBulletClearBurst(s,r.x,r.y,t?"#34f59a":"#38e8ff")}if(t){const a=Math.min(3,Math.max(1,Math.ceil(i/8))),r=Math.round(i*120/a);for(let o=0;o<a;o++){const l=s.enemyBullets[Math.floor((o+.5)/a*i)];jt(s,"score_gem",l.x,l.y,{value:r,forceMagnet:!0,vx:(Math.random()-.5)*60,vy:-45})}}return s.enemyBullets.length=0,s.stats.bulletsCleared+=i,i}function Br(s,e,t=1){t>0&&(s.stats.combo+=t,s.stats.comboTimer=RS,s.stats.combo>s.stats.maxCombo&&(s.stats.maxCombo=s.stats.combo));const i=Math.round(e*qu(s.stats.combo));return s.stats.score+=i,s.challenge&&s.stats.score>s.challenge.score&&(s.stats.challengeBeaten=!0),i}function Or(s,e){const t=e*s.player.perks.energyGainMult;s.player.energy=Math.min(s.player.maxEnergy,s.player.energy+t)}function IS(s,e,t,i,n){const a=s.player.perks.chainLightningLevel;if(a<=0)return;const r=s.player.perks.synergies.includes("storm_thunder"),o=1+a+(r?1:0),l=(18+a*9)*s.player.perks.damageMult*(r?1.35:1),h=new Set([e.id]);let c=t,d=i;for(let u=0;u<o;u++){let f=null,p=Pd*Pd;for(let v=0;v<s.enemies.length;v++){const m=s.enemies[v];if(h.has(m.id)||!Kn(m,s.visibleTop))continue;const g=m.x-c,M=m.y-d,_=g*g+M*M;_<p&&(p=_,f=m)}if(!f)break;h.add(f.id),s.lightningArcs.push({x1:c,y1:d,x2:f.x,y2:f.y,color:u%2===0?"#67f5ff":"#c084fc",life:.15,maxLife:.15,width:2.3}),n.spawnHitSpark(s,f.x,f.y,"#67f5ff",3),es(s,f,l,n,!1),c=f.x,d=f.y}}function xh(s,e,t,i){const n=e.x+t.offsetX,a=e.y+t.offsetY;t.hp=0,t.destroyed=!0,t.hitFlash=0,e.isBoss&&s.boss.enemyId===e.id&&(s.boss.turretsRemaining=e.turrets.filter(l=>!l.destroyed).length);const r=Math.round(e.maxHp*.05);e.hp>1&&(e.hp=Math.max(1,e.hp-r),e.isBoss&&s.boss.enemyId===e.id&&(s.boss.hp=Math.max(0,e.hp)));const o=Br(s,t.scoreValue||1500,5);Or(s,20),TS(s,n,a),s.triggerHitStop(.06),s.addShake(10,.28),s.addFlash("#ffb74d",.2),s.pushAudio("turret_break",1,dt(n)),i.spawnExplosion(s,n,a,1.4,"#ff9b3d"),s.spawnText(n,a-18,`部位破坏! +${o}`,"#ffe074",18,!0)}function kS(s,e,t){if(e.aiData.__combatKillAwarded){e.hp=0;return}if(e.aiData.__combatKillAwarded=1,e.isBoss){e.hp=0,s.boss.enemyId===e.id&&(s.boss.hp=0);const l=Br(s,e.scoreValue||2e4,15);Or(s,100),s.stats.enemiesKilled+=1,Cd(s,e),s.pushAudio("kill_boss",1,dt(e.x)),s.addShake(18,.55),s.triggerHitStop(.1),$n([60,35,90]),s.spawnText(e.x,e.y-30,`BOSS 击破! +${l}`,"#ffe074",22,!0);return}e.kind==="splitter"&&(e.aiData.canSplit??0)>0&&(Yi(s,e.x-18,e.y,{isChild:!0,vx:-115}),Yi(s,e.x+18,e.y,{isChild:!0,vx:115}),s.spawnText(e.x,e.y-16,"裂变分裂!","#e879f9",14,!0));const i=e.isMidBoss?8:e.kind==="gunship"||e.kind==="laser_drone"||e.kind==="shield_vanguard"?2:1,n=Br(s,e.scoreValue,i);s.stats.enemiesKilled+=1;const a=e.isMidBoss?75:e.kind==="gunship"||e.kind==="laser_drone"||e.kind==="shield_vanguard"?22:e.kind==="transport"?18:11;Or(s,a);const r=s.player.perks;r.killsPerShieldCharge>0&&(r.killShieldCounter+=1,r.killShieldCounter>=r.killsPerShieldCharge&&(r.killShieldCounter=0,s.player.shield<s.player.maxShield&&(s.player.shield+=1,s.player.shieldRechargeTimer=0,s.pushAudio("shield_recharge",.85,dt(s.player.x)),s.spawnText(s.player.x,s.player.y-38,"猎杀充能 +1 护盾","#4ade80",15,!0)))),r.killsPerHeal>0&&(r.killHealCounter+=1,r.killHealCounter>=r.killsPerHeal&&(r.killHealCounter=0,s.player.hp<s.player.maxHp&&(s.player.hp+=1,s.pushAudio("pickup_heal",.85,dt(s.player.x)),s.spawnText(s.player.x,s.player.y-52,"纳米汲取 +1 护甲","#34d399",15,!0)))),Cd(s,e),e.isMidBoss?(s.stage.midBossDefeated=!0,$u(s,t,!0),t.spawnExplosion(s,e.x,e.y,2,"#ff7b29"),s.addShake(14,.42),s.triggerHitStop(.08),$n([55,30,75]),s.addFlash("#ffe074",.3),s.pushAudio("kill_boss",1,dt(e.x)),s.spawnText(e.x,e.y-24,`巡洋舰击沉! +${n}`,"#ffe074",20,!0)):e.kind==="gunship"||e.kind==="laser_drone"||e.kind==="transport"||e.kind==="shield_vanguard"||e.kind==="splitter"&&(e.aiData.isChild??0)===0?(t.spawnExplosion(s,e.x,e.y,1.08,e.kind==="transport"?"#34f59a":"#ff6b9d"),s.addShake(5.5,.17),s.triggerHitStop(.03),s.pushAudio("kill_elite",.85,dt(e.x)),s.spawnText(e.x,e.y-12,`+${n}`,e.kind==="transport"?"#34f59a":"#ffffff",15,!0)):(t.spawnExplosion(s,e.x,e.y,.72,"#ff7b47"),s.addShake(2.2,.08),s.pushAudio("kill_small",.72,dt(e.x)),s.stats.combo>=10&&s.stats.combo%10===0&&s.spawnText(e.x,e.y-12,`${s.stats.combo} COMBO!`,"#ffe074",16,!0));const o=s.enemies.indexOf(e);o>=0&&s.enemies.splice(o,1)}function es(s,e,t,i,n=!0,a=e.x,r=e.y,o=!1){if(e.hp<=0||!o&&!$r(e,s.visibleTop))return!1;if((e.aiData.invuln??0)>0)return i.spawnHitSpark(s,a,r,"#94a3b8",2),!1;let l=t;if(e.kind==="shield_vanguard"&&(e.aiData.frontShield??0)>0&&s.player.perks.bonusPierce<=0&&r>e.y+8&&Math.abs(a-e.x)<e.radius*.92&&(l=Math.max(1,t*.15),i.spawnHitSpark(s,a,r,"#67f5ff",3),s.time-(e.aiData.lastDeflectText??-10)>1.8&&(e.aiData.lastDeflectText=s.time,s.spawnText(e.x,e.y+34,"护盾偏转·绕射!","#67f5ff",13,!0))),e.hp-=l,e.hitFlash=.11,!e.isBoss&&!e.isMidBoss&&s.time-(e.aiData.lastKnock??-10)>=.09){e.aiData.lastKnock=s.time;const h=e.kind==="gunship"||e.kind==="shield_vanguard"?1.8:3.2;e.y=Math.max(58,e.y-h)}if(e.isBoss&&s.boss.enemyId===e.id&&(s.boss.hp=Math.max(0,e.hp)),n&&s.player.perks.chainLightningLevel>0){const h=.16+s.player.perks.chainLightningLevel*.06;Math.random()<h&&IS(s,e,a,r,i)}return e.hp<=0?(kS(s,e,i),!0):!1}function US(s,e,t,i,n,a,r){if(e.turrets.length===0||!Kn(e,s.visibleTop))return!1;for(let o=0;o<e.turrets.length;o++){const l=e.turrets[o];if(l.destroyed||l.hp<=0)continue;const h=e.x+l.offsetX,c=e.y+l.offsetY,d=l.radius+n,u=t-h,f=i-c;if(u*u+f*f<=d*d)return l.hp-=a,l.hitFlash=.13,r.spawnHitSpark(s,t,i,"#ffe074",3),e.hp>1&&(e.hp=Math.max(1,e.hp-a*.25),e.isBoss&&s.boss.enemyId===e.id&&(s.boss.hp=Math.max(0,e.hp))),l.hp<=0?xh(s,e,l,r):hn<=0&&(hn=.055,s.pushAudio("hit_enemy",.42,dt(h))),!0}return!1}function Ku(s,e,t,i,n,a,r,o=!0){let l=0;const h=s.enemies.slice();for(let c=0;c<h.length;c++){const d=h[c];if(!$r(d,s.visibleTop))continue;const u=typeof n=="function"?n(d):n;let f=!1;if((d.aiData.invuln??0)<=0)for(let p=0;p<d.turrets.length;p++){const v=d.turrets[p];if(v.destroyed||v.hp<=0)continue;const m=d.x+v.offsetX,g=d.y+v.offsetY;g-v.radius<=i&&Math.abs(m-e)<=t+v.radius&&(f=!0,v.hp-=u*.85,v.hitFlash=.11,l++,Hn<=0&&a.spawnHitSpark(s,m,g,r,3),v.hp<=0&&xh(s,d,v,a))}if(d.y-d.radius<=i&&Math.abs(d.x-e)<=t+d.radius){l++;const p=Math.max(d.x-d.radius*.6,Math.min(d.x+d.radius*.6,e)),v=Math.min(i,d.y+d.radius*.35);Hn<=0&&a.spawnHitSpark(s,p,v,r,3);const m=o&&ua<=0;es(s,d,f?u*.72:u,a,m,p,v),m&&s.player.perks.chainLightningLevel>0&&(ua=.18)}}return l}function Dd(s,e,t,i,n,a){a.spawnExplosion(s,e,t,.48,"#ff9b3d");const r=Wo*Wo,o=s.enemies.slice();for(let l=0;l<o.length;l++){const h=o[l];if(h.id===n||!Kn(h,s.visibleTop))continue;for(let f=0;f<h.turrets.length;f++){const p=h.turrets[f];if(p.destroyed||p.hp<=0)continue;const v=h.x+p.offsetX,m=h.y+p.offsetY,g=v-e,M=m-t;g*g+M*M<=r&&(p.hp-=i,p.hitFlash=.1,p.hp<=0&&xh(s,h,p,a))}const c=h.x-e,d=h.y-t,u=Wo+h.radius;c*c+d*d<=u*u&&es(s,h,i,a,!1,e,t)}}function NS(s,e){const t=s.skills.bulletTime,i=s.player.perks.cryoSlowFactor||1,n=s.stage.mode==="endless"||s.stage.mode==="daily"?Math.min(1.45,1+(s.stage.endlessLevel-1)*.06):1,a=(t.active?e*t.timeScale:e)*i*n;for(let r=s.enemyBullets.length-1;r>=0;r--){const o=s.enemyBullets[r];if(o.life-=a,o.life<=0){s.enemyBullets.splice(r,1);continue}if(o.homingTurnRate>0&&s.player.alive){const l=Math.atan2(o.vy,o.vx);let c=Math.atan2(s.player.y-o.y,s.player.x-o.x)-l;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;const d=o.homingTurnRate*a,u=l+Math.max(-d,Math.min(d,c)),f=o.speed||Math.hypot(o.vx,o.vy);o.vx=Math.cos(u)*f,o.vy=Math.sin(u)*f,o.angle=u+Math.PI*.5}o.x+=o.vx*a,o.y+=o.vy*a,(o.x<-70||o.x>Y+70||o.y<-70||o.y>be+70)&&s.enemyBullets.splice(r,1)}}function FS(s,e,t){if(hn=Math.max(0,hn-e),Hn=Math.max(0,Hn-e),ua=Math.max(0,ua-e),s.stats.combo>0&&(s.stats.comboTimer-=e,s.stats.comboTimer<=0&&(s.stats.combo=0,s.stats.comboTimer=0)),BS(s,t),s.player.alive&&s.playerLaser.active&&s.playerLaser.damagePerSec>0){const i=s.playerLaser,n=i.damagePerSec*e;Ku(s,i.x,i.width*.55,i.y,n,t,i.overloaded?"#f0abfc":"#c084fc",!0)>0&&(Hn<=0&&(Hn=i.overloaded?.05:.075),hn<=0&&(hn=.09,s.pushAudio("hit_enemy",i.overloaded?.45:.34,dt(i.x))))}s.player.alive&&(OS(s,t),GS(s,t))}function BS(s,e){for(let t=s.playerBullets.length-1;t>=0;t--){const i=s.playerBullets[t];let n=!1;const a=s.enemies.slice();for(let r=0;r<a.length;r++){const o=a[r];if(!$r(o,s.visibleTop)||i.hitEnemyIds.includes(o.id))continue;if(US(s,o,i.x,i.y,i.radius,i.damage,e)){if(i.kind==="missile"&&Dd(s,i.x,i.y,i.damage*.5,-1,e),i.hitEnemyIds.push(o.id),i.pierce>0)i.pierce-=1;else{n=!0;break}continue}const h=o.radius+i.radius,c=i.x-o.x,d=i.y-o.y;if(c*c+d*d<=h*h){e.spawnHitSpark(s,i.x,i.y,i.color,2),hn<=0&&(hn=.05,s.pushAudio("hit_enemy",.34,dt(i.x)));const u=i.kind==="missile",f=i.damage,p=i.x,v=i.y,m=o.id;if(es(s,o,f,e,!0,p,v),u&&Dd(s,p,v,f*.5,m,e),i.hitEnemyIds.push(m),i.pierce>0)i.pierce-=1;else{n=!0;break}}}n&&s.playerBullets.splice(t,1)}}function OS(s,e){const t=s.player,i=t.x,n=t.y,a=t.hitboxRadius,r=t.grazeRadius;for(let o=s.enemyBullets.length-1;o>=0&&!(o>=s.enemyBullets.length&&(o=s.enemyBullets.length-1,o<0));o--){const l=s.enemyBullets[o],h=l.x-i,c=l.y-n,d=h*h+c*c,u=a+l.radius*.75;if(d<=u*u){s.enemyBullets.splice(o,1);const f=Ou(s,e,l.damage||1,"bullet");if(!t.alive||f)return;continue}if(!l.grazed){const f=r+l.radius;if(d<=f*f){l.grazed=!0,s.stats.grazeCount+=1;const p=t.perks.grazeEnergyBonus;Or(s,6.5*p),Br(s,Math.round(90*p),0),s.stats.combo>0&&(s.stats.comboTimer=Math.max(s.stats.comboTimer,3.8)),s.pushAudio("graze",.65,dt(i)),e.spawnHitSpark(s,i+h*.45,n+c*.45,"#67f5ff",3)}}}}function GS(s,e){const t=s.player;if(t.invulnTimer>0||s.skills.beam.active)return;const i=s.enemies.slice();for(let n=0;n<i.length;n++){const a=i[n];if(a.hp<=0||a.y+a.height*.5<12)continue;const r=20+a.radius*.78,o=a.x-t.x,l=a.y-t.y,h=o*o+l*l;if(h<=r*r){const c=Math.sqrt(h)||1,d=o/c,u=l/c,f=t.x+d*20,p=t.y+u*20;if(e.spawnHitSpark(s,f,p,"#ff9b3d",9),Ou(s,e,1,"collision"),!a.isBoss){const v=a.isMidBoss?8:26;a.x=Math.max(28,Math.min(Y-28,a.x+d*v)),a.y=Math.max(28,Math.min(be-40,a.y+u*v));const m=a.isMidBoss?90:160;es(s,a,m,e,!1,f,p,!0)}return}}}const zS=6;let fa=0,Ks=0,pa=0,Hl=0;function HS(){fa=0,Ks=0,pa=0,Hl=0}function Kr(s,e,t,i=null){if(i!==null)for(let r=0;r<s.enemies.length;r++){const o=s.enemies[r];if(o.id===i&&Kn(o,s.visibleTop))return Ld(o)}let n=null,a=1/0;for(let r=0;r<s.enemies.length;r++){const o=s.enemies[r];if(!Kn(o,s.visibleTop))continue;const l=Ld(o),h=l.x-e,c=l.y-t,d=h*h+c*c;d<a&&(a=d,n=l)}return n}function Ld(s){for(let e=0;e<s.turrets.length;e++){const t=s.turrets[e];if(!t.destroyed&&t.hp>0)return{id:s.id,x:s.x+t.offsetX,y:s.y+t.offsetY}}return{id:s.id,x:s.x,y:s.y}}function Vi(s,e){const t=e.kind==="plasma"||e.kind==="laser_bolt"?s.player.perks.bonusPierce:0,i=e.kind==="missile"&&s.player.perks.synergies.includes("swarm_arsenal")?1.3:1,n={id:s.allocId(),kind:e.kind,x:e.x,y:e.y,vx:e.vx,vy:e.vy,radius:e.radius??6,width:e.width??7,height:e.height??22,damage:e.damage*i,color:e.color,angle:e.angle??Math.atan2(e.vy,e.vx)+Math.PI*.5,pierce:(e.pierce??0)+t,hitEnemyIds:[],life:e.life??2.2,maxLife:e.maxLife??e.life??2.2,targetId:e.targetId??null,turnRate:e.turnRate??0,trail:[]};return s.playerBullets.push(n),n}function Zr(s,e,t,i,n,a=510,r="#ff9b3d"){const o=-Math.PI*.5+i,l=Kr(s,e,t);return Vi(s,{kind:"missile",x:e,y:t,vx:Math.cos(o)*a,vy:Math.sin(o)*a,radius:7,width:8,height:18,damage:n,color:r,angle:o+Math.PI*.5,pierce:0,life:2.6,maxLife:2.6,targetId:l?l.id:null,turnRate:6.2})}function WS(s,e){const t=s.player.weaponType;s.stats.weaponUseTime[t]+=e;const i=s.stats.weaponUseTime;let n="plasma";i.laser>i[n]&&(n="laser"),i.missile>i[n]&&(n="missile"),s.stats.dominantWeapon=n}function VS(s,e,t){const i=s.player;if(!i.alive){s.playerLaser.active=!1;return}WS(s,e);const n=Math.max(1,Math.min(ci,i.weaponLevel)),a=i.perks.fireRateMult,r=i.perks.damageMult,o=n>=ci;if(i.fireCooldown=Math.max(0,i.fireCooldown-e),fa=Math.max(0,fa-e),Ks=Math.max(0,Ks-e),pa=Math.max(0,pa-e),i.weaponType==="laser"?YS(s,n,a,r,o):(s.playerLaser.active=!1,s.playerLaser.intensity=Math.max(0,s.playerLaser.intensity-e*6),i.weaponType==="plasma"?XS(s,n,a,r,o,t):qS(s,n,a,r,o)),i.perks.extraSalvoMissiles>0&&Ks<=0){Ks=Math.max(.65,1.35/a);const l=Math.min(4,i.perks.extraSalvoMissiles),h=(16+n*2)*r;for(let c=0;c<l;c++){const d=l===1?0:(c/(l-1)-.5)*.9;Zr(s,i.x+Math.sin(d)*24,i.y-12,d,h,500,"#ffb347")}s.pushAudio("shoot_missile",.4,dt(i.x))}$S(s,n,a,r),KS(s,e,t)}function XS(s,e,t,i,n,a){const r=s.player;if(r.fireCooldown>0)return;const o=[.18,.172,.164,.154,.145][e-1];r.fireCooldown=Math.max(.085,o/t);const l=880,h=r.x,c=r.y-30;if(e===1)Vi(s,{kind:"plasma",x:h,y:c,vx:0,vy:-l,damage:26*i,color:"#38e8ff",radius:6,width:7,height:24});else if(e===2){const d=15*i;Vi(s,{kind:"plasma",x:h-11,y:c,vx:0,vy:-l,damage:d,color:"#38e8ff",radius:6,width:7,height:24}),Vi(s,{kind:"plasma",x:h+11,y:c,vx:0,vy:-l,damage:d,color:"#38e8ff",radius:6,width:7,height:24})}else if(e===3){const d=13*i,u=[-.085,0,.085];for(const f of u)Vi(s,{kind:"plasma",x:h+Math.sin(f)*16,y:c,vx:Math.sin(f)*l,vy:-Math.cos(f)*l,damage:d,color:"#4cf0ff",radius:6,width:7,height:25})}else if(e===4){const d=11.8*i,u=[-.14,-.045,.045,.14];for(const f of u)Vi(s,{kind:"plasma",x:h+Math.sin(f)*18,y:c,vx:Math.sin(f)*l,vy:-Math.cos(f)*l,damage:d,color:"#5cf5ff",radius:6.5,width:7.5,height:26})}else{const d=11.8*i,u=18*i,f=[-.19,-.095,0,.095,.19];for(const p of f){const v=p===0;Vi(s,{kind:"plasma",x:h+Math.sin(p)*20,y:v?c-5:c,vx:Math.sin(p)*(v?l*1.08:l),vy:-Math.cos(p)*(v?l*1.08:l),damage:v?u:d,color:v?"#b8ffff":"#4cf0ff",radius:v?9:6.5,width:v?11:7.5,height:v?34:26,pierce:v?2:0})}Hl++,Hl%3===0&&n&&a.spawn(s,{kind:"glow",x:h,y:c-6,size:12,endSize:2,color:"#80ffff",alpha:.55,life:.09,additive:!0})}s.pushAudio("shoot_plasma",n?.55:.42,dt(h))}function YS(s,e,t,i,n){const a=s.player,r=s.skills.beam.active&&s.skills.beam.phase==="firing",o=s.playerLaser;if(o.active=!r,o.x=a.x,o.y=a.y-34,o.endY=s.visibleTop-40,o.width=[9,14,16,20,24][e-1],o.color=n?"#e0aaff":"#c084fc",o.intensity=r?0:1,o.overloaded=n,o.damagePerSec=[144,174,152,180,260][e-1]*i*(.7+.3*t),pa<=0&&!r&&(pa=.25,s.pushAudio("shoot_laser",n?.5:.38,dt(a.x))),a.fireCooldown<=0&&e>=3){const l=[.28,.28,.26,.22,.185][e-1];a.fireCooldown=Math.max(.1,l/t);const h=e===4?[-14,14]:[-20,20],c=[0,0,11.2,13.8,16.8][e-1]*i;for(const d of h)Vi(s,{kind:"laser_bolt",x:a.x+d,y:a.y-26,vx:0,vy:-1200,radius:6,width:n?6.5:5,height:n?38:30,damage:c,color:n?"#f0abfc":"#c084fc",pierce:n?3:2,life:.95,maxLife:.95})}}function qS(s,e,t,i,n){const a=s.player,r=a.x,o=a.y-28;if(a.fireCooldown<=0){const l=[.18,.172,.164,.155,.145][e-1];a.fireCooldown=Math.max(.085,l/t);const h=[18,10,11.8,10.5,13.6][e-1]*i,c=e===1?[0]:e<=3?[-11,11]:[-15,0,15];for(const d of c)Vi(s,{kind:"plasma",x:r+d,y:o,vx:d*1.1,vy:-860,damage:h,color:"#ffb74d",radius:5.5,width:6.5,height:20});s.pushAudio("shoot_plasma",.34,dt(r))}if(fa<=0){const l=[.68,.64,.48,.52,.48][e-1];fa=Math.max(.24,l/t);const h=[1,2,2,3,4][e-1],c=[30,19.5,22.5,18,20][e-1]*i;for(let d=0;d<h;d++){const f=(h===1?0:d/(h-1)-.5)*(n?1.05:.85),p=r+Math.sin(f)*24;Zr(s,p,o+8,f,c,n?555:510,n?"#ff7b29":"#ff9b3d")}s.pushAudio("shoot_missile",n?.55:.42,dt(r))}}function $S(s,e,t,i){const n=s.player;if(n.wingmanUnits.length===0)return;const a=n.perks.droneFireRateMult||1,r=Math.max(.18,.48/(t*a)),o=(12.5+e*1.8)*i*(a>1?1.18:1),l=n.perks.synergies.includes("swarm_arsenal"),h=n.weaponType==="laser"?"#d8b4fe":n.weaponType==="missile"?"#ffb347":"#67f5ff";for(let c=0;c<n.wingmanUnits.length;c++){const d=n.wingmanUnits[c];if(d.fireCooldown>0)continue;d.fireCooldown=r,l&&(c+Math.floor(s.time*4))%2===0&&Zr(s,d.x,d.y-12,c%2===0?-.22:.22,o*1.35,530,"#ffb347");const u=n.weaponType==="missile"?Kr(s,d.x,d.y):null;Vi(s,{kind:"wingman",x:d.x,y:d.y-14,vx:0,vy:n.weaponType==="laser"?-1020:-860,radius:4.5,width:5,height:n.weaponType==="laser"?24:18,damage:o,color:h,pierce:n.weaponType==="laser"?1:0,targetId:u?u.id:null,turnRate:n.weaponType==="missile"?4:0,life:1.7,maxLife:1.7})}}function KS(s,e,t){for(let i=s.playerBullets.length-1;i>=0;i--){const n=s.playerBullets[i];if(n.turnRate>0){if(n.life-=e,n.life<=0){s.playerBullets.splice(i,1);continue}const a=Kr(s,n.x,n.y,n.targetId);if(a){n.targetId=a.id;const r=Math.hypot(n.vx,n.vy)||510,o=Math.atan2(n.vy,n.vx);let h=Math.atan2(a.y-n.y,a.x-n.x)-o;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;const c=n.turnRate*e,d=o+Math.max(-c,Math.min(c,h));n.vx=Math.cos(d)*r,n.vy=Math.sin(d)*r,n.angle=d+Math.PI*.5}}n.x+=n.vx*e,n.y+=n.vy*e,(n.kind==="missile"||n.kind==="storm_laser")&&(n.trail.push({x:n.x,y:n.y}),n.trail.length>zS&&n.trail.shift(),n.kind==="missile"&&Math.random()<.22&&t.spawn(s,{kind:"trail",x:n.x,y:n.y,vx:-n.vx*.06+(Math.random()-.5)*12,vy:-n.vy*.06+(Math.random()-.5)*12,size:3.8,endSize:1,color:"#ffb74d",alpha:.45,life:.12,additive:!0})),(n.y<s.visibleTop-80||n.y>be+80||n.x<-80||n.x>Y+80)&&s.playerBullets.splice(i,1)}}const Zu=on,Ju=on,Qu=Yd,ZS=940,JS=410,Id=4.2,QS=8,ta=.35,_r=3,Wl=.25,jS=180,Gr=new Map;let ia=0,Vl=0,na=0,zr=!1;function e_(){Gr.clear(),ia=0,Vl=0,na=0,zr=!1}function ju(s,e){const t=s.player;return t.alive?e==="emp"?t.energy>=Zu&&t.skillCooldowns.emp<=0:e==="storm"?t.energy>=Ju&&t.skillCooldowns.storm<=0&&!s.skills.storm.active:t.energy>=Qu&&t.skillCooldowns.beam<=0&&!s.skills.beam.active:!1}function xr(s,e,t){return ju(s,e)?e==="emp"?(t_(s,t),!0):e==="storm"?(i_(s,t),!0):(n_(s,t),!0):!1}function t_(s,e){const t=s.player;t.energy=Math.max(0,t.energy-Zu),t.skillCooldowns.emp=t.skillMaxCooldowns.emp,s.stats.skillsUsed+=1;const i=t.perks.stacks.emp_nova??0,n=s.allocId(),a={id:n,x:t.x,y:t.y,radius:26,maxRadius:JS+i*95,alpha:1,active:!0};if(s.pushAudio("skill_emp",1,dt(t.x)),s.addShake(9,.28),s.addFlash("#38e8ff",.24),$n(28),t.perks.synergies.includes("storm_thunder")){const l=95*t.perks.damageMult;for(let h=s.enemies.length-1;h>=0;h--){const c=s.enemies[h];Kn(c,s.visibleTop)&&(s.lightningArcs.push({x1:t.x,y1:t.y,x2:c.x,y2:c.y,color:"#5ce1ff",life:.24,maxLife:.24,width:3.2}),es(s,c,l,e,!1))}}const r=Math.max(68,t.y-72);s.spawnText(t.x,r,"⚡ EMP 电磁震荡波","#67f5ff",17,!0);const o=s.floatingTexts[s.floatingTexts.length-1]?.id??null;s.skills.empWaves.push(a),Gr.set(n,{hitEnemies:new Set,clearedCount:0,bonusScore:0,lastClearedX:t.x,lastClearedY:t.y-40,summarySpawned:!1,titleTextId:o}),e.spawn(s,{kind:"ring",x:t.x,y:t.y,size:20,endSize:150,color:"#38e8ff",alpha:.85,life:.3,additive:!0})}function i_(s,e){const t=s.player;t.energy=Math.max(0,t.energy-Ju),t.skillCooldowns.storm=t.skillMaxCooldowns.storm,s.stats.skillsUsed+=1,$n([20,20,28]);const i=[];for(let n=0;n<QS;n++){const a=n<4?-1:1,r=n%4,o=a*(46+r*26),l=-12+r*20;i.push({x:t.x+o*.25,y:t.y+l*.25,offsetX:o,offsetY:l,angle:0,fireTimer:.05*n,targetId:null})}s.skills.storm={active:!0,timer:Id,duration:Id,drones:i},ia=0,s.pushAudio("skill_storm",1,dt(t.x)),s.addShake(6,.2),s.addFlash("#67f5ff",.2),s.spawnText(t.x,t.y-48,"✦ 浮游炮风暴展开","#80ffff",17,!0),e.spawn(s,{kind:"ring",x:t.x,y:t.y,size:18,endSize:110,color:"#80ffff",alpha:.8,life:.32,additive:!0})}function n_(s,e){const t=s.player;t.energy=Math.max(0,t.energy-Qu),t.skillCooldowns.beam=t.skillMaxCooldowns.beam,s.stats.skillsUsed+=1,$n([45,25,65]);const i=ta+_r+Wl;s.skills.beam={active:!0,phase:"charge",timer:0,duration:i,x:t.x,y:t.y-28,width:12,maxWidth:jS},zr=!1,na=0,s.pushAudio("skill_beam_charge",1,dt(t.x)),s.triggerHitStop(.085),s.addShake(7,.35),s.addFlash("#e0aaff",.3),s.showBanner("轨道歼星炮 · 天罚光柱","ORBITAL JUDGMENT BEAM // FULL POWER",1.9,"#ffe074"),e.spawn(s,{kind:"ring",x:t.x,y:t.y-28,size:130,endSize:12,color:"#ffe074",alpha:.88,life:ta,additive:!0})}function s_(s,e,t){const i=s.player;i.skillCooldowns.emp=Math.max(0,i.skillCooldowns.emp-e),i.skillCooldowns.storm=Math.max(0,i.skillCooldowns.storm-e),i.skillCooldowns.beam=Math.max(0,i.skillCooldowns.beam-e),i.alive&&s.enemies.length>0&&!s.skills.beam.active&&(i.energy=Math.min(i.maxEnergy,i.energy+2.2*i.perks.energyGainMult*e)),s.input.triggerBeam&&(s.input.triggerBeam=!1,xr(s,"beam",t)),s.input.triggerEmp&&(s.input.triggerEmp=!1,xr(s,"emp",t)),s.input.triggerStorm&&(s.input.triggerStorm=!1,xr(s,"storm",t)),r_(s,e,t),o_(s,e,t),l_(s,e,t),h_(s,e)}function a_(s,e){if(e.summarySpawned||e.clearedCount<=0)return;e.summarySpawned=!0;const t=Math.min(3,Math.max(1,Math.ceil(e.clearedCount/8))),i=Math.round(e.bonusScore*.4/t),n=e.bonusScore-i*t;n>0&&(s.stats.score+=n,s.challenge&&s.stats.score>s.challenge.score&&(s.stats.challengeBeaten=!0));for(let o=0;o<t;o++){const l=t===1?0:(o/(t-1)-.5)*2;jt(s,"score_gem",e.lastClearedX+l*24,e.lastClearedY,{value:Math.max(120,i),forceMagnet:!0,vx:l*65,vy:-55})}const a=s.player.x;let r=Math.max(106,s.player.y-34);if(e.titleTextId!==null){const o=s.floatingTexts.find(l=>l.id===e.titleTextId);if(o&&Math.abs(a-o.x)<180&&Math.abs(r-o.y)<38){const h=o.y+38;r=h<=be-44?h:Math.max(60,o.y-38)}}s.spawnText(a,r,`EMP 消弹 x${e.clearedCount} +${e.bonusScore}`,"#34f59a",17,!0)}function r_(s,e,t){const i=s.skills.empWaves;if(i.length===0)return;const n=s.player.perks.empConvertBonus,a=s.player.perks.stacks.emp_nova??0,r=130*s.player.perks.damageMult*(1+a*.25);for(let o=i.length-1;o>=0;o--){const l=i[o];l.radius+=ZS*e,l.alpha=Math.max(0,1-l.radius/l.maxRadius);const h=Gr.get(l.id),c=l.radius*l.radius;let d=0;for(let u=s.enemyBullets.length-1;u>=0;u--){const f=s.enemyBullets[u],p=f.x-l.x,v=f.y-l.y;if(p*p+v*v<=c){s.enemyBullets.splice(u,1),s.stats.bulletsCleared+=1,d<14&&(t.spawnBulletClearBurst(s,f.x,f.y,"#67f5ff"),d++);const m=Math.round(150*n);h?(h.clearedCount+=1,h.bonusScore+=m,h.lastClearedX=f.x,h.lastClearedY=f.y):s.stats.score+=m,n>1&&(s.player.energy=Math.min(s.player.maxEnergy,s.player.energy+3.2*(n-1)*s.player.perks.energyGainMult))}}if(h){const u=s.enemies.slice();for(let f=0;f<u.length;f++){const p=u[f];if(!Kn(p,s.visibleTop)||h.hitEnemies.has(p.id))continue;const v=p.x-l.x,m=p.y-l.y,g=l.radius+p.radius;v*v+m*m<=g*g&&(h.hitEnemies.add(p.id),s.lightningArcs.push({x1:l.x,y1:l.y,x2:p.x,y2:p.y,color:"#67f5ff",life:.16,maxLife:.16,width:2.6}),t.spawnHitSpark(s,p.x,p.y,"#67f5ff",4),es(s,p,r,t,!1))}}l.radius>=l.maxRadius&&(h&&a_(s,h),l.active=!1,Gr.delete(l.id),i.splice(o,1))}}function o_(s,e,t){const i=s.skills.storm;if(!i.active)return;if(i.timer-=e,i.timer<=0||!s.player.alive){i.active=!1,i.timer=0,i.drones=[];return}const n=s.player,a=n.perks.damageMult,r=1-Math.exp(-15*e);for(let o=0;o<i.drones.length;o++){const l=i.drones[o],h=Math.sin(s.time*7+o*.9)*6,c=n.x+l.offsetX,d=n.y+l.offsetY+h;l.x+=(c-l.x)*r,l.y+=(d-l.y)*r;const u=Kr(s,l.x,l.y,l.targetId);if(u?(l.targetId=u.id,l.angle=Math.atan2(u.y-l.y,u.x-l.x)+Math.PI*.5):(l.targetId=null,l.angle=0),l.fireTimer-=e,l.fireTimer<=0){l.fireTimer=.29,Vl++;const f=u?Math.atan2(u.y-l.y,u.x-l.x):-Math.PI*.5;Vl%4===0?Zr(s,l.x,l.y-6,f+Math.PI*.5,19*a,590,"#67f5ff"):s.playerBullets.push({id:s.allocId(),kind:"storm_laser",x:l.x,y:l.y-6,vx:Math.cos(f)*1100,vy:Math.sin(f)*1100,radius:5.5,width:5.5,height:24,damage:13*a,color:"#67f5ff",angle:f+Math.PI*.5,pierce:1,hitEnemyIds:[],life:1.3,maxLife:1.3,targetId:u?u.id:null,turnRate:2,trail:[]})}}if(ia-=e,ia<=0&&s.enemyBullets.length>0){ia=.18;let o=0;const l=12544;for(let h=s.enemyBullets.length-1;h>=0&&o<2;h--){const c=s.enemyBullets[h],d=c.x-n.x,u=c.y-n.y;d*d+u*u<=l&&(s.enemyBullets.splice(h,1),s.stats.bulletsCleared+=1,s.stats.score+=60,t.spawnBulletClearBurst(s,c.x,c.y,"#80ffff"),o++)}}}function l_(s,e,t){const i=s.skills.beam;if(!i.active)return;const n=s.player;if(!n.alive){i.active=!1;return}if(i.timer+=e,i.x=n.x,i.y=n.y-26,i.timer<ta){i.phase="charge";const l=i.timer/ta;if(i.width=10+l*24,Math.random()<.65){const h=Math.random()*Math.PI*2,c=40+(1-l)*55;t.spawn(s,{kind:"spark",x:i.x+Math.cos(h)*c,y:i.y+Math.sin(h)*c,vx:-Math.cos(h)*190,vy:-Math.sin(h)*190,size:4.5,endSize:1,color:"#ffe074",alpha:.85,life:.16,additive:!0})}return}const a=i.timer-ta;if(a<_r){i.phase="firing";const l=Math.sin(s.time*42)*10,h=Math.min(1,a/.12);if(i.width=i.maxWidth*h+l,!zr)zr=!0,s.pushAudio("skill_beam_fire",1,dt(i.x)),s.addFlash("#ffffff",.42),s.addShake(15,.6);else{const v=Math.max(4,10*(1-a/_r));s.addShake(v,.12)}const c=i.width*.56;for(let v=s.enemyBullets.length-1;v>=0;v--){const m=s.enemyBullets[v];m.y<=i.y+28&&Math.abs(m.x-i.x)<=c&&(s.enemyBullets.splice(v,1),s.stats.bulletsCleared+=1,s.stats.score+=120,t.spawnBulletClearBurst(s,m.x,m.y,"#ffe074"))}const d=n.perks.damageMult,u=Math.min(1.15,d),f=Math.min(1.2,d),p=v=>v.isBoss?2200*u*e:v.isMidBoss?1150*f*e:1200*d*e;Ku(s,i.x,c,i.y+12,p,t,"#ffe074",!0),na-=e,na<=0&&(na=.045,t.spawnHitSpark(s,i.x+(Math.random()-.5)*i.width*.7,i.y-Math.random()*20,"#ffe074",2));return}const r=a-_r;i.phase="fade";const o=Math.max(0,1-r/Wl);i.width=i.maxWidth*o,r>=Wl&&(i.active=!1,i.width=0,i.timer=0,i.phase="charge")}function h_(s,e){const t=s.skills.bulletTime;if(t.cooldown>0&&(t.cooldown=Math.max(0,t.cooldown-e)),!!t.active)if(t.timer-=e,t.timer<=0)t.active=!1,t.timer=0,s.screen.slowMoScale=1,s.screen.vignetteAlpha=0;else{s.screen.slowMoScale=t.timeScale;const i=Math.min(1,t.timer/.45);s.screen.vignetteColor="#38bdf8",s.screen.vignetteAlpha=.4*i}}class c_{lastParticles=null;reset(e){tS(),HS(),SS(),e_(),LS(),e.playerBullets.length=0,e.enemyBullets.length=0,e.pickups.length=0,e.playerLaser.active=!1,e.playerLaser.intensity=0,e.skills.empWaves.length=0,e.skills.storm={active:!1,timer:0,duration:4.2,drones:[]},e.skills.beam={active:!1,phase:"charge",timer:0,duration:3.6,x:e.player.x,y:e.player.y-26,width:0,maxWidth:180},e.skills.bulletTime={active:!1,timer:0,duration:2,timeScale:.3,cooldown:0},e.screen.slowMoScale=1,ya(e)}update(e,t,i){if(this.lastParticles=i,e.phase!=="playing")return;const n=e.unscaledDt>0?e.unscaledDt:t;nS(e,n,i),s_(e,n,i),VS(e,n,i),NS(e,n),FS(e,n,i),ES(e,n,i)}applyUpgradeChoice(e,t){wS(e,t,this.lastParticles??void 0)}rollUpgradeChoices(e,t=3){return bS(e,t)}clearAllEnemyBullets(e,t,i=!0){return $u(e,t,i)}triggerSkill(e,t,i){return xr(e,t,i)}canTriggerSkill(e,t){return ju(e,t)}}const kd=8,d_=new Set(["ui_click","upgrade_open","upgrade_pick","warning_siren","victory_fanfare","gameover_jingle","skill_emp","skill_storm","skill_beam_charge"]);let sr=null;function u_(){if(sr)return sr;const s=8e3,t=4e3,i=new ArrayBuffer(44+t),n=new DataView(i),a=(l,h)=>{for(let c=0;c<h.length;c++)n.setUint8(l+c,h.charCodeAt(c))};a(0,"RIFF"),n.setUint32(4,36+t,!0),a(8,"WAVE"),a(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,s,!0),n.setUint32(28,s,!0),n.setUint16(32,1,!0),n.setUint16(34,8,!0),a(36,"data"),n.setUint32(40,t,!0),new Uint8Array(i,44).fill(128);const r=new Uint8Array(i);let o="";for(let l=0;l<r.length;l++)o+=String.fromCharCode(r[l]);return sr=`data:audio/wav;base64,${btoa(o)}`,sr}function f_(){return typeof navigator>"u"?null:navigator.audioSession??null}function p_(){if(typeof window>"u")return null;const s=window;return s.AudioContext??s.webkitAudioContext??null}function gs(s,e,t){return Math.max(e,Math.min(t,s))}function ar(s){return 440*Math.pow(2,(s-69)/12)}const m_={shoot_plasma:.052,shoot_laser:.095,shoot_missile:.09,hit_enemy:.036,graze:.045,pickup_gem:.04,kill_small:.045},g_=[45,45,45,45,41,41,41,41,48,48,48,48,43,43,43,43],v_=[69,72,76,81,76,72,76,79,69,72,76,81,79,76,72,76,65,69,72,77,72,69,72,76,65,69,72,77,76,72,69,72,67,72,76,79,76,72,76,81,67,72,76,79,81,79,76,72,67,71,74,79,74,71,74,76,67,71,74,79,76,74,71,69],M_=[40,40,40,43,36,36,36,38,38,38,38,40,35,35,38,42],y_=[64,67,71,76,71,67,74,71,64,67,71,79,76,71,67,71,60,64,67,72,67,64,71,67,60,64,67,76,72,67,64,67,62,66,69,74,69,66,72,69,62,66,69,78,74,69,66,69,63,66,71,75,71,66,71,75,63,66,71,78,75,71,66,63],S_=[76,null,null,79,null,76,null,74,76,null,null,83,null,81,79,null,72,null,null,76,null,72,null,71,72,null,74,null,76,null,74,null,74,null,null,78,null,74,null,72,74,null,null,81,null,79,78,null,75,null,78,null,83,null,81,null,79,null,78,null,75,null,null,null];class __{ac=null;masterGain=null;sfxGain=null;sfxFilter=null;bgmGain=null;bgmFilter=null;noiseBuffer=null;muted=!1;bgmVolume=.5;sfxVolume=.75;audioSessionBound=!1;silentAudio=null;keepAliveWanted=!0;pageHidden=!1;pendingUiEvents=[];stateChangeListeners=[];bgmRunning=!1;bgmMode="cruise";nextStepTime=0;stepIndex=0;currentBgmTargetGain=0;currentBulletTime=!1;lastPlayedAt={};gemStreak=0;lastGemAt=0;grazeStreak=0;lastGrazeAt=0;constructor(e=!1){this.muted=e}configureAudioSession(){const e=f_();if(e)try{e.type!=="playback"&&(e.type="playback"),!this.audioSessionBound&&typeof e.addEventListener=="function"&&(this.audioSessionBound=!0,e.addEventListener("statechange",()=>{e.state==="active"&&!this.pageHidden&&this.unlock()}))}catch{}}ensureSilentKeepAlive(){if(typeof document>"u"||typeof Audio>"u")return null;if(!this.silentAudio)try{const e=new Audio;e.src=u_(),e.loop=!0,e.preload="auto",e.volume=1,e.setAttribute("playsinline",""),e.setAttribute("webkit-playsinline",""),this.silentAudio=e}catch{return null}return this.silentAudio}syncSilentKeepAlive(e=!1){if(!(this.keepAliveWanted&&!this.muted&&!this.pageHidden)){if(this.silentAudio&&!this.silentAudio.paused)try{this.silentAudio.pause()}catch{}return}const i=e?this.ensureSilentKeepAlive():this.silentAudio;if(!(!i||!i.paused))try{const n=i.play();n&&typeof n.catch=="function"&&n.catch(()=>{})}catch{}}notifyStateChange(){for(let e=0;e<this.stateChangeListeners.length;e++)this.stateChangeListeners[e]()}flushPendingUiEvents(){if(!this.ac||this.ac.state!=="running"||this.pendingUiEvents.length===0)return;const e=this.pendingUiEvents.splice(0,this.pendingUiEvents.length);if(!this.muted)for(let t=0;t<e.length;t++)this.playEvent(e[t])}onStateChange(e){this.stateChangeListeners.push(e)}onVisibilityChange(e){this.pageHidden=e,e?this.syncSilentKeepAlive(!1):(this.unlock(),this.syncSilentKeepAlive(!1))}isRunning(){return!!(this.ac&&this.ac.state==="running")}unlock(){this.configureAudioSession(),this.syncSilentKeepAlive(!0);const e=p_();if(e){if(!this.ac)try{const t=new e,i=t.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=18,i.ratio.value=6,i.attack.value=.004,i.release.value=.16;const n=t.createGain();n.gain.value=this.muted?0:.92;const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=18e3,a.Q.value=.8;const r=t.createGain();r.gain.value=this.sfxVolume;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.value=14e3,o.Q.value=.9;const l=t.createGain();l.gain.value=0,r.connect(a),a.connect(n),l.connect(o),o.connect(n),n.connect(i),i.connect(t.destination),this.ac=t,this.masterGain=n,this.sfxGain=r,this.sfxFilter=a,this.bgmGain=l,this.bgmFilter=o,this.noiseBuffer=this.buildNoiseBuffer(t),t.onstatechange=()=>{t.state==="running"&&this.flushPendingUiEvents(),this.notifyStateChange()}}catch{return}this.ac.state!=="running"&&this.ac.state!=="closed"?this.ac.resume().then(()=>{this.ac&&this.ac.state==="running"&&(this.flushPendingUiEvents(),this.notifyStateChange())}).catch(()=>{}):this.ac.state==="running"&&this.flushPendingUiEvents()}}setMuted(e){if(this.muted=e,this.syncSilentKeepAlive(!1),!this.ac||!this.masterGain)return;const t=this.ac.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(e?0:.92,t,.03)}isMuted(){return this.muted}getState(){return this.ac?this.ac.state:"uninitialized"}setVolumes(e,t){this.bgmVolume=gs(e,0,1),this.sfxVolume=gs(t,0,1),this.ac&&this.sfxGain&&this.sfxGain.gain.setTargetAtTime(this.sfxVolume,this.ac.currentTime,.03)}stopBgm(){if(this.bgmRunning=!1,this.currentBgmTargetGain=0,this.ac&&this.bgmGain){const e=this.ac.currentTime;this.bgmGain.gain.cancelScheduledValues(e),this.bgmGain.gain.setTargetAtTime(0,e,.14)}}update(e){e.settings.muted!==this.muted&&this.setMuted(e.settings.muted),(Math.abs(e.settings.bgmVolume-this.bgmVolume)>.01||Math.abs(e.settings.sfxVolume-this.sfxVolume)>.01)&&this.setVolumes(e.settings.bgmVolume,e.settings.sfxVolume);const t=e.phase!=="paused";t!==this.keepAliveWanted&&(this.keepAliveWanted=t,this.syncSilentKeepAlive(!1));const i=e.audioQueue.length>0?e.audioQueue.splice(0,e.audioQueue.length):[];if(!this.ac||this.ac.state!=="running"){if(i.length>0){for(let a=0;a<i.length;a++)d_.has(i[a].type)&&this.pendingUiEvents.push(i[a]);this.pendingUiEvents.length>kd&&this.pendingUiEvents.splice(0,this.pendingUiEvents.length-kd)}return}if(this.flushPendingUiEvents(),!this.muted)for(const a of i)this.playEvent(a);const n=e.phase==="playing"&&e.skills.bulletTime.active;if(n!==this.currentBulletTime){this.currentBulletTime=n;const a=this.ac.currentTime;this.sfxFilter&&(this.sfxFilter.frequency.cancelScheduledValues(a),this.sfxFilter.frequency.setTargetAtTime(n?760:18e3,a,n?.06:.14)),this.bgmFilter&&(this.bgmFilter.frequency.cancelScheduledValues(a),this.bgmFilter.frequency.setTargetAtTime(n?540:14e3,a,n?.06:.16))}this.updateBgm(e)}updateBgm(e){if(!this.ac||!this.bgmGain||!this.bgmFilter)return;if(!(e.phase==="playing"||e.phase==="paused"||e.phase==="upgrade")){this.bgmRunning&&this.stopBgm();return}const i=e.enemies.some(f=>f.isMidBoss||f.isBoss),n=e.boss.active||i?"boss":"cruise";this.bgmMode=n;const a=this.ac.currentTime,r=e.phase==="paused"||e.phase==="upgrade",o=gs(e.enemies.length*.055+e.enemyBullets.length*.012+Math.min(.28,e.stats.combo*.008)+(n==="boss"?.35:0),0,1),l=n==="boss"?.5+o*.14:.38+o*.16,h=this.muted?0:this.bgmVolume*(r?.2:l);if(Math.abs(h-this.currentBgmTargetGain)>.005&&(this.currentBgmTargetGain=h,this.bgmGain.gain.setTargetAtTime(h,a,.12)),!this.currentBulletTime){const f=r?1300:n==="boss"?13500+o*3500:8200+o*5800;this.bgmFilter.frequency.setTargetAtTime(f,a,.15)}this.bgmRunning||(this.bgmRunning=!0,this.nextStepTime=a+.06,this.stepIndex=0),this.nextStepTime<a-.35&&(this.nextStepTime=a+.04);const d=60/(this.bgmMode==="boss"?136:122)/4,u=.13;for(;this.nextStepTime<a+u;)!this.muted&&this.currentBgmTargetGain>.002&&this.scheduleBgmStep(this.stepIndex,this.nextStepTime,d),this.nextStepTime+=d,this.stepIndex=(this.stepIndex+1)%64}scheduleBgmStep(e,t,i){const n=this.bgmMode==="boss",a=e%16,r=Math.floor(e/4)%16;if(n||e%2===0){const u=n?M_[r]:g_[r],f=e%4===2?12:0,p=ar(u+f);this.scheduleBassNote(t,p,i*(n?.92:1.7),n?.28:.24)}const o=n?y_[e]:v_[e],l=e%2===0?-.22:.22;if(this.scheduleArpNote(t,ar(o),i*1.15,n?.11:.105,l),n){const u=S_[e];u!==null&&this.scheduleLeadNote(t,ar(u),i*2.4,.125)}(n?a===0||a===4||a===8||a===10||a===12:a===0||a===8||e>=32&&a===10)&&this.scheduleKick(t,n?.34:.25),(a===4||a===12)&&this.scheduleSnare(t,n?.16:.1),(n?e%2===1||a===14:e%4===2)&&this.scheduleHat(t,n?.055:.036)}scheduleBassNote(e,t,i,n){if(!this.ac||!this.bgmGain)return;const a=this.ac.createOscillator(),r=this.ac.createBiquadFilter(),o=this.ac.createGain();a.type="sawtooth",a.frequency.setValueAtTime(t,e),r.type="lowpass",r.frequency.setValueAtTime(t*4.5,e),r.frequency.exponentialRampToValueAtTime(Math.max(180,t*1.6),e+i),r.Q.value=1.6,o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(n,e+.012),o.gain.exponentialRampToValueAtTime(8e-4,e+i),a.connect(r),r.connect(o),o.connect(this.bgmGain),a.start(e),a.stop(e+i+.02)}scheduleArpNote(e,t,i,n,a){if(!this.ac||!this.bgmGain)return;const r=this.ac.createOscillator(),o=this.ac.createGain();r.type="triangle",r.frequency.setValueAtTime(t,e),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(n,e+.008),o.gain.exponentialRampToValueAtTime(6e-4,e+i),r.connect(o),this.connectWithPan(o,this.bgmGain,a),r.start(e),r.stop(e+i+.02)}scheduleLeadNote(e,t,i,n){if(!this.ac||!this.bgmGain)return;const a=this.ac.createOscillator(),r=this.ac.createBiquadFilter(),o=this.ac.createGain();a.type="square",a.frequency.setValueAtTime(t,e),r.type="lowpass",r.frequency.setValueAtTime(2400,e),r.Q.value=1.2,o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(n,e+.016),o.gain.exponentialRampToValueAtTime(8e-4,e+i),a.connect(r),r.connect(o),o.connect(this.bgmGain),a.start(e),a.stop(e+i+.02)}scheduleKick(e,t){if(!this.ac||!this.bgmGain)return;const i=this.ac.createOscillator(),n=this.ac.createGain();i.type="sine",i.frequency.setValueAtTime(132,e),i.frequency.exponentialRampToValueAtTime(42,e+.11),n.gain.setValueAtTime(t,e),n.gain.exponentialRampToValueAtTime(8e-4,e+.15),i.connect(n),n.connect(this.bgmGain),i.start(e),i.stop(e+.16)}scheduleSnare(e,t){if(!this.ac||!this.bgmGain||!this.noiseBuffer)return;const i=this.ac.createBufferSource();i.buffer=this.noiseBuffer;const n=this.ac.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(1950,e),n.Q.value=.9;const a=this.ac.createGain();a.gain.setValueAtTime(t,e),a.gain.exponentialRampToValueAtTime(8e-4,e+.11),i.connect(n),n.connect(a),a.connect(this.bgmGain),i.start(e),i.stop(e+.12)}scheduleHat(e,t){if(!this.ac||!this.bgmGain||!this.noiseBuffer)return;const i=this.ac.createBufferSource();i.buffer=this.noiseBuffer;const n=this.ac.createBiquadFilter();n.type="highpass",n.frequency.setValueAtTime(7200,e);const a=this.ac.createGain();a.gain.setValueAtTime(t,e),a.gain.exponentialRampToValueAtTime(6e-4,e+.045),i.connect(n),n.connect(a),a.connect(this.bgmGain),i.start(e),i.stop(e+.05)}playEvent(e){if(!this.ac||!this.sfxGain)return;const t=this.ac.currentTime,i=m_[e.type];if(i!==void 0){const r=this.lastPlayedAt[e.type]??-10;if(t-r<i)return}this.lastPlayedAt[e.type]=t;const n=gs(e.intensity??1,.2,1.5),a=gs(e.pan??0,-.85,.85);switch(e.type){case"shoot_plasma":this.sfxShootPlasma(t,n,a);break;case"shoot_laser":this.sfxShootLaser(t,n,a);break;case"shoot_missile":this.sfxShootMissile(t,n,a);break;case"hit_enemy":this.sfxHitEnemy(t,n,a);break;case"kill_small":this.sfxKillSmall(t,n,a);break;case"kill_elite":this.sfxKillElite(t,n,a);break;case"kill_boss":this.sfxKillBoss(t,n);break;case"turret_break":this.sfxTurretBreak(t,n,a);break;case"player_hit":this.sfxPlayerHit(t,n);break;case"shield_break":this.sfxShieldBreak(t);break;case"shield_recharge":this.sfxShieldRecharge(t);break;case"graze":this.sfxGraze(t,a);break;case"pickup_gem":this.sfxPickupGem(t,a);break;case"pickup_power":this.sfxPickupPower(t);break;case"pickup_heal":this.sfxPickupHeal(t);break;case"skill_emp":this.sfxSkillEmp(t);break;case"skill_storm":this.sfxSkillStorm(t);break;case"skill_beam_charge":this.sfxSkillBeamCharge(t);break;case"skill_beam_fire":this.sfxSkillBeamFire(t);break;case"bullet_time":this.sfxBulletTime(t);break;case"warning_siren":this.sfxWarningSiren(t);break;case"upgrade_open":this.sfxUpgradeOpen(t);break;case"upgrade_pick":this.sfxUpgradePick(t);break;case"victory_fanfare":this.sfxVictoryFanfare(t);break;case"gameover_jingle":this.sfxGameOverJingle(t);break;case"ui_click":this.sfxUiClick(t);break}}jitter(e=.06){return 1+(Math.random()*2-1)*e}sfxShootPlasma(e,t,i){const n=this.jitter(.07);this.playTone(e,"triangle",940*n,250*n,.065,.14*t,i),this.playTone(e,"square",1420*n,520*n,.04,.055*t,i)}sfxShootLaser(e,t,i){if(!this.ac||!this.sfxGain)return;const n=this.jitter(.035),a=this.ac.createOscillator(),r=this.ac.createOscillator(),o=this.ac.createGain(),l=this.ac.createBiquadFilter(),h=this.ac.createGain();a.type="sawtooth",a.frequency.setValueAtTime(340*n,e),a.frequency.linearRampToValueAtTime(420*n,e+.11),r.type="sine",r.frequency.setValueAtTime(42,e),o.gain.setValueAtTime(28,e),r.connect(o),o.connect(a.frequency),l.type="bandpass",l.frequency.setValueAtTime(1150*n,e),l.Q.value=2.4,h.gain.setValueAtTime(.001,e),h.gain.linearRampToValueAtTime(.14*t,e+.015),h.gain.exponentialRampToValueAtTime(.001,e+.125),a.connect(l),l.connect(h),this.connectWithPan(h,this.sfxGain,i),a.start(e),r.start(e),a.stop(e+.13),r.stop(e+.13)}sfxShootMissile(e,t,i){const n=this.jitter(.06);this.playNoise(e,.14,.12*t,"bandpass",1500*n,1.1,i),this.playTone(e,"sawtooth",220*n,560*n,.12,.09*t,i)}sfxHitEnemy(e,t,i){const n=this.jitter(.1);this.playTone(e,"triangle",1750*n,780*n,.032,.09*t,i),this.playTone(e,"sine",2680*n,1420*n,.022,.045*t,i),this.playNoise(e,.034,.085*t,"bandpass",3600*n,1.4,i)}sfxKillSmall(e,t,i){const n=this.jitter(.08);this.playTone(e,"sine",195*n,42,.19,.27*t,i),this.playNoise(e,.17,.19*t,"bandpass",920*n,.7,i),this.playNoise(e+.015,.11,.09*t,"highpass",2800*n,.9,i)}sfxKillElite(e,t,i){const n=this.jitter(.05);this.playTone(e,"sine",165*n,32,.44,.38*t,i),this.playTone(e+.03,"sawtooth",260*n,52,.3,.17*t,i),this.playNoise(e,.4,.28*t,"lowpass",1850,.9,i),this.playNoise(e+.06,.24,.18*t,"bandpass",2400*n,1.4,i),this.playNoise(e,.14,.11*t,"highpass",4200*n,1.1,i)}sfxKillBoss(e,t){const i=[0,.14,.3,.52];for(let n=0;n<i.length;n++){const a=e+i[n],r=n===i.length-1?1.25:.85;this.playTone(a,"sine",140-n*12,28,.55*r,.38*t,n%2===0?-.25:.25),this.playNoise(a,.52*r,.28*t,"lowpass",1650-n*180,.8,0)}this.playTone(e+.52,"sawtooth",220,40,.85,.18*t,0)}sfxTurretBreak(e,t,i){const n=this.jitter(.06);this.playTone(e,"sine",170*n,38,.34,.32*t,i),this.playTone(e,"square",640*n,130,.16,.12*t,i),this.playNoise(e,.28,.24*t,"bandpass",1350*n,.8,i)}sfxPlayerHit(e,t){this.playTone(e,"sawtooth",280,58,.26,.28*t,0),this.playTone(e,"sine",135,36,.3,.32*t,0),this.playNoise(e,.2,.2*t,"lowpass",1200,1,0)}sfxShieldBreak(e){[1680,2120,1290,2540,940].forEach((i,n)=>{this.playTone(e+n*.022,"triangle",i,i*.42,.13,.12,(n-2)*.22)}),this.playTone(e,"sine",420,72,.32,.24,0),this.playNoise(e,.18,.16,"highpass",2600,1.2,0)}sfxShieldRecharge(e){this.playTone(e,"sine",523.25,659.25,.18,.16,-.15),this.playTone(e+.07,"triangle",783.99,1046.5,.24,.15,.15)}sfxGraze(e,t){e-this.lastGrazeAt<.7?this.grazeStreak=Math.min(8,this.grazeStreak+1):this.grazeStreak=0,this.lastGrazeAt=e;const i=1+this.grazeStreak*.045,n=this.jitter(.03);this.playTone(e,"sine",1860*i*n,2580*i*n,.055,.12,t),this.playTone(e,"triangle",2790*i*n,3420*i*n,.04,.06,t)}sfxPickupGem(e,t){e-this.lastGemAt<.55?this.gemStreak=Math.min(9,this.gemStreak+1):this.gemStreak=0,this.lastGemAt=e;const n=ar(72+[0,2,4,7,9,12,14,16,19,21][this.gemStreak]);this.playTone(e,"sine",n,n*1.18,.085,.125,t),this.playTone(e+.015,"triangle",n*2,n*2.04,.06,.045,t),this.playNoise(e,.03,.028,"highpass",6200,1.2,t)}sfxPickupPower(e){[523.25,659.25,783.99,1046.5].forEach((i,n)=>{this.playTone(e+n*.045,"triangle",i,i*1.02,.16,.15,(n-1.5)*.16)}),this.playNoise(e,.18,.055,"bandpass",4800,1.6,0)}sfxPickupHeal(e){[440,554.37,659.25,880].forEach((i,n)=>{this.playTone(e+n*.06,"sine",i,i,.22,.16,0)})}sfxSkillEmp(e){this.playTone(e,"sine",300,34,.65,.44,0),this.playTone(e,"sawtooth",180,42,.48,.19,0),this.playNoise(e,.48,.24,"bandpass",880,1.3,0),this.playNoise(e+.03,.26,.13,"highpass",3800,1,0),this.playTone(e+.08,"triangle",1180,320,.34,.14,-.2),this.playTone(e+.1,"triangle",1240,340,.34,.14,.2)}sfxSkillStorm(e){[480,640,860,1280].forEach((i,n)=>{this.playTone(e+n*.048,"square",i,i*1.12,.11,.11,n%2===0?-.35:.35)}),this.playTone(e+.18,"triangle",960,1440,.22,.14,0)}sfxSkillBeamCharge(e){this.playTone(e,"sawtooth",110,880,.68,.19,-.15),this.playTone(e,"sawtooth",112.5,892,.68,.19,.15),this.playTone(e,"sine",75,440,.68,.26,0),this.playNoise(e+.12,.56,.14,"bandpass",2100,2.2,0)}sfxSkillBeamFire(e){this.playTone(e,"sine",160,44,1.45,.42,0),this.playTone(e,"sawtooth",110,82,1.35,.22,-.22),this.playTone(e,"sawtooth",111.5,83.5,1.35,.22,.22),this.playNoise(e,1.4,.28,"lowpass",2400,.7,0),this.playTone(e,"triangle",960,320,.45,.16,0)}sfxBulletTime(e){this.playTone(e,"sine",420,62,.45,.28,0),this.playTone(e,"triangle",680,120,.38,.14,0)}sfxWarningSiren(e){for(let t=0;t<2;t++){const i=e+t*.42;this.playTone(i,"sawtooth",620,860,.19,.16,-.2),this.playTone(i+.2,"sawtooth",860,560,.19,.15,.2)}}sfxUpgradeOpen(e){this.playTone(e,"sine",392,523.25,.22,.14,-.2),this.playTone(e+.05,"triangle",587.33,783.99,.26,.14,.2)}sfxUpgradePick(e){[523.25,659.25,783.99,1046.5,1318.5].forEach((i,n)=>{this.playTone(e+n*.035,"triangle",i,i*1.01,.24,.14,(n-2)*.15)})}sfxVictoryFanfare(e){const t=[{time:0,freq:523.25,dur:.16},{time:.14,freq:659.25,dur:.16},{time:.28,freq:783.99,dur:.18},{time:.46,freq:1046.5,dur:.56}];for(const i of t)this.playTone(e+i.time,"triangle",i.freq,i.freq,i.dur,.19,-.15),this.playTone(e+i.time,"sawtooth",i.freq*.5,i.freq*.5,i.dur,.1,.15);this.playTone(e+.46,"sine",1318.5,1318.5,.62,.14,.25),this.playTone(e+.46,"sine",1567.98,1567.98,.68,.12,-.25)}sfxGameOverJingle(e){[440,392,349.23,329.63].forEach((i,n)=>{this.playTone(e+n*.17,"triangle",i,i*.96,.28,.16,0),this.playTone(e+n*.17,"sine",i*.5,i*.48,.3,.12,0)})}sfxUiClick(e){this.playTone(e,"triangle",680,960,.042,.11,0)}playTone(e,t,i,n,a,r,o){if(!this.ac||!this.sfxGain)return;const l=this.ac.createOscillator(),h=this.ac.createGain();l.type=t,l.frequency.setValueAtTime(Math.max(20,i),e),Math.abs(n-i)>.5&&l.frequency.exponentialRampToValueAtTime(Math.max(20,n),e+a),h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(r,e+Math.min(.012,a*.25)),h.gain.exponentialRampToValueAtTime(7e-4,e+a),l.connect(h),this.connectWithPan(h,this.sfxGain,o),l.start(e),l.stop(e+a+.02)}playNoise(e,t,i,n,a,r,o){if(!this.ac||!this.sfxGain||!this.noiseBuffer)return;const l=this.ac.createBufferSource();l.buffer=this.noiseBuffer;const h=this.ac.createBiquadFilter();h.type=n,h.frequency.setValueAtTime(a,e),h.Q.value=r;const c=this.ac.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(i,e+Math.min(.01,t*.2)),c.gain.exponentialRampToValueAtTime(7e-4,e+t),l.connect(h),h.connect(c),this.connectWithPan(c,this.sfxGain,o),l.start(e),l.stop(e+t+.02)}connectWithPan(e,t,i){if(!this.ac||Math.abs(i)<.02||typeof this.ac.createStereoPanner!="function"){e.connect(t);return}const n=this.ac.createStereoPanner();n.pan.value=gs(i,-.85,.85),e.connect(n),n.connect(t)}buildNoiseBuffer(e){const t=Math.floor(e.sampleRate*1.5),i=e.createBuffer(1,t,e.sampleRate),n=i.getChannelData(0);for(let a=0;a<t;a++)n[a]=Math.random()*2-1;return i}}const Wn={mute:{x:430,y:10,w:38,h:32},pause:{x:492,y:10,w:38,h:32},skills:{emp:{x:16,y:874,w:62,h:64},storm:{x:88,y:874,w:62,h:64},beam:{x:160,y:874,w:62,h:64}}},ve={slateGlass:"rgba(5, 14, 27, 0.72)",slateGlassStrong:"rgba(6, 12, 24, 0.82)",slateDial:"rgba(6, 11, 20, 0.42)",slateDialReady:"rgba(10, 20, 34, 0.6)",titanium:"#eef5fb",steelText:"#afc8de",mutedText:"#899fb8",hairline:"rgba(130, 184, 224, 0.24)",hairlineCyan:"rgba(86, 220, 248, 0.36)",cyan:"#56dcf8",emerald:"#42e6ad",amber:"#f4b942",amberBright:"#ffe08a",crimson:"#ff526c",violet:"#b48cff"},x_=[{type:"emp",name:"EMP",keyHint:"Q/左键",cost:on,color:ve.cyan},{type:"storm",name:"浮游炮",keyHint:"E/右键",cost:on*2,color:ve.violet},{type:"beam",name:"歼星炮",keyHint:"空格",cost:on*3,color:ve.amber}],b_={plasma:{name:"等离子双束",shortTag:"PLASMA",color:ve.cyan,line:"rgba(86, 220, 248, 0.42)"},laser:{name:"极光激光",shortTag:"AURORA",color:ve.violet,line:"rgba(180, 140, 255, 0.44)"},missile:{name:"蜂群导弹",shortTag:"SWARM",color:ve.amber,line:"rgba(244, 185, 66, 0.46)"}},ma=52,Hr=ma*.5,ef=21.5,Vo=22,Ud=132,Xl=166,Xo=(Y-Xl)*.5,bh=Y-40,rr=(Y-bh)*.5+10,Nd=bh-20;function zt(s,e,t){return Math.max(e,Math.min(t,s))}function w_(s){return Math.max(0,Math.floor(s)).toLocaleString("en-US")}function wi(s,e,t,i,n,a=7){const r=Math.min(a,i*.45,n*.45);s.beginPath(),s.moveTo(e+r,t),s.lineTo(e+i,t),s.lineTo(e+i,t+n-r),s.lineTo(e+i-r,t+n),s.lineTo(e,t+n),s.lineTo(e,t+r),s.closePath()}function Yo(s,e,t,i,n,a,r,o){s.strokeStyle=o,s.lineWidth=1,s.beginPath(),s.moveTo(e,t+a+r*.5),s.lineTo(e,t+a),s.lineTo(e+a,t),s.lineTo(e+a+r*.65,t),s.moveTo(e+i-r,t),s.lineTo(e+i,t),s.lineTo(e+i,t+r),s.moveTo(e,t+n-r),s.lineTo(e,t+n),s.lineTo(e+r,t+n),s.moveTo(e+i,t+n-a-r*.5),s.lineTo(e+i,t+n-a),s.lineTo(e+i-a,t+n),s.lineTo(e+i-a-r*.65,t+n),s.stroke()}function qo(s,e,t,i,n,a,r=0){const l=(r%8+8)%8,h=e+i;s.strokeStyle=a,s.lineWidth=1.5,s.beginPath();for(let c=e+l;c<h+n+8;c+=8){const d=Math.max(e,c-n),u=Math.min(h,c);d<u&&(s.moveTo(d,c+t-d),s.lineTo(u,c+t-u))}s.stroke()}function Fd(s){if(typeof document>"u")return null;const e=2,t=document.createElement("canvas");t.width=ma*e,t.height=ma*e;const i=t.getContext("2d");if(!i)return null;i.scale(e,e);const n=Hr,a=Hr,r=ef;i.beginPath(),i.arc(n,a,r,0,Math.PI*2),i.fillStyle=s?ve.slateDialReady:ve.slateDial,i.fill(),i.strokeStyle="rgba(130, 184, 224, 0.22)",i.lineWidth=1,i.stroke(),i.strokeStyle=s?"rgba(238, 245, 251, 0.46)":"rgba(130, 184, 224, 0.24)",i.lineWidth=.9,i.beginPath();for(let o=0;o<12;o++){const l=o*Math.PI/6-Math.PI*.5,h=Math.cos(l),c=Math.sin(l),d=o%3===0?r-3.6:r-2.2;i.moveTo(n+h*d,a+c*d),i.lineTo(n+h*(r-.4),a+c*(r-.4))}return i.stroke(),t}class T_{displayScore=0;scorePulse=0;lastScore=0;lastCombo=0;comboPulse=0;lastHp=-1;lastDamagedSeg=-1;hpDamageFlash=0;lastShield=-1;shieldRecoveryFlash=0;bossBarLerp=0;bossHpSmooth=1;challengeSurpassedPulse=0;challengeWasSurpassed=!1;cachedCtx=null;topScrimGrad=null;botScrimGrad=null;shieldGrad=null;stageGrad=null;finalBossGrad=null;midBossGrad=null;dialIdleSprite=null;dialReadySprite=null;dialsInitialized=!1;cachedScoreInt=-1;cachedScoreText="0";cachedComboVal=-1;cachedComboMultW=0;cachedComboTagW=0;cachedChallengeText="";cachedChallengeTextW=0;reset(){this.displayScore=0,this.scorePulse=0,this.lastScore=0,this.lastCombo=0,this.comboPulse=0,this.lastHp=-1,this.lastDamagedSeg=-1,this.hpDamageFlash=0,this.lastShield=-1,this.shieldRecoveryFlash=0,this.bossBarLerp=0,this.bossHpSmooth=1,this.challengeSurpassedPulse=0,this.challengeWasSurpassed=!1,this.cachedScoreInt=-1,this.cachedScoreText="0"}ensureCaches(e){if(this.cachedCtx!==e){this.cachedCtx=e;const t=e.createLinearGradient(0,-30,0,88);t.addColorStop(0,"rgba(4, 8, 16, 0)"),t.addColorStop(.26,"rgba(4, 8, 16, 0.65)"),t.addColorStop(.7,"rgba(4, 8, 16, 0.32)"),t.addColorStop(1,"rgba(4, 8, 16, 0)"),this.topScrimGrad=t;const i=e.createLinearGradient(0,be-68,0,be+24);i.addColorStop(0,"rgba(4, 8, 16, 0)"),i.addColorStop(.5,"rgba(4, 8, 16, 0.08)"),i.addColorStop(.74,"rgba(4, 8, 16, 0.26)"),i.addColorStop(1,"rgba(4, 8, 16, 0)"),this.botScrimGrad=i;const n=e.createLinearGradient(Vo,0,Vo+Ud,0);n.addColorStop(0,"#2abce8"),n.addColorStop(.7,"#64e6ff"),n.addColorStop(1,"#d8f9ff"),this.shieldGrad=n;const a=e.createLinearGradient(Xo,0,Xo+Xl,0);a.addColorStop(0,"#36c7e8"),a.addColorStop(.7,"#7ee8ff"),a.addColorStop(1,ve.amber),this.stageGrad=a;const r=e.createLinearGradient(rr,0,rr+Nd,0);r.addColorStop(0,"#e63956"),r.addColorStop(.6,"#ff5c77"),r.addColorStop(1,"#f4b942"),this.finalBossGrad=r;const o=e.createLinearGradient(rr,0,rr+Nd,0);o.addColorStop(0,"#d9822b"),o.addColorStop(.65,"#f4b942"),o.addColorStop(1,"#ffe494"),this.midBossGrad=o}this.dialsInitialized||(this.dialsInitialized=!0,this.dialIdleSprite=Fd(!1),this.dialReadySprite=Fd(!0))}render(e,t){if(t.phase==="title")return;const i=zt(t.unscaledDt||1/60,.001,.05);this.updateAnimations(t,i),this.ensureCaches(e),e.save(),this.topScrimGrad&&(e.fillStyle=this.topScrimGrad,e.fillRect(0,-30,Y,118)),this.botScrimGrad&&(e.fillStyle=this.botScrimGrad,e.fillRect(0,be-68,Y,92)),this.drawArmorAndShield(e,t),this.drawScoreAndControls(e,t),this.drawTopCenterProgressOrBoss(e,t),this.drawChallengeStrip(e,t),this.drawSkillDeck(e,t),this.drawWeaponAndWingmen(e,t),this.drawBulletTimeRails(e,t),e.restore()}updateAnimations(e,t){e.stats.score<this.lastScore&&this.reset(),e.stats.score>this.lastScore&&(this.scorePulse=Math.min(1,this.scorePulse+.42)),this.lastScore=e.stats.score;const i=e.stats.score-this.displayScore;Math.abs(i)<4?this.displayScore=e.stats.score:this.displayScore+=i*Math.min(1,t*15),this.scorePulse=Math.max(0,this.scorePulse-t*5.2);const n=Math.max(0,Math.floor(this.displayScore));n!==this.cachedScoreInt&&(this.cachedScoreInt=n,this.cachedScoreText=n.toLocaleString("en-US")),e.stats.combo>this.lastCombo&&(this.comboPulse=1),this.lastCombo=e.stats.combo,this.comboPulse=Math.max(0,this.comboPulse-t*5.6);const a=e.player.hp;this.lastHp>=0&&a<this.lastHp&&(this.lastDamagedSeg=Math.max(0,a),this.hpDamageFlash=1),this.lastHp=a,this.hpDamageFlash=Math.max(0,this.hpDamageFlash-t*2.4);const r=e.player.shield;this.lastShield>=0&&r>this.lastShield&&(this.shieldRecoveryFlash=1),this.lastShield=r,this.shieldRecoveryFlash=Math.max(0,this.shieldRecoveryFlash-t*1.8);const o=this.resolveBossBarData(e),l=o?1:0;if(this.bossBarLerp+=(l-this.bossBarLerp)*Math.min(1,t*7.5),o?this.bossHpSmooth+=(o.ratio-this.bossHpSmooth)*Math.min(1,t*8):this.bossHpSmooth=1,e.challenge){const h=e.stats.score>e.challenge.score;h&&!this.challengeWasSurpassed&&(this.challengeSurpassedPulse=1.4),this.challengeWasSurpassed=h}else this.challengeWasSurpassed=!1;this.challengeSurpassedPulse=Math.max(0,this.challengeSurpassedPulse-t*1.15)}drawArmorAndShield(e,t){const i=t.player,n=12,a=10,r=154,o=56,l=7,h=i.hp<=1,c=i.hitFlashTimer>0||this.hpDamageFlash>.35,d=h?.56+.44*Math.sin(t.time*11):1;wi(e,n,a,r,o,l),e.fillStyle=ve.slateGlass,e.fill(),e.strokeStyle=c?"rgba(255, 82, 108, 0.85)":this.shieldRecoveryFlash>.1?ve.cyan:ve.hairline,e.lineWidth=1,e.stroke();const u=c||h?ve.crimson:this.shieldRecoveryFlash>.1?ve.cyan:"rgba(86, 220, 248, 0.62)";h&&!c&&(e.globalAlpha=d),Yo(e,n,a,r,o,l,6,u),e.globalAlpha=1;const f=10,p=Vo,v=Ud;e.font=`700 ${vt?13:11}px "JetBrains Mono", ui-monospace, monospace`,e.textAlign="left",e.textBaseline="top",h?(e.globalAlpha=d,e.fillStyle=ve.crimson):e.fillStyle=ve.steelText,e.fillText("ARM",p,a+5),e.globalAlpha=1,e.textAlign="right",e.fillStyle=h?"#ff7c90":ve.titanium;const m=`${String(Math.max(0,i.hp)).padStart(2,"0")}/${String(i.maxHp).padStart(2,"0")}`;e.fillText(m,n+r-f,a+5);const g=Math.max(1,i.maxHp),M=a+20,_=3,S=(v-_*(g-1))/g,w=5;e.fillStyle="rgba(200, 228, 255, 0.08)",e.beginPath();for(let I=0;I<g;I++)e.rect(p+I*(S+_),M,S,w);e.fill(),e.strokeStyle="rgba(130, 184, 224, 0.22)",e.lineWidth=.75,e.stroke();const A=zt(i.hp,0,g);if(A>0){e.fillStyle=h?ve.crimson:ve.emerald,e.beginPath();for(let I=0;I<A;I++)e.rect(p+I*(S+_),M,S,w);e.fill(),e.fillStyle="rgba(255, 255, 255, 0.42)",e.beginPath();for(let I=0;I<A;I++)e.rect(p+I*(S+_),M,S,1);e.fill()}if(this.hpDamageFlash>.02&&this.lastDamagedSeg>=A&&this.lastDamagedSeg<g){const I=p+this.lastDamagedSeg*(S+_);e.globalAlpha=this.hpDamageFlash*.78,e.fillStyle="#ff7686",e.fillRect(I,M,S,w),e.globalAlpha=1}const y=a+29,b=i.shield>0,R=b?1:zt(i.shieldRechargeTimer/Math.max(.01,i.shieldRechargeDelay),0,1);e.textAlign="left",e.fillStyle=b?ve.cyan:ve.mutedText,e.fillText("SHD",p,y),e.textAlign="right",b?(e.fillStyle=this.shieldRecoveryFlash>.15?"#ffffff":"#9eeeff",e.fillText("ONLINE",n+r-f,y)):(e.fillStyle="rgba(128, 212, 238, 0.85)",e.fillText(`${String(Math.floor(R*100)).padStart(2,"0")}%`,n+r-f,y));const x=a+44,D=3.5;if(e.fillStyle="rgba(86, 220, 248, 0.11)",e.fillRect(p,x,v,D),b)if(e.fillStyle=this.shieldGrad||ve.cyan,e.fillRect(p,x,v,D),this.shieldRecoveryFlash>.02){const I=p+(1-this.shieldRecoveryFlash)*(v-18);e.globalAlpha=this.shieldRecoveryFlash*.9,e.fillStyle="#ffffff",e.fillRect(I,x-.5,18,D+1),e.globalAlpha=1}else{const I=t.time*.42%1*(v-14);e.fillStyle="rgba(255, 255, 255, 0.48)",e.fillRect(p+I,x,14,1.2)}else if(R>.01){const I=v*R;e.globalAlpha=.45+.25*Math.sin(t.time*6.5),e.fillStyle=ve.cyan,e.fillRect(p,x,I,D),e.globalAlpha=1,e.fillStyle=ve.titanium,e.fillRect(p+Math.max(0,I-1.5),x-1,1.5,D+2)}e.fillStyle="rgba(130, 184, 224, 0.28)",e.beginPath();for(let I=0;I<=10;I++){const B=Math.round(p+v*I/10);e.rect(B,x+D+1,1,I%5===0?2.5:1.5)}e.fill(),i.shieldBreakFlash>0&&(e.globalAlpha=i.shieldBreakFlash*.28,wi(e,n,a,r,o,l),e.fillStyle=ve.cyan,e.fill(),e.globalAlpha=1)}drawScoreAndControls(e,t){this.drawMiniControlButton(e,Wn.mute,"mute",t.settings.muted),this.drawMiniControlButton(e,Wn.pause,"pause",t.phase==="paused");const i=Y-14,n=Wn.mute.x-10;e.font=`700 ${vt?13:11}px "JetBrains Mono", ui-monospace, monospace`,e.textAlign="right",e.textBaseline="top",e.fillStyle=ve.steelText,e.fillText("SCORE",n,15),e.fillStyle="rgba(86, 220, 248, 0.35)",e.fillRect(n-38,29,38,1);const a=1+this.scorePulse*.055;if(e.save(),e.translate(n,34),a>1.001&&e.scale(a,a),e.font='800 18px "JetBrains Mono", ui-monospace, monospace',e.textAlign="right",e.textBaseline="top",e.fillStyle="rgba(4, 8, 16, 0.72)",e.fillText(this.cachedScoreText,1,1.5,64),e.fillStyle=this.scorePulse>.25?"#ffffff":ve.titanium,e.fillText(this.cachedScoreText,0,0,64),e.restore(),t.stats.combo>=2){const r=1+this.comboPulse*.14,o=this.bossBarLerp>.25?114:72,l=`×${t.stats.combo}`;this.cachedComboTagW===0&&(e.font='700 11px "JetBrains Mono", ui-monospace, monospace',this.cachedComboTagW=e.measureText("COMBO").width),t.stats.combo!==this.cachedComboVal&&(this.cachedComboVal=t.stats.combo,e.font='800 13px "JetBrains Mono", ui-monospace, monospace',this.cachedComboMultW=e.measureText(l).width);const h=7,c=5,d=this.cachedComboMultW+this.cachedComboTagW+c+h*2+3,u=22;e.save(),e.translate(i,o),r>1.001&&e.scale(r,r),wi(e,-d,0,d,u,5),e.fillStyle="rgba(14, 13, 10, 0.66)",e.fill(),e.strokeStyle="rgba(244, 185, 66, 0.68)",e.lineWidth=1,e.stroke(),e.fillStyle=ve.amber,e.fillRect(-d+1,5,2,u-6),e.textAlign="right",e.textBaseline="middle",e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.fillStyle="rgba(244, 185, 66, 0.82)",e.fillText("COMBO",-h,u*.5+.5),e.font='800 13px "JetBrains Mono", ui-monospace, monospace',e.fillStyle=ve.amberBright,e.fillText(l,-h-this.cachedComboTagW-c,u*.5);const f=zt(t.stats.comboTimer/3.5,0,1);f>0&&(e.fillStyle=ve.amber,e.fillRect(-d+4,u-2,(d-9)*f,1.5)),e.restore()}}drawMiniControlButton(e,t,i,n){wi(e,t.x,t.y,t.w,t.h,4),e.fillStyle=n?"rgba(42, 12, 20, 0.64)":ve.slateGlass,e.fill(),e.strokeStyle=n?"rgba(255, 82, 108, 0.78)":ve.hairlineCyan,e.lineWidth=1,e.stroke();const a=t.x+t.w*.5,r=t.y+t.h*.5,o=n?"#ff8498":ve.titanium;e.strokeStyle=o,e.fillStyle=o,e.lineWidth=1.3,e.lineCap="square",e.lineJoin="miter",i==="pause"?(e.fillRect(a-4.4,r-5.5,2.8,11),e.fillRect(a+1.6,r-5.5,2.8,11)):(e.beginPath(),e.moveTo(a-7.5,r-2.6),e.lineTo(a-3.6,r-2.6),e.lineTo(a+.6,r-6.2),e.lineTo(a+.6,r+6.2),e.lineTo(a-3.6,r+2.6),e.lineTo(a-7.5,r+2.6),e.closePath(),e.fill(),e.beginPath(),n?(e.moveTo(a+3.4,r-4),e.lineTo(a+8.6,r+4),e.moveTo(a+8.6,r-4),e.lineTo(a+3.4,r+4)):(e.arc(a+1.8,r,4,-Math.PI*.34,Math.PI*.34),e.moveTo(a+1.8+Math.cos(-Math.PI*.34)*7.2,r+Math.sin(-Math.PI*.34)*7.2),e.arc(a+1.8,r,7.2,-Math.PI*.34,Math.PI*.34)),e.stroke())}resolveBossBarData(e){if(e.boss.active&&!e.boss.defeated&&e.boss.maxHp>0)return{name:e.boss.name||"苍穹裁决者",subtitle:e.boss.subtitle||"FLAGSHIP CARRIER",ratio:zt(e.boss.hp/e.boss.maxHp,0,1),phase:e.boss.phase,maxPhases:e.boss.maxPhases,turretsRemaining:e.boss.turretsRemaining,turretsTotal:e.boss.turretsTotal,isFinalBoss:!0,phaseTransition:e.boss.phaseTransitionTimer>0};const t=e.enemies.find(i=>i.isMidBoss&&i.hp>0);if(t&&t.maxHp>0){const i=t.turrets.filter(n=>!n.destroyed).length;return{name:"风暴重巡洋舰",subtitle:"HEAVY CRUISER",ratio:zt(t.hp/t.maxHp,0,1),phase:t.phase||1,maxPhases:2,turretsRemaining:i,turretsTotal:t.turrets.length,isFinalBoss:!1,phaseTransition:!1}}return null}drawTopCenterProgressOrBoss(e,t){const i=this.resolveBossBarData(t);if(this.bossBarLerp<.96){const n=1-this.bossBarLerp,a=Y*.5,r=Xo,o=Xl,l=12,h=zt(t.stage.elapsed/Math.max(1,t.stage.duration),0,1);e.globalAlpha=n,e.font=`700 ${vt?15:11}px "PingFang SC", "Microsoft YaHei", sans-serif`,e.textAlign="center",e.textBaseline="top",e.fillStyle=ve.titanium,e.fillText(t.stage.actLabel||"第 1 关 · 霓虹天穹",a,l);const c=l+17,d=2.5;e.fillStyle="rgba(130, 184, 224, 0.22)",e.fillRect(r,c,o,d),e.fillStyle="rgba(130, 184, 224, 0.45)",e.beginPath();for(let v=0;v<=4;v++){const m=Math.round(r+o*v/4);e.rect(m,c-1.5,1,v===0||v===4?6.5:4)}e.fill();const u=Math.max(2,o*h);e.fillStyle=this.stageGrad||ve.cyan,e.fillRect(r,c,u,d);const f=r+u,p=c+d*.5;e.fillStyle="#ffffff",e.beginPath(),e.moveTo(f,p-3),e.lineTo(f+2.8,p),e.lineTo(f,p+3),e.lineTo(f-2.8,p),e.closePath(),e.fill(),e.font=`600 ${vt?13:11}px "JetBrains Mono", ui-monospace, monospace`,e.fillStyle=vt?ve.titanium:ve.mutedText,e.fillText(`STG-01 // ${String(Math.floor(h*100)).padStart(2,"0")}%`,a,c+6),e.globalAlpha=1}if(t.boss.warningActive&&!i){const r=(Y-296)*.5,o=66,l=.55+.45*Math.sin(t.time*14);wi(e,r,o,296,22,6),e.fillStyle="rgba(22, 8, 14, 0.72)",e.fill(),e.globalAlpha=.5+l*.42,e.strokeStyle=ve.crimson,e.lineWidth=1,e.stroke(),qo(e,r+7,o+3,28,16,ve.crimson,t.time*42),qo(e,r+296-35,o+3,28,16,ve.crimson,-t.time*42),e.globalAlpha=.75+l*.25,e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillStyle="#ffe0e6",e.fillText("ALERT // HOSTILE CAPITAL INBOUND",Y*.5,o+22*.5+.5),e.globalAlpha=1}if(i&&this.bossBarLerp>.04){const n=this.bossBarLerp,a=220+(bh-220)*n,r=(Y-a)*.5,o=70,l=38,h=7,c=i.isFinalBoss?ve.crimson:ve.amber,d=i.isFinalBoss?"rgba(255, 82, 108, 0.42)":"rgba(244, 185, 66, 0.42)";e.globalAlpha=zt(n*1.15,0,1),wi(e,r,o,a,l,h),e.fillStyle=ve.slateGlassStrong,e.fill(),e.strokeStyle=d,e.lineWidth=1,e.stroke(),Yo(e,r,o,a,l,h,7,c),qo(e,r+9,o+5,20,11,d,t.time*24),e.font=`800 ${vt?14:11}px "PingFang SC", "Microsoft YaHei", sans-serif`,e.textAlign="left",e.textBaseline="top",e.fillStyle=ve.titanium,e.fillText(i.name,r+35,o+4.5);const u=[`P${i.phase}/${i.maxPhases}`];i.turretsTotal>0&&u.push(`TUR ${i.turretsRemaining}/${i.turretsTotal}`),u.push(`${Math.ceil(i.ratio*100)}%`),e.font=`700 ${vt?13:11}px "JetBrains Mono", ui-monospace, monospace`,e.textAlign="right",e.fillStyle=i.isFinalBoss?"#ff9eb0":ve.amberBright,e.fillText(u.join(" · "),r+a-10,o+4.5);const f=r+10,p=o+23,v=a-20,m=6;e.fillStyle="rgba(255, 255, 255, 0.07)",e.fillRect(f,p,v,m),e.strokeStyle="rgba(130, 184, 224, 0.22)",e.lineWidth=.75,e.strokeRect(f+.5,p+.5,v-1,m-1),this.bossHpSmooth>i.ratio&&(e.fillStyle="rgba(255, 224, 166, 0.45)",e.fillRect(f,p,v*zt(this.bossHpSmooth,0,1),m));const g=Math.max(0,v*i.ratio);g>.5&&(e.fillStyle=i.isFinalBoss?this.finalBossGrad||ve.crimson:this.midBossGrad||ve.amber,e.fillRect(f,p,g,m),e.fillStyle="rgba(255, 255, 255, 0.35)",e.fillRect(f,p,g,1)),e.fillStyle="rgba(5, 9, 18, 0.65)",e.beginPath();for(let M=1;M<20;M++)e.rect(Math.round(f+v*M/20),p,1,m);if(e.fill(),i.maxPhases>1){e.strokeStyle=ve.titanium,e.lineWidth=1,e.beginPath();for(let M=1;M<i.maxPhases;M++){const _=Math.round(f+v*M/i.maxPhases)+.5;e.moveTo(_,p-2),e.lineTo(_,p+m+2)}e.stroke(),e.fillStyle=ve.amberBright,e.beginPath();for(let M=1;M<i.maxPhases;M++){const _=Math.round(f+v*M/i.maxPhases)+.5;e.moveTo(_,p-1),e.lineTo(_-2.5,p-4),e.lineTo(_+2.5,p-4),e.closePath()}e.fill()}i.phaseTransition&&(e.globalAlpha=.55+.45*Math.sin(t.time*16),e.fillStyle=ve.amber,e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="top",e.fillText("▲ PHASE SHIFT DETECTED ▲",Y*.5,o+l+3)),e.globalAlpha=1}}drawChallengeStrip(e,t){const i=t.challenge;if(!i)return;const a=this.bossBarLerp>.35?110:48,r=Y*.5,o=i.score-Math.floor(t.stats.score),l=o<0,h=l?`TARGET CLEAR · 已超越 ${i.name}`:`TARGET ${i.name} · 差 ${w_(o+1)}`;e.font='700 11px "JetBrains Mono", "PingFang SC", sans-serif',h!==this.cachedChallengeText&&(this.cachedChallengeText=h,this.cachedChallengeTextW=e.measureText(h).width);const c=Math.min(Y-120,this.cachedChallengeTextW+24),d=22,u=r-c*.5,f=1+Math.min(.1,this.challengeSurpassedPulse*.06);if(e.save(),f>1.001&&(e.translate(r,a+d*.5),e.scale(f,f),e.translate(-r,-(a+d*.5))),wi(e,u,a,c,d,5),e.fillStyle=l?"rgba(8, 30, 24, 0.72)":"rgba(18, 14, 8, 0.68)",e.fill(),e.strokeStyle=l?"rgba(66, 230, 173, 0.72)":"rgba(244, 185, 66, 0.58)",e.lineWidth=1,e.stroke(),!l&&i.score>0){const p=zt(t.stats.score/i.score,0,1);e.fillStyle="rgba(244, 185, 66, 0.72)",e.fillRect(u+6,a+d-2,(c-12)*p,1.5)}e.textAlign="center",e.textBaseline="middle",e.fillStyle=l?"#7effcc":ve.amberBright,e.fillText(h,r,a+d*.5+.5),e.restore()}drawSkillDeck(e,t){const i=t.player,n=16,a=852,r=206,o=5,l=(r-o*2)/3,h=5;vt&&(wi(e,8,a-24,r+16,122,9),e.fillStyle="rgba(5, 14, 27, 0.57)",e.fill(),e.strokeStyle=ve.hairline,e.lineWidth=1,e.stroke()),e.font=`700 ${vt?14:11}px "JetBrains Mono", ui-monospace, monospace`,e.textAlign="left",e.textBaseline="bottom",e.fillStyle=ve.steelText,e.fillText("ENG",n,a-3);const c=Math.floor(i.energy/on);e.textAlign="right",e.fillStyle=c>=3?ve.amberBright:ve.cyan,e.fillText(c>=3?"MAX 3/3":`${c}/3`,n+r,a-3);for(let d=0;d<3;d++){const u=n+d*(l+o),f=zt((i.energy-d*on)/on,0,1),p=f>=1;if(e.fillStyle="rgba(6, 11, 20, 0.56)",e.fillRect(u,a,l,h),e.strokeStyle=p?d===2?"rgba(244, 185, 66, 0.82)":"rgba(86, 220, 248, 0.72)":ve.hairline,e.lineWidth=.85,e.strokeRect(u+.5,a+.5,l-1,h-1),f>.01){const v=(l-2)*f;e.fillStyle=d===2&&p?ve.amber:ve.cyan,e.fillRect(u+1,a+1,v,h-2),p&&(e.fillStyle="rgba(255, 255, 255, 0.45)",e.fillRect(u+1,a+1,v,1))}e.fillStyle="rgba(5, 9, 18, 0.58)",e.fillRect(Math.round(u+l*.5),a+1,1,h-2)}for(const d of x_){const u=Wn.skills[d.type],f=u.x+u.w*.5,p=u.y+24,v=ef,m=i.skillCooldowns[d.type],g=Math.max(.1,i.skillMaxCooldowns[d.type]),M=zt(i.energy/d.cost,0,1),_=d.type==="storm"&&t.skills.storm.active||d.type==="beam"&&t.skills.beam.active,S=i.energy>=d.cost&&m<=.01&&!_,w=S||_?this.dialReadySprite:this.dialIdleSprite;if(w?e.drawImage(w,f-Hr,p-Hr,ma,ma):(e.beginPath(),e.arc(f,p,v,0,Math.PI*2),e.fillStyle=S||_?ve.slateDialReady:ve.slateDial,e.fill(),e.strokeStyle="rgba(130, 184, 224, 0.22)",e.lineWidth=1,e.stroke()),e.fillStyle=S||_?d.color:"rgba(130, 184, 224, 0.5)",e.fillRect(f-1,p-v-2,2,3),M>.01&&(e.beginPath(),e.arc(f,p,v,-Math.PI*.5,-Math.PI*.5+Math.PI*2*M),e.strokeStyle=S||_?d.color:"rgba(130, 184, 224, 0.46)",e.lineWidth=S||_?1.9:1.2,e.stroke()),S||_){const R=.5+.5*Math.sin(t.time*4.8+d.cost);e.beginPath(),e.arc(f,p,v+3.2,0,Math.PI*2),e.strokeStyle=d.color,e.globalAlpha=_?.55:.16+R*.24,e.lineWidth=1,e.stroke(),e.globalAlpha=1}if(_){const R=d.type==="storm"?zt(t.skills.storm.timer/Math.max(.1,t.skills.storm.duration),0,1):zt(t.skills.beam.timer/Math.max(.1,t.skills.beam.duration),0,1);e.beginPath(),e.arc(f,p,v-4.5,-Math.PI*.5,-Math.PI*.5+Math.PI*2*R),e.strokeStyle=ve.titanium,e.lineWidth=1.5,e.stroke()}if(this.drawSkillGlyph(e,d.type,f,p,S||_?d.color:ve.mutedText),m>.05){const R=zt(m/g,0,1),x=-Math.PI*.5+Math.PI*2*R;e.beginPath(),e.moveTo(f,p),e.arc(f,p,v-1,-Math.PI*.5,x),e.closePath(),e.fillStyle="rgba(4, 8, 16, 0.72)",e.fill(),e.beginPath(),e.arc(f,p,v+1.4,-Math.PI*.5,x),e.strokeStyle=ve.amberBright,e.lineWidth=2.2,e.stroke(),e.beginPath(),e.moveTo(f,p),e.lineTo(f+Math.cos(x)*(v-1),p+Math.sin(x)*(v-1)),e.strokeStyle="rgba(238, 245, 251, 0.55)",e.lineWidth=1,e.stroke(),e.font='800 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillStyle=ve.titanium,e.fillText(m.toFixed(1),f,p+.5)}const A=Math.round(d.cost/on),y=f+11,b=p-24;wi(e,y,b,15,14,3),e.fillStyle=S?d.color:"rgba(8, 14, 26, 0.84)",e.fill(),S||(e.strokeStyle="rgba(130, 184, 224, 0.32)",e.lineWidth=.8,e.stroke()),e.font='800 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillStyle=S?"#050b14":ve.steelText,e.fillText(`${A}`,y+7.5,b+7.2),e.font=`700 ${vt?16:11}px "PingFang SC", "Microsoft YaHei", sans-serif`,e.textAlign="center",e.textBaseline="top",e.fillStyle=S?ve.titanium:ve.mutedText,e.fillText(d.name,f,p+v+4),!vt&&(e.font='600 11px "JetBrains Mono", ui-monospace, monospace',e.fillStyle=S?d.color:"rgba(130, 158, 190, 0.62)",e.fillText(d.keyHint,f,p+v+18))}}drawSkillGlyph(e,t,i,n,a){e.strokeStyle=a,e.fillStyle=a,e.lineWidth=1.5,e.lineCap="square",e.lineJoin="miter",t==="emp"?(e.beginPath(),e.arc(i,n,2.5,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(i,n,7.2,-Math.PI*.72,Math.PI*.22),e.stroke(),e.beginPath(),e.arc(i,n,7.2,Math.PI*.34,Math.PI*1.18),e.stroke(),e.beginPath(),e.arc(i,n,11.4,-Math.PI*.28,Math.PI*.52),e.stroke(),e.beginPath(),e.arc(i,n,11.4,Math.PI*.74,Math.PI*1.52),e.stroke()):t==="storm"?(e.beginPath(),e.arc(i,n+.8,6.8,0,Math.PI*2),e.globalAlpha=.32,e.stroke(),e.globalAlpha=1,e.beginPath(),e.moveTo(i,n-12),e.lineTo(i+3.1,n-5.8),e.lineTo(i-3.1,n-5.8),e.closePath(),e.moveTo(i-7.6,n+1.6),e.lineTo(i-4.5,n+7.8),e.lineTo(i-10.7,n+7.8),e.closePath(),e.moveTo(i+7.6,n+1.6),e.lineTo(i+10.7,n+7.8),e.lineTo(i+4.5,n+7.8),e.closePath(),e.fill()):(e.fillRect(i-2.6,n-11,5.2,22),e.beginPath(),e.moveTo(i-9,n+5.5),e.lineTo(i,n-10.5),e.lineTo(i+9,n+5.5),e.stroke(),e.fillStyle=ve.titanium,e.fillRect(i-1,n-11,2,22))}drawWeaponAndWingmen(e,t){const i=t.player,n=b_[i.weaponType],a=162,r=72,o=Y-a-12,l=be-r-12,h=7;wi(e,o,l,a,r,h),e.fillStyle=ve.slateGlass,e.fill(),e.strokeStyle=ve.hairline,e.lineWidth=1,e.stroke(),Yo(e,o,l,a,r,h,6,n.line);const c=o+9,d=l+9,u=30;wi(e,c,d,u,u,4),e.fillStyle="rgba(8, 16, 28, 0.72)",e.fill(),e.strokeStyle=n.line,e.lineWidth=1,e.stroke(),this.drawWeaponGlyph(e,i.weaponType,c+u*.5,d+u*.5,n.color);const f=i.weaponLevel>=ci,p=c+u+8;e.font=`700 ${vt?13:11}px "PingFang SC", "Microsoft YaHei", sans-serif`,e.textAlign="left",e.textBaseline="top",e.fillStyle=ve.titanium,e.fillText(n.name,p,d+.5),e.font=`800 ${vt?13:11}px "JetBrains Mono", ui-monospace, monospace`,e.textAlign="right",e.fillStyle=f?ve.amberBright:n.color,e.fillText(f?"MAX":`LV.${i.weaponLevel}`,o+a-9,d+1);const v=d+20,m=a-(p-o)-9,g=3,M=(m-g*(ci-1))/ci,_=zt(i.weaponLevel,0,ci);if(_<ci){e.fillStyle="rgba(130, 184, 224, 0.14)",e.beginPath();for(let y=_;y<ci;y++)e.rect(p+y*(M+g),v,M,4);e.fill()}if(_>0){e.fillStyle=f?ve.amber:n.color,e.beginPath();for(let y=0;y<_;y++)e.rect(p+y*(M+g),v,M,4);e.fill(),e.fillStyle="rgba(255, 255, 255, 0.42)",e.beginPath();for(let y=0;y<_;y++)e.rect(p+y*(M+g),v,M,1);e.fill()}e.fillStyle="rgba(130, 184, 224, 0.16)",e.fillRect(o+9,l+47,a-18,1),e.font=`700 ${vt?13:11}px "JetBrains Mono", ui-monospace, monospace`,e.textAlign="left",e.textBaseline="middle",e.fillStyle=ve.steelText,e.fillText("WINGMAN",o+9,l+60);const S=zt(i.wingmen,0,qi),w=o+a-14-(qi-1)*15,A=l+60;if(S>0){e.fillStyle=ve.emerald,e.beginPath();for(let y=0;y<S;y++){const b=w+y*15;e.moveTo(b,A-5),e.lineTo(b+4.4,A+2.6),e.lineTo(b,A+1.1),e.lineTo(b-4.4,A+2.6),e.closePath()}e.fill()}if(S<qi){e.fillStyle="rgba(130, 184, 224, 0.08)",e.strokeStyle="rgba(130, 184, 224, 0.34)",e.lineWidth=.9,e.beginPath();for(let y=S;y<qi;y++){const b=w+y*15;e.moveTo(b,A-5),e.lineTo(b+4.4,A+2.6),e.lineTo(b,A+1.1),e.lineTo(b-4.4,A+2.6),e.closePath()}e.fill(),e.stroke()}}drawWeaponGlyph(e,t,i,n,a){if(e.strokeStyle=a,e.fillStyle=a,e.lineWidth=1.6,e.lineCap="square",t==="plasma")e.beginPath(),e.moveTo(i-4.5,n+7.5),e.lineTo(i-4.5,n-7.5),e.moveTo(i+4.5,n+7.5),e.lineTo(i+4.5,n-7.5),e.stroke(),e.fillStyle=ve.titanium,e.fillRect(i-5.5,n-8.5,2,4),e.fillRect(i+3.5,n-8.5,2,4);else if(t==="laser")e.fillRect(i-2.2,n-9,4.4,18),e.fillStyle=ve.titanium,e.fillRect(i-.7,n-9,1.4,18);else{e.beginPath();for(let r=0;r<3;r++){const o=(r-1)*5.5,l=r===1?-1.8:1.8;e.moveTo(i+o,n+l-6.2),e.lineTo(i+o+2.6,n+l+4.4),e.lineTo(i+o-2.6,n+l+4.4),e.closePath()}e.fill()}}drawBulletTimeRails(e,t){if(!t.skills.bulletTime.active)return;const n=216*zt(t.skills.bulletTime.timer/Math.max(.1,t.skills.bulletTime.duration),0,1),a=(be-n)*.5;e.fillStyle="rgba(86, 220, 248, 0.78)",e.fillRect(6,a,1.5,n),e.fillRect(Y-7.5,a,1.5,n),e.fillStyle="rgba(238, 245, 251, 0.58)",e.beginPath();for(let c=a;c<=a+n;c+=18){const d=Math.round(c);e.rect(8,d,4,1),e.rect(Y-12,d,4,1)}e.fill();const r=114,o=22,l=(Y-r)*.5,h=136;wi(e,l,h,r,o,4),e.fillStyle="rgba(6, 14, 24, 0.64)",e.fill(),e.strokeStyle="rgba(86, 220, 248, 0.65)",e.lineWidth=1,e.stroke(),e.font='700 11px "JetBrains Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillStyle="#a4f3ff",e.fillText("BULLET TIME",Y*.5,h+o*.5+.5)}}const ga=4e4,$o=Math.round(ga*.65),Ko=Math.round(ga*.3),tf=2.8,or=["#ff6b3d","#ff4d9e","#ff2e63","#ffd76a","#ffffff"];function lr(){return{lastX:Y*.5,lastY:170,explosionTick:0,finalNovaTriggered:!1,victoryStarted:!1}}function Bd(s,e){const t=[{id:"boss_wing_cannon_left",label:"左舷双联重炮",offsetX:-124,offsetY:16,hp:5e3,maxHp:5e3,radius:29,destroyed:!1,hitFlash:0,fireTimer:1,angle:Math.PI*.5,scoreValue:2500},{id:"boss_wing_cannon_right",label:"右舷双联重炮",offsetX:124,offsetY:16,hp:5e3,maxHp:5e3,radius:29,destroyed:!1,hitFlash:0,fireTimer:2.1,angle:Math.PI*.5,scoreValue:2500}],i={id:s.allocId(),kind:"boss_carrier",spriteKey:"boss_carrier",x:Y*.5,y:-170,vx:0,vy:165,width:380,height:Math.round(380*440/480),radius:96,hp:ga,maxHp:ga,scoreValue:25e3,angle:0,age:0,stateTimer:0,phase:1,hitFlash:0,fireTimer:.8,firePatternIndex:0,shielded:!0,isMidBoss:!1,isBoss:!0,turrets:t,guaranteedDrops:[],aiData:{introDone:0,invuln:2.2,smokeTimer:0,p2Step:0,p2Timer:.85,p2Tick:0,p2CrossMode:0,p2Lx1:0,p2Ly1:0,p2Lx2:0,p2Ly2:0,p2Rx1:0,p2Ry1:0,p2Rx2:0,p2Ry2:0,p3SpiralAngle:0,p3VolleyCount:0,p3RestTimer:0,p3RingCooldown:2}};return s.enemies.push(i),s.stats.enemiesSpawned++,s.stage.bossSpawned=!0,e.lastX=i.x,e.lastY=170,e.explosionTick=0,e.finalNovaTriggered=!1,e.victoryStarted=!1,s.boss.active=!0,s.boss.enemyId=i.id,s.boss.name="天穹母舰 · 苍穹裁决者",s.boss.subtitle="SKY ARBITER // FLAGSHIP CARRIER",s.boss.phase=1,s.boss.maxPhases=3,s.boss.hp=i.hp,s.boss.maxHp=i.maxHp,s.boss.warningActive=!0,s.boss.warningTimer=2.4,s.boss.phaseTransitionTimer=0,s.boss.turretsRemaining=2,s.boss.turretsTotal=2,s.boss.defeated=!1,s.pushAudio("warning_siren",1,0),s.addShake(9,.55),s.addFlash("#ff2e63",.22),s.showBanner("WARNING · 最终威胁","天穹母舰 · 苍穹裁决者 破云来袭",2.9,"#ff4d9e"),i}function nf(s,e){for(let t=s.telegraphs.length-1;t>=0;t--)s.telegraphs[t].ownerId===e&&s.telegraphs.splice(t,1)}function Od(s,e,t,i){if(e.phase=t,s.boss.phase=t,e.stateTimer=0,e.fireTimer=.85,e.firePatternIndex=0,e.aiData.invuln=t===2?1.3:1.45,e.shielded=!0,s.boss.phaseTransitionTimer=e.aiData.invuln,nf(s,e.id),Nr(s,i,3),i.spawnExplosion(s,e.x,e.y+18,1.85,t===2?Oi:ei),s.addShake(12,.42),s.triggerHitStop(.08),s.addFlash(t===2?"#ff4d9e":"#ff6b3d",.32),s.pushAudio("kill_elite",1,0),t===2){for(const n of e.turrets)n.destroyed||(n.destroyed=!0,n.hp=0,i.spawnExplosion(s,e.x+n.offsetX,e.y+n.offsetY,1,"#ff6b3d"));s.boss.turretsRemaining=0,e.aiData.p2Step=0,e.aiData.p2Timer=.85,e.aiData.p2CrossMode=0,s.showBanner("PHASE II · 核心展开","交叉裁决光阵启动 — 沿安全光道穿行！",2.5,"#ff4d9e"),rn(s,"energy",e.x-38,e.y+42,{vx:-48,vy:-48,value:65}),rn(s,s.player.hp<=1?"heal":"shield",e.x+38,e.y+42,{vx:48,vy:-48})}else e.aiData.p3SpiralAngle=0,e.aiData.p3VolleyCount=0,e.aiData.p3RestTimer=0,e.aiData.p3RingCooldown=1.8,s.showBanner("FINAL PHASE · 终焉星环","全力开火！倾泻大招击溃苍穹裁决者！",2.7,"#ff6b3d"),rn(s,"energy",e.x-42,e.y+42,{vx:-52,vy:-52,value:90}),s.player.hp<s.player.maxHp?rn(s,"heal",e.x+42,e.y+42,{vx:52,vy:-52}):rn(s,"shield",e.x+42,e.y+42,{vx:52,vy:-52})}function E_(s,e,t,i){const n=Y*.5+Math.sin(e.stateTimer*.55)*86,a=168+Math.sin(e.stateTimer*1.1)*14;e.vx=(n-e.x)*2.8,e.vy=(a-e.y)*2.8,e.x+=e.vx*t,e.y+=e.vy*t;let r=0;e.aiData.smokeTimer=(e.aiData.smokeTimer??0)+t;const o=e.aiData.smokeTimer>=.18;o&&(e.aiData.smokeTimer=0);for(let l=0;l<e.turrets.length;l++){const h=e.turrets[l];if(h.hitFlash>0&&(h.hitFlash=Math.max(0,h.hitFlash-t)),h.destroyed||h.hp<=0){if(h.destroyed=!0,h.hp=0,o){const u=e.x+h.offsetX,f=e.y+h.offsetY;i.spawn(s,{kind:"smoke",x:u+(Math.random()-.5)*16,y:f+(Math.random()-.5)*12,vx:(Math.random()-.5)*20,vy:-28-Math.random()*18,size:12,endSize:24,color:"#5a637d",alpha:.45,life:.55}),Math.random()<.35&&i.spawn(s,{kind:"spark",x:u+(Math.random()-.5)*14,y:f+(Math.random()-.5)*10,vx:(Math.random()-.5)*70,vy:-30+Math.random()*60,size:3.8,endSize:.5,color:ei,life:.24,additive:!0})}continue}r++;const c=e.x+h.offsetX,d=e.y+h.offsetY;if(h.angle=Math.atan2(s.player.y-d,s.player.x-c),h.fireTimer-=t,h.fireTimer<=0){h.fireTimer=2.45;const u=Ye(h.angle,Math.PI*.25,Math.PI*.75);_i(s,c,d+20,u,3,.46,162,{radius:7,color:ei,coreColor:"#ffffff",shape:"orb"})}}if(s.boss.turretsRemaining=r,e.fireTimer-=t,e.fireTimer<=0){const l=e.firePatternIndex%3;e.firePatternIndex++;const h=Ye(Math.atan2(s.player.y-e.y,s.player.x-e.x),Math.PI*.34,Math.PI*.66);l===0?(_i(s,e.x,e.y+74,h,5,1.05,152,{radius:7.5,color:Oi,coreColor:"#ffffff",shape:"orb"}),e.fireTimer=1.85):l===1?(_i(s,e.x,e.y+74,Math.PI*.5,7,1.55,142,{radius:7.5,color:Lt,coreColor:"#ffffff",shape:"orb"}),e.fireTimer=2.05):(_i(s,e.x-56,e.y+56,Math.PI*.5+.12,3,.5,148,{radius:7,color:ei,coreColor:"#ffffff",shape:"diamond"}),_i(s,e.x+56,e.y+56,Math.PI*.5-.12,3,.5,148,{radius:7,color:ei,coreColor:"#ffffff",shape:"diamond"}),e.fireTimer=2.1)}}function A_(s,e,t,i){const n=e.aiData.p2Step??0,a=n===0?.52:.14,r=Y*.5+Math.sin(e.stateTimer*a)*62,o=162+Math.sin(e.stateTimer*.9)*10;if(e.vx=(r-e.x)*2.5,e.vy=(o-e.y)*2.5,e.x+=e.vx*t,e.y+=e.vy*t,e.aiData.p2Timer=(e.aiData.p2Timer??.9)-t,n===0){if((e.aiData.p2Timer??0)<=0){e.aiData.p2Step=1,e.aiData.p2Timer=1.1;const l=e.aiData.p2CrossMode??0;e.aiData.p2CrossMode=l===0?1:0;const h=e.x-132,c=e.y+44,d=e.x+132,u=e.y+44;let f,p;l===0?(f=e.x+125,p=e.x-125):(f=e.x-95,p=e.x+95);const v=be+30,m=be+30;e.aiData.p2Lx1=h,e.aiData.p2Ly1=c,e.aiData.p2Lx2=f,e.aiData.p2Ly2=v,e.aiData.p2Rx1=d,e.aiData.p2Ry1=u,e.aiData.p2Rx2=p,e.aiData.p2Ry2=m,Rn(s,{kind:"laser_line",x1:h,y1:c,x2:f,y2:v,width:16,duration:1.1,color:Lt,ownerId:e.id}),Rn(s,{kind:"laser_line",x1:d,y1:u,x2:p,y2:m,width:16,duration:1.1,color:Lt,ownerId:e.id}),ea(s,e.x,e.y+52,8,e.stateTimer*.5,130,{radius:7.5,color:ei,coreColor:"#ffffff",shape:"ring"})}}else if(n===1){if(Math.random()<t*14)for(const l of[-132,132])i.spawn(s,{kind:"glow",x:e.x+l+(Math.random()-.5)*12,y:e.y+44+(Math.random()-.5)*10,vx:0,vy:0,size:9,endSize:2,color:Oi,alpha:.8,life:.22,additive:!0});(e.aiData.p2Timer??0)<=0&&(e.aiData.p2Step=2,e.aiData.p2Timer=.62,e.aiData.p2Tick=0,s.addShake(5,.25),i.spawnHitSpark(s,e.aiData.p2Lx1??e.x-132,e.aiData.p2Ly1??e.y+44,Lt,6),i.spawnHitSpark(s,e.aiData.p2Rx1??e.x+132,e.aiData.p2Ry1??e.y+44,Lt,6))}else{if(e.aiData.p2Tick=(e.aiData.p2Tick??0)-t,(e.aiData.p2Tick??0)<=0){e.aiData.p2Tick=.048;const l=[[e.aiData.p2Lx1??e.x-132,e.aiData.p2Ly1??e.y+44,e.aiData.p2Lx2??e.x+125,e.aiData.p2Ly2??be+30],[e.aiData.p2Rx1??e.x+132,e.aiData.p2Ry1??e.y+44,e.aiData.p2Rx2??e.x-125,e.aiData.p2Ry2??be+30]];for(const[h,c,d,u]of l){const f=Math.atan2(u-c,d-h);Cn(s,{x:h,y:c,vx:Math.cos(f)*505,vy:Math.sin(f)*505,radius:6.5,color:Lt,coreColor:"#ffffff",shape:"needle",maxLife:2.6})}}(e.aiData.p2Timer??0)<=0&&(_i(s,e.x,e.y+66,Math.PI*.5,5,1.25,138,{radius:7.5,color:Oi,coreColor:"#ffffff",shape:"orb"}),e.aiData.p2Step=0,e.aiData.p2Timer=1.55)}}function C_(s,e,t,i){const n=Y*.5+Math.sin(e.stateTimer*.48)*58,a=166+Math.cos(e.stateTimer*.96)*14;if(e.vx=(n-e.x)*2.6,e.vy=(a-e.y)*2.6,e.x+=e.vx*t,e.y+=e.vy*t,Math.random()<t*10&&i.spawn(s,{kind:"glow",x:e.x+(Math.random()-.5)*44,y:e.y+26+(Math.random()-.5)*24,vx:(Math.random()-.5)*35,vy:(Math.random()-.5)*35,size:9,endSize:2,color:Math.random()>.5?Lt:ei,alpha:.78,life:.28,additive:!0}),(e.aiData.p3RestTimer??0)>0)e.aiData.p3RestTimer=Math.max(0,(e.aiData.p3RestTimer??0)-t);else if(e.fireTimer-=t,e.fireTimer<=0){e.fireTimer=.36;const r=e.aiData.p3SpiralAngle??0,o=(e.aiData.p3VolleyCount??0)+1;e.aiData.p3VolleyCount=o,e.aiData.p3SpiralAngle=r+.31;const l=o%2===0;ea(s,e.x,e.y+42,4,r,138,{radius:7,color:l?Oi:Lt,coreColor:"#ffffff",shape:"orb"}),o%2===1&&ea(s,e.x,e.y+42,4,-r*.85+.4,126,{radius:7,color:ei,coreColor:"#ffffff",shape:"ring"}),o>=6&&(e.aiData.p3VolleyCount=0,e.aiData.p3RestTimer=1.15)}e.aiData.p3RingCooldown=(e.aiData.p3RingCooldown??2)-t,(e.aiData.p3RingCooldown??0)<=0&&(e.aiData.p3RingCooldown=3.1,ea(s,e.x,e.y+44,10,e.stateTimer*.7,124,{radius:7.5,color:Lt,coreColor:"#ffffff",shape:"diamond"}))}function R_(s,e,t,i){e.victoryStarted||(e.victoryStarted=!0,e.explosionTick=0,e.finalNovaTriggered=!1,t&&(e.lastX=t.x,e.lastY=t.y,t.hp=0,t.vx=0,t.vy=0,nf(s,t.id)),s.boss.hp=0,s.boss.defeated=!0,s.boss.warningActive=!1,s.boss.phaseTransitionTimer=0,s.boss.turretsRemaining=0,Nr(s,i,3),s.stage.victorySequenceTimer=tf,s.screen.slowMoScale=.28,i.spawnExplosion(s,e.lastX,e.lastY,2.2,"#ff6b3d"),s.addShake(15,.7),s.addFlash("#ffffff",.48),t?.aiData.__combatKillAwarded||s.pushAudio("kill_boss",1,0),s.showBanner("天穹母舰击破！","SKY ARBITER DESTROYED // 苍穹已归于宁静",2.9,"#ffd76a"))}function P_(s,e,t,i,n){s.stage.victorySequenceTimer=Math.max(0,s.stage.victorySequenceTimer-i),e.explosionTick-=i;const a=s.stage.victorySequenceTimer;if(s.screen.slowMoScale=a>.5?.28:.45,t&&(t.x=e.lastX+(Math.random()-.5)*9,t.y=e.lastY+(tf-a)*12,t.hitFlash=.1),e.explosionTick<=0&&a>.35){e.explosionTick=.18;const r=(Math.random()-.5)*250,o=(Math.random()-.5)*145,l=Ye(e.lastX+r,40,Y-40),h=Ye(e.lastY+o,40,be*.55),c=or[Math.floor(Math.random()*or.length)],d=1.15+Math.random()*.85;n.spawnExplosion(s,l,h,d,c),s.addShake(6.5,.16),s.pushAudio("kill_elite",.7,Gu(l))}if(!e.finalNovaTriggered&&a<=.35){e.finalNovaTriggered=!0;const r=e.lastX,o=e.lastY;n.spawnExplosion(s,r,o,2.8,"#ffffff");for(let l=0;l<4;l++){const h=l/4*Math.PI*2+.4;n.spawnExplosion(s,r+Math.cos(h)*86,o+Math.sin(h)*56,1.65,or[l%or.length])}for(let l=0;l<3;l++)rn(s,"score_gem",r+(l-1)*56,o,{vx:(l-1)*95,vy:-75,value:2e3,forceMagnet:!0});if(s.addFlash("#ffffff",.65),s.addShake(16,.48),s.pushAudio("kill_boss",1,0),t){const l=s.enemies.indexOf(t);l!==-1&&s.enemies.splice(l,1)}}a<=0&&(s.screen.slowMoScale=1,s.boss.active=!1,s.boss.enemyId=null,s.stage.stageCompleted=!0,s.stats.stageCleared=!0,s.phase="victory",s.pushAudio("victory_fanfare",1,0))}function D_(s,e,t,i){if(!s.stage.bossSpawned||s.stage.stageCompleted)return;const n=s.enemies.find(r=>r.isBoss)??null;if(e.victoryStarted){const r=s.unscaledDt>0?s.unscaledDt:t;P_(s,e,n,r,i);return}if(!n||n.hp<=0){R_(s,e,n,i);return}n.age+=t,e.lastX=n.x,e.lastY=n.y,n.hitFlash>0&&(n.hitFlash=Math.max(0,n.hitFlash-t)),s.boss.warningTimer>0&&(s.boss.warningTimer=Math.max(0,s.boss.warningTimer-t),s.boss.warningTimer<=0&&(s.boss.warningActive=!1)),s.boss.phaseTransitionTimer>0&&(s.boss.phaseTransitionTimer=Math.max(0,s.boss.phaseTransitionTimer-t));const a=n.aiData.invuln??0;if(a>0){n.aiData.invuln=Math.max(0,a-t),n.shielded=!0;const r=n.phase===1?ga:n.phase===2?$o:Ko;n.hp<r&&(n.hp=r)}else n.shielded=!1;if((n.aiData.introDone??0)===0){n.y+=n.vy*t,n.y>=168&&(n.y=168,n.vy=0,n.aiData.introDone=1,n.stateTimer=0),s.boss.hp=Math.max(0,n.hp),s.boss.maxHp=n.maxHp;return}if(n.phase===1&&n.hp<=$o){n.hp=$o,Od(s,n,2,i),s.boss.hp=n.hp;return}if(n.phase===2&&n.hp<=Ko){n.hp=Ko,Od(s,n,3,i),s.boss.hp=n.hp;return}if((n.aiData.invuln??0)>0){s.boss.hp=Math.max(0,n.hp);return}n.stateTimer+=t,n.phase===1?E_(s,n,t,i):n.phase===2?A_(s,n,t,i):C_(s,n,t,i),s.boss.hp=Math.max(0,n.hp),s.boss.maxHp=n.maxHp}function sf(){const s=new Date,e=s.getFullYear(),t=String(s.getMonth()+1).padStart(2,"0"),i=String(s.getDate()).padStart(2,"0");return`${e}-${t}-${i}`}function L_(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Gd(s){let e=s>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Vn=[{act:1,startSec:0,label:"ACT I · 云海突防",scrollSpeed:125,cloudSpeedMult:1},{act:2,startSec:45,label:"ACT II · 编队突击",scrollSpeed:148,cloudSpeedMult:1.18},{act:3,startSec:100,label:"ACT III · 雷霆巡洋舰",scrollSpeed:108,cloudSpeedMult:.92},{act:4,startSec:150,label:"ACT IV · 黄金补给狂欢",scrollSpeed:168,cloudSpeedMult:1.35},{act:5,startSec:185,label:"ACT V · 苍穹裁决者",scrollSpeed:96,cloudSpeedMult:.85}];function Hi(s,e,t,i,n,a,r=!0,o=185){const l=Math.floor(t/2);for(let h=0;h<t;h++){const c=h-l,d=Math.abs(c),u=Math.max(54,Math.min(Y-54,e+c*i)),f=-36-d*n,p=Math.max(106,o-d*30),v=c===0;Vu(s,u,f,{pattern:0,vx:c*5,vy:315,hoverY:p,stayDuration:4.1,wavePhase:h*.6,canShoot:r&&(v||d%2===1),guaranteedDrops:v&&a?[a]:[]})}}function vs(s,e,t,i,n,a=!0,r=128){for(let o=0;o<t;o++){const l=o===t-1;Vu(s,e,-32-o*48,{pattern:1,vy:305,hoverY:Math.min(238,r+o*24),stayDuration:3.9,waveAmp:i,waveFreq:2,wavePhase:o*.55,canShoot:a&&o%2===0,guaranteedDrops:l&&n?[n]:[]})}}function I_(s){let e=Vn[0];for(let t=0;t<Vn.length;t++)s>=Vn[t].startSec&&(e=Vn[t]);return e}class k_{events;nextEventIndex=0;bossCtrl=lr();squadLeaderId=null;squadLeaderHandled=!1;midBossId=null;midBossRewardHandled=!1;midBossFightTimer=0;midBossMercyTransportSent=!1;upgradeDelayTimer=0;queuedUpgradeSlot=0;rng=Math.random;endlessWaveTimer=1.6;endlessUpgradeTimer=42;endlessLastBossLevel=0;endlessBossEnemyId=null;endlessWaveCount=0;constructor(){this.events=this.buildTimeline()}reset(e){this.nextEventIndex=0,this.bossCtrl=lr(),this.squadLeaderId=null,this.squadLeaderHandled=!1,this.midBossId=null,this.midBossRewardHandled=!1,this.midBossFightTimer=0,this.midBossMercyTransportSent=!1,this.upgradeDelayTimer=0,this.queuedUpgradeSlot=0;const t=e.settings.gameMode??"campaign",i=sf();t==="daily"?this.rng=Gd(L_(`neon-sky-daily-${i}`)):this.rng=Gd((Date.now()^Math.random()*4294967295)>>>0),this.endlessWaveTimer=1.6,this.endlessUpgradeTimer=42,this.endlessLastBossLevel=0,this.endlessBossEnemyId=null,this.endlessWaveCount=0,e.enemies.length=0,e.enemyBullets.length=0,e.telegraphs.length=0,e.stage.mode=t,e.stage.dailySeedDate=t==="daily"?i:void 0,e.stage.endlessLevel=1,e.stage.elapsed=0,e.stage.duration=hr,e.stage.act=1,e.stage.actLabel=t==="daily"?`每日挑战 · ${i}`:t==="endless"?"无尽突防 · LV.1":Vn[0].label,e.stage.waveIndex=0,e.stage.scrollSpeed=Vn[0].scrollSpeed,e.stage.cloudSpeedMult=Vn[0].cloudSpeedMult,e.stage.midBossSpawned=!1,e.stage.midBossDefeated=!1,e.stage.bossSpawned=!1,e.stage.upgradeTriggersDone=0,e.stage.pendingUpgrade=!1,e.stage.stageCompleted=!1,e.stage.victorySequenceTimer=0,t==="daily"?e.showBanner(`每日挑战 · ${i}`,"全球同种子波次 · 刷新今日最高纪录！",2.6,"#f4b942"):t==="endless"&&e.showBanner("无尽突防模式","每 60 秒强化一级 · 每 3 级迎战随机 Boss！",2.6,"#56dcf8"),e.boss.active=!1,e.boss.enemyId=null,e.boss.name="天穹母舰 · 苍穹裁决者",e.boss.subtitle="SKY ARBITER // FLAGSHIP CARRIER",e.boss.phase=1,e.boss.maxPhases=3,e.boss.hp=0,e.boss.maxHp=0,e.boss.warningActive=!1,e.boss.warningTimer=0,e.boss.phaseTransitionTimer=0,e.boss.turretsRemaining=0,e.boss.turretsTotal=0,e.boss.defeated=!1}update(e,t,i){if(e.phase!=="playing"||e.stage.stageCompleted)return;if(this.upgradeDelayTimer>0&&(this.upgradeDelayTimer-=t,this.upgradeDelayTimer<=0&&this.queuedUpgradeSlot>0&&(e.stage.upgradeTriggersDone<this.queuedUpgradeSlot&&(e.stage.upgradeTriggersDone=this.queuedUpgradeSlot,e.requestUpgradeChoice()),this.queuedUpgradeSlot=0)),gS(e,t,i),mS(e,t),D_(e,this.bossCtrl,t,i),e.stage.mode==="endless"||e.stage.mode==="daily"){this.updateEndlessOrDaily(e,t,i);return}if(e.stage.stageCompleted)return;if(this.checkSquadLeaderDefeat(e),this.checkMidBossState(e,t,i),!this.isTimelinePaused(e)){let a=t;const r=this.events[this.nextEventIndex];if(r&&e.enemies.length===0&&r.time-e.stage.elapsed>1){const o=t*2.25,l=r.time-.65-e.stage.elapsed;l>0&&(a=Math.max(t,Math.min(o,l)))}e.stage.elapsed=Math.min(hr,e.stage.elapsed+a),this.syncActState(e),this.dispatchDueEvents(e)}}jumpToStageTime(e,t){const i=Math.max(0,Math.min(hr,t));for(e.enemies.length=0,e.enemyBullets.length=0,e.telegraphs.length=0,this.squadLeaderId=null,this.squadLeaderHandled=i>=100,this.midBossId=null,this.midBossRewardHandled=i>=150,this.midBossFightTimer=0,this.midBossMercyTransportSent=!1,this.upgradeDelayTimer=0,this.queuedUpgradeSlot=0,this.bossCtrl=lr(),e.stage.elapsed=i,e.stage.midBossSpawned=i>=150,e.stage.midBossDefeated=i>=150,e.stage.bossSpawned=!1,e.stage.stageCompleted=!1,e.stage.victorySequenceTimer=0,e.stage.upgradeTriggersDone=i>=150?2:i>=100?1:0,e.boss.active=!1,e.boss.enemyId=null,e.boss.warningActive=!1,e.boss.defeated=!1,this.nextEventIndex=0;this.nextEventIndex<this.events.length&&this.events[this.nextEventIndex].time<i-.001;)this.nextEventIndex++;e.stage.waveIndex=this.nextEventIndex,this.syncActState(e),this.dispatchDueEvents(e)}spawnMidBossNow(e){this.jumpToStageTime(e,100)}spawnBossNow(e){this.jumpToStageTime(e,185)}getDebugState(e){return{elapsed:Number(e.stage.elapsed.toFixed(2)),act:e.stage.act,actLabel:e.stage.actLabel,nextEventIndex:this.nextEventIndex,totalEvents:this.events.length,timelinePaused:this.isTimelinePaused(e),midBossSpawned:e.stage.midBossSpawned,midBossDefeated:e.stage.midBossDefeated,bossSpawned:e.stage.bossSpawned,upgradeTriggersDone:e.stage.upgradeTriggersDone,squadLeaderActive:this.squadLeaderId!==null&&e.enemies.some(t=>t.id===this.squadLeaderId)}}isTimelinePaused(e){return!!(e.stage.midBossSpawned&&!e.stage.midBossDefeated||e.stage.bossSpawned)}syncActState(e){const t=I_(e.stage.elapsed);e.stage.act=t.act,e.stage.actLabel=t.label,e.stage.scrollSpeed=t.scrollSpeed,e.stage.cloudSpeedMult=t.cloudSpeedMult}dispatchDueEvents(e){for(;this.nextEventIndex<this.events.length;){const t=this.events[this.nextEventIndex];if(t.time>e.stage.elapsed||(this.nextEventIndex++,e.stage.waveIndex=this.nextEventIndex,t.run(e,this),this.isTimelinePaused(e)))break}}checkSquadLeaderDefeat(e){if(this.squadLeaderHandled||this.squadLeaderId===null)return;e.enemies.some(i=>i.id===this.squadLeaderId&&i.hp>0)||(this.squadLeaderHandled=!0,this.squadLeaderId=null,e.spawnText(Y*.5,220,"精英小队长击破 · 解锁战术强化!","#34f59a",19,!0),e.stage.upgradeTriggersDone<2&&(this.queuedUpgradeSlot=2,this.upgradeDelayTimer=.65))}checkMidBossState(e,t,i){if(!e.stage.midBossSpawned||this.midBossRewardHandled)return;if(this.midBossId!==null&&e.enemies.some(r=>r.id===this.midBossId&&r.hp>0)&&!e.stage.midBossDefeated){this.midBossFightTimer+=t,!this.midBossMercyTransportSent&&this.midBossFightTimer>=16&&e.player.hp<=1&&(this.midBossMercyTransportSent=!0,bn(e,{fromRight:e.player.x<Y*.5,cruiseY:265,guaranteedDrops:["heal","shield","energy","score_gem","score_gem","score_gem"]}),e.spawnText(Y*.5,255,"友军支援补给舰切入战场!","#ffd76a",15,!0));return}this.midBossRewardHandled=!0,this.midBossId=null,e.stage.midBossDefeated=!0,e.stage.bossSpawned||(e.boss.active=!1,e.boss.enemyId=null,e.boss.warningActive=!1,e.boss.turretsRemaining=0),Nr(e,i,3);const a=160;e.player.energy=Math.min(e.player.maxEnergy,e.player.energy+a),e.addShake(11,.38),e.addFlash("#34f59a",.25),e.showBanner("雷霆级巡洋舰击破！","能量大幅充能 · 即将开启第 2 次战术三选一",2.4,"#34f59a"),e.spawnText(e.player.x,e.player.y-44,`能量 +${a}!`,"#38e8ff",18,!0);for(let r=0;r<3;r++)rn(e,"score_gem",Y*.5+(r-1)*58,185,{vx:(r-1)*85,vy:-60,value:900,forceMagnet:!0});if(e.stage.upgradeTriggersDone<3&&(this.queuedUpgradeSlot=3,this.upgradeDelayTimer=.95),e.stage.elapsed<150)for(e.stage.elapsed=150,this.syncActState(e);this.nextEventIndex<this.events.length&&this.events[this.nextEventIndex].time<150;)this.nextEventIndex++}buildTimeline(){return[{time:.4,tag:"act1_intro",run:e=>{e.showBanner("ACT I · 云海突防","敌方先遣拦截编队切入空域 — 准备迎敌！",2.4,"#38e8ff")}},{time:1.5,tag:"act1_v_warmup",run:e=>{Hi(e,Y*.5,5,68,32,void 0,!0,195)}},{time:9,tag:"act1_wave_left_powerup",run:e=>{vs(e,165,5,56,"power_up",!0,120)}},{time:16.5,tag:"act1_first_gunship_wingman",run:e=>{_n(e,Y*.5,-55,{targetY:162,cruiseAmp:78,guaranteedDrops:["wingman","score_gem","score_gem"]}),Hi(e,130,3,52,28,void 0,!0,215),Hi(e,Y-130,3,52,28,void 0,!0,215)}},{time:26,tag:"act1_wave_right_laser_swap",run:e=>{vs(e,Y-165,5,-56,"weapon_laser",!0,125),Hi(e,155,3,56,30,"energy",!0,185)}},{time:34,tag:"act1_twin_gunships",run:e=>{_n(e,148,-55,{targetY:170,cruiseAmp:46,guaranteedDrops:["energy","score_gem","score_gem"]}),_n(e,Y-148,-55,{targetY:170,cruiseAmp:46,guaranteedDrops:["score_gem","score_gem"]}),Hi(e,Y*.5,3,62,28,void 0,!0,225)}},{time:40.5,tag:"act1_interceptor_preview",run:e=>{nn(e,145,-45,{hoverY:148}),nn(e,Y-145,-45,{hoverY:148}),Hi(e,Y*.5,3,60,28,"energy",!0,200)}},{time:43.5,tag:"act1_early_upgrade_choice",run:e=>{e.stage.upgradeTriggersDone<1&&(e.stage.upgradeTriggersDone=1,e.requestUpgradeChoice())}},{time:45,tag:"act2_banner",run:e=>{e.showBanner("ACT II · 编队突击","注意红虚线预警 — 激光无人机与俯冲机切入战区！",2.5,"#ff4d9e")}},{time:47,tag:"act2_laser_intro",run:e=>{xn(e,130,-55,{targetX:130,targetY:168,guaranteedDrops:["energy","score_gem","score_gem"]}),xn(e,Y-130,-55,{targetX:Y-130,targetY:168,guaranteedDrops:["score_gem","score_gem"]}),vs(e,Y*.5,5,62,void 0,!0,128)}},{time:55.5,tag:"act2_dive_and_gunship_lv3",run:e=>{_n(e,Y*.5,-60,{targetY:158,cruiseAmp:92,guaranteedDrops:["power_up","score_gem","score_gem"]}),nn(e,96,-45,{hoverY:142}),nn(e,Y*.5,-80,{hoverY:196}),nn(e,Y-96,-45,{hoverY:142})}},{time:64,tag:"act2_mid_supply_missile",run:e=>{bn(e,{fromRight:!1,cruiseY:198,guaranteedDrops:["weapon_missile",e.player.hp<=1?"heal":"energy","score_gem","score_gem","score_gem"]}),vs(e,135,4,48,void 0,!0,120),vs(e,Y-135,4,-48,"energy",!0,120)}},{time:73,tag:"act2_combined_assault_wingman2",run:e=>{_n(e,152,-60,{targetY:182,cruiseAmp:42,guaranteedDrops:["energy","score_gem","score_gem"]}),_n(e,Y-152,-60,{targetY:182,cruiseAmp:42,guaranteedDrops:["wingman","score_gem","score_gem"]}),xn(e,84,-80,{targetX:84,targetY:132}),xn(e,Y-84,-80,{targetX:Y-84,targetY:132})}},{time:81.5,tag:"act2_rush_wave",run:e=>{Hi(e,Y*.5,5,62,30,"weapon_plasma",!0,195),Sr(e,Y*.5,-62,{targetY:176,guaranteedDrops:["energy","score_gem"]}),nn(e,118,-55,{hoverY:158}),nn(e,Y-118,-55,{hoverY:158})}},{time:89,tag:"act2_squad_leader",run:(e,t)=>{const i=_n(e,Y*.5,-68,{targetY:175,cruiseAmp:108,isSquadLeader:!0,guaranteedDrops:["energy","score_gem","score_gem"]});t.squadLeaderId=i.id,t.squadLeaderHandled=!1,xn(e,102,-55,{targetX:102,targetY:142}),xn(e,Y-102,-55,{targetX:Y-102,targetY:142}),e.showBanner("精英小队长来袭","击破中央重装旗舰解锁「战术三选一」！",2.4,"#ff6b3d")}},{time:100,tag:"act3_midboss_cruiser",run:(e,t)=>{e.stage.upgradeTriggersDone<2&&t.queuedUpgradeSlot===0&&(e.stage.upgradeTriggersDone=2,e.requestUpgradeChoice());const i=Td(e);t.midBossId=i.id,t.midBossRewardHandled=!1,t.midBossFightTimer=0,t.midBossMercyTransportSent=!1}},{time:150,tag:"act4_bonus_banner",run:e=>{e.showBanner("ACT IV · 黄金补给狂欢","拦截金色运输编队 — 武装升满迎战终极母舰！",2.6,"#34f59a")}},{time:151.5,tag:"act4_gold_pair_lv5",run:e=>{bn(e,{fromRight:!1,cruiseY:170,guaranteedDrops:["power_up","energy","score_gem","score_gem","score_gem"]}),bn(e,{fromRight:!0,cruiseY:245,guaranteedDrops:["heal","shield","score_gem","score_gem","score_gem"]})}},{time:159,tag:"act4_combo_scouts_wingman4",run:e=>{Hi(e,160,4,52,26,void 0,!1,185),Hi(e,Y-160,4,52,26,void 0,!1,185),bn(e,{fromRight:!1,cruiseY:200,guaranteedDrops:["wingman","energy","score_gem","score_gem","score_gem"]})}},{time:167,tag:"act4_gold_pair_2",run:e=>{bn(e,{fromRight:!0,cruiseY:168,guaranteedDrops:["energy","score_gem","score_gem","score_gem"]}),Yi(e,148,-52,{targetY:175,guaranteedDrops:["energy"]}),Yi(e,Y-148,-52,{targetY:175}),Ol(e,Y*.5,-48)}},{time:173.5,tag:"act4_preboss_care_package",run:e=>{bn(e,{fromRight:e.player.x<Y*.5,cruiseY:205,guaranteedDrops:["heal","shield","energy","energy","score_gem","score_gem","score_gem"]})}},{time:178.5,tag:"act4_preboss_final_upgrade",run:e=>{e.stage.upgradeTriggersDone<4&&(e.stage.upgradeTriggersDone=4,e.requestUpgradeChoice())}},{time:180.5,tag:"act4_calm_before_storm",run:e=>{e.showBanner("高能反应逼近","检测到超巨型母舰信号正在突破云层…",2.6,"#ff4d9e")}},{time:185,tag:"act5_final_boss",run:(e,t)=>{Bd(e,t.bossCtrl)}}]}updateEndlessOrDaily(e,t,i){e.stage.stageCompleted&&(e.stage.stageCompleted=!1,e.stage.victorySequenceTimer=0),e.stage.elapsed+=t;const n=1+Math.floor(e.stage.elapsed/60);n>e.stage.endlessLevel&&(e.stage.endlessLevel=n,e.showBanner(`THREAT LV.${n} · 敌军强化`,e.stage.mode==="daily"?`每日挑战 ${e.stage.dailySeedDate??""} · 强度温和提升`:"无尽突防 · 火力与密集度小幅升级",2.3,"#f4b942"));const a=e.stage.endlessLevel;if(e.stage.act=Math.min(5,Math.max(1,(a-1)%5+1)),e.stage.actLabel=e.stage.mode==="daily"?`每日挑战 · LV.${a}`:`无尽突防 · LV.${a}`,e.stage.scrollSpeed=128+Math.min(60,(a-1)*8),e.stage.cloudSpeedMult=1+Math.min(.45,(a-1)*.06),this.endlessBossEnemyId!==null){e.enemies.some(l=>l.id===this.endlessBossEnemyId&&l.hp>0)||(this.endlessBossEnemyId=null,e.boss.active=!1,e.boss.enemyId=null,e.boss.defeated=!1,e.stage.bossSpawned=!1,e.stage.midBossSpawned=!1,e.stage.midBossDefeated=!1,Nr(e,i,4),e.showBanner(`LV.${a} BOSS 击破！`,"进入新一轮战术三选一强化",2.4,"#34f59a"),e.stage.upgradeTriggersDone+=1,e.requestUpgradeChoice(),this.endlessWaveTimer=2.6);return}if(this.endlessUpgradeTimer-=t,this.endlessUpgradeTimer<=0&&e.enemies.length<=8){this.endlessUpgradeTimer=48,e.stage.upgradeTriggersDone+=1,e.requestUpgradeChoice();return}if(a>=3&&a%3===0&&this.endlessLastBossLevel<a){this.endlessLastBossLevel=a;const o=1+(a-3)*.14;if(this.rng()<.45){this.bossCtrl=lr();const h=Bd(e,this.bossCtrl);h.maxHp=Math.round(h.maxHp*.78*o),h.hp=h.maxHp,e.boss.maxHp=h.maxHp,e.boss.hp=h.hp,e.boss.name=`无尽旗舰 · 裁决者 Mk.${Math.floor(a/3)}`,this.endlessBossEnemyId=h.id}else{const h=Td(e);h.maxHp=Math.round(h.maxHp*o),h.hp=h.maxHp,e.boss.maxHp=h.maxHp,e.boss.hp=h.hp,e.boss.name=`雷霆巡洋舰 · 强化型 Mk.${Math.floor(a/3)}`,this.endlessBossEnemyId=h.id}return}const r=e.enemies.length===0?2.2:1;if(this.endlessWaveTimer-=t*r,this.endlessWaveTimer<=0){this.spawnEndlessWave(e,a);const o=Math.max(3.6,6.2-(a-1)*.35);this.endlessWaveTimer=o+this.rng()*1.4}}spawnEndlessWave(e,t){this.endlessWaveCount+=1,e.stage.waveIndex=this.endlessWaveCount;const i=1+(t-1)*.15,n=this.rng(),a=this.endlessWaveCount%4===1?"power_up":this.endlessWaveCount%4===3?"wingman":"energy";if(n<.2){const r=130+this.rng()*(Y-260);Hi(e,r,5,62,28,a,!0,188),nn(e,110+this.rng()*120,-52,{hoverY:145}),nn(e,Y-110-this.rng()*120,-52,{hoverY:145})}else if(n<.4)Sr(e,Y*.5,-58,{targetY:182,hpScale:i,guaranteedDrops:[a,"score_gem"]}),xn(e,110,-64,{targetX:110,targetY:145}),xn(e,Y-110,-64,{targetX:Y-110,targetY:145});else if(n<.6)Yi(e,145,-52,{targetY:175,hpScale:i,guaranteedDrops:[a]}),Yi(e,Y-145,-52,{targetY:175,hpScale:i}),vs(e,Y*.5,4,65,"energy",!0,125);else if(n<.8){_n(e,135+this.rng()*(Y-270),-58,{targetY:165,cruiseAmp:70,guaranteedDrops:[a,"score_gem"]});const r=Math.min(4,2+Math.floor(t/2));for(let o=0;o<r;o++)Ol(e,88+o/Math.max(1,r-1)*(Y-176),-45-o*36,{hpScale:i})}else bn(e,{fromRight:this.rng()<.5,cruiseY:185,guaranteedDrops:[e.player.hp<e.player.maxHp?"heal":a??"energy","shield","score_gem","score_gem"]}),Sr(e,140,-56,{targetY:170,hpScale:i}),Yi(e,Y-140,-56,{targetY:170,hpScale:i})}}const Ki={playerName:"neon_sky_player_name_v1",leaderboard:"neon_sky_leaderboard_v1",muted:"neon_sky_muted_v1",soundHintSeen:"neon_sky_sound_hint_seen_v1",tutorialDone:"neon_sky_tutorial_done_v1"},af={plasma:"等离子双束",laser:"极光穿透激光",missile:"追踪蜂群导弹"},U_={chain_lightning:{name:"连锁电弧",color:"#38e8ff"},magnet_convert:{name:"磁力转晶",color:"#4dffb8"},kill_shield:{name:"击杀充盾",color:"#61d4ff"},energy_boost:{name:"高能回充",color:"#ffd15c"},extra_wingmen:{name:"双翼僚机",color:"#56ffa8"},overclock_fire:{name:"超频射速",color:"#ff70c8"},emp_nova:{name:"超载 EMP",color:"#38e8ff"},armor_repair:{name:"装甲抢修",color:"#74ff9e"},graze_surge:{name:"擦弹狂潮",color:"#ffcf5c"},missile_salvo:{name:"导弹齐射",color:"#ff9650"},pierce_rounds:{name:"穿甲光弹",color:"#38bdf8"},cryo_field:{name:"寒霜力场",color:"#7dd3fc"},drone_overdrive:{name:"浮游超频",color:"#a78bfa"},vampiric_core:{name:"纳米汲取",color:"#34d399"}},rf=new Set(["B","A","S","SS","SSS"]);function ks(s){return s.replace(/[\u0000-\u001F\u007F<>]/g,"").trim().slice(0,14)||"王牌飞行员"}function N_(s){let e="";for(let t=0;t<s.length;t++)e+=String.fromCharCode(s[t]);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function F_(s){if(!s||s.length>512||!/^[A-Za-z0-9\-_+/=]+$/.test(s))return null;const e=s.replace(/-/g,"+").replace(/_/g,"/").replace(/=+$/g,""),t=e+"=".repeat((4-e.length%4)%4);try{const i=atob(t),n=new Uint8Array(i.length);for(let a=0;a<i.length;a++)n[a]=i.charCodeAt(a);return n}catch{return null}}function B_(s){const e=ks(s.name),t=Math.max(0,Math.min(99999999,Math.floor(Number(s.score)||0))),i={n:e,s:t};s.rank&&rf.has(s.rank)&&(i.r=s.rank),s.title&&(i.t=s.title.replace(/[\u0000-\u001F\u007F<>]/g,"").trim().slice(0,16)),s.mode&&(s.mode==="campaign"||s.mode==="endless"||s.mode==="daily")&&(i.m=s.mode),s.dailyDate&&(i.d=s.dailyDate.slice(0,12));const n=JSON.stringify(i),a=new TextEncoder().encode(n);return N_(a)}function Zo(s){try{const e=F_(s.trim());if(!e)return null;const t=new TextDecoder().decode(e),i=JSON.parse(t);if(!i||typeof i!="object")return null;const n=i,a=n.n??n.name,r=n.s??n.score,o=n.r??n.rank,l=n.t??n.title,h=typeof a=="string"?a:"",c=typeof r=="number"?r:Number(r);if(!Number.isFinite(c)||c<0||c>99999999)return null;const d={name:ks(h),score:Math.floor(c)};typeof o=="string"&&rf.has(o)&&(d.rank=o),typeof l=="string"&&l.trim()&&(d.title=l.replace(/[\u0000-\u001F\u007F<>]/g,"").trim().slice(0,16));const u=n.m??n.mode;(u==="campaign"||u==="endless"||u==="daily")&&(d.mode=u);const f=n.d??n.dailyDate;return typeof f=="string"&&f.trim()&&(d.dailyDate=f.trim().slice(0,12)),d}catch{return null}}function zd(){if(typeof window>"u")return null;try{const s=window.location.hash.replace(/^#/,"");if(s){const n=new URLSearchParams(s).get("challenge");if(n){const a=Zo(n);if(a)return a}if(s.startsWith("challenge=")){const a=Zo(decodeURIComponent(s.slice(10)));if(a)return a}}const t=new URLSearchParams(window.location.search).get("challenge");if(t)return Zo(t)}catch{return null}return null}function O_(s){const e=B_(s);return typeof window>"u"?`#challenge=${e}`:`${window.location.href.split("#")[0]}#challenge=${e}`}async function G_(s){if(typeof navigator<"u"&&navigator.clipboard?.writeText)try{return await navigator.clipboard.writeText(s),!0}catch{}if(typeof document>"u")return!1;try{const e=document.createElement("textarea");e.value=s,e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none",document.body.appendChild(e),e.select();const t=document.execCommand("copy");return document.body.removeChild(e),t}catch{return!1}}async function z_(s){const e=O_(s),t=`【霓虹天穹 · 午休挑战】我打出了 ${Math.floor(s.score).toLocaleString("en-US")} 分${s.rank?`（${s.rank} 级）`:""}，不服来战！👉 ${e}`,i=await G_(t);return{ok:i,url:e,message:i?"挑战链接已复制，发给同事约战吧！":"复制受限，已生成挑战链接"}}function Jr(s,e){const t=Math.max(0,Math.floor(s.score)),i=s.stageCleared,n=s.noDamage&&s.damageTaken===0,a=s.bulletsCleared,r=s.maxCombo;let o=0;i&&(o+=46),o+=Math.min(34,t/18e4*34),o+=Math.min(12,a/260*12),o+=Math.min(10,r/90*10),n&&i?o+=18:s.damageTaken<=1&&i&&(o+=6);let l="B";i&&(n||o>=88||t>=185e3)?l="SSS":i&&(o>=72||t>=125e3)?l="SS":i||o>=52||t>=85e3?l="S":o>=30||t>=4e4?l="A":l="B";const h=!!(e&&t>e.score);let c="天穹突防新星",d="手感已热，再来一局冲上 SSS！";return i&&n?(c="零伤云端幽灵",d="弹幕如雨，片叶不沾身！"):h&&(l==="SSS"||l==="SS")?(c="午休晒分终结者",d=`正面超越 ${e?.name??"好友"}，今天工位你最稳！`):a>=260&&s.skillsUsed>=5?(c="轨道光柱之神",d="一炮清屏，弹幕在光柱面前不值一提！"):a>=180?(c="弹幕粉碎机",d="把漫天敌弹全炼成高分水晶！"):i&&l==="SSS"?(c="午休摸鱼王牌",d="三分钟极速通关，下午干活更有劲！"):r>=85?(c="连击永动机",d="火力不停，倍率狂飙！"):i&&s.dominantWeapon==="laser"?(c="极光切割大师",d="笔直光束洞穿苍穹防线！"):i&&s.dominantWeapon==="missile"?(c="饱和火力狂魔",d="锁定即正义，追踪蜂群全屏洗地！"):i?(c="午休摸鱼王牌",d="成功击坠苍穹裁决者，晒图时间到！"):t>=7e4?(c="天穹突防新星",d="差一点就能掀翻旗舰，换套强化再冲！"):t>=3e4?(c="咖啡因过载机师",d="热身完毕，善用 EMP 消弹就能反杀！"):(c="霓虹试飞员",d="单手微操+擦弹攒能量，下一局起飞！"),{rank:l,title:c,tagline:d}}function of(s){const e=Math.max(0,Math.floor(s)),t=Math.floor(e/60),i=e%60;return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function Yl(){if(typeof window>"u")return"王牌飞行员";try{const s=window.localStorage.getItem(Ki.playerName);return s?ks(s):"王牌飞行员"}catch{return"王牌飞行员"}}function Jo(s){const e=ks(s);if(typeof window<"u")try{window.localStorage.setItem(Ki.playerName,e)}catch{}return e}function H_(){if(typeof window>"u")return!1;try{return window.localStorage.getItem(Ki.muted)==="1"}catch{return!1}}function lf(s){if(!(typeof window>"u"))try{window.localStorage.setItem(Ki.muted,s?"1":"0")}catch{}}function W_(){if(typeof window>"u")return!0;try{return window.localStorage.getItem(Ki.soundHintSeen)==="1"}catch{return!0}}function V_(s){if(!(typeof window>"u"))try{window.localStorage.setItem(Ki.soundHintSeen,s?"1":"0")}catch{}}function X_(){if(typeof window>"u")return!0;try{return window.localStorage.getItem(Ki.tutorialDone)==="1"}catch{return!0}}function Y_(s){if(!(typeof window>"u"))try{window.localStorage.setItem(Ki.tutorialDone,s?"1":"0")}catch{}}function q_(s,e,t){const i=Math.max(0,Math.floor(s)),n=t>0&&i>t;let a;if(t<=0)a=`首局个人纪录确立：${i.toLocaleString("en-US")} PTS`;else if(n)a=`★ 刷新个人最好成绩！超越旧纪录 +${(i-t).toLocaleString("en-US")} PTS`;else{const c=Math.max(1,t-i+1);a=`距个人最好成绩 (${t.toLocaleString("en-US")}) 还差 ${c.toLocaleString("en-US")} 分`}const r=[{rank:"A",target:4e4},{rank:"S",target:85e3},{rank:"SS",target:125e3},{rank:"SSS",target:185e3}],o=["B","A","S","SS","SSS"],l=o.indexOf(e);let h;if(e==="SSS")h="★ 已登顶最高王牌评级 SSS！";else{const c=r.find(d=>o.indexOf(d.rank)>l);if(!c)h="★ 已登顶最高王牌评级 SSS！";else{const d=Math.max(1,c.target-i);h=i>=c.target?`通关战役或维持连击即可晋升 ${c.rank} 评级`:`距下一档 ${c.rank} 评级还差 ${d.toLocaleString("en-US")} 分`}}return{pbText:a,pbBroken:n,nextRankText:h}}function ql(){if(typeof window>"u")return[];try{const s=window.localStorage.getItem(Ki.leaderboard);if(!s)return[];const e=JSON.parse(s);return Array.isArray(e)?e.filter(t=>{if(!t||typeof t!="object")return!1;const i=t;return typeof i.name=="string"&&typeof i.score=="number"&&Number.isFinite(i.score)}).sort((t,i)=>i.score-t.score).slice(0,5):[]}catch{return[]}}function $_(s){const e=new Date,t=`${e.getMonth()+1}/${e.getDate()} ${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`,i={...s,name:ks(s.name),score:Math.max(0,Math.floor(s.score)),id:`${Date.now()}_${Math.random().toString(36).slice(2,7)}`,date:t},n=[...ql(),i].sort((a,r)=>r.score-a.score).slice(0,5);if(typeof window<"u")try{window.localStorage.setItem(Ki.leaderboard,JSON.stringify(n))}catch{}return n}const K_={SSS:{primary:"#ffe08a",secondary:"#f4b942",soft:"rgba(244, 185, 66, 0.14)",line:"rgba(244, 185, 66, 0.72)"},SS:{primary:"#d4beff",secondary:"#968cff",soft:"rgba(180, 140, 255, 0.14)",line:"rgba(180, 140, 255, 0.68)"},S:{primary:"#86e8ff",secondary:"#56dcf8",soft:"rgba(86, 220, 248, 0.14)",line:"rgba(86, 220, 248, 0.68)"},A:{primary:"#9ad8ff",secondary:"#42e6ad",soft:"rgba(74, 155, 232, 0.13)",line:"rgba(130, 184, 224, 0.6)"},B:{primary:"#86f2ca",secondary:"#56dcf8",soft:"rgba(66, 230, 173, 0.12)",line:"rgba(66, 230, 173, 0.54)"}};function wn(s,e,t,i,n,a){const r=Math.min(a,i*.45,n*.45);s.beginPath(),s.moveTo(e+r,t),s.lineTo(e+i,t),s.lineTo(e+i,t+n-r),s.lineTo(e+i-r,t+n),s.lineTo(e,t+n),s.lineTo(e,t+r),s.closePath()}function Hd(s,e,t,i){const n=i*.4142;s.beginPath(),s.moveTo(e-n,t-i),s.lineTo(e+n,t-i),s.lineTo(e+i,t-n),s.lineTo(e+i,t+n),s.lineTo(e+n,t+i),s.lineTo(e-n,t+i),s.lineTo(e-i,t+n),s.lineTo(e-i,t-n),s.closePath()}function Wd(s,e,t,i,n,a,r,o){s.save(),s.strokeStyle=o,s.lineWidth=1.5,s.beginPath(),s.moveTo(e,t+a+r*.5),s.lineTo(e,t+a),s.lineTo(e+a,t),s.lineTo(e+a+r*.6,t),s.moveTo(e+i-r,t),s.lineTo(e+i,t),s.lineTo(e+i,t+r),s.moveTo(e,t+n-r),s.lineTo(e,t+n),s.lineTo(e+r,t+n),s.moveTo(e+i,t+n-a-r*.5),s.lineTo(e+i,t+n-a),s.lineTo(e+i-a,t+n),s.lineTo(e+i-a-r*.6,t+n),s.stroke(),s.restore()}function Z_(s){const i=document.createElement("canvas");i.width=640,i.height=860;const n=i.getContext("2d");if(!n)return i;const a=Jr(s.stats,s.challenge),r=s.stats.rank||a.rank,o=s.stats.title||a.title,l=K_[r],h=ks(s.playerName),c=Math.max(0,Math.floor(s.stats.score)).toLocaleString("en-US"),d=n.createLinearGradient(0,0,640,860);d.addColorStop(0,"#040810"),d.addColorStop(.5,"#091321"),d.addColorStop(1,"#050912"),n.fillStyle=d,n.fillRect(0,0,640,860);const u=n.createRadialGradient(640*.5,224,16,640*.5,224,260);u.addColorStop(0,l.soft),u.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=u,n.fillRect(0,0,640,860);const f=n.createRadialGradient(640*.18,760,10,640*.18,760,220);f.addColorStop(0,"rgba(86, 220, 248, 0.08)"),f.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=f,n.fillRect(0,0,640,860),n.strokeStyle="rgba(130, 184, 224, 0.045)",n.lineWidth=1;for(let N=0;N<=640;N+=32)n.beginPath(),n.moveTo(N+.5,0),n.lineTo(N+.5,860),n.stroke();for(let N=0;N<=860;N+=32)n.beginPath(),n.moveTo(0,N+.5),n.lineTo(640,N+.5),n.stroke();wn(n,22,22,596,816,18),n.strokeStyle="rgba(130, 184, 224, 0.34)",n.lineWidth=1,n.stroke(),Wd(n,22,22,596,816,18,20,l.line),n.fillStyle="rgba(130, 184, 224, 0.28)";for(let N=80;N<=560;N+=16){const X=N%64===0?5:2.5;n.fillRect(N,22,1,X),n.fillRect(N,838-X,1,X)}n.fillStyle="#56dcf8",n.fillRect(48,49,6,6),n.font='700 12px "JetBrains Mono", ui-monospace, monospace',n.textAlign="left",n.textBaseline="top",n.fillStyle="#56dcf8",n.fillText("NEON SKY // TACTICAL FLIGHT DEBRIEF",62,46);const p=s.stats.stageCleared?"STAGE CLEAR":"MISSION REPORT";n.font='800 11px "JetBrains Mono", ui-monospace, monospace';const v=n.measureText(p).width+20;wn(n,592-v,41,v,23,5),n.fillStyle=s.stats.stageCleared?"rgba(66, 230, 173, 0.14)":"rgba(255, 82, 108, 0.14)",n.fill(),n.strokeStyle=s.stats.stageCleared?"rgba(66, 230, 173, 0.72)":"rgba(255, 82, 108, 0.72)",n.lineWidth=1,n.stroke(),n.textAlign="center",n.textBaseline="middle",n.fillStyle=s.stats.stageCleared?"#8efad0":"#ff9eb0",n.fillText(p,592-v*.5,53);const m=n.createLinearGradient(48,72,440,108);m.addColorStop(0,"#f8fbff"),m.addColorStop(.65,"#d5e8f7"),m.addColorStop(1,"#7cdcf5"),n.font='900 31px "PingFang SC", "Microsoft YaHei", sans-serif',n.textAlign="left",n.textBaseline="top",n.fillStyle=m,n.fillText("霓虹天穹 · 苍穹截击",48,70),n.fillStyle="rgba(130, 184, 224, 0.2)",n.fillRect(48,114,544,1);const g=640*.5,M=216;n.save(),n.strokeStyle="rgba(130, 184, 224, 0.22)",n.lineWidth=1,n.beginPath(),n.arc(g,M,84,0,Math.PI*2),n.stroke(),n.strokeStyle=l.line,n.lineWidth=1;for(let N=0;N<24;N++){const X=N*Math.PI/12,Z=N%6===0?75:N%3===0?78:80.5;n.beginPath(),n.moveTo(g+Math.cos(X)*Z,M+Math.sin(X)*Z),n.lineTo(g+Math.cos(X)*84,M+Math.sin(X)*84),n.stroke()}n.strokeStyle="rgba(130, 184, 224, 0.2)",n.beginPath(),n.moveTo(g-142,M),n.lineTo(g-94,M),n.moveTo(g+94,M),n.lineTo(g+142,M),n.stroke(),n.restore(),Hd(n,g,M,64);const _=n.createLinearGradient(g-60,M-60,g+60,M+60);_.addColorStop(0,"rgba(16, 26, 44, 0.96)"),_.addColorStop(1,"rgba(6, 11, 20, 0.98)"),n.fillStyle=_,n.fill(),n.lineWidth=1.5,n.strokeStyle=l.primary,n.stroke(),Hd(n,g,M,56),n.lineWidth=1,n.strokeStyle="rgba(238, 245, 251, 0.16)",n.stroke();const S=n.createLinearGradient(g-44,M-34,g+44,M+34);S.addColorStop(0,"#ffffff"),S.addColorStop(.55,l.primary),S.addColorStop(1,l.secondary),n.font=r.length>=3?'900 48px "JetBrains Mono", ui-monospace, monospace':'900 60px "JetBrains Mono", ui-monospace, monospace',n.textAlign="center",n.textBaseline="middle",n.fillStyle=S,n.fillText(r,g,M+2),n.font='800 20px "PingFang SC", "Microsoft YaHei", sans-serif';const w=Math.max(220,n.measureText(`「${o}」`).width+44);wn(n,g-w*.5,310,w,36,8),n.fillStyle=l.soft,n.fill(),n.strokeStyle=l.line,n.lineWidth=1,n.stroke(),n.fillStyle="#eef5fb",n.textAlign="center",n.textBaseline="middle",n.fillText(`「${o}」`,g,328.5),n.font='700 14.5px "JetBrains Mono", "PingFang SC", sans-serif',n.fillStyle="#9bb8d6";const A=s.stats.noDamage&&s.stats.stageCleared?`CALLSIGN · ${h}   //   ★ NO DAMAGE`:`CALLSIGN · ${h}`;n.fillText(A,g,368),wn(n,48,392,544,88,12),n.fillStyle="rgba(6, 12, 22, 0.88)",n.fill(),n.strokeStyle="rgba(86, 220, 248, 0.38)",n.lineWidth=1,n.stroke(),Wd(n,48,392,544,88,12,12,"rgba(86, 220, 248, 0.72)"),n.font='700 11px "JetBrains Mono", ui-monospace, monospace',n.fillStyle="#56dcf8",n.textAlign="center",n.textBaseline="top",n.fillText("FINAL SCORE // TOTAL TELEMETRY",g,404),n.font='900 44px "JetBrains Mono", ui-monospace, monospace',n.fillStyle="#f2f7fc",n.fillText(c,g,422);let y=494;if(s.challenge){const N=Math.floor(s.stats.score)-s.challenge.score,X=N>0,Z=X?`★ TARGET CLEAR · 已击败 ${s.challenge.name}（领先 +${N.toLocaleString("en-US")}）`:`◆ TARGET · ${s.challenge.name}（还差 ${(Math.abs(N)+1).toLocaleString("en-US")} 反超）`;wn(n,48,y,544,34,8),n.fillStyle=X?"rgba(12, 42, 32, 0.84)":"rgba(34, 24, 10, 0.82)",n.fill(),n.strokeStyle=X?"rgba(66, 230, 173, 0.72)":"rgba(244, 185, 66, 0.68)",n.lineWidth=1,n.stroke(),n.font='700 13.5px "JetBrains Mono", "PingFang SC", sans-serif',n.fillStyle=X?"#9cffd8":"#ffe6a8",n.textAlign="center",n.textBaseline="middle",n.fillText(Z,g,y+17.5),y+=44}const b=[{label:"MAX COMBO // 最高连击",value:`×${s.stats.maxCombo}`,color:"#f4b942"},{label:"CLEARED // 弹幕消除",value:`${s.stats.bulletsCleared.toLocaleString("en-US")}`,color:"#56dcf8"},{label:"SORTIE TIME // 用时",value:of(s.stats.elapsedTime),color:"#eef5fb"},{label:"ARMAMENT // 主力武装",value:af[s.stats.dominantWeapon],color:"#c9b2ff"}],R=12,x=(544-R)/2,D=62;b.forEach((N,X)=>{const Z=X%2,re=Math.floor(X/2),xe=48+Z*(x+R),$=y+re*(D+10);wn(n,xe,$,x,D,8),n.fillStyle="rgba(7, 13, 24, 0.86)",n.fill(),n.strokeStyle="rgba(130, 184, 224, 0.24)",n.lineWidth=1,n.stroke(),n.fillStyle=N.color,n.fillRect(xe+1,$+9,2,D-12),n.font='700 10.5px "JetBrains Mono", "PingFang SC", sans-serif',n.textAlign="left",n.textBaseline="top",n.fillStyle="#718da8",n.fillText(N.label,xe+14,$+10),n.font='800 20px "JetBrains Mono", "PingFang SC", sans-serif',n.fillStyle=N.color,n.fillText(N.value,xe+14,$+30)}),y+=D*2+22;const I=800;n.font='700 11px "JetBrains Mono", "PingFang SC", sans-serif',n.textAlign="left",n.textBaseline="top",n.fillStyle="#7d98b5",n.fillText("TACTICAL LOADOUT // 本局强力构筑",48,y);const B=[];for(const N of s.stats.chosenUpgrades)B.includes(N)||B.push(N);const L=B.slice(0,6);let O=48,C=y+22;if(L.length===0)wn(n,O,C,184,26,5),n.fillStyle="rgba(86, 220, 248, 0.1)",n.fill(),n.strokeStyle="rgba(86, 220, 248, 0.42)",n.lineWidth=1,n.stroke(),n.font='700 12.5px "PingFang SC", "Microsoft YaHei", sans-serif',n.fillStyle="#c4ecfa",n.textBaseline="middle",n.fillText("◆ 纯粹街机裸装突防",O+12,C+13.5);else{n.font='700 12.5px "PingFang SC", "Microsoft YaHei", sans-serif',n.textBaseline="middle";for(const N of L){const X=U_[N]??{name:N,color:"#56dcf8"},Z=s.stats.chosenUpgrades.filter($=>$===N).length,re=Z>1?`◆ ${X.name} ×${Z}`:`◆ ${X.name}`,xe=n.measureText(re).width+22;if(O+xe>592&&(O=48,C+=32),C+26>I-14)break;wn(n,O,C,xe,26,5),n.fillStyle="rgba(8, 16, 28, 0.92)",n.fill(),n.strokeStyle=X.color,n.lineWidth=1,n.stroke(),n.fillStyle="#eef5fb",n.fillText(re,O+11,C+13.5),O+=xe+9}}n.fillStyle="rgba(130, 184, 224, 0.2)",n.fillRect(48,I-12,544,1);const k=new Date,z=s.dateText??`${k.getFullYear()}.${String(k.getMonth()+1).padStart(2,"0")}.${String(k.getDate()).padStart(2,"0")}`;return n.font='600 12.5px "PingFang SC", "Microsoft YaHei", sans-serif',n.textAlign="left",n.textBaseline="middle",n.fillStyle="#85a2c2",n.fillText("午休 3 分钟高燃空战 · 发给同事来接招",48,I+11),n.font='700 11.5px "JetBrains Mono", ui-monospace, monospace',n.textAlign="right",n.fillStyle="#5c7896",n.fillText(`DATE ${z} // AEROSPACE`,592,I+11),i}function hf(s){const e=Z_(s);return new Promise((t,i)=>{e.toBlob(n=>{n?t(n):i(new Error("无法导出战报 PNG"))},"image/png")})}function cf(s,e){const t=URL.createObjectURL(s),i=document.createElement("a");i.href=t,i.download=e,i.style.display="none",document.body.appendChild(i),i.click(),document.body.removeChild(i),window.setTimeout(()=>URL.revokeObjectURL(t),1500)}async function J_(s){const e=await hf(s),t=s.stats.rank||Jr(s.stats,s.challenge).rank,i=Math.max(0,Math.floor(s.stats.score));cf(e,`neon-sky-${t}-${i}.png`)}async function Q_(s){const e=await hf(s);if(typeof navigator<"u"&&navigator.clipboard?.write&&typeof window<"u"&&"ClipboardItem"in window)try{const n=new ClipboardItem({"image/png":e});return await navigator.clipboard.write([n]),{ok:!0,fallbackDownloaded:!1,message:"战报已复制，去群里晒分吧！"}}catch{}const t=s.stats.rank||Jr(s.stats,s.challenge).rank,i=Math.max(0,Math.floor(s.stats.score));return cf(e,`neon-sky-${t}-${i}.png`),{ok:!1,fallbackDownloaded:!0,message:"剪贴板暂不支持直接复制图片，已为你下载战报 PNG！"}}const Vd="neon-sky-experience-styles",j_=`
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
`;function St(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function e2(s){const e=((s.x+s.w*.5)/Y*100).toFixed(3),t=((s.y+s.h*.5)/be*100).toFixed(3),i=(s.w/Y*100).toFixed(3),n=(s.h/be*100).toFixed(3);return`left:${e}%;top:${t}%;width:${i}%;height:${n}%;`}class t2{hud=new T_;uiRoot=null;hotspotsEl=null;modalHostEl=null;toastEl=null;callbacks=null;lastCtx=null;renderedPhase=null;renderedUpgradeSig="";renderedMuted=null;renderedQualitySig="";renderedMode=null;renderedChallengeSig="";lastViewport=null;resultRecordedForPhase=!1;scoreAnimRaf=null;toastTimer=null;tutorialStep=0;tutorialDisabled=!1;handleKeyDown=e=>{if(!this.callbacks||!this.lastCtx)return;const t=e.target,i=t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||!!t?.isContentEditable,n=this.lastCtx.phase;if(n==="upgrade"){const a=e.code==="Digit1"||e.code==="Numpad1"?0:e.code==="Digit2"||e.code==="Numpad2"?1:e.code==="Digit3"||e.code==="Numpad3"?2:-1;if(a>=0&&a<this.lastCtx.upgradeChoices.length){e.preventDefault();const r=this.lastCtx.upgradeChoices[a];this.callbacks.onSelectUpgrade(r.id);return}}if(i){n==="title"&&e.key==="Enter"&&(e.preventDefault(),t.blur(),this.callbacks.onStartGame());return}if(e.code==="KeyM"){e.preventDefault(),this.callbacks.onToggleMute();return}if(n==="paused"&&(e.code==="Escape"||e.code==="KeyP")){e.preventDefault(),this.callbacks.onResumeGame();return}n==="title"&&e.key==="Enter"&&(e.preventDefault(),this.callbacks.onStartGame())};handleAutoPause=()=>{!this.callbacks||!this.lastCtx||this.lastCtx.phase==="playing"&&this.callbacks.onPauseGame()};handleVisibilityChange=()=>{typeof document<"u"&&document.hidden&&this.handleAutoPause()};mount(e,t){this.unmountListeners(),this.uiRoot=e,this.callbacks=t,this.ensureScopedStyles(),e.innerHTML="";const i=document.createElement("div");i.className="exp-hud-hotspots",i.style.display="none",this.buildHudHotspots(i);const n=document.createElement("div");n.className="exp-modal-host",n.style.display="none",e.appendChild(i),e.appendChild(n),this.hotspotsEl=i,this.modalHostEl=n,this.renderedPhase=null,this.renderedUpgradeSig="",this.renderedMuted=null,this.renderedChallengeSig="",typeof window<"u"&&(window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("blur",this.handleAutoPause)),typeof document<"u"&&document.addEventListener("visibilitychange",this.handleVisibilityChange)}syncViewport(e){this.lastViewport=e,this.hotspotsEl&&(this.hotspotsEl.style.left=`${e.offsetX.toFixed(2)}px`,this.hotspotsEl.style.top=`${e.offsetY.toFixed(2)}px`,this.hotspotsEl.style.right="auto",this.hotspotsEl.style.bottom="auto",this.hotspotsEl.style.width=`${(Y*e.scale).toFixed(2)}px`,this.hotspotsEl.style.height=`${(be*e.scale).toFixed(2)}px`)}sync(e){if(this.lastCtx=e,!this.modalHostEl||!this.hotspotsEl)return;this.lastViewport&&this.syncViewport(this.lastViewport);const t=e.phase==="playing";this.hotspotsEl.style.display=t?"block":"none",this.modalHostEl.style.display=t?"none":"block",(e.phase==="playing"||e.phase==="title")&&(this.resultRecordedForPhase=!1);const i=e.phase==="upgrade"?e.upgradeChoices.map(f=>f.id).join("|"):"",n=e.challenge?`${e.challenge.name}:${e.challenge.score}`:"",a=`${e.settings.qualityPreference??"auto"}:${e.settings.qualityTier??"high"}`,r=e.settings.gameMode??"campaign",o=e.phase!==this.renderedPhase,l=e.phase==="upgrade"&&i!==this.renderedUpgradeSig,h=e.settings.muted!==this.renderedMuted,c=a!==this.renderedQualitySig,d=e.phase==="title"&&r!==this.renderedMode,u=e.phase==="title"&&n!==this.renderedChallengeSig;if(o||l||u||d){this.stopScoreAnim();const f=this.renderedPhase;this.renderedPhase=e.phase,this.renderedUpgradeSig=i,this.renderedMuted=e.settings.muted,this.renderedQualitySig=a,this.renderedMode=r,this.renderedChallengeSig=n,this.renderCurrentPhase(e),e.phase==="playing"&&f!=="playing"&&(this.tutorialDisabled=X_(),!e.settings.muted&&!W_()&&(V_(!0),this.showToast("可点右上角关闭声音")));return}if(e.phase==="playing"&&!this.tutorialDisabled&&this.tutorialStep<3){const f=e.stats.elapsedTime;this.tutorialStep===0&&f>=3.2?(this.tutorialStep=1,this.showToast("① 拖动屏幕操控战机，主炮自动持续开火")):this.tutorialStep===1&&(f>=9||e.stats.skillsUsed>0)?(this.tutorialStep=2,this.showToast("② 点击左下角技能环可释放 EMP 清屏消弹")):this.tutorialStep===2&&(f>=16||e.stats.grazeCount>0)&&(this.tutorialStep=3,this.tutorialDisabled=!0,Y_(!0),this.showToast("③ 贴近敌弹擦弹可快速充能并叠高连击倍率"))}h&&(this.renderedMuted=e.settings.muted,lf(e.settings.muted),this.updateMuteButtonsText(e.settings.muted)),c&&(this.renderedQualitySig=a,this.updateQualityButtonsText(e.settings.qualityPreference??"auto",e.settings.qualityTier??"high"))}renderHud(e,t){this.hud.render(e,t)}showToast(e){if(!this.uiRoot)return;this.toastEl&&(this.toastEl.remove(),this.toastEl=null),this.toastTimer!==null&&(window.clearTimeout(this.toastTimer),this.toastTimer=null);const t=document.createElement("div");t.className="toast-pill",t.setAttribute("role","status"),t.textContent=e,this.uiRoot.appendChild(t),this.toastEl=t,this.toastTimer=window.setTimeout(()=>{this.toastEl===t&&(t.remove(),this.toastEl=null),this.toastTimer=null},2600)}dispose(){this.stopScoreAnim(),this.unmountListeners(),this.toastTimer!==null&&(window.clearTimeout(this.toastTimer),this.toastTimer=null)}buildHudHotspots(e){const t=(n,a,r,o)=>{const l=document.createElement("button");l.type="button",l.className=r?"exp-hotspot-btn exp-hotspot-btn--circle":"exp-hotspot-btn",l.setAttribute("aria-label",a),l.setAttribute("style",e2(n));const h=c=>{c.stopPropagation()};l.addEventListener("pointerdown",c=>{c.stopPropagation(),c.preventDefault(),o()}),l.addEventListener("touchstart",h,{passive:!0}),l.addEventListener("click",c=>{c.stopPropagation()}),e.appendChild(l)};t(Wn.mute,"切换静音",!1,()=>{this.callbacks?.onToggleMute()}),t(Wn.pause,"暂停游戏",!1,()=>{this.callbacks?.onPauseGame()});const i=[{id:"emp",label:"释放 EMP 电磁脉冲"},{id:"storm",label:"释放浮游炮风暴"},{id:"beam",label:"释放轨道歼星炮"}];for(const n of i)t(Wn.skills[n.id],n.label,!0,()=>{this.callbacks?.onTriggerSkill(n.id)})}renderCurrentPhase(e){if(this.modalHostEl)switch(this.modalHostEl.innerHTML="",e.phase){case"playing":break;case"title":this.renderTitleScreen(e);break;case"paused":this.renderPauseOverlay(e);break;case"upgrade":this.renderUpgradeOverlay(e);break;case"victory":case"gameover":this.renderResultOverlay(e);break}}renderTitleScreen(e){if(!this.modalHostEl)return;const t=e.settings.playerName||Yl(),i=ql(),n=e.challenge?`
        <div class="challenge-banner exp-section">
          <span>◆ <strong>${St(e.challenge.name)}</strong> 发起战绩挑战</span>
          <strong style="font-family:var(--font-mono)">${e.challenge.score.toLocaleString("en-US")} PTS</strong>
        </div>
      `:"",a=i.length===0?'<div class="exp-lb-empty">今日榜首虚位以待，来打一局刷新纪录！</div>':`<div class="leaderboard-list">${i.map((l,h)=>`
              <div class="leaderboard-row">
                <span class="exp-lb-rank">#${h+1}</span>
                <span class="exp-lb-name" title="${St(l.title)}">${St(l.name)}</span>
                <span class="exp-lb-grade">${St(l.rank)}</span>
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

        ${n}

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
            value="${St(t)}"
          />
        </div>

        <div class="exp-section">
          <div class="exp-label">
            <span>出击模式 SORTIE MODE</span>
            <span style="color:var(--text-muted);font-weight:600">${St(sf())}</span>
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
            ${e.settings.gameMode==="daily"?"开始每日挑战":e.settings.gameMode==="endless"?"开始无尽突防":"立即出击"}
          </button>
        </div>

        <div class="exp-controls-strip" aria-label="操作说明">
          <div class="exp-controls-item"><span class="exp-kbd">${vt?"拖动":"鼠标/触屏"}</span><span>移动 · 自动开火</span></div>
          <div class="exp-controls-item"><span class="exp-kbd">${vt?"EMP":"Q / 左键"}</span><span>${vt?"清弹转分":"EMP 清弹转分"}</span></div>
          <div class="exp-controls-item"><span class="exp-kbd">${vt?"浮游炮":"E / 右键"}</span><span>${vt?"火力风暴":"浮游炮火力风暴"}</span></div>
          <div class="exp-controls-item"><span class="exp-kbd">${vt?"歼星炮":"空格"}</span><span>轨道光柱</span></div>
        </div>

        <div class="exp-section">
          <div class="exp-label">
            <span>本地王牌榜 TOP 5</span>
            <span style="color:var(--text-muted);font-weight:600">LOCAL RANK</span>
          </div>
          ${a}
        </div>
      </section>
    `;const o=r.querySelector("#exp-player-name");if(o){const l=()=>{const h=Jo(o.value);this.callbacks?.onUpdatePlayerName(h)};o.addEventListener("input",()=>{const h=o.value.replace(/[\u0000-\u001F\u007F<>]/g,"").slice(0,14);h.trim()&&(Jo(h),this.callbacks?.onUpdatePlayerName(h.trim()))}),o.addEventListener("blur",l)}r.querySelector('[data-action="start-game"]')?.addEventListener("click",()=>{if(o){const l=Jo(o.value);this.callbacks?.onUpdatePlayerName(l)}this.callbacks?.onStartGame()}),r.querySelectorAll("[data-mode]").forEach(l=>{l.addEventListener("click",()=>{const h=l.getAttribute("data-mode");h&&this.callbacks?.onSelectMode?.(h)})}),r.querySelector('[data-action="toggle-mute"]')?.addEventListener("click",()=>{this.callbacks?.onToggleMute()}),this.modalHostEl.appendChild(r)}renderPauseOverlay(e){if(!this.modalHostEl)return;const t=e.settings.qualityPreference??"auto",i=e.settings.qualityTier??"high",n=this.formatQualityButtonText(t,i),a=e.settings.rendererMode==="3d"?"渲染：3D 立体":"渲染：2D 经典",r=document.createElement("div");r.className="overlay-backdrop",r.innerHTML=`
      <section class="glass-panel" aria-label="暂停菜单">
        <div class="panel-eyebrow">SYSTEM PAUSED</div>
        <h2 class="panel-title">作战暂停</h2>
        <p class="panel-subtitle">
          当前幕次：${St(e.stage.actLabel)} · 得分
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
            ${vt?"":`<button type="button" class="btn-neon btn-neon--secondary exp-btn-sm" data-action="cycle-quality">
              ${St(n)}
            </button>`}
          </div>
          <button type="button" class="btn-neon btn-neon--secondary exp-btn-sm" data-action="toggle-renderer">
            ◈ ${St(a)}（切换重载）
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
    `,r.querySelector('[data-action="resume"]')?.addEventListener("click",()=>{this.callbacks?.onResumeGame()}),r.querySelector('[data-action="restart"]')?.addEventListener("click",()=>{this.callbacks?.onRestartGame()}),r.querySelectorAll("[data-mode]").forEach(o=>{o.addEventListener("click",()=>{const l=o.getAttribute("data-mode");l&&this.callbacks?.onSelectMode?.(l)})}),r.querySelector('[data-action="toggle-mute"]')?.addEventListener("click",()=>{this.callbacks?.onToggleMute()}),r.querySelector('[data-action="cycle-quality"]')?.addEventListener("click",()=>{this.callbacks?.onCycleQuality?.()}),r.querySelector('[data-action="toggle-renderer"]')?.addEventListener("click",()=>{this.callbacks?.onToggleRenderer?.()}),r.querySelector('[data-action="title"]')?.addEventListener("click",()=>{this.callbacks?.onReturnTitle()}),this.modalHostEl.appendChild(r)}renderUpgradeOverlay(e){if(!this.modalHostEl)return;const t=e.upgradeChoices.slice(0,3),i=document.createElement("div");i.className="overlay-backdrop",i.innerHTML=`
      <section class="glass-panel" style="max-width:460px" aria-label="战术三选一强化">
        <div class="panel-eyebrow">TACTICAL OVERDRIVE</div>
        <h2 class="panel-title">战术强化三选一</h2>
        <p class="panel-subtitle">点击卡牌或按数字键 <strong>1 / 2 / 3</strong> 秒选，立即武装升格</p>
        <div class="upgrade-grid"></div>
      </section>
    `;const n=i.querySelector(".upgrade-grid");n&&t.forEach((a,r)=>{const o=a.accent||"#38e8ff",l=e.player.perks.stacks[a.id]??0,h=a.maxStacks>1?`<span class="exp-upgrade-stack">Lv.${l}/${a.maxStacks}</span>`:"",c=_S(e,a.id),d=c?`<span class="exp-synergy-badge">★ 协同进化 · ${St(c.title)}</span>`:"",u=document.createElement("button");u.type="button",u.className="upgrade-card",u.style.setProperty("--card-accent",`${c?"#f4b942":o}99`),u.innerHTML=`
          <div class="upgrade-card__icon" style="border-color:${o}70;color:${o}">
            ${St(a.icon||"⚡")}
          </div>
          <div>
            <div>
              <span class="upgrade-card__tag" style="color:${o};border-color:${o}55;background:${o}1a">
                ${St(a.tag)}
              </span>
              ${h}
              ${d}
            </div>
            <div class="upgrade-card__title">${St(a.title)}</div>
            <div class="upgrade-card__desc">${St(a.description)}</div>
          </div>
          <span class="exp-upgrade-key" style="color:${o};border-color:${o}77">${r+1}</span>
        `,u.addEventListener("click",()=>{this.callbacks?.onSelectUpgrade(a.id)}),n.appendChild(u)}),this.modalHostEl.appendChild(i)}renderResultOverlay(e){if(!this.modalHostEl)return;const t=e.phase==="victory";e.stats.stageCleared=t||e.stats.stageCleared;const i=Jr(e.stats,e.challenge);e.stats.rank=i.rank,e.stats.title=i.title,e.stats.challengeBeaten=!!(e.challenge&&e.stats.score>e.challenge.score);const n=e.settings.playerName||Yl(),a=ql(),r=a.length>0?a[0].score:0,o=q_(e.stats.score,i.rank,r);this.resultRecordedForPhase||(this.resultRecordedForPhase=!0,$_({name:n,score:Math.floor(e.stats.score),rank:i.rank,title:i.title,weapon:e.stats.dominantWeapon,cleared:e.stats.stageCleared,mode:e.stage.mode}));const l=e.challenge?(()=>{const p=Math.floor(e.stats.score)-e.challenge.score;return p>0?`
              <div class="challenge-banner exp-section" style="border-color:rgba(66,230,173,0.62);border-left-color:#42e6ad;background:rgba(12,44,34,0.52);color:#aefee0">
                <span>★ TARGET CLEAR · 已超越 <strong>${St(e.challenge.name)}</strong></span>
                <strong style="font-family:var(--font-mono)">+${p.toLocaleString("en-US")}</strong>
              </div>
            `:`
            <div class="challenge-banner exp-section">
              <span>◆ 距离超越 <strong>${St(e.challenge.name)}</strong> 还差</span>
              <strong style="font-family:var(--font-mono)">${(Math.abs(p)+1).toLocaleString("en-US")} PTS</strong>
            </div>
          `})():"",h=e.stats.noDamage&&e.stats.stageCleared?" · ★ 全程无伤":"",c=document.createElement("div");c.className="overlay-backdrop",c.innerHTML=`
      <section class="glass-panel ${t?"glass-panel--gold":""}" aria-label="战绩结算">
        <div class="panel-eyebrow">${t?"MISSION ACCOMPLISHED":"SIGNAL LOST // DEBRIEF"}</div>
        <h2 class="panel-title">${t?"苍穹净空 · 作战胜利":"突防中止 · 战绩结算"}</h2>

        <div class="exp-result-hero">
          <div class="rank-badge">${St(i.rank)}</div>
          <div class="exp-result-meta">
            <div class="exp-result-title">「${St(i.title)}」</div>
            <div class="exp-result-score" data-role="animated-score">0</div>
            <div class="exp-result-tagline">${St(n)}${h} · ${St(i.tagline)}</div>
          </div>
        </div>

        ${l}

        <div class="exp-goal-box">
          <div class="${o.pbBroken?"exp-goal-box__pb--new":""}">◆ ${St(o.pbText)}</div>
          <div>▸ ${St(o.nextRankText)}</div>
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
            <div class="stat-box__value">${of(e.stats.elapsedTime)}</div>
          </div>
          <div class="stat-box">
            <div class="stat-box__label">ARMAMENT // 主力武装</div>
            <div class="stat-box__value" style="font-size:13.5px;color:#c9b2ff">${St(af[e.stats.dominantWeapon])}</div>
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
    `;const d={playerName:n,stats:{...e.stats,chosenUpgrades:[...e.stats.chosenUpgrades]},challenge:e.challenge?{...e.challenge}:null},u=c.querySelector('[data-action="copy-card"]');u?.addEventListener("click",()=>{u.disabled||(u.disabled=!0,Q_(d).then(p=>{this.showToast(p.message)}).catch(()=>{this.showToast("战报生成失败，请重试下载 PNG")}).finally(()=>{u.disabled=!1}))}),c.querySelector('[data-action="download-card"]')?.addEventListener("click",()=>{J_(d).then(()=>{this.showToast("战报 PNG 已开始下载！")}).catch(()=>{this.showToast("下载战报失败，请稍后重试")})}),c.querySelector('[data-action="copy-challenge"]')?.addEventListener("click",()=>{z_({name:n,score:Math.floor(e.stats.score),rank:i.rank,title:i.title,mode:e.stage.mode,dailyDate:e.stage.dailySeedDate}).then(p=>{this.showToast(p.message)})}),c.querySelector('[data-action="restart"]')?.addEventListener("click",()=>{this.callbacks?.onRestartGame()}),c.querySelector('[data-action="title"]')?.addEventListener("click",()=>{this.callbacks?.onReturnTitle()}),this.modalHostEl.appendChild(c);const f=c.querySelector('[data-role="animated-score"]');f&&this.startScoreAnim(f,Math.max(0,Math.floor(e.stats.score)))}startScoreAnim(e,t){if(this.stopScoreAnim(),t<=0){e.textContent="0";return}const i=performance.now(),n=880,a=r=>{const o=Math.min(1,(r-i)/n),l=o>=1?1:1-Math.pow(2,-10*o);e.textContent=Math.floor(t*l).toLocaleString("en-US"),o<1?this.scoreAnimRaf=window.requestAnimationFrame(a):(e.textContent=t.toLocaleString("en-US"),this.scoreAnimRaf=null)};this.scoreAnimRaf=window.requestAnimationFrame(a)}stopScoreAnim(){this.scoreAnimRaf!==null&&typeof window<"u"&&(window.cancelAnimationFrame(this.scoreAnimRaf),this.scoreAnimRaf=null)}formatQualityButtonText(e,t){const i=Xh(e);return e==="auto"?`画质：${i} (${Xh(t)})`:`画质：${i}`}updateQualityButtonsText(e,t){if(!this.modalHostEl)return;const i=this.formatQualityButtonText(e,t);this.modalHostEl.querySelectorAll('[data-action="cycle-quality"]').forEach(a=>{a.textContent=i})}updateMuteButtonsText(e){if(!this.modalHostEl)return;this.modalHostEl.querySelectorAll('[data-action="toggle-mute"]').forEach(i=>{i.setAttribute("aria-pressed",e?"true":"false"),i.classList.contains("exp-mute-pill")&&(i.classList.toggle("exp-mute-pill--muted",e),i.classList.toggle("exp-mute-pill--on",!e)),i.textContent=e?"🔇 声音：已静音":"🔊 声音：已开启"})}ensureScopedStyles(){if(typeof document>"u"||document.getElementById(Vd))return;const e=document.createElement("style");e.id=Vd,e.textContent=j_,document.head.appendChild(e)}unmountListeners(){typeof window<"u"&&(window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("blur",this.handleAutoPause)),typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityChange)}}const i2=["bg_stage1","player_jet","wingman","enemy_scout","enemy_gunship","enemy_laser","enemy_shield_vanguard","enemy_splitter","enemy_splitter_child","enemy_seeker_mine","midboss_cruiser","boss_carrier"],df="neon_sky_renderer_mode_v1",n2="3d";function s2(s){if(s)return s;try{const e=window.localStorage.getItem(df);if(e==="2d"||e==="3d")return e}catch{}return n2}function a2(s){try{window.localStorage.setItem(df,s)}catch{}}async function r2(){const s=document.getElementById("game-canvas"),e=document.getElementById("ui-layer");if(!s||!e)throw new Error("Missing required DOM containers (#game-canvas or #ui-layer)");const t=document.getElementById("preflight"),i=t?.querySelector("progress");await Ms.loadAll(C=>{i&&(i.value=C*.85)});const n=Yf(),a=zd(),r=Yl(),o=H_(),l=new kp,h=new $f;let c=null;const d=Fp();d.setQualityProfile(l.getProfile());let u=s2(n.renderer),f;if(u==="3d")try{f=new jy({hudCanvas:s,assets:Ms,quality:l.getProfile()})}catch(C){console.warn("[NeonSky] WebGL 3D renderer unavailable, falling back to 2D:",C),u="2d",f=new Yh({canvas:s,quality:l.getProfile()})}else f=new Yh({canvas:s,quality:l.getProfile()});const p=new c_,v=new k_,m=new __(o),g=new t2;let M=n.autostart,_=!1;const S={reset(C){p.reset(C)},update(C,k,z){if(C.phase==="playing"){const N=C.unscaledDt>0?C.unscaledDt:k;C.stats.elapsedTime+=N,M&&(C.player.invulnTimer=Math.max(C.player.invulnTimer,.5)),n.autostart&&!_&&(C.input.isTouch||C.input.pointerDown||C.input.moveX!==0||C.input.moveY!==0?_=!0:(C.input.mode="pointer",C.input.isTouch=!1,C.input.pointerActive=!0,C.input.pointerX=270+Math.sin(C.time*1.45)*165,C.input.pointerY=740+Math.cos(C.time*.85)*36))}p.update(C,k,z)},applyUpgradeChoice(C,k){p.applyUpgradeChoice(C,k)},rollUpgradeChoices(C,k){return p.rollUpgradeChoices(C,k)},clearAllEnemyBullets(C,k,z){return p.clearAllEnemyBullets(C,k,z)}},w=new op({canvas:s,assets:Ms,renderer:f,particles:d,combat:S,stage:v,audio:m,ui:g,challenge:a,playerName:r,onFrameSample:(C,k)=>{if(h.recordFrame(C),l.recordFrame(C),c?.refresh(k),n.autostart){const z=w.getContext();z.phase==="upgrade"&&z.upgradeChoices.length>0&&w.selectUpgrade(z.upgradeChoices[0].id)}},onViewportResize:()=>{g.syncViewport(f.getViewportTransform())}}),A=()=>{const C=w.getContext();C.settings.qualityPreference=l.getPreference(),C.settings.qualityTier=l.getTier(),C.settings.rendererMode=u};if(l.onChange(C=>{d.setQualityProfile(C),f.setQualityProfile(C),g.syncViewport(f.getViewportTransform()),A(),g.sync(w.getContext())}),n.debug){const C=s.parentElement??document.body;c=new Kf(C,{getContext:()=>w.getContext(),getAudioState:()=>m.getState(),getQualityLabel:()=>l.getDebugLabel(u),getDrawCalls:()=>f.getDrawCalls(),getExposure:()=>f.getExposure?f.getExposure():null,getPerfTracker:()=>h}),window.addEventListener("keydown",k=>{!f.getExposure||!f.setExposure||(k.code==="BracketLeft"?(f.setExposure(f.getExposure()-.1),c?.refresh(performance.now(),!0)):k.code==="BracketRight"&&(f.setExposure(f.getExposure()+.1),c?.refresh(performance.now(),!0)))})}w.getContext().settings.muted=o,w.getContext().settings.gameMode=n.mode??a?.mode??"campaign",A(),m.setMuted(o);const y=w.getUICallbacks();g.mount(e,{...y,onToggleMute:()=>{y.onToggleMute(),lf(w.getContext().settings.muted)},onCycleQuality:()=>{l.cyclePreference()},onSetQuality:C=>{l.setPreference(C)},onToggleRenderer:()=>{const C=u==="3d"?"2d":"3d";a2(C);const k=new URL(window.location.href);k.searchParams.set("renderer",C),window.location.href=k.toString()},onSelectMode:C=>{const k=w.getContext();k.settings.gameMode=C,k.stage.mode=C,g.sync(k)}}),g.syncViewport(f.getViewportTransform()),g.sync(w.getContext());const b=["pointerup","touchend","click","keydown"];let R=!1;const x=()=>{if(R){R=!1;for(const C of b)window.removeEventListener(C,D,!0)}},D=()=>{m.unlock(),m.isRunning()&&x()},I=()=>{if(!(R||m.isRunning())){R=!0;for(const C of b)window.addEventListener(C,D,{capture:!0,passive:!0})}};I(),m.onStateChange(()=>{m.isRunning()?x():I()});const B=()=>{const C=document.hidden;m.onVisibilityChange(C),!C&&!m.isRunning()&&I()};document.addEventListener("visibilitychange",B),window.addEventListener("pageshow",()=>{m.onVisibilityChange(!1),m.isRunning()||I()}),window.addEventListener("focus",()=>{document.hidden||(m.unlock(),m.isRunning()||I())}),window.addEventListener("hashchange",()=>{const C=zd(),k=w.getContext();k.challenge=C,g.sync(k)});const L=()=>(w.getContext().phase!=="playing"&&w.startNewRun(),w.getContext()),O=()=>{const C=w.getContext(),k={};for(const z of i2)k[z]=Ms.isUsingRealAsset(z);return{phase:C.phase,time:Number(C.time.toFixed(2)),player:{x:Math.round(C.player.x),y:Math.round(C.player.y),hp:C.player.hp,maxHp:C.player.maxHp,shield:C.player.shield,maxShield:C.player.maxShield,energy:Math.round(C.player.energy),maxEnergy:C.player.maxEnergy,weaponType:C.player.weaponType,weaponLevel:C.player.weaponLevel,wingmen:C.player.wingmen,alive:C.player.alive,invulnTimer:Number(C.player.invulnTimer.toFixed(2)),skillCooldowns:{...C.player.skillCooldowns},perks:{...C.player.perks.stacks}},stage:v.getDebugState(C),boss:{...C.boss},stats:{...C.stats,chosenUpgrades:[...C.stats.chosenUpgrades]},challenge:C.challenge?{...C.challenge}:null,upgradeChoices:C.upgradeChoices.map(z=>({...z})),leadingBulletY:C.playerBullets.length?Math.min(...C.playerBullets.map(z=>z.y)):null,counts:{enemies:C.enemies.length,playerBullets:C.playerBullets.length,enemyBullets:C.enemyBullets.length,pickups:C.pickups.length,particles:C.particles.filter(z=>z.active).length,telegraphs:C.telegraphs.length},assets:{progress:Ms.getLoadProgress(),realLoaded:k}}};if(window.__NEON_SKY_DEBUG__={getState:O,startGame:()=>w.startNewRun(),restartGame:()=>w.startNewRun(),pause:()=>w.pause(),resume:()=>w.resume(),returnToTitle:()=>w.returnToTitle(),jumpToStageTime:C=>{const k=L();return v.jumpToStageTime(k,C),k.stats.elapsedTime=Math.max(k.stats.elapsedTime,Math.max(0,C)),g.sync(k),O()},spawnMidBoss:()=>{const C=L();return v.spawnMidBossNow(C),C.stats.elapsedTime=Math.max(C.stats.elapsedTime,100),g.sync(C),O()},spawnBoss:()=>{const C=L();return v.spawnBossNow(C),C.stats.elapsedTime=Math.max(C.stats.elapsedTime,185),g.sync(C),O()},setBossPhase:C=>{const k=L();let z=k.enemies.find(N=>N.isBoss);return z||(v.spawnBossNow(k),k.stats.elapsedTime=Math.max(k.stats.elapsedTime,185),z=k.enemies.find(N=>N.isBoss)),z&&(z.aiData.introDone=1,z.aiData.invuln=0,z.y=Math.max(z.y,166),C===1?(z.phase=1,k.boss.phase=1,z.hp=z.maxHp):C===2?(z.phase=1,z.hp=Math.floor(z.maxHp*.64)):(z.phase=2,z.hp=Math.floor(z.maxHp*.29)),k.boss.hp=z.hp),O()},grantFullEnergy:()=>{const C=w.getContext();return C.player.energy=C.player.maxEnergy,C.player.skillCooldowns.emp=0,C.player.skillCooldowns.storm=0,C.player.skillCooldowns.beam=0,C.player.energy},setWeapon:(C,k=5,z)=>{const N=L();N.player.weaponType=C,N.player.weaponLevel=Math.max(1,Math.min(5,Math.floor(k))),typeof z=="number"&&(N.player.wingmen=Math.max(0,Math.min(4,Math.floor(z))),ya(N))},triggerUpgrade:()=>{const C=L(),k=p.rollUpgradeChoices(C,3);return k.length>0&&(C.upgradeChoices=k,C.stage.pendingUpgrade=!1,C.phase="upgrade",C.pushAudio("upgrade_open",1),g.sync(C)),C.upgradeChoices.map(z=>({...z}))},selectUpgrade:C=>{const k=w.getContext();if(k.phase==="upgrade")if(typeof C=="number"){const z=k.upgradeChoices[C];z&&w.selectUpgrade(z.id)}else w.selectUpgrade(C)},triggerSkill:C=>{L(),w.triggerSkill(C)},finishBoss:()=>{const C=L();let k=C.enemies.find(z=>z.isBoss);if(k||(v.spawnBossNow(C),C.stats.elapsedTime=Math.max(C.stats.elapsedTime,185),k=C.enemies.find(z=>z.isBoss)),k){k.aiData.introDone=1,k.aiData.invuln=0,k.y=Math.max(k.y,166),k.phase=3,C.boss.phase=3;for(const z of k.turrets)z.destroyed=!0,z.hp=0;C.boss.turretsRemaining=0,k.hp>0&&(C.stats.score+=k.scoreValue,C.stats.enemiesKilled+=1),k.hp=0,C.boss.hp=0}return O()},triggerGameOver:()=>{const C=L();return C.player.shield=0,C.player.hp=0,C.player.alive=!1,C.phase="gameover",C.pushAudio("gameover_jingle",1),g.sync(C),O()},setInvincible:C=>{M=C},getPerfStats:()=>h.getSnapshot(),resetPerfStats:()=>h.reset(),getAudioState:()=>m.getState(),getQualityLabel:()=>l.getDebugLabel(u),setQualityPreference:C=>l.setPreference(C),getViewportTransform:()=>f.getViewportTransform(),getDrawCalls:()=>f.getDrawCalls(),getRendererMode:()=>u,setExposure:C=>f.setExposure?.(C),getExposure:()=>f.getExposure?f.getExposure():null,clientToGame:(C,k)=>f.clientToGame?f.clientToGame(C,k,s.getBoundingClientRect()):null,setMode:C=>{const k=w.getContext();k.settings.gameMode=C,k.stage.mode=C,g.sync(k)},spawnNewEnemiesShowcase:()=>{const C=L();C.enemies.length=0,C.enemyBullets.length=0,C.telegraphs.length=0,C.playerBullets.length=0,C.screen.bannerTimer=0,C.screen.bannerText="",C.screen.bannerSubtext="";const k=Sr(C,108,265,{targetY:265,hpScale:6});k.aiData.step=1,k.aiData.homeX=108,k.fireTimer=9;const z=Yi(C,272,255,{targetY:255,hpScale:6});z.aiData.step=1,z.aiData.homeX=272,z.fireTimer=9;const N=Yi(C,218,378,{isChild:!0,vx:-10,hpScale:4});N.fireTimer=9;const X=Yi(C,326,378,{isChild:!0,vx:10,hpScale:4});X.fireTimer=9;const Z=Ol(C,434,270,{hpScale:6});return Z.aiData.step=1,Z.aiData.lockTimer=6,Z.vy=0,O()}},f.resize(),g.syncViewport(f.getViewportTransform()),w.start(),i&&(i.value=1),requestAnimationFrame(()=>t?.remove()),(n.autostart||n.seek!==null)&&(w.startNewRun(),n.seek!==null)){const C=w.getContext();v.jumpToStageTime(C,n.seek),C.stats.elapsedTime=Math.max(C.stats.elapsedTime,n.seek),g.sync(C)}}r2();
