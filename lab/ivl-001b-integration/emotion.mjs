export const STATES=['original','fear','anger','courage','boldness','determination','achievement'];
export const EVENTS={danger:'fear',obstacle:'anger',advance:'courage',dash:'boldness',current:'determination',treasure:'achievement',safe:'original'};
export const SEQUENCE=['safe','danger','advance','current','treasure','safe'];
export function target(state,intensity=1){const k=STATES.indexOf(state);if(k<0)throw Error('unknown expression');const w=new Float32Array(7),a=Math.max(0,Math.min(1,intensity));w[0]=1-a;w[k]+=a;return w;}
export function blend(w,t,dt,tau){const a=1-Math.exp(-Math.max(0,dt)/Math.max(.01,tau));for(let i=0;i<7;i++)w[i]+=(t[i]-w[i])*a;return w;}
export function eventState(event){if(!Object.hasOwn(EVENTS,event))throw Error('unknown event');return EVENTS[event];}
