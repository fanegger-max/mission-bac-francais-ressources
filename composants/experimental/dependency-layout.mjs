// Experimental dependency layout: measured anchor rectangles, dedicated lanes below text.
export function layoutDependencies(anchors,relations,contentBottom,{gap=28,padding=12}={}){
 if(!Number.isFinite(contentBottom)||!Number.isFinite(gap)||gap<24||!Number.isFinite(padding)||padding<0)throw new RangeError("Invalid layout");
 const lanes=[],ids=new Set();
 const edges=relations.map(r=>{
 if(!r.id||ids.has(r.id)||r.from===r.to||!Object.hasOwn(anchors,r.from)||!Object.hasOwn(anchors,r.to))throw new Error("Invalid relation");ids.add(r.id);
 const a=anchors[r.from],b=anchors[r.to];
 for(const p of [a,b])if(![p.x,p.y,p.width,p.height].every(Number.isFinite)||p.width<=0||p.height<=0||p.y+p.height>contentBottom)throw new RangeError("Invalid anchor");
 const x=a.x+a.width/2,z=b.x+b.width/2;
 const labelWidth=r.labelWidth;
 if(!Number.isFinite(labelWidth)||labelWidth<0)throw new RangeError("Invalid label width");
 const mid=(x+z)/2,lo=Math.min(x,z,mid-labelWidth/2)-padding,hi=Math.max(x,z,mid+labelWidth/2)+padding;
 let lane=lanes.findIndex(items=>items.every(t=>hi<t.lo||lo>t.hi));if(lane<0){lane=lanes.length;lanes.push([])}lanes[lane].push({lo,hi});
 const y=contentBottom+gap*(lane+1);
 return {id:r.id,lane,label:r.label,labelX:mid,labelY:y-5,points:[[x,a.y+a.height],[x,y],[z,y],[z,b.y+b.height]],lo,hi};
 });
 return {edges,height:contentBottom+gap*(lanes.length+1),limitations:["Vertical stems may cross text or other stems; browser routing and wrapping still required"]};
}
