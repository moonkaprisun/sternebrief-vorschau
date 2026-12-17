'use strict';

// Original single-stroke letterforms for the three German specimen letters.
// Coordinates are in nib units, y = 0 is the baseline. | lifts the pen,
// / saves a mark (an i dot or t crossbar) for the next break in the word.
window.Handwriting = (() => {
  const script = {
    a:[11,'8 -8 C6 -14 -1 -7 1 -2 Q3 3 8 -8 C7 -4 7 3 12 -3',
      '8 -8 Q6 -13 2 -8 C-2 -2 1 4 6 -4 L9 -10 Q6 4 12 -3'],
    b:[11,'0 -3 C6 -12 8 -25 4 -21 C1 -19 1 -5 2 0 Q4 -12 8 -10 C13 -8 6 4 3 -1 Q4 1 12 -3',
      '0 -4 C3 -8 8 -22 5 -22 C1 -22 1 -6 2 0 C4 -7 6 -12 9 -9 C12 -6 7 1 4 0 Q4 -2 12 -4'],
    c:[9,'8 -8 C8 -14 0 -9 1 -3 Q2 3 10 -3','7 -9 Q7 -12 4 -10 C-2 -5 0 5 10 -3'],
    d:[12,'8 -8 C6 -14 -2 -5 1 -1 C4 3 8 -7 9 -13 L10 -22 C8 -14 5 7 13 -3',
      '9 -8 Q6 -12 3 -8 C-1 -5 0 2 4 -1 C9 -4 11 -23 10 -21 Q6 7 13 -3'],
    e:[9,'0 -4 C5 -4 10 -10 6 -10 C2 -11 0 -5 2 -2 Q4 2 10 -3',
      '0 -3 C4 -5 10 -8 7 -10 C5 -12 1 -8 1 -5 C1 1 6 1 10 -3',
      '0 -4 Q8 -6 7 -9 C6 -13 0 -8 2 -3 Q4 2 10 -4'],
    f:[9,'0 -3 C5 -9 10 -23 6 -22 C2 -22 3 -9 4 4 C6 15 0 12 3 1 Q4 -3 10 -4/0 -9 Q4 -10 10 -10',
      '3 6 C3 -4 2 -23 8 -21 Q9 -21 9 -18/0 -9 L10 -10'],
    g:[12,'8 -8 C4 -15 -3 0 3 0 C7 -1 9 -11 9 -10 C8 -2 9 10 5 12 C0 15 -2 6 13 -3',
      '8 -8 Q5 -13 2 -7 C-2 -1 2 5 8 -6 L9 -10 C9 2 9 13 3 12 Q-5 10 13 -3'],
    h:[12,'0 -3 C6 -12 7 -25 4 -22 C1 -20 2 -5 1 0 C5 -10 10 -14 9 -6 Q8 3 13 -3',
      '1 -21 Q2 -14 1 0 C4 -7 9 -16 9 -5 Q9 2 13 -3'],
    i:[5,'0 -4 Q2 -6 2 -10 C1 -6 1 4 6 -3/2 -16 L2.2 -15.1',
      '2 -10 Q0 4 6 -3/2 -15 L2.4 -16.3'],
    j:[6,'1 -7 L3 -10 C4 4 4 13 -1 12 C-5 11 -2 6 7 -3/3 -16 L3.2 -15'],
    k:[11,'0 -3 C5 -12 7 -23 4 -22 C1 -21 1 -4 1 0|9 -11 Q6 -7 2 -5 C5 -6 7 3 12 -2',
      '2 -21 Q2 -13 1 0 Q5 -11 8 -10 C10 -9 6 -6 3 -5 Q8 2 12 -3'],
    l:[6,'0 -3 C6 -12 6 -23 3 -21 C0 -19 0 -8 1 -3 Q2 2 7 -3',
      '0 -4 C4 -10 7 -24 3 -22 C0 -20 0 -8 2 -2 Q3 1 7 -3',
      '1 -21 C1 -16 -1 7 7 -3'],
    m:[18,'1 -10 Q2 -6 1 0 C4 -10 8 -15 7 -1 C10 -11 15 -15 14 -5 Q14 3 19 -3',
      '0 -4 L2 -10 L1 0 Q8 -18 7 -1 C13 -13 15 -11 15 -4 Q15 2 19 -3'],
    n:[12,'1 -10 L1 0 C5 -11 10 -14 9 -5 Q8 3 13 -3',
      '0 -4 Q2 -6 2.2 -10 L1 0 C4 -7 9 -15 9 -6 C9 -1 10 1 13 -3',
      '1 -10 Q2 -6 1 -1 C3 -7 9 -15 9 -6 Q9 3 13 -3'],
    o:[11,'8 -9 C4 -13 -1 -6 2 -1 C6 3 11 -6 8 -9 C6 -11 5 -5 12 -5',
      '9 -8 C6 -14 0 -8 1 -3 C2 3 9 0 9 -8 Q8 -10 7 -10'],
    p:[11,'0 -5 L2 -10 Q1 -2 1 11 Q1 -4 5 -8 C10 -15 13 -1 4 0 Q4 -1 12 -3'],
    q:[12,'9 -9 C5 -13 -2 -5 2 -1 Q6 1 9 -10 L9 11 Q10 6 13 5'],
    r:[9,'0 -4 Q3 -9 2 -11 L1 0 Q4 -12 9 -9',
      '0 -4 C4 -11 3 -13 2 -11 Q1 -8 6 -9 Q4 4 10 -3',
      '1 -10 L1 0 C2 -6 5 -12 9 -10'],
    s:[9,'0 -4 C4 -7 7 -13 5 -11 C2 -8 10 -4 6 -1 Q3 1 1 -2 Q5 1 10 -3',
      '8 -9 C6 -13 0 -10 2 -7 C4 -5 11 -4 6 -1 Q3 1 0 -1',
      '0 -4 C3 -6 7 -13 6 -11 C4 -8 9 -4 6 -1 Q3 1 1 -1'],
    t:[7,'3 -17 C2 -12 -1 6 8 -3/-1 -9 Q5 -10 9 -10',
      '0 -4 Q4 -14 3 -18 C3 -12 -2 6 8 -3/-1 -10 L8 -11'],
    u:[12,'1 -10 C-1 6 6 1 9 -10 C8 -3 8 3 13 -3',
      '0 -4 L2 -10 C0 -1 3 6 9 -10 Q7 4 13 -3'],
    v:[10,'0 -10 C3 -11 0 10 8 -7 C10 -13 5 -10 11 -7'],
    w:[16,'0 -9 C1 -14 0 8 7 -4 L8 -9 C8 -4 8 6 14 -6 Q15 -12 13 -10 Q13 -7 17 -7'],
    x:[10,'1 -10 Q5 -5 10 0|9 -11 L0 0'],
    y:[11,'1 -10 C-1 4 6 2 9 -10 Q10 13 3 12 C-5 11 4 4 12 -3'],
    z:[10,'1 -8 Q4 -11 9 -10 L1 -1 Q8 -3 11 -1'],
    ß:[14,'0 3 C2 -9 0 -21 8 -21 C15 -21 8 -11 5 -10 C17 -11 12 4 6 -1 Q8 1 15 -3'],
    A:[17,'-2 2 C4 -7 8 -21 11 -21 C10 -17 12 -1 17 0|-1 -7 L15 -9'],
    B:[16,'3 1 Q4 -13 3 -19|-1 -15 C3 -25 21 -24 14 -15 Q11 -11 5 -10 C19 -13 21 -2 8 0 Q1 1 1 -3'],
    C:[16,'15 -15 C19 -27 4 -22 1 -9 Q-1 6 16 -3'],
    D:[18,'4 -19 L4 -1|-1 -15 C1 -25 19 -23 17 -11 C16 -2 4 3 1 -1 Q0 -3 3 -4'],
    E:[14,'13 -17 C16 -26 -2 -21 5 -13 Q7 -11 10 -12 C-5 -11 -1 7 15 -3'],
    F:[15,'5 -20 C5 -15 4 -5 3 1|0 -18 Q6 -22 17 -21|0 -9 L12 -11'],
    G:[18,'16 -15 C17 -24 5 -23 2 -11 C-2 5 12 1 15 -10 Q15 -3 14 2|9 -8 L18 -10'],
    H:[18,'3 -21 Q4 -10 1 0|16 -22 Q12 -2 16 0|-2 -8 Q6 -12 18 -11'],
    I:[9,'0 -19 Q7 -21 10 -20|6 -19 Q3 -8 3 -1|-1 0 Q6 0 10 -2'],
    J:[12,'0 -19 Q6 -21 14 -21|10 -20 C8 -11 10 9 2 8 Q-4 5 4 -2'],
    K:[17,'3 -21 Q3 -7 2 0|16 -22 Q10 -16 3 -9 Q5 -12 10 -5 Q15 1 19 -2'],
    L:[16,'0 -7 C6 -11 15 -26 9 -23 C5 -22 5 -11 3 -5 C-1 4 -5 0 0 -1 C6 -3 10 3 17 -3',
      '-1 -9 C10 -12 14 -26 8 -22 C4 -19 6 -9 2 -3 C-4 4 -4 -2 2 -2 C9 -2 11 3 17 -3'],
    M:[22,'0 0 Q2 -13 3 -21 C5 -22 7 -9 9 -4 C11 -7 16 -21 18 -22 Q17 1 23 -2'],
    N:[19,'1 0 L3 -21 Q3 -23 14 -1 Q17 -17 17 -22'],
    O:[18,'13 -19 C6 -24 -2 -7 3 -1 C11 5 21 -13 14 -20 Q10 -23 8 -19'],
    P:[16,'3 -19 L2 0|-1 -15 C1 -24 18 -25 15 -15 Q13 -9 5 -9'],
    Q:[19,'14 -19 C6 -25 -3 -5 4 0 C15 3 20 -19 13 -21 L9 -20|9 -6 L20 4'],
    R:[17,'4 -20 L2 0|-1 -16 C3 -23 17 -24 15 -16 Q13 -11 5 -10 C10 -10 12 1 19 -1'],
    S:[16,'15 -17 C17 -26 -6 -20 5 -13 C9 -10 17 -8 14 -4 C10 2 -2 2 1 -4'],
    T:[18,'-2 -18 Q4 -21 20 -21|10 -20 C9 -10 6 2 10 0'],
    U:[18,'2 -20 C-1 10 12 3 15 -21 Q12 1 19 -3'],
    V:[17,'-1 -18 Q1 -28 6 0 C9 -4 12 -16 18 -22'],
    W:[24,'-1 -17 C2 -29 1 -2 5 0 C8 -3 11 -15 12 -17 C13 -12 13 -5 16 0 C21 -7 22 -17 24 -22'],
    X:[18,'1 -19 C3 -21 11 -2 18 -1|16 -20 L0 0'],
    Y:[17,'0 -19 Q6 -5 9 -8 L16 -21|9 -9 L6 1'],
    Z:[16,'0 -17 Q4 -21 16 -20 L0 0 Q9 -2 17 -1'],
    ',':[5,'2 -1 Q3 1 0 4'], '.':[5,'2 -.8 L2.3 -.1'], ':':[5,'2 -9 L2.4 -8|2 0 L2.2 -.8'],
    '!':[6,'3 -20 Q2 -11 2 -6|2 -.6 L2.5 0'],
    '?':[12,'0 -15 C0 -22 11 -22 10 -16 C10 -12 4 -11 4 -6|4 -1 L4.3 -.2'],
    '&':[18,'16 -10 C9 3 -2 2 2 -6 C4 -11 14 -15 9 -20 C2 -23 1 -10 17 1'],
    '-':[9,'1 -6 L8 -7'], '–':[13,'1 -6 L12 -7'],
    '0':[12,'6 -18 C-1 -18 -2 2 6 0 C12 -1 13 -19 6 -18'],
    '1':[9,'0 -12 L7 -19 L5 0'], '2':[12,'0 -14 C4 -24 18 -19 0 0 L12 -1'],
    '3':[12,'0 -16 C10 -23 15 -15 4 -10 C16 -12 9 4 0 -1'],
    '4':[12,'7 -19 L0 -6 L12 -7|9 -14 L8 0'], '5':[12,'11 -18 L2 -17 L2 -10 C16 -14 11 4 0 -1'],
    '6':[12,'10 -19 C2 -15 -4 0 5 0 C13 0 12 -15 1 -9'], '7':[12,'0 -18 L12 -18 L3 0|2 -9 L11 -10'],
    '8':[12,'6 -10 C13 -15 11 -22 4 -18 C-6 -11 16 -10 9 -2 C2 4 -4 -4 6 -10'],
    '9':[12,'10 -14 C9 -21 0 -20 1 -13 C1 -6 9 -10 10 -16 Q11 -4 3 0']
  };
  for (const [letter, base] of Object.entries({ä:'a',ö:'o',ü:'u',Ä:'A',Ö:'O',Ü:'U'})) {
    const [advance,...forms] = script[base];
    const y = advance > 13 ? -26 : -15;
    script[letter]=[advance,...forms.map(s=>s+'/'+(advance*.26)+' '+y+' L'+(advance*.28)+' '+(y-1)+'|'+(advance*.7)+' '+y+' L'+(advance*.73)+' '+(y-1.3))];
  }

  const size = 1254;
  const onPaper = (x,y) => [58 + .99075*x + .13572*y, 354 - .13572*x + .99075*y];
  const distance = (a,b) => Math.hypot(a[0]-b[0], a[1]-b[1]);
  const mix = (a,b,t) => a+(b-a)*t;
  function sample(stroke, transform) {
    const data = stroke.match(/[QCL]|-?(?:\d*\.)?\d+/g);
    let at = 0;
    const point = () => transform(+data[at++],+data[at++]);
    const points = [point()];
    while (at < data.length) {
      const type=data[at++], a=points.at(-1), b=point();
      const c=type==='L' ? b : point(), d=type==='C' ? point() : c;
      const n=Math.max(2, Math.ceil((distance(a,b)+distance(b,c)+distance(c,d))/1.08));
      for (let j=1; j<=n; j++) {
        const t=j/n, v=1-t;
        points.push([0,1].map(k=>type==='L' ? mix(a[k],b[k],t) : type==='Q'
          ? v*v*a[k]+2*v*t*b[k]+t*t*c[k]
          : v*v*v*a[k]+3*v*v*t*b[k]+3*v*t*t*c[k]+t*t*t*d[k]));
      }
    }
    return points;
  }

  // Reproducible pen paths. Vary rhythm and slant by word, forms by character.
  function compose(lines) {
    let seed=9325753;
    const range=(a,b)=>mix(a,b,((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    const strokes=[];
    let heart;
    for (const [row,line] of lines.entries()) {
      if (!line || [...line].some(ch=>ch!==' ' && !script[ch])) return null;
      const words=line.split(/\s+/);
      const offsets=[81,74,79,80,74,92], baselines=[137,249,337,447,533,640];
      const origin=offsets[row], base=baselines[row];
      const caps=[3.05,2.52,2.52,2.52,2.52,2.95];
      const lengths=[665,673,849,844,855,753];
      let advance=0;
      const sequence=words.map(word=>{
        const slant=range(.145,.26), width=range(.966,1.04), speed=range(.82,1.1);
        const letters=[...word].map(ch=>{
          const [step,...forms]=script[ch];
          const form=forms[Math.floor(range(0,forms.length))];
          const sx=width*range(.92,1.085), sy=range(.905,1.105);
          const x=advance, y=range(-.64,.64);
          advance+=step*sx+range(.28,1.46);
          return {form,x,y,sx,sy,slant:slant+range(-.06,.06)};
        });
        advance+=range(7.7,11.8);
        return {letters,speed};
      });
      const scale=Math.min(caps[row], lengths[row]/(advance-9));
      const sy=Math.min(caps[row],scale*1.11);
      const slope=[-.018,.004,-.009,.008,-.006,-.022][row];
      const wave=x=>1.15*Math.sin(x/22+row)+.45*Math.sin(x/7+row)+x*slope;
      for (let w=0; w<sequence.length; w++) {
        const {letters,speed}=sequence[w];
        const marks=[];
        let last;
        const write=(points,mark=false)=>{
          const gap=last ? 'lift' : w ? 'word' : 'line';
          const s={gap,points,speed,scale,mark,row};
          last=s;
          strokes.push(s);
        };
        for (const letter of letters) {
          const {form,x,y,sx,sy:height,slant}=letter;
          const transform=(px,py)=>{
            const dx=x+(px-py*slant)*sx+range(-.19,.19);
            const dy=y+py*height+wave(dx)+range(-.22,.22);
            return onPaper(origin+scale*dx,base+sy*dy);
          };
          const [main,...after]=form.split('/');
          for(const [i,path] of main.split('|').entries()) {
            const points=sample(path,transform);
            const end=last?.points.at(-1);
            const [px,py]=path.split(' ').map(Number);
            if(i===0 && end && px<=3 && py>=-10 && py<=-3 && distance(end,points[0])<8.7*scale) {
              // Join only compatible exits and lead-ins, leaving deliberate pen lifts.
              const start=points[0], reach=distance(end,start);
              for(let k=1; k<6; k++) {
                const f=k/6;
                last.points.push([mix(end[0],start[0],f)+Math.sin(f*Math.PI)*reach*.055,
                  mix(end[1],start[1],f)+Math.sin(f*Math.PI)*reach*.09]);
              }
              last.points.push(...points);
            } else write(points);
          }
          for(const group of after) for(const path of group.split('|')) marks.push(sample(path,transform));
        }
        marks.forEach(points=>write(points,true));
      }
      if(row===5) heart=onPaper(origin+scale*(advance-1)+23,base+sy*wave(advance)-20);
    }
    return {strokes,heart};
  }

  // Travel between strokes with the tip raised. The timeline is weighted by
  // distance, local curvature, starts and stops, not by the number of characters.
  function schedule(strokes) {
    const events=[];
    let time=0;
    for(const {points,gap,speed,scale,mark,row} of strokes) {
      const first=points[0], prior=events.at(-1);
      const jump=prior ? distance(prior.point,first) : 0;
      const travel=!prior ? 0 : gap==='line' ? 350 : gap==='word' ? 92+jump*.15 : 34+Math.sqrt(jump)*4;
      time+=travel;
      events.push({point:first,time,row,lift:true,newLine:gap==='line',arc:gap==='line'?46:Math.min(16,3+jump*.12)});
      let pressure=1.36;
      const dot=distance(first,points.at(-1))<5 && points.length<6;
      for(let j=1; j<points.length; j++){
        const a=points[j-1], point=points[j], b=points[j+1];
        const step=distance(a,point);
        if(step<.005) continue;
        const dx=(point[0]-a[0])/step, dy=(point[1]-a[1])/step;
        const cosine=b ? (dx*(b[0]-point[0])+dy*(b[1]-point[1]))/(distance(b,point)||1) : 1;
        const corner=1-Math.min(1,cosine);
        const edge=Math.min(j,points.length-j);
        pressure=mix(pressure,1.43+.28*dy-.08*dx+.095*Math.sin((j+time/25)/6),.33);
        const width=scale*(dot?1.95:pressure*(edge<3?.84:1)*(mark?.91:1));
        time+=(step/scale*2.08+corner*4+(edge<3?1.7:0))*speed+(dot?3:0);
        events.push({point,time,width,row});
      }
    }
    const factor=Math.min(1,16500/time);
    for(const event of events) event.time*=factor;
    const end=events.at(-1).time;
    events.push({point:[954,1202],time:end+710,lift:true,arc:64,rest:true});
    const second=events.findIndex((e,i)=>i>0 && e.newLine);
    return {events,end,turn:[events[second-1].time, events[second].time]};
  }

  function pose(x,y,time,turn,f=0,lift=0) {
    // At the top edge the wrist starts farther to the right. Relax the
    // angle on the first carriage return, independently of letter height.
    const u=Math.min(1,Math.max(0,(time-turn[0])/(turn[1]-turn[0])));
    const lean=mix(51-x*.004,37-x*.013,u*u*(3-2*u));
    const angle=mix(lean+Math.sin(time*.0021)*1.6,23.5,f);
    const length=mix(.592+y*.00006+lift*.016,1,f);
    return {angle,length};
  }

  function mount(paper,button,highlight) {
    const lines=Array.from(paper.querySelectorAll('.letter span'),el=>el.textContent.trim());
    const plan=compose(lines);
    const canvas=document.createElement('canvas');
    const ink=canvas.getContext('2d');
    if (!plan || !ink) {button.hidden=true;return;}
    const {events,end,turn}=schedule(plan.strokes);
    const duration=events.at(-1).time;
    const point=paper.querySelector('.point');
    const heart=paper.querySelector('.sign img')?.cloneNode();
    const pct=v=>100*v/size+'%';
    canvas.className='ink';
    canvas.setAttribute('aria-hidden','true');
    const resolution=Math.max(1,Math.min(2,Math.ceil(paper.clientWidth*window.devicePixelRatio/size)));
    canvas.width=canvas.height=size*resolution;
    ink.scale(resolution,resolution);
    ink.lineJoin='round';
    ink.lineCap='round';
    ink.strokeStyle='#1b3c70';
    paper.insertBefore(canvas,point);
    if(heart) {
      heart.className='sign-heart';
      heart.style.left=pct(plan.heart[0]);
      heart.style.top=pct(plan.heart[1]);
      paper.insertBefore(heart,point);
    }
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    let elapsed=0, frame=0, previous=null, index=1;
    let visible=false, paused=false, finished=false;
    const pen=(x,y,f=0,lift=0)=>{
      const {angle,length}=pose(x,y,elapsed,turn,f,lift);
      point.style.transform='translate3d('+pct(x)+','+pct(y)+',0) rotate('+angle+'deg) scaleY('+length+')';
    };
    let currentRow = -1;
    function paint(t) {
      while(index<events.length && events[index].time<=t) {
        const step=events[index], a=events[index-1].point;
        if(!step.lift) {
          ink.lineWidth=step.width;
          ink.beginPath();
          ink.moveTo(...a);
          ink.lineTo(...step.point);
          ink.stroke();
        }
        index++;
      }
      const row=t>=end ? -1 : events[index-1].row;
      if(row!==currentRow) {
        currentRow=row;
        highlight?.(row);
      }
      if(heart) heart.classList.toggle('show',t>=end);
      if(index===events.length) {
        pen(...events.at(-1).point,1);
        finished=true;
        button.textContent='Noch einmal schreiben';
        return;
      }
      const a=events[index-1], b=events[index];
      const f=(t-a.time)/(b.time-a.time);
      const ease=b.lift ? f*f*(3-2*f) : f;
      const arc=b.lift ? Math.sin(f*Math.PI) : 0;
      pen(mix(a.point[0],b.point[0],ease),mix(a.point[1],b.point[1],ease)-(b.arc||0)*arc,b.rest?ease:0,arc);
    }
    const tick=now=>{
      frame=0;
      if(previous!==null) elapsed+=Math.min(90,now-previous);
      previous=now;
      paint(elapsed);
      if(!finished) frame=requestAnimationFrame(tick);
    };
    function cancel() {
      if(frame) cancelAnimationFrame(frame);
      previous=null;
      frame=0;
    }
    function sync() {
      if(!visible || document.hidden || paused || finished) cancel();
      else if(!frame) frame=requestAnimationFrame(tick);
    }
    function finish() {cancel();paint(duration);}
    function start() {
      cancel();
      elapsed=0;
      finished=false;
      index=1;
      ink.clearRect(0,0,size,size);
      button.textContent='Brief sofort lesen';
      paint(0);
      sync();
    }
    const toggle=()=>finished?start():finish();
    const preference=()=>{if(motion.matches) finish();};
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting && entry.intersectionRatio>=.3;
      sync();
    },{threshold:.3});
    observer.observe(paper);
    button.addEventListener('click',toggle);
    document.addEventListener('visibilitychange',sync);
    motion.addEventListener('change',preference);
    button.hidden=false;
    paper.classList.add('written');
    if(motion.matches) finish(); else start();
    return {
      pause(value) {paused=value;sync();},
      destroy() {
        cancel();
        observer.disconnect();
        motion.removeEventListener('change',preference);
        button.removeEventListener('click',toggle);
        document.removeEventListener('visibilitychange',sync);
      }
    };
  }
  return {mount};
})();
