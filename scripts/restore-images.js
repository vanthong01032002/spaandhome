// Khôi phục file nhị phân (ảnh/font) từ assets/public-b64/*.b64.txt vào public/
const fs=require('fs'),path=require('path');
const src=path.join(__dirname,'..','assets','public-b64'),dst=path.join(__dirname,'..','public');
function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else if(e.name.endsWith('.b64.txt')){const rel=path.relative(src,p).replace(/\.b64\.txt$/,'');const out=path.join(dst,rel);if(!fs.existsSync(out)){fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,Buffer.from(fs.readFileSync(p,'utf8'),'base64'));}}}}
if(fs.existsSync(src))walk(src);
