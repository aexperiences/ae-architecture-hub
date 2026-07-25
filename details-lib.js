/* Parametric detail & calc generators — the AE "Scene Shop" analog for the project hubs.
   Each generator: { label, blurb, params:[{k,label,type,def,unit,options}], draw(p) -> {summary, svg, specs:[[k,v]], notes:[], flag?} }.
   The SVG is to-scale + dimensioned and uses the hub's skin via CSS vars (var(--ink) etc.).
   Advisory only — the structural generators carry a "verify with the PE" note. Accelerated Experiences, LLC. */
window.DETAILS = (function () {
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function r(n){return Math.round(n*10)/10;}
  function fmt(n){return Math.round(n).toLocaleString();}
  function inches(v){v=Math.round(v);var f=Math.floor(v/12),i=v%12;return (f?f+"'-":'')+i+'"';}

  var HEAVY='stroke:var(--ink);stroke-width:2;fill:none';
  var FILLL='fill:var(--cream);stroke:var(--ink2);stroke-width:1.4';
  var DIM='stroke:var(--accent);stroke-width:1;fill:none';
  var DIMT='fill:var(--accent);font:600 11px Inter,system-ui,sans-serif';
  var LBL='fill:var(--ink2);font:500 11px Inter,system-ui,sans-serif';

  function line(x1,y1,x2,y2,st){return '<line x1="'+r(x1)+'" y1="'+r(y1)+'" x2="'+r(x2)+'" y2="'+r(y2)+'" style="'+st+'"/>';}
  function rect(x,y,w,h,st){return '<rect x="'+r(x)+'" y="'+r(y)+'" width="'+r(w)+'" height="'+r(h)+'" style="'+st+'"/>';}
  function circle(cx,cy,rr,st){return '<circle cx="'+r(cx)+'" cy="'+r(cy)+'" r="'+r(rr)+'" style="'+st+'"/>';}
  function txt(x,y,s,st,anc){return '<text x="'+r(x)+'" y="'+r(y)+'" text-anchor="'+(anc||'middle')+'" style="'+(st||LBL)+'">'+esc(s)+'</text>';}
  function tri(x,y){return '<path d="M '+r(x)+' '+r(y)+' L '+r(x-8)+' '+r(y+13)+' L '+r(x+8)+' '+r(y+13)+' Z" style="'+FILLL+'"/>';}
  function dimH(x1,x2,y,label){return line(x1,y,x2,y,DIM)+line(x1,y-4,x1,y+4,DIM)+line(x2,y-4,x2,y+4,DIM)+txt((x1+x2)/2,y-6,label,DIMT,'middle');}
  function dimV(y1,y2,x,label){return line(x,y1,x,y2,DIM)+line(x-4,y1,x+4,y1,DIM)+line(x-4,y2,x+4,y2,DIM)+
    '<text x="'+r(x-7)+'" y="'+r((y1+y2)/2)+'" text-anchor="middle" transform="rotate(-90 '+r(x-7)+' '+r((y1+y2)/2)+')" style="'+DIMT+'">'+esc(label)+'</text>';}
  function svg(w,h,inner){return '<svg viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;max-height:440px;display:block;background:var(--card);border:1px solid var(--line);border-radius:12px">'+inner+'</svg>';}

  function selectShape(S, steel){
    var wood=[['2x6',7.56],['2x8',13.14],['2x10',21.39],['2x12',31.64],['(2) 2x12',63.28],['(3) 2x12',94.92],['3⅛×15 GLB',117.2],['5⅛×15 GLB',192.2],['5¼×18 PSL',283.5],['6¾×21 GLB',496.1]];
    var st=[['W8×10',7.81],['W10×12',10.9],['W12×14',14.9],['W12×19',21.3],['W14×22',29.0],['W16×26',38.4],['W18×35',57.6],['W21×44',81.6],['W24×55',114],['W24×84',196],['W27×94',243]];
    var t=steel?st:wood;
    for(var i=0;i<t.length;i++){ if(t[i][1]>=S) return t[i][0]+' (S='+t[i][1]+' in³)'; }
    return 'exceeds table — engineer to size';
  }

  var GENS={
    'stud-wall': {
      label:'Wood stud wall', blurb:'Framed wall elevation — studs, plates & spacing.',
      params:[
        {k:'wallHeight',label:'Wall height',type:'number',def:9,unit:'ft'},
        {k:'run',label:'Wall length',type:'number',def:12,unit:'ft'},
        {k:'stud',label:'Stud',type:'select',def:'2x6',options:['2x4','2x6']},
        {k:'spacing',label:'Spacing',type:'select',def:'16',options:['16','24'],unit:'in o.c.'}
      ],
      draw:function(p){
        var Hin=(+p.wallHeight||9)*12, runIn=(+p.run||12)*12, spacing=+p.spacing||16, stud=p.stud||'2x6';
        var W=520,Hc=360,pad=54;
        var scale=Math.min((W-pad*2)/runIn,(Hc-pad*2)/Hin);
        var dw=runIn*scale, dh=Hin*scale, ox=(W-dw)/2, oy=pad;
        var botPlate=1.5*scale, topPlate=3*scale, studW=Math.max(2,1.5*scale);
        var inner=rect(ox,oy+dh-botPlate,dw,botPlate,FILLL)+rect(ox,oy,dw,topPlate,FILLL);
        var xs=[], xin; for(xin=0;xin<runIn-0.01;xin+=spacing) xs.push(xin); xs.push(runIn);
        xs.forEach(function(v){ var x=ox+v*scale; if(v>=runIn)x-=studW; else if(v>0)x-=studW/2; inner+=rect(x,oy+topPlate,studW,dh-topPlate-botPlate,FILLL); });
        inner+=dimV(oy,oy+dh,ox-14,inches(Hin));
        inner+=dimH(ox,ox+dw,oy+dh+24,inches(runIn));
        if(xs.length>1) inner+=dimH(ox,ox+spacing*scale,oy-14,spacing+'" o.c.');
        return { summary:xs.length+' studs · '+stud+' @ '+spacing+'" o.c. · '+inches(Hin)+' tall',
          svg:svg(W,Hc,inner),
          specs:[['Framing',stud+' @ '+spacing+'" o.c.'],['Stud count','~'+xs.length+' over '+(+p.run||12)+' ft'],['Plates','1 bottom + 2 top ('+Math.round((+p.run||12)*3)+' LF)'],['Wall height',inches(Hin)]],
          notes:['Lumber species/grade to be verified for the actual load.','Double top plate, lapped at corners & intersections.','Provide fireblocking/draftstopping per code.','Framing layout only — verify bearing & shear-wall requirements with the structural engineer.'] };
      }
    },
    'stair': {
      label:'Stair (code check)', blurb:'Rise → risers/treads with an IRC/IBC check.',
      params:[
        {k:'totalRise',label:'Total rise',type:'number',def:108,unit:'in'},
        {k:'maxRiser',label:'Max riser',type:'number',def:7.75,unit:'in'},
        {k:'tread',label:'Tread depth',type:'number',def:10,unit:'in'},
        {k:'code',label:'Code',type:'select',def:'IRC (residential)',options:['IRC (residential)','IBC (commercial)']}
      ],
      draw:function(p){
        var TR=+p.totalRise||108, maxR=+p.maxRiser||7.75, tread=+p.tread||10, code=p.code||'IRC (residential)';
        var risers=Math.max(1,Math.ceil(TR/maxR)), aR=TR/risers, treads=risers-1, run=treads*tread;
        var lim=code.indexOf('IBC')>=0?{r:7.0,t:11,name:'IBC'}:{r:7.75,t:10,name:'IRC'};
        var rOk=aR<=lim.r+1e-6, tOk=tread>=lim.t-1e-6, ok=rOk&&tOk;
        var W=560,Hc=380,pad=56;
        var scale=Math.min((W-pad*2)/Math.max(run,tread),(Hc-pad*2)/TR);
        var dw=run*scale, dh=TR*scale, ox=pad+8, oyBase=Hc-pad;
        var path='M '+r(ox)+' '+r(oyBase), x=ox, y=oyBase, i;
        for(i=0;i<risers;i++){ y-=aR*scale; path+=' L '+r(x)+' '+r(y); if(i<treads){ x+=tread*scale; path+=' L '+r(x)+' '+r(y); } }
        var inner='<path d="'+path+'" style="'+HEAVY+'"/>';
        inner+=dimV(oyBase-dh,oyBase,ox-16,inches(TR));
        if(run>0) inner+=dimH(ox,ox+dw,oyBase+24,inches(run));
        inner+=txt(ox+tread*scale+4,oyBase-aR*scale-4,aR.toFixed(2)+'" R / '+tread+'" T',DIMT,'start');
        var check=ok?('meets '+lim.name):('check '+lim.name);
        return { summary:risers+' risers @ '+aR.toFixed(2)+'" · '+treads+' treads @ '+tread+'" · run '+inches(run),
          svg:svg(W,Hc,inner),
          specs:[['Total rise',inches(TR)+' ('+TR+'")'],['Risers',risers+' @ '+aR.toFixed(2)+'"'],['Treads',treads+' @ '+tread+'"'],['Total run',inches(run)],['Code',(ok?'✓ ':'⚠ ')+check+' (riser ≤ '+lim.r+'", tread ≥ '+lim.t+'")']],
          notes:['Minimum headroom 6\'-8" (80") clear above the nosings.','Handrail 34"–38" above nosings, graspable, continuous.','Largest riser/tread within 3/8" of the smallest.','Advisory check — confirm the governing code with the AHJ.'],
          flag:!ok };
      }
    },
    'footing': {
      label:'Spread footing', blurb:'Footing + stem section with reinforcing.',
      params:[
        {k:'footingWidth',label:'Footing width',type:'number',def:24,unit:'in'},
        {k:'footingThk',label:'Footing thickness',type:'number',def:12,unit:'in'},
        {k:'stemWidth',label:'Stem width',type:'number',def:8,unit:'in'},
        {k:'stemHeight',label:'Stem height',type:'number',def:24,unit:'in'},
        {k:'rebarSize',label:'Rebar',type:'select',def:'#4',options:['#4','#5','#6']},
        {k:'rebarCount',label:'Bars (bottom)',type:'number',def:3}
      ],
      draw:function(p){
        var fw=+p.footingWidth||24, fth_=+p.footingThk||12, sw=+p.stemWidth||8, sh=+p.stemHeight||24, bar=p.rebarSize||'#4', n=Math.max(1,+p.rebarCount||3);
        var totalW=fw, totalH=fth_+sh, W=520,Hc=360,pad=64;
        var scale=Math.min((W-pad*2)/totalW,(Hc-pad*2)/totalH);
        var dw=fw*scale, fth=fth_*scale, stemw=sw*scale, stemh=sh*scale;
        var ox=(W-dw)/2, oyTop=(Hc-(fth+stemh))/2, footY=oyTop+stemh;
        var inner=rect(ox,footY,dw,fth,FILLL)+rect(ox+(dw-stemw)/2,oyTop,stemw,stemh,FILLL);
        var cover=Math.min(3*scale,fth*0.4), by=footY+fth-cover, bx, i;
        for(i=0;i<n;i++){ bx=ox+cover+(n>1?(dw-2*cover)*i/(n-1):(dw-2*cover)/2); inner+=circle(bx,by,3,'fill:var(--accent);stroke:none'); }
        var dvx1=ox+(dw-stemw)/2+Math.min(cover,stemw*0.3), dvx2=ox+(dw+stemw)/2-Math.min(cover,stemw*0.3);
        inner+=line(dvx1,by,dvx1,oyTop+6,'stroke:var(--accent);stroke-width:1.6;fill:none')+line(dvx2,by,dvx2,oyTop+6,'stroke:var(--accent);stroke-width:1.6;fill:none');
        inner+=dimH(ox,ox+dw,footY+fth+24,fw+'"');
        inner+=dimV(footY,footY+fth,ox-14,fth_+'"');
        inner+=dimV(oyTop,footY,ox+dw+18,sh+'"');
        inner+=dimH(ox+(dw-stemw)/2,ox+(dw+stemw)/2,oyTop-12,sw+'"');
        return { summary:fw+'"×'+fth_+'" footing · '+sw+'" stem · '+n+'-'+bar+' bottom',
          svg:svg(W,Hc,inner),
          specs:[['Footing',fw+'" wide × '+fth_+'" thick'],['Stem wall',sw+'" × '+sh+'" high'],['Reinforcing',n+' – '+bar+' continuous, bottom'],['Concrete',"f'c = 3,000 psi (assumed)"],['Cover','3" cast against earth']],
          notes:['Preliminary detail — verify soil bearing capacity, frost depth & reinforcing with the engineer of record (PE).','Continuous '+bar+' bottom bars; stem dowels to match vertical reinforcing.','Confirm concrete f\'c and rebar grade for the project.'],
          flag:true };
      }
    },
    'beam': {
      label:'Beam sizing aid', blurb:'Simple span, uniform load → required section (preliminary).',
      params:[
        {k:'span',label:'Span',type:'number',def:14,unit:'ft'},
        {k:'load',label:'Uniform load',type:'number',def:300,unit:'plf'},
        {k:'material',label:'Material',type:'select',def:'Wood (Fb=1000 psi)',options:['Wood (Fb=1000 psi)','Steel (Fy=50 ksi)']}
      ],
      draw:function(p){
        var L=+p.span||16, w=+p.load||400, mat=p.material||'Wood (Fb=1000 psi)', steel=mat.indexOf('Steel')>=0;
        var Mft=w*L*L/8, Min=Mft*12, R=w*L/2, allow=steel?33000:1000, Sreq=Min/allow, pick=selectShape(Sreq,steel);
        var W=560,Hc=300, bx=72, bw=W-144, by=142, i, xx;
        var inner=line(bx,by,bx+bw,by,'stroke:var(--ink);stroke-width:3;fill:none')+tri(bx,by)+tri(bx+bw,by);
        for(i=0;i<=10;i++){ xx=bx+bw*i/10; inner+=line(xx,by-34,xx,by-6,'stroke:var(--accent);stroke-width:1;fill:none')+'<path d="M '+r(xx-3)+' '+r(by-11)+' L '+r(xx)+' '+r(by-4)+' L '+r(xx+3)+' '+r(by-11)+'" style="fill:var(--accent);stroke:none"/>'; }
        inner+=line(bx,by-34,bx+bw,by-34,'stroke:var(--accent);stroke-width:1;fill:none');
        inner+=txt((2*bx+bw)/2,by-42,'w = '+w+' plf',DIMT,'middle');
        inner+=dimH(bx,bx+bw,by+42,L+"'-0\"");
        inner+=txt(bx,by+66,'R = '+fmt(R)+' lb',LBL,'middle')+txt(bx+bw,by+66,'R = '+fmt(R)+' lb',LBL,'middle');
        inner+=txt((2*bx+bw)/2,by+86,'Mmax = '+fmt(Mft)+' lb-ft',DIMT,'middle');
        return { summary:'Mmax = '+fmt(Mft)+' lb-ft · Sreq = '+Sreq.toFixed(1)+' in³ · try '+pick,
          svg:svg(W,Hc,inner),
          specs:[['Span',L+' ft'],['Uniform load',w+' plf'],['Max moment',fmt(Mft)+' lb-ft'],['Required S',Sreq.toFixed(1)+' in³'],['Trial member',pick],['Basis',steel?'0.66·Fy = 33 ksi (A992)':'Fb = 1,000 psi (prelim)']],
          notes:['PRELIMINARY SIZING AID — NOT A STAMPED DESIGN. For planning only, not for construction.','Assumes a simple span with a uniform load and that bending governs; no deflection, shear, lateral-torsional, bearing or connection check.','Verify all loads, load combinations and the final member with the engineer of record (PE).'],
          flag:true };
      }
    }
  };
  return GENS;
})();
