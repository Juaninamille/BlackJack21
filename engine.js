/* Blackjack 21: pure rules and strategy helpers. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.BJ=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const ranks=['A','2','3','4','5','6','7','8','9','10','J','Q','K'],suits=['♠','♥','♣','♦'];
const val=r=>r==='A'?11:['J','Q','K'].includes(r)?10:Number(r);
function shoe(decks=6,random=Math.random){const a=[];for(let i=0;i<decks;i++)for(const r of ranks)for(const s of suits)a.push({r,s});for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function score(cards){let v=0,aces=0;for(const c of cards){v+=val(c.r);if(c.r==='A')aces++}while(v>21&&aces){v-=10;aces--}return {v,soft:aces>0}}
const natural=cards=>cards.length===2&&score(cards).v===21;
const pair=cards=>cards.length===2&&val(cards[0].r)===val(cards[1].r)?val(cards[0].r):0;
function best(cards,up,opts={}){const {double=true,split=true,h17=false}=opts;const {v,soft}=score(cards),p=pair(cards),u=typeof up==='number'?up:val(up.r);const D=(fallback='Hit')=>double?'Double':fallback;
if(split&&p){if(p===11||p===8)return 'Split';if([2,3,7].includes(p)&&u>=2&&u<=7)return 'Split';if(p===4&&u>=5&&u<=6)return 'Split';if(p===6&&u>=2&&u<=6)return 'Split';if(p===9&&((u>=2&&u<=6)||u===8||u===9))return 'Split';}
if(soft){if(v>=20)return 'Stand';if(v===19)return h17&&u===6?D('Stand'):'Stand';if(v===18){if(u>= (h17?2:3)&&u<=6)return D('Stand');return [2,7,8].includes(u)?'Stand':'Hit'}if(v===17)return u>=3&&u<=6?D():'Hit';if(v===15||v===16)return u>=4&&u<=6?D():'Hit';if(v===13||v===14)return u>=5&&u<=6?D():'Hit';return 'Hit'}
if(v>=17)return 'Stand';if(v>=13)return u>=2&&u<=6?'Stand':'Hit';if(v===12)return u>=4&&u<=6?'Stand':'Hit';if(v===11)return u<=10||h17?D():'Hit';if(v===10)return u<=9?D():'Hit';if(v===9)return u>=3&&u<=6?D():'Hit';return 'Hit'}
function reason(cards,up,move){const {v,soft}=score(cards),u=val(up.r),label=u===11?'ace':String(u),hand=(soft?'Soft ':'Hard ')+v;if(move==='Split'){if(pair(cards)===11)return 'Two starting aces are stronger played separately.';if(pair(cards)===8)return 'Splitting eights avoids playing a weak hard 16.';return 'Basic strategy favors separate hands against this dealer upcard.'}if(move==='Double')return `${hand} against a dealer ${label} favors a double when available: one more card, twice the stake.`;if(move==='Stand')return `${hand} against a dealer ${label}: keeping your total has the better expected outcome.`;return `${hand} against a dealer ${label}: taking another card has the better expected outcome.`}
const dealerDraw=(cards,h17=false)=>{const s=score(cards);return s.v<17||(h17&&s.v===17&&s.soft)};
function payout(hand,dealer){const v=score(hand.cards).v,dv=score(dealer).v,bj=natural(hand.cards)&&!hand.split,db=natural(dealer),b=hand.stake;if(v>21)return {returned:0,result:'Bust'};if(db)return bj?{returned:b,result:'Push'}:{returned:0,result:'Loss'};if(bj)return {returned:2.5*b,result:'Blackjack'};if(dv>21||v>dv)return {returned:2*b,result:'Win'};if(v===dv)return {returned:b,result:'Push'};return {returned:0,result:'Loss'}}
return {ranks,suits,val,shoe,score,natural,pair,best,reason,dealerDraw,payout};});
