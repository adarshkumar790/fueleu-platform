export function requireFields(obj:any, fields:string[]){
  for(const f of fields)
    if(!(f in obj)) throw Error(`Missing ${f}`);
}
