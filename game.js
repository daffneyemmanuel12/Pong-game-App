// Pong — vanilla JS
(() => {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const width = canvas.width, height = canvas.height;
  const paddleWidth = 16, paddleHeight = 110, paddleSpeed = 6, ballRadius = 10, initialBallSpeed = 5;

  const left = {x:20,y:(height-paddleHeight)/2,w:paddleWidth,h:paddleHeight,dy:0,score:0,up:false,down:false};
  const right = {x:width-paddleWidth-20,y:(height-paddleHeight)/2,w:paddleWidth,h:paddleHeight,dy:0,score:0,up:false,down:false};
  const ball = {x:width/2,y:height/2,r:ballRadius,vx:initialBallSpeed*(Math.random()<0.5?1:-1),vy:(Math.random()*4-2)};
  let paused=false, aiEnabled=false, lastTime=0;

  const scoreEl=document.getElementById('score'), modeEl=document.getElementById('mode');

  function resetBall(dir=null){ball.x=width/2;ball.y=height/2;const d=dir||(Math.random()<0.5?1:-1);ball.vx=initialBallSpeed*d;ball.vy=(Math.random()*4-2);}
  function resetGame(){left.score=0;right.score=0;left.y=(height-left.h)/2;right.y=(height-right.h)/2;resetBall();updateUI();}
  function updateUI(){scoreEl.textContent=`${left.score} : ${right.score}`;modeEl.textContent=`Mode: ${aiEnabled?'Single-player (AI)':'2-Player'}`;}
  window.addEventListener('keydown',e=>{if(e.key==='w'||e.key==='W')left.up=true;if(e.key==='s'||e.key==='S')left.down=true;if(e.key==='ArrowUp')right.up=true;if(e.key==='ArrowDown')right.down=true;if(e.key==='p'||e.key==='P')paused=!paused;if(e.key==='Enter'){aiEnabled=!aiEnabled;updateUI();}if(e.key==='r'||e.key==='R')resetGame();});
  window.addEventListener('keyup',e=>{if(e.key==='w'||e.key==='W')left.up=false;if(e.key==='s'||e.key==='S')left.down=false;if(e.key==='ArrowUp')right.up=false;if(e.key==='ArrowDown')right.down=false;});

  function aiMove(p,b){const c=p.y+p.h/2;const s=4.2;if(b.y<c-6)p.y-=s;else if(b.y>c+6)p.y+=s;p.y=Math.max(0,Math.min(height-p.h,p.y));}
  function update(){if(paused)return;if(left.up)left.y-=paddleSpeed;if(left.down)left.y+=paddleSpeed;if(!aiEnabled){if(right.up)right.y-=paddleSpeed;if(right.down)right.y+=paddleSpeed;}else aiMove(right,ball);left.y=Math.max(0,Math.min(height-left.h,left.y));right.y=Math.max(0,Math.min(height-right.h,right.y));ball.x+=ball.vx;ball.y+=ball.vy;
    if(ball.y-ball.r<0||ball.y+ball.r>height)ball.vy*=-1;
    if(ball.x-ball.r<left.x+left.w&&ball.y>left.y&&ball.y<left.y+left.h){ball.x=left.x+left.w+ball.r;ball.vx*=-1;ball.vy=((ball.y-(left.y+left.h/2))/(left.h/2))*6;ball.vx*=1.05;}
    if(ball.x+ball.r>right.x&&ball.y>right.y&&ball.y<right.y+right.h){ball.x=right.x-ball.r;ball.vx*=-1;ball.vy=((ball.y-(right.y+right.h/2))/(right.h/2))*6;ball.vx*=1.05;}
    if(ball.x<0){right.score++;resetBall(1);updateUI();}
    else if(ball.x>width){left.score++;resetBall(-1);updateUI();}
  }
  function draw(){ctx.fillStyle='#071021';ctx.fillRect(0,0,width,height);ctx.fillStyle='rgba(255,255,255,0.06)';for(let y=20;y<height-20;y+=30)ctx.fillRect(width/2-2,y,4,18);ctx.fillStyle='#e6eef8';ctx.fillRect(left.x,left.y,left.w,left.h);ctx.fillRect(right.x,right.y,right.w,right.h);ctx.fillStyle='#34d399';ctx.beginPath();ctx.arc(ball.x,ball.y,ball.r,0,Math.PI*2);ctx.fill();if(paused){ctx.fillStyle='rgba(0,0,0,0.5)';ctx.fillRect(0,0,width,height);ctx.fillStyle='white';ctx.font='36px sans-serif';ctx.textAlign='center';ctx.fillText('PAUSED',width/2,height/2);}}
  function loop(ts){if(!lastTime)lastTime=ts;update();draw();requestAnimationFrame(loop);}resetGame();requestAnimationFrame(loop);
})();