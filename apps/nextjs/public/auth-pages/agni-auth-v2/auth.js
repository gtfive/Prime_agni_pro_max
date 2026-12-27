(() => {
  "use strict";
  const canvas=document.getElementById("backgroundCanvas");
  const ctx=canvas&&canvas.getContext("2d");
  if(ctx){
    let W=0,H=0,DPR=1,last=0,holdTimer=null,holdInterval=null,isHolding=false,lastPointer=null;
    const sparks=[],rockets=[],stars=[];
    const palettes=[["#ff6b2c","#ffc46b","#ff315d"],["#ff8b3d","#ffe0a0","#e84b28"],["#ff5d36","#ffb45e","#ffdf8a"],["#f05a28","#f8a14a","#ff477e"]];
    let palette=palettes[0],paletteIndex=0;
    const rand=(a,b)=>Math.random()*(b-a)+a;
    function resize(){DPR=Math.min(window.devicePixelRatio||1,2);W=innerWidth;H=innerHeight;canvas.width=Math.floor(W*DPR);canvas.height=Math.floor(H*DPR);canvas.style.width=W+"px";canvas.style.height=H+"px";ctx.setTransform(DPR,0,0,DPR,0,0);stars.length=0;for(let i=0;i<Math.min(100,Math.floor(W/9));i++)stars.push({x:rand(0,W),y:rand(0,H),s:rand(.4,1.5),a:rand(.15,.65),p:rand(0,6.28)});}
    function burst(x,y,count=34,power=1){for(let i=0;i<count;i++){const a=rand(0,Math.PI*2),v=rand(1.2,5.2)*power;sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-rand(.2,1.5),life:rand(35,75),max:75,size:rand(1,3.2),color:palette[Math.floor(rand(0,palette.length))],drag:.985});}}
    function launch(x=rand(W*.12,W*.88),targetY=rand(H*.18,H*.7)){rockets.push({x,y:H+10,target:targetY,vx:rand(-1.4,1.4),vy:rand(-8,-12),color:palette[Math.floor(rand(0,palette.length))],trail:[]});}
    function pointerBurst(x,y){burst(x,y,30,1.05);launch(x,Math.max(70,y-rand(70,170)));}
    function frame(t){const dt=Math.min((t-last)/16.67||1,2);last=t;ctx.clearRect(0,0,W,H);
      for(const s of stars){s.p+=.018*dt;ctx.globalAlpha=s.a*(.65+.35*Math.sin(s.p));ctx.fillStyle="#fff1d9";ctx.fillRect(s.x,s.y,s.s,s.s);}
      ctx.globalAlpha=1;
      for(let i=rockets.length-1;i>=0;i--){const r=rockets[i];r.x+=r.vx*dt;r.y+=r.vy*dt;r.vy+=.13*dt;r.trail.push({x:r.x,y:r.y});if(r.trail.length>9)r.trail.shift();ctx.beginPath();r.trail.forEach((p,j)=>j?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.strokeStyle=r.color;ctx.globalAlpha=.6;ctx.lineWidth=2;ctx.stroke();ctx.globalAlpha=1;ctx.fillStyle="#fff1d4";ctx.fillRect(r.x-1.5,r.y-1.5,3,3);if(r.y<=r.target||r.vy>=-1){burst(r.x,r.y,48,1.15);rockets.splice(i,1);}}
      for(let i=sparks.length-1;i>=0;i--){const p=sparks[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=p.drag;p.vy=p.vy*p.drag+.055*dt;p.life-=dt;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,p.size,p.size*1.8);if(p.life<=0)sparks.splice(i,1);}
      ctx.globalAlpha=1;requestAnimationFrame(frame);
    }
    resize();addEventListener("resize",resize);requestAnimationFrame(frame);
    setInterval(()=>{paletteIndex=(paletteIndex+1)%palettes.length;palette=palettes[paletteIndex];if(Math.random()>.3)launch();},4200);
    setInterval(()=>launch(),7000);
    addEventListener("pointerdown",e=>{lastPointer={x:e.clientX,y:e.clientY};isHolding=false;clearTimeout(holdTimer);clearInterval(holdInterval);holdTimer=setTimeout(()=>{isHolding=true;burst(e.clientX,e.clientY,24,1.15);holdInterval=setInterval(()=>{if(lastPointer)burst(lastPointer.x,lastPointer.y,7,.7);},170);},260);});
    addEventListener("pointermove",e=>{if(e.buttons&&lastPointer){const dx=e.clientX-lastPointer.x,dy=e.clientY-lastPointer.y;if(Math.hypot(dx,dy)>14){if(isHolding)burst(e.clientX,e.clientY,8,.65);lastPointer={x:e.clientX,y:e.clientY};}}});
    addEventListener("pointerup",e=>{clearTimeout(holdTimer);clearInterval(holdInterval);if(!isHolding)pointerBurst(e.clientX,e.clientY);else burst(e.clientX,e.clientY,22,.9);lastPointer=null;isHolding=false;});
    addEventListener("pointercancel",()=>{clearTimeout(holdTimer);clearInterval(holdInterval);lastPointer=null;isHolding=false;});
  }
  const $=id=>document.getElementById(id);
  const loginForm=$("loginForm"),signupForm=$("signupForm");
  if(loginForm)loginForm.addEventListener("submit",e=>{e.preventDefault();const email=$("loginEmail").value.trim(),pass=$("loginPassword").value,msg=$("formMessage");if(!email||!pass){msg.textContent="Please enter your email and password.";return;}msg.textContent="UI preview only — connect the authentication backend to sign in.";});
  if(signupForm)signupForm.addEventListener("submit",e=>{e.preventDefault();const name=$("fullName").value.trim(),email=$("signupEmail").value.trim(),pass=$("signupPassword").value,confirm=$("confirmPassword").value,msg=$("formMessage");if(name.length<2){msg.textContent="Please enter your full name.";return;}if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)){msg.textContent="Please enter a valid email address.";return;}if(pass.length<8){msg.textContent="Password must be at least 8 characters.";return;}if(pass!==confirm){msg.textContent="Passwords do not match.";return;}msg.textContent="Sign-up UI validated. Connect the authentication backend to create your account.";});
  const forgot=$("forgotLink");if(forgot)forgot.addEventListener("click",e=>{e.preventDefault();const msg=$("formMessage");if(msg)msg.textContent="Password recovery will be available after the authentication backend is connected.";});
  document.querySelectorAll("[data-demo-social]").forEach(b=>b.addEventListener("click",()=>{const m=$("formMessage");if(m)m.textContent="Social sign-in will work after Google/Facebook OAuth is configured."; }));
})();