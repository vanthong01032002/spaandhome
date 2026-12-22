// Khôi phục ảnh từ assets/images/*.b64.txt vào public/images (ảnh nhị phân không push GitHub trực tiếp)
const fs=require('fs'),path=require('path');
const src=path.join(__dirname,'..','assets','images'),dst=path.join(__dirname,'..','public','images');
function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else if(e.name.endsWith('.b64.txt')){const rel=path.relative(src,p).replace(/\.b64\.txt$/,'');const out=path.join(dst,rel);if(!fs.existsSync(out)){fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,Buffer.from(fs.readFileSync(p,'utf8'),'base64'));}}}}
if(fs.existsSync(src))walk(src);
