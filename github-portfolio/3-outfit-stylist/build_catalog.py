#!/usr/bin/env python3
"""Build a small, heuristic-tagged snapshot of public Pakistan listings."""
import urllib.request,json,collections,datetime
roles={'top':{'PULLOVERS','SWEATERS','SWEATSHIRTS','SHIRTS','HOODIES','POLO','T-SHIRTS','BLOUSES','CARDIGANS','BASIC COLLAR SHIRTS','BUTTON DOWN SHIRTS'},'bottom':{'PANTS','JEANS','TROUSERS','SKIRTS','SLACKS'},'shoes':{'LOAFERS','SNEAKERS','HEELS','LACE-UP','LACE-UPS','BOOTS','PUMPS','MOCCASINS','SLIDES'},'accessory':{'SHOULDER BAGS','CROSSBODY','HANDBAGS','LEATHER BELTS','CAPS','BAGS','TOTE BAGS','BELTS'}}
allp=[]
for page in range(1,13):
 req=urllib.request.Request(f'https://pk.lamaretail.com/products.json?limit=250&page={page}',headers={'User-Agent':'Mozilla/5.0'})
 with urllib.request.urlopen(req,timeout=30) as f: rows=json.load(f)['products']
 allp.extend(rows)
 if len(rows)<250:break
picks=collections.defaultdict(list);seen=set()
for p in allp:
 if not p.get('images') or not p.get('variants'):continue
 v=[v for v in p['variants'] if v.get('available') and v.get('sku')]
 if not v:continue
 sku=v[0]['sku'].upper(); gender='women' if sku.startswith(('WA','WF','WC')) else 'men' if sku.startswith(('MA','MF','MC')) else None
 role=next((role for role,types in roles.items() if p.get('product_type','').upper() in types),None)
 if not gender or not role or len(picks[(gender,role)])>=18:continue
 if p['handle'] in seen:continue
 try: price=float(v[0]['price'])
 except (ValueError,TypeError):continue
 options=p.get('options',[]); color=next((o.get('values',[''])[0] for o in options if o.get('name','').lower() in ('color','colour')), 'Unknown')
 if not color:color='Unknown'
 title=p['title'];typ=p.get('product_type','');text=(title+' '+typ).upper()
 tags=['casual']
 if any(t in text for t in ['SHIRT','BLOUSE','LOAFER','PANTS','TROUSER','SLACK','BELT','BAG','PUMP']):tags.append('office')
 if any(t in text for t in ['HEELS','LOAFER','SHIRT','PUMP','SLACK','BELT','BAG','BLOUSE']):tags.append('formal')
 if any(t in text for t in ['SWEAT','HOODIE','CARDIGAN','SWEATER','PULLOVER','BOOT','JEANS','PANTS','SHIRT','BAG']):tags.append('winter')
 item={'id':p['handle'],'title':title,'category':typ,'department':gender,'role':role,'color':str(color),'price':price,'image':p['images'][0]['src'],'sku':sku,'url':'https://pk.lamaretail.com/products/'+p['handle'],'occasions':tags}
 picks[(gender,role)].append(item);seen.add(p['handle'])
items=[x for a in picks.values() for x in a]
with open('catalog.js','w',encoding='utf-8') as f:f.write('window.STYLIST_CATALOG = '+json.dumps(items,ensure_ascii=False,separators=(',',':'))+';\n')
print('catalog size',len(items));print({str(k):len(v) for k,v in picks.items()})
