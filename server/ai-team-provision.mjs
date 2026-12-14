// Internal adapter only. Supply reviewed facts, never raw visitor instructions.
// Persist the location ID before calling startDrafts. Reconcile uncertain
// location responses in HighLevel before retrying creation.
async function post(path,token,body,key){
 if(!token)throw Error('Missing scoped credential')
 const res=await fetch('https://services.leadconnectorhq.com/'+path,{
 method:'POST',signal:AbortSignal.timeout(20000),
 headers:{Authorization:'Bearer '+token,Version:'v3','Content-Type':'application/json',...(key?{'Idempotency-Key':key}:{})},
 body:JSON.stringify(body)})
 if(!res.ok)throw Error(path+' HTTP '+res.status)
 return res.json()
}
export async function createLocation({agencyToken,companyId,name,approved}){
 if(approved!==true||!companyId||!name)throw Error('Missing approved account details')
 return post('locations',agencyToken,{companyId,name})
}
export async function startDrafts({locationToken,locationId,orderId,roles,approvedFacts,handoff,approved}){
 if(approved!==true||!locationId||!orderId||!approvedFacts||!handoff||!Array.isArray(roles)||roles.length<1||roles.length>15||!roles.every(r=>typeof r==='string'&&r.trim()))throw Error('Incomplete reviewed plan')
 const builds=[]
 for(const [i,role] of roles.entries()){
 const message=['Create a draft only. Do not publish or contact anyone.',role,
 'Use only approved facts. Respect opt-outs. Never invent prices, promises or availability. Log outcomes in CRM. Escalate uncertainty to '+handoff,
 'Approved business facts: '+approvedFacts].join('\n')
 builds.push(await post('agent-studio/managed-agents/builds',locationToken,{locationId,message},orderId+'-'+i))
 }
 return builds
}
