// ARCH-04R.3D — experimental feedback model, independent of host UI.
export function buildFeedback({answer,expected,correction,errors={},memoId=null,glossaryIds=[],diagram=null}){
 if(typeof answer!=="string"||typeof expected!=="string"||typeof correction!=="string"||!correction.trim())throw new TypeError("Invalid feedback data");
 const correct=answer===expected;
 const error=!correct&&Object.prototype.hasOwnProperty.call(errors,answer)&&typeof errors[answer]==="string"?errors[answer]:null;
 return {correct,title:correct?"Bonne réponse !":"Observe la correction.",error,correction,memoId,glossaryIds:[...glossaryIds],diagram};
}
export function renderFeedback(document,data,{resolveMemo=()=>null,renderDiagram=null,onGlossary=null}={}){
 const root=document.createElement("section");root.className="mbf-feedback";root.dataset.result=data.correct?"correct":"incorrect";root.setAttribute("aria-live","polite");
 const add=(tag,text,parent=root)=>{const e=document.createElement(tag);e.textContent=text;parent.append(e);return e;};
 add("h4",data.title);if(data.error)add("p",data.error);add("p",data.correction);
 if(data.diagram&&renderDiagram)root.append(renderDiagram(document,data.diagram));
 const memo=data.memoId&&resolveMemo(data.memoId);
 if(memo&&typeof memo.text==="string"){const details=document.createElement("details");add("summary","Mémo méthodologique",details);add("p",memo.text,details);root.append(details);}
 if(onGlossary)for(const id of data.glossaryIds){const b=add("button",id);b.type="button";b.className="mbf-button";b.addEventListener("click",()=>onGlossary(id));}
 return root;
}
