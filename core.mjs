export function parseCSV(s){
  const rows=[];let row=[],field="",quoted=false,closed=false;
  s=String(s).replace(/^\uFEFF/,"");
  for(let i=0;i<s.length;i++){const c=s[i];if(quoted){if(c==='"'){if(s[i+1]==='"'){field+='"';i++;}else{quoted=false;closed=true;}}else field+=c;continue;}
    if(c==='"'&&field===""&&!closed){quoted=true;continue;}
    if(c===","||c==="\n"||c==="\r"){row.push(field);field="";closed=false;if(c!==","){if(c==="\r"&&s[i+1]==="\n")i++;if(row.some(x=>x.trim()))rows.push(row);row=[];}continue;}
    if(closed||c==='"')throw Error("Invalid CSV quoting");field+=c;
  }
  if(quoted)throw Error("Unclosed CSV quote");row.push(field);if(row.some(x=>x.trim()))rows.push(row);return rows;
}

export function validateBank(data){
  if(!Array.isArray(data)||data.length<1||data.length>1000)throw Error("Expected 1–1000 questions");
  return data.map((q,i)=>{if(!q||typeof q.prompt!=="string"||!q.prompt.trim()||q.prompt.length>2000)throw Error("Invalid question "+(i+1));const topic=q.topic??"General";if(typeof topic!=="string"||topic.length>120)throw Error("Invalid topic "+(i+1));return {prompt:q.prompt.trim(),topic:topic.trim()||"General"};});
}

export function importBank(raw,format){
  if(format==="json")return validateBank(JSON.parse(raw));
  const rows=parseCSV(raw);const header=(rows.shift()||[]).map(x=>x.trim().toLowerCase());const p=header.indexOf("prompt"),t=header.indexOf("topic");if(p<0)throw Error("CSV requires a prompt column");return validateBank(rows.map(r=>({prompt:r[p],topic:t<0?"General":r[t]})));
}

export function draw(bank,count,rng=Math.random){const a=[...bank];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,Math.max(0,Math.min(a.length,Math.floor(count))));}

export function grade(values){if(!Array.isArray(values)||!values.length||values.some(x=>!Number.isInteger(x)||x<0||x>4))throw Error("Scores must be integers from 0 to 4");return Math.round(values.reduce((a,b)=>a+b,0)/(values.length*4)*100);}

export function mean(history){return history.length?Math.round(history.reduce((s,x)=>s+x.score,0)/history.length):null;}
