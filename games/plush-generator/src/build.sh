set -e
cd "$(dirname "$0")"
esbuild gen.js --bundle --minify --format=iife --alias:three=./three.module.min.js --outfile=app.js --log-level=warning
python3 -I - <<'P'
p=open('page.html').read(); js=open('texdata.js').read()+'\n'+open('app.js').read()
lic=open('LICENSE-three.txt').read()
js='/* three.js\n'+lic.replace('*/','* /')+'*/\n'+js
open('../index.html','w').write(p.replace('/*APP*/',js.replace('</script','<\\/script')))
P
ls -la ../index.html
