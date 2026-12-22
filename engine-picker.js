// Small side elevations, except for the cross-compound, which is clearer in plan.
// The piston and valve gear are picked out in brass against the cylinder jackets.
const path=(d,style='')=>`<path class="${style}" d="${d}"/>`;
const pin=(x,y,r=1.6,style='joint')=>`<circle class="${style}" cx="${x}" cy="${y}" r="${r}"/>`;
const rect=(x,y,w,h,style)=>`<rect class="${style}" x="${x}" y="${y}" width="${w}" height="${h}" rx="1"/>`;
const at=(x,y,parts,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${parts}</g>`;

function wheel(x,y,r){
  return at(x,y,pin(0,0,r,'rim')+pin(0,0,r-2.6,'rim')+
    [0,60,120].map(a=>at(0,0,path(`M0 ${3-r}V${r-3}`,'rim'),a)).join('')+
    pin(0,0,3.3,'casting')+pin(0,0,1.1));
}
function barrel(w,h){
  const y=-h/2;
  return rect(0,y,w,h,'casting')+rect(3,y+3,w-6,h-6,'bore')+
    path(`M0 ${y-1}v${h+2}M${w} ${y-1}v${h+2}`,'flange')+
    rect(Math.round(w*.57)-2,y+2,4,h-4,'piston');
}
function gear(type,w,h){
  const y=-h/2,x=w-3;
  switch(type){
    case 'slide':
      return rect(4,y-6,w-8,6,'casting')+path(`M-11 ${y-3}H${w/2-4}v-1h8v3`,'link');
    case 'meyer':
      return rect(3,y-10,w-6,10,'casting')+path(`M-11 ${y-3}H${w-6}M-11 ${y-8}H${w-5}`,'link')+
        rect(5,y-10,4,4,'piston')+rect(w-9,y-10,4,4,'piston');
    case 'corliss':
      return path(`M-12 3H${w/2}M3 ${y}L${w/2} 0 ${x} ${-y}M3 ${-y}L${w/2} 0 ${x} ${y}`,'link')+
        pin(w/2,0,4.1,'rim')+pin(w/2,0)+[3,x].map(a=>pin(a,y,2.4)+pin(a,-y,2.4)).join('');
    case 'porter':
      return path(`M-9 ${y-3}H${x}M-11 ${-y-1}H${x}`,'link')+
        path(`M-12 ${y-6}q-6 10 0 ${h+9}l4-1 -1 ${-h-7}Z`,'casting')+
        pin(-11,y-3)+pin(-11,-y-1)+[3,w-7].map(a=>rect(a,y-5,5,5,'piston')+rect(a,-y-4,5,5,'piston')).join('');
    case 'uniflow':
      return path(`M-18 0L3 ${y-8}H${x}M3 ${y-8}v8M${x} ${y-8}v8`,'link')+
        pin(3,y-8,2)+pin(x,y-8,2)+rect(0,y-3,6,3,'piston')+rect(x-3,y-3,6,3,'piston')+
        path(`M${w/2-4} 5v8m4-8v8m4-8v8`,'flange');
  }
}
function horizontal(type,tandem){
  const first=tandem?61:74,w=tandem?23:38,h=tandem?15:20;
  let parts=path('M4 44H120M10 44l9-20 9 20M38 43v-9h17v9M35 21h22M35 31h22')+
    wheel(19,24,17)+path('M19 24L24 15 46 26','link')+pin(24,15,2)+rect(42,23,9,6,'casting');
  function cylinder(x,width,height){
    const foot=x+width/2;
    parts+=path(`M${foot-6} 43V31h12v12`)+at(x,26,barrel(width,height));
  }
  if(tandem)cylinder(91,25,22);
  cylinder(first,w,h);
  parts+=path(`M46 26H${tandem?105:first+Math.round(w*.57)}`,'link');
  if(tandem)parts+=at(91,26,gear(type==='meyer'?'slide':type,25,22));
  parts+=at(first,26,gear(type,w,h));
  if(type==='corliss')parts+=path(`M46 26L49 32 51 29H${first-12}`,'link');
  if(type==='slide'||type==='meyer')parts+=path(`M24 15L${first-11} ${23-h/2}`,'link');
  return parts;
}
function sketch(value){
  const [type,kind]=value.split('-');
  let parts;
  if(type==='ns3700'){
    parts=path('M3 44H121M5 26H117M16 14V6H12V15','flange')+
      rect(9,14,78,12,'casting')+rect(9,14,15,12,'bore')+
      path('M82 26V6H105V26M79 6H108M36 14v-3a4 4 0 0 1 8 0v3','casting')+
      rect(86,10,7,9,'bore')+rect(96,10,6,9,'bore')+
      [14,29].map(x=>wheel(x,38,5)).join('')+[49,72,95].map(x=>wheel(x,33,10)).join('')+
      rect(16,27,10,7,'casting')+path('M22 30H35L52 37H98','link')+
      [52,75,98].map(x=>pin(x,37)).join('');
  }else if(type==='rocket'){
    parts=path('M4 45H122M16 32H115M13 21L59 19','flange')+
      rect(17,19,39,12,'casting')+rect(55,20,10,12,'rim')+
      path('M17 31H10L12 21V6H10V4H18V6H16V21ZM26 19V16H31V19','casting')+
      path('M74 32V24H115V32M78 24L87 14H104L112 24','casting')+
      rect(83,14,24,10,'rim')+path('M88 14V24M102 14V24','flange')+
      wheel(27,34,10)+[59,83,106].map(x=>wheel(x,39,5)).join('')+
      path('M44 21L54 13L58 18L48 25Z','rim')+path('M25 36L49 21','link')+pin(25,36);
  }else if(type==='scotsman'){
    parts=path('M2 45H122M3 28H121','flange')+
      path('M7 27V14H25L71 12H82V27Z','casting')+rect(7,14,18,13,'bore')+
      path('M12 14V8H18V14M43 13V11Q47 5 51 11V13M75 26L78 7H95V27M74 7H96','casting')+
      rect(82,10,8,9,'bore')+rect(98,15,22,12,'casting')+
      [12,25,87,102,115].map(x=>wheel(x,39,5)).join('')+
      [41,58,75].map(x=>wheel(x,35,8)).join('')+
      rect(14,26,10,7,'casting')+path('M22 30H33L60 39M43 39H77','link')+
      [43,60,77].map(x=>pin(x,39)).join('');
  }else if(type==='shay'){
    parts=path('M3 45H122M4 29H120','flange')+
      rect(5,15,28,13,'casting')+rect(36,15,17,13,'casting')+
      path('M52 29V6H74V29M49 6H77','casting')+rect(56,10,14,10,'bore')+
      rect(74,15,41,12,'casting')+path('M102 15V11L99 6H112L109 11V15M88 15V9H94V15','rim')+
      [12,26,38,51,98,112].map(x=>wheel(x,38,6)).join('')+
      [72,79,86].map(x=>rect(x-2,19,5,9,'casting')+path('M'+x+' 28v10','link')).join('')+
      path('M10 38H112','link')+[12,26,38,51,72,79,86,98,112].map(x=>pin(x,38)).join('');
  }else if(type==='beam'){
    parts=path('M6 45H118M46 44L57 10H61L73 44M51 33H68')+wheel(23,31,12)+
      path('M17 25L19 6M99 13V34','link')+pin(17,25,2)+
      path('M17 5L101 12 101 15 17 8Z','casting')+pin(59,10,3)+pin(19,7)+pin(99,13)+
      at(99,43,barrel(19,21),-90)+path('M99 13V32','link')+rect(83,27,5,13,'casting');
  }else if(type==='triple'){
    parts=path('M7 44H117M12 38H112','flange');
    for(const [x,w,y] of [[22,15,34],[57,24,42],[99,34,37]]){
      parts+=path(`M${x-w/2} 19L${x-w/2-3} 43M${x+w/2} 19L${x+w/2+3} 43`)+
        at(x,4,barrel(15,w),90)+path(`M${x} 12V26L${x+4} ${y}`,'link')+
        rect(x-3,23,6,4,'casting')+pin(x+4,y,2);
    }
    parts+=path('M30 11H45M69 11H82','link');
  }else if(type==='cross'){
    parts=path('M17 5V43','flange')+rect(3,20,29,8,'rim')+path('M4 24H31','rim')+
      path('M17 6L23 10H98M17 42L11 36H98','link')+pin(23,10,2)+pin(11,36,2);
    for(const [y,h] of [[10,13],[36,18]]){
      parts+=rect(43,y-3,10,6,'casting')+at(77,y,barrel(34,h)+path('M-34 0H19','link')+gear('corliss',34,h));
    }
    parts+=path('M111 10H119V36H111');
  }else parts=horizontal(type,kind==='td');
  return `<svg class="engineSketch" viewBox="0 0 124 48" aria-hidden="true">${parts}</svg>`;
}

// Keep the native select as the source of names, groups and the change event.
export function enginePicker(select){
  if(!('showPopover' in HTMLElement.prototype))return ()=>{};
  const button=document.getElementById('engineButton');
  const list=document.getElementById('engineList');
  const rows=[];
  for(const group of select.children){
    const section=document.createElement('div');
    section.setAttribute('role','group');
    section.setAttribute('aria-label',group.label);
    const heading=document.createElement('div');
    heading.className='engineGroup';
    heading.setAttribute('aria-hidden','true');
    heading.textContent=group.label;
    section.append(heading);
    for(const option of group.children){
      const row=document.createElement('div');
      row.id='choice-'+option.value;
      row.setAttribute('role','option');
      row.innerHTML=sketch(option.value);
      row.append(option.label);
      rows.push(row);
      section.append(row);
    }
    list.append(section);
  }
  let active=0, prefix='', lastKey=0;
  const opened=()=>list.matches(':popover-open');
  function position(){
    const anchor=button.getBoundingClientRect();
    const left=Math.max(8,Math.min(anchor.left,innerWidth-list.offsetWidth-8));
    list.style.left=left+'px';
    list.style.top=anchor.bottom+10+'px';
    list.style.maxHeight=Math.max(90,innerHeight-anchor.bottom-20)+'px';
  }
  function highlight(i){
    rows[active].classList.remove('active');
    active=Math.max(0,Math.min(i,rows.length-1));
    const row=rows[active];
    row.classList.add('active');
    button.setAttribute('aria-activedescendant',row.id);
    row.scrollIntoView({block:'nearest'});
  }
  function sync(){
    button.hidden=select.hidden;
    if(button.hidden && opened())list.hidePopover();
    const i=select.selectedIndex;
    if(i<0)return;
    rows.forEach((row,j)=>row.setAttribute('aria-selected',String(i===j)));
    button.querySelector('span').textContent=select.options[i].label;
    button.setAttribute('aria-label','Engine and valve gear, '+select.options[i].label);
    button.querySelector('.engineSketch')?.remove();
    button.prepend(rows[i].firstElementChild.cloneNode(true));
  }
  function choose(i){
    list.hidePopover();
    button.focus({preventScroll:true});
    if(i===select.selectedIndex)return;
    select.selectedIndex=i;
    select.dispatchEvent(new Event('change',{bubbles:true}));
  }
  list.addEventListener('beforetoggle',e=>{
    button.setAttribute('aria-expanded',String(e.newState==='open'));
    if(e.newState==='closed'){
      prefix='';
      button.removeAttribute('aria-activedescendant');
    }
  });
  list.addEventListener('toggle',()=>{
    if(!opened())return;
    button.focus({preventScroll:true});
    position();
    if(!button.hasAttribute('aria-activedescendant'))highlight(select.selectedIndex);
  });
  window.addEventListener('resize',()=>{if(opened()){position();highlight(active)}});
  list.addEventListener('click',e=>{
    const row=e.target.closest('[role=option]');
    if(row)choose(rows.indexOf(row));
  });
  button.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    const open=opened();
    if(e.key==='Tab'){if(open)list.hidePopover();return}
    if(e.key==='Escape'){
      if(open){e.stopPropagation();list.hidePopover()}
      return;
    }
    const moves={ArrowDown:active+1,ArrowUp:active-1,Home:0,End:rows.length-1};
    // Leave the simulator's single-letter shortcuts alone when collapsed.
    const letter=open && e.key.length===1 && e.key!==' ';
    if(!open && !(e.key in moves))return;
    e.stopPropagation();
    e.preventDefault();
    if(!open){list.showPopover();position();highlight(select.selectedIndex)}
    if(e.key==='Enter'||e.key===' '){choose(active);return}
    if(e.key in moves){
      if(open||e.key==='Home'||e.key==='End')highlight(moves[e.key]);
    }else if(letter){
      const now=performance.now();
      prefix=(now-lastKey<750?prefix:'')+e.key.toLowerCase();
      lastKey=now;
      const i=rows.findIndex(row=>row.textContent.toLowerCase().startsWith(prefix));
      if(i>=0)highlight(i);
    }
  });
  select.classList.add('illustrated');
  return sync;
}
