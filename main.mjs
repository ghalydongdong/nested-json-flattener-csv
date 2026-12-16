import {readdirSync,readFileSync,writeFileSync,mkdirSync} from "node:fs";
let names=[];
try{names=readdirSync("/input")}catch{}
let text,outPath=null;
if(names.length){
  names.sort();
  const name=names[0];
  text=readFileSync("/input/"+name,"utf8");
  outPath="/output/"+(name.endsWith(".in")?name.slice(0,-3):name)+".out";
}else{
  text=readFileSync(0,"utf8");
}
const rows=text.trim()?JSON.parse(text):[];
const cols=new Set();
const NEED=/[",\n\r]/;
function esc(s){return NEED.test(s)?'"'+s.replaceAll('"','""')+'"':s}
const flatRows=new Array(rows.length);
function flatten(obj,prefix,map){
  for(const k in obj){
    const v=obj[k];
    const key=prefix?prefix+"."+k:k;
    if(v!==null&&typeof v==="object"&&!Array.isArray(v)){
      flatten(v,key,map);
    }else{
      cols.add(key);
      map.set(key,v===null?"":Array.isArray(v)?esc(JSON.stringify(v)):typeof v==="string"?esc(v):String(v));
    }
  }
}
for(let i=0;i<rows.length;i++){
  const m=new Map(); flatten(rows[i],"",m); flatRows[i]=m;
}
const header=[...cols].sort();
const lines=new Array(rows.length+1);
lines[0]=header.map(esc).join(",");
for(let i=0;i<rows.length;i++){
  const m=flatRows[i]; const cells=new Array(header.length);
  for(let j=0;j<header.length;j++){
    const v=m.get(header[j]);
    cells[j]=v===undefined?"":v;
  }
  lines[i+1]=cells.join(",");
}
const out=lines.join("\n")+"\n";
if(outPath){mkdirSync("/output",{recursive:true});writeFileSync(outPath,out)}
else process.stdout.write(out);
