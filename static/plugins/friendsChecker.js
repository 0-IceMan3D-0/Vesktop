var __vcPlatform = { IS_VESKTOP: typeof VesktopNative !== "undefined", IS_DISCORD_DESKTOP: typeof VesktopNative === "undefined" && typeof DiscordNative !== "undefined" };
__vcPlatform.IS_WEB = !__vcPlatform.IS_VESKTOP && !__vcPlatform.IS_DISCORD_DESKTOP;
var me=Object.create;var x=Object.defineProperty;var pe=Object.getOwnPropertyDescriptor;var he=Object.getOwnPropertyNames;var ve=Object.getPrototypeOf,be=Object.prototype.hasOwnProperty;var v=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(r){throw t=0,r}},ye=(e,t)=>{for(var r in t)x(e,r,{get:t[r],enumerable:!0})},W=(e,t,r,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of he(t))!be.call(e,s)&&s!==r&&x(e,s,{get:()=>t[s],enumerable:!(o=pe(t,s))||o.enumerable});return e};var m=(e,t,r)=>(r=e!=null?me(ve(e)):{},W(t||!e||!e.__esModule?x(r,"default",{value:e,enumerable:!0}):r,e)),xe=e=>W(x({},"__esModule",{value:!0}),e);var z=v(P=>{var S=Vencord.Api.ContextMenu;for(let e of Object.keys(S))Object.defineProperty(P,e,{get:()=>S[e],enumerable:!0});Object.defineProperty(P,"default",{get:()=>S.ContextMenu??S,enumerable:!0});Object.defineProperty(P,"__esModule",{value:!0})});var Q=v(k=>{var D=Vencord.Util;for(let e of Object.keys(D))Object.defineProperty(k,e,{get:()=>D[e],enumerable:!0});Object.defineProperty(k,"default",{get:()=>D.modal??D,enumerable:!0});Object.defineProperty(k,"__esModule",{value:!0})});var N=v(M=>{var C=Vencord.Webpack.Common;for(let e of Object.keys(C))Object.defineProperty(M,e,{get:()=>C[e],enumerable:!0});Object.defineProperty(M,"default",{get:()=>C.common??C,enumerable:!0});Object.defineProperty(M,"__esModule",{value:!0})});var X=v(w=>{var O=Vencord.Util;for(let e of Object.keys(O))Object.defineProperty(w,e,{get:()=>O[e],enumerable:!0});Object.defineProperty(w,"default",{get:()=>O.discord??O,enumerable:!0});Object.defineProperty(w,"__esModule",{value:!0})});var Z=v(B=>{var R=Vencord.Api.Settings;for(let e of Object.keys(R))Object.defineProperty(B,e,{get:()=>R[e],enumerable:!0});Object.defineProperty(B,"default",{get:()=>R.Settings??R,enumerable:!0});Object.defineProperty(B,"__esModule",{value:!0})});var Ce={};ye(Ce,{default:()=>ke});module.exports=xe(Ce);var Se=Object.assign(document.createElement("style"),{textContent:`.vc-fc-content {
    padding-bottom: 16px;
    color: var(--text-normal, var(--text-default));
}

.vc-fc-progress {
    height: 6px;
    margin: 8px 0;
    border-radius: 3px;
    background: var(--background-modifier-accent, rgb(128 128 128 / 20%));
    overflow: hidden;
}

.vc-fc-progress > div {
    height: 100%;
    background: var(--brand-500, #5865f2);
    transition: width 0.3s;
}

.vc-fc-muted {
    color: var(--text-muted);
}

.vc-fc-error {
    color: var(--text-danger, var(--status-danger));
}

.vc-fc-note {
    margin: 8px 0;
    font-size: 13px;
}

.vc-fc-controls {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin: 12px 0;
}

.vc-fc-input {
    padding: 8px;
    border: 1px solid var(--background-modifier-accent, rgb(128 128 128 / 30%));
    border-radius: 4px;
    background: var(--input-background, var(--background-secondary));
    color: inherit;
    font: inherit;
}

input.vc-fc-input {
    flex: 1;
    min-width: 160px;
}

.vc-fc-check {
    display: flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
}

.vc-fc-row {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 8px;
    border-radius: 8px;
    cursor: pointer;
}

.vc-fc-row:hover {
    background: var(--background-modifier-hover);
}

.vc-fc-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    flex-shrink: 0;
}

.vc-fc-info {
    min-width: 0;
    line-height: 1.4;
}

.vc-fc-name {
    font-weight: 600;
    color: var(--header-primary, var(--text-strong));
}

.vc-fc-tag {
    margin-left: 6px;
    padding: 1px 6px;
    border-radius: 4px;
    background: var(--brand-500, #5865f2);
    color: white;
    font-size: 11px;
    font-weight: 600;
}

`}),H=()=>document.head.append(Se);document.head?H():document.addEventListener("DOMContentLoaded",H,{once:!0});var oe=m(z()),se=m(Q());function _(e){return e}var ae=m(N());var ne=m(X()),i=m(N());var u=m(N()),c=new Map,J=e=>new Promise(t=>setTimeout(t,e));async function Pe(e,t){let{body:r}=await u.RestAPI.get({url:u.Constants.Endpoints.USER_PROFILE(e),query:{with_mutual_guilds:!0,with_mutual_friends:!0,with_mutual_friends_count:!0,guild_id:t},oldFormErrors:!0});return{friends:(r.mutual_friends??[]).map(o=>({id:o.id,name:o.global_name||o.username})),guildIds:(r.mutual_guilds??[]).map(o=>o.id)}}function U(e,t){return e===u.UserStore.getCurrentUser()?.id?!1:!(t&&u.UserStore.getUser(e)?.bot)}async function Y(e,t,r,o){for(;!e.stopped;){let s=u.GuildMemberStore.getMemberIds(t).find(a=>!c.has(a)&&U(a,r.skipBots));if(!s)break;try{c.set(s,await Pe(s,t))}catch(a){if(a?.status===429){await J((Number(a.body?.retry_after)||10)*1e3+1e3);continue}c.set(s,{friends:[],guildIds:[],error:a?.body?.message??a?.message??String(a)})}o(),await J(r.delay)}}var ee=m(Z());var E=(0,ee.definePluginSettings)({delay:{type:1,description:"Milliseconds to wait between members (minimum 500). Lower is faster but more likely to get rate limited",default:1500},skipBots:{type:3,description:"Skip bots",default:!0}});var A=200;function I(e,t){let r=i.UserStore.getUser(e);return i.GuildMemberStore.getNick(t,e)??r?.globalName??r?.username??e}function te(e,t=5){return e.length>t?`${e.slice(0,t).join(", ")} and ${e.length-t} more`:e.join(", ")}function De({userId:e,guild:t,mutuals:r}){let o=i.UserStore.getUser(e),s=r?.guildIds.filter(d=>d!==t.id)??[],a=s.map(d=>i.GuildStore.getGuild(d)?.name??"Unknown server"),g;return r?r.error?g=Vencord.Webpack.Common.React.createElement("div",{className:"vc-fc-error"},"Couldn't check: ",r.error):!r.friends.length&&!s.length?g=Vencord.Webpack.Common.React.createElement("div",{className:"vc-fc-muted"},"No mutual friends or other mutual servers"):g=Vencord.Webpack.Common.React.createElement(Vencord.Webpack.Common.React.Fragment,null,r.friends.length>0&&Vencord.Webpack.Common.React.createElement("div",null,Vencord.Webpack.Common.React.createElement("b",null,r.friends.length," mutual friend",r.friends.length===1?"":"s",":")," ",te(r.friends.map(d=>d.name))),s.length>0&&Vencord.Webpack.Common.React.createElement("div",null,Vencord.Webpack.Common.React.createElement("b",null,s.length," other mutual server",s.length===1?"":"s",":")," ",te(a))):g=Vencord.Webpack.Common.React.createElement("div",{className:"vc-fc-muted"},"Not checked yet"),Vencord.Webpack.Common.React.createElement("div",{className:"vc-fc-row",role:"button",tabIndex:0,onClick:()=>(0,ne.openUserProfile)(e)},o&&Vencord.Webpack.Common.React.createElement("img",{className:"vc-fc-avatar",src:i.IconUtils.getUserAvatarURL(o,!1,80),alt:""}),Vencord.Webpack.Common.React.createElement("div",{className:"vc-fc-info"},Vencord.Webpack.Common.React.createElement("div",{className:"vc-fc-name"},I(e,t.id),o&&Vencord.Webpack.Common.React.createElement("span",{className:"vc-fc-muted"}," @",o.username),i.RelationshipStore.isFriend(e)&&Vencord.Webpack.Common.React.createElement("span",{className:"vc-fc-tag"},"Friend")),g))}function re({guild:e,...t}){let[r,o]=(0,i.useState)(!1),[,s]=(0,i.useState)(0),[a,g]=(0,i.useState)(""),[d,le]=(0,i.useState)("friends"),[G,ce]=(0,i.useState)(!1),p=(0,i.useRef)(void 0),{delay:T,skipBots:V}=E.use(["delay","skipBots"]),f=(0,i.useStateFromStores)([i.GuildMemberStore],()=>i.GuildMemberStore.getMemberIds(e.id),null,(n,l)=>n.length===l.length).filter(n=>U(n,V));(0,i.useEffect)(()=>()=>{p.current&&(p.current.stopped=!0)},[]);function de(){let n={stopped:!1};p.current=n,o(!0),Y(n,e.id,{delay:Math.max(500,T),skipBots:V},()=>s(l=>l+1)).finally(()=>p.current===n&&o(!1))}function K(){p.current&&(p.current.stopped=!0),o(!1)}function ue(){K();for(let n of f)c.delete(n);s(n=>n+1)}let h=f.filter(n=>c.has(n)),ge=h.filter(n=>c.get(n).friends.length>0).length,F=f.length-h.length,fe=Math.ceil(F*(Math.max(500,T)+300)/6e4),$=a.trim().toLowerCase(),L=n=>c.get(n)?.guildIds.filter(l=>l!==e.id).length??-1,j=n=>c.get(n)?.friends.length??-1,b=f.filter(n=>{if(G&&!(j(n)>0||L(n)>0))return!1;if(!$)return!0;let l=i.UserStore.getUser(n);return[I(n,e.id),l?.username].some(y=>y?.toLowerCase().includes($))}).sort((n,l)=>{if(d==="name")return I(n,e.id).localeCompare(I(l,e.id));let[y,q]=d==="friends"?[j,L]:[L,j];return y(l)-y(n)||q(l)-q(n)});return Vencord.Webpack.Common.React.createElement(i.Modal,{...t,size:"xl",title:`Friends Checker: ${e.name}`,subtitle:`${f.length} members loaded \xB7 ${h.length} checked \xB7 ${ge} with mutual friends`+(r&&F>0?` \xB7 about ${fe} min left`:""),actions:[{text:"Clear results",variant:"secondary",onClick:ue,disabled:h.length===0},r?{text:"Stop",variant:"secondary",onClick:K}:{text:h.length?"Continue checking":"Start checking",variant:"primary",onClick:de,disabled:F===0}]},Vencord.Webpack.Common.React.createElement("div",{className:"vc-fc-content"},Vencord.Webpack.Common.React.createElement("div",{className:"vc-fc-progress"},Vencord.Webpack.Common.React.createElement("div",{style:{width:`${f.length?h.length/f.length*100:0}%`}})),Vencord.Webpack.Common.React.createElement("div",{className:"vc-fc-muted vc-fc-note"},"Checks one member every ",(Math.max(500,T)/1e3).toFixed(1)," s, which is slow on purpose: fetching many profiles quickly can get your account rate limited or flagged. Discord only loads the members it has shown you, so on big servers scroll through the member list to load more. They're added here as they load."),Vencord.Webpack.Common.React.createElement("div",{className:"vc-fc-controls"},Vencord.Webpack.Common.React.createElement("input",{className:"vc-fc-input",placeholder:"Search members",value:a,onChange:n=>g(n.currentTarget.value)}),Vencord.Webpack.Common.React.createElement("select",{className:"vc-fc-input",value:d,onChange:n=>le(n.currentTarget.value)},Vencord.Webpack.Common.React.createElement("option",{value:"friends"},"Most mutual friends"),Vencord.Webpack.Common.React.createElement("option",{value:"servers"},"Most mutual servers"),Vencord.Webpack.Common.React.createElement("option",{value:"name"},"Name")),Vencord.Webpack.Common.React.createElement("label",{className:"vc-fc-check"},Vencord.Webpack.Common.React.createElement("input",{type:"checkbox",checked:G,onChange:n=>ce(n.currentTarget.checked)}),"Only people with mutuals")),b.slice(0,A).map(n=>Vencord.Webpack.Common.React.createElement(De,{key:n,userId:n,guild:e,mutuals:c.get(n)})),b.length>A&&Vencord.Webpack.Common.React.createElement("div",{className:"vc-fc-muted vc-fc-note"},"Showing ",A," of ",b.length,". Search to find someone else."),b.length===0&&Vencord.Webpack.Common.React.createElement("div",{className:"vc-fc-muted vc-fc-note"},"No members to show.")))}var ie=(e,{guild:t})=>{if(!t)return;let r=Vencord.Webpack.Common.React.createElement(ae.Menu.MenuItem,{id:"vc-friends-checker",label:"Check Mutual Friends",action:()=>(0,se.openModal)(o=>Vencord.Webpack.Common.React.createElement(re,{...o,guild:t}))});((0,oe.findGroupChildrenByChildId)("privacy",e)??e).push(r)},ke=_({name:"FriendsChecker",description:"Checks every member of a server and shows your mutual friends and mutual servers with each of them",authors:[{name:"0-IceMan3D-0",id:0n}],settings:E,contextMenus:{"guild-context":ie,"guild-header-popout":ie}});
