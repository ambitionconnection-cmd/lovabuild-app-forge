import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SHOP_COLUMNS, BRAND_COLUMNS, DEFAULT_FILTERS, makeCSV, planImport, matchesFilters, duplicateAddressIds, exportRows, lowPrecision, type DataRow } from './adminDataTools';

const brand: DataRow = { id:'00000000-0000-4000-8000-000000000001',slug:'stussy',name:'Stüssy',official_website:'https://stussy.com',is_active:true };
const shop: DataRow = { id:'00000000-0000-4000-8000-000000000002',slug:'stussy-soho',name:'Stüssy Soho',city:'London',country:'United Kingdom',address:'1 Wardour Street',latitude:51.5123,longitude:-0.1334,category:'streetwear',brand_id:brand.id,is_active:true,official_site:'https://stussy.com',is_unique_shop:false };

test('shops export exactly the requested columns', () => assert.equal(makeCSV('shops',[]).slice(1).trimEnd(),SHOP_COLUMNS.join(',')));
test('brands export exactly the requested columns', () => assert.equal(makeCSV('brands',[]).slice(1).trimEnd(),BRAND_COLUMNS.join(',')));
test('CSV starts with UTF-8 BOM and preserves accents and Thai/Japanese/Chinese', () => {
  const csv = makeCSV('brands',[{...brand,name:'Stüssy ไทย 日本 中文'}]);
  assert.deepEqual([...new TextEncoder().encode(csv).slice(0,3)],[239,187,191]);
  assert.equal(planImport('brands',csv,[brand])[0].changes.name,'Stüssy ไทย 日本 中文');
});
test('selected rows export, otherwise every filtered row exports', () => {
  const second = {...shop,id:'second'};
  assert.deepEqual(exportRows([shop,second],new Set([shop.id])),[shop]);
  assert.deepEqual(exportRows([shop,second],new Set()),[shop,second]);
});
test('ID matches update without overwriting blank or absent fields', () => {
  const row = planImport('shops',`id,name,official_site\n${shop.id},New name,`,[shop])[0];
  assert.equal(row.action,'updated'); assert.equal(row.targetId,shop.id);
  assert.deepEqual(row.changes,{name:'New name'}); assert.deepEqual(row.errors,[]);
});
test('existing slug updates when no ID is supplied', () => {
  const row = planImport('shops','slug,city\nstussy-soho,Paris',[shop])[0];
  assert.equal(row.targetId,shop.id); assert.equal(row.action,'updated');
});
test('unmatched ID and slug create a new shop', () => {
  const row = planImport('shops','id,slug,name,address,city,country,latitude,longitude\n00000000-0000-4000-8000-000000000003,new,New,1 Street,London,United Kingdom,51.12345678,-0.12345678',[shop])[0];
  assert.equal(row.action,'new'); assert.equal(row.changes.id,'00000000-0000-4000-8000-000000000003'); assert.deepEqual(row.errors,[]);
});
test('false is a non-empty update and is not skipped', () => {
  const row = planImport('shops',`id,is_active,is_unique_shop\n${shop.id},false,false`,[shop])[0];
  assert.equal(row.changes.is_active,false); assert.equal(row.changes.is_unique_shop,false);
});
test('ID/slug conflicts are errors rather than updating the wrong record', () => {
  const other = {...shop,id:'00000000-0000-4000-8000-000000000004',slug:'other'};
  assert.match(planImport('shops',`id,slug\n${shop.id},other`,[shop,other])[0].errors.join(' '),/different records/);
});
test('duplicate update targets have a row-numbered error', () => {
  const rows = planImport('shops',`id,city\n${shop.id},Paris\n${shop.id},Tokyo`,[shop]);
  assert.equal(rows[1].rowNumber,3); assert.match(rows[1].errors.join(' '),/Duplicate target/);
});
test('coordinate updates below 8 decimals are rejected; 8 decimals accepted', () => {
  assert.match(planImport('shops',`id,latitude\n${shop.id},51.1234`,[shop])[0].errors.join(' '),/8 decimal/);
  assert.deepEqual(planImport('shops',`id,latitude\n${shop.id},51.12345678`,[shop])[0].errors,[]);
});
test('out-of-range longitude is rejected', () => assert.match(planImport('shops',`id,longitude\n${shop.id},181.00000000`,[shop])[0].errors.join(' '),/valid range/));
test('shop export can be imported back with the linked brand intact', () => {
  const row = planImport('shops',makeCSV('shops',[{...shop,brand_name:brand.name}]),[shop],[brand])[0];
  assert.deepEqual(row.errors,[]); assert.equal(row.changes.brand_id,brand.id);
  assert.equal(row.changes.longitude,'-0.13340000');
});
test('unmatched brand name is a preview error, not a silent new brand', () => assert.match(planImport('shops',`id,brand_name\n${shop.id},Unknown`,[shop],[brand])[0].errors.join(' '),/existing brand/));
test('all missing predicates use their actual record fields', () => {
  assert.equal(matchesFilters(shop,'shops',{...DEFAULT_FILTERS,noLogo:true},new Set()),true);
  assert.equal(matchesFilters(shop,'shops',{...DEFAULT_FILTERS,noWebsite:true},new Set()),false);
  assert.equal(matchesFilters(shop,'shops',{...DEFAULT_FILTERS,noCategory:true},new Set()),false);
  assert.equal(matchesFilters(shop,'shops',{...DEFAULT_FILTERS,noInstagram:true},new Set()),true);
});
test('brand city filters use linked shops rather than inventing a brand city', () => {
  const cities = new Map([[brand.id,new Set(['London'])]]);
  assert.equal(matchesFilters(brand,'brands',{...DEFAULT_FILTERS,city:'London'},new Set(),cities),true);
  assert.equal(matchesFilters(brand,'brands',{...DEFAULT_FILTERS,city:'Paris'},new Set(),cities),false);
});
test('address duplicates are scoped to city and country and count shops', () => {
  const second = {...shop,id:'second',address:'  1   Wardour Street '};
  const paris = {...shop,id:'paris',city:'Paris'};
  assert.deepEqual([...duplicateAddressIds([shop,second,paris])].sort(),[shop.id,'second'].sort());
});
test('stored numeric scale 8 is not confused with a short JSON number', () => {
  assert.equal(lowPrecision(shop),false);
  assert.equal(lowPrecision({...shop,latitude:'51.1234'}),true);
  assert.equal(lowPrecision({...shop,latitude:'51.12000000'}),false);
  assert.equal(lowPrecision({...shop,longitude:null}),true);
});
test('new records require fields but partial updates do not', () => {
  assert.match(planImport('shops','name\nNew',[])[0].errors.join(' '),/Missing address/);
  assert.deepEqual(planImport('shops',`id,phone\n${shop.id},+442012345678`,[shop])[0].errors,[]);
});
test('quoted commas and multiline content are parsed safely', () => {
  const row = planImport('brands',`id,description\n${brand.id},"Line one, text\nLine two"`,[brand])[0];
  assert.equal(row.changes.description,'Line one, text\nLine two'); assert.deepEqual(row.errors,[]);
});