// Formats confirmed by the owner; add purchase URLs when supplied.
export type PurchaseFormat={label:string;isbn?:string;price?:number;currency?:string;ingramPurchaseUrl?:string;retailerPurchaseUrls?:{name:string;url:string}[]};
export type Commerce={availability:'awaiting-verification'|'available';formats:PurchaseFormat[]};
export const commerce:Record<string,Commerce>={
 'white-elephant-gypsies':{availability:'awaiting-verification',formats:[{label:'Hardback'},{label:'Paperback'}]},
 'melvin-entwistle':{availability:'awaiting-verification',formats:[{label:'Paperback'}]},
 'the-curse-of-tecumseh':{availability:'awaiting-verification',formats:[{label:'Hardback'},{label:'Paperback'}]},
 'sorrows-edge':{availability:'awaiting-verification',formats:[{label:'Paperback'}]},
 'curing-marxism':{availability:'awaiting-verification',formats:[{label:'Paperback'}]}
};
export function safePurchaseUrl(url?:string){if(!url)return null;try{const u=new URL(url);return u.protocol==='https:'?u.href:null}catch{return null}}
