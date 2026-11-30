const fs=require('node:fs');
const path=require('node:path');
const out=path.join(__dirname,'dist');
fs.mkdirSync(out,{recursive:true});
for(const entry of ['index.html','assets'])fs.cpSync(path.join(__dirname,entry),path.join(out,entry),{recursive:true});
console.log('Static site built in dist/');
