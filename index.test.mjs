import test from 'node:test'
import assert from 'node:assert/strict'
import {product} from './index.mjs'
test('partial outages and repeated reads',async()=>{
  const fail=()=>{throw Error('offline')}
  for(let i=0;i<2;i++){
    assert.deepEqual(await product('tea',()=> 'Tea',fail),{status:200,name:'Tea',rating:null})
  }
  assert.equal((await product('tea',fail,fail)).status,503)
  assert.equal((await product('tea',()=>null,fail)).status,404)
  assert.equal((await product('',fail,fail)).status,400)
  assert.equal((await product('tea',()=> 'Tea',()=>0)).rating,0)
})
