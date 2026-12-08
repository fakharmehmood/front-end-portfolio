#!/usr/bin/env python3
"""Refresh a public product snapshot for the static portfolio demo (requires internet)."""
import json, urllib.request, datetime, concurrent.futures, time
stores={'pk':'https://pk.lamaretail.com','uae':'https://uae.lamaretail.com','root':'https://lamaretail.com'}
def retrieve(item):
 name,base=item; out=[]
 for page in range(1,51):
  req=urllib.request.Request(f'{base}/products.json?limit=250&page={page}',headers={'User-Agent':'Mozilla/5.0 portfolio catalog audit'})
  for attempt in range(3):
   try:
    with urllib.request.urlopen(req,timeout=40) as r: products=json.load(r)['products']
    break
   except Exception:
    if attempt==2: raise
    time.sleep(attempt+1)
  for p in products:
   v=p.get('variants',[]); options=p.get('options',[])
   si=next((i for i,o in enumerate(options,1) if o.get('name','').lower() in ('size','sizes')),None)
   sizes=[{'name':str(x.get('option'+str(si)) or x.get('title') or ''),'available':bool(x.get('available')),'sku':str(x.get('sku') or '')} for x in v] if si else []
   out.append({'title':p.get('title',''),'handle':p.get('handle',''),'type':p.get('product_type','') or 'Uncategorized','available':any(x.get('available') for x in v),'variantCount':len(v),'sizes':sizes,'images':len(p.get('images',[])), 'sku':next((x.get('sku') for x in v if x.get('sku')),''), 'skus':[x.get('sku') for x in v if x.get('sku')]})
  if len(products)<250: break
 else: raise RuntimeError(f'{name}: pagination limit exceeded; snapshot not written')
 print(name,len(out),flush=True); return name,out
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool: data=dict(pool.map(retrieve,stores.items()))
snapshot={'generatedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'sources':stores,'stores':data}
with open('snapshot.js','w',encoding='utf-8') as f: f.write('window.CATALOG_SNAPSHOT = '+json.dumps(snapshot,ensure_ascii=False,separators=(',',':'))+';\n')
print('Snapshot saved. Storefront availability only; inventory counts and orders are not public.')
