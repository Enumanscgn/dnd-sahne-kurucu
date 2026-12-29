var f0=Object.create;var uf=Object.defineProperty;var p0=Object.getOwnPropertyDescriptor;var m0=Object.getOwnPropertyNames;var g0=Object.getPrototypeOf,x0=Object.prototype.hasOwnProperty;var y0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var v0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of m0(t))!x0.call(i,s)&&s!==e&&uf(i,s,{get:()=>t[s],enumerable:!(n=p0(t,s))||n.enumerable});return i};var _0=(i,t,e)=>(e=i!=null?f0(g0(i)):{},v0(t||!i||!i.__esModule?uf(e,"default",{value:i,enumerable:!0}):e,i));var wf=y0((Zw,jc)=>{"use strict";var Vs=typeof Reflect=="object"?Reflect:null,pf=Vs&&typeof Vs.apply=="function"?Vs.apply:function(t,e,n){return Function.prototype.apply.call(t,e,n)},ca;Vs&&typeof Vs.ownKeys=="function"?ca=Vs.ownKeys:Object.getOwnPropertySymbols?ca=function(t){return Object.getOwnPropertyNames(t).concat(Object.getOwnPropertySymbols(t))}:ca=function(t){return Object.getOwnPropertyNames(t)};function M0(i){console&&console.warn&&console.warn(i)}var gf=Number.isNaN||function(t){return t!==t};function ce(){ce.init.call(this)}jc.exports=ce;jc.exports.once=T0;ce.EventEmitter=ce;ce.prototype._events=void 0;ce.prototype._eventsCount=0;ce.prototype._maxListeners=void 0;var mf=10;function ua(i){if(typeof i!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof i)}Object.defineProperty(ce,"defaultMaxListeners",{enumerable:!0,get:function(){return mf},set:function(i){if(typeof i!="number"||i<0||gf(i))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+i+".");mf=i}});ce.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};ce.prototype.setMaxListeners=function(t){if(typeof t!="number"||t<0||gf(t))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+t+".");return this._maxListeners=t,this};function xf(i){return i._maxListeners===void 0?ce.defaultMaxListeners:i._maxListeners}ce.prototype.getMaxListeners=function(){return xf(this)};ce.prototype.emit=function(t){for(var e=[],n=1;n<arguments.length;n++)e.push(arguments[n]);var s=t==="error",r=this._events;if(r!==void 0)s=s&&r.error===void 0;else if(!s)return!1;if(s){var o;if(e.length>0&&(o=e[0]),o instanceof Error)throw o;var a=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw a.context=o,a}var l=r[t];if(l===void 0)return!1;if(typeof l=="function")pf(l,this,e);else for(var c=l.length,u=bf(l,c),n=0;n<c;++n)pf(u[n],this,e);return!0};function yf(i,t,e,n){var s,r,o;if(ua(e),r=i._events,r===void 0?(r=i._events=Object.create(null),i._eventsCount=0):(r.newListener!==void 0&&(i.emit("newListener",t,e.listener?e.listener:e),r=i._events),o=r[t]),o===void 0)o=r[t]=e,++i._eventsCount;else if(typeof o=="function"?o=r[t]=n?[e,o]:[o,e]:n?o.unshift(e):o.push(e),s=xf(i),s>0&&o.length>s&&!o.warned){o.warned=!0;var a=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(t)+" listeners added. Use emitter.setMaxListeners() to increase limit");a.name="MaxListenersExceededWarning",a.emitter=i,a.type=t,a.count=o.length,M0(a)}return i}ce.prototype.addListener=function(t,e){return yf(this,t,e,!1)};ce.prototype.on=ce.prototype.addListener;ce.prototype.prependListener=function(t,e){return yf(this,t,e,!0)};function b0(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function vf(i,t,e){var n={fired:!1,wrapFn:void 0,target:i,type:t,listener:e},s=b0.bind(n);return s.listener=e,n.wrapFn=s,s}ce.prototype.once=function(t,e){return ua(e),this.on(t,vf(this,t,e)),this};ce.prototype.prependOnceListener=function(t,e){return ua(e),this.prependListener(t,vf(this,t,e)),this};ce.prototype.removeListener=function(t,e){var n,s,r,o,a;if(ua(e),s=this._events,s===void 0)return this;if(n=s[t],n===void 0)return this;if(n===e||n.listener===e)--this._eventsCount===0?this._events=Object.create(null):(delete s[t],s.removeListener&&this.emit("removeListener",t,n.listener||e));else if(typeof n!="function"){for(r=-1,o=n.length-1;o>=0;o--)if(n[o]===e||n[o].listener===e){a=n[o].listener,r=o;break}if(r<0)return this;r===0?n.shift():S0(n,r),n.length===1&&(s[t]=n[0]),s.removeListener!==void 0&&this.emit("removeListener",t,a||e)}return this};ce.prototype.off=ce.prototype.removeListener;ce.prototype.removeAllListeners=function(t){var e,n,s;if(n=this._events,n===void 0)return this;if(n.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):n[t]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete n[t]),this;if(arguments.length===0){var r=Object.keys(n),o;for(s=0;s<r.length;++s)o=r[s],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(e=n[t],typeof e=="function")this.removeListener(t,e);else if(e!==void 0)for(s=e.length-1;s>=0;s--)this.removeListener(t,e[s]);return this};function _f(i,t,e){var n=i._events;if(n===void 0)return[];var s=n[t];return s===void 0?[]:typeof s=="function"?e?[s.listener||s]:[s]:e?w0(s):bf(s,s.length)}ce.prototype.listeners=function(t){return _f(this,t,!0)};ce.prototype.rawListeners=function(t){return _f(this,t,!1)};ce.listenerCount=function(i,t){return typeof i.listenerCount=="function"?i.listenerCount(t):Mf.call(i,t)};ce.prototype.listenerCount=Mf;function Mf(i){var t=this._events;if(t!==void 0){var e=t[i];if(typeof e=="function")return 1;if(e!==void 0)return e.length}return 0}ce.prototype.eventNames=function(){return this._eventsCount>0?ca(this._events):[]};function bf(i,t){for(var e=new Array(t),n=0;n<t;++n)e[n]=i[n];return e}function S0(i,t){for(;t+1<i.length;t++)i[t]=i[t+1];i.pop()}function w0(i){for(var t=new Array(i.length),e=0;e<t.length;++e)t[e]=i[e].listener||i[e];return t}function T0(i,t){return new Promise(function(e,n){function s(o){i.removeListener(t,r),n(o)}function r(){typeof i.removeListener=="function"&&i.removeListener("error",s),e([].slice.call(arguments))}Sf(i,t,r,{once:!0}),t!=="error"&&A0(i,s,{once:!0})})}function A0(i,t,e){typeof i.on=="function"&&Sf(i,"error",t,e)}function Sf(i,t,e,n){if(typeof i.on=="function")n.once?i.once(t,e):i.on(t,e);else if(typeof i.addEventListener=="function")i.addEventListener(t,function s(r){n.once&&i.removeEventListener(t,s),e(r)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof i)}});var an=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},$c=class{constructor(t){this.messageBus=t}get id(){if(!this.messageBus.userId)throw Error("Unable to get user ID: not ready");return this.messageBus.userId}getSelection(){return an(this,void 0,void 0,function*(){let{selection:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_SELECTION",{});return t})}select(t,e){return an(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_PLAYER_SELECT",{items:t,replace:e})})}deselect(t){return an(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_PLAYER_DESELECT",{items:t})})}getName(){return an(this,void 0,void 0,function*(){let{name:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_NAME",{});return t})}setName(t){return an(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_PLAYER_SET_NAME",{name:t})})}getColor(){return an(this,void 0,void 0,function*(){let{color:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_COLOR",{});return t})}setColor(t){return an(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_PLAYER_SET_COLOR",{color:t})})}getSyncView(){return an(this,void 0,void 0,function*(){let{syncView:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_SYNC_VIEW",{});return t})}setSyncView(t){return an(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_PLAYER_SET_SYNC_VIEW",{syncView:t})})}getId(){return an(this,void 0,void 0,function*(){let{id:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_ID",{});return t})}getRole(){return an(this,void 0,void 0,function*(){let{role:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_ROLE",{});return t})}getMetadata(){return an(this,void 0,void 0,function*(){let{metadata:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_METADATA",{});return t})}setMetadata(t){return an(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_PLAYER_SET_METADATA",{update:t})})}hasPermission(t){return an(this,void 0,void 0,function*(){if((yield this.getRole())==="GM")return!0;let{permissions:n}=yield this.messageBus.sendAsync("OBR_ROOM_GET_PERMISSIONS",{});return n.indexOf(t)>-1})}getConnectionId(){return an(this,void 0,void 0,function*(){let{connectionId:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_CONNECTION_ID",{});return t})}onChange(t){let e=n=>{t(n.player)};return this.messageBus.send("OBR_PLAYER_SUBSCRIBE",{}),this.messageBus.on("OBR_PLAYER_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_PLAYER_UNSUBSCRIBE",{}),this.messageBus.off("OBR_PLAYER_EVENT_CHANGE",e)}}},hf=$c;var $n=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Zc=class{constructor(t){this.messageBus=t}reset(){return $n(this,void 0,void 0,function*(){let{transform:t}=yield this.messageBus.sendAsync("OBR_VIEWPORT_RESET",{});return t})}animateTo(t){return $n(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_VIEWPORT_ANIMATE_TO",{transform:t})})}animateToBounds(t){return $n(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_VIEWPORT_ANIMATE_TO_BOUNDS",{bounds:t})})}getPosition(){return $n(this,void 0,void 0,function*(){let{position:t}=yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_POSITION",{});return t})}setPosition(t){return $n(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_VIEWPORT_SET_POSITION",{position:t})})}getScale(){return $n(this,void 0,void 0,function*(){let{scale:t}=yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_SCALE",{});return t})}setScale(t){return $n(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_VIEWPORT_SET_SCALE",{scale:t})})}getWidth(){return $n(this,void 0,void 0,function*(){let{width:t}=yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_WIDTH",{});return t})}getHeight(){return $n(this,void 0,void 0,function*(){let{height:t}=yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_HEIGHT",{});return t})}transformPoint(t){return $n(this,void 0,void 0,function*(){let{point:e}=yield this.messageBus.sendAsync("OBR_VIEWPORT_TRANSFORM_POINT",{point:t});return e})}inverseTransformPoint(t){return $n(this,void 0,void 0,function*(){let{point:e}=yield this.messageBus.sendAsync("OBR_VIEWPORT_INVERSE_TRANSFORM_POINT",{point:t});return e})}},df=Zc;function ff(i){return typeof i.id=="string"}var Af=_0(wf());var ha,E0=new Uint8Array(16);function Jc(){if(!ha&&(ha=typeof crypto<"u"&&crypto.getRandomValues&&crypto.getRandomValues.bind(crypto),!ha))throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");return ha(E0)}var He=[];for(let i=0;i<256;++i)He.push((i+256).toString(16).slice(1));function Tf(i,t=0){return He[i[t+0]]+He[i[t+1]]+He[i[t+2]]+He[i[t+3]]+"-"+He[i[t+4]]+He[i[t+5]]+"-"+He[i[t+6]]+He[i[t+7]]+"-"+He[i[t+8]]+He[i[t+9]]+"-"+He[i[t+10]]+He[i[t+11]]+He[i[t+12]]+He[i[t+13]]+He[i[t+14]]+He[i[t+15]]}var R0=typeof crypto<"u"&&crypto.randomUUID&&crypto.randomUUID.bind(crypto),Qc={randomUUID:R0};function C0(i,t,e){if(Qc.randomUUID&&!t&&!i)return Qc.randomUUID();i=i||{};let n=i.random||(i.rng||Jc)();if(n[6]=n[6]&15|64,n[8]=n[8]&63|128,t){e=e||0;for(let s=0;s<16;++s)t[e+s]=n[s];return t}return Tf(n)}var tu=C0;var eu=class extends Af.EventEmitter{constructor(t,e){super(),this.ready=!1,this.userId=null,this.ref=null,this.handleMessage=n=>{let s=n.data;if(n.origin===this.targetOrigin&&ff(s)){if(s.id==="OBR_READY"){this.ready=!0;let r=s.data;this.ref=r.ref,this.userId=r.userId}this.emit(s.id,s.data)}},this.send=(n,s,r)=>{var o;if(!this.ref)throw Error("Unable to send message: not ready");(o=window.parent)===null||o===void 0||o.postMessage({id:n,data:s,ref:this.ref,nonce:r},this.targetOrigin)},this.sendAsync=(n,s,r=5e3)=>{let o=`_${tu()}`;return this.send(n,s,o),Promise.race([new Promise((a,l)=>{let c=this;function u(h){c.off(`${n}_RESPONSE${o}`,u),c.off(`${n}_ERROR${o}`,d),a(h)}function d(h){c.off(`${n}_RESPONSE${o}`,u),c.off(`${n}_ERROR${o}`,d),l(h)}this.on(`${n}_RESPONSE${o}`,u),this.on(`${n}_ERROR${o}`,d)}),...r>0?[new Promise((a,l)=>window.setTimeout(()=>l(new Error(`Message ${n} took longer than ${r}ms to get a result`)),r))]:[]])},this.roomId=e,this.targetOrigin=t,window.addEventListener("message",this.handleMessage),this.setMaxListeners(100)}destroy(){window.removeEventListener("message",this.handleMessage)}},Ef=eu;var Rf=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},nu=class{constructor(t){this.messageBus=t}show(t,e){return Rf(this,void 0,void 0,function*(){let{id:n}=yield this.messageBus.sendAsync("OBR_NOTIFICATION_SHOW",{message:t,variant:e});return n})}close(t){return Rf(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_NOTIFICATION_CLOSE",{id:t})})}},Cf=nu;var Gs=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},iu=class{constructor(t){this.messageBus=t}getColor(){return Gs(this,void 0,void 0,function*(){let{color:t}=yield this.messageBus.sendAsync("OBR_SCENE_FOG_GET_COLOR",{});return t})}setColor(t){return Gs(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_FOG_SET_COLOR",{color:t})})}getStrokeWidth(){return Gs(this,void 0,void 0,function*(){let{strokeWidth:t}=yield this.messageBus.sendAsync("OBR_SCENE_FOG_GET_STROKE_WIDTH",{});return t})}setStrokeWidth(t){return Gs(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_FOG_SET_STROKE_WIDTH",{strokeWidth:t})})}getFilled(){return Gs(this,void 0,void 0,function*(){let{filled:t}=yield this.messageBus.sendAsync("OBR_SCENE_FOG_GET_FILLED",{});return t})}setFilled(t){return Gs(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_FOG_SET_FILLED",{filled:t})})}onChange(t){let e=n=>{t(n.fog)};return this.messageBus.send("OBR_SCENE_FOG_SUBSCRIBE",{}),this.messageBus.on("OBR_SCENE_FOG_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_SCENE_FOG_UNSUBSCRIBE",{}),this.messageBus.off("OBR_SCENE_FOG_EVENT_CHANGE",e)}}},If=iu;var We=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},su=class{constructor(t){this.messageBus=t}getDpi(){return We(this,void 0,void 0,function*(){let{dpi:t}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_DPI",{});return t})}getScale(){return We(this,void 0,void 0,function*(){return yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_SCALE",{})})}setScale(t){return We(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_SCALE",{scale:t})})}getColor(){return We(this,void 0,void 0,function*(){let{color:t}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_COLOR",{});return t})}setColor(t){return We(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_COLOR",{color:t})})}getOpacity(){return We(this,void 0,void 0,function*(){let{opacity:t}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_OPACITY",{});return t})}setOpacity(t){return We(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_OPACITY",{opacity:t})})}getType(){return We(this,void 0,void 0,function*(){let{type:t}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_TYPE",{});return t})}setType(t){return We(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_TYPE",{type:t})})}getLineType(){return We(this,void 0,void 0,function*(){let{lineType:t}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_LINE_TYPE",{});return t})}setLineType(t){return We(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_LINE_TYPE",{lineType:t})})}getMeasurement(){return We(this,void 0,void 0,function*(){let{measurement:t}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_MEASUREMENT",{});return t})}setMeasurement(t){return We(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_MEASUREMENT",{measurement:t})})}getLineWidth(){return We(this,void 0,void 0,function*(){let{lineWidth:t}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_LINE_WIDTH",{});return t})}setLineWidth(t){return We(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_LINE_WIDTH",{lineWidth:t})})}snapPosition(t,e,n,s){return We(this,void 0,void 0,function*(){let{position:r}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_SNAP_POSITION",{position:t,snappingSensitivity:e,useCorners:n,useCenter:s});return r})}getDistance(t,e){return We(this,void 0,void 0,function*(){let{distance:n}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_DISTANCE",{from:t,to:e});return n})}onChange(t){let e=n=>{t(n.grid)};return this.messageBus.send("OBR_SCENE_GRID_SUBSCRIBE",{}),this.messageBus.on("OBR_SCENE_GRID_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_SCENE_GRID_UNSUBSCRIBE",{}),this.messageBus.off("OBR_SCENE_GRID_EVENT_CHANGE",e)}}},Pf=su;var da=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},ru=class{constructor(t){this.messageBus=t}undo(){return da(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_UNDO",{})})}redo(){return da(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_REDO",{})})}canUndo(){return da(this,void 0,void 0,function*(){let{canUndo:t}=yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_CAN_UNDO",{});return t})}canRedo(){return da(this,void 0,void 0,function*(){let{canRedo:t}=yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_CAN_REDO",{});return t})}},Lf=ru;var gu=Symbol.for("immer-nothing"),Vr=Symbol.for("immer-draftable"),bn=Symbol.for("immer-state");function Je(i,...t){throw new Error(`[Immer] minified error nr: ${i}. Full error at: https://bit.ly/3cXEKWf`)}var Hs=Object.getPrototypeOf;function vs(i){return!!i&&!!i[bn]}function Ki(i){return i?Ff(i)||Array.isArray(i)||!!i[Vr]||!!i.constructor?.[Vr]||Ws(i)||Xr(i):!1}var I0=Object.prototype.constructor.toString(),Nf=new WeakMap;function Ff(i){if(!i||typeof i!="object")return!1;let t=Object.getPrototypeOf(i);if(t===null||t===Object.prototype)return!0;let e=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;if(e===Object)return!0;if(typeof e!="function")return!1;let n=Nf.get(e);return n===void 0&&(n=Function.toString.call(e),Nf.set(e,n)),n===I0}function Gr(i,t,e=!0){_s(i)===0?(e?Reflect.ownKeys(i):Object.keys(i)).forEach(s=>{t(s,i[s],i)}):i.forEach((n,s)=>t(s,n,i))}function _s(i){let t=i[bn];return t?t.type_:Array.isArray(i)?1:Ws(i)?2:Xr(i)?3:0}function Hr(i,t){return _s(i)===2?i.has(t):Object.prototype.hasOwnProperty.call(i,t)}function ou(i,t){return _s(i)===2?i.get(t):i[t]}function Uf(i,t,e){let n=_s(i);n===2?i.set(t,e):n===3?i.add(e):i[t]=e}function P0(i,t){return i===t?i!==0||1/i===1/t:i!==i&&t!==t}function Ws(i){return i instanceof Map}function Xr(i){return i instanceof Set}function ys(i){return i.copy_||i.base_}function cu(i,t){if(Ws(i))return new Map(i);if(Xr(i))return new Set(i);if(Array.isArray(i))return Array.prototype.slice.call(i);let e=Ff(i);if(t===!0||t==="class_only"&&!e){let n=Object.getOwnPropertyDescriptors(i);delete n[bn];let s=Reflect.ownKeys(n);for(let r=0;r<s.length;r++){let o=s[r],a=n[o];a.writable===!1&&(a.writable=!0,a.configurable=!0),(a.get||a.set)&&(n[o]={configurable:!0,writable:!0,enumerable:a.enumerable,value:i[o]})}return Object.create(Hs(i),n)}else{let n=Hs(i);if(n!==null&&e)return{...i};let s=Object.create(n);return Object.assign(s,i)}}function xu(i,t=!1){return ga(i)||vs(i)||!Ki(i)||(_s(i)>1&&Object.defineProperties(i,{set:fa,add:fa,clear:fa,delete:fa}),Object.freeze(i),t&&Object.values(i).forEach(e=>xu(e,!0))),i}function L0(){Je(2)}var fa={value:L0};function ga(i){return i===null||typeof i!="object"?!0:Object.isFrozen(i)}var uu={};function Ms(i){let t=uu[i];return t||Je(0,i),t}function N0(i,t){uu[i]||(uu[i]=t)}var Wr;function zf(){return Wr}function O0(i,t){return{drafts_:[],parent_:i,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function Of(i,t){t&&(Ms("Patches"),i.patches_=[],i.inversePatches_=[],i.patchListener_=t)}function hu(i){du(i),i.drafts_.forEach(B0),i.drafts_=null}function du(i){i===Wr&&(Wr=i.parent_)}function Bf(i){return Wr=O0(Wr,i)}function B0(i){let t=i[bn];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function Df(i,t){t.unfinalizedDrafts_=t.drafts_.length;let e=t.drafts_[0];return i!==void 0&&i!==e?(e[bn].modified_&&(hu(t),Je(4)),Ki(i)&&(i=pa(t,i),t.parent_||ma(t,i)),t.patches_&&Ms("Patches").generateReplacementPatches_(e[bn].base_,i,t.patches_,t.inversePatches_)):i=pa(t,e,[]),hu(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),i!==gu?i:void 0}function pa(i,t,e){if(ga(t))return t;let n=i.immer_.shouldUseStrictIteration(),s=t[bn];if(!s)return Gr(t,(r,o)=>kf(i,s,t,r,o,e),n),t;if(s.scope_!==i)return t;if(!s.modified_)return ma(i,s.base_,!0),s.base_;if(!s.finalized_){s.finalized_=!0,s.scope_.unfinalizedDrafts_--;let r=s.copy_,o=r,a=!1;s.type_===3&&(o=new Set(r),r.clear(),a=!0),Gr(o,(l,c)=>kf(i,s,r,l,c,e,a),n),ma(i,r,!1),e&&i.patches_&&Ms("Patches").generatePatches_(s,e,i.patches_,i.inversePatches_)}return s.copy_}function kf(i,t,e,n,s,r,o){if(s==null||typeof s!="object"&&!o)return;let a=ga(s);if(!(a&&!o)){if(vs(s)){let l=r&&t&&t.type_!==3&&!Hr(t.assigned_,n)?r.concat(n):void 0,c=pa(i,s,l);if(Uf(e,n,c),vs(c))i.canAutoFreeze_=!1;else return}else o&&e.add(s);if(Ki(s)&&!a){if(!i.immer_.autoFreeze_&&i.unfinalizedDrafts_<1||t&&t.base_&&t.base_[n]===s&&a)return;pa(i,s),(!t||!t.scope_.parent_)&&typeof n!="symbol"&&(Ws(e)?e.has(n):Object.prototype.propertyIsEnumerable.call(e,n))&&ma(i,s)}}}function ma(i,t,e=!1){!i.parent_&&i.immer_.autoFreeze_&&i.canAutoFreeze_&&xu(t,e)}function D0(i,t){let e=Array.isArray(i),n={type_:e?1:0,scope_:t?t.scope_:zf(),modified_:!1,finalized_:!1,assigned_:{},parent_:t,base_:i,draft_:null,copy_:null,revoke_:null,isManual_:!1},s=n,r=yu;e&&(s=[n],r=qr);let{revoke:o,proxy:a}=Proxy.revocable(s,r);return n.draft_=a,n.revoke_=o,a}var yu={get(i,t){if(t===bn)return i;let e=ys(i);if(!Hr(e,t))return k0(i,e,t);let n=e[t];return i.finalized_||!Ki(n)?n:n===au(i.base_,t)?(lu(i),i.copy_[t]=pu(n,i)):n},has(i,t){return t in ys(i)},ownKeys(i){return Reflect.ownKeys(ys(i))},set(i,t,e){let n=Vf(ys(i),t);if(n?.set)return n.set.call(i.draft_,e),!0;if(!i.modified_){let s=au(ys(i),t),r=s?.[bn];if(r&&r.base_===e)return i.copy_[t]=e,i.assigned_[t]=!1,!0;if(P0(e,s)&&(e!==void 0||Hr(i.base_,t)))return!0;lu(i),fu(i)}return i.copy_[t]===e&&(e!==void 0||t in i.copy_)||Number.isNaN(e)&&Number.isNaN(i.copy_[t])||(i.copy_[t]=e,i.assigned_[t]=!0),!0},deleteProperty(i,t){return au(i.base_,t)!==void 0||t in i.base_?(i.assigned_[t]=!1,lu(i),fu(i)):delete i.assigned_[t],i.copy_&&delete i.copy_[t],!0},getOwnPropertyDescriptor(i,t){let e=ys(i),n=Reflect.getOwnPropertyDescriptor(e,t);return n&&{writable:!0,configurable:i.type_!==1||t!=="length",enumerable:n.enumerable,value:e[t]}},defineProperty(){Je(11)},getPrototypeOf(i){return Hs(i.base_)},setPrototypeOf(){Je(12)}},qr={};Gr(yu,(i,t)=>{qr[i]=function(){return arguments[0]=arguments[0][0],t.apply(this,arguments)}});qr.deleteProperty=function(i,t){return qr.set.call(this,i,t,void 0)};qr.set=function(i,t,e){return yu.set.call(this,i[0],t,e,i[0])};function au(i,t){let e=i[bn];return(e?ys(e):i)[t]}function k0(i,t,e){let n=Vf(t,e);return n?"value"in n?n.value:n.get?.call(i.draft_):void 0}function Vf(i,t){if(!(t in i))return;let e=Hs(i);for(;e;){let n=Object.getOwnPropertyDescriptor(e,t);if(n)return n;e=Hs(e)}}function fu(i){i.modified_||(i.modified_=!0,i.parent_&&fu(i.parent_))}function lu(i){i.copy_||(i.copy_=cu(i.base_,i.scope_.immer_.useStrictShallowCopy_))}var F0=class{constructor(i){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!0,this.produce=(t,e,n)=>{if(typeof t=="function"&&typeof e!="function"){let r=e;e=t;let o=this;return function(l=r,...c){return o.produce(l,u=>e.call(this,u,...c))}}typeof e!="function"&&Je(6),n!==void 0&&typeof n!="function"&&Je(7);let s;if(Ki(t)){let r=Bf(this),o=pu(t,void 0),a=!0;try{s=e(o),a=!1}finally{a?hu(r):du(r)}return Of(r,n),Df(s,r)}else if(!t||typeof t!="object"){if(s=e(t),s===void 0&&(s=t),s===gu&&(s=void 0),this.autoFreeze_&&xu(s,!0),n){let r=[],o=[];Ms("Patches").generateReplacementPatches_(t,s,r,o),n(r,o)}return s}else Je(1,t)},this.produceWithPatches=(t,e)=>{if(typeof t=="function")return(o,...a)=>this.produceWithPatches(o,l=>t(l,...a));let n,s;return[this.produce(t,e,(o,a)=>{n=o,s=a}),n,s]},typeof i?.autoFreeze=="boolean"&&this.setAutoFreeze(i.autoFreeze),typeof i?.useStrictShallowCopy=="boolean"&&this.setUseStrictShallowCopy(i.useStrictShallowCopy),typeof i?.useStrictIteration=="boolean"&&this.setUseStrictIteration(i.useStrictIteration)}createDraft(i){Ki(i)||Je(8),vs(i)&&(i=U0(i));let t=Bf(this),e=pu(i,void 0);return e[bn].isManual_=!0,du(t),e}finishDraft(i,t){let e=i&&i[bn];(!e||!e.isManual_)&&Je(9);let{scope_:n}=e;return Of(n,t),Df(void 0,n)}setAutoFreeze(i){this.autoFreeze_=i}setUseStrictShallowCopy(i){this.useStrictShallowCopy_=i}setUseStrictIteration(i){this.useStrictIteration_=i}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(i,t){let e;for(e=t.length-1;e>=0;e--){let s=t[e];if(s.path.length===0&&s.op==="replace"){i=s.value;break}}e>-1&&(t=t.slice(e+1));let n=Ms("Patches").applyPatches_;return vs(i)?n(i,t):this.produce(i,s=>n(s,t))}};function pu(i,t){let e=Ws(i)?Ms("MapSet").proxyMap_(i,t):Xr(i)?Ms("MapSet").proxySet_(i,t):D0(i,t);return(t?t.scope_:zf()).drafts_.push(e),e}function U0(i){return vs(i)||Je(10,i),Gf(i)}function Gf(i){if(!Ki(i)||ga(i))return i;let t=i[bn],e,n=!0;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,e=cu(i,t.scope_.immer_.useStrictShallowCopy_),n=t.scope_.immer_.shouldUseStrictIteration()}else e=cu(i,!0);return Gr(e,(s,r)=>{Uf(e,s,Gf(r))},n),t&&(t.finalized_=!1),e}function qs(){let t="replace",e="add",n="remove";function s(h,f,p,v){switch(h.type_){case 0:case 2:return o(h,f,p,v);case 1:return r(h,f,p,v);case 3:return a(h,f,p,v)}}function r(h,f,p,v){let{base_:m,assigned_:g}=h,y=h.copy_;y.length<m.length&&([m,y]=[y,m],[p,v]=[v,p]);for(let M=0;M<m.length;M++)if(g[M]&&y[M]!==m[M]){let _=f.concat([M]);p.push({op:t,path:_,value:d(y[M])}),v.push({op:t,path:_,value:d(m[M])})}for(let M=m.length;M<y.length;M++){let _=f.concat([M]);p.push({op:e,path:_,value:d(y[M])})}for(let M=y.length-1;m.length<=M;--M){let _=f.concat([M]);v.push({op:n,path:_})}}function o(h,f,p,v){let{base_:m,copy_:g}=h;Gr(h.assigned_,(y,M)=>{let _=ou(m,y),S=ou(g,y),b=M?Hr(m,y)?t:e:n;if(_===S&&b===t)return;let x=f.concat(y);p.push(b===n?{op:b,path:x}:{op:b,path:x,value:S}),v.push(b===e?{op:n,path:x}:b===n?{op:e,path:x,value:d(_)}:{op:t,path:x,value:d(_)})})}function a(h,f,p,v){let{base_:m,copy_:g}=h,y=0;m.forEach(M=>{if(!g.has(M)){let _=f.concat([y]);p.push({op:n,path:_,value:M}),v.unshift({op:e,path:_,value:M})}y++}),y=0,g.forEach(M=>{if(!m.has(M)){let _=f.concat([y]);p.push({op:e,path:_,value:M}),v.unshift({op:n,path:_,value:M})}y++})}function l(h,f,p,v){p.push({op:t,path:[],value:f===gu?void 0:f}),v.push({op:t,path:[],value:h})}function c(h,f){return f.forEach(p=>{let{path:v,op:m}=p,g=h;for(let S=0;S<v.length-1;S++){let b=_s(g),x=v[S];typeof x!="string"&&typeof x!="number"&&(x=""+x),(b===0||b===1)&&(x==="__proto__"||x==="constructor")&&Je(19),typeof g=="function"&&x==="prototype"&&Je(19),g=ou(g,x),typeof g!="object"&&Je(18,v.join("/"))}let y=_s(g),M=u(p.value),_=v[v.length-1];switch(m){case t:switch(y){case 2:return g.set(_,M);case 3:Je(16);default:return g[_]=M}case e:switch(y){case 1:return _==="-"?g.push(M):g.splice(_,0,M);case 2:return g.set(_,M);case 3:return g.add(M);default:return g[_]=M}case n:switch(y){case 1:return g.splice(_,1);case 2:return g.delete(_);case 3:return g.delete(p.value);default:return delete g[_]}default:Je(17,m)}}),h}function u(h){if(!Ki(h))return h;if(Array.isArray(h))return h.map(u);if(Ws(h))return new Map(Array.from(h.entries()).map(([p,v])=>[p,u(v)]));if(Xr(h))return new Set(Array.from(h).map(u));let f=Object.create(Hs(h));for(let p in h)f[p]=u(h[p]);return Hr(h,Vr)&&(f[Vr]=h[Vr]),f}function d(h){return vs(h)?u(h):h}N0("Patches",{applyPatches_:c,generatePatches_:s,generateReplacementPatches_:l})}var mu=new F0,fT=mu.produce,Xs=mu.produceWithPatches.bind(mu);var Ys=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})};qs();var vu=class{constructor(t){this.messageBus=t}getItems(t){return Ys(this,void 0,void 0,function*(){if(Array.isArray(t)){let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ITEMS",{ids:t});return e}else if(t){let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ALL_ITEMS",{});return e.filter(t)}else{let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ALL_ITEMS",{});return e}})}isItemArray(t){return Array.isArray(t)&&t.every(e=>typeof e!="string")}updateItems(t,e){return Ys(this,void 0,void 0,function*(){let n;this.isItemArray(t)?n=t:n=yield this.getItems(t);let[s,r]=Xs(n,e),o=s.map(l=>({id:l.id,type:l.type}));for(let l of r){let[c,u]=l.path;typeof c=="number"&&typeof u=="string"&&(o[c][u]=s[c][u])}let a=o.filter(l=>Object.keys(l).length>2);a.length!==0&&(yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_UPDATE_ITEMS",{updates:a}))})}addItems(t){return Ys(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_ADD_ITEMS",{items:t})})}deleteItems(t){return Ys(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_DELETE_ITEMS",{ids:t})})}getItemAttachments(t){return Ys(this,void 0,void 0,function*(){let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ITEM_ATTACHMENTS",{ids:t});return e})}getItemBounds(t){return Ys(this,void 0,void 0,function*(){let{bounds:e}=yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ITEM_BOUNDS",{ids:t});return e})}onChange(t){let e=n=>{t(n.items)};return this.messageBus.send("OBR_SCENE_ITEMS_SUBSCRIBE",{}),this.messageBus.on("OBR_SCENE_ITEMS_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_SCENE_ITEMS_UNSUBSCRIBE",{}),this.messageBus.off("OBR_SCENE_ITEMS_EVENT_CHANGE",e)}}},Hf=vu;var Ks=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})};qs();var _u=class{constructor(t){this.messageBus=t}getItems(t){return Ks(this,void 0,void 0,function*(){if(Array.isArray(t)){let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ITEMS",{ids:t});return e}else if(t){let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ALL_ITEMS",{});return e.filter(t)}else{let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ALL_ITEMS",{});return e}})}isItemArray(t){return Array.isArray(t)&&t.every(e=>typeof e!="string")}updateItems(t,e,n){return Ks(this,void 0,void 0,function*(){let s;this.isItemArray(t)?s=t:s=yield this.getItems(t);let[r,o]=Xs(s,e),a=r.map(c=>({id:c.id,type:c.type}));for(let c of o){let[u,d]=c.path;typeof u=="number"&&typeof d=="string"&&(a[u][d]=r[u][d])}let l=a.filter(c=>Object.keys(c).length>2);l.length!==0&&(yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_UPDATE_ITEMS",{updates:l,fastUpdate:n}))})}addItems(t){return Ks(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_ADD_ITEMS",{items:t})})}deleteItems(t){return Ks(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_DELETE_ITEMS",{ids:t})})}getItemAttachments(t){return Ks(this,void 0,void 0,function*(){let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ITEM_ATTACHMENTS",{ids:t});return e})}getItemBounds(t){return Ks(this,void 0,void 0,function*(){let{bounds:e}=yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ITEM_BOUNDS",{ids:t});return e})}onChange(t){let e=n=>{t(n.items)};return this.messageBus.send("OBR_SCENE_LOCAL_SUBSCRIBE",{}),this.messageBus.on("OBR_SCENE_LOCAL_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_SCENE_LOCAL_UNSUBSCRIBE",{}),this.messageBus.off("OBR_SCENE_LOCAL_EVENT_CHANGE",e)}}},Wf=_u;var Mu=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},bu=class{constructor(t){this.messageBus=t,this.grid=new Pf(t),this.fog=new If(t),this.history=new Lf(t),this.items=new Hf(t),this.local=new Wf(t)}isReady(){return Mu(this,void 0,void 0,function*(){let{ready:t}=yield this.messageBus.sendAsync("OBR_SCENE_IS_READY",{});return t})}onReadyChange(t){let e=n=>{t(n.ready)};return this.messageBus.send("OBR_SCENE_READY_SUBSCRIBE",{}),this.messageBus.on("OBR_SCENE_EVENT_READY_CHANGE",e),()=>{this.messageBus.send("OBR_SCENE_READY_UNSUBSCRIBE",{}),this.messageBus.off("OBR_SCENE_EVENT_READY_CHANGE",e)}}getMetadata(){return Mu(this,void 0,void 0,function*(){let{metadata:t}=yield this.messageBus.sendAsync("OBR_SCENE_GET_METADATA",{});return t})}setMetadata(t){return Mu(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_SET_METADATA",{update:t})})}onMetadataChange(t){let e=n=>{t(n.metadata)};return this.messageBus.send("OBR_SCENE_METADATA_SUBSCRIBE",{}),this.messageBus.on("OBR_SCENE_METADATA_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_SCENE_METADATA_UNSUBSCRIBE",{}),this.messageBus.off("OBR_SCENE_METADATA_EVENT_CHANGE",e)}}},qf=bu;function Xf(i){return i.startsWith("http")?i:`${window.location.origin}${i}`}function $i(i){return i.map(t=>Object.assign(Object.assign({},t),{icon:Xf(t.icon)}))}function $s(i){return Object.assign(Object.assign({},i),{url:Xf(i.url)})}var Yf=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Su=class{constructor(t){this.contextMenus={},this.handleClick=e=>{var n;let s=this.contextMenus[e.id];s&&((n=s.onClick)===null||n===void 0||n.call(s,e.context,e.elementId))},this.messageBus=t,t.on("OBR_CONTEXT_MENU_EVENT_CLICK",this.handleClick)}create(t){return Yf(this,void 0,void 0,function*(){this.messageBus.sendAsync("OBR_CONTEXT_MENU_CREATE",{id:t.id,shortcut:t.shortcut,icons:$i(t.icons),embed:t.embed&&$s(t.embed)}),this.contextMenus[t.id]=t})}remove(t){return Yf(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_CONTEXT_MENU_REMOVE",{id:t}),delete this.contextMenus[t]})}},Kf=Su;var On=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},wu=class{constructor(t){this.tools={},this.toolActions={},this.toolModes={},this.handleToolClick=e=>{let n=this.tools[e.id];if(n)if(n.onClick){let s=n.onClick(e.context,e.elementId);Promise.resolve(s).then(r=>{r&&this.messageBus.send("OBR_TOOL_ACTIVATE",{id:e.id})})}else this.messageBus.send("OBR_TOOL_ACTIVATE",{id:e.id})},this.handleToolActionClick=e=>{var n;let s=this.toolActions[e.id];s&&((n=s.onClick)===null||n===void 0||n.call(s,e.context,e.elementId))},this.handleToolModeClick=e=>{let n=this.toolModes[e.id];if(n)if(n.onClick){let s=n.onClick(e.context,e.elementId);Promise.resolve(s).then(r=>{r&&this.messageBus.send("OBR_TOOL_MODE_ACTIVATE",{toolId:e.context.activeTool,modeId:e.id})})}else this.messageBus.send("OBR_TOOL_MODE_ACTIVATE",{toolId:e.context.activeTool,modeId:e.id})},this.handleToolModeToolClick=e=>{let n=this.toolModes[e.id];if(n)if(n.onToolClick){let s=n.onToolClick(e.context,e.event);Promise.resolve(s).then(r=>{r&&e.event.target&&!e.event.target.locked&&this.messageBus.sendAsync("OBR_PLAYER_SELECT",{items:[e.event.target.id]})})}else e.event.target&&!e.event.target.locked&&this.messageBus.sendAsync("OBR_PLAYER_SELECT",{items:[e.event.target.id]})},this.handleToolModeToolDoubleClick=e=>{let n=this.toolModes[e.id];if(n)if(n.onToolDoubleClick){let s=n.onToolDoubleClick(e.context,e.event);Promise.resolve(s).then(r=>{r&&e.event.target&&this.messageBus.sendAsync("OBR_PLAYER_SELECT",{items:[e.event.target.id]})})}else e.event.target&&this.messageBus.sendAsync("OBR_PLAYER_SELECT",{items:[e.event.target.id]})},this.handleToolModeToolDown=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onToolDown)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeToolMove=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onToolMove)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeToolUp=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onToolUp)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeToolDragStart=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onToolDragStart)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeToolDragMove=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onToolDragMove)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeToolDragEnd=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onToolDragEnd)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeToolDragCancel=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onToolDragCancel)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeKeyDown=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onKeyDown)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeKeyUp=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onKeyUp)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeActivate=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onActivate)===null||n===void 0||n.call(s,e.context))},this.handleToolModeDeactivate=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onDeactivate)===null||n===void 0||n.call(s,e.context))},this.messageBus=t,t.on("OBR_TOOL_EVENT_CLICK",this.handleToolClick),t.on("OBR_TOOL_ACTION_EVENT_CLICK",this.handleToolActionClick),t.on("OBR_TOOL_MODE_EVENT_CLICK",this.handleToolModeClick),t.on("OBR_TOOL_MODE_EVENT_TOOL_CLICK",this.handleToolModeToolClick),t.on("OBR_TOOL_MODE_EVENT_TOOL_DOUBLE_CLICK",this.handleToolModeToolDoubleClick),t.on("OBR_TOOL_MODE_EVENT_TOOL_DOWN",this.handleToolModeToolDown),t.on("OBR_TOOL_MODE_EVENT_TOOL_MOVE",this.handleToolModeToolMove),t.on("OBR_TOOL_MODE_EVENT_TOOL_UP",this.handleToolModeToolUp),t.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_START",this.handleToolModeToolDragStart),t.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_MOVE",this.handleToolModeToolDragMove),t.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_END",this.handleToolModeToolDragEnd),t.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_CANCEL",this.handleToolModeToolDragCancel),t.on("OBR_TOOL_MODE_EVENT_KEY_DOWN",this.handleToolModeKeyDown),t.on("OBR_TOOL_MODE_EVENT_KEY_UP",this.handleToolModeKeyUp),t.on("OBR_TOOL_MODE_EVENT_ACTIVATE",this.handleToolModeActivate),t.on("OBR_TOOL_MODE_EVENT_DEACTIVATE",this.handleToolModeDeactivate)}create(t){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_CREATE",{id:t.id,shortcut:t.shortcut,defaultMode:t.defaultMode,defaultMetadata:t.defaultMetadata,icons:$i(t.icons),disabled:t.disabled}),this.tools[t.id]=t})}remove(t){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_REMOVE",{id:t}),delete this.tools[t]})}activateTool(t){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_ACTIVATE",{id:t})})}getActiveTool(){return On(this,void 0,void 0,function*(){let{id:t}=yield this.messageBus.sendAsync("OBR_TOOL_GET_ACTIVE",{});return t})}onToolChange(t){let e=n=>{t(n.id)};return this.messageBus.send("OBR_TOOL_ACTIVE_SUBSCRIBE",{}),this.messageBus.on("OBR_TOOL_ACTIVE_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_TOOL_ACTIVE_UNSUBSCRIBE",{}),this.messageBus.off("OBR_TOOL_ACTIVE_EVENT_CHANGE",e)}}getMetadata(t){return On(this,void 0,void 0,function*(){let{metadata:e}=yield this.messageBus.sendAsync("OBR_TOOL_GET_METADATA",{id:t});return e})}setMetadata(t,e){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_SET_METADATA",{toolId:t,update:e})})}createAction(t){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_ACTION_CREATE",{id:t.id,shortcut:t.shortcut,icons:$i(t.icons),disabled:t.disabled}),this.toolActions[t.id]=t})}removeAction(t){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_ACTION_REMOVE",{id:t}),delete this.tools[t]})}createMode(t){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_MODE_CREATE",{id:t.id,shortcut:t.shortcut,icons:$i(t.icons),preventDrag:t.preventDrag,disabled:t.disabled,cursors:t.cursors}),this.toolModes[t.id]=t})}removeMode(t){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_MODE_REMOVE",{id:t}),delete this.tools[t]})}activateMode(t,e){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_MODE_ACTIVATE",{toolId:t,modeId:e})})}getActiveToolMode(){return On(this,void 0,void 0,function*(){let{id:t}=yield this.messageBus.sendAsync("OBR_TOOL_MODE_GET_ACTIVE",{});return t})}onToolModeChange(t){let e=n=>{t(n.id)};return this.messageBus.send("OBR_TOOL_MODE_ACTIVE_SUBSCRIBE",{}),this.messageBus.on("OBR_TOOL_MODE_ACTIVE_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_TOOL_MODE_ACTIVE_UNSUBSCRIBE",{}),this.messageBus.off("OBR_TOOL_MODE_ACTIVE_EVENT_CHANGE",e)}}},$f=wu;var Zs=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Tu=class{constructor(t){this.messageBus=t}open(t){return Zs(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_POPOVER_OPEN",Object.assign({},$s(t)))})}close(t){return Zs(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_POPOVER_CLOSE",{id:t})})}getWidth(t){return Zs(this,void 0,void 0,function*(){let{width:e}=yield this.messageBus.sendAsync("OBR_POPOVER_GET_WIDTH",{id:t});return e})}setWidth(t,e){return Zs(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_POPOVER_SET_WIDTH",{id:t,width:e})})}getHeight(t){return Zs(this,void 0,void 0,function*(){let{height:e}=yield this.messageBus.sendAsync("OBR_POPOVER_GET_HEIGHT",{id:t});return e})}setHeight(t,e){return Zs(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_POPOVER_SET_HEIGHT",{id:t,height:e})})}},Zf=Tu;var jf=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Au=class{constructor(t){this.messageBus=t}open(t){return jf(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_MODAL_OPEN",Object.assign({},$s(t)))})}close(t){return jf(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_MODAL_CLOSE",{id:t})})}},Jf=Au;var ln=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Eu=class{constructor(t){this.messageBus=t}getWidth(){return ln(this,void 0,void 0,function*(){let{width:t}=yield this.messageBus.sendAsync("OBR_ACTION_GET_WIDTH",{});return t})}setWidth(t){return ln(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ACTION_SET_WIDTH",{width:t})})}getHeight(){return ln(this,void 0,void 0,function*(){let{height:t}=yield this.messageBus.sendAsync("OBR_ACTION_GET_HEIGHT",{});return t})}setHeight(t){return ln(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ACTION_SET_HEIGHT",{height:t})})}getBadgeText(){return ln(this,void 0,void 0,function*(){let{badgeText:t}=yield this.messageBus.sendAsync("OBR_ACTION_GET_BADGE_TEXT",{});return t})}setBadgeText(t){return ln(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ACTION_SET_BADGE_TEXT",{badgeText:t})})}getBadgeBackgroundColor(){return ln(this,void 0,void 0,function*(){let{badgeBackgroundColor:t}=yield this.messageBus.sendAsync("OBR_ACTION_GET_BADGE_BACKGROUND_COLOR",{});return t})}setBadgeBackgroundColor(t){return ln(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ACTION_SET_BADGE_BACKGROUND_COLOR",{badgeBackgroundColor:t})})}getIcon(){return ln(this,void 0,void 0,function*(){let{icon:t}=yield this.messageBus.sendAsync("OBR_ACTION_GET_ICON",{});return t})}setIcon(t){return ln(this,void 0,void 0,function*(){let e=$i([{icon:t}]);yield this.messageBus.sendAsync("OBR_ACTION_SET_ICON",{icon:e[0].icon})})}getTitle(){return ln(this,void 0,void 0,function*(){let{title:t}=yield this.messageBus.sendAsync("OBR_ACTION_GET_TITLE",{});return t})}setTitle(t){return ln(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ACTION_SET_TITLE",{title:t})})}isOpen(){return ln(this,void 0,void 0,function*(){let{isOpen:t}=yield this.messageBus.sendAsync("OBR_ACTION_GET_IS_OPEN",{});return t})}open(){return ln(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ACTION_OPEN",{})})}close(){return ln(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ACTION_CLOSE",{})})}onOpenChange(t){let e=n=>{t(n.isOpen)};return this.messageBus.send("OBR_ACTION_IS_OPEN_SUBSCRIBE",{}),this.messageBus.on("OBR_ACTION_IS_OPEN_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_IS_OPEN_ACTION_UNSUBSCRIBE",{}),this.messageBus.off("OBR_ACTION_IS_OPEN_EVENT_CHANGE",e)}}},Qf=Eu;var z0=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})};qs();var Ru=class{constructor(t){this.messageBus=t}startItemInteraction(t){return z0(this,void 0,void 0,function*(){let{id:e}=yield this.messageBus.sendAsync("OBR_INTERACTION_START_ITEM_INTERACTION",{baseState:t}),n=t;return[o=>{let[a,l]=Xs(n,o);return n=a,this.messageBus.send("OBR_INTERACTION_UPDATE_ITEM_INTERACTION",{id:e,patches:l}),a},()=>{this.messageBus.send("OBR_INTERACTION_STOP_ITEM_INTERACTION",{id:e})}]})}},tp=Ru;var V0=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Cu=class{constructor(t){this.messageBus=t}getPlayers(){return V0(this,void 0,void 0,function*(){let{players:t}=yield this.messageBus.sendAsync("OBR_PARTY_GET_PLAYERS",{});return t})}onChange(t){let e=n=>{t(n.players)};return this.messageBus.send("OBR_PARTY_SUBSCRIBE",{}),this.messageBus.on("OBR_PARTY_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_PARTY_UNSUBSCRIBE",{}),this.messageBus.off("OBR_PARTY_EVENT_CHANGE",e)}}},ep=Cu;var Iu=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Pu=class{constructor(t){this.messageBus=t}get id(){return this.messageBus.roomId}getPermissions(){return Iu(this,void 0,void 0,function*(){let{permissions:t}=yield this.messageBus.sendAsync("OBR_ROOM_GET_PERMISSIONS",{});return t})}getMetadata(){return Iu(this,void 0,void 0,function*(){let{metadata:t}=yield this.messageBus.sendAsync("OBR_ROOM_GET_METADATA",{});return t})}setMetadata(t){return Iu(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ROOM_SET_METADATA",{update:t})})}onMetadataChange(t){let e=n=>{t(n.metadata)};return this.messageBus.send("OBR_ROOM_METADATA_SUBSCRIBE",{}),this.messageBus.on("OBR_ROOM_METADATA_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_METADATA_ROOM_UNSUBSCRIBE",{}),this.messageBus.off("OBR_ROOM_METADATA_EVENT_CHANGE",e)}}onPermissionsChange(t){let e=n=>{t(n.permissions)};return this.messageBus.send("OBR_ROOM_PERMISSIONS_SUBSCRIBE",{}),this.messageBus.on("OBR_ROOM_PERMISSIONS_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_PERMISSIONS_ROOM_UNSUBSCRIBE",{}),this.messageBus.off("OBR_ROOM_PERMISSIONS_EVENT_CHANGE",e)}}},np=Pu;var G0=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Lu=class{constructor(t){this.messageBus=t}getTheme(){return G0(this,void 0,void 0,function*(){let{theme:t}=yield this.messageBus.sendAsync("OBR_THEME_GET_THEME",{});return t})}onChange(t){let e=n=>{t(n.theme)};return this.messageBus.send("OBR_THEME_SUBSCRIBE",{}),this.messageBus.on("OBR_THEME_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_THEME_UNSUBSCRIBE",{}),this.messageBus.off("OBR_THEME_EVENT_CHANGE",e)}}},ip=Lu;var xa=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Nu=class{constructor(t){this.messageBus=t}uploadImages(t,e){return xa(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ASSETS_UPLOAD_IMAGES",{images:t,typeHint:e})})}uploadScenes(t,e){return xa(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ASSETS_UPLOAD_SCENES",{scenes:t,disableShowScenes:e})})}downloadImages(t,e,n){return xa(this,void 0,void 0,function*(){let{images:s}=yield this.messageBus.sendAsync("OBR_ASSETS_DOWNLOAD_IMAGES",{multiple:t,defaultSearch:e,typeHint:n},-1);return s})}downloadScenes(t,e){return xa(this,void 0,void 0,function*(){let{scenes:n}=yield this.messageBus.sendAsync("OBR_ASSETS_DOWNLOAD_SCENES",{multiple:t,defaultSearch:e},-1);return n})}},sp=Nu;var H0=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Ou=class{constructor(t){this.messageBus=t}sendMessage(t,e,n){return H0(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_BROADCAST_SEND_MESSAGE",{channel:t,data:e,options:n})})}onMessage(t,e){return this.messageBus.send("OBR_BROADCAST_SUBSCRIBE",{channel:t}),this.messageBus.on(`OBR_BROADCAST_MESSAGE_${t}`,e),()=>{this.messageBus.send("OBR_BROADCAST_UNSUBSCRIBE",{channel:t}),this.messageBus.off(`OBR_BROADCAST_MESSAGE_${t}`,e)}}},rp=Ou;var op=typeof TextDecoder=="function"?new TextDecoder("utf-8",{ignoreBOM:!0}):void 0,hA=typeof TextEncoder=="function"?new TextEncoder:void 0,W0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",Yr=Array.prototype.slice.call(W0),ya=(i=>{let t={};return i.forEach((e,n)=>t[e]=n),t})(Yr),Zi=String.fromCharCode.bind(String);var q0=i=>{let t,e,n,s,r="",o=i.length%3;for(let a=0;a<i.length;){if((e=i.charCodeAt(a++))>255||(n=i.charCodeAt(a++))>255||(s=i.charCodeAt(a++))>255)throw new TypeError("invalid character found");t=e<<16|n<<8|s,r+=Yr[t>>18&63]+Yr[t>>12&63]+Yr[t>>6&63]+Yr[t&63]}return o?r.slice(0,o-3)+"===".substring(o):r},X0=typeof btoa=="function"?i=>btoa(i):q0,dA=typeof Uint8Array.prototype.toBase64=="function"?Function.prototype.call.bind(Uint8Array.prototype.toBase64):i=>{let e=[];for(let n=0,s=i.length;n<s;n+=4096)e.push(Zi.apply(null,i.subarray(n,n+4096)));return X0(e.join(""))};var Y0=/[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g,K0=i=>{switch(i.length){case 4:var t=(7&i.charCodeAt(0))<<18|(63&i.charCodeAt(1))<<12|(63&i.charCodeAt(2))<<6|63&i.charCodeAt(3),e=t-65536;return Zi((e>>>10)+55296)+Zi((e&1023)+56320);case 3:return Zi((15&i.charCodeAt(0))<<12|(63&i.charCodeAt(1))<<6|63&i.charCodeAt(2));default:return Zi((31&i.charCodeAt(0))<<6|63&i.charCodeAt(1))}},$0=i=>i.replace(Y0,K0),Z0=i=>{i=i.replace(/[\t\n\f\r ]+/g,"");let t=i.slice(-2)==="=="?2:i.slice(-1)==="="?1:0,e=i.length-t,n=e&3;if(n===1||t&&t+n!==4||/[^A-Za-z\d+\/]/.test(i.slice(0,e)))throw new TypeError("malformed base64.");i+="==".slice(2-(i.length&3));let s,r,o,a=[];for(let l=0;l<i.length;)s=ya[i.charAt(l++)]<<18|ya[i.charAt(l++)]<<12|(r=ya[i.charAt(l++)])<<6|(o=ya[i.charAt(l++)]),r===64?a.push(Zi(s>>16&255)):o===64?a.push(Zi(s>>16&255,s>>8&255)):a.push(Zi(s>>16&255,s>>8&255,s&255));return a.join("")},j0=typeof atob=="function"?i=>atob(i):Z0,ap=j0,J0=typeof Uint8Array.fromBase64=="function"?i=>Uint8Array.fromBase64(i):i=>{let t=ap(i),e=t.length,n=new Uint8Array(e);for(let s=0;s<e;s++)n[s]=t.charCodeAt(s);return n};var Q0=op?i=>op.decode(J0(i)):i=>$0(ap(i)),tx=i=>{let t=i.replace(/[\t\n\f\r ]+/g,""),e=t.slice(-2)==="=="?2:t.slice(-1)==="="?1:0,n=e?t.slice(0,-e):t,s=n.length&3;if(/[^A-Za-z0-9+\/\-_]/.test(n)||/[+\/]/.test(n)&&/[-_]/.test(n)||s===1||e&&e+s!==4)throw new TypeError("malformed base64.");return n.replace(/[-_]/g,r=>r=="-"?"+":"/")},lp=i=>Q0(tx(i));function cp(){let t=new URLSearchParams(window.location.search).get("obrref"),e="",n="";if(t){let r=lp(t).split(" ");r.length===2&&(e=r[0],n=r[1])}return{origin:e,roomId:n}}var up;(function(i){i[i.MOVE=0]="MOVE",i[i.LINE=1]="LINE",i[i.QUAD=2]="QUAD",i[i.CONIC=3]="CONIC",i[i.CUBIC=4]="CUBIC",i[i.CLOSE=5]="CLOSE"})(up||(up={}));var Bu=cp(),Ue=new Ef(Bu.origin,Bu.roomId),nx=new df(Ue),ix=new hf(Ue),sx=new ep(Ue),rx=new Cf(Ue),ox=new qf(Ue),ax=new Kf(Ue),lx=new $f(Ue),cx=new Zf(Ue),ux=new Jf(Ue),hx=new Qf(Ue),dx=new tp(Ue),fx=new np(Ue),px=new ip(Ue),mx=new sp(Ue),gx=new rp(Ue),xx={onReady:i=>{Ue.ready?i():Ue.once("OBR_READY",()=>i())},get isReady(){return Ue.ready},viewport:nx,player:ix,party:sx,notification:rx,scene:ox,contextMenu:ax,tool:lx,popover:cx,modal:ux,action:hx,interaction:dx,room:fx,theme:px,assets:mx,broadcast:gx,isAvailable:!!Bu.origin};var va=xx;var Up=0,mh=1,zp=2;var Cs=1,Vp=2,vr=3,gi=0,Ke=1,Ie=2,Is=0,_r=1,gh=2,xh=3,yh=4,ei=5;var Ps=100,Gp=101,Hp=102,Wp=103,qp=104,Mr=200,$e=201,Xp=202,Yp=203,Ao=204,Vn=205,Kp=206,$p=207,Zp=208,jp=209,Jp=210,Qp=211,tm=212,em=213,nm=214,$a=0,Za=1,ja=2,hr=3,Ja=4,Qa=5,tl=6,el=7,vh=0,im=1,sm=2,xi=0,_h=1,Mh=2,bh=3,Eo=4,Sh=5,wh=6,Th=7;var Ah=300,Di=301,as=302,Ro=303,Co=304,dr=1e3,ui=1001,nl=1002,be=1003,wl=1004;var Eh=1005;var Ye=1006,rm=1007;var ki=1008;var gn=1009,Rh=1010,Ch=1011,br=1012,Tl=1013,ni=1014,Gn=1015,ii=1016,Al=1017,El=1018,Ls=1020,Ih=35902,Ph=35899,Lh=1021,Nh=1022,si=1023,hi=1026,yi=1027,Oh=1028,Rl=1029,ls=1030,Cl=1031;var Il=1033,Io=33776,Po=33777,Lo=33778,No=33779,Pl=35840,Ll=35841,Nl=35842,Ol=35843,Bl=36196,Dl=37492,kl=37496,Fl=37488,Ul=37489,Oo=37490,zl=37491,Vl=37808,Gl=37809,Hl=37810,Wl=37811,ql=37812,Xl=37813,Yl=37814,Kl=37815,$l=37816,Zl=37817,jl=37818,Jl=37819,Ql=37820,tc=37821,ec=36492,nc=36494,ic=36495,sc=36283,rc=36284,Bo=36285,oc=36286;var Jr=2300,il=2301,Ya=2302,oh=2303,ah=2400,lh=2401,ch=2402;var om=3200;var ac=0,am=1,ri="",qe="srgb",Qr="srgb-linear",to="linear",se="srgb";var Ka=7680;var lm=519,cm=512,um=513,hm=514,Bh=515,dm=516,fm=517,Dh=518,kh=519,pm=35044;var Fh="300 es",kn=2e3,fr=2001;function yx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var vx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vx.Float16Array=Float16Array);function _x(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mm(){let i=eo("canvas");return i.style.display="block",i}var hp={},pr=null;function Uh(...i){let t="THREE."+i.shift();pr?pr("log",t,...i):console.log(t,...i)}function gm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=gm(i);let t="THREE."+i.shift();if(pr)pr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=gm(i);let t="THREE."+i.shift();if(pr)pr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fn(...i){let t=i.join(" ");t in hp||(hp[t]=!0,Ut(...i))}function xm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ym={[$a]:$a,[ja]:tl,[Ja]:Ja,[hr]:Qa,[Za]:Za,[tl]:ja,[el]:el,[Qa]:hr},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Du=Math.PI/180,sl=180/Math.PI;function Do(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Mx(i,t){return(i%t+t)%t}function ku(i,t,e){return(1-e)*i+e*t}function lc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bx(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Sx(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(d!==v||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*v;m<0&&(h=-h,f=-f,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+v*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+v*a;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-a*f,t[e+2]=c*p+u*f+a*h-l*d,t[e+3]=u*p-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fu.copy(this).projectOnVector(t),this.sub(Fu)}reflect(t){return this.sub(Fu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fu=new F,dp=new ae,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],M=s[4],_=s[7],S=s[2],b=s[5],x=s[8];return r[0]=o*v+a*y+l*S,r[3]=o*m+a*M+l*b,r[6]=o*g+a*_+l*x,r[1]=c*v+u*y+d*S,r[4]=c*m+u*M+d*b,r[7]=c*g+u*_+d*x,r[2]=h*v+f*y+p*S,r[5]=h*m+f*M+p*b,r[8]=h*g+f*_+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=e*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=h*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uu.makeScale(t,e)),this}rotate(t){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uu.makeRotation(-t)),this}translate(t,e){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uu=new Gt,fp=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pp=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wx(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===se&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:t,whitePoint:n,transfer:to,toXYZ:fp,fromXYZ:pp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:se,toXYZ:fp,fromXYZ:pp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var Jt=wx();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=eo("canvas")),js.width=t.width,js.height=t.height;let s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tx=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Do(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zu(s[o].image)):r.push(zu(s[o]))}else r=zu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Ax=0,Vu=new F,cn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ui,s=ui,r=Ye,o=ki,a=si,l=gn,c=i.DEFAULT_ANISOTROPY,u=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Do(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vu).x}get height(){return this.source.getSize(Vu).y}get depth(){return this.source.getSize(Vu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dr:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dr:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Ah;cn.DEFAULT_ANISOTROPY=1;var le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,S=(g+1)/2,b=(u+h)/4,x=(d+v)/4,w=(p+m)/4;return M>_&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=x/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-v)/y,this.z=(h-u)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends ol{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},no=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gr=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,d,h,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,d,h,f,p,v,m)}set(t,e,n,s,r,o,a,l,c,u,d,h,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*u,f=o*d,p=a*u,v=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-v*c,e[9]=-a*l,e[2]=v-h*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=v+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h-v*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=v-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*d,p=a*u,v=a*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+v,e[1]=l*d,e[5]=v*c+h,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*u,e[4]=v-h*d,e[8]=p*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-v*d}else if(t.order==="XZY"){let h=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+v,e[5]=o*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ex,t,Rx)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),ji.crossVectors(n,Sn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),ji.crossVectors(n,Sn)),ji.normalize(),_a.crossVectors(Sn,ji),s[0]=ji.x,s[4]=_a.x,s[8]=Sn.x,s[1]=ji.y,s[5]=_a.y,s[9]=Sn.y,s[2]=ji.z,s[6]=_a.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],M=n[7],_=n[11],S=n[15],b=s[0],x=s[4],w=s[8],I=s[12],T=s[1],P=s[5],B=s[9],R=s[13],N=s[2],D=s[6],O=s[10],V=s[14],G=s[3],U=s[7],K=s[11],rt=s[15];return r[0]=o*b+a*T+l*N+c*G,r[4]=o*x+a*P+l*D+c*U,r[8]=o*w+a*B+l*O+c*K,r[12]=o*I+a*R+l*V+c*rt,r[1]=u*b+d*T+h*N+f*G,r[5]=u*x+d*P+h*D+f*U,r[9]=u*w+d*B+h*O+f*K,r[13]=u*I+d*R+h*V+f*rt,r[2]=p*b+v*T+m*N+g*G,r[6]=p*x+v*P+m*D+g*U,r[10]=p*w+v*B+m*O+g*K,r[14]=p*I+v*R+m*V+g*rt,r[3]=y*b+M*T+_*N+S*G,r[7]=y*x+M*P+_*D+S*U,r[11]=y*w+M*B+_*O+S*K,r[15]=y*I+M*R+_*V+S*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=l*f-c*h,M=a*f-c*d,_=a*h-l*d,S=o*f-c*u,b=o*h-l*u,x=o*d-a*u;return e*(v*y-m*M+g*_)-n*(p*y-m*S+g*b)+s*(p*M-v*S+g*x)-r*(p*_-v*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*a-n*o,M=e*l-s*o,_=e*c-r*o,S=n*l-s*a,b=n*c-r*a,x=s*c-r*l,w=u*v-d*p,I=u*m-h*p,T=u*g-f*p,P=d*m-h*v,B=d*g-f*v,R=h*g-f*m,N=y*R-M*B+_*P+S*T-b*I+x*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/N;return t[0]=(a*R-l*B+c*P)*D,t[1]=(s*B-n*R-r*P)*D,t[2]=(v*x-m*b+g*S)*D,t[3]=(h*b-d*x-f*S)*D,t[4]=(l*T-o*R-c*I)*D,t[5]=(e*R-s*T+r*I)*D,t[6]=(m*_-p*x-g*M)*D,t[7]=(u*x-h*_+f*M)*D,t[8]=(o*B-a*T+c*w)*D,t[9]=(n*T-e*B-r*w)*D,t[10]=(p*b-v*_+g*y)*D,t[11]=(d*_-u*b-f*y)*D,t[12]=(a*I-o*P-l*w)*D,t[13]=(e*P-n*I+s*w)*D,t[14]=(v*M-p*S-m*y)*D,t[15]=(u*S-d*M+h*y)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,v=o*u,m=o*d,g=a*d,y=l*c,M=l*u,_=l*d,S=n.x,b=n.y,x=n.z;return s[0]=(1-(v+g))*S,s[1]=(f+_)*S,s[2]=(p-M)*S,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(h+g))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(p+M)*x,s[9]=(m-y)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Js.set(s[0],s[1],s[2]).length(),a=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let c=1/o,u=1/a,d=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,e.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=kn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===kn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===fr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=kn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===kn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===fr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Js=new F,Zn=new te,Ex=new F(0,0,0),Rx=new F(1,1,1),ji=new F,_a=new F,Sn=new F,mp=new te,gp=new ae,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gp.setFromEuler(this),this.setFromQuaternion(gp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cx=0,xp=new F,Qs=new ae,Ri=new te,Ma=new F,Kr=new F,Ix=new F,Px=new ae,yp=new F(1,0,0),vp=new F(0,1,0),_p=new F(0,0,1),Mp={type:"added"},Lx={type:"removed"},tr={type:"childadded",child:null},Gu={type:"childremoved",child:null},Hu=!0,Wu=!0,mn=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=Do(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new An,n=new ae,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Gt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Hu,this.matrixWorldAutoUpdate=Wu,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(yp,t)}rotateY(t){return this.rotateOnAxis(vp,t)}rotateZ(t){return this.rotateOnAxis(_p,t)}translateOnAxis(t,e){return xp.copy(t).applyQuaternion(this.quaternion),this.position.add(xp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yp,t)}translateY(t){return this.translateOnAxis(vp,t)}translateZ(t){return this.translateOnAxis(_p,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ma.copy(t):Ma.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Kr,Ma,this.up):Ri.lookAt(Ma,Kr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mp),tr.child=t,this.dispatchEvent(tr),tr.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lx),Gu.child=t,this.dispatchEvent(Gu),Gu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mp),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,t,Ix),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,Px,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wu=t}};mn.DEFAULT_UP=new F(0,1,0);var nn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nx={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},bs={h:0,s:0,l:0};function qu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=Mx(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=qu(o,r,t+1/3),this.g=qu(o,r,t),this.b=qu(o,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=vm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Jt.workingToColorSpace(tn.copy(this),t),Math.round($t(tn.r*255,0,255))*65536+Math.round($t(tn.g*255,0,255))*256+Math.round($t(tn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=qe){Jt.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(bs),jn.s===0&&(jn.h=bs.h),bs.s===0&&(bs.h=jn.h);let n=ku(jn.h,bs.h,e),s=ku(jn.s,bs.s,e),r=ku(jn.l,bs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Tt;Tt.NAMES=vm;var Es=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new F,Ci=new F,Xu=new F,Ii=new F,er=new F,nr=new F,bp=new F,Yu=new F,Ku=new F,$u=new F,Zu=new le,ju=new le,Ju=new le,so=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),Ci.subVectors(n,e),Xu.subVectors(t,e);let o=Jn.dot(Jn),a=Jn.dot(Ci),l=Jn.dot(Xu),c=Ci.dot(Ci),u=Ci.dot(Xu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zu.setScalar(0),ju.setScalar(0),Ju.setScalar(0),Zu.fromBufferAttribute(t,e),ju.fromBufferAttribute(t,n),Ju.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zu,r.x),o.addScaledVector(ju,r.y),o.addScaledVector(Ju,r.z),o}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),Ci.subVectors(t,e),Jn.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Jn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;er.subVectors(s,n),nr.subVectors(r,n),Yu.subVectors(t,n);let l=er.dot(Yu),c=nr.dot(Yu);if(l<=0&&c<=0)return e.copy(n);Ku.subVectors(t,s);let u=er.dot(Ku),d=nr.dot(Ku);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(er,o);$u.subVectors(t,r);let f=er.dot($u),p=nr.dot($u);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(nr,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return bp.subVectors(r,s),a=(d-u)/(d-u+(f-p)),e.copy(s).addScaledVector(bp,a);let g=1/(m+v+h);return o=v*g,a=h*g,e.copy(n).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},es=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter($r),Sa.subVectors(this.max,$r),ir.subVectors(t.a,$r),sr.subVectors(t.b,$r),rr.subVectors(t.c,$r),!Qu(Ox,ir,sr,rr,Sa)))return!1;Ji.subVectors(sr,ir),Qi.subVectors(rr,sr),Ss.subVectors(ir,rr);let e=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-Ss.z,Ss.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,Ss.z,0,-Ss.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-Ss.y,Ss.x,0];return Qu(e,ir,sr,rr,Sa)?(wa.crossVectors(Ji,Qi),e=[wa.x,wa.y,wa.z],Qu(e,ir,sr,rr,Sa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new F,new F,new F,new F,new F,new F,new F,new F],Qn=new F,ba=new es,ir=new F,sr=new F,rr=new F,Ji=new F,Qi=new F,Ss=new F,$r=new F,Sa=new F,wa=new F,ws=new F,Ox=[1,0,0,0,1,0,0,0,1];function Qu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ws.fromArray(i,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),c=e.dot(ws),u=n.dot(ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Re=new F,Ta=new zt,Bx=0,Xe=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pm,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?zh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sx(t,this.array)}};var ro=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var oo=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dx=new es,Zr=new F,th=new F,fi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(th)),this.expandByPoint(Zr.copy(t.center).sub(th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kx=0,Dn=new te,eh=new mn,or=new F,wn=new es,jr=new es,li=new F,Aa=new F,Ea=new F,Se=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Do(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yx(t)?oo:ro)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return eh.lookAt(t),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Aa.addVectors(this.boundingBox.min,wn.min),Ea.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Aa),this.boundingBox.expandByPoint(Ea)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Aa.addVectors(wn.min,jr.min),Ea.addVectors(wn.max,jr.max),wn.expandByPoint(Aa),wn.expandByPoint(Ea)):(wn.expandByPoint(jr.min),wn.expandByPoint(jr.max))}wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(li));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)li.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(t,c),li.add(or)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new F,l[I]=new F;let u=new F,d=new F,h=new F,f=new zt,p=new zt,v=new zt,m=new F,g=new F;function y(I,T,P){c[I]=c[T]=c[P]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,P),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,P),d.sub(u),h.sub(u),p.sub(f),v.sub(f);let B=1/(p.x*v.y-v.x*p.y);isFinite(B)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(B),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(B),a[I].add(m),a[T].add(m),a[P].add(m),l[I].add(g),l[T].add(g),l[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,T=M.length;I<T;++I){let P=M[I],B=P.start,R=P.count;for(let N=B,D=Math.min(t.count,B+R);N<D;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new F,S=new F,b=new F,x=new F;function w(I){b.fromBufferAttribute(s,I),x.copy(b);let T=a[I];_.copy(T),_.sub(b.multiplyScalar(b.dot(T))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),S.crossVectors(x,T);let B=S.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,B)}for(let I=0,T=n.count;I<T;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,d=new F;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new Xe(h,u,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nh=new F,Fx=new F,Ux=new Gt,ti=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nh.subVectors(n,e).cross(Fx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ux.getNormalMatrix(t),s=this.coplanarPoint(nh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zx=0,pi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Do(),this.name="",this.type="Material",this.blending=_r,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Vn,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new F,ih=new F,Ra=new F,Ca=new F,ao=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ih.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(ih);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ra),a=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let v=1/u;d*=v,h*=v,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ih).addScaledVector(Ra,h),f}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,h=t.y-o.y,f=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,_=Math.abs(l),S=Math.abs(c),b=Math.abs(u),x,w,I,T,P,B,R,N,D,O,V,G;if(_>=S&&_>=b?(I=l,B=d,D=p,G=g,l>=0?(x=c,w=u,T=h,P=f,R=v,N=m,O=y,V=M):(x=u,w=c,T=f,P=h,R=m,N=v,O=M,V=y)):S>=b?(I=c,B=h,D=v,G=y,c>=0?(x=u,w=l,T=f,P=d,R=m,N=p,O=M,V=g):(x=l,w=u,T=d,P=f,R=p,N=m,O=g,V=M)):(I=u,B=f,D=m,G=M,u>=0?(x=l,w=c,T=d,P=h,R=p,N=v,O=g,V=y):(x=c,w=l,T=h,P=d,R=v,N=p,O=y,V=g)),I===0)return null;let U=x/I,K=w/I,rt=1/I,nt=T-U*B,wt=P-K*B,j=R-U*D,ct=N-K*D,Mt=O-U*G,It=V-K*G,dt=Mt*ct-It*j,Vt=nt*It-wt*Mt,ge=j*wt-ct*nt;if(s){if(dt<0||Vt<0||ge<0)return null}else if((dt<0||Vt<0||ge<0)&&(dt>0||Vt>0||ge>0))return null;let Ot=dt+Vt+ge;if(Ot===0)return null;let oe=rt*(dt*B+Vt*D+ge*G);return(Ot>0?oe<0:oe>0)?null:this.at(oe/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Un=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sp=new te,Ts=new ao,Ia=new fi,wp=new F,Pa=new F,La=new F,Na=new F,Tp=new F,Ap=new F,Ep=new F,Oa=new zt,Ba=new zt,Da=new zt,sh=new le,ka=new le,Rp=new F,Fa=new F,Qt=class extends mn{constructor(t=new Se,e=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ka.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(sh.fromBufferAttribute(o[c],e),a?ka.addScaledVector(sh,d):ka.addScaledVector(sh.sub(n),d))}n.add(ka)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(Ia.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Ia,wp)===null||Ts.origin.distanceToSquared(wp)>(t.far-t.near)**2))&&(Sp.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(Sp),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,S=M;_<S;_+=3){let b=a.getX(_),x=a.getX(_+1),w=a.getX(_+2);s=Ua(this,g,t,n,c,u,d,b,x,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=Ua(this,o,t,n,c,u,d,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,S=M;_<S;_+=3){let b=_,x=_+1,w=_+2;s=Ua(this,g,t,n,c,u,d,b,x,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let y=m,M=m+1,_=m+2;s=Ua(this,o,t,n,c,u,d,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Vx(i,t,e,n,s,r,o,a){let l;if(t.side===Ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===gi,a),l===null)return null;Fa.copy(a),Fa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fa);return c<e.near||c>e.far?null:{distance:c,point:Fa.clone(),object:i}}function Ua(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Pa),i.getVertexAttribute("position",l,La),i.getVertexAttribute("position",c,Na);let u=Vx(i,t,e,n,Pa,La,Na,Rp);if(u){let d=new F;so.getBarycoord(Rp,Pa,La,Na,d),s&&(i.getVertexAttribute("uv",a,Oa),i.getVertexAttribute("uv",l,Ba),i.getVertexAttribute("uv",c,Da),u.uv=new zt().addScaledVector(Oa,d.x).addScaledVector(Ba,d.y).addScaledVector(Da,d.z)),r&&(i.getVertexAttribute("uv1",a,Oa),i.getVertexAttribute("uv1",l,Ba),i.getVertexAttribute("uv1",c,Da),u.uv1=new zt().addScaledVector(Oa,d.x).addScaledVector(Ba,d.y).addScaledVector(Da,d.z)),o&&(i.getVertexAttribute("normal",a,Tp),i.getVertexAttribute("normal",l,Ap),i.getVertexAttribute("normal",c,Ep),u.normal=new F().addScaledVector(Tp,d.x).addScaledVector(Ap,d.y).addScaledVector(Ep,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new F,materialIndex:0};so.getNormal(Pa,La,Na,h.normal),u.face=h,u.barycoord=d}return u}var al=class extends cn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=be,u=be,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lo=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var As=new fi,Gx=new zt(.5,.5),za=new F,ns=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],M=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,f-u,g-p,S-y).normalize(),s[1].setComponents(c+o,f+u,g+p,S+y).normalize(),s[2].setComponents(c+a,f+d,g+v,S+M).normalize(),s[3].setComponents(c-a,f-d,g-v,S-M).normalize(),n)s[4].setComponents(l,h,m,_).normalize(),s[5].setComponents(c-l,f-h,g-m,S-_).normalize();else if(s[4].setComponents(c-l,f-h,g-m,S-_).normalize(),e===kn)s[5].setComponents(c+l,f+h,g+m,S+_).normalize();else if(e===fr)s[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=Gx.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(za.x=s.normal.x>0?t.max.x:t.min.x,za.y=s.normal.y>0?t.max.y:t.min.y,za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cp=new te,ll=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(Cp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var cl=class extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ip=new te,uh=new ao,Va=new fi,Ga=new F,co=class extends mn{constructor(t=new Se,e=new cl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,t.ray.intersectsSphere(Va)===!1)return;Ip.copy(s).invert(),uh.copy(t.ray).applyMatrix4(Ip);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,v=f;p<v;p++){let m=c.getX(p);Ga.fromBufferAttribute(d,m),Pp(Ga,m,l,s,t,e,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,v=f;p<v;p++)Ga.fromBufferAttribute(d,p),Pp(Ga,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pp(i,t,e,n,s,r,o){let a=uh.distanceSqToPoint(i);if(a<e){let l=new F;uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var uo=class extends cn{constructor(t=[],e=Di,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Oi=class extends cn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends cn{constructor(t,e,n=ni,s,r,o,a=be,l=be,c,u=hi,d=1){if(u!==hi&&u!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ho=class extends Bi{constructor(t,e=ni,n=Di,s,r,o=be,a=be,l,c=hi){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fo=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mi=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(d,2));function p(v,m,g,y,M,_,S,b,x,w,I){let T=_/x,P=S/w,B=_/2,R=S/2,N=b/2,D=x+1,O=w+1,V=0,G=0,U=new F;for(let K=0;K<O;K++){let rt=K*P-R;for(let nt=0;nt<D;nt++){let wt=nt*T-B;U[v]=wt*y,U[m]=rt*M,U[g]=N,c.push(U.x,U.y,U.z),U[v]=0,U[m]=0,U[g]=b>0?1:-1,u.push(U.x,U.y,U.z),d.push(nt/x),d.push(1-K/w),V+=1}}for(let K=0;K<w;K++)for(let rt=0;rt<x;rt++){let nt=h+rt+D*K,wt=h+rt+D*(K+1),j=h+(rt+1)+D*(K+1),ct=h+(rt+1)+D*K;l.push(nt,wt,ct),l.push(wt,j,ct),G+=6}a.addGroup(f,G,I),f+=G,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Rs=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,v=[],m=n/2,g=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function y(){let _=new F,S=new F,b=0,x=(e-t)/n;for(let w=0;w<=r;w++){let I=[],T=w/r,P=T*(e-t)+t;for(let B=0;B<=s;B++){let R=B/s,N=R*l+a,D=Math.sin(N),O=Math.cos(N);S.x=P*D,S.y=-T*n+m,S.z=P*O,d.push(S.x,S.y,S.z),_.set(D,x,O).normalize(),h.push(_.x,_.y,_.z),f.push(R,1-T),I.push(p++)}v.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let T=v[I][w],P=v[I+1][w],B=v[I+1][w+1],R=v[I][w+1];(t>0||I!==0)&&(u.push(T,P,R),b+=3),(e>0||I!==r-1)&&(u.push(P,B,R),b+=3)}c.addGroup(g,b,0),g+=b}function M(_){let S=p,b=new zt,x=new F,w=0,I=_===!0?t:e,T=_===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,m*T,0),h.push(0,T,0),f.push(.5,.5),p++;let P=p;for(let B=0;B<=s;B++){let N=B/s*l+a,D=Math.cos(N),O=Math.sin(N);x.x=I*O,x.y=m*T,x.z=I*D,d.push(x.x,x.y,x.z),h.push(0,T,0),b.x=D*.5+.5,b.y=O*.5*T+.5,f.push(b.x,b.y),p++}for(let B=0;B<s;B++){let R=S+B,N=P+B;_===!0?u.push(N,N+1,R):u.push(N+1,N,R),w+=3}c.addGroup(g,w,_===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},po=class i extends Rs{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sn=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=t/a,h=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let y=g*h-o;for(let M=0;M<c;M++){let _=M*d-r;p.push(_,-y,0),v.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,_=y+c*(g+1),S=y+1+c*(g+1),b=y+1+c*g;f.push(M,_,b),f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var is=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new F,h=new F,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,_=o+M*a,S=t*Math.cos(_),b=Math.sqrt(t*t-S*S),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let I=w/e,T=s+I*r;d.x=-b*Math.cos(T),d.y=S,d.z=b*Math.sin(T),p.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),m.push(I+x,1-M),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=u[g][y+1],_=u[g][y],S=u[g+1][y],b=u[g+1][y+1];(g!==0||o>0)&&f.push(M,_,b),(g!==n-1||l<Math.PI)&&f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mo=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new F,f=new F,p=new F;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,M=(s+1)*(v-1)+m,_=(s+1)*v+m;l.push(g,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var go=class extends pi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Tt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Lp(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Lp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Lp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var _m={clone:Ns,merge:rn},Wx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wx,this.fragmentShader=qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Hx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ul=class extends Ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zn=class extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xo=class extends zn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new zt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var hl=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=om,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ar(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lh:r=t,a=2*e-n;break;case ch:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lh:o=t,l=2*n-e;break;case ch:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-h*m+2*h*v-h*p,y=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,M=(-1-f)*m+(1.5+f)*v+.5*p,_=f*m-f*v;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+y*o[c+S]+M*o[l+S]+_*o[d+S];return r}},pl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},ml=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gl=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let h=a*2,f=t-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=f*h+p*2,y=d[g],M=d[g+1],_=t*h+p*2,S=u[_],b=u[_+1],x=Yx(n,e,y,S,s);r[p]=Mm(x,v,M,b,m)}return r}};function Mm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Xx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Yx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Mm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Xx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ar(e,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ar(t.times,Array),values:ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ha(t.settings)&&(n.settings={inTangents:ar(t.settings.inTangents,Array),outTangents:ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case il:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break;case oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ha(this.settings)&&(Np(this.settings.inTangents,t),Np(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ha(this.settings)&&(Op(this.settings.inTangents,t),Op(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&_x(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ya,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[h+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Np(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Op(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=il;var rs=class extends En{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Jr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};xl.prototype.ValueTypeName="color";var yl=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};yl.prototype.ValueTypeName="number";var vl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)ae.slerpFlat(r,0,o,c-a,o,c,l);return r}},yo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends En{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Jr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="vector";var Ml=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bm=new Ml,bl=class{constructor(t){this.manager=t!==void 0?t:bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var vo=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var rh=new te,Bp=new F,Dp=new F,_o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bp),Dp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(rh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===fr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wa=new F,qa=new ae,ci=new F,Mo=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wa,qa,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,qa,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Wa,qa,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,qa,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new F,kp=new zt,Fp=new zt,en=class extends Mo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Du*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sl*2*Math.atan(Math.tan(Du*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,kp,Fp),e.subVectors(Fp,kp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Du*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hh=class extends _o{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},bo=class extends vo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},So=class extends Mo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dh=class extends _o{constructor(){super(new So(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new dh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var To=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var lr=-90,cr=1,yr=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(lr,cr,t,e);s.layers=this.layers,this.add(s);let r=new en(lr,cr,t,e);r.layers=this.layers,this.add(r);let o=new en(lr,cr,t,e);o.layers=this.layers,this.add(o);let a=new en(lr,cr,t,e);a.layers=this.layers,this.add(a);let l=new en(lr,cr,t,e);l.layers=this.layers,this.add(l);let c=new en(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sl=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Gh="\\[\\]\\.:\\/",Kx=new RegExp("["+Gh+"]","g"),Hh="[^"+Gh+"]",$x="[^"+Gh.replace("\\.","")+"]",Zx=/((?:WC+[\/:])*)/.source.replace("WC",Hh),jx=/(WCOD+)?/.source.replace("WCOD",$x),Jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),Qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),ty=new RegExp("^"+Zx+jx+Jx+Qx+"$"),ey=["material","materials","bones","map"],Xa=["__proto__","constructor","prototype"],fh=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kx,"")}static parseTrackName(t){let e=ty.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ey.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xa.includes(n)||Xa.includes(e.objectIndex)||Xa.includes(s)||Xa.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=fh;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R2=new Float32Array(1);var ph=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Wh(i,t,e,n){let s=ny(n);switch(e){case Lh:return i*t;case Oh:return i*t/s.components*s.byteLength;case Rl:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case Cl:return i*t*2/s.components*s.byteLength;case Nh:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case Il:return i*t*4/s.components*s.byteLength;case Io:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lo:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:case Ol:return Math.max(i,16)*Math.max(t,8)/4;case Pl:case Nl:return Math.max(i,8)*Math.max(t,8)/2;case Bl:case Dl:case Fl:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kl:case Oo:case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ec:case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sc:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Bo:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ny(i){switch(i){case gn:case Rh:return{byteLength:1,components:1};case br:case Ch:case ii:return{byteLength:2,components:1};case Al:case El:return{byteLength:2,components:4};case ni:case Tl:case Gn:return{byteLength:4,components:1};case Ih:case Ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sy(i){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let v=h[f],m=h[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,v=h.length;p<v;p++){let m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var ry=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ay=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ly=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,dy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,py=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,my=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,_y=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,My=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,by=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ty=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ry=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Cy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Iy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Py=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ly=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oy="gl_FragColor = linearToOutputTexel( gl_FragColor );",By=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ky=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Uy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Xy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ky=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$y=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Zy=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,jy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ev=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,nv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,iv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ov=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,pv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Mv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Sv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ev=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Rv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Gv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Hv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Kv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,i_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,h_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,d_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,f_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,x_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,v_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,__=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,S_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,T_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,A_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,C_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,N_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,D_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,k_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xt={alphahash_fragment:ry,alphahash_pars_fragment:oy,alphamap_fragment:ay,alphamap_pars_fragment:ly,alphatest_fragment:cy,alphatest_pars_fragment:uy,aomap_fragment:hy,aomap_pars_fragment:dy,batching_pars_vertex:fy,batching_vertex:py,begin_vertex:my,beginnormal_vertex:gy,bsdfs:xy,iridescence_fragment:yy,bumpmap_pars_fragment:vy,clipping_planes_fragment:_y,clipping_planes_pars_fragment:My,clipping_planes_pars_vertex:by,clipping_planes_vertex:Sy,color_fragment:wy,color_pars_fragment:Ty,color_pars_vertex:Ay,color_vertex:Ey,common:Ry,defaultnormal_vertex:Cy,displacementmap_pars_vertex:Iy,displacementmap_vertex:Py,emissivemap_fragment:Ly,emissivemap_pars_fragment:Ny,colorspace_fragment:Oy,colorspace_pars_fragment:By,envmap_fragment:Dy,envmap_common_pars_fragment:ky,envmap_pars_fragment:Fy,envmap_pars_vertex:Uy,envmap_physical_pars_fragment:Zy,envmap_vertex:zy,fog_vertex:Vy,fog_pars_vertex:Gy,fog_fragment:Hy,fog_pars_fragment:Wy,gradientmap_pars_fragment:qy,lightmap_pars_fragment:Xy,lights_lambert_fragment:Yy,lights_lambert_pars_fragment:Ky,lights_pars_begin:$y,lights_toon_fragment:jy,lights_toon_pars_fragment:Jy,lights_phong_fragment:Qy,lights_phong_pars_fragment:tv,lights_physical_fragment:ev,lights_physical_pars_fragment:nv,lights_fragment_begin:iv,lights_fragment_maps:sv,lights_fragment_end:rv,lightprobes_pars_fragment:ov,logdepthbuf_fragment:av,logdepthbuf_pars_fragment:lv,logdepthbuf_pars_vertex:cv,logdepthbuf_vertex:uv,map_fragment:hv,map_pars_fragment:dv,map_particle_fragment:fv,map_particle_pars_fragment:pv,metalnessmap_fragment:mv,metalnessmap_pars_fragment:gv,morphinstance_vertex:xv,morphcolor_vertex:yv,morphnormal_vertex:vv,morphtarget_pars_vertex:_v,morphtarget_vertex:Mv,normal_fragment_begin:bv,normal_fragment_maps:Sv,normal_pars_fragment:wv,normal_pars_vertex:Tv,normal_vertex:Av,normalmap_pars_fragment:Ev,clearcoat_normal_fragment_begin:Rv,clearcoat_normal_fragment_maps:Cv,clearcoat_pars_fragment:Iv,iridescence_pars_fragment:Pv,opaque_fragment:Lv,packing:Nv,premultiplied_alpha_fragment:Ov,project_vertex:Bv,dithering_fragment:Dv,dithering_pars_fragment:kv,roughnessmap_fragment:Fv,roughnessmap_pars_fragment:Uv,shadowmap_pars_fragment:zv,shadowmap_pars_vertex:Vv,shadowmap_vertex:Gv,shadowmask_pars_fragment:Hv,skinbase_vertex:Wv,skinning_pars_vertex:qv,skinning_vertex:Xv,skinnormal_vertex:Yv,specularmap_fragment:Kv,specularmap_pars_fragment:$v,tonemapping_fragment:Zv,tonemapping_pars_fragment:jv,transmission_fragment:Jv,transmission_pars_fragment:Qv,uv_pars_fragment:t_,uv_pars_vertex:e_,uv_vertex:n_,worldpos_vertex:i_,background_vert:s_,background_frag:r_,backgroundCube_vert:o_,backgroundCube_frag:a_,cube_vert:l_,cube_frag:c_,depth_vert:u_,depth_frag:h_,distance_vert:d_,distance_frag:f_,equirect_vert:p_,equirect_frag:m_,linedashed_vert:g_,linedashed_frag:x_,meshbasic_vert:y_,meshbasic_frag:v_,meshlambert_vert:__,meshlambert_frag:M_,meshmatcap_vert:b_,meshmatcap_frag:S_,meshnormal_vert:w_,meshnormal_frag:T_,meshphong_vert:A_,meshphong_frag:E_,meshphysical_vert:R_,meshphysical_frag:C_,meshtoon_vert:I_,meshtoon_frag:P_,points_vert:L_,points_frag:N_,shadow_vert:O_,shadow_frag:B_,sprite_vert:D_,sprite_frag:k_},Uo=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new uo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new mi(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Is});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===ki&&(e.minFilter=Ye),new yr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},hc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yr(1,10,null),this._boxMesh=new Qt(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Di||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=wm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dc(i,t,e){return new Uo(i,{minFilter:ki,generateMipmaps:t,type:ii,colorSpace:Qr,depthBuffer:e})}function Tr(i,t,e){return new Ce({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:Ke,blending:Is,depthTest:!1,depthWrite:!1})}function Sm(i){return Tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wm(i){return Tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var F_=256,Tm=256,U_=512,Yh=class{constructor(t){this._cubeMapGenerator=new hc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(lc(6/r),16),F_),a=Math.min(2*o,Tm),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=dc(o,!1,!1),n.texture.minFilter=Ye);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=z_());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Di||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(lc(s),Tm),U_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function z_(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},_i={basic:{uniforms:rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:rn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:rn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:rn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:rn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:rn([bt.points,bt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:rn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:rn([bt.common,bt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:rn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:rn([bt.sprite,bt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:rn([bt.common,bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:rn([bt.lights,bt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};_i.physical={uniforms:rn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var cc={r:0,b:0,g:0},V_=new te,qm=new Gt;qm.set(-1,0,0,0,1,0,0,0,1);function G_(i,t,e,n,s,r){let o=new Tt(0),a=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function v(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Di||x===as||x===Ro||x===Co)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(S):b=t.get(b)}return b}function m(S){let b=S.background,x=f.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(S,x));let w=S.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==w){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Yh(i)),x.renderTarget=p.fromTexture(b,w,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(S){let b=!1,x=v(S);x===null?M(o,a):x&&x.isColor&&(M(x,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new Qt(new mi(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:Ns(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(V_.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qm),c.material.toneMapped=Jt.getTransfer(x.colorSpace)!==se,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qt(new sn(2,2),new Ce({name:"BackgroundMaterial",uniforms:Ns(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(x.colorSpace)!==se,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,b){S.getRGB(cc,Vh(i)),e.buffers.color.setClear(cc.r,cc.g,cc.b,b,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,M(o,a)},render:g,addToRenderList:y,dispose:_}}function H_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(P,B,R,N,D){let O=!1,V=d(P,N,R,B);r!==V&&(r=V,c(r.object)),O=f(P,N,R,D),O&&p(P,N,R,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(P,B,R,N),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function d(P,B,R,N){let D=N.wireframe===!0,O=n[B.id];O===void 0&&(O={},n[B.id]=O);let V=P.isInstancedMesh===!0?P.id:0,G=O[V];G===void 0&&(G={},O[V]=G);let U=G[R.id];U===void 0&&(U={},G[R.id]=U);let K=U[D];return K===void 0&&(K=h(l()),U[D]=K),K}function h(P){let B=[],R=[],N=[];for(let D=0;D<e;D++)B[D]=0,R[D]=0,N[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:R,attributeDivisors:N,object:P,attributes:{},index:null}}function f(P,B,R,N){let D=r.attributes,O=B.attributes,V=0,G=R.getAttributes();for(let U in G)if(G[U].location>=0){let rt=D[U],nt=O[U];if(nt===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(nt=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(nt=P.instanceColor)),rt===void 0||rt.attribute!==nt||nt&&rt.data!==nt.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function p(P,B,R,N){let D={},O=B.attributes,V=0,G=R.getAttributes();for(let U in G)if(G[U].location>=0){let rt=O[U];rt===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor));let nt={};nt.attribute=rt,rt&&rt.data&&(nt.data=rt.data),D[U]=nt,V++}r.attributes=D,r.attributesNum=V,r.index=N}function v(){let P=r.newAttributes;for(let B=0,R=P.length;B<R;B++)P[B]=0}function m(P){g(P,0)}function g(P,B){let R=r.newAttributes,N=r.enabledAttributes,D=r.attributeDivisors;R[P]=1,N[P]===0&&(i.enableVertexAttribArray(P),N[P]=1),D[P]!==B&&(i.vertexAttribDivisor(P,B),D[P]=B)}function y(){let P=r.newAttributes,B=r.enabledAttributes;for(let R=0,N=B.length;R<N;R++)B[R]!==P[R]&&(i.disableVertexAttribArray(R),B[R]=0)}function M(P,B,R,N,D,O,V){V===!0?i.vertexAttribIPointer(P,B,R,D,O):i.vertexAttribPointer(P,B,R,N,D,O)}function _(P,B,R,N){v();let D=N.attributes,O=R.getAttributes(),V=B.defaultAttributeValues;for(let G in O){let U=O[G];if(U.location>=0){let K=D[G];if(K===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let rt=K.normalized,nt=K.itemSize,wt=t.get(K);if(wt===void 0)continue;let j=wt.buffer,ct=wt.type,Mt=wt.bytesPerElement,It=ct===i.INT||ct===i.UNSIGNED_INT||K.gpuType===Tl;if(K.isInterleavedBufferAttribute){let dt=K.data,Vt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,ge=K.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Ot=0;Ot<U.locationSize;Ot++)g(U.location+Ot,dt.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ot=0;Ot<U.locationSize;Ot++)m(U.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ot=0;Ot<U.locationSize;Ot++)M(U.location+Ot,nt/U.locationSize,ct,rt,Vt*Mt,(ge+nt/U.locationSize*Ot)*Mt,It)}else{if(K.isInstancedBufferAttribute){for(let dt=0;dt<U.locationSize;dt++)g(U.location+dt,K.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let dt=0;dt<U.locationSize;dt++)m(U.location+dt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let dt=0;dt<U.locationSize;dt++)M(U.location+dt,nt/U.locationSize,ct,rt,nt*Mt,nt/U.locationSize*dt*Mt,It)}}else if(V!==void 0){let rt=V[G];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(U.location,rt);break;case 3:i.vertexAttrib3fv(U.location,rt);break;case 4:i.vertexAttrib4fv(U.location,rt);break;default:i.vertexAttrib1fv(U.location,rt)}}}}y()}function S(){I();for(let P in n){let B=n[P];for(let R in B){let N=B[R];for(let D in N){let O=N[D];for(let V in O)u(O[V].object),delete O[V];delete N[D]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let B=n[P.id];for(let R in B){let N=B[R];for(let D in N){let O=N[D];for(let V in O)u(O[V].object),delete O[V];delete N[D]}}delete n[P.id]}function x(P){for(let B in n){let R=n[B];for(let N in R){let D=R[N];if(D[P.id]===void 0)continue;let O=D[P.id];for(let V in O)u(O[V].object),delete O[V];delete D[P.id]}}}function w(P){for(let B in n){let R=n[B],N=P.isInstancedMesh===!0?P.id:0,D=R[N];if(D!==void 0){for(let O in D){let V=D[O];for(let G in V)u(V[G].object),delete V[G];delete D[O]}delete R[N],Object.keys(R).length===0&&delete n[B]}}}function I(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function W_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function q_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==si&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==gn&&x!==Gn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ut("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:S,samples:b}}function X_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,M=y*4,_=g.clippingState||null;l.value=_,_=u(p,h,M,f);for(let S=0;S!==M;++S)_[S]=e[S];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=f;M!==v;++M,_+=4)o.copy(d[M]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Am=256,Y_=3,K_=20,Xm=256,Ym=16,$_=3,Z_=new F,j_=new Tt,wr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Z_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(j_));let m=new yr(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Am,lc(t))}_fromTexture(t,e){t.mapping===Di||t.mapping===as?this._setSize(t.image.length===0?Am:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=dc(t,!1,!1),n=Math.log2(t)-Y_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=J_(),this._integrationMaterial=Q_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ym);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-$_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Xm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=t1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function J_(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Q_(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ym}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function t1(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function e1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ro||f===Co)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new Uo(p.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Ro||f===Co,v=f===Di||f===as;if(p||v){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new wr(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new wr(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Ro?h.mapping=Di:f===Co&&(h.mapping=as),h}function l(h){let f=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function n1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fn("WebGLRenderer: "+n+" extension not supported."),s}}}function i1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,M=m.count>=65535?oo:ro,_=new M(Math.ceil(y/3)*6,1),S=_.array;if(v!==null){let x=v.array;g=v.version;for(let w=0,I=0;w<y;w+=3){let T=x[w+0],P=x[w+1],B=x[w+2];S[I++]=T,S[I++]=P,S[I++]=P,S[I++]=B,S[I++]=B,S[I++]=T}}else{g=m.version;for(let x=0,w=0;x<y;x+=3){let I=x+0,T=x+1,P=x+2;S[w++]=I,S[w++]=T,S[w++]=T,S[w++]=P,S[w++]=P,S[w++]=I}}_.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,_)}function h(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function s1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),e.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function r1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,t,e){let n=new WeakMap,s=new le;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let _=a.attributes.position.count*M,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*S*4*d),x=new no(b,_,S,d);x.type=Gn,x.needsUpdate=!0;let w=M*4;for(let T=0;T<d;T++){let P=m[T],B=g[T],R=y[T],N=_*S*4*T;for(let D=0;D<P.count;D++){let O=D*w;f===!0&&(s.fromBufferAttribute(P,D),b[N+O+0]=s.x,b[N+O+1]=s.y,b[N+O+2]=s.z,b[N+O+3]=0),p===!0&&(s.fromBufferAttribute(B,D),b[N+O+4]=s.x,b[N+O+5]=s.y,b[N+O+6]=s.z,b[N+O+7]=0),v===!0&&(s.fromBufferAttribute(R,D),b[N+O+8]=s.x,b[N+O+9]=s.y,b[N+O+10]=s.z,b[N+O+11]=R.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new zt(_,S)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function a1(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var l1={[_h]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[bh]:"CINEON_TONE_MAPPING",[Eo]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[Sh]:"CUSTOM_TONE_MAPPING"};function c1(i,t,e,n,s,r){let o=new Tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Se;u.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ee([0,2,0,0,2,0],2));let d=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Qt(u,d),f=new So(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,M=[],_=!1,S=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let w=0;w<M.length;w++){let I=M[w];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){M=b,_=M.length>0&&M[0].isRenderPass===!0;let x=o.width,w=o.height;M.length>0&&a===null&&(a=new Tn(x,w,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(x,w,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(T=>T.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Bi(x,w),r===!0&&(c.format=yi,c.type=Ls)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let T=0;T<M.length;T++){let P=M[T];P.setSize&&P.setSize(x,w),I&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===xi&&M.length===0)return!1;if(y=x,x!==null){let w=x.width,I=x.height;(o.width!==w||o.height!==I)&&this.setSize(w,I)}return _===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=xi,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),w=(x-S)/1e3;S=x;let I=o,T=a;for(let P=0;P<M.length;P++){let B=M[P];B.enabled!==!1&&(B.render(b,T,I,w),B.needsSwap!==!1&&(I=T,T=T===a?l:a))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,d.defines={},Jt.getTransfer(p)===se&&(d.defines.SRGB_TRANSFER="");let P=l1[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(y),b.render(h,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Km=new cn,$m=new Bi(1,1),Zm=new ho(1),jm=new no,Jm=new gr,Qm=new uo,Em=[],Rm=[],Cm=new Float32Array(16),Im=new Float32Array(9),Pm=new Float32Array(4);function Ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Em[s];if(r===void 0&&(r=new Float32Array(s),Em[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pc(i,t){let e=Rm[t];e===void 0&&(e=new Int32Array(t),Rm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function u1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function p1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Pm.set(n),i.uniformMatrix2fv(this.addr,!1,Pm),Be(e,n)}}function m1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Im.set(n),i.uniformMatrix3fv(this.addr,!1,Im),Be(e,n)}}function g1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Cm.set(n),i.uniformMatrix4fv(this.addr,!1,Cm),Be(e,n)}}function x1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function M1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function mc(i){return i.version===0&&(i.compareFunction=kh,i.needsUpdate=!0),i}function T1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=mc($m):r=Km,e.setTexture2D(t||r,s)}function A1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jm,s)}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=mc(Zm):r=Qm,e.setTextureCube(t||r,s)}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jm,s)}function C1(i){switch(i){case 5126:return u1;case 35664:return h1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return x1;case 35667:case 35671:return y1;case 35668:case 35672:return v1;case 35669:case 35673:return _1;case 5125:return M1;case 36294:return b1;case 36295:return S1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return R1}}function I1(i,t){i.uniform1fv(this.addr,t)}function P1(i,t){let e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function L1(i,t){let e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function N1(i,t){let e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function O1(i,t){let e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B1(i,t){let e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function D1(i,t){let e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k1(i,t){i.uniform1iv(this.addr,t)}function F1(i,t){i.uniform2iv(this.addr,t)}function U1(i,t){i.uniform3iv(this.addr,t)}function z1(i,t){i.uniform4iv(this.addr,t)}function V1(i,t){i.uniform1uiv(this.addr,t)}function G1(i,t){i.uniform2uiv(this.addr,t)}function H1(i,t){i.uniform3uiv(this.addr,t)}function W1(i,t){i.uniform4uiv(this.addr,t)}function q1(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=mc($m):o=Km;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function X1(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Jm,r[o])}function Y1(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=mc(Zm):o=Qm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function K1(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jm,r[o])}function $1(i){switch(i){case 5126:return I1;case 35664:return P1;case 35665:return L1;case 35666:return N1;case 35674:return O1;case 35675:return B1;case 35676:return D1;case 5124:case 35670:return k1;case 35667:case 35671:return F1;case 35668:case 35672:return U1;case 35669:case 35673:return z1;case 5125:return V1;case 36294:return G1;case 36295:return H1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return K1}}var Kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C1(e.type)}},$h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$1(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},qh=/(\w+)(\])?(\[|\.)?/g;function Lm(i,t){i.seq.push(t),i.map[t.id]=t}function Z1(i,t,e){let n=i.name,s=n.length;for(qh.lastIndex=0;;){let r=qh.exec(n),o=qh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lm(e,c===void 0?new Kh(a,i,t):new $h(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Zh(a),Lm(e,d)),e=d}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Z1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Nm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var j1=37297,J1=0;function Q1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Om=new Gt;function tM(i){Jt._getMatrix(Om,Jt.workingColorSpace,i);let t=`mat3( ${Om.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case to:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Q1(i.getShaderSource(t),a)}else return r}function eM(i,t){let e=tM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nM={[_h]:"Linear",[Mh]:"Reinhard",[bh]:"Cineon",[Eo]:"ACESFilmic",[wh]:"AgX",[Th]:"Neutral",[Sh]:"Custom"};function iM(i,t){let e=nM[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uc=new F;function sM(){Jt.getLuminanceCoefficients(uc);let i=uc.x.toFixed(4),t=uc.y.toFixed(4),e=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function oM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function aM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fo(i){return i!==""}function Dm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function km(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lM=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(i){return i.replace(lM,cM)}function cM(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jh(e)}var uM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fm(i){return i.replace(uM,hM)}function hM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Um(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var dM={[Cs]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function fM(i){return dM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pM={[as]:"ENVMAP_MODE_REFRACTION"};function mM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gM={[vh]:"ENVMAP_BLENDING_MULTIPLY",[im]:"ENVMAP_BLENDING_MIX",[sm]:"ENVMAP_BLENDING_ADD"};function xM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":gM[i.combine]||"ENVMAP_BLENDING_NONE"}function yM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=fM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=mM(e),d=xM(e),h=rM(e),f=oM(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fo).join(`
`),m.length>0&&(m+=`
`)):(v=[Um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),m=[Um(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==xi?iM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,eM("linearToOutputTexel",e.outputColorSpace),sM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fo).join(`
`)),o=jh(o),o=Dm(o,e),o=km(o,e),a=jh(a),a=Dm(a,e),a=km(a,e),o=Fm(o),a=Fm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,M=g+m+a,_=Nm(s,s.VERTEX_SHADER,y),S=Nm(s,s.FRAGMENT_SHADER,M);s.attachShader(p,_),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(T){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(_)||"",R=s.getShaderInfoLog(S)||"",N=P.trim(),D=B.trim(),O=R.trim(),V=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,S);else{let U=Bm(s,_,"vertex"),K=Bm(s,S,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+U+`
`+K)}else N!==""?Ut("WebGLProgram: Program Info Log:",N):(D===""||O==="")&&(G=!1);G&&(T.diagnostics={runnable:V,programLog:N,vertexShader:{log:D,prefix:v},fragmentShader:{log:O,prefix:m}})}s.deleteShader(_),s.deleteShader(S),x=new Sr(s,p),w=aM(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,j1)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}var vM=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qh(t),e.set(t,n)),n}},Qh=class{constructor(t){this.id=vM++,this.code=t,this.usedTimes=0}};function _M(i){return i===ls||i===Oo||i===Bo}function MM(i,t,e,n,s,r){let o=new io,a=new Jh,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,I,T,P,B){let R=T.fog,N=P.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||D,O),G=h[x.type],U=n.precision;x.precision!==null&&(U=n.getMaxPrecision(x.precision),U!==x.precision&&Ut("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));let K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,rt=K!==void 0?K.length:0,nt=0;N.morphAttributes.position!==void 0&&(nt=1),N.morphAttributes.normal!==void 0&&(nt=2),N.morphAttributes.color!==void 0&&(nt=3);let wt,j,ct,Mt;if(G){let _t=_i[G];wt=_t.vertexShader,j=_t.fragmentShader}else{wt=x.vertexShader,j=x.fragmentShader;let _t=a.getVertexShaderStage(x),qt=a.getFragmentShaderStage(x);a.update(x,_t,qt),ct=_t.id,Mt=qt.id}let It=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Vt=P.isInstancedMesh===!0,ge=P.isBatchedMesh===!0,Ot=!!x.map,oe=!!x.matcap,xe=!!V,Zt=xe&&V.isPMREMTexture===!0,Ve=!!x.aoMap,we=!!x.lightMap,In=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,Xn=!!x.displacementMap,Ge=!!x.emissiveMap,Mn=!!x.metalnessMap,Pn=!!x.roughnessMap,Ln=x.anisotropy>0,W=x.clearcoat>0,Nn=x.diffuseRoughness>0,ve=x.dispersion>0,_e=x.retroreflectivity>0,pt=x.iridescence>0,Le=x.sheen>0,Bt=x.transmission>0,Ht=Ln&&!!x.anisotropyMap,L=W&&!!x.clearcoatMap,A=W&&!!x.clearcoatNormalMap,q=W&&!!x.clearcoatRoughnessMap,ot=Nn&&!!x.diffuseRoughnessMap,it=pt&&!!x.iridescenceMap,ht=pt&&!!x.iridescenceThicknessMap,mt=Le&&!!x.sheenColorMap,Q=Le&&!!x.sheenRoughnessMap,tt=!!x.specularMap,ft=!!x.specularColorMap,Et=!!x.specularIntensityMap,k=Bt&&!!x.transmissionMap,J=Bt&&!!x.thicknessMap,at=!!x.gradientMap,ut=!!x.alphaMap,yt=x.alphaTest>0,vt=!!x.alphaHash,Dt=!!x.extensions,lt=xi;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Wt=Zt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Lt={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:wt,fragmentShader:j,defines:x.defines,customVertexShaderID:ct,customFragmentShaderID:Mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:ge,batchingColor:ge&&P._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&P.instanceColor!==null,instancingMorph:Vt&&P.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:oe,envMap:xe,envMapMode:xe&&V.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Wt.length-1:null,envMapSize:Zt?Wt[0].width:null,aoMap:Ve,lightMap:we,bumpMap:In,normalMap:ye,displacementMap:Xn,emissiveMap:Ge,normalMapObjectSpace:ye&&x.normalMapType===am,normalMapTangentSpace:ye&&x.normalMapType===ac,packedNormalMap:ye&&x.normalMapType===ac&&_M(x.normalMap.format),metalnessMap:Mn,roughnessMap:Pn,anisotropy:Ln,anisotropyMap:Ht,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:Nn,diffuseRoughnessMap:ot,dispersion:ve,retroreflection:_e,iridescence:pt,iridescenceMap:it,iridescenceThicknessMap:ht,sheen:Le,sheenColorMap:mt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:ft,specularIntensityMap:Et,transmission:Bt,transmissionMap:k,thicknessMap:J,gradientMap:at,opaque:x.transparent===!1&&x.blending===_r&&x.alphaToCoverage===!1,alphaMap:ut,alphaTest:yt,alphaHash:vt,combine:x.combine,mapUv:Ot&&f(x.map.channel),aoMapUv:Ve&&f(x.aoMap.channel),lightMapUv:we&&f(x.lightMap.channel),bumpMapUv:In&&f(x.bumpMap.channel),normalMapUv:ye&&f(x.normalMap.channel),displacementMapUv:Xn&&f(x.displacementMap.channel),emissiveMapUv:Ge&&f(x.emissiveMap.channel),metalnessMapUv:Mn&&f(x.metalnessMap.channel),roughnessMapUv:Pn&&f(x.roughnessMap.channel),anisotropyMapUv:Ht&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:tt&&f(x.specularMap.channel),specularColorMapUv:ft&&f(x.specularColorMap.channel),specularIntensityMapUv:Et&&f(x.specularIntensityMap.channel),transmissionMapUv:k&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:ut&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ye||Ln),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(Ot||ut),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:dt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:nt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&Jt.getTransfer(x.map.colorSpace)===se,decodeVideoTextureEmissive:Ge&&x.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(x.emissiveMap.colorSpace)===se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ie,flipSided:x.side===Ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Dt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&x.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let w=h[x.type],I;if(w){let T=_i[w];I=_m.clone(T.uniforms)}else I=x.uniforms;return I}function M(x,w){let I=u.get(w);return I!==void 0?++I.usedTimes:(I=new yM(i,w,x,s),c.push(I),u.set(w,I)),I}function _(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:b}}function bM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function SM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,v,m,g){let y=i[t];return y===void 0?(y={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},i[t]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=p,y.materialVariant=o(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=m,y.group=g),t++,y}function l(h,f,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(h,f,p,v,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(h,f,p,v,m,g){let y=a(h,f,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function u(h,f){e.length>1&&e.sort(h||SM),n.length>1&&n.sort(f||zm),s.length>1&&s.sort(f||zm)}function d(){for(let h=t,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function wM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Vm,i.set(n,[o])):s>=r.length?(o=new Vm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function TM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Tt};break;case"SpotLight":e={position:new F,direction:new F,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function AM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var EM=0;function RM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function CM(i){let t=new TM,e=AM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new te,o=new te;function a(c){let u=0,d=0,h=0,f=0,p=0,v=0,m=0,g=0,y=0,M=0,_=0,S=0,b=0,x=0,w=0,I=0;c.sort(RM);for(let P=0,B=c.length;P<B;P++){let R=c[P],N=R.color,D=R.intensity,O=R.distance,V=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ls?V=R.shadow.map.texture:V=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=N.r*D,d+=N.g*D,h+=N.b*D;else if(R.isSunLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,K=e.get(R);K.shadowIntensity=U.intensity,K.shadowBias=U.bias,K.shadowNormalBias=U.normalBias,K.shadowRadius=U.radius,K.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=V;let rt=U.getViewportCount();for(let nt=0;nt<rt;nt++)n.sunShadowMatrix[v+nt]=U.getMatrix(nt),n.sunShadowCascade[v+nt]=U._cascadeData[nt];v+=rt,p++}n.sun[f]=G,f++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let U=R.shadow,K=e.get(R);K.shadowIntensity=U.intensity,K.shadowBias=U.bias,K.shadowNormalBias=U.normalBias,K.shadowRadius=U.radius,K.shadowMapSize=U.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=R.shadow.matrix,S++}n.directional[m]=G,m++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(N).multiplyScalar(D),G.distance=O,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[y]=G;let U=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,U.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[y]=U.matrix,R.castShadow){let K=e.get(R);K.shadowIntensity=U.intensity,K.shadowBias=U.bias,K.shadowNormalBias=U.normalBias,K.shadowRadius=U.radius,K.shadowMapSize=U.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=V,x++}y++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(N).multiplyScalar(D),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[M]=G,M++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let U=R.shadow,K=e.get(R);K.shadowIntensity=U.intensity,K.shadowBias=U.bias,K.shadowNormalBias=U.normalBias,K.shadowRadius=U.radius,K.shadowMapSize=U.mapSize,K.shadowCameraNear=U.camera.near,K.shadowCameraFar=U.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=G,g++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(D),G.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[_]=G,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==M||T.hemiLength!==_||T.numSunShadows!==p||T.numDirectionalShadows!==S||T.numPointShadows!==b||T.numSpotShadows!==x||T.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,T.sunLength=f,T.directionalLength=m,T.pointLength=g,T.spotLength=y,T.rectAreaLength=M,T.hemiLength=_,T.numSunShadows=p,T.numDirectionalShadows=S,T.numPointShadows=b,T.numSpotShadows=x,T.numSpotMaps=w,n.version=EM++)}function l(c,u){let d=0,h=0,f=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),d++}else if(_.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),h++}else if(_.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Gm(i){let t=new CM(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function IM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gm(i),t.set(s,[a])):r>=o.length?(a=new Gm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var PM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,LM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,NM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],OM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Hm=new te,ko=new F,Xh=new F;function BM(i,t,e){let n=new ns,s=new zt,r=new zt,o=new le,a=new hl,l=new dl,c={},u=e.maxTextureSize,d={[gi]:Ke,[Ke]:gi,[Ie]:Ie},h=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:PM,fragmentShader:LM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Se;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Qt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let g=this.type;this.render=function(b,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Vp&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let I=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Is),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let R=g!==this.type;R&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(D=>D.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,D=b.length;N<D;N++){let O=b[N],V=O.shadow;if(V===void 0){Ut("WebGLShadowMap:",O,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let G=V.getFrameExtents();s.multiply(G),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,V.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=U,V.map===null||R===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===vr){if(O.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Tn(s.x,s.y,{format:ls,type:ii,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),V.map.texture.name=O.name+".shadowMap",V.map.depthTexture=new Bi(s.x,s.y,Gn),V.map.depthTexture.name=O.name+".shadowMapDepth",V.map.depthTexture.format=hi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=be,V.map.depthTexture.magFilter=be}else O.isPointLight?(V.map=new Uo(s.x),V.map.depthTexture=new ho(s.x,ni)):(V.map=new Tn(s.x,s.y),V.map.depthTexture=new Bi(s.x,s.y,ni)),V.map.depthTexture.name=O.name+".shadowMap",V.map.depthTexture.format=hi,this.type===Cs?(V.map.depthTexture.compareFunction=U?Dh:Bh,V.map.depthTexture.minFilter=Ye,V.map.depthTexture.magFilter=Ye):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=be,V.map.depthTexture.magFilter=be);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let K=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();O.isPointLight!==!0&&V.updateMatrices(O,w);let rt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let nt=0;nt<K;nt++){let wt=V.getCamera(nt);if(O.isPointLight){let j=V.camera,ct=V.matrix,Mt=O.distance||j.far;Mt!==j.far&&(j.far=Mt,j.updateProjectionMatrix()),ko.setFromMatrixPosition(O.matrixWorld),j.position.copy(ko),Xh.copy(j.position),Xh.add(NM[nt]),j.up.copy(OM[nt]),j.lookAt(Xh),j.updateMatrixWorld(),ct.makeTranslation(-ko.x,-ko.y,-ko.z),Hm.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Hm,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(V.map),i.clear());let j=V.getViewport(nt);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),B.viewport(o)}n=V.getFrustum(nt),_(x,w,wt,O,rt,this.type)}V.isPointLightShadow!==!0&&this.type===vr&&y(V,w),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,T,P)};function y(b,x){let w=t.update(v);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Tn(s.x,s.y,{format:ls,type:ii}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,w,h,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,w,f,v,null)}function M(b,x,w,I){let T=null,P=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)T=P;else if(T=w.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=T.uuid,R=x.uuid,N=c[B];N===void 0&&(N={},c[B]=N);let D=N[R];D===void 0&&(D=T.clone(),N[R]=D,x.addEventListener("dispose",S)),T=D}if(T.visible=x.visible,T.wireframe=x.wireframe,I===vr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:d[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let B=i.properties.get(T);B.light=w}return T}function _(b,x,w,I,T,P){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===vr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let N=t.update(b),D=b.material;if(Array.isArray(D)){let O=N.groups;for(let V=0,G=O.length;V<G;V++){let U=O[V],K=D[U.materialIndex];if(K&&K.visible){let rt=M(b,K,I,P);b.onBeforeShadow(i,b,x,w,N,rt,U),i.renderBufferDirect(w,null,N,rt,b,U),b.onAfterShadow(i,b,x,w,N,rt,U)}}}else if(D.visible){let O=M(b,D,I,P);b.onBeforeShadow(i,b,x,w,N,O,null),i.renderBufferDirect(w,null,N,O,b,null),b.onAfterShadow(i,b,x,w,N,O,null)}}let R=b.children;for(let N=0,D=R.length;N<D;N++)_(R[N],x,w,I,T,P)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let I=c[w],T=b.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function DM(i,t){function e(){let k=!1,J=new le,at=null,ut=new le(0,0,0,0);return{setMask:function(yt){at!==yt&&!k&&(i.colorMask(yt,yt,yt,yt),at=yt)},setLocked:function(yt){k=yt},setClear:function(yt,vt,Dt,lt,Wt){Wt===!0&&(yt*=lt,vt*=lt,Dt*=lt),J.set(yt,vt,Dt,lt),ut.equals(J)===!1&&(i.clearColor(yt,vt,Dt,lt),ut.copy(J))},reset:function(){k=!1,at=null,ut.set(-1,0,0,0)}}}function n(){let k=!1,J=!1,at=null,ut=null,yt=null;return{setReversed:function(vt){if(J!==vt){let Dt=t.get("EXT_clip_control");vt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),J=vt;let lt=yt;yt=null,this.setClear(lt)}},getReversed:function(){return J},setTest:function(vt){vt?dt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(vt){at!==vt&&!k&&(i.depthMask(vt),at=vt)},setFunc:function(vt){if(J&&(vt=ym[vt]),ut!==vt){switch(vt){case $a:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case Qa:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=vt}},setLocked:function(vt){k=vt},setClear:function(vt){yt!==vt&&(yt=vt,J&&(vt=1-vt),i.clearDepth(vt))},reset:function(){k=!1,at=null,ut=null,yt=null,J=!1}}}function s(){let k=!1,J=null,at=null,ut=null,yt=null,vt=null,Dt=null,lt=null,Wt=null;return{setTest:function(Lt){k||(Lt?dt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Lt){J!==Lt&&!k&&(i.stencilMask(Lt),J=Lt)},setFunc:function(Lt,_t,qt){(at!==Lt||ut!==_t||yt!==qt)&&(i.stencilFunc(Lt,_t,qt),at=Lt,ut=_t,yt=qt)},setOp:function(Lt,_t,qt){(vt!==Lt||Dt!==_t||lt!==qt)&&(i.stencilOp(Lt,_t,qt),vt=Lt,Dt=_t,lt=qt)},setLocked:function(Lt){k=Lt},setClear:function(Lt){Wt!==Lt&&(i.clearStencil(Lt),Wt=Lt)},reset:function(){k=!1,J=null,at=null,ut=null,yt=null,vt=null,Dt=null,lt=null,Wt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,M=null,_=null,S=null,b=null,x=null,w=new Tt(0,0,0),I=0,T=!1,P=null,B=null,R=null,N=null,D=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,G=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(U)[1]),V=G>=1):U.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),V=G>=2);let K=null,rt={},nt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),j=new le().fromArray(nt),ct=new le().fromArray(wt);function Mt(k,J,at,ut){let yt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(k,vt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<at;Dt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(J+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return vt}let It={};It[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(hr),ye(!1),Xn(mh),dt(i.CULL_FACE),we(Is);function dt(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Vt(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function ge(k,J){return k===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===J&&h[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),h[i.DRAW_FRAMEBUFFER]=J,h[i.READ_FRAMEBUFFER]=J,!0):h[k]===J?!1:(i.bindFramebuffer(k,J),h[k]=J,!0)}function Ot(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),h[k]||null}function oe(k,J){let at=p,ut=!1;if(k){at=f.get(J),at===void 0&&(at=[],f.set(J,at));let yt=k.textures;if(at.length!==yt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Dt=yt.length;vt<Dt;vt++)at[vt]=i.COLOR_ATTACHMENT0+vt;at.length=yt.length,ut=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ut=!0);ut&&i.drawBuffers(at)}function xe(k){return v!==k?(i.useProgram(k),v=k,!0):!1}let Zt={[Ps]:i.FUNC_ADD,[Gp]:i.FUNC_SUBTRACT,[Hp]:i.FUNC_REVERSE_SUBTRACT};Zt[Wp]=i.MIN,Zt[qp]=i.MAX;let Ve={[Mr]:i.ZERO,[$e]:i.ONE,[Xp]:i.SRC_COLOR,[Ao]:i.SRC_ALPHA,[Jp]:i.SRC_ALPHA_SATURATE,[Zp]:i.DST_COLOR,[Kp]:i.DST_ALPHA,[Yp]:i.ONE_MINUS_SRC_COLOR,[Vn]:i.ONE_MINUS_SRC_ALPHA,[jp]:i.ONE_MINUS_DST_COLOR,[$p]:i.ONE_MINUS_DST_ALPHA,[Qp]:i.CONSTANT_COLOR,[tm]:i.ONE_MINUS_CONSTANT_COLOR,[em]:i.CONSTANT_ALPHA,[nm]:i.ONE_MINUS_CONSTANT_ALPHA};function we(k,J,at,ut,yt,vt,Dt,lt,Wt,Lt){if(k===Is){m===!0&&(Vt(i.BLEND),m=!1);return}if(m===!1&&(dt(i.BLEND),m=!0),k!==ei){if(k!==g||Lt!==T){if((y!==Ps||S!==Ps)&&(i.blendEquation(i.FUNC_ADD),y=Ps,S=Ps),Lt)switch(k){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gh:i.blendFunc(i.ONE,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",k);break}else switch(k){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xh:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",k);break}M=null,_=null,b=null,x=null,w.set(0,0,0),I=0,g=k,T=Lt}return}yt=yt||J,vt=vt||at,Dt=Dt||ut,(J!==y||yt!==S)&&(i.blendEquationSeparate(Zt[J],Zt[yt]),y=J,S=yt),(at!==M||ut!==_||vt!==b||Dt!==x)&&(i.blendFuncSeparate(Ve[at],Ve[ut],Ve[vt],Ve[Dt]),M=at,_=ut,b=vt,x=Dt),(lt.equals(w)===!1||Wt!==I)&&(i.blendColor(lt.r,lt.g,lt.b,Wt),w.copy(lt),I=Wt),g=k,T=!1}function In(k,J){k.side===Ie?Vt(i.CULL_FACE):dt(i.CULL_FACE);let at=k.side===Ke;J&&(at=!at),ye(at),k.blending===_r&&k.transparent===!1?we(Is):we(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let ut=k.stencilWrite;a.setTest(ut),ut&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Mn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(k){P!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),P=k)}function Xn(k){k!==Up?(dt(i.CULL_FACE),k!==B&&(k===mh?i.cullFace(i.BACK):k===zp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),B=k}function Ge(k){k!==R&&(V&&i.lineWidth(k),R=k)}function Mn(k,J,at){k?(dt(i.POLYGON_OFFSET_FILL),(N!==J||D!==at)&&(N=J,D=at,o.getReversed()&&(J=-J,at=-at),i.polygonOffset(J,at))):Vt(i.POLYGON_OFFSET_FILL)}function Pn(k){k?dt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function Ln(k){k===void 0&&(k=i.TEXTURE0+O-1),K!==k&&(i.activeTexture(k),K=k)}function W(k,J,at){at===void 0&&(K===null?at=i.TEXTURE0+O-1:at=K);let ut=rt[at];ut===void 0&&(ut={type:void 0,texture:void 0},rt[at]=ut),(ut.type!==k||ut.texture!==J)&&(K!==at&&(i.activeTexture(at),K=at),i.bindTexture(k,J||It[k]),ut.type=k,ut.texture=J)}function Nn(){let k=rt[K];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(k){kt("WebGLState:",k)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(k){kt("WebGLState:",k)}}function pt(){try{i.texSubImage2D(...arguments)}catch(k){kt("WebGLState:",k)}}function Le(){try{i.texSubImage3D(...arguments)}catch(k){kt("WebGLState:",k)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){kt("WebGLState:",k)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(k){kt("WebGLState:",k)}}function L(){try{i.texStorage2D(...arguments)}catch(k){kt("WebGLState:",k)}}function A(){try{i.texStorage3D(...arguments)}catch(k){kt("WebGLState:",k)}}function q(){try{i.texImage2D(...arguments)}catch(k){kt("WebGLState:",k)}}function ot(){try{i.texImage3D(...arguments)}catch(k){kt("WebGLState:",k)}}function it(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function ht(k,J){d[k]!==J&&(i.pixelStorei(k,J),d[k]=J)}function mt(k){j.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),j.copy(k))}function Q(k){ct.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ct.copy(k))}function tt(k,J){let at=c.get(J);at===void 0&&(at=new WeakMap,c.set(J,at));let ut=at.get(k);ut===void 0&&(ut=i.getUniformBlockIndex(J,k.name),i.uniformBlockBinding(J,ut,ut),at.set(k,ut))}function ft(k,J,at){let yt=c.get(J).get(k);l[yt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,at),l[yt]=at)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},K=null,rt={},h={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,y=null,M=null,_=null,S=null,b=null,x=null,w=new Tt(0,0,0),I=0,T=!1,P=null,B=null,R=null,N=null,D=null,j.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Vt,bindFramebuffer:ge,getBoundFramebuffer:Ot,drawBuffers:oe,useProgram:xe,setBlending:we,setMaterial:In,setFlipSided:ye,setCullFace:Xn,setLineWidth:Ge,setPolygonOffset:Mn,setScissorTest:Pn,activeTexture:Ln,bindTexture:W,unbindTexture:Nn,compressedTexImage2D:ve,compressedTexImage3D:_e,texImage2D:q,texImage3D:ot,pixelStorei:ht,getParameter:it,updateUBOMapping:tt,uniformBlockBinding:ft,texStorage2D:L,texStorage3D:A,texSubImage2D:pt,texSubImage3D:Le,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Ht,scissor:mt,viewport:Q,reset:Et}}function kM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,v=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return m?new OffscreenCanvas(L,A):eo("canvas")}function y(L,A,q){let ot=1,it=Ht(L);if((it.width>q||it.height>q)&&(ot=q/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ht=Math.floor(ot*it.width),mt=Math.floor(ot*it.height);h===void 0&&(h=g(ht,mt));let Q=A?g(ht,mt):h;return Q.width=ht,Q.height=mt,Q.getContext("2d").drawImage(L,0,0,ht,mt),Ut("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ht+"x"+mt+")."),Q}else return"data"in L&&Ut("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function M(L){return L.type===Gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,A,q,ot,it,ht=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let mt;ot&&(mt=t.get("EXT_texture_norm16"),mt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=A;if(A===i.RED&&(q===i.FLOAT&&(Q=i.R32F),q===i.HALF_FLOAT&&(Q=i.R16F),q===i.UNSIGNED_BYTE&&(Q=i.R8),q===i.UNSIGNED_SHORT&&mt&&(Q=mt.R16_EXT),q===i.SHORT&&mt&&(Q=mt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.R8UI),q===i.UNSIGNED_SHORT&&(Q=i.R16UI),q===i.UNSIGNED_INT&&(Q=i.R32UI),q===i.BYTE&&(Q=i.R8I),q===i.SHORT&&(Q=i.R16I),q===i.INT&&(Q=i.R32I)),A===i.RG&&(q===i.FLOAT&&(Q=i.RG32F),q===i.HALF_FLOAT&&(Q=i.RG16F),q===i.UNSIGNED_BYTE&&(Q=i.RG8),q===i.UNSIGNED_SHORT&&mt&&(Q=mt.RG16_EXT),q===i.SHORT&&mt&&(Q=mt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RG8UI),q===i.UNSIGNED_SHORT&&(Q=i.RG16UI),q===i.UNSIGNED_INT&&(Q=i.RG32UI),q===i.BYTE&&(Q=i.RG8I),q===i.SHORT&&(Q=i.RG16I),q===i.INT&&(Q=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),q===i.UNSIGNED_INT&&(Q=i.RGB32UI),q===i.BYTE&&(Q=i.RGB8I),q===i.SHORT&&(Q=i.RGB16I),q===i.INT&&(Q=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),q===i.UNSIGNED_INT&&(Q=i.RGBA32UI),q===i.BYTE&&(Q=i.RGBA8I),q===i.SHORT&&(Q=i.RGBA16I),q===i.INT&&(Q=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_SHORT&&mt&&(Q=mt.RGB16_EXT),q===i.SHORT&&mt&&(Q=mt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),A===i.RGBA){let tt=ht?to:Jt.getTransfer(it);q===i.FLOAT&&(Q=i.RGBA32F),q===i.HALF_FLOAT&&(Q=i.RGBA16F),q===i.UNSIGNED_BYTE&&(Q=tt===se?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&mt&&(Q=mt.RGBA16_EXT),q===i.SHORT&&mt&&(Q=mt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(L,A){let q;return L?A===null||A===ni||A===Ls?q=i.DEPTH24_STENCIL8:A===Gn?q=i.DEPTH32F_STENCIL8:A===br&&(q=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ni||A===Ls?q=i.DEPTH_COMPONENT24:A===Gn?q=i.DEPTH_COMPONENT32F:A===br&&(q=i.DEPTH_COMPONENT16),q}function w(L,A){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==be&&L.minFilter!==Ye?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function I(L){let A=new WeakRef(L);n.get(L).__ref=A,p.add(A),v.register(L,A,A)}function T(L){let A=n.get(L).__ref;A!==void 0&&(p.delete(A),v.unregister(A))}function P(L){R(L.target)}function B(L){N(L.target)}function R(L){L.removeEventListener("dispose",P),T(L),O(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&d.delete(L)}function N(L){L.removeEventListener("dispose",B),T(L),G(L)}function D(){for(let L of p){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?N(A):R(A))}p.clear(),d.clear()}function O(L){let A=n.get(L);if(A.__webglInit===void 0)return;let q=L.source,ot=f.get(q);if(ot){let it=ot[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&V(L),Object.keys(ot).length===0&&f.delete(q)}n.remove(L)}function V(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let q=L.source,ot=f.get(q);delete ot[A.__cacheKey],o.memory.textures--}function G(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&R(q),L.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(A.__webglFramebuffer[it]))for(let ht=0;ht<A.__webglFramebuffer[it].length;ht++)i.deleteFramebuffer(A.__webglFramebuffer[it][ht]);else i.deleteFramebuffer(A.__webglFramebuffer[it]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[it])}else{if(Array.isArray(A.__webglFramebuffer))for(let it=0;it<A.__webglFramebuffer.length;it++)i.deleteFramebuffer(A.__webglFramebuffer[it]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let it=0;it<A.__webglColorRenderbuffer.length;it++)A.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[it]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ot=L.textures;for(let it=0,ht=ot.length;it<ht;it++){let mt=n.get(ot[it]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(ot[it])}n.remove(L)}let U=0;function K(){U=0}function rt(){return U}function nt(L){U=L}function wt(){let L=U;return L>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,L}function j(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ct(L,A){let q=n.get(L);if(L.isVideoTexture&&Le(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let ot=L.image;if(ot===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{we(q,L,A);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function Mt(L,A){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){we(q,L,A);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function It(L,A){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){we(q,L,A);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function dt(L,A){let q=n.get(L);if(L.version>0&&q.__version!==L.version){In(q,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let Vt={[dr]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[nl]:i.MIRRORED_REPEAT},ge={[be]:i.NEAREST,[wl]:i.NEAREST_MIPMAP_NEAREST,[Eh]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[rm]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},Ot={[cm]:i.NEVER,[kh]:i.ALWAYS,[um]:i.LESS,[Bh]:i.LEQUAL,[hm]:i.EQUAL,[Dh]:i.GEQUAL,[dm]:i.GREATER,[fm]:i.NOTEQUAL};function oe(L,A){let q=A.magFilter,ot=A.minFilter;if(A.type===Gn&&A.format!==hi&&A.format!==yi&&t.has("OES_texture_float_linear")===!1&&((q!==be||ot!==be&&ot!==wl)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=be,ot=ot!==be&&ot!==Ye&&A.mipmaps.length>0?wl:be),i.texParameteri(L,i.TEXTURE_WRAP_S,Vt[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Vt[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Vt[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ge[q]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ge[ot]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ot[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===be||A.minFilter!==Eh&&A.minFilter!==ki||A.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function xe(L,A){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",P),I(A));let ot=A.source,it=f.get(ot);it===void 0&&(it={},f.set(ot,it));let ht=j(A);if(ht!==L.__cacheKey){it[ht]===void 0&&(it[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),it[ht].usedTimes++;let mt=it[L.__cacheKey];mt!==void 0&&(it[L.__cacheKey].usedTimes--,mt.usedTimes===0&&V(A)),L.__cacheKey=ht,L.__webglTexture=it[ht].texture}return q}function Zt(L,A,q){return Math.floor(Math.floor(L/q)/A)}function Ve(L,A,q,ot){let ht=L.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,ot,A.data);else{ht.sort((Et,k)=>Et.start-k.start);let mt=0;for(let Et=1;Et<ht.length;Et++){let k=ht[mt],J=ht[Et],at=k.start+k.count,ut=Zt(J.start,A.width,4),yt=Zt(k.start,A.width,4);J.start<=at+1&&ut===yt&&Zt(J.start+J.count-1,A.width,4)===ut?k.count=Math.max(k.count,J.start+J.count-k.start):(++mt,ht[mt]=J)}ht.length=mt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Et=0,k=ht.length;Et<k;Et++){let J=ht[Et],at=Math.floor(J.start/4),ut=Math.ceil(J.count/4),yt=at%A.width,vt=Math.floor(at/A.width),Dt=ut,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,yt,vt,Dt,lt,q,ot,A.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function we(L,A,q){let ot=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ot=i.TEXTURE_3D);let it=xe(L,A),ht=A.source;e.bindTexture(ot,L.__webglTexture,i.TEXTURE0+q);let mt=n.get(ht);if(ht.version!==mt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let lt=Jt.getPrimaries(Jt.workingColorSpace),Wt=A.colorSpace===ri?null:Jt.getPrimaries(A.colorSpace),Lt=A.colorSpace===ri||lt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let tt=y(A.image,!1,s.maxTextureSize);tt=Bt(A,tt);let ft=r.convert(A.format,A.colorSpace),Et=r.convert(A.type),k=b(A.internalFormat,ft,Et,A.normalized,A.colorSpace,A.isVideoTexture);oe(ot,A);let J,at=A.mipmaps,ut=A.isVideoTexture!==!0,yt=mt.__version===void 0||it===!0,vt=ht.dataReady,Dt=w(A,tt);if(A.isDepthTexture)k=x(A.format===yi,A.type),yt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,k,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,k,tt.width,tt.height,0,ft,Et,null));else if(A.isDataTexture)if(at.length>0){ut&&yt&&e.texStorage2D(i.TEXTURE_2D,Dt,k,at[0].width,at[0].height);for(let lt=0,Wt=at.length;lt<Wt;lt++)J=at[lt],ut?vt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,ft,Et,J.data):e.texImage2D(i.TEXTURE_2D,lt,k,J.width,J.height,0,ft,Et,J.data);A.generateMipmaps=!1}else ut?(yt&&e.texStorage2D(i.TEXTURE_2D,Dt,k,tt.width,tt.height),vt&&Ve(A,tt,ft,Et)):e.texImage2D(i.TEXTURE_2D,0,k,tt.width,tt.height,0,ft,Et,tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ut&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,k,at[0].width,at[0].height,tt.depth);for(let lt=0,Wt=at.length;lt<Wt;lt++)if(J=at[lt],A.format!==si)if(ft!==null)if(ut){if(vt)if(A.layerUpdates.size>0){let Lt=Wh(J.width,J.height,A.format,A.type);for(let _t of A.layerUpdates){let qt=J.data.subarray(_t*Lt/J.data.BYTES_PER_ELEMENT,(_t+1)*Lt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,_t,J.width,J.height,1,ft,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,tt.depth,ft,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,k,J.width,J.height,tt.depth,0,J.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,tt.depth,ft,Et,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,k,J.width,J.height,tt.depth,0,ft,Et,J.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ut&&yt&&e.texStorage2D(i.TEXTURE_2D,Dt,k,at[0].width,at[0].height);for(let lt=0,Wt=at.length;lt<Wt;lt++)J=at[lt],A.format!==si?ft!==null?ut?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,ft,J.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,k,J.width,J.height,0,J.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?vt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,ft,Et,J.data):e.texImage2D(i.TEXTURE_2D,lt,k,J.width,J.height,0,ft,Et,J.data)}else if(A.isDataArrayTexture)if(ut){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,k,tt.width,tt.height,tt.depth),vt)if(A.layerUpdates.size>0){let lt=Wh(tt.width,tt.height,A.format,A.type);for(let Wt of A.layerUpdates){let Lt=tt.data.subarray(Wt*lt/tt.data.BYTES_PER_ELEMENT,(Wt+1)*lt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,tt.width,tt.height,1,ft,Et,Lt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,Et,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,tt.width,tt.height,tt.depth,0,ft,Et,tt.data);else if(A.isData3DTexture)ut?(yt&&e.texStorage3D(i.TEXTURE_3D,Dt,k,tt.width,tt.height,tt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,Et,tt.data)):e.texImage3D(i.TEXTURE_3D,0,k,tt.width,tt.height,tt.depth,0,ft,Et,tt.data);else if(A.isFramebufferTexture){if(yt)if(ut)e.texStorage2D(i.TEXTURE_2D,Dt,k,tt.width,tt.height);else{let lt=tt.width,Wt=tt.height;for(let Lt=0;Lt<Dt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,k,lt,Wt,0,ft,Et,null),lt>>=1,Wt>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==lt){lt.appendChild(tt),d.add(A),lt.onpaint=qt=>{let Ee=qt.changedElements;for(let Yn of d)Ee.includes(Yn.image)&&(Yn.needsUpdate=!0)},lt.requestPaint();return}let Wt;try{Wt=lt.getElementImageDefaultSize(tt)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;lt.requestPaint();return}let Lt=Math.ceil(Wt.width),_t=Math.ceil(Wt.height);if(Lt===0||_t===0)return;(yt||L.__width!==Lt||L.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Lt,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Lt,L.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Lt,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ut&&yt){let lt=Ht(at[0]);e.texStorage2D(i.TEXTURE_2D,Dt,k,lt.width,lt.height)}for(let lt=0,Wt=at.length;lt<Wt;lt++)J=at[lt],ut?vt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,ft,Et,J):e.texImage2D(i.TEXTURE_2D,lt,k,ft,Et,J);A.generateMipmaps=!1}else if(ut){if(yt){let lt=Ht(tt);e.texStorage2D(i.TEXTURE_2D,Dt,k,lt.width,lt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Et,tt)}else e.texImage2D(i.TEXTURE_2D,0,k,ft,Et,tt);M(A)&&A.mipmapsAutoUpdate===!0&&_(ot),mt.__version=ht.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function In(L,A,q){if(A.image.length!==6)return;let ot=xe(L,A),it=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let ht=n.get(it);if(it.version!==ht.__version||ot===!0){e.activeTexture(i.TEXTURE0+q);let mt=Jt.getPrimaries(Jt.workingColorSpace),Q=A.colorSpace===ri?null:Jt.getPrimaries(A.colorSpace),tt=A.colorSpace===ri||mt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ft=A.isCompressedTexture||A.image[0].isCompressedTexture,Et=A.image[0]&&A.image[0].isDataTexture,k=[];for(let _t=0;_t<6;_t++)!ft&&!Et?k[_t]=y(A.image[_t],!0,s.maxCubemapSize):k[_t]=Et?A.image[_t].image:A.image[_t],k[_t]=Bt(A,k[_t]);let J=k[0],at=r.convert(A.format,A.colorSpace),ut=r.convert(A.type),yt=b(A.internalFormat,at,ut,A.normalized,A.colorSpace),vt=A.isVideoTexture!==!0,Dt=ht.__version===void 0||ot===!0,lt=it.dataReady,Wt=w(A,J);oe(i.TEXTURE_CUBE_MAP,A);let Lt;if(A.isDepthTexture){if(yt=x(A.format===yi,A.type),Dt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,J.width,J.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,yt,J.width,J.height,0,at,ut,null)}else if(ft){vt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,yt,J.width,J.height);for(let _t=0;_t<6;_t++){Lt=k[_t].mipmaps;for(let qt=0;qt<Lt.length;qt++){let Ee=Lt[qt];A.format!==si?at!==null?vt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,0,0,Ee.width,Ee.height,at,Ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,yt,Ee.width,Ee.height,0,Ee.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,0,0,Ee.width,Ee.height,at,ut,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt,yt,Ee.width,Ee.height,0,at,ut,Ee.data)}}}else{if(Lt=A.mipmaps,vt&&Dt){Lt.length>0&&Wt++;let _t=Ht(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,yt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Et){vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,k[_t].width,k[_t].height,at,ut,k[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,yt,k[_t].width,k[_t].height,0,at,ut,k[_t].data);for(let qt=0;qt<Lt.length;qt++){let Yn=Lt[qt].image[_t].image;vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,0,0,Yn.width,Yn.height,at,ut,Yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,yt,Yn.width,Yn.height,0,at,ut,Yn.data)}}else{vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,at,ut,k[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,yt,at,ut,k[_t]);for(let qt=0;qt<Lt.length;qt++){let Ee=Lt[qt];vt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,0,0,at,ut,Ee.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,qt+1,yt,at,ut,Ee.image[_t])}}}M(A)&&A.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ht.__version=it.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ye(L,A,q,ot,it,ht){let mt=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),tt=b(q.internalFormat,mt,Q,q.normalized,q.colorSpace),ft=n.get(A),Et=n.get(q);if(Et.__renderTarget=A,!ft.__hasExternalTextures){let k=Math.max(1,A.width>>ht),J=Math.max(1,A.height>>ht);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,ht,tt,k,J,A.depth,0,mt,Q,null):e.texImage2D(it,ht,tt,k,J,0,mt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,it,Et.__webglTexture,0,_e(A)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,it,Et.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xn(L,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let ot=A.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,ht=x(A.stencilBuffer,it),mt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(A),ht,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(A),ht,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ht,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,L)}else{let ot=A.textures;for(let it=0;it<ot.length;it++){let ht=ot[it],mt=r.convert(ht.format,ht.colorSpace),Q=r.convert(ht.type),tt=b(ht.internalFormat,mt,Q,ht.normalized,ht.colorSpace);pt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(A),tt,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(A),tt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,tt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(L,A,q){let ot=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(A.depthTexture);it.__renderTarget=A;let ht=ot?A.depthTexture.image[0]:A.depthTexture.image;(!it.__webglTexture||ht.width!==A.width||ht.height!==A.height)&&(ht.width=A.width,ht.height=A.height,A.depthTexture.needsUpdate=!0),ot?dt(A.depthTexture,0):ct(A.depthTexture,0);let mt=it.__webglTexture,Q=_e(A),tt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ft=A.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===hi)pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,tt,mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ft,tt,mt,0);else if(A.depthTexture.format===yi)pt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,tt,mt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ft,tt,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mn(L){let A=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let ot=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ot){let it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=ot}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let ot=0;ot<6;ot++)Ge(A.__webglFramebuffer[ot],L,ot);else L.texture.mipmaps.length>0?Ge(A.__webglFramebuffer[0],L,0):Ge(A.__webglFramebuffer,L,0);else if(q){A.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ot]),A.__webglDepthbuffer[ot]===void 0)A.__webglDepthbuffer[ot]=i.createRenderbuffer(),Xn(A.__webglDepthbuffer[ot],L,!1);else{let it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=A.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ht)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Xn(A.__webglDepthbuffer,L,!1);else{let it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(L,A,q){let ot=n.get(L);A!==void 0&&ye(ot.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Mn(L)}function Ln(L){let A=L.texture,q=n.get(L),ot=n.get(A);L.addEventListener("dispose",B),I(L);let it=L.textures,ht=L.isWebGLCubeRenderTarget===!0,mt=it.length>1;if(mt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=A.version,o.memory.textures++),ht){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let tt=0;tt<A.mipmaps.length;tt++)q.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else q.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<A.mipmaps.length;Q++)q.__webglFramebuffer[Q]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(mt)for(let Q=0,tt=it.length;Q<tt;Q++){let ft=n.get(it[Q]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&pt(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){let tt=it[Q];q.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let ft=r.convert(tt.format,tt.colorSpace),Et=r.convert(tt.type),k=b(tt.internalFormat,ft,Et,tt.normalized,tt.colorSpace,L.isXRRenderTarget===!0),J=_e(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,k,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Xn(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),oe(i.TEXTURE_CUBE_MAP,A);for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)ye(q.__webglFramebuffer[Q][tt],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else ye(q.__webglFramebuffer[Q],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(A)?_(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let Q=0,tt=it.length;Q<tt;Q++){let ft=it[Q],Et=n.get(ft),k=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(k=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,Et.__webglTexture),oe(k,ft),ye(q.__webglFramebuffer,L,ft,i.COLOR_ATTACHMENT0+Q,k,0),M(ft)&&_(k)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,ot.__webglTexture),oe(Q,A),A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)ye(q.__webglFramebuffer[tt],L,A,i.COLOR_ATTACHMENT0,Q,tt);else ye(q.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,Q,0);M(A)?_(Q):A.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Mn(L)}function W(L){let A=L.textures;for(let q=0,ot=A.length;q<ot;q++){let it=A[q];if(M(it)&&it.mipmapsAutoUpdate===!0){let ht=S(L),mt=n.get(it).__webglTexture;e.bindTexture(ht,mt),_(ht),e.unbindTexture()}}}let Nn=[];function ve(L){if(L.samples>0){if(pt(L)===!1){let A=L.textures,q=L.width,ot=L.height,it=i.COLOR_BUFFER_BIT,ht=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(L),Q=A.length>1;if(Q)for(let ft=0;ft<A.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ft=0;ft<A.length;ft++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ft]);let Et=n.get(A[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,q,ot,0,0,q,ot,it,i.NEAREST),l===!0&&(Nn.length=0,Nn.push(i.COLOR_ATTACHMENT0+ft),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Nn.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ft=0;ft<A.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ft]);let Et=n.get(A[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function _e(L){return Math.min(s.maxSamples,L.samples)}function pt(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Le(L){let A=o.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function Bt(L,A){let q=L.colorSpace,ot=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Qr&&q!==ri&&(Jt.getTransfer(q)===se?(ot!==si||it!==gn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",q)),A}function Ht(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=K,this.getTextureUnits=rt,this.setTextureUnits=nt,this.setTexture2D=ct,this.setTexture2DArray=Mt,this.setTexture3D=It,this.setTextureCube=dt,this.rebindTextures=Pn,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Mn,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=pt,this.dispose=D}function FM(i,t){function e(n,s=ri){let r,o=Jt.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return i.BYTE;if(n===Ch)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Tl)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Nh)return i.RGB;if(n===si)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Oh)return i.RED;if(n===Rl)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===Io||n===Po||n===Lo||n===No)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Ll||n===Nl||n===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===Dl||n===kl||n===Fl||n===Ul||n===Oo||n===zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bl||n===Dl)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oo)return r.COMPRESSED_RG11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Gl||n===Hl||n===Wl||n===ql||n===Xl||n===Yl||n===Kl||n===$l||n===Zl||n===jl||n===Jl||n===Ql||n===tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ec)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===rc||n===Bo||n===oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var UM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:UM,fragmentShader:zM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new td,g={},y=e.getContextAttributes(),M=null,_=null,S=[],b=[],x=new zt,w=null,I=null,T=new en;T.viewport=new le;let P=new en;P.viewport=new le;let B=[T,P],R=new Sl,N=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ct=S[j];return ct===void 0&&(ct=new xr,S[j]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(j){let ct=S[j];return ct===void 0&&(ct=new xr,S[j]=ct),ct.getGripSpace()},this.getHand=function(j){let ct=S[j];return ct===void 0&&(ct=new xr,S[j]=ct),ct.getHandSpace()};function O(j){let ct=b.indexOf(j.inputSource);if(ct===-1)return;let Mt=S[ct];Mt!==void 0&&(Mt.update(j.inputSource,j.frame,c||o),Mt.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",G);for(let j=0;j<S.length;j++){let ct=b[j];ct!==null&&(b[j]=null,S[j].disconnect(ct))}N=null,D=null,m.reset();for(let j in g)delete g[j];if(t.setRenderTarget(M),f=null,h=null,d=null,s=null,_=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,It=null,dt=null;y.depth&&(dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=y.stencil?yi:hi,It=y.stencil?Ls:ni);let Vt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Vt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new Tn(h.textureWidth,h.textureHeight,{format:si,type:gn,depthTexture:new Bi(h.textureWidth,h.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Tn(f.framebufferWidth,f.framebufferHeight,{format:si,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(j){for(let ct=0;ct<j.removed.length;ct++){let Mt=j.removed[ct],It=b.indexOf(Mt);It>=0&&(b[It]=null,S[It].disconnect(Mt))}for(let ct=0;ct<j.added.length;ct++){let Mt=j.added[ct],It=b.indexOf(Mt);if(It===-1){for(let Vt=0;Vt<S.length;Vt++)if(Vt>=b.length){b.push(Mt),It=Vt;break}else if(b[Vt]===null){b[Vt]=Mt,It=Vt;break}if(It===-1)break}let dt=S[It];dt&&dt.connect(Mt)}}function U(j,ct){ct===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ct.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ct=j.near,Mt=j.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),R.near=P.near=T.near=ct,R.far=P.far=T.far=Mt,(N!==R.near||D!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,D=R.far),R.layers.mask=j.layers.mask|6,T.layers.mask=R.layers.mask&-5,P.layers.mask=R.layers.mask&-3;let It=j.parent,dt=R.cameras;U(R,It);for(let Vt=0;Vt<dt.length;Vt++)U(dt[Vt],It);R.projectionMatrix.copy(T.projectionMatrix),R.projectionMatrixInverse.copy(T.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),K(j,R,It)};function K(j,ct,Mt){Mt===null?j.matrix.copy(ct.matrixWorld):(j.matrix.copy(Mt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ct.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ct.projectionMatrix),j.projectionMatrixInverse.copy(ct.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=sl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(j){return g[j]};let rt=null;function nt(j,ct){if(u=ct.getViewerPose(c||o),p=ct,u!==null){let Mt=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let It=!1;Mt.length!==R.cameras.length&&(R.cameras.length=0,It=!0);for(let Ot=0;Ot<Mt.length;Ot++){let oe=Mt[Ot],xe=null;if(f!==null)xe=f.getViewport(oe);else{let Ve=d.getViewSubImage(h,oe);xe=Ve.viewport,Ot===0&&(t.setRenderTargetTextures(_,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(_))}let Zt=B[Ot];Zt===void 0&&(Zt=new en,Zt.layers.enable(Ot),Zt.viewport=new le,B[Ot]=Zt),Zt.matrix.fromArray(oe.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(oe.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(xe.x,xe.y,xe.width,xe.height),Ot===0&&(R.matrix.copy(Zt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),It===!0&&R.cameras.push(Zt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Ot=d.getDepthInformation(Mt[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(dt&&dt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Ot=0;Ot<Mt.length;Ot++){let oe=Mt[Ot].camera;if(oe){let xe=g[oe];xe||(xe=new fo,g[oe]=xe);let Zt=d.getCameraImage(oe);xe.sourceTexture=Zt}}}}for(let Mt=0;Mt<S.length;Mt++){let It=b[Mt],dt=S[Mt];It!==null&&dt!==void 0&&dt.update(It,ct,c||o)}rt&&rt(j,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),p=null}let wt=new Wm;wt.setAnimationLoop(nt),this.setAnimationLoop=function(j){rt=j},this.dispose=function(){}}},VM=new te,tg=new Gt;tg.set(-1,0,0,0,1,0,0,0,1);function GM(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Vh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ke&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ke&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(VM.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(tg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ke&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function HM(i,t,e,n){let s={},r={};function o(y,M){let _=M.program;n.uniformBlockBinding(y,_,s[y.id])}function a(y,M){let _=s[y.id];_===void 0&&(p(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(y,S);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=i.createBuffer(),_=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],_=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,x=_.length;b<x;b++){let w=_[b];if(Array.isArray(w))for(let I=0,T=w.length;I<T;I++)u(w[I],b,I,S);else u(w,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,M,_,S){if(h(y,M,_,S)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let I=0;I<x.length;I++){let T=x[I],P=v(T,!0);d(T,y.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function d(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function h(y,M,_,S){let b=y.value,x=M+"_"+_;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let w=S[x],I=!1;for(let T=0;T<b.length;T++)f(b[T],w,T)===!0&&(I=!0);return I}return f(b,S,x)}function f(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let S=M[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let M=y.uniforms,_=0,S=16;for(let x=0,w=M.length;x<w;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,P=I.length;T<P;T++){let B=I[T],R=Array.isArray(B.value)?B.value:[B.value],N=Array.isArray(M[x])||Array.isArray(B.value),D=_;for(let V=0,G=R.length;V<G;V++){let U=R[V],K=v(U,N),rt=_%S,nt=rt%K.boundary,wt=rt+nt;_+=nt,wt!==0&&S-wt<K.storage&&(_+=S-wt),V===0&&(D=_),_+=K.storage}let O=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new O((_-D)/Float32Array.BYTES_PER_ELEMENT),B.__offset=D}}let b=_%S;return b>0&&(_+=S-b),y.__size=_,y.__cache={},this}function v(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var WM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function qM(){return vi===null&&(vi=new al(WM,16,16,ls,ii),vi.name="DFG_LUT",vi.minFilter=Ye,vi.magFilter=Ye,vi.wrapS=ui,vi.wrapT=ui,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var fc=class{constructor(t={}){let{canvas:e=mm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=f,m=new Set([Il,Cl,Rl]),g=new Set([gn,ni,br,Ls,Al,El]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,x=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,B=null,R=null,N=null,D=null;this._outputColorSpace=qe;let O=0,V=0,G=null,U=-1,K=null,rt=new le,nt=new le,wt=null,j=new Tt(0),ct=0,Mt=e.width,It=e.height,dt=1,Vt=null,ge=null,Ot=new le(0,0,Mt,It),oe=new le(0,0,Mt,It),xe=!1,Zt=new ns,Ve=new ll,we=!1,In=!1,ye=new te,Xn=new F,Ge=new le,Mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pn=!1;function Ln(){return G===null?dt:1}let W=n;function Nn(E,z){return e.getContext(E,z)}let ve,_e,pt,Le,Bt,Ht,L,A,q,ot,it,ht,mt,Q,tt,ft,Et,k,J,at,ut,yt,vt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),W===null){let z="webgl2";if(W=Nn(z,E),W===null)throw Nn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(E){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),kt("WebGLRenderer: "+E.message),E}function Dt(){ve=new n1(W),ve.init(),ut=new FM(W,ve),_e=new q_(W,ve,t,ut),pt=new DM(W,ve),_e.reversedDepthBuffer&&h&&pt.buffers.depth.setReversed(!0),R=W.createFramebuffer(),N=W.createFramebuffer(),D=W.createFramebuffer(),Le=new r1(W),Bt=new bM,Ht=new kM(W,ve,pt,Bt,_e,ut,Le),L=new e1(T),A=new sy(W),yt=new H_(W,A),q=new i1(W,A,Le,yt),ot=new a1(W,q,A,yt,Le),k=new o1(W,_e,Ht),tt=new X_(Bt),it=new MM(T,L,ve,_e,yt,tt),ht=new GM(T,Bt),mt=new wM,Q=new IM(ve),Et=new G_(T,L,pt,ot,p,l),ft=new BM(T,ot,_e),vt=new HM(W,Le,_e,pt),J=new W_(W,ve,Le),at=new s1(W,ve,Le),Le.programs=it.programs,T.capabilities=_e,T.extensions=ve,T.properties=Bt,T.renderLists=mt,T.shadowMap=ft,T.state=pt,T.info=Le}v!==gn&&(I=new c1(v,e.width,e.height,a,s,r));let lt=new ed(T,W);this.xr=lt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=ve.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ve.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(E){E===void 0||E===dt||(dt=E,this.setSize(Mt,It,!1))},this.getSize=function(E){return E.set(Mt,It)},this.setSize=function(E,z,Z=!0){if(lt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=E,It=z,e.width=Math.floor(E*dt),e.height=Math.floor(z*dt),Z===!0&&(e.style.width=E+"px",e.style.height=z+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Mt*dt,It*dt).floor()},this.setDrawingBufferSize=function(E,z,Z){Mt=E,It=z,dt=Z,e.width=Math.floor(E*Z),e.height=Math.floor(z*Z),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(v===gn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(rt)},this.getViewport=function(E){return E.copy(Ot)},this.setViewport=function(E,z,Z,X){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,z,Z,X),pt.viewport(rt.copy(Ot).multiplyScalar(Ln()).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,z,Z,X){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,z,Z,X),pt.scissor(nt.copy(oe).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(E){pt.setScissorTest(xe=E)},this.setOpaqueSort=function(E){Vt=E},this.setTransparentSort=function(E){ge=E},this.getClearColor=function(E){return E.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,Z=!0){let X=0;if(E){let Y=!1;if(G!==null){let gt=G.texture.format;Y=m.has(gt)}if(Y){let gt=G.texture.type,Rt=g.has(gt),xt=Et.getClearColor(),St=Et.getClearAlpha(),Nt=xt.r,Ft=xt.g,jt=xt.b;Rt?(y[0]=Nt,y[1]=Ft,y[2]=jt,y[3]=St,W.clearBufferuiv(W.COLOR,0,y)):(M[0]=Nt,M[1]=Ft,M[2]=jt,M[3]=St,W.clearBufferiv(W.COLOR,0,M))}else X|=W.COLOR_BUFFER_BIT}z&&(X|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&W.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),I!==null&&I.dispose(),Et.dispose(),mt.dispose(),Q.dispose(),Ht.dispose(),Bt.dispose(),L.dispose(),ot.dispose(),q.dispose(),yt.dispose(),vt.dispose(),it.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Qd),lt.removeEventListener("sessionend",tf),ms.stop()};function Wt(E){E.preventDefault(),Uh("WebGLRenderer: Context Lost."),P=!0}function Lt(){Uh("WebGLRenderer: Context Restored."),P=!1;let E=Le.autoReset,z=ft.enabled,Z=ft.autoUpdate,X=ft.needsUpdate,Y=ft.type;Dt(),Le.autoReset=E,ft.enabled=z,ft.autoUpdate=Z,ft.needsUpdate=X,ft.type=Y}function _t(E){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function qt(E){let z=E.target;z.removeEventListener("dispose",qt),Ee(z)}function Ee(E){Yn(E),Bt.remove(E)}function Yn(E){let z=Bt.get(E).programs;z!==void 0&&(z.forEach(function(Z){it.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Z,X,Y,gt){z===null&&(z=Mn);let Rt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,xt=u0(E,z,Z,X,Y);pt.setMaterial(X,Rt);let St=Z.index,Nt=1;if(X.wireframe===!0){if(St=q.getWireframeAttribute(Z),St===void 0)return;Nt=2}let Ft=Z.drawRange,jt=Z.attributes.position,Pt=Ft.start*Nt,Kt=(Ft.start+Ft.count)*Nt;gt!==null&&(Pt=Math.max(Pt,gt.start*Nt),Kt=Math.min(Kt,(gt.start+gt.count)*Nt)),St!==null?(Pt=Math.max(Pt,0),Kt=Math.min(Kt,St.count)):jt!=null&&(Pt=Math.max(Pt,0),Kt=Math.min(Kt,jt.count));let Te=Kt-Pt;if(Te<0||Te===1/0)return;yt.setup(Y,X,xt,Z,St);let he,ue=J;if(St!==null&&(he=A.get(St),ue=at,ue.setIndex(he)),Y.isMesh)X.wireframe===!0?(pt.setLineWidth(X.wireframeLinewidth*Ln()),ue.setMode(W.LINES)):ue.setMode(W.TRIANGLES);else if(Y.isLine){let Ze=X.linewidth;Ze===void 0&&(Ze=1),pt.setLineWidth(Ze*Ln()),Y.isLineSegments?ue.setMode(W.LINES):Y.isLineLoop?ue.setMode(W.LINE_LOOP):ue.setMode(W.LINE_STRIP)}else Y.isPoints?ue.setMode(W.POINTS):Y.isSprite&&ue.setMode(W.TRIANGLES);if(Y.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))ue.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ze=Y._multiDrawStarts,Ct=Y._multiDrawCounts,on=Y._multiDrawCount,ie=St?A.get(St).bytesPerElement:1,gs=Bt.get(X).currentProgram.getUniforms();for(let je=0;je<on;je++)gs.setValue(W,"_gl_DrawID",je),ue.render(Ze[je]/ie,Ct[je])}else if(Y.isInstancedMesh)ue.renderInstances(Pt,Te,Y.count);else if(Z.isInstancedBufferGeometry){let Ze=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ct=Math.min(Z.instanceCount,Ze);ue.renderInstances(Pt,Te,Ct)}else ue.render(Pt,Te)};function Jd(E,z,Z,X){B!==null&&E.isNodeMaterial&&B.setObject(X,E),we===!0&&tt.setState(E,Z,!1),E.transparent===!0&&E.side===Ie&&E.forceSinglePass===!1?(E.side=Ke,E.needsUpdate=!0,zr(E,z,X),E.side=gi,E.needsUpdate=!0,zr(E,z,X),E.side=Ie):zr(E,z,X)}this.compile=function(E,z,Z=null){Z===null&&(Z=E),B!==null&&B.renderStart(E,z,Z),b=Q.get(Z),b.init(z),w.push(b),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),E!==Z&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),In=this.localClippingEnabled,we=tt.init(this.clippingPlanes,In),we===!0&&tt.setGlobalState(this.clippingPlanes,z),B!==null&&ft.render(b.state.shadowsArray,Z,z);let X=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let gt=Y.material;if(gt)if(Array.isArray(gt))for(let Rt=0;Rt<gt.length;Rt++){let xt=gt[Rt];Jd(xt,Z,z,Y),X.add(xt)}else Jd(gt,Z,z,Y),X.add(gt)}),b=w.pop(),B!==null&&B.renderEnd(),X},this.compileAsync=function(E,z,Z=null){let X=this.compile(E,z,Z);return new Promise(Y=>{function gt(){if(X.forEach(function(Rt){let St=Bt.get(Rt).currentProgram;(St===void 0||St.isReady())&&X.delete(Rt)}),X.size===0){Y(E);return}setTimeout(gt,10)}ve.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Yc=null;function l0(E){Yc&&Yc(E)}function Qd(){ms.stop()}function tf(){ms.start()}let ms=new Wm;ms.setAnimationLoop(l0),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(E){Yc=E,lt.setAnimationLoop(E),E===null?ms.stop():ms.start()},lt.addEventListener("sessionstart",Qd),lt.addEventListener("sessionend",tf),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;B!==null&&B.renderStart(E,z);let Z=lt.enabled===!0&&lt.isPresenting===!0,X=I!==null&&(G===null||Z)&&I.begin(T,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(z),z=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,z,G),b=Q.get(E,w.length),b.init(z),b.state.textureUnits=Ht.getTextureUnits(),w.push(b),ye.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ve.setFromArrayCamera(z):Zt.setFromProjectionMatrix(ye,kn,z.reversedDepth),In=this.localClippingEnabled,we=tt.init(this.clippingPlanes,In),S=mt.get(E,x.length),S.init(),x.push(S),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Rt=T.xr.getDepthSensingMesh();Rt!==null&&Kc(Rt,z,-1/0,T.sortObjects)}Kc(E,z,0,T.sortObjects),S.finish(),B!==null&&B.updateLights(b.state.lightsArray),T.sortObjects===!0&&S.sort(Vt,ge),Pn=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Pn&&Et.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),we===!0&&tt.beginShadows();let Y=b.state.shadowsArray;if(ft.render(Y,E,z),we===!0&&tt.endShadows(),(X&&I.hasRenderPass())===!1){let Rt=S.opaque,xt=S.transmissive;if(b.setupLights(),z.isArrayCamera){let St=z.cameras;if(xt.length>0)for(let Nt=0,Ft=St.length;Nt<Ft;Nt++){let jt=St[Nt];nf(Rt,xt,E,jt)}Pn&&Et.render(E);for(let Nt=0,Ft=St.length;Nt<Ft;Nt++){let jt=St[Nt];ef(S,E,jt,jt.viewport)}}else xt.length>0&&nf(Rt,xt,E,z),Pn&&Et.render(E),ef(S,E,z)}G!==null&&V===0&&(Ht.updateMultisampleRenderTarget(G),Ht.updateRenderTargetMipmap(G)),X&&I.end(T),E.isScene===!0&&E.onAfterRender(T,E,z),yt.resetDefaultState(),U=-1,K=null,w.pop(),w.length>0?(b=w[w.length-1],Ht.setTextureUnits(b.state.textureUnits),we===!0&&tt.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,B!==null&&B.renderEnd()};function Kc(E,z,Z,X){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Rt=z.isArrayCamera?Ve:Zt;if(!E.frustumCulled||E.intersectsFrustum(Rt)){X&&Ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ye);let xt=ot.update(E),St=E.material;St.visible&&S.push(E,xt,St,Z,Ge.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Rt=z.isArrayCamera?Ve:Zt;if(!E.frustumCulled||E.intersectsFrustum(Rt)){let xt=ot.update(E),St=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ge.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ge.copy(xt.boundingSphere.center)),Ge.applyMatrix4(E.matrixWorld).applyMatrix4(ye)),Array.isArray(St)){let Nt=xt.groups;for(let Ft=0,jt=Nt.length;Ft<jt;Ft++){let Pt=Nt[Ft],Kt=St[Pt.materialIndex];Kt&&Kt.visible&&S.push(E,xt,Kt,Z,Ge.z,Pt,z)}}else St.visible&&S.push(E,xt,St,Z,Ge.z,null,z)}}}let gt=E.children;for(let Rt=0,xt=gt.length;Rt<xt;Rt++)Kc(gt[Rt],z,Z,X)}function ef(E,z,Z,X){let{opaque:Y,transmissive:gt,transparent:Rt}=E;b.setupLightsView(Z),we===!0&&tt.setGlobalState(T.clippingPlanes,Z),X&&pt.viewport(rt.copy(X)),Y.length>0&&aa(Y,z,Z),gt.length>0&&aa(gt,z,Z),Rt.length>0&&aa(Rt,z,Z),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function nf(E,z,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let Pt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Tn(1,1,{generateMipmaps:!0,type:Pt?ii:gn,minFilter:ki,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let gt=b.state.transmissionRenderTarget[X.id],Rt=X.viewport||rt;gt.setSize(Rt.z*T.transmissionResolutionScale,Rt.w*T.transmissionResolutionScale);let xt=T.getRenderTarget(),St=T.getActiveCubeFace(),Nt=T.getActiveMipmapLevel();T.setRenderTarget(gt),T.getClearColor(j),ct=T.getClearAlpha(),ct<1&&T.setClearColor(16777215,.5),T.clear(),Pn&&Et.render(Z);let Ft=T.toneMapping;T.toneMapping=xi;let jt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),we===!0&&tt.setGlobalState(T.clippingPlanes,X),aa(E,Z,X),Ht.updateMultisampleRenderTarget(gt),Ht.updateRenderTargetMipmap(gt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Kt=0,Te=z.length;Kt<Te;Kt++){let he=z[Kt],{object:ue,geometry:Ze,material:Ct,group:on}=he;if(Ct.side===Ie&&ue.layers.test(X.layers)){let ie=Ct.side;Ct.side=Ke,Ct.needsUpdate=!0,sf(ue,Z,X,Ze,Ct,on),Ct.side=ie,Ct.needsUpdate=!0,Pt=!0}}Pt===!0&&(Ht.updateMultisampleRenderTarget(gt),Ht.updateRenderTargetMipmap(gt))}T.setRenderTarget(xt,St,Nt),T.setClearColor(j,ct),jt!==void 0&&(X.viewport=jt),T.toneMapping=Ft}function aa(E,z,Z){let X=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,gt=E.length;Y<gt;Y++){let Rt=E[Y],{object:xt,geometry:St,group:Nt}=Rt,Ft=Rt.material;Ft.allowOverride===!0&&X!==null&&(Ft=X),xt.layers.test(Z.layers)&&sf(xt,z,Z,St,Ft,Nt)}}function sf(E,z,Z,X,Y,gt){B!==null&&Y.isNodeMaterial&&B.setObject(E,Y),E.onBeforeRender(T,z,Z,X,Y,gt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(T,z,Z,X,E,gt),Y.transparent===!0&&Y.side===Ie&&Y.forceSinglePass===!1?(Y.side=Ke,Y.needsUpdate=!0,T.renderBufferDirect(Z,z,X,Y,E,gt),Y.side=gi,Y.needsUpdate=!0,T.renderBufferDirect(Z,z,X,Y,E,gt),Y.side=Ie):T.renderBufferDirect(Z,z,X,Y,E,gt),E.onAfterRender(T,z,Z,X,Y,gt)}function rf(E){let z=0;for(let Z of E)Z.texture!==null&&z++;return z}function zr(E,z,Z){z.isScene!==!0&&(z=Mn);let X=Bt.get(E),Y=b.state.lights,gt=b.state.shadowsArray,Rt=Y.state.version,xt=it.getParameters(E,Y.state,gt,z,Z,b.state.lightProbeGridArray),St=it.getProgramCacheKey(xt),Nt=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let Ft=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=L.get(E.envMap||X.environment,Ft),X.envMapRotation=X.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",qt),Nt=new Map,X.programs=Nt,X.programVariants=new Map);let jt=Nt.get(St);if(jt!==void 0){if(X.currentProgram===jt&&X.lightsStateVersion===Rt)return af(E,xt),jt}else xt.uniforms=it.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,Z,xt),E.onBeforeCompile(xt,T),jt=it.acquireProgram(xt,St),Nt.set(St,jt),X.uniforms=xt.uniforms;let Pt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pt.clippingPlanes=tt.uniform),af(E,xt),X.needsLights=d0(E),X.lightsStateVersion=Rt,X.needsLights&&(Pt.ambientLightColor.value=Y.state.ambient,Pt.sunLights.value=Y.state.sun,Pt.sunLightShadows.value=Y.state.sunShadow,Pt.directionalLights.value=Y.state.directional,Pt.directionalLightShadows.value=Y.state.directionalShadow,Pt.spotLights.value=Y.state.spot,Pt.spotLightShadows.value=Y.state.spotShadow,Pt.rectAreaLights.value=Y.state.rectArea,Pt.ltc_1.value=Y.state.rectAreaLTC1,Pt.ltc_2.value=Y.state.rectAreaLTC2,Pt.pointLights.value=Y.state.point,Pt.pointLightShadows.value=Y.state.pointShadow,Pt.hemisphereLights.value=Y.state.hemi,Pt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Pt.sunShadowCascade.value=Y.state.sunShadowCascade,Pt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Pt.spotLightMatrix.value=Y.state.spotLightMatrix,Pt.spotLightMap.value=Y.state.spotLightMap,Pt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=rf(b.state.lightProbeGridArray),X.currentProgram=jt,X.uniformsList=null,jt}function c0(E,z,Z,X,Y){let gt=Bt.get(E),Rt=gt.currentProgram.id+","+X+","+Y,xt=gt.programVariants.get(Rt);return xt===void 0?(xt=zr(E,z,Z),gt.programVariants.set(Rt,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=X,gt.toneMapping=Y),xt}function of(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Sr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function af(E,z){let Z=Bt.get(E);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function u0(E,z,Z,X,Y){z.isScene!==!0&&(z=Mn),Ht.resetTextureUnits();let gt=z.fog,Rt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,xt=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Jt.workingColorSpace,St=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Nt=L.get(X.envMap||Rt,St),Ft=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,jt=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!Z.morphAttributes.position,Kt=!!Z.morphAttributes.normal,Te=!!Z.morphAttributes.color,he=xi;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(he=T.toneMapping);let ue=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ze=ue!==void 0?ue.length:0,Ct=Bt.get(X),on=b.state.lights;if(we===!0&&(In===!0||E!==K)){let fe=E===K&&X.id===U;tt.setState(X,E,fe)}let ie=!1,gs=!1;X.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==on.state.version||Y.isBatchedMesh&&Ct.batching===!1||!Y.isBatchedMesh&&Ct.batching===!0||Y.isBatchedMesh&&Ct.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ct.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ct.instancing===!1||!Y.isInstancedMesh&&Ct.instancing===!0||Y.isSkinnedMesh&&Ct.skinning===!1||!Y.isSkinnedMesh&&Ct.skinning===!0||Y.isInstancedMesh&&Ct.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ct.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ct.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ct.instancingMorph===!1&&Y.morphTexture!==null||Ct.envMap!==Nt||X.fog===!0&&Ct.fog!==gt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==tt.numPlanes||Ct.numIntersection!==tt.numIntersection)||Ct.vertexAlphas!==Ft||Ct.vertexTangents!==jt||Ct.morphTargets!==Pt||Ct.morphNormals!==Kt||Ct.morphColors!==Te||Ct.morphTargetsCount!==Ze||Ct.numLightProbeGrids!==rf(b.state.lightProbeGridArray)?ie=!0:(Ct.outputColorSpace!==xt||Ct.toneMapping!==he)&&(gs=!0):(ie=!0,Ct.__version=X.version);let je=Ct.currentProgram;(ie===!0||gs===!0)&&(je=gs===!0?c0(X,z,Y,xt,he):zr(X,z,Y),B&&X.isNodeMaterial&&B.onUpdateProgram(X,je,Ct));let la=!1,Yi=!1,xs=!1,ne=je.getUniforms(),Fe=Ct.uniforms;if(pt.useProgram(je.program)&&(la=!0,Yi=!0,xs=!0),X.id!==U&&(U=X.id,Yi=!0),la||K!==E){pt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ne.setValue(W,"projectionMatrix",E.projectionMatrix),ne.setValue(W,"viewMatrix",E.matrixWorldInverse);let Ne=ne.map.cameraPosition;Ne!==void 0&&Ne.setValue(W,Xn.setFromMatrixPosition(E.matrixWorld)),_e.logarithmicDepthBuffer&&ne.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ne.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,Yi=!0,xs=!0)}if(Ct.needsLights&&(on.state.sunShadowMap.length>0&&ne.setValue(W,"sunShadowMap",on.state.sunShadowMap,Ht),on.state.directionalShadowMap.length>0&&ne.setValue(W,"directionalShadowMap",on.state.directionalShadowMap,Ht),on.state.spotShadowMap.length>0&&ne.setValue(W,"spotShadowMap",on.state.spotShadowMap,Ht),on.state.pointShadowMap.length>0&&ne.setValue(W,"pointShadowMap",on.state.pointShadowMap,Ht)),Y.isSkinnedMesh){ne.setOptional(W,Y,"bindMatrix"),ne.setOptional(W,Y,"bindMatrixInverse");let fe=Y.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),ne.setValue(W,"boneTexture",fe.boneTexture,Ht))}Y.isBatchedMesh&&(ne.setOptional(W,Y,"batchingTexture"),ne.setValue(W,"batchingTexture",Y._matricesTexture,Ht),ne.setOptional(W,Y,"batchingIdTexture"),ne.setValue(W,"batchingIdTexture",Y._indirectTexture,Ht),ne.setOptional(W,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ne.setValue(W,"batchingColorTexture",Y._colorsTexture,Ht));let Kn=Z.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&k.update(Y,Z,je),(Yi||Ct.receiveShadow!==Y.receiveShadow)&&(Ct.receiveShadow=Y.receiveShadow,ne.setValue(W,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(Fe.envMapIntensity.value=z.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=qM()),Yi){if(ne.setValue(W,"toneMappingExposure",T.toneMappingExposure),Ct.needsLights&&h0(Fe,xs),gt&&X.fog===!0&&ht.refreshFogUniforms(Fe,gt),ht.refreshMaterialUniforms(Fe,X,dt,It,b.state.transmissionRenderTarget[E.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let fe=_,Ne=0;for(let ai of b.state.lightProbeGridArray)ai.texture!==null&&(fe.textures[Ne]=ai.texture,fe.min[Ne]=ai.boundingBox.min,fe.max[Ne]=ai.boundingBox.max,fe.resolution[Ne]=ai.resolution,fe.intensity[Ne]=ai.intensity,Ne++);for(let ai in fe)fe[ai].length=Ne;Fe.probesSH.value=fe.textures,Fe.probesMin.value=fe.min,Fe.probesMax.value=fe.max,Fe.probesResolution.value=fe.resolution,Fe.probesIntensity.value=fe.intensity}Sr.upload(W,of(Ct),Fe,Ht)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Sr.upload(W,of(Ct),Fe,Ht),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ne.setValue(W,"center",Y.center),ne.setValue(W,"modelViewMatrix",Y.modelViewMatrix),ne.setValue(W,"normalMatrix",Y.normalMatrix),ne.setValue(W,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let fe=X.uniformsGroups;for(let Ne=0,ai=fe.length;Ne<ai;Ne++){let cf=fe[Ne];vt.update(cf,je),vt.bind(cf,je)}}return je}function h0(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function d0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,z,Z){let X=Bt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Bt.get(E.texture).__webglTexture=z,Bt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let Z=Bt.get(E);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,Z=0){G=E,O=z,V=Z;let X=null,Y=!1,gt=!1;if(E){let xt=Bt.get(E);if(xt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(W.FRAMEBUFFER,xt.__webglFramebuffer),rt.copy(E.viewport),nt.copy(E.scissor),wt=E.scissorTest,pt.viewport(rt),pt.scissor(nt),pt.setScissorTest(wt),U=-1;return}else if(xt.__webglFramebuffer===void 0)Ht.setupRenderTarget(E);else if(xt.__hasExternalTextures)Ht.rebindTextures(E,Bt.get(E.texture).__webglTexture,Bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ft=E.depthTexture;if(xt.__boundDepthTexture!==Ft){if(Ft!==null&&Bt.has(Ft)&&(E.width!==Ft.image.width||E.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(E)}}let St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(gt=!0);let Nt=Bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[z])?X=Nt[z][Z]:X=Nt[z],Y=!0):E.samples>0&&Ht.useMultisampledRTT(E)===!1?X=Bt.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?X=Nt[Z]:X=Nt,rt.copy(E.viewport),nt.copy(E.scissor),wt=E.scissorTest}else rt.copy(Ot).multiplyScalar(dt).round(),nt.copy(oe).multiplyScalar(dt).round(),wt=xe;if(Z!==0&&(X=R),pt.bindFramebuffer(W.FRAMEBUFFER,X)&&pt.drawBuffers(E,X),pt.viewport(rt),pt.scissor(nt),pt.setScissorTest(wt),Y){let xt=Bt.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+z,xt.__webglTexture,Z)}else if(gt){let xt=z;for(let St=0;St<E.textures.length;St++){let Nt=Bt.get(E.textures[St]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+St,Nt.__webglTexture,Z,xt)}}else if(E!==null&&Z!==0){let xt=Bt.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xt.__webglTexture,Z)}U=-1};function lf(E){let z=Bt.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=_e.textureFormatReadable(E.format),z.__typeReadable=_e.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,Z,X,Y,gt,Rt,xt=0){if(!(E&&E.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt]),Array.isArray(St)&&(St=St[0]),St){let Nt=pt.getBoundFramebuffer(W.READ_FRAMEBUFFER);pt.bindFramebuffer(W.READ_FRAMEBUFFER,St);try{let Ft=E.textures[xt],jt=Ft.format,Pt=Ft.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+xt);let Kt=lf(Ft);if(Kt.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-X&&Z>=0&&Z<=E.height-Y&&W.readPixels(z,Z,X,Y,ut.convert(jt),ut.convert(Pt),gt)}finally{pt.bindFramebuffer(W.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,z,Z,X,Y,gt,Rt,xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt]),Array.isArray(St)&&(St=St[0]),St)if(z>=0&&z<=E.width-X&&Z>=0&&Z<=E.height-Y){let Nt=pt.getBoundFramebuffer(W.READ_FRAMEBUFFER);pt.bindFramebuffer(W.READ_FRAMEBUFFER,St);let Ft=E.textures[xt],jt=Ft.format,Pt=Ft.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+xt);let Kt=lf(Ft);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Te),W.bufferData(W.PIXEL_PACK_BUFFER,gt.byteLength,W.STREAM_READ),W.readPixels(z,Z,X,Y,ut.convert(jt),ut.convert(Pt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(W.READ_FRAMEBUFFER,Nt);let he=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await xm(W,he,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Te),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,gt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Te),W.deleteSync(he),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,Z=0){let X=Math.pow(2,-Z),Y=Math.floor(E.image.width*X),gt=Math.floor(E.image.height*X),Rt=z!==null?z.x:0,xt=z!==null?z.y:0;Ht.setTexture2D(E,0),pt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,Z,0,0,Rt,xt,Y,gt),pt.unbindTexture()},this.copyTextureToTexture=function(E,z,Z=null,X=null,Y=0,gt=0){let Rt,xt,St,Nt,Ft,jt,Pt,Kt,Te,he=E.isCompressedTexture?E.mipmaps[gt]:E.image;if(Z!==null)Rt=Z.max.x-Z.min.x,xt=Z.max.y-Z.min.y,St=Z.isBox3?Z.max.z-Z.min.z:1,Nt=Z.min.x,Ft=Z.min.y,jt=Z.isBox3?Z.min.z:0;else{let ne=Math.pow(2,-Y);Rt=Math.floor(E.width*ne),xt=Math.floor(E.height*ne),E.isDataArrayTexture?St=he.depth:E.isData3DTexture?St=Math.floor(he.depth*ne):St=1,Nt=0,Ft=0,jt=0}X!==null?(Pt=X.x,Kt=X.y,Te=X.z):(Pt=0,Kt=0,Te=0);let ue=ut.convert(z.format),Ze=ut.convert(z.type),Ct;z.isData3DTexture?(Ht.setTexture3D(z,0),Ct=W.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ht.setTexture2DArray(z,0),Ct=W.TEXTURE_2D_ARRAY):(Ht.setTexture2D(z,0),Ct=W.TEXTURE_2D),pt.activeTexture(W.TEXTURE0),pt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,z.flipY),pt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),pt.pixelStorei(W.UNPACK_ALIGNMENT,z.unpackAlignment);let on=pt.getParameter(W.UNPACK_ROW_LENGTH),ie=pt.getParameter(W.UNPACK_IMAGE_HEIGHT),gs=pt.getParameter(W.UNPACK_SKIP_PIXELS),je=pt.getParameter(W.UNPACK_SKIP_ROWS),la=pt.getParameter(W.UNPACK_SKIP_IMAGES);pt.pixelStorei(W.UNPACK_ROW_LENGTH,he.width),pt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,he.height),pt.pixelStorei(W.UNPACK_SKIP_PIXELS,Nt),pt.pixelStorei(W.UNPACK_SKIP_ROWS,Ft),pt.pixelStorei(W.UNPACK_SKIP_IMAGES,jt);let Yi=E.isDataArrayTexture||E.isData3DTexture,xs=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let ne=Bt.get(E),Fe=Bt.get(z),Kn=Bt.get(ne.__renderTarget),fe=Bt.get(Fe.__renderTarget);pt.bindFramebuffer(W.READ_FRAMEBUFFER,Kn.__webglFramebuffer),pt.bindFramebuffer(W.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Ne=0;Ne<St;Ne++)Yi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.get(E).__webglTexture,Y,jt+Ne),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Bt.get(z).__webglTexture,gt,Te+Ne)),W.blitFramebuffer(Nt,Ft,Nt+Rt,Ft+xt,Pt,Kt,Pt+Rt,Kt+xt,W.DEPTH_BUFFER_BIT,W.NEAREST);pt.bindFramebuffer(W.READ_FRAMEBUFFER,null),pt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Bt.has(E)){let ne=Bt.get(E),Fe=Bt.get(z);pt.bindFramebuffer(W.READ_FRAMEBUFFER,N),pt.bindFramebuffer(W.DRAW_FRAMEBUFFER,D);for(let Kn=0;Kn<St;Kn++)Yi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ne.__webglTexture,Y,jt+Kn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ne.__webglTexture,Y),xs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Fe.__webglTexture,gt,Te+Kn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Fe.__webglTexture,gt),Y!==0?W.blitFramebuffer(Nt,Ft,Nt+Rt,Ft+xt,Pt,Kt,Pt+Rt,Kt+xt,W.COLOR_BUFFER_BIT,W.NEAREST):xs?W.copyTexSubImage3D(Ct,gt,Pt,Kt,Te+Kn,Nt,Ft,Rt,xt):W.copyTexSubImage2D(Ct,gt,Pt,Kt,Nt,Ft,Rt,xt);pt.bindFramebuffer(W.READ_FRAMEBUFFER,null),pt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else xs?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(Ct,gt,Pt,Kt,Te,Rt,xt,St,ue,Ze,he.data):z.isCompressedArrayTexture?W.compressedTexSubImage3D(Ct,gt,Pt,Kt,Te,he.width,he.height,St,ue,he.data):W.texSubImage3D(Ct,gt,Pt,Kt,Te,Rt,xt,St,ue,Ze,he):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,gt,Pt,Kt,Rt,xt,ue,Ze,he.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,gt,Pt,Kt,he.width,he.height,ue,he.data):W.texSubImage2D(W.TEXTURE_2D,gt,Pt,Kt,Rt,xt,ue,Ze,he);pt.pixelStorei(W.UNPACK_ROW_LENGTH,on),pt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ie),pt.pixelStorei(W.UNPACK_SKIP_PIXELS,gs),pt.pixelStorei(W.UNPACK_SKIP_ROWS,je),pt.pixelStorei(W.UNPACK_SKIP_IMAGES,la),gt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&W.generateMipmap(Ct),pt.unbindTexture()},this.initRenderTarget=function(E){Bt.get(E).__webglFramebuffer===void 0&&Ht.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ht.setTextureCube(E,0):E.isData3DTexture?Ht.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ht.setTexture2DArray(E,0):Ht.setTexture2D(E,0),pt.unbindTexture()},this.resetState=function(){O=0,V=0,G=null,pt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var us=class i{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new C);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new C);let n=this.elements,s=t.x,r=t.y,o=t.z;return e.x=n[0]*s+n[1]*r+n[2]*o,e.y=n[3]*s+n[4]*r+n[5]*o,e.z=n[6]*s+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new i);let n=this.elements,s=t.elements,r=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],u=n[4],d=n[5],h=n[6],f=n[7],p=n[8],v=s[0],m=s[1],g=s[2],y=s[3],M=s[4],_=s[5],S=s[6],b=s[7],x=s[8];return r[0]=o*v+a*y+l*S,r[1]=o*m+a*M+l*b,r[2]=o*g+a*_+l*x,r[3]=c*v+u*y+d*S,r[4]=c*m+u*M+d*b,r[5]=c*g+u*_+d*x,r[6]=h*v+f*y+p*S,r[7]=h*m+f*M+p*b,r[8]=h*g+f*_+p*x,e}scale(t,e){e===void 0&&(e=new i);let n=this.elements,s=e.elements;for(let r=0;r!==3;r++)s[3*r+0]=t.x*n[3*r+0],s[3*r+1]=t.y*n[3*r+1],s[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new C);let n=3,s=4,r=[],o,a;for(o=0;o<n*s;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+s*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let l=3,c=l,u,d=4,h;do{if(o=c-l,r[o+s*o]===0){for(a=o+1;a<c;a++)if(r[o+s*a]!==0){u=d;do h=d-u,r[h+s*o]+=r[h+s*a];while(--u);break}}if(r[o+s*o]!==0)for(a=o+1;a<c;a++){let f=r[o+s*a]/r[o+s*o];u=d;do h=d-u,r[h+s*a]=h<=o?0:r[h+s*a]-r[h+s*o]*f;while(--u)}}while(--l);if(e.z=r[2*s+3]/r[2*s+2],e.y=(r[1*s+3]-r[1*s+2]*e.z)/r[1*s+1],e.x=(r[0*s+3]-r[0*s+2]*e.z-r[0*s+1]*e.y)/r[0*s+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new i);let e=3,n=6,s=XM,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)s[r+n*o]=this.elements[r+3*o];s[3]=1,s[9]=0,s[15]=0,s[4]=0,s[10]=1,s[16]=0,s[5]=0,s[11]=0,s[17]=1;let a=3,l=a,c,u=n,d;do{if(r=l-a,s[r+n*r]===0){for(o=r+1;o<l;o++)if(s[r+n*o]!==0){c=u;do d=u-c,s[d+n*r]+=s[d+n*o];while(--c);break}}if(s[r+n*r]!==0)for(o=r+1;o<l;o++){let h=s[r+n*o]/s[r+n*r];c=u;do d=u-c,s[d+n*o]=d<=r?0:s[d+n*o]-s[d+n*r]*h;while(--c)}}while(--a);r=2;do{o=r-1;do{let h=s[r+n*o]/s[r+n*r];c=n;do d=n-c,s[d+n*o]=s[d+n*o]-s[d+n*r]*h;while(--c)}while(o--)}while(--r);r=2;do{let h=1/s[r+n*r];c=n;do d=n-c,s[d+n*r]=s[d+n*r]*h;while(--c)}while(r--);r=2;do{o=2;do{if(d=s[e+o+n*r],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,d)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,s=t.z,r=t.w,o=e+e,a=n+n,l=s+s,c=e*o,u=e*a,d=e*l,h=n*a,f=n*l,p=s*l,v=r*o,m=r*a,g=r*l,y=this.elements;return y[0]=1-(h+p),y[1]=u-g,y[2]=d+m,y[3]=u+g,y[4]=1-(c+p),y[5]=f-v,y[6]=d-m,y[7]=f+v,y[8]=1-(c+h),this}transpose(t){t===void 0&&(t=new i);let e=this.elements,n=t.elements,s;return n[0]=e[0],n[4]=e[4],n[8]=e[8],s=e[1],n[1]=e[3],n[3]=s,s=e[2],n[2]=e[6],n[6]=s,s=e[5],n[5]=e[7],n[7]=s,t}},XM=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],C=class i{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new i);let n=t.x,s=t.y,r=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*r-l*s,e.y=l*n-o*r,e.z=o*s-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new i(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new i(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new us([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,s=Math.sqrt(t*t+e*e+n*n);if(s>0){let r=1/s;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return s}unit(t){t===void 0&&(t=new i);let e=this.x,n=this.y,s=this.z,r=Math.sqrt(e*e+n*n+s*s);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=s*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-s)*(a-s))}distanceSquared(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-s)*(a-s)}scale(t,e){e===void 0&&(e=new i);let n=this.x,s=this.y,r=this.z;return e.x=t*n,e.y=t*s,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new i),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new i),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new i),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let s=YM,r=1/n;s.set(this.x*r,this.y*r,this.z*r);let o=KM;Math.abs(s.x)<.9?(o.set(1,0,0),s.cross(o,t)):(o.set(0,1,0),s.cross(o,t)),s.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let s=this.x,r=this.y,o=this.z;n.x=s+(t.x-s)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(eg),eg.almostEquals(t,e)}clone(){return new i(this.x,this.y,this.z)}};C.ZERO=new C(0,0,0);C.UNIT_X=new C(1,0,0);C.UNIT_Y=new C(0,1,0);C.UNIT_Z=new C(0,0,1);var YM=new C,KM=new C,eg=new C,Rn=class i{constructor(t){t===void 0&&(t={}),this.lowerBound=new C,this.upperBound=new C,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,s){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,ng),c=ng),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),s&&(r.x-=s,r.y-=s,r.z-=s,o.x+=s,o.y+=s,o.z+=s),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new i().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,s=t.lowerBound,r=t.upperBound,o=s.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=s.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,l=s.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,s=t.lowerBound,r=t.upperBound;return e.x<=s.x&&n.x>=r.x&&e.y<=s.y&&n.y>=r.y&&e.z<=s.z&&n.z>=r.z}getCorners(t,e,n,s,r,o,a,l){let c=this.lowerBound,u=this.upperBound;t.copy(c),e.set(u.x,c.y,c.z),n.set(u.x,u.y,c.z),s.set(c.x,u.y,u.z),r.set(u.x,c.y,u.z),o.set(c.x,u.y,c.z),a.set(c.x,c.y,u.z),l.copy(u)}toLocalFrame(t,e){let n=ig,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],d=n[7];this.getCorners(s,r,o,a,l,c,u,d);for(let h=0;h!==8;h++){let f=n[h];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=ig,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],d=n[7];this.getCorners(s,r,o,a,l,c,u,d);for(let h=0;h!==8;h++){let f=n[h];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,s=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*s,l=(this.upperBound.x-n.x)*s,c=(this.lowerBound.y-n.y)*r,u=(this.upperBound.y-n.y)*r,d=(this.lowerBound.z-n.z)*o,h=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,u)),Math.min(d,h)),p=Math.min(Math.min(Math.max(a,l),Math.max(c,u)),Math.max(d,h));return!(p<0||f>p)}},ng=new C,ig=[new C,new C,new C,new C,new C,new C,new C,new C],Mc=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:s}=e;if(s>n){let r=s;s=n,n=r}return this.matrix[(n*(n+1)>>1)+s-1]}set(t,e,n){let{index:s}=t,{index:r}=e;if(r>s){let o=r;r=s,s=o}this.matrix[(s*(s+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},bc=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let s=n[t].indexOf(e);return s!==-1&&n[t].splice(s,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let s=0,r=n.length;s<r;s++)n[s].call(this,t)}return this}},un=class i{constructor(t,e,n,s){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),s===void 0&&(s=1),this.x=t,this.y=e,this.z=n,this.w=s}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new C),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=$M,s=ZM;t.tangents(n,s),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new i);let n=this.x,s=this.y,r=this.z,o=this.w,a=t.x,l=t.y,c=t.z,u=t.w;return e.x=n*u+o*a+s*c-r*l,e.y=s*u+o*l+r*a-n*c,e.z=r*u+o*c+n*l-s*a,e.w=o*u-n*a-s*l-r*c,e}inverse(t){t===void 0&&(t=new i);let e=this.x,n=this.y,s=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+s*s+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new i),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new C);let n=t.x,s=t.y,r=t.z,o=this.x,a=this.y,l=this.z,c=this.w,u=c*n+a*r-l*s,d=c*s+l*n-o*r,h=c*r+o*s-a*n,f=-o*n-a*s-l*r;return e.x=u*c+f*-o+d*-l-h*-a,e.y=d*c+f*-a+h*-o-u*-l,e.z=h*c+f*-l+u*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,s,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let u=o*a+l*c;if(u>.499&&(n=2*Math.atan2(o,c),s=Math.PI/2,r=0),u<-.499&&(n=-2*Math.atan2(o,c),s=-Math.PI/2,r=0),n===void 0){let d=o*o,h=a*a,f=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*h-2*f),s=Math.asin(2*u),r=Math.atan2(2*o*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=s,t.x=r}setFromEuler(t,e,n,s){s===void 0&&(s="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),u=Math.sin(n/2);return s==="XYZ"?(this.x=l*o*a+r*c*u,this.y=r*c*a-l*o*u,this.z=r*o*u+l*c*a,this.w=r*o*a-l*c*u):s==="YXZ"?(this.x=l*o*a+r*c*u,this.y=r*c*a-l*o*u,this.z=r*o*u-l*c*a,this.w=r*o*a+l*c*u):s==="ZXY"?(this.x=l*o*a-r*c*u,this.y=r*c*a+l*o*u,this.z=r*o*u+l*c*a,this.w=r*o*a-l*c*u):s==="ZYX"?(this.x=l*o*a-r*c*u,this.y=r*c*a+l*o*u,this.z=r*o*u-l*c*a,this.w=r*o*a+l*c*u):s==="YZX"?(this.x=l*o*a+r*c*u,this.y=r*c*a+l*o*u,this.z=r*o*u-l*c*a,this.w=r*o*a-l*c*u):s==="XZY"&&(this.x=l*o*a-r*c*u,this.y=r*c*a-l*o*u,this.z=r*o*u+l*c*a,this.w=r*o*a+l*c*u),this}clone(){return new i(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new i);let s=this.x,r=this.y,o=this.z,a=this.w,l=t.x,c=t.y,u=t.z,d=t.w,h,f,p,v,m;return f=s*l+r*c+o*u+a*d,f<0&&(f=-f,l=-l,c=-c,u=-u,d=-d),1-f>1e-6?(h=Math.acos(f),p=Math.sin(h),v=Math.sin((1-e)*h)/p,m=Math.sin(e*h)/p):(v=1-e,m=e),n.x=v*s+m*l,n.y=v*r+m*c,n.z=v*o+m*u,n.w=v*a+m*d,n}integrate(t,e,n,s){s===void 0&&(s=new i);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,u=this.z,d=this.w,h=e*.5;return s.x+=h*(r*d+o*u-a*c),s.y+=h*(o*d+a*l-r*u),s.z+=h*(a*d+r*c-o*l),s.w+=h*(-r*l-o*c-a*u),s}},$M=new C,ZM=new C,jM={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},At=class i{constructor(t){t===void 0&&(t={}),this.id=i.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,s){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};At.idCounter=0;At.types=jM;var re=class i{constructor(t){t===void 0&&(t={}),this.position=new C,this.quaternion=new un,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return i.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return i.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,s){return s===void 0&&(s=new C),n.vsub(t,s),e.conjugate(sg),sg.vmult(s,s),s}static pointToWorldFrame(t,e,n,s){return s===void 0&&(s=new C),e.vmult(n,s),s.vadd(t,s),s}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new C),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,s){return s===void 0&&(s=new C),e.w*=-1,e.vmult(n,s),e.w*=-1,s}},sg=new un,Wo=class i extends At{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:s=[],axes:r,boundingSphereRadius:o}=t;super({type:At.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=s,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let s=new C;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],s),s.normalize();let u=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(s)||n[d].almostEquals(s)){u=!0;break}u||n.push(s.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let s=0;s<this.faces[t].length;s++)if(!this.vertices[this.faces[t][s]])throw new Error(`Vertex ${this.faces[t][s]} not found!`);let e=this.faceNormals[t]||new C;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let s=0;s<this.faces[t].length;s++)console.warn(`.vertices[${this.faces[t][s]}] = Vec3(${this.vertices[this.faces[t][s]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],s=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];i.computeNormal(s,r,o,e)}static computeNormal(t,e,n,s){let r=new C,o=new C;e.vsub(t,o),n.vsub(e,r),r.cross(o,s),s.isZero()||s.normalize()}clipAgainstHull(t,e,n,s,r,o,a,l,c){let u=new C,d=-1,h=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){u.copy(n.faceNormals[p]),r.vmult(u,u);let v=u.dot(o);v>h&&(h=v,d=p)}let f=[];for(let p=0;p<n.faces[d].length;p++){let v=n.vertices[n.faces[d][p]],m=new C;m.copy(v),r.vmult(m,m),s.vadd(m,m),f.push(m)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,s,r,o,a,l){let c=new C,u=new C,d=new C,h=new C,f=new C,p=new C,v=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let g=0;g!==m.uniqueAxes.length;g++){n.vmult(m.uniqueAxes[g],c);let y=m.testSepAxis(c,t,e,n,s,r);if(y===!1)return!1;y<v&&(v=y,o.copy(c))}else{let g=a?a.length:m.faces.length;for(let y=0;y<g;y++){let M=a?a[y]:y;c.copy(m.faceNormals[M]),n.vmult(c,c);let _=m.testSepAxis(c,t,e,n,s,r);if(_===!1)return!1;_<v&&(v=_,o.copy(c))}}if(t.uniqueAxes)for(let g=0;g!==t.uniqueAxes.length;g++){r.vmult(t.uniqueAxes[g],u);let y=m.testSepAxis(u,t,e,n,s,r);if(y===!1)return!1;y<v&&(v=y,o.copy(u))}else{let g=l?l.length:t.faces.length;for(let y=0;y<g;y++){let M=l?l[y]:y;u.copy(t.faceNormals[M]),r.vmult(u,u);let _=m.testSepAxis(u,t,e,n,s,r);if(_===!1)return!1;_<v&&(v=_,o.copy(u))}}for(let g=0;g!==m.uniqueEdges.length;g++){n.vmult(m.uniqueEdges[g],h);for(let y=0;y!==t.uniqueEdges.length;y++)if(r.vmult(t.uniqueEdges[y],f),h.cross(f,p),!p.almostZero()){p.normalize();let M=m.testSepAxis(p,t,e,n,s,r);if(M===!1)return!1;M<v&&(v=M,o.copy(p))}}return s.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,s,r,o){let a=this;i.project(a,t,n,s,nd),i.project(e,t,r,o,id);let l=nd[0],c=nd[1],u=id[0],d=id[1];if(l<d||u<c)return!1;let h=l-d,f=u-c;return h<f?h:f}calculateLocalInertia(t,e){let n=new C,s=new C;this.computeLocalAABB(s,n);let r=n.x-s.x,o=n.y-s.y,a=n.z-s.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],s=this.vertices[e[0]];return-n.dot(s)}clipFaceAgainstHull(t,e,n,s,r,o,a){let l=new C,c=new C,u=new C,d=new C,h=new C,f=new C,p=new C,v=new C,m=this,g=[],y=s,M=g,_=-1,S=Number.MAX_VALUE;for(let T=0;T<m.faces.length;T++){l.copy(m.faceNormals[T]),n.vmult(l,l);let P=l.dot(t);P<S&&(S=P,_=T)}if(_<0)return;let b=m.faces[_];b.connectedFaces=[];for(let T=0;T<m.faces.length;T++)for(let P=0;P<m.faces[T].length;P++)b.indexOf(m.faces[T][P])!==-1&&T!==_&&b.connectedFaces.indexOf(T)===-1&&b.connectedFaces.push(T);let x=b.length;for(let T=0;T<x;T++){let P=m.vertices[b[T]],B=m.vertices[b[(T+1)%x]];P.vsub(B,c),u.copy(c),n.vmult(u,u),e.vadd(u,u),d.copy(this.faceNormals[_]),n.vmult(d,d),e.vadd(d,d),u.cross(d,h),h.negate(h),f.copy(P),n.vmult(f,f),e.vadd(f,f);let R=b.connectedFaces[T];p.copy(this.faceNormals[R]);let N=this.getPlaneConstantOfFace(R);v.copy(p),n.vmult(v,v);let D=N-v.dot(e);for(this.clipFaceAgainstPlane(y,M,v,D);y.length;)y.shift();for(;M.length;)y.push(M.shift())}p.copy(this.faceNormals[_]);let w=this.getPlaneConstantOfFace(_);v.copy(p),n.vmult(v,v);let I=w-v.dot(e);for(let T=0;T<y.length;T++){let P=v.dot(y[T])+I;if(P<=r&&(console.log(`clamped: depth=${P} to minDist=${r}`),P=r),P<=o){let B=y[T];if(P<=1e-6){let R={point:B,normal:v,depth:P};a.push(R)}}}}clipFaceAgainstPlane(t,e,n,s){let r,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];r=n.dot(l)+s;for(let u=0;u<a;u++){if(c=t[u],o=n.dot(c)+s,r<0)if(o<0){let d=new C;d.copy(c),e.push(d)}else{let d=new C;l.lerp(c,r/(r-o),d),e.push(d)}else if(o<0){let d=new C;l.lerp(c,r/(r-o),d),e.push(d),e.push(c)}l=c,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new C);let n=this.vertices,s=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],s[r]),t.vadd(s[r],s[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let s=0;s<this.vertices.length;s++){let r=n[s];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new C);let n=this.faceNormals,s=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],s[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let s=e[n].lengthSquared();s>t&&(t=s)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,s){let r=this.vertices,o,a,l,c,u,d,h=new C;for(let f=0;f<r.length;f++){h.copy(r[f]),e.vmult(h,h),t.vadd(h,h);let p=h;(o===void 0||p.x<o)&&(o=p.x),(c===void 0||p.x>c)&&(c=p.x),(a===void 0||p.y<a)&&(a=p.y),(u===void 0||p.y>u)&&(u=p.y),(l===void 0||p.z<l)&&(l=p.z),(d===void 0||p.z>d)&&(d=p.z)}n.set(o,a,l),s.set(c,u,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new C);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,s=this.vertices;if(e){for(let r=0;r<n;r++){let o=s[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=s[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,s=this.faceNormals,r=null,o=new C;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=s[a],c=e[n[a][0]],u=new C;t.vsub(c,u);let d=l.dot(u),h=new C;o.vsub(c,h);let f=l.dot(h);if(d<0&&f>0||d>0&&f<0)return!1}return r?1:-1}static project(t,e,n,s,r){let o=t.vertices.length,a=QM,l=0,c=0,u=tb,d=t.vertices;u.setZero(),re.vectorToLocalFrame(n,s,e,a),re.pointToLocalFrame(n,s,u,u);let h=u.dot(a);c=l=d[0].dot(a);for(let f=1;f<o;f++){let p=d[f].dot(a);p>l&&(l=p),p<c&&(c=p)}if(c-=h,l-=h,c>l){let f=c;c=l,l=f}r[0]=l,r[1]=c}},nd=[],id=[],JM=new C,QM=new C,tb=new C,ld=class i extends At{constructor(t){super({type:At.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,s=C,r=[new s(-t,-e,-n),new s(t,-e,-n),new s(t,e,-n),new s(-t,e,-n),new s(-t,-e,n),new s(t,-e,n),new s(t,e,n),new s(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new s(0,0,1),new s(0,1,0),new s(1,0,0)],l=new Wo({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new C),i.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let s=t;n.x=1/12*e*(2*s.y*2*s.y+2*s.z*2*s.z),n.y=1/12*e*(2*s.x*2*s.x+2*s.z*2*s.z),n.z=1/12*e*(2*s.y*2*s.y+2*s.x*2*s.x)}getSideNormals(t,e){let n=t,s=this.halfExtents;if(n[0].set(s.x,0,0),n[1].set(0,s.y,0),n[2].set(0,0,s.z),n[3].set(-s.x,0,0),n[4].set(0,-s.y,0),n[5].set(0,0,-s.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let s=this.halfExtents,r=[[s.x,s.y,s.z],[-s.x,s.y,s.z],[-s.x,-s.y,s.z],[-s.x,-s.y,-s.z],[s.x,-s.y,-s.z],[s.x,s.y,-s.z],[-s.x,s.y,-s.z],[s.x,-s.y,s.z]];for(let o=0;o<r.length;o++)cs.set(r[o][0],r[o][1],r[o][2]),e.vmult(cs,cs),t.vadd(cs,cs),n(cs.x,cs.y,cs.z)}calculateWorldAABB(t,e,n,s){let r=this.halfExtents;Mi[0].set(r.x,r.y,r.z),Mi[1].set(-r.x,r.y,r.z),Mi[2].set(-r.x,-r.y,r.z),Mi[3].set(-r.x,-r.y,-r.z),Mi[4].set(r.x,-r.y,-r.z),Mi[5].set(r.x,r.y,-r.z),Mi[6].set(-r.x,r.y,-r.z),Mi[7].set(r.x,-r.y,r.z);let o=Mi[0];e.vmult(o,o),t.vadd(o,o),s.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=Mi[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,u=l.y,d=l.z;c>s.x&&(s.x=c),u>s.y&&(s.y=u),d>s.z&&(s.z=d),c<n.x&&(n.x=c),u<n.y&&(n.y=u),d<n.z&&(n.z=d)}}},cs=new C,Mi=[new C,new C,new C,new C,new C,new C,new C,new C],vd={DYNAMIC:1,STATIC:2,KINEMATIC:4},_d={AWAKE:0,SLEEPY:1,SLEEPING:2},Yt=class i extends bc{constructor(t){t===void 0&&(t={}),super(),this.id=i.idCounter++,this.index=-1,this.world=null,this.vlambda=new C,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new C,this.previousPosition=new C,this.interpolatedPosition=new C,this.initPosition=new C,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new C,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new C,this.force=new C;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?i.STATIC:i.DYNAMIC,typeof t.type==typeof i.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=i.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new C,this.quaternion=new un,this.initQuaternion=new un,this.previousQuaternion=new un,this.interpolatedQuaternion=new un,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new C,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new C,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new C,this.invInertia=new C,this.invInertiaWorld=new us,this.invMassSolve=0,this.invInertiaSolve=new C,this.invInertiaWorldSolve=new us,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new C(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new C(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Rn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new C,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=i.AWAKE,this.wakeUpAfterNarrowphase=!1,t===i.SLEEPING&&this.dispatchEvent(i.wakeupEvent)}sleep(){this.sleepState=i.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),s=this.sleepSpeedLimit**2;e===i.AWAKE&&n<s?(this.sleepState=i.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(i.sleepyEvent)):e===i.SLEEPY&&n>s?this.wakeUp():e===i.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(i.sleepEvent))}}updateSolveMassProperties(){this.sleepState===i.SLEEPING||this.type===i.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new C),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new C),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e}addShape(t,e,n){let s=new C,r=new un;return e&&s.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(s),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,s=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),l=o.boundingSphereRadius;a+l>s&&(s=a+l)}this.boundingRadius=s}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,s=t.length,r=eb,o=nb,a=this.quaternion,l=this.aabb,c=ib;for(let u=0;u!==s;u++){let d=t[u];a.vmult(e[u],r),r.vadd(this.position,r),a.mult(n[u],o),d.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),u===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=sb,s=rb;n.setRotationFromQuaternion(this.quaternion),n.transpose(s),n.scale(e,n),n.mmult(s,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=ab;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;let n=lb,s=cb;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,s),this.applyForce(n,s)}applyTorque(t){this.type===i.DYNAMIC&&(this.sleepState===i.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=e,s=ub;s.copy(t),s.scale(this.invMass,s),this.velocity.vadd(s,this.velocity);let r=hb;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new C),this.type!==i.DYNAMIC)return;let n=db,s=fb;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,s),this.applyImpulse(n,s)}updateMassProperties(){let t=pb;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),ld.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new C;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===i.DYNAMIC||this.type===i.KINEMATIC)||this.sleepState===i.SLEEPING)return;let s=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,u=this.invMass,d=this.invInertiaWorld,h=this.linearFactor,f=u*t;s.x+=a.x*f*h.x,s.y+=a.y*f*h.y,s.z+=a.z*f*h.z;let p=d.elements,v=this.angularFactor,m=l.x*v.x,g=l.y*v.y,y=l.z*v.z;r.x+=t*(p[0]*m+p[1]*g+p[2]*y),r.y+=t*(p[3]*m+p[4]*g+p[5]*y),r.z+=t*(p[6]*m+p[7]*g+p[8]*y),o.x+=s.x*t,o.y+=s.y*t,o.z+=s.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};Yt.idCounter=0;Yt.COLLIDE_EVENT_NAME="collide";Yt.DYNAMIC=vd.DYNAMIC;Yt.STATIC=vd.STATIC;Yt.KINEMATIC=vd.KINEMATIC;Yt.AWAKE=_d.AWAKE;Yt.SLEEPY=_d.SLEEPY;Yt.SLEEPING=_d.SLEEPING;Yt.wakeupEvent={type:"wakeup"};Yt.sleepyEvent={type:"sleepy"};Yt.sleepEvent={type:"sleep"};var eb=new C,nb=new un,ib=new Rn,sb=new us,rb=new us,ob=new us,ab=new C,lb=new C,cb=new C,ub=new C,hb=new C,db=new C,fb=new C,pb=new C,cd=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Yt.STATIC)!==0||t.sleepState===Yt.SLEEPING)&&((e.type&Yt.STATIC)!==0||e.sleepState===Yt.SLEEPING))}intersectionTest(t,e,n,s){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,s):this.doBoundingSphereBroadphase(t,e,n,s)}doBoundingSphereBroadphase(t,e,n,s){let r=mb;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),s.push(e))}doBoundingBoxBroadphase(t,e,n,s){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),s.push(e))}makePairsUnique(t,e){let n=gb,s=xb,r=yb,o=t.length;for(let a=0;a!==o;a++)s[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=s[a].id,c=r[a].id,u=l<c?`${l},${c}`:`${c},${l}`;n[u]=a,n.keys.push(u)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(s[c]),e.push(r[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new C;t.position.vsub(e.position,n);let s=t.shapes[0],r=e.shapes[0];return Math.pow(s.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},mb=new C;new C;new un;new C;var gb={keys:[]},xb=[],yb=[];new C;var nI=new C;new C;var ud=class extends cd{constructor(){super()}collisionPairs(t,e,n){let s=t.bodies,r=s.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=s[l],a=s[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let s=0;s<t.bodies.length;s++){let r=t.bodies[s];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},Cr=class{constructor(){this.rayFromWorld=new C,this.rayToWorld=new C,this.hitNormalWorld=new C,this.hitPointWorld=new C,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,s,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(s),this.shape=r,this.body=o,this.distance=a}},gg,xg,yg,vg,_g,Mg,bg,Md={CLOSEST:1,ANY:2,ALL:4};gg=At.types.SPHERE;xg=At.types.PLANE;yg=At.types.BOX;vg=At.types.CYLINDER;_g=At.types.CONVEXPOLYHEDRON;Mg=At.types.HEIGHTFIELD;bg=At.types.TRIMESH;var Hn=class i{get[gg](){return this._intersectSphere}get[xg](){return this._intersectPlane}get[yg](){return this._intersectBox}get[vg](){return this._intersectConvex}get[_g](){return this._intersectConvex}get[Mg](){return this._intersectHeightfield}get[bg](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new C),e===void 0&&(e=new C),this.from=t.clone(),this.to=e.clone(),this.direction=new C,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=i.ANY,this.result=new Cr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||i.ANY,this.result=e.result||new Cr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(rg),sd.length=0,t.broadphase.aabbQuery(t,rg,sd),this.intersectBodies(sd),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let s=vb,r=_b;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],s),s.vadd(t.position,s),this.intersectShape(l,r,s,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,s=t.length;!this.result.shouldStop&&n<s;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,s){let r=this.from;if(Db(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,s,t)}_intersectBox(t,e,n,s,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,s,r)}_intersectPlane(t,e,n,s,r){let o=this.from,a=this.to,l=this.direction,c=new C(0,0,1);e.vmult(c,c);let u=new C;o.vsub(n,u);let d=u.dot(c);a.vsub(n,u);let h=u.dot(c);if(d*h>0||o.distanceTo(a)<d)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let p=new C,v=new C,m=new C;o.vsub(n,p);let g=-c.dot(p)/f;l.scale(g,v),o.vadd(v,m),this.reportIntersection(c,m,r,s,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,s=this.to,r=this.from;e.x=Math.min(s.x,r.x),e.y=Math.min(s.y,r.y),e.z=Math.min(s.z,r.z),n.x=Math.max(s.x,r.x),n.y=Math.max(s.y,r.y),n.z=Math.max(s.z,r.z)}_intersectHeightfield(t,e,n,s,r){t.data,t.elementSize;let o=Mb;o.from.copy(this.from),o.to.copy(this.to),re.pointToLocalFrame(n,e,o.from,o.from),re.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=bb,l,c,u,d;l=c=0,u=d=t.data.length-1;let h=new Rn;o.getAABB(h),t.getIndexOfPosition(h.lowerBound.x,h.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(h.upperBound.x,h.upperBound.y,a,!0),u=Math.min(u,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<u;f++)for(let p=c;p<d;p++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,p,h),!!h.overlapsRay(o)){if(t.getConvexTrianglePillar(f,p,!1),re.pointToWorldFrame(n,e,t.pillarOffset,gc),this._intersectConvex(t.pillarConvex,e,gc,s,r,og),this.result.shouldStop)return;t.getConvexTrianglePillar(f,p,!0),re.pointToWorldFrame(n,e,t.pillarOffset,gc),this._intersectConvex(t.pillarConvex,e,gc,s,r,og)}}}_intersectSphere(t,e,n,s,r){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,u=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,h=u**2-4*c*d,f=Sb,p=wb;if(!(h<0))if(h===0)o.lerp(a,h,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,s,-1);else{let v=(-u-Math.sqrt(h))/(2*c),m=(-u+Math.sqrt(h))/(2*c);if(v>=0&&v<=1&&(o.lerp(a,v,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,s,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,s,-1))}}_intersectConvex(t,e,n,s,r,o){let a=Tb,l=ag,c=o&&o.faceList||null,u=t.faces,d=t.vertices,h=t.faceNormals,f=this.direction,p=this.from,v=this.to,m=p.distanceTo(v),g=c?c.length:u.length,y=this.result;for(let M=0;!y.shouldStop&&M<g;M++){let _=c?c[M]:M,S=u[_],b=h[_],x=e,w=n;l.copy(d[S[0]]),x.vmult(l,l),l.vadd(w,l),l.vsub(p,l),x.vmult(b,a);let I=f.dot(a);if(Math.abs(I)<this.precision)continue;let T=a.dot(l)/I;if(!(T<0)){f.scale(T,yn),yn.vadd(p,yn),oi.copy(d[S[0]]),x.vmult(oi,oi),w.vadd(oi,oi);for(let P=1;!y.shouldStop&&P<S.length-1;P++){bi.copy(d[S[P]]),Si.copy(d[S[P+1]]),x.vmult(bi,bi),x.vmult(Si,Si),w.vadd(bi,bi),w.vadd(Si,Si);let B=yn.distanceTo(p);!(i.pointInTriangle(yn,oi,bi,Si)||i.pointInTriangle(yn,bi,oi,Si))||B>m||this.reportIntersection(a,yn,r,s,_)}}}}_intersectTrimesh(t,e,n,s,r,o){let a=Rb,l=Ob,c=Bb,u=ag,d=Cb,h=Ib,f=Pb,p=Nb,v=Lb,m=t.indices;t.vertices;let g=this.from,y=this.to,M=this.direction;c.position.copy(n),c.quaternion.copy(e),re.vectorToLocalFrame(n,e,M,d),re.pointToLocalFrame(n,e,g,h),re.pointToLocalFrame(n,e,y,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,h.x*=t.scale.x,h.y*=t.scale.y,h.z*=t.scale.z,f.vsub(h,d),d.normalize();let _=h.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let S=0,b=l.length;!this.result.shouldStop&&S!==b;S++){let x=l[S];t.getNormal(x,a),t.getVertex(m[x*3],oi),oi.vsub(h,u);let w=d.dot(a),I=a.dot(u)/w;if(I<0)continue;d.scale(I,yn),yn.vadd(h,yn),t.getVertex(m[x*3+1],bi),t.getVertex(m[x*3+2],Si);let T=yn.distanceSquared(h);!(i.pointInTriangle(yn,bi,oi,Si)||i.pointInTriangle(yn,oi,bi,Si))||T>_||(re.vectorToWorldFrame(e,a,v),re.pointToWorldFrame(n,e,yn,p),this.reportIntersection(v,p,r,s,x))}l.length=0}reportIntersection(t,e,n,s,r){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case i.ALL:this.hasHit=!0,c.set(o,a,t,e,n,s,l),c.hasHit=!0,this.callback(c);break;case i.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,s,l));break;case i.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,s,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,s){s.vsub(e,Bs),n.vsub(e,zo),t.vsub(e,rd);let r=Bs.dot(Bs),o=Bs.dot(zo),a=Bs.dot(rd),l=zo.dot(zo),c=zo.dot(rd),u,d;return(u=l*a-o*c)>=0&&(d=r*c-o*a)>=0&&u+d<r*l-o*o}};Hn.CLOSEST=Md.CLOSEST;Hn.ANY=Md.ANY;Hn.ALL=Md.ALL;var rg=new Rn,sd=[],zo=new C,rd=new C,vb=new C,_b=new un,yn=new C,oi=new C,bi=new C,Si=new C;new C;new Cr;var og={faceList:[0]},gc=new C,Mb=new Hn,bb=[],Sb=new C,wb=new C,Tb=new C,Ab=new C,Eb=new C,ag=new C,Rb=new C,Cb=new C,Ib=new C,Pb=new C,Lb=new C,Nb=new C;new Rn;var Ob=[],Bb=new re,Bs=new C,xc=new C;function Db(i,t,e){e.vsub(i,Bs);let n=Bs.dot(t);return t.scale(n,xc),xc.vadd(i,xc),e.distanceTo(xc)}var Sc=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},hd=class i{constructor(t,e,n){n===void 0&&(n={}),n=Sc.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=i.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};hd.idCounter=0;var wc=class{constructor(){this.spatial=new C,this.rotational=new C}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},qo=class i{constructor(t,e,n,s){n===void 0&&(n=-1e6),s===void 0&&(s=1e6),this.id=i.idCounter++,this.minForce=n,this.maxForce=s,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new wc,this.jacobianElementB=new wc,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let s=e,r=t,o=n;this.a=4/(o*(1+4*s)),this.b=4*s/(1+4*s),this.eps=4/(o*o*r*(1+4*s))}computeB(t,e,n){let s=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-s*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.position,o=s.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.velocity,o=s.velocity,a=n.angularVelocity,l=s.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.vlambda,o=s.vlambda,a=n.wlambda,l=s.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.force,o=n.torque,a=s.force,l=s.torque,c=n.invMassSolve,u=s.invMassSolve;return r.scale(c,lg),a.scale(u,cg),n.invInertiaWorldSolve.vmult(o,ug),s.invInertiaWorldSolve.vmult(l,hg),t.multiplyVectors(lg,ug)+e.multiplyVectors(cg,hg)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.invMassSolve,o=s.invMassSolve,a=n.invInertiaWorldSolve,l=s.invInertiaWorldSolve,c=r+o;return a.vmult(t.rotational,yc),c+=yc.dot(t.rotational),l.vmult(e.rotational,yc),c+=yc.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,s=this.bi,r=this.bj,o=kb;s.vlambda.addScaledVector(s.invMassSolve*t,e.spatial,s.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),s.invInertiaWorldSolve.vmult(e.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};qo.idCounter=0;var lg=new C,cg=new C,ug=new C,hg=new C,yc=new C,kb=new C,dd=class extends qo{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new C,this.rj=new C,this.ni=new C}computeB(t){let e=this.a,n=this.b,s=this.bi,r=this.bj,o=this.ri,a=this.rj,l=Fb,c=Ub,u=s.velocity,d=s.angularVelocity;s.force,s.torque;let h=r.velocity,f=r.angularVelocity;r.force,r.torque;let p=zb,v=this.jacobianElementA,m=this.jacobianElementB,g=this.ni;o.cross(g,l),a.cross(g,c),g.negate(v.spatial),l.negate(v.rotational),m.spatial.copy(g),m.rotational.copy(c),p.copy(r.position),p.vadd(a,p),p.vsub(s.position,p),p.vsub(o,p);let y=g.dot(p),M=this.restitution+1,_=M*h.dot(g)-M*u.dot(g)+f.dot(c)-d.dot(l),S=this.computeGiMf();return-y*e-_*n-t*S}getImpactVelocityAlongNormal(){let t=Vb,e=Gb,n=Hb,s=Wb,r=qb;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,s),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(s,e),t.vsub(e,r),this.ni.dot(r)}},Fb=new C,Ub=new C,zb=new C,Vb=new C,Gb=new C,Hb=new C,Wb=new C,qb=new C;var iI=new C,sI=new C;var rI=new C,oI=new C;new C;new C;var aI=new C,lI=new C;var cI=new C,uI=new C,Tc=class extends qo{constructor(t,e,n){super(t,e,-n,n),this.ri=new C,this.rj=new C,this.t=new C}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,s=this.rj,r=Xb,o=Yb,a=this.t;n.cross(a,r),s.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let u=this.computeGW(),d=this.computeGiMf();return-u*e-t*d}},Xb=new C,Yb=new C,Ir=class i{constructor(t,e,n){n=Sc.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=i.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};Ir.idCounter=0;var Pr=class i{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=i.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};Pr.idCounter=0;var hI=new C,dI=new C,fI=new C,pI=new C,mI=new C,gI=new C,xI=new C,yI=new C,vI=new C,_I=new C,MI=new C;var bI=new C,SI=new C;new C;new C;new C;var wI=new C,TI=new C,AI=new C;new Hn;new C;var EI=new C,RI=new C,CI=[new C(1,0,0),new C(0,1,0),new C(0,0,1)],II=new C;var PI=new C,LI=new C,NI=new C;var OI=new C,BI=new C,DI=new C,kI=new C;var FI=new C,UI=new C,zI=new C;var Ac=class extends At{constructor(t){if(super({type:At.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new C);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,s){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=t[l]-r,s[l]=t[l]+r}}};var VI=new C,GI=new C;var HI=new C,WI=new C,qI=new C,XI=new C,YI=new C,KI=new C,$I=new C;var Ec=class extends At{constructor(){super({type:At.types.PLANE}),this.worldNormal=new C,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new C),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,s){Fi.set(0,0,1),e.vmult(Fi,Fi);let r=Number.MAX_VALUE;n.set(-r,-r,-r),s.set(r,r,r),Fi.x===1?s.x=t.x:Fi.x===-1&&(n.x=t.x),Fi.y===1?s.y=t.y:Fi.y===-1&&(n.y=t.y),Fi.z===1?s.z=t.z:Fi.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},Fi=new C;var ZI=new C,jI=new C,JI=new C,QI=new C,tP=new C,eP=new C,nP=new C,iP=new C,sP=new C;var rP=new C,oP=new Rn;var aP=new C,lP=new Rn,cP=new C,uP=new C,hP=new C,dP=new C,fP=new C,pP=new C,mP=new C,gP=new Rn,xP=new C,yP=new re,vP=new Rn,fd=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},pd=class extends fd{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,s=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,u=t,d,h,f,p,v,m;if(a!==0)for(let _=0;_!==c;_++)l[_].updateSolveMassProperties();let g=$b,y=Zb,M=Kb;g.length=a,y.length=a,M.length=a;for(let _=0;_!==a;_++){let S=o[_];M[_]=0,y[_]=S.computeB(u),g[_]=1/S.computeC()}if(a!==0){for(let b=0;b!==c;b++){let x=l[b],w=x.vlambda,I=x.wlambda;w.set(0,0,0),I.set(0,0,0)}for(n=0;n!==s;n++){p=0;for(let b=0;b!==a;b++){let x=o[b];d=y[b],h=g[b],m=M[b],v=x.computeGWlambda(),f=h*(d-v-x.eps*m),m+f<x.minForce?f=x.minForce-m:m+f>x.maxForce&&(f=x.maxForce-m),M[b]+=f,p+=f>0?f:-f,x.addToWlambda(f)}if(p*p<r)break}for(let b=0;b!==c;b++){let x=l[b],w=x.velocity,I=x.angularVelocity;x.vlambda.vmul(x.linearFactor,x.vlambda),w.vadd(x.vlambda,w),x.wlambda.vmul(x.angularFactor,x.wlambda),I.vadd(x.wlambda,I)}let _=o.length,S=1/u;for(;_--;)o[_].multiplier=M[_]*S}return n}},Kb=[],$b=[],Zb=[];var _P=Yt.STATIC;var md=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},gd=class extends md{constructor(){super(...arguments),this.type=C}constructObject(){return new C}},me={sphereSphere:At.types.SPHERE,spherePlane:At.types.SPHERE|At.types.PLANE,boxBox:At.types.BOX|At.types.BOX,sphereBox:At.types.SPHERE|At.types.BOX,planeBox:At.types.PLANE|At.types.BOX,convexConvex:At.types.CONVEXPOLYHEDRON,sphereConvex:At.types.SPHERE|At.types.CONVEXPOLYHEDRON,planeConvex:At.types.PLANE|At.types.CONVEXPOLYHEDRON,boxConvex:At.types.BOX|At.types.CONVEXPOLYHEDRON,sphereHeightfield:At.types.SPHERE|At.types.HEIGHTFIELD,boxHeightfield:At.types.BOX|At.types.HEIGHTFIELD,convexHeightfield:At.types.CONVEXPOLYHEDRON|At.types.HEIGHTFIELD,sphereParticle:At.types.PARTICLE|At.types.SPHERE,planeParticle:At.types.PLANE|At.types.PARTICLE,boxParticle:At.types.BOX|At.types.PARTICLE,convexParticle:At.types.PARTICLE|At.types.CONVEXPOLYHEDRON,cylinderCylinder:At.types.CYLINDER,sphereCylinder:At.types.SPHERE|At.types.CYLINDER,planeCylinder:At.types.PLANE|At.types.CYLINDER,boxCylinder:At.types.BOX|At.types.CYLINDER,convexCylinder:At.types.CONVEXPOLYHEDRON|At.types.CYLINDER,heightfieldCylinder:At.types.HEIGHTFIELD|At.types.CYLINDER,particleCylinder:At.types.PARTICLE|At.types.CYLINDER,sphereTrimesh:At.types.SPHERE|At.types.TRIMESH,planeTrimesh:At.types.PLANE|At.types.TRIMESH},xd=class{get[me.sphereSphere](){return this.sphereSphere}get[me.spherePlane](){return this.spherePlane}get[me.boxBox](){return this.boxBox}get[me.sphereBox](){return this.sphereBox}get[me.planeBox](){return this.planeBox}get[me.convexConvex](){return this.convexConvex}get[me.sphereConvex](){return this.sphereConvex}get[me.planeConvex](){return this.planeConvex}get[me.boxConvex](){return this.boxConvex}get[me.sphereHeightfield](){return this.sphereHeightfield}get[me.boxHeightfield](){return this.boxHeightfield}get[me.convexHeightfield](){return this.convexHeightfield}get[me.sphereParticle](){return this.sphereParticle}get[me.planeParticle](){return this.planeParticle}get[me.boxParticle](){return this.boxParticle}get[me.convexParticle](){return this.convexParticle}get[me.cylinderCylinder](){return this.convexConvex}get[me.sphereCylinder](){return this.sphereConvex}get[me.planeCylinder](){return this.planeConvex}get[me.boxCylinder](){return this.boxConvex}get[me.convexCylinder](){return this.convexConvex}get[me.heightfieldCylinder](){return this.heightfieldCylinder}get[me.particleCylinder](){return this.particleCylinder}get[me.sphereTrimesh](){return this.sphereTrimesh}get[me.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new gd,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,s,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new dd(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&s.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,u=s.material||e.material;return c&&u&&c.restitution>=0&&u.restitution>=0&&(a.restitution=c.restitution*u.restitution),a.si=r||n,a.sj=o||s,a}createFrictionEquationsFromContact(t,e){let n=t.bi,s=t.bj,r=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,u=r.material||n.material,d=o.material||s.material;if(u&&d&&u.friction>=0&&d.friction>=0&&(c=u.friction*d.friction),c>0){let h=c*(a.frictionGravity||a.gravity).length(),f=n.invMass+s.invMass;f>0&&(f=1/f);let p=this.frictionEquationPool,v=p.length?p.pop():new Tc(n,s,h*f),m=p.length?p.pop():new Tc(n,s,h*f);return v.bi=m.bi=n,v.bj=m.bj=s,v.minForce=m.minForce=-h*f,v.maxForce=m.maxForce=h*f,v.ri.copy(t.ri),v.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(v.t,m.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.enabled=m.enabled=t.enabled,e.push(v,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],s=this.frictionResult[this.frictionResult.length-1];Os.setZero(),Er.setZero(),Rr.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(Os.vadd(e.ni,Os),Er.vadd(e.ri,Er),Rr.vadd(e.rj,Rr)):(Os.vsub(e.ni,Os),Er.vadd(e.rj,Er),Rr.vadd(e.ri,Rr));let o=1/t;Er.scale(o,n.ri),Rr.scale(o,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),Os.normalize(),Os.tangents(n.t,s.t)}getContacts(t,e,n,s,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=s,this.frictionResult=o;let l=Qb,c=tS,u=jb,d=Jb;for(let h=0,f=t.length;h!==f;h++){let p=t[h],v=e[h],m=null;p.material&&v.material&&(m=n.getContactMaterial(p.material,v.material)||null);let g=p.type&Yt.KINEMATIC&&v.type&Yt.STATIC||p.type&Yt.STATIC&&v.type&Yt.KINEMATIC||p.type&Yt.KINEMATIC&&v.type&Yt.KINEMATIC;for(let y=0;y<p.shapes.length;y++){p.quaternion.mult(p.shapeOrientations[y],l),p.quaternion.vmult(p.shapeOffsets[y],u),u.vadd(p.position,u);let M=p.shapes[y];for(let _=0;_<v.shapes.length;_++){v.quaternion.mult(v.shapeOrientations[_],c),v.quaternion.vmult(v.shapeOffsets[_],d),d.vadd(v.position,d);let S=v.shapes[_];if(!(M.collisionFilterMask&S.collisionFilterGroup&&S.collisionFilterMask&M.collisionFilterGroup)||u.distanceTo(d)>M.boundingSphereRadius+S.boundingSphereRadius)continue;let b=null;M.material&&S.material&&(b=n.getContactMaterial(M.material,S.material)||null),this.currentContactMaterial=b||m||n.defaultContactMaterial;let x=M.type|S.type,w=this[x];if(w){let I=!1;M.type<S.type?I=w.call(this,M,S,u,d,l,c,p,v,M,S,g):I=w.call(this,S,M,d,u,c,l,v,p,M,S,g),I&&g&&(n.shapeOverlapKeeper.set(M.id,S.id),n.bodyOverlapKeeper.set(p.id,v.id))}}}}}sphereSphere(t,e,n,s,r,o,a,l,c,u,d){if(d)return n.distanceSquared(s)<(t.radius+e.radius)**2;let h=this.createContactEquation(a,l,t,e,c,u);s.vsub(n,h.ni),h.ni.normalize(),h.ri.copy(h.ni),h.rj.copy(h.ni),h.ri.scale(t.radius,h.ri),h.rj.scale(-e.radius,h.rj),h.ri.vadd(n,h.ri),h.ri.vsub(a.position,h.ri),h.rj.vadd(s,h.rj),h.rj.vsub(l.position,h.rj),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}spherePlane(t,e,n,s,r,o,a,l,c,u,d){let h=this.createContactEquation(a,l,t,e,c,u);if(h.ni.set(0,0,1),o.vmult(h.ni,h.ni),h.ni.negate(h.ni),h.ni.normalize(),h.ni.scale(t.radius,h.ri),n.vsub(s,vc),h.ni.scale(h.ni.dot(vc),dg),vc.vsub(dg,h.rj),-vc.dot(h.ni)<=t.radius){if(d)return!0;let f=h.ri,p=h.rj;f.vadd(n,f),f.vsub(a.position,f),p.vadd(s,p),p.vsub(l.position,p),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}}boxBox(t,e,n,s,r,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,s,r,o,a,l,t,e,d)}sphereBox(t,e,n,s,r,o,a,l,c,u,d){let h=this.v3pool,f=AS;n.vsub(s,_c),e.getSideNormals(f,o);let p=t.radius,v=!1,m=RS,g=CS,y=IS,M=null,_=0,S=0,b=0,x=null;for(let O=0,V=f.length;O!==V&&v===!1;O++){let G=SS;G.copy(f[O]);let U=G.length();G.normalize();let K=_c.dot(G);if(K<U+p&&K>0){let rt=wS,nt=TS;rt.copy(f[(O+1)%3]),nt.copy(f[(O+2)%3]);let wt=rt.length(),j=nt.length();rt.normalize(),nt.normalize();let ct=_c.dot(rt),Mt=_c.dot(nt);if(ct<wt&&ct>-wt&&Mt<j&&Mt>-j){let It=Math.abs(K-U-p);if((x===null||It<x)&&(x=It,S=ct,b=Mt,M=U,m.copy(G),g.copy(rt),y.copy(nt),_++,d))return!0}}}if(_){v=!0;let O=this.createContactEquation(a,l,t,e,c,u);m.scale(-p,O.ri),O.ni.copy(m),O.ni.negate(O.ni),m.scale(M,m),g.scale(S,g),m.vadd(g,m),y.scale(b,y),m.vadd(y,O.rj),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),O.rj.vadd(s,O.rj),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}let w=h.get(),I=ES;for(let O=0;O!==2&&!v;O++)for(let V=0;V!==2&&!v;V++)for(let G=0;G!==2&&!v;G++)if(w.set(0,0,0),O?w.vadd(f[0],w):w.vsub(f[0],w),V?w.vadd(f[1],w):w.vsub(f[1],w),G?w.vadd(f[2],w):w.vsub(f[2],w),s.vadd(w,I),I.vsub(n,I),I.lengthSquared()<p*p){if(d)return!0;v=!0;let U=this.createContactEquation(a,l,t,e,c,u);U.ri.copy(I),U.ri.normalize(),U.ni.copy(U.ri),U.ri.scale(p,U.ri),U.rj.copy(w),U.ri.vadd(n,U.ri),U.ri.vsub(a.position,U.ri),U.rj.vadd(s,U.rj),U.rj.vsub(l.position,U.rj),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}h.release(w),w=null;let T=h.get(),P=h.get(),B=h.get(),R=h.get(),N=h.get(),D=f.length;for(let O=0;O!==D&&!v;O++)for(let V=0;V!==D&&!v;V++)if(O%3!==V%3){f[V].cross(f[O],T),T.normalize(),f[O].vadd(f[V],P),B.copy(n),B.vsub(P,B),B.vsub(s,B);let G=B.dot(T);T.scale(G,R);let U=0;for(;U===O%3||U===V%3;)U++;N.copy(n),N.vsub(R,N),N.vsub(P,N),N.vsub(s,N);let K=Math.abs(G),rt=N.length();if(K<f[U].length()&&rt<p){if(d)return!0;v=!0;let nt=this.createContactEquation(a,l,t,e,c,u);P.vadd(R,nt.rj),nt.rj.copy(nt.rj),N.negate(nt.ni),nt.ni.normalize(),nt.ri.copy(nt.rj),nt.ri.vadd(s,nt.ri),nt.ri.vsub(n,nt.ri),nt.ri.normalize(),nt.ri.scale(p,nt.ri),nt.ri.vadd(n,nt.ri),nt.ri.vsub(a.position,nt.ri),nt.rj.vadd(s,nt.rj),nt.rj.vsub(l.position,nt.rj),this.result.push(nt),this.createFrictionEquationsFromContact(nt,this.frictionResult)}}h.release(T,P,B,R,N)}planeBox(t,e,n,s,r,o,a,l,c,u,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,s,r,o,a,l,t,e,d)}convexConvex(t,e,n,s,r,o,a,l,c,u,d,h,f){let p=qS;if(!(n.distanceTo(s)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,s,o,p,h,f)){let v=[],m=XS;t.clipAgainstHull(n,r,e,s,o,p,-100,100,v);let g=0;for(let y=0;y!==v.length;y++){if(d)return!0;let M=this.createContactEquation(a,l,t,e,c,u),_=M.ri,S=M.rj;p.negate(M.ni),v[y].normal.negate(m),m.scale(v[y].depth,m),v[y].point.vadd(m,_),S.copy(v[y].point),_.vsub(n,_),S.vsub(s,S),_.vadd(n,_),_.vsub(a.position,_),S.vadd(s,S),S.vsub(l.position,S),this.result.push(M),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(M,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(t,e,n,s,r,o,a,l,c,u,d){let h=this.v3pool;n.vsub(s,PS);let f=e.faceNormals,p=e.faces,v=e.vertices,m=t.radius,g=!1;for(let y=0;y!==v.length;y++){let M=v[y],_=BS;o.vmult(M,_),s.vadd(_,_);let S=OS;if(_.vsub(n,S),S.lengthSquared()<m*m){if(d)return!0;g=!0;let b=this.createContactEquation(a,l,t,e,c,u);b.ri.copy(S),b.ri.normalize(),b.ni.copy(b.ri),b.ri.scale(m,b.ri),_.vsub(s,b.rj),b.ri.vadd(n,b.ri),b.ri.vsub(a.position,b.ri),b.rj.vadd(s,b.rj),b.rj.vsub(l.position,b.rj),this.result.push(b),this.createFrictionEquationsFromContact(b,this.frictionResult);return}}for(let y=0,M=p.length;y!==M&&g===!1;y++){let _=f[y],S=p[y],b=DS;o.vmult(_,b);let x=kS;o.vmult(v[S[0]],x),x.vadd(s,x);let w=FS;b.scale(-m,w),n.vadd(w,w);let I=US;w.vsub(x,I);let T=I.dot(b),P=zS;if(n.vsub(x,P),T<0&&P.dot(b)>0){let B=[];for(let R=0,N=S.length;R!==N;R++){let D=h.get();o.vmult(v[S[R]],D),s.vadd(D,D),B.push(D)}if(bS(B,b,n)){if(d)return!0;g=!0;let R=this.createContactEquation(a,l,t,e,c,u);b.scale(-m,R.ri),b.negate(R.ni);let N=h.get();b.scale(-T,N);let D=h.get();b.scale(-m,D),n.vsub(s,R.rj),R.rj.vadd(D,R.rj),R.rj.vadd(N,R.rj),R.rj.vadd(s,R.rj),R.rj.vsub(l.position,R.rj),R.ri.vadd(n,R.ri),R.ri.vsub(a.position,R.ri),h.release(N),h.release(D),this.result.push(R),this.createFrictionEquationsFromContact(R,this.frictionResult);for(let O=0,V=B.length;O!==V;O++)h.release(B[O]);return}else for(let R=0;R!==S.length;R++){let N=h.get(),D=h.get();o.vmult(v[S[(R+1)%S.length]],N),o.vmult(v[S[(R+2)%S.length]],D),s.vadd(N,N),s.vadd(D,D);let O=LS;D.vsub(N,O);let V=NS;O.unit(V);let G=h.get(),U=h.get();n.vsub(N,U);let K=U.dot(V);V.scale(K,G),G.vadd(N,G);let rt=h.get();if(G.vsub(n,rt),K>0&&K*K<O.lengthSquared()&&rt.lengthSquared()<m*m){if(d)return!0;let nt=this.createContactEquation(a,l,t,e,c,u);G.vsub(s,nt.rj),G.vsub(n,nt.ni),nt.ni.normalize(),nt.ni.scale(m,nt.ri),nt.rj.vadd(s,nt.rj),nt.rj.vsub(l.position,nt.rj),nt.ri.vadd(n,nt.ri),nt.ri.vsub(a.position,nt.ri),this.result.push(nt),this.createFrictionEquationsFromContact(nt,this.frictionResult);for(let wt=0,j=B.length;wt!==j;wt++)h.release(B[wt]);h.release(N),h.release(D),h.release(G),h.release(rt),h.release(U);return}h.release(N),h.release(D),h.release(G),h.release(rt),h.release(U)}for(let R=0,N=B.length;R!==N;R++)h.release(B[R])}}}planeConvex(t,e,n,s,r,o,a,l,c,u,d){let h=VS,f=GS;f.set(0,0,1),r.vmult(f,f);let p=0,v=HS;for(let m=0;m!==e.vertices.length;m++)if(h.copy(e.vertices[m]),o.vmult(h,h),s.vadd(h,h),h.vsub(n,v),f.dot(v)<=0){if(d)return!0;let y=this.createContactEquation(a,l,t,e,c,u),M=WS;f.scale(f.dot(v),M),h.vsub(M,M),M.vsub(n,y.ri),y.ni.copy(f),h.vsub(s,y.rj),y.ri.vadd(n,y.ri),y.ri.vsub(a.position,y.ri),y.rj.vadd(s,y.rj),y.rj.vsub(l.position,y.rj),this.result.push(y),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(t,e,n,s,r,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,d)}sphereHeightfield(t,e,n,s,r,o,a,l,c,u,d){let h=e.data,f=t.radius,p=e.elementSize,v=sw,m=iw;re.pointToLocalFrame(s,o,n,m);let g=Math.floor((m.x-f)/p)-1,y=Math.ceil((m.x+f)/p)+1,M=Math.floor((m.y-f)/p)-1,_=Math.ceil((m.y+f)/p)+1;if(y<0||_<0||g>h.length||M>h[0].length)return;g<0&&(g=0),y<0&&(y=0),M<0&&(M=0),_<0&&(_=0),g>=h.length&&(g=h.length-1),y>=h.length&&(y=h.length-1),_>=h[0].length&&(_=h[0].length-1),M>=h[0].length&&(M=h[0].length-1);let S=[];e.getRectMinMax(g,M,y,_,S);let b=S[0],x=S[1];if(m.z-f>x||m.z+f<b)return;let w=this.result;for(let I=g;I<y;I++)for(let T=M;T<_;T++){let P=w.length,B=!1;if(e.getConvexTrianglePillar(I,T,!1),re.pointToWorldFrame(s,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(B=this.sphereConvex(t,e.pillarConvex,n,v,r,o,a,l,t,e,d)),d&&B||(e.getConvexTrianglePillar(I,T,!0),re.pointToWorldFrame(s,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(B=this.sphereConvex(t,e.pillarConvex,n,v,r,o,a,l,t,e,d)),d&&B))return!0;if(w.length-P>2)return}}boxHeightfield(t,e,n,s,r,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,d)}convexHeightfield(t,e,n,s,r,o,a,l,c,u,d){let h=e.data,f=e.elementSize,p=t.boundingSphereRadius,v=ew,m=nw,g=tw;re.pointToLocalFrame(s,o,n,g);let y=Math.floor((g.x-p)/f)-1,M=Math.ceil((g.x+p)/f)+1,_=Math.floor((g.y-p)/f)-1,S=Math.ceil((g.y+p)/f)+1;if(M<0||S<0||y>h.length||_>h[0].length)return;y<0&&(y=0),M<0&&(M=0),_<0&&(_=0),S<0&&(S=0),y>=h.length&&(y=h.length-1),M>=h.length&&(M=h.length-1),S>=h[0].length&&(S=h[0].length-1),_>=h[0].length&&(_=h[0].length-1);let b=[];e.getRectMinMax(y,_,M,S,b);let x=b[0],w=b[1];if(!(g.z-p>w||g.z+p<x))for(let I=y;I<M;I++)for(let T=_;T<S;T++){let P=!1;if(e.getConvexTrianglePillar(I,T,!1),re.pointToWorldFrame(s,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,v,r,o,a,l,null,null,d,m,null)),d&&P||(e.getConvexTrianglePillar(I,T,!0),re.pointToWorldFrame(s,o,e.pillarOffset,v),n.distanceTo(v)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(P=this.convexConvex(t,e.pillarConvex,n,v,r,o,a,l,null,null,d,m,null)),d&&P))return!0}}sphereParticle(t,e,n,s,r,o,a,l,c,u,d){let h=ZS;if(h.set(0,0,1),s.vsub(n,h),h.lengthSquared()<=t.radius*t.radius){if(d)return!0;let p=this.createContactEquation(l,a,e,t,c,u);h.normalize(),p.rj.copy(h),p.rj.scale(t.radius,p.rj),p.ni.copy(h),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(t,e,n,s,r,o,a,l,c,u,d){let h=YS;h.set(0,0,1),a.quaternion.vmult(h,h);let f=KS;if(s.vsub(a.position,f),h.dot(f)<=0){if(d)return!0;let v=this.createContactEquation(l,a,e,t,c,u);v.ni.copy(h),v.ni.negate(v.ni),v.ri.set(0,0,0);let m=$S;h.scale(h.dot(s),m),s.vsub(m,m),v.rj.copy(m),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(t,e,n,s,r,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,d)}convexParticle(t,e,n,s,r,o,a,l,c,u,d){let h=-1,f=JS,p=QS,v=null,m=jS;if(m.copy(s),m.vsub(n,m),r.conjugate(fg),fg.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let g=0,y=t.faces.length;g!==y;g++){let M=[t.worldVertices[t.faces[g][0]]],_=t.worldFaceNormals[g];s.vsub(M[0],pg);let S=-_.dot(pg);if(v===null||Math.abs(S)<Math.abs(v)){if(d)return!0;v=S,h=g,f.copy(_)}}if(h!==-1){let g=this.createContactEquation(l,a,e,t,c,u);f.scale(v,p),p.vadd(s,p),p.vsub(n,p),g.rj.copy(p),f.negate(g.ni),g.ri.set(0,0,0);let y=g.ri,M=g.rj;y.vadd(s,y),y.vsub(l.position,y),M.vadd(n,M),M.vsub(a.position,M),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,s,r,o,a,l,c,u,d){return this.convexHeightfield(e,t,s,n,o,r,l,a,c,u,d)}particleCylinder(t,e,n,s,r,o,a,l,c,u,d){return this.convexParticle(e,t,s,n,o,r,l,a,c,u,d)}sphereTrimesh(t,e,n,s,r,o,a,l,c,u,d){let h=lS,f=cS,p=uS,v=hS,m=dS,g=fS,y=xS,M=aS,_=rS,S=yS;re.pointToLocalFrame(s,o,n,m);let b=t.radius;y.lowerBound.set(m.x-b,m.y-b,m.z-b),y.upperBound.set(m.x+b,m.y+b,m.z+b),e.getTrianglesInAABB(y,S);let x=oS,w=t.radius*t.radius;for(let R=0;R<S.length;R++)for(let N=0;N<3;N++)if(e.getVertex(e.indices[S[R]*3+N],x),x.vsub(m,_),_.lengthSquared()<=w){if(M.copy(x),re.pointToWorldFrame(s,o,M,x),x.vsub(n,_),d)return!0;let D=this.createContactEquation(a,l,t,e,c,u);D.ni.copy(_),D.ni.normalize(),D.ri.copy(D.ni),D.ri.scale(t.radius,D.ri),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),D.rj.copy(x),D.rj.vsub(l.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}for(let R=0;R<S.length;R++)for(let N=0;N<3;N++){e.getVertex(e.indices[S[R]*3+N],h),e.getVertex(e.indices[S[R]*3+(N+1)%3],f),f.vsub(h,p),m.vsub(f,g);let D=g.dot(p);m.vsub(h,g);let O=g.dot(p);if(O>0&&D<0&&(m.vsub(h,g),v.copy(p),v.normalize(),O=g.dot(v),v.scale(O,g),g.vadd(h,g),g.distanceTo(m)<t.radius)){if(d)return!0;let G=this.createContactEquation(a,l,t,e,c,u);g.vsub(m,G.ni),G.ni.normalize(),G.ni.scale(t.radius,G.ri),G.ri.vadd(n,G.ri),G.ri.vsub(a.position,G.ri),re.pointToWorldFrame(s,o,g,g),g.vsub(l.position,G.rj),re.vectorToWorldFrame(o,G.ni,G.ni),re.vectorToWorldFrame(o,G.ri,G.ri),this.result.push(G),this.createFrictionEquationsFromContact(G,this.frictionResult)}}let I=pS,T=mS,P=gS,B=sS;for(let R=0,N=S.length;R!==N;R++){e.getTriangleVertices(S[R],I,T,P),e.getNormal(S[R],B),m.vsub(I,g);let D=g.dot(B);if(B.scale(D,g),m.vsub(g,g),D=g.distanceTo(m),Hn.pointInTriangle(g,I,T,P)&&D<t.radius){if(d)return!0;let O=this.createContactEquation(a,l,t,e,c,u);g.vsub(m,O.ni),O.ni.normalize(),O.ni.scale(t.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),re.pointToWorldFrame(s,o,g,g),g.vsub(l.position,O.rj),re.vectorToWorldFrame(o,O.ni,O.ni),re.vectorToWorldFrame(o,O.ri,O.ri),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}}S.length=0}planeTrimesh(t,e,n,s,r,o,a,l,c,u,d){let h=new C,f=eS;f.set(0,0,1),r.vmult(f,f);for(let p=0;p<e.vertices.length/3;p++){e.getVertex(p,h);let v=new C;v.copy(h),re.pointToWorldFrame(s,o,v,h);let m=nS;if(h.vsub(n,m),f.dot(m)<=0){if(d)return!0;let y=this.createContactEquation(a,l,t,e,c,u);y.ni.copy(f);let M=iS;f.scale(m.dot(f),M),h.vsub(M,M),y.ri.copy(M),y.ri.vsub(a.position,y.ri),y.rj.copy(h),y.rj.vsub(l.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}}},Os=new C,Er=new C,Rr=new C,jb=new C,Jb=new C,Qb=new un,tS=new un,eS=new C,nS=new C,iS=new C,sS=new C,rS=new C;new C;var oS=new C,aS=new C,lS=new C,cS=new C,uS=new C,hS=new C,dS=new C,fS=new C,pS=new C,mS=new C,gS=new C,xS=new Rn,yS=[],vc=new C,dg=new C,vS=new C,_S=new C,MS=new C;function bS(i,t,e){let n=null,s=i.length;for(let r=0;r!==s;r++){let o=i[r],a=vS;i[(r+1)%s].vsub(o,a);let l=_S;a.cross(t,l);let c=MS;e.vsub(o,c);let u=l.dot(c);if(n===null||u>0&&n===!0||u<=0&&n===!1){n===null&&(n=u>0);continue}else return!1}return!0}var _c=new C,SS=new C,wS=new C,TS=new C,AS=[new C,new C,new C,new C,new C,new C],ES=new C,RS=new C,CS=new C,IS=new C,PS=new C,LS=new C,NS=new C,OS=new C,BS=new C,DS=new C,kS=new C,FS=new C,US=new C,zS=new C;new C;new C;var VS=new C,GS=new C,HS=new C,WS=new C,qS=new C,XS=new C,YS=new C,KS=new C,$S=new C,ZS=new C,fg=new un,jS=new C;new C;var JS=new C,pg=new C,QS=new C,tw=new C,ew=new C,nw=[0],iw=new C,sw=new C,Rc=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),s=this.current,r=0;for(;n>s[r];)r++;if(n!==s[r]){for(let o=s.length-1;o>=r;o--)s[o+1]=s[o];s[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,s=this.previous,r=n.length,o=s.length,a=0;for(let l=0;l<r;l++){let c=!1,u=n[l];for(;u>s[a];)a++;c=u===s[a],c||mg(t,u)}a=0;for(let l=0;l<o;l++){let c=!1,u=s[l];for(;u>n[a];)a++;c=n[a]===u,c||mg(e,u)}}};function mg(i,t){i.push((t&4294901760)>>16,t&65535)}var od=(i,t)=>i<t?`${i}-${t}`:`${t}-${i}`,yd=class{constructor(){this.data={keys:[]}}get(t,e){let n=od(t,e);return this.data[n]}set(t,e,n){let s=od(t,e);this.get(t,e)||this.data.keys.push(s),this.data[s]=n}delete(t,e){let n=od(t,e),s=this.data.keys.indexOf(n);s!==-1&&this.data.keys.splice(s,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},Cc=class extends bc{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new C,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new C,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new ud,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new pd,this.constraints=[],this.narrowphase=new xd(this),this.collisionMatrix=new Mc,this.collisionMatrixPrevious=new Mc,this.bodyOverlapKeeper=new Rc,this.shapeOverlapKeeper=new Rc,this.contactmaterials=[],this.contactMaterialTable=new yd,this.defaultMaterial=new Pr("default"),this.defaultContactMaterial=new Ir(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Cr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,s){return n===void 0&&(n={}),n.mode=Hn.ALL,n.from=t,n.to=e,n.callback=s,ad.intersectWorld(this,n)}raycastAny(t,e,n,s){return n===void 0&&(n={}),n.mode=Hn.ANY,n.from=t,n.to=e,n.result=s,ad.intersectWorld(this,n)}raycastClosest(t,e,n,s){return n===void 0&&(n={}),n.mode=Hn.CLOSEST,n.from=t,n.to=e,n.result=s,ad.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Yt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,s=n.indexOf(t);if(s!==-1){n.splice(s,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let s=e[n].shapes;for(let r=0;r<s.length;r++){let o=s[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=De.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let s=n-this.lastCallTime;this.step(t,s,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let s=De.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(De.now()-s>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=cw,s=uw,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,u=this.profile,d=Yt.DYNAMIC,h=-1/0,f=this.constraints,p=lw;l.length();let v=l.x,m=l.y,g=l.z,y=0;for(c&&(h=De.now()),y=0;y!==r;y++){let R=o[y];if(R.type===d){let N=R.force,D=R.mass;N.x+=D*v,N.y+=D*m,N.z+=D*g}}for(let R=0,N=this.subsystems.length;R!==N;R++)this.subsystems[R].update();c&&(h=De.now()),n.length=0,s.length=0,this.broadphase.collisionPairs(this,n,s),c&&(u.broadphase=De.now()-h);let M=f.length;for(y=0;y!==M;y++){let R=f[y];if(!R.collideConnected)for(let N=n.length-1;N>=0;N-=1)(R.bodyA===n[N]&&R.bodyB===s[N]||R.bodyB===n[N]&&R.bodyA===s[N])&&(n.splice(N,1),s.splice(N,1))}this.collisionMatrixTick(),c&&(h=De.now());let _=aw,S=e.length;for(y=0;y!==S;y++)_.push(e[y]);e.length=0;let b=this.frictionEquations.length;for(y=0;y!==b;y++)p.push(this.frictionEquations[y]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,s,this,e,_,this.frictionEquations,p),c&&(u.narrowphase=De.now()-h),c&&(h=De.now()),y=0;y<this.frictionEquations.length;y++)a.addEquation(this.frictionEquations[y]);let x=e.length;for(let R=0;R!==x;R++){let N=e[R],D=N.bi,O=N.bj,V=N.si,G=N.sj,U;if(D.material&&O.material?U=this.getContactMaterial(D.material,O.material)||this.defaultContactMaterial:U=this.defaultContactMaterial,U.friction,D.material&&O.material&&(D.material.friction>=0&&O.material.friction>=0&&D.material.friction*O.material.friction,D.material.restitution>=0&&O.material.restitution>=0&&(N.restitution=D.material.restitution*O.material.restitution)),a.addEquation(N),D.allowSleep&&D.type===Yt.DYNAMIC&&D.sleepState===Yt.SLEEPING&&O.sleepState===Yt.AWAKE&&O.type!==Yt.STATIC){let K=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),rt=O.sleepSpeedLimit**2;K>=rt*2&&(D.wakeUpAfterNarrowphase=!0)}if(O.allowSleep&&O.type===Yt.DYNAMIC&&O.sleepState===Yt.SLEEPING&&D.sleepState===Yt.AWAKE&&D.type!==Yt.STATIC){let K=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),rt=D.sleepSpeedLimit**2;K>=rt*2&&(O.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(D,O,!0),this.collisionMatrixPrevious.get(D,O)||(Vo.body=O,Vo.contact=N,D.dispatchEvent(Vo),Vo.body=D,O.dispatchEvent(Vo)),this.bodyOverlapKeeper.set(D.id,O.id),this.shapeOverlapKeeper.set(V.id,G.id)}for(this.emitContactEvents(),c&&(u.makeContactConstraints=De.now()-h,h=De.now()),y=0;y!==r;y++){let R=o[y];R.wakeUpAfterNarrowphase&&(R.wakeUp(),R.wakeUpAfterNarrowphase=!1)}for(M=f.length,y=0;y!==M;y++){let R=f[y];R.update();for(let N=0,D=R.equations.length;N!==D;N++){let O=R.equations[N];a.addEquation(O)}}a.solve(t,this),c&&(u.solve=De.now()-h),a.removeAllEquations();let w=Math.pow;for(y=0;y!==r;y++){let R=o[y];if(R.type&d){let N=w(1-R.linearDamping,t),D=R.velocity;D.scale(N,D);let O=R.angularVelocity;if(O){let V=w(1-R.angularDamping,t);O.scale(V,O)}}}this.dispatchEvent(ow),c&&(h=De.now());let T=this.stepnumber%(this.quatNormalizeSkip+1)===0,P=this.quatNormalizeFast;for(y=0;y!==r;y++)o[y].integrate(t,T,P);this.clearForces(),this.broadphase.dirty=!0,c&&(u.integrate=De.now()-h),this.stepnumber+=1,this.dispatchEvent(rw);let B=!0;if(this.allowSleep)for(B=!1,y=0;y!==r;y++){let R=o[y];R.sleepTick(this.time),R.sleepState!==Yt.SLEEPING&&(B=!0)}this.hasActiveBodies=B}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Ui,zi),t){for(let r=0,o=Ui.length;r<o;r+=2)Go.bodyA=this.getBodyById(Ui[r]),Go.bodyB=this.getBodyById(Ui[r+1]),this.dispatchEvent(Go);Go.bodyA=Go.bodyB=null}if(e){for(let r=0,o=zi.length;r<o;r+=2)Ho.bodyA=this.getBodyById(zi[r]),Ho.bodyB=this.getBodyById(zi[r+1]),this.dispatchEvent(Ho);Ho.bodyA=Ho.bodyB=null}Ui.length=zi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),s=this.hasAnyEventListener("endShapeContact");if((n||s)&&this.shapeOverlapKeeper.getDiff(Ui,zi),n){for(let r=0,o=Ui.length;r<o;r+=2){let a=this.getShapeById(Ui[r]),l=this.getShapeById(Ui[r+1]);Vi.shapeA=a,Vi.shapeB=l,a&&(Vi.bodyA=a.body),l&&(Vi.bodyB=l.body),this.dispatchEvent(Vi)}Vi.bodyA=Vi.bodyB=Vi.shapeA=Vi.shapeB=null}if(s){for(let r=0,o=zi.length;r<o;r+=2){let a=this.getShapeById(zi[r]),l=this.getShapeById(zi[r+1]);Gi.shapeA=a,Gi.shapeB=l,a&&(Gi.bodyA=a.body),l&&(Gi.bodyB=l.body),this.dispatchEvent(Gi)}Gi.bodyA=Gi.bodyB=Gi.shapeA=Gi.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let s=t[n];s.force,s.torque,s.force.set(0,0,0),s.torque.set(0,0,0)}}};new Rn;var ad=new Hn,De=globalThis.performance||{};if(!De.now){let i=Date.now();De.timing&&De.timing.navigationStart&&(i=De.timing.navigationStart),De.now=()=>Date.now()-i}new C;var rw={type:"postStep"},ow={type:"preStep"},Vo={type:Yt.COLLIDE_EVENT_NAME,body:null,contact:null},aw=[],lw=[],cw=[],uw=[],Ui=[],zi=[],Go={type:"beginContact",bodyA:null,bodyB:null},Ho={type:"endContact",bodyA:null,bodyB:null},Vi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Gi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var Xo=60,Hi=(1+5**.5)/2,hs=[-1,1],Sg=hs.flatMap(i=>hs.flatMap(t=>hs.map(e=>[i,t,e]))),dw={4:[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]],6:Sg,8:[0,1,2].flatMap(i=>hs.map(t=>[0,1,2].map(e=>i===e?t:0))),10:[[0,0,1],[0,0,-1],...Array.from({length:10},(i,t)=>[Math.cos(t*Math.PI/5),Math.sin(t*Math.PI/5),(t%2?1:-1)*(1-Math.cos(Math.PI/5))/(1+Math.cos(Math.PI/5))])],12:[...Sg,...hs.flatMap(i=>hs.flatMap(t=>[[0,i/Hi,t*Hi],[i/Hi,t*Hi,0],[t*Hi,0,i/Hi]]))],20:hs.flatMap(i=>hs.flatMap(t=>[[0,i,t*Hi],[i,t*Hi,0],[t*Hi,0,i]]))},fw={4:1.12,6:1.08,8:1.02,10:1.05,12:1.06,20:1.12},bd={};function Yo(i){if(bd[i])return bd[i];let t=dw[i].map(l=>new F(...l)),e=fw[i]/t[0].length();t.forEach(l=>l.multiplyScalar(e));let n=[],s=new F;for(let l=0;l<t.length;l++)for(let c=l+1;c<t.length;c++)for(let u=c+1;u<t.length;u++){if(s.subVectors(t[c],t[l]).cross(t[u].clone().sub(t[l])),s.length()<1e-6)continue;s.normalize();let d=s.dot(t[l]);if(d<0&&(s.negate(),d=-d),t.some(g=>g.dot(s)>d+1e-4)||n.some(g=>g.n.dot(s)>.9999))continue;let h=t.map((g,y)=>y).filter(g=>t[g].dot(s)>d-1e-4),f=h.reduce((g,y)=>g.add(t[y]),new F).divideScalar(h.length),p=t[h[0]].clone().sub(f).normalize(),v=s.clone().cross(p),m=g=>{let y=t[g].clone().sub(f);return Math.atan2(y.dot(v),y.dot(p))};n.push({n:s.clone(),m:f,u:d,k:h.sort((g,y)=>m(g)-m(y))})}for(let l of n){let c=i===10?t[l.k.find(u=>u<2)].clone().sub(l.m).negate():t[l.k[0]].clone().sub(l.m);i===6&&c.add(t[l.k[1]]).sub(l.m),l.y=c.normalize()}let r=i===4?t.map(l=>l.clone().normalize()):n.map(l=>l.n),o=[],a=1;return r.forEach((l,c)=>{if(o[c])return;o[c]=a;let u=r.findIndex(d=>d.dot(l)<-.999);u>=0&&(o[u]=r.length+1-a),a++}),bd[i]={v:t,yuz:n,yon:r,ad:o,ic:Math.min(...n.map(l=>l.u))}}function wi(i){let t=0;for(let e of i)t=Math.imul(t^e.charCodeAt(0),2654435761)>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/2**32}}function wg(i,t,e){let n;for(let s=0;s<6;s++){let r=new Cc({gravity:new C(0,-58,0),allowSleep:!0}),o=new Pr;r.solver.iterations=12,r.addContactMaterial(new Ir(o,o,{friction:.32,restitution:.42}));let a=(T,P,B)=>{let R=new Yt({mass:0,material:o,shape:new Ec,collisionFilterGroup:1,collisionFilterMask:7});return R.quaternion.setFromEuler(...B),R.position.set(T,0,P),r.addBody(R),R},l=a(0,0,[-Math.PI/2,0,0]);a(-6,0,[0,Math.PI/2,0]),a(6,0,[0,-Math.PI/2,0]),a(0,-3.3,[0,0,0]);let c=Math.PI*(.3+t()*.4),u=Math.cos(c)*9,d=8.6,h=(t()-.5)*2.4,f=-.6+(t()-.5),p=Math.hypot(h-u,f-d),v=(h-u)/p,m=(f-d)/p,g=14.8+t()*3,y=Math.max(3,Math.ceil(Math.sqrt(i.length))),M=[],_=0,S=i.map((T,P)=>{let B=Yo(T.b),R=new Yt({mass:1,material:o,linearDamping:.26,angularDamping:.34,sleepSpeedLimit:.35,sleepTimeLimit:.1,collisionFilterGroup:6,collisionFilterMask:7}),N=new Wo({vertices:B.v.map(U=>new C(U.x*e,U.y*e,U.z*e)),faces:B.yuz.map(U=>U.k)});N.collisionFilterGroup=2,N.collisionFilterMask=1,R.addShape(N);let D=new Ac(B.ic*e*1.14);D.collisionFilterGroup=4,D.collisionFilterMask=4,R.addShape(D);let O=(P%y-(Math.min(y,i.length)-1)/2)*2.1*e,V=Math.floor(P/y);R.position.set(u-m*O-v*V*1.9*e,2.6+t()*1.2,d+v*O-m*V*1.9*e),R.quaternion.setFromEuler(t()*6.3,t()*6.3,t()*6.3);let G=g*(.92+t()*.16);return R.velocity.set(v*G+(t()-.5)*2,1.5+t()*2.5,m*G+(t()-.5)*2),R.angularVelocity.set(m*G*1.3+(t()-.5)*8,(t()-.5)*14,-v*G*1.3+(t()-.5)*8),R.addEventListener("collide",U=>{let K=Math.abs(U.contact.getImpactVelocityAlongNormal());K>4&&U.body===l&&M.push({n:_,i:P,x:R.position.x,z:R.position.z,g:K})}),r.addBody(R),R}),b=S.map(()=>[]);for(;_<Xo*5&&(r.step(1/Xo),S.forEach((T,P)=>b[P].push([T.position.x,T.position.y,T.position.z,T.quaternion.x,T.quaternion.y,T.quaternion.z,T.quaternion.w])),!S.every(T=>T.sleepState===Yt.SLEEPING));_++);let x=new ae,w=new F,I=!1;if(n=i.map((T,P)=>{let B=b[P],R=B.at(-1);x.set(R[3],R[4],R[5],R[6]);let N=-2,D=0;Yo(T.b).yon.forEach((V,G)=>{let U=w.copy(V).applyQuaternion(x).y;U>N&&(N=U,D=G)}),(N<.985||Math.abs(R[0])>6.4||R[2]>6)&&(I=!0);let O=B.length-1;for(;O>0;){let V=B[O-1];if(Math.hypot(V[0]-R[0],V[1]-R[1],V[2]-R[2])>.05||Math.abs(V[3]*R[3]+V[4]*R[4]+V[5]*R[5]+V[6]*R[6])<.9992)break;O--}return{iz:B,ust:D,dur:O}}),n.carp=M,n.deneme=s,!I)break}return n}var Ti;function Lr(i=48){if(Ti)return Ti;let t=new Uint8Array(i**3*4),e=wi("duman");for(let[o,a]of[[0,[4,8,16]],[1,[3,6,12]],[3,[2,4,8]]]){let l=new Float32Array(i**3),c=1;for(let h of a){let f=Float32Array.from({length:h**3},e),p=Array.from({length:i},(v,m)=>{let g=m/i*h,y=Math.floor(g),M=g-y;return[y,(y+1)%h,M*M*(3-2*M)]});for(let v=0,m=0;v<i;v++)for(let g=0;g<i;g++)for(let y=0;y<i;y++,m++){let[M,_,S]=p[y],[b,x,w]=p[g],[I,T,P]=p[v],B=(R,N)=>f[N*h*h+R*h+M]*(1-S)+f[N*h*h+R*h+_]*S;l[m]+=c*((B(b,I)*(1-w)+B(x,I)*w)*(1-P)+(B(b,T)*(1-w)+B(x,T)*w)*P)}c*=.5}let u=9,d=-9;for(let h of l)u=Math.min(u,h),d=Math.max(d,h);for(let h=0;h<l.length;h++)t[h*4+o]=(l[h]-u)/(d-u)*255}let n=5,s=Array.from({length:n**3},()=>[e(),e(),e()]),r=o=>(o+n)%n;for(let o=0,a=0;o<i;o++)for(let l=0;l<i;l++)for(let c=0;c<i;c++,a++){let u=c/i*n,d=l/i*n,h=o/i*n,f=Math.floor(u),p=Math.floor(d),v=Math.floor(h),m=9,g=9;for(let y=-1;y<2;y++)for(let M=-1;M<2;M++)for(let _=-1;_<2;_++){let S=s[(r(v+y)*n+r(p+M))*n+r(f+_)],b=Math.hypot(f+_+S[0]-u,p+M+S[1]-d,v+y+S[2]-h);b<m?(g=m,m=b):b<g&&(g=b)}t[a*4+2]=Math.min(1,(g-m)*1.6)*255}return Ti=new gr(t,i,i,i),Ti.wrapS=Ti.wrapT=Ti.wrapR=dr,Ti.minFilter=Ti.magFilter=Ye,Ti.needsUpdate=!0,Ti}var Nr={5:{kor:"#6fd23c",renk:{uKoyu:"#04160a",uRenk:"#1c7a2c",uAcik:"#b9ee8a"},mat:{metalness:0,clearcoat:1,clearcoatRoughness:.16,envMapIntensity:.55},yazi:{color:"#f1ecc8",emissive:"#cfe89a",on:.42,az:.14}},6:{kor:"#d3121f",renk:{uKoyu:"#0b0205",uRenk:"#6e0410",uAcik:"#e22a30"},mat:{metalness:1,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:.95},yazi:{color:"#efe6dc",emissive:"#e8d6cc",on:.42,az:.12}},7:{kor:"#a6d6e8",renk:{uKoyu:"#040508",uRenk:"#28313f",uAcik:"#c3d3dc"},mat:{metalness:1,clearcoat:0,clearcoatRoughness:.2,envMapIntensity:1.7},yazi:{color:"#cfe0ea",emissive:"#a6d6e8",on:.95,az:.3}},8:{kor:"#ff4f86",renk:{uKoyu:"#3d0619",uRenk:"#b52556",uAcik:"#ffc6d4"},mat:{metalness:0,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.8},yazi:{color:"#fff3ea",emissive:"#ffdfe0",on:.42,az:.16}},9:{kor:"#ff4a12",renk:{uKoyu:"#160706",uRenk:"#6b1410",uAcik:"#d8532c"},mat:{metalness:1,clearcoat:1,clearcoatRoughness:.3,envMapIntensity:1.2},yazi:{color:"#3a1006",emissive:"#ff6a26",on:1.9,az:.85,kor:!0}}},Tg=`
#if TIP >= 5
uniform float uKom, uSiv, uYar, uSus; uniform vec3 uYx; uniform mat3 normalMatrix; vec3 gYan, gYan2; vec2 gKose;
vec2 kenar2(vec3 n){ float d = 9., d2 = 9., s = 0.; gYan = gYan2 = vec3(0.); for (int i = 0; i < uYuzN; i++) { vec3 m = uYuz[i].xyz; float c = dot(m, n); if (c > .99 || c < uKom) continue; float q = sqrt(1. - c * c), u = (uYuz[i].w - dot(m, vYer)) / q; vec3 e = (m - n * c) / q; if (u < d) { d2 = d; gYan2 = gYan; d = u; gYan = e; s = dot(vYer, cross(n, e)); } else if (u < d2) { d2 = u; gYan2 = e; } }
  float co = clamp(-dot(gYan, gYan2), -1., 1.), ch = sqrt((1. + co) * .5), sh = sqrt((1. - co) * .5); gKose = vec2((d2 - d) / (2. * ch), (d + d2) / (2. * sh)); return vec2(d, s); }
float kalp(vec2 p){ p.x = abs(p.x); if (p.y + p.x > 1.) return length(p - vec2(.25, .75)) - .35355; vec2 a = p - vec2(0., 1.), b = p - .5 * max(p.x + p.y, 0.); return sqrt(min(dot(a, a), dot(b, b))) * sign(p.x - p.y); }
vec3 rasgele3(vec3 p){ return fract(sin(vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)))) * 43758.5453); }
#endif
#if TIP == 9
// ust uste binen pullar: ucu asagi bakar, ustteki sira alttakini orter. x yanal, y uca dogru, z en yakin ust pulun kenarina uzaklik, w pulun numarasi
vec4 pul(vec2 q){ float bos = 9.; for (float k = 2.; k > -2.; k--) { float r = floor(q.y * 2.) + k, x = q.x - .5 * mod(r, 2.), i = floor(x), dx = x - i - .5, dy = r * .5 - q.y; float d = max(abs(dx) * .92 + max(dy, 0.) * max(dy, 0.) * .52 - .46, -dy - .3); if (d < 0.) return vec4(dx, dy, bos, fract(sin(dot(vec2(i, r), vec2(12.99, 78.2))) * 4375.5)); bos = min(bos, d); } return vec4(0., 0., 0., .5); }
#endif`,Ag=`
#elif TIP == 5
  // yesil kehribar: icinde isik ve ates bocekleri gezer, kenarlarini yosunlu kokler sarar
  vec3 fn = yuzN(n); vec2 k = kenar2(fn);
  for (int i = 0; i < 4; i++) { vec3 p = vYer + ry * son * (float(i) + .5) * .25; vec4 q = texture(uGur, p * .16 + uKay), s = texture(uGur, p * .27 + (q.rga - .5) * .6 + uKay.zxy + vec3(0., uZaman * .01, 0.)); float bul = smoothstep(.36, .8, s.r), dam = pow(1. - abs(s.g * 2. - 1.), 12.), a = 1. - exp(-son * .25 * (.7 + bul * 2.6)); ic += gec * a * (mix(uKoyu, uRenk, bul) * (1.45 - float(i) * .2) + uAcik * dam * bul * .55); kor += gec * a * (dam * 2.4 + bul * .6); gec *= 1. - a; }
  ic += gec * (uKoyu * .6 + uRenk * 1.5 * smoothstep(.1, 1., dot(reflect(ry, sn), vGun)) + uAcik * .5 * smoothstep(.75, 1., dot(reflect(ry, sn), vGun)));
  for (int i = 0; i < 2; i++) { vec3 y = (vYer + ry * son * (i == 0 ? .75 : .38)) * (i == 0 ? 3.6 : 2.6) + uKay * 9. + vec3(0., uZaman * .13, uZaman * .05), h = rasgele3(floor(y)); float u = length(fract(y) - .3 - h * .4); ic += (vec3(.75, 1., .35) * smoothstep(.09, 0., u) * 2.2 + uKor * exp(-u * 9.) * .35) * step(.66, h.x) * (.35 + .65 * sin(uZaman * 1.7 + h.y * 40.)) * (1. - uKul) * (1. - uEk); }
  float kb = texture(uGur, vYer * .8 + uKay).r, inc = texture(uGur, vYer * 3.1 + uKay.yzx).g, tel = texture(uGur, fn * .3 + vec3(k.x * 3.4, k.y * .55, k.x * 2.) + uKay).r, gen = .05 + kb * .13, sc = abs(texture(uGur, vYer * .46 + uKay.zxy).r - .5), sar = (1. - smoothstep(.012, .03, sc)) * smoothstep(.27, .2, k.x);
  float ko = max(smoothstep(gen + .012, gen - .012, k.x), vKenar), od = max(ko, sar); od = mix(od, 1., uEk * .0);
  vec3 kab = mix(vec3(.035, .02, .011), vec3(.17, .105, .055), smoothstep(.25, .75, tel * .7 + inc * .3)); float yos = smoothstep(.46, .6, texture(uGur, vYer * .62 + uKay.yzx).a + (inc - .5) * .55) * (.35 + .65 * ko); kab = mix(kab, mix(mix(vec3(.03, .07, .012), vec3(.21, .36, .05), inc), mix(vec3(.05, .035, .012), vec3(.27, .19, .07), inc), uKul), yos);
  ic *= .35 + .65 * smoothstep(gen, gen + .09, k.x) * smoothstep(.02, .06, sc + smoothstep(.2, .27, k.x)); ic = mix(ic, vec3(dot(ic, vec3(.3, .59, .11))) * vec3(.75, .5, .26) + vec3(.02, .012, .005), uKul);
  gRenk = mix(ic, kab, od); gPuruz = mix(.22 + uKul * .5, .9, od); gCila = (1. - od) * (1. - uKul * .8); gOz = (-gYan * smoothstep(.0, 1., k.x / gen) * 1.1 * ko * (1. - vKenar) + (texture(uGur, vYer * 1.7 + uKay).rga - .5) * 1.1 + (texture(uGur, vYer * 4.6).rga - .5) * .8) * od;
  gKor = (ic * .5 * (1. - uKul * .7) + uKor * uIsik * (kor * kor * 1.3 + pow(1. - saturate(-dot(bak, n)), 2.6) * .5)) * (1. - od) + uKor * uIsik * od * exp(-abs(k.x - gen) * 40.) * .5 * (1. - vKenar);
#elif TIP == 6
  // gumus dikenli cerceve icinde kan dolu kristal: kan sivi gibi calkalanir. uAsagi: sivinin yukarisi, uSiv: yuksekligi
  vec3 fn = yuzN(n); vec2 k = kenar2(fn); vec3 yan = vYer - uAsagi * dot(vYer, uAsagi); float dal = (texture(uGur, yan * .3 + vec3(uZaman * .11)).r - .5) * .07, L = dot(vYer, uAsagi) - uSiv - dal, rD = dot(ry, uAsagi), tS = -L / (abs(rD) < 1e-3 ? 1e-3 : rD); if (tS < 0.) tS = 99.;
  vec3 p2 = vYer + ry * son; float dp = min(son, tS), pus = texture(uGur, vYer * .34 + ry * .2 + uKay + vec3(0., -uZaman * .03, 0.)).r;
  // cam uzerinden suzulmus ince izler
  float iz = smoothstep(.5, .74, texture(uGur, yan * 1.5 + uKay).r) * smoothstep(.75, .0, L) * step(0., L);
  vec3 kan = mix(uAcik * .55, uRenk * .5, 1. - exp(-dp * 1.9)) * (.62 + .75 * pus) + uAcik * .5 * smoothstep(.16, .0, dp) + uAcik * .55 * smoothstep(.2, 1., dot(reflect(ry, sn), vGun)) * exp(-son * .8);
  vec3 bos = uKoyu * .8 + vec3(.035, .022, .028) * smoothstep(-.2, 1., dot(reflect(ry, sn), vGun)) + uRenk * .16 * smoothstep(.45, .8, texture(uGur, p2 * .5 + uKay).r); if (tS < son) { vec3 y = vYer + ry * tS; float yz = pow(1. - abs(rD), 3.); bos = mix(uRenk * .8 + uAcik * .22 * smoothstep(.5, .85, texture(uGur, y * .7 + vec3(uZaman * .2)).r), vec3(.9, .45, .42), yz * .35) * (.55 + .45 * smoothstep(1.1, .2, length(y))); }
  bos = mix(bos, uRenk * .75 + uAcik * .12, iz * .8); float al = smoothstep(.012, -.012, L); ic = mix(bos, kan, al); ic += uAcik * exp(-abs(L) * 42.) * .5 * step(-1.05, uSiv);
  // kabarcik
  { vec3 y = (vYer + ry * dp * .3) * 5.5 - uAsagi * uZaman * (.5 + uIsik * 3.) + uKay * 9., h = rasgele3(floor(y)); float u = length(fract(y) - .3 - h * .4), kab = smoothstep(.16, .12, u) * smoothstep(.05, .13, u); ic += uAcik * kab * step(.8 - uIsik * .3, h.x) * al * .7; }
  float bol = abs(fract(k.y * 3.4) - .5) * 2., dik = .026 + .1 * pow(1. - bol, 2.6) * smoothstep(.1, .3, gKose.y), e = fwidth(k.x) * .8 + .002, cer = max(1. - smoothstep(dik - e, dik + e, k.x), vKenar), asin = texture(uGur, vYer * 1.6 + uKay).r;
  vec3 gum = mix(vec3(.2, .19, .21), vec3(.78, .76, .78), smoothstep(.25, .75, asin)) * (1. - .35 * smoothstep(dik * .6, dik, k.x) * (1. - vKenar)); ic *= .55 + .45 * smoothstep(dik, dik + .04, k.x); ic = mix(ic, vec3(dot(ic, vec3(.33))) + vec3(.05, .047, .05), uKul * .8);
  gRenk = mix(ic * .55, gum, cer); gMetal = cer * .96; gPuruz = mix(.1, .3 + (asin - .5) * .25, cer); gCila = .6 - .6 * cer; gOz = cer * (1. - vKenar) * (-gYan * smoothstep(dik * .5, dik, k.x) * .4) + (texture(uGur, vYer * 2.1).rga - .5) * .16 * cer;
  gKor = (ic * .55 + uKor * uIsik * (al * (.35 + pus * pus * 1.1) + pow(1. - saturate(-dot(bak, n)), 2.4) * .35)) * (1. - cer) + gum * cer * .16 + uKor * uIsik * cer * .05;
#elif TIP == 7
  // isigi yutan kara celik: her yuzde koselere bakan uc hancer, kenarlar jilet gibi. Icinde golge kivrilir
  vec3 fn = yuzN(n); vec2 k = kenar2(fn); gKose.x += (1. - uSus) * 9.; float dum = texture(uGur, vYer * .5 + uKay + vec3(uZaman * .035, -uZaman * .05, 0.) + (g.rga - .5) * .3).r, ince = texture(uGur, vYer * 2.4 + uKay).g, ciz = texture(uGur, fn * .7 + vec3(k.x * .5, k.y * 5., k.x * .5)).r, e = fwidth(gKose.x) * .7 + .0015;
  float l = gKose.y, gv = smoothstep(.05, .26, l) * .036 * step(l, .36) + step(.36, l) * step(l, .382) * .078 + step(.382, l) * step(l, .445) * .013; // agiz, balcak, kabza
  float han = smoothstep(gv + e, gv - e, gKose.x) * step(.052, l) * (1. - vKenar), oyuk = smoothstep(gv + .035, gv, gKose.x) * step(.04, l) * step(l, .5) * (1. - han), agiz = step(l, .36);
  gRenk = mix(uKoyu, uRenk, smoothstep(.4, .85, dum) * .55); gRenk *= 1. - .7 * oyuk; gMetal = .55; gPuruz = .62 + (ince - .5) * .25; vec3 cel = mix(uRenk * 2.2, uAcik, .35 + .45 * ciz); gRenk = mix(gRenk, mix(uRenk * 1.6, cel, agiz), han); gMetal = mix(gMetal, 1., han); gPuruz = mix(gPuruz, .24 + (ciz - .5) * .25, han);
  vec3 yn = normalize(gYan - gYan2 + 1e-4); gOz = yn * han * agiz * .4 + (texture(uGur, vYer * 1.1 + uKay).rga - .5) * .22 * (1. - han);
  float jil = vKenar * smoothstep(.2, .7, ince * .5 + ciz * .6); gRenk = mix(gRenk, uAcik * .9, vKenar * (.45 + .5 * jil)); gPuruz = mix(gPuruz, .16, vKenar); gMetal = mix(gMetal, 1., vKenar); gCila = 0.;
  gKor = gRenk * (han * .22 + vKenar * .1) + uKor * pow(dum, 5.) * .16 * (1. - han) + uKor * (uIsik * (han * agiz * .55 + vKenar * .35 + pow(1. - saturate(-dot(bak, n)), 3.) * .3) + pow(1. - saturate(-dot(bak, n)), 4.) * .05);
#elif TIP == 8
  // gul kuvarsi: ortasinda atan bir kalp, koselerde kakma kucuk kalpler
  if (uYar != 0.) { float y = dot(vYer, uAsagi), s = dot(vYer, uYx) - .27 - (abs(fract(y * 1.35 + .1) - .5) - .25) * .5; if (s * uYar < 0.) discard; }
  if (!gl_FrontFacing) { float q = texture(uGur, vYer * 1.4 + uKay).r; gRenk = mix(uRenk, uAcik, q * .7) * .5; gRenk = mix(gRenk, vec3(dot(gRenk, vec3(.33))) * vec3(1., .92, .95), uKul); gKor = gRenk * .5 + uKor * .25 * (1. - uKul); gPuruz = .6; gCila = 0.; return; }
  vec3 fn = yuzN(n); vec2 k = kenar2(fn);
  for (int i = 0; i < 4; i++) { vec3 p = vYer + ry * son * (float(i) + .5) * .25; vec4 q = texture(uGur, p * .14 + uKay), s = texture(uGur, p * .2 + (q.rga - .5) * .8 + uKay.zxy); float bul = smoothstep(.3, .78, s.r), dam = pow(1. - abs(s.g * 2. - 1.), 18.), a = 1. - exp(-son * .25 * (1.1 + bul * 2.2)); ic += gec * a * (mix(uKoyu, uRenk, bul) * (1.3 - float(i) * .12) + uAcik * dam * .55); kor += gec * a * (dam + bul * .8); gec *= 1. - a; }
  ic += gec * (uRenk * .3 + uAcik * .9 * smoothstep(.3, 1., dot(reflect(ry, sn), vGun)));
  for (int i = 0; i < 2; i++) { vec3 y = (vYer + ry * son * (i == 0 ? .8 : .3)) * (i == 0 ? 6. : 4.2) + uKay * 9., h = rasgele3(floor(y)); ic += vec3(1., .86, .9) * smoothstep(.1, 0., length(fract(y) - .3 - h * .4)) * step(.8, h.x) * (.5 + .5 * sin(uZaman * 2.4 + h.y * 40.)) * gec * 1.6; }
  { // kalp hep kameraya bakar. uGoz: atis
    vec3 e = normalize(vGoz), sa = normalize(cross(uAsagi, e)), yo = normalize(mix(bak, ry, .16)), p = vYer + yo * max(0., -dot(vYer, e) / dot(yo, e)); vec2 q = vec2(dot(p, sa), dot(p, uAsagi)) / (.74 + .1 * uGoz); float d = kalp(q + vec2(0., .5)), ic2 = smoothstep(.02, -.05, d), kab = smoothstep(0., -.3, d); vec3 kc = mix(uKor * vec3(.62, .3, .45), uKor * 1.1 + vec3(.25, .12, .12) * kab, .25 + .75 * uGoz) * (.55 + .6 * kab + .25 * smoothstep(.3, .7, texture(uGur, vec3(q * .5, uZaman * .1)).r)); ic = mix(ic, kc, ic2 * (.38 + .57 * uGoz) * (1. - uEk)); ic += (uKor * exp(-max(d, 0.) * 7.) * (.05 + uGoz * .4) + uAcik * exp(-abs(d) * 34.) * (.12 + uGoz * .5)) * (1. - uKul) * (1. - uEk); }
  float ef = fwidth(gKose.x) * .8 + .002, kk = kalp(vec2(gKose.x, gKose.y - .15) / .15), kak = uSus * smoothstep(ef * 5., -ef * 5., kk) * (1. - vKenar), kc2 = uSus * (1. - smoothstep(ef * 5., ef * 12., abs(kk))) * (1. - vKenar), kon = uSus * (1. - smoothstep(.0, ef * 9. + .1, abs(kk - .12))) * (1. - vKenar), cz = 1. - smoothstep(.006 - ef, .006 + ef, abs(k.x - .055));
  ic = mix(ic, vec3(dot(ic, vec3(.3, .59, .11))) * vec3(.8, .74, .78) + vec3(.03, .026, .03), uKul * .92); vec3 inci = mix(uAcik, vec3(1., .93, .92), .4) * mix(1., .55, uKul); gRenk = mix(ic, inci * .8, max(cz * (1. - vKenar) * mix(1., smoothstep(.3, .36, gKose.y), uSus) * .8, kc2)); gRenk = mix(gRenk, mix(uKor * vec3(.75, .12, .22), vec3(.06, .055, .06), uKul) * (.6 + .8 * smoothstep(0., -.35, kk)), kak * (1. - kc2)); gRenk *= 1. - kon * .22 * (1. - kc2); gRenk = mix(gRenk, mix(uRenk * .9, uAcik, .14) * mix(1., .4, uKul), vKenar * .75);
  gPuruz = .2 + vKenar * .1 + uKul * .45; gCila = 1. - uKul * .8; gKor = gRenk * (.4 - .2 * uKul) + uKor * uIsik * (kor * .5 + kak * .8 + vKenar * .25 + pow(1. - saturate(-dot(bak, n)), 2.6) * .5) * (1. - uKul);
#elif TIP == 9
  // ejderha yumurtasi gibi ust uste pullar, aralarindan kor sizar. Rakamin cevresi yanmis kara
  vec3 fn = yuzN(n), V = abs(fn.y) > .96 ? vec3(1., 0., 0.) : vec3(0., 1., 0.); vec2 k = kenar2(fn); V = normalize(V - fn * dot(V, fn)); vec3 W = cross(V, fn), mr = fn * dot(vYer, fn); vec2 q = vec2(dot(vYer, W), dot(vYer, V)) * 4.1 + (texture(uGur, vYer * .5 + uKay).rg - .5) * .35 + fn.xz * 3.; vec4 s = pul(q); float ince = texture(uGur, vYer * 3.2 + uKay).g, uz = length(vYer - mr);
  float uc = clamp(s.y * .8 + .3, 0., 1.), yk = smoothstep(.0, .16, s.z), sirt = exp(-abs(s.x) * 14.); gRenk = mix(uKoyu, uRenk, uc * (.55 + .6 * s.w)); gRenk = mix(gRenk, uAcik, smoothstep(.62, 1., uc) * .5 + sirt * uc * .2); gRenk *= (.25 + .75 * yk) * (.75 + .5 * ince);
  float mer = smoothstep(.36, .2, uz) * (1. - uEk * .3); gRenk *= 1. - .72 * mer; gMetal = .45; gPuruz = .42 + (ince - .5) * .35; gCila = .55 * yk; gOz = (W * s.x * 1.5 - V * (uc - .35) * .75) * (1. - vKenar) * (1. - .5 * mer) + (texture(uGur, vYer * 2.7).rga - .5) * .2;
  float ho = texture(uGur, vYer * .45 + uKay + vec3(0., -uZaman * .09, uZaman * .04)).r, nab = smoothstep(.32, .75, ho), yar = exp(-s.z * 15.); vec3 boy = mix(vec3(.13, .07, .055), vec3(.42, .27, .19), smoothstep(.3, .7, texture(uGur, vec3(k.y * 1.4, k.x * 2., 0.) + uKay).r)); gRenk = mix(gRenk, boy, vKenar); gMetal *= 1. - vKenar; gPuruz = mix(gPuruz, .5, vKenar);
  gKor = (uKor * yar * (.3 + 1.5 * nab) + vec3(1., .5, .12) * pow(yar, 3.) * nab * .9) * (1. - vKenar) * (1. - .55 * mer) * (.75 + uIsik * 1.6) + uKor * uIsik * (uc * .28 + .1) * (.4 + nab) + uKor * vKenar * (.03 + uIsik * .2) * nab;
  float kul = smoothstep(-.05, .25, uKul * 1.5 - g.r * .6 - ince * .45); gRenk = mix(gRenk, mix(vec3(.05, .047, .046), vec3(.42, .4, .385), ince * .5 + uc * .4) * (.45 + .55 * yk) * (1. - .7 * mer), kul); gMetal *= 1. - kul; gPuruz = mix(gPuruz, .95, kul); gCila *= 1. - kul; gKor *= (1. - kul) * (1. - uKul * .6); gKor += uKor * 1.6 * smoothstep(.0, .5, kul) * smoothstep(1., .5, kul) * step(.001, uKul);
`,Eg=`
#if TIP == 9
    gKor += (uKor * 1.8 + vec3(.5, .3, .05)) * smoothstep(.06, 0., e);
#elif TIP == 7
    gKor += uKor * .5 * smoothstep(.035, 0., e);
#endif`;var pw=.045,mw="Texturina,Georgia,serif",Sd={};function Cg(i){if(Sd[i])return Sd[i];let t=Yo(i),e=[],n=[],s=[],r=(l,c,u,d)=>{c[0].clone().sub(l[0]).cross(u[0].clone().sub(l[0])).dot(l[0])<0&&([c,u]=[u,c]);for(let f of[l,c,u])e.push(...f[0].toArray()),n.push(...f[1].toArray()),s.push(d)},o=t.yuz.map(l=>{let c=9;return l.k.forEach((u,d)=>{let h=t.v[u],f=t.v[l.k[(d+1)%l.k.length]].clone().sub(h).normalize(),p=l.m.clone().sub(h);c=Math.min(c,p.addScaledVector(f,-p.dot(f)).length())}),new Map(l.k.map(u=>[u,l.m.clone().lerp(t.v[u],1-pw/c)]))});t.yuz.forEach((l,c)=>{let u=h=>l.n.clone().lerp(t.v[h].clone().normalize(),.13).normalize(),d=l.k.length;l.k.forEach((h,f)=>{let p=l.k[(f+1)%d];r([l.m,l.n],[o[c].get(h),u(h)],[o[c].get(p),u(p)],0)})});for(let l=0;l<t.yuz.length;l++)for(let c=l+1;c<t.yuz.length;c++){let u=t.yuz[l].k.filter(g=>t.yuz[c].k.includes(g));if(u.length!==2)continue;let[d,h]=u,f=[o[l].get(d),t.yuz[l].n],p=[o[l].get(h),t.yuz[l].n],v=[o[c].get(h),t.yuz[c].n],m=[o[c].get(d),t.yuz[c].n];r(f,p,v,1),r(f,v,m,1)}t.v.forEach((l,c)=>{let u=l.clone().normalize(),d=new F(1,.3,.2).cross(u).normalize(),h=u.clone().cross(d),f=t.yuz.map((v,m)=>v.k.includes(c)?[o[m].get(c),v.n]:null).filter(Boolean).sort((v,m)=>Math.atan2(v[0].dot(h),v[0].dot(d))-Math.atan2(m[0].dot(h),m[0].dot(d))),p=[f.reduce((v,m)=>v.add(m[0]),new F).divideScalar(f.length).multiplyScalar(1.012),u];f.forEach((v,m)=>r(p,v,f[(m+1)%f.length],1))});let a=new Se;return a.setAttribute("position",new ee(e,3)),a.setAttribute("normal",new ee(n,3)),a.setAttribute("aKenar",new ee(s,1)),Sd[i]=a}var gw=`attribute float aKenar; varying vec3 vYer, vGoz, vNl, vGun; varying float vKenar; uniform float uErime, uZaman; uniform vec3 uAsagi; uniform highp sampler3D uGur;
#if TIP == 4
// bosluga cekilir: ortasi once gider, kenarlari donerek pesinden akar. uAsagi kameraya bakar
vec3 erit(vec3 p){ float e = uErime, z = dot(p, uAsagi); vec3 y = p - uAsagi * z; float r = length(y), k = smoothstep(r * .42, .42 + r * .58, e), a = e * e * (5.2 - r * 2.4) + k * 1.6; y = y * cos(a) + cross(uAsagi, y) * sin(a); return y * (1. - k) * (1. + e * .25 * (1. - k)) + uAsagi * (z * (1. - e * .75) - k * 1.1); }
#else
// murekkep gibi asagi akar: once kosesi yuvarlanir, sonra coker, alti yayilir, yer yer damlar
vec3 erit(vec3 p){ float e = uErime, y = dot(p, uAsagi), ko = texture(uGur, (p - uAsagi * y) * .72 + .3).r; vec3 yan = p - uAsagi * y; p = mix(p, normalize(p) * .98, smoothstep(0., .35, e) * .8); y = dot(p, uAsagi); yan = p - uAsagi * y; float c = smoothstep(.1, 1., e), dam = smoothstep(.52, .8, ko) * smoothstep(.25, 1., e) * (1. - smoothstep(-.2, .7, y)); return yan * (1. + c * .34 - dam * .25) + uAsagi * (mix(y, -.78 + (y + 1.) * .16, c) - dam * (.42 + ko * .4)); }
#endif`,xw=`
varying vec3 vYer, vGoz, vNl, vGun; varying float vKenar; uniform highp sampler3D uGur; uniform vec4 uYuz[20]; uniform int uYuzN;
uniform vec3 uKoyu, uRenk, uAcik, uKor, uKay, uOn, uAsagi; uniform float uEk, uIsik, uKul, uCat, uEri, uSonuk, uZaman, uMur, uErime, uGoz; float gCat, gPuruz, gMetal, gCila; vec3 gRenk, gKor, gEgri, gOz; // gOz: zarin uzayinda egim
// d: yuz kenarina uzaklik, s: kenar boyunca yer
vec2 kenar(vec3 n){ float d = 9., s = 0.; for (int i = 0; i < uYuzN; i++) { vec3 m = uYuz[i].xyz; float c = dot(m, n); if (c > .99 || c < -.99) continue; float u = (uYuz[i].w - dot(m, vYer)) / sqrt(1. - c * c); if (u < d) { d = u; s = dot(vYer, normalize(cross(n, m))); } } return vec2(d, s); }
vec3 yuzN(vec3 n){ float en = -2.; vec3 r = n; for (int i = 0; i < uYuzN; i++) { float c = dot(uYuz[i].xyz, vYer) - uYuz[i].w; if (c > en) { en = c; r = uYuz[i].xyz; } } return r; }${Tg}
void govde(){
  vec3 bak = normalize(vYer - vGoz), n = normalize(vNl); vec4 g = texture(uGur, vYer * .21 + uKay); gEgri = gOz = vec3(0.); gKor = vec3(0.); gMetal = 0.; gCila = 1.;
  float kr = texture(uGur, vYer * .3 + uKay.yzx + (g.rga - .5) * .09).b, ac = smoothstep(0., .5, uCat * 3.1 - distance(vYer, uOn)); gCat = ac * (1. - smoothstep(.05, .13 + .06 * uCat, kr));
#if TIP == 1 || TIP == 4 || TIP == 5 || TIP == 6 || TIP == 8
  // isik yuzden kirilip iceri girer, dumanin icinden gecer, arka yuzlerden geri doner
  vec3 ry = refract(bak, n, .66), sn = -bak; float son = 3.;
  for (int i = 0; i < uYuzN; i++) { float d = dot(uYuz[i].xyz, ry); if (d > .001) { float t = (uYuz[i].w - dot(uYuz[i].xyz, vYer)) / d; if (t < son) { son = max(t, 0.); sn = uYuz[i].xyz; } } }
  float ad = son / 5., gec = 1., kor = 0.; vec3 ic = vec3(0.);
#endif
#if TIP == 1
  for (int i = 0; i < 5; i++) {
    vec3 p = vYer + ry * ad * (float(i) + .5); vec4 q = texture(uGur, p * .15 + uKay), s = texture(uGur, p * .24 + (q.rga - .5) * .5 + uKay.zxy + vec3(0., uZaman * .014, 0.));
    float duman = smoothstep(.38, .76, s.r), damar = pow(1. - abs(s.g * 2. - 1.), 14.), a = 1. - exp(-ad * (1. + duman * 3.2));
    ic += gec * a * (mix(uKoyu, uRenk, duman * duman) * (1.3 - float(i) * .16) + uAcik * damar * duman * .9); kor += gec * a * (damar * 3. + duman * .55); gec *= 1. - a;
  }
  float donen = dot(reflect(ry, sn), vGun); ic += gec * (uKoyu * .6 + uRenk * (.06 + 1.7 * smoothstep(.2, 1., donen)) + uAcik * .9 * smoothstep(.8, 1., donen));
  // kenarlar altin degil, ayni tasin asinmis hali
  float asin = smoothstep(.42, .8, texture(uGur, vYer * 1.1 + uKay).r * .6 + texture(uGur, vYer * 2.7).g * .4); gRenk = mix(ic, mix(uRenk, uAcik, .45 + .55 * asin), vKenar * (.16 + .62 * asin));
  gPuruz = .3 + (asin - .5) * .22 + vKenar * .1 + uKul * .55; gCila = 1. - uKul * .9;
  gRenk = mix(gRenk, vec3(dot(gRenk, vec3(.3, .59, .11))) * .8 + vec3(.06, .055, .05), max(uKul, uSonuk * .8));
  gKor = gRenk * .42 * (1. - uKul * .7) + uKor * uIsik * (kor * kor * 1.5 + pow(1. - saturate(-dot(bak, n)), 2.6) * .5 + vKenar * .22);
#elif TIP == 4
  // kara cam: icinde agir agir donen mor bir bosluk, uzak yildizlar, bazen de disari bakan bir goz
  for (int i = 0; i < 5; i++) {
    vec3 p = vYer + ry * ad * (float(i) + .5); float don = uZaman * .16 + 1.5 / (length(p) + .45), si = sin(don), co = cos(don); vec3 r = vec3(co * p.x - si * p.z, p.y, si * p.x + co * p.z);
    vec4 q = texture(uGur, r * .17 + uKay), s = texture(uGur, r * .27 + (q.rga - .5) * .55 + uKay.zxy); float bul = smoothstep(.47, .8, s.r), dam = pow(1. - abs(s.g * 2. - 1.), 16.), a = 1. - exp(-ad * (.45 + bul * 3.4));
    ic += gec * a * (mix(uKoyu, uRenk, bul) * (1.25 - float(i) * .14) + uAcik * dam * bul * .75); kor += gec * a * (dam * 2.2 + bul * .7); gec *= 1. - a;
  }
  for (int i = 0; i < 2; i++) { vec3 y = (vYer + ry * son * (i == 0 ? .96 : .5)) * (i == 0 ? 6.5 : 4.5) + uKay * 9., h = fract(sin(vec3(dot(floor(y), vec3(127.1, 311.7, 74.7)), dot(floor(y), vec3(269.5, 183.3, 246.1)), dot(floor(y), vec3(113.5, 271.9, 124.6)))) * 43758.5453); ic += (uAcik + .3) * smoothstep(.12, .0, length(fract(y) - .3 - h * .4)) * step(.76, h.x) * (.55 + .45 * sin(uZaman * 2. + h.y * 40.)) * 1.5 * gec * (1. - uEk); }
  ic += gec * uRenk * .5 * smoothstep(.1, 1., dot(reflect(ry, sn), vGun));
  if (uGoz > .001) { // gozun duzlemi zarin ortasinda, hep kameraya doner. uAsagi burada zarin uzayinda yukari
    vec3 e = normalize(vGoz), sa = normalize(cross(uAsagi, e)), yo = normalize(mix(bak, ry, .16)), p = vYer + yo * max(0., -dot(vYer, e) / dot(yo, e)); vec2 g2 = vec2(dot(p, sa), dot(p, uAsagi)) / .8; float kb = max(0., 1. - g2.x * g2.x), ka = min(.58 * pow(kb, .85) * uGoz - g2.y, g2.y + .52 * pow(kb, 1.1) * uGoz), R = length(g2), li = texture(uGur, vec3(g2 / max(R, .01) * 1.1, R * .3)).r;
    float icte = smoothstep(0., .05, ka) * step(abs(g2.x), 1.), iris = smoothstep(.53, .47, R), yar = smoothstep(.0, .05, abs(g2.x) - .13 * sqrt(max(0., 1. - g2.y * g2.y * 4.6))); ic = mix(ic, uKoyu * .6 + iris * yar * (mix(uRenk, uKor, li) * (1.1 + smoothstep(.5, .16, R)) + uAcik * pow(li, 3.) * .8), icte * .94); ic += uKor * exp(-abs(ka) * 26.) * step(abs(g2.x), 1.02) * min(1., uGoz * 3.) * .9; }
  vec2 k = kenar(yuzN(n)); float e4 = fwidth(k.x) * .8 + .002, ciz = (1. - smoothstep(.008 - e4, .008 + e4, abs(k.x - .088))) * (1. - vKenar), asin = smoothstep(.4, .75, texture(uGur, vYer * 1.4 + uKay).r);
  gRenk = mix(ic, uKoyu * 1.5 + uRenk * .35 * asin, vKenar * .8); gRenk = mix(gRenk, vec3(dot(gRenk, vec3(.33))) * .5 + vec3(.03, .028, .035), uSonuk * .8); gPuruz = .16 + vKenar * .12 + asin * .05; gCila = .7 - uSonuk * .4;
  gKor = (ic * .42 + mix(uKor, uAcik, .35) * ciz * (.2 + uIsik * 1.1) + uKor * (vKenar * (.03 + .1 * asin) + pow(1. - saturate(-dot(bak, n)), 3.) * .16)) * (1. - uSonuk * .85) + uKor * uIsik * (kor * kor * .8 + vKenar * .22);
  gCat = ac * (1. - smoothstep(.012, .05 + .03 * uCat, kr)); gKor += (uKor * 2. + uAcik * .45) * gCat * min(1., uCat * 2.);
#elif TIP == 2
  // eski kemik: lifli, gozenekli, kenarlari elde asinmis. Yuzlere murekkepli cerceve oyulmus
  float lif = texture(uGur, vYer * vec3(.5, 1.9, .5) + uKay).r, leke = texture(uGur, vYer * .33 + uKay.zxy).a, goz = smoothstep(.74, .9, texture(uGur, vYer * vec3(2.9, 1.2, 2.9) + uKay).g);
  gRenk = mix(uAcik, uRenk, smoothstep(.3, .8, lif) * .55 + smoothstep(.45, .85, leke) * .6); gRenk = mix(gRenk, uKoyu, goz * .5); vec3 fn = yuzN(n); vec2 k = kenar(fn); float e = fwidth(k.x) * .8 + .002, ince = texture(uGur, vYer * 2.3).r;
  gRenk = mix(gRenk, uKoyu, (1. - smoothstep(.0, .16, k.x)) * .5 * (1. - vKenar)); gRenk = mix(gRenk, uAcik * 1.06, vKenar * smoothstep(.3, .6, ince));
  float dis = 1. - smoothstep(.013 - e, .013 + e, abs(k.x - .105)), ic2 = 1. - smoothstep(.007 - e, .007 + e, abs(k.x - .19)), tk = abs(fract(k.y * 11.) - .5) * 2., dis2 = smoothstep(-.06, .06, tk - (k.x - .11) / .056) * step(.105, k.x) * step(k.x, .168);
  float oy = max(max(dis, ic2 * .85), dis2 * .8) * smoothstep(.2, .5, ince + .12) * (1. - vKenar); gRenk = mix(gRenk, mix(vec3(.46, .38, .27), uKor * .32, step(.3, uAcik.r)), oy * .9); gPuruz = .5 + goz * .3 + oy * .3; gCila = .4;
  gEgri = (texture(uGur, vYer * 1.3 + uKay).rga - .5) * .12;
  // 1 gelince murekkep rakamdan disari sizar, zari kaplar
  float mu = smoothstep(-.02, .05, uMur * 3.6 - .25 - distance(vYer, uOn) - (g.r - .5) * 1.3 - (ince - .5) * .25) * step(.001, uMur); gRenk = mix(gRenk, vec3(.012, .009, .011), mu); gPuruz = mix(gPuruz, .16, mu); gCila = mix(gCila, 1., mu); gEgri *= 1. - mu;
  gRenk = mix(gRenk, vec3(dot(gRenk, vec3(.33))) * .42, uSonuk); gRenk *= mix(vec3(1.), uAcik, .0); gKor = uKor * uIsik * oy * 1.1;${Ag}#else
  // cekicle dovulmus kara demir: ezik ezik yuzey, kalin cerceve, asinmis kenar
  vec3 fn = yuzN(n); vec2 k = kenar(fn); float ezik = texture(uGur, vYer * .95 + uKay).r, ince = texture(uGur, vYer * 2.6 + uKay).g, cer = 1. - smoothstep(.115, .125, k.x), yiv = 1. - smoothstep(.012, .02, abs(k.x - .128));
  gEgri = (texture(uGur, vYer * .85 + uKay).rga - .5) * mix(1.15, .4, max(cer, vKenar)) + (texture(uGur, vYer * 3.1).rga - .5) * .2;
  gRenk = mix(uKoyu, uRenk, smoothstep(.25, .8, ezik)); gRenk = mix(gRenk, uRenk * 1.35, cer * .55); gRenk = mix(gRenk, uAcik, vKenar * (.3 + .7 * smoothstep(.35, .65, ince))); gRenk *= 1. - .8 * yiv * (1. - vKenar);
  gMetal = .92; gPuruz = mix(.5, .4, cer) + (ince - .5) * .3 - vKenar * .12; gCila = 0.;
  float isi = smoothstep(.0, .5, uIsik * 1.5 - distance(vYer, uOn) * .42 - g.r * .75 + .1), ho = texture(uGur, vYer * .5 + uKay + vec3(0., uZaman * .03, 0.)).r;
  float kab = smoothstep(.35, .7, ho * .6 + ince * .4); gKor = uKor * isi * isi * (.06 + .95 * kab) * (.36 + uIsik * .42) + mix(uKor, vec3(1., .85, .75), .5) * pow(isi, 4.) * kab * max(0., uIsik - .9) * .9 + uKor * yiv * (1. - vKenar) * min(uIsik, 1.) * 1.8;
  float pas = smoothstep(-.05, .22, uKul * 1.55 - g.r * .7 - ince * .5); vec3 pr = mix(vec3(.17, .065, .03), vec3(.34, .13, .055), ince); pr = mix(pr, vec3(.07, .04, .03), smoothstep(.55, .8, ezik) * .7); gRenk = mix(gRenk, pr, pas); gMetal *= 1. - pas; gPuruz = mix(gPuruz, .95, pas); gEgri += (texture(uGur, vYer * 4.3).rga - .5) * pas * .9; gKor *= 1. - pas; gRenk = mix(gRenk, gRenk * .35, uSonuk); gRenk *= 1. - .8 * isi;
#endif
#if TIP >= 5
  gRenk = mix(gRenk, vec3(dot(gRenk, vec3(.33))) * .5, uSonuk * .85); gKor *= 1. - uSonuk * .85;
#endif
  gRenk *= 1. - .93 * gCat; gPuruz = clamp(gPuruz + gCat, .05, 1.); gCila *= 1. - gCat;
  if (uEri > 0.) { float e = g.r * .55 + kr * .3 + dot(vYer, uAsagi) * uErime * .38 - uEri; if (e < 0.) discard; gRenk *= smoothstep(0., .1, e);
#if TIP == 4
    gKor = gKor * smoothstep(0., .1, e) + (uKor * 1.6 + uAcik * .5) * smoothstep(.07, 0., e);
#endif${Eg}
  }
}`,yw=i=>i.kom??=Math.min(...i.yuz.flatMap((t,e)=>i.yuz.filter((n,s)=>e!==s&&t.k.filter(r=>n.k.includes(r)).length===2).map(n=>t.n.dot(n.n))))-.02,hn=i=>new Tt(i),wd={};function Ad(i,t=3){if(wd[i])return wd[i];let e=Cg(i),n=["position","normal","aKenar"].map(c=>e.attributes[c]),s=[],r=c=>n.flatMap(u=>Array.from({length:u.itemSize},(d,h)=>u.array[c*u.itemSize+h])),o=(c,u)=>c.map((d,h)=>(d+u[h])/2);for(let c=0;c<n[0].count;c+=3)s.push([r(c),r(c+1),r(c+2)]);for(let c=0;c<t;c++)s=s.flatMap(([u,d,h])=>{let f=o(u,d),p=o(d,h),v=o(h,u);return[[u,f,v],[f,d,p],[v,p,h],[f,p,v]]});let a=s.flat(),l=new Se;return l.setAttribute("position",new ee(a.flatMap(c=>c.slice(0,3)),3)),l.setAttribute("normal",new ee(a.flatMap(c=>c.slice(3,6)),3)),l.setAttribute("aKenar",new ee(a.map(c=>c[6]),1)),wd[i]=l}function vw(i,t,e,n){let s={},r=new Tt(i);r.getHSL(s);let o=s.s<.08,a=(m,g)=>new Tt().setHSL(s.h,o?s.s:Math.min(1,m),g),l=n===2||n===1&&t,c=n===1&&!t&&r.r*.2126+r.g*.7152+r.b*.0722>.36,u=l?2:n,d=Nr[n],h=d?Object.fromEntries(Object.entries(d.renk).map(([m,g])=>[m,hn(g)])):l?n===2&&t?{uKoyu:hn("#1c130d"),uRenk:hn("#3f2c1e"),uAcik:hn("#6a4e38")}:{uKoyu:hn("#5b4a38"),uRenk:hn("#98836a"),uAcik:hn("#d8cbb2")}:n===4?{uKoyu:hn(t?"#170c24":"#050208"),uRenk:hn(t?"#46246e":"#470f7c"),uAcik:hn("#cda6f5")}:n===3?{uKoyu:hn("#4b484b"),uRenk:hn("#8d898c"),uAcik:hn("#e0d9d0")}:c?{uKoyu:a(s.s*.9,s.l*.55),uRenk:r.clone(),uAcik:a(s.s,Math.min(.95,s.l+.2))}:{uKoyu:a(s.s,Math.max(.012,s.l*.07)),uRenk:a(s.s*.95,Math.min(.33,Math.max(.22,s.l*.8))),uAcik:a(s.s*.8,Math.min(.68,s.l+.24))},f=Array.from({length:20},(m,g)=>{let y=e.yuz[g];return y?new le(y.n.x,y.n.y,y.n.z,y.u):new le}),p=Object.fromEntries(Object.entries({...h,uKor:d?hn(d.kor):n===1&&t?hn("#3a2416"):_w(i),uKay:new F(Math.random(),Math.random(),Math.random()),uOn:new F,uAsagi:new F(0,1,0),uGur:Lr(),uYuz:f,uYuzN:e.yuz.length,uEk:t?1:0,uIsik:0,uKul:0,uCat:0,uEri:0,uSonuk:0,uMur:0,uErime:0,uGoz:0,uZaman:0,...d&&{uKom:yw(e),uSiv:.16,uYar:0,uSus:e.yuz.length===4||e.yuz.length===10?0:1,uYx:new F(1,0,0)}}).map(([m,g])=>[m,{value:g}])),v=new xo({color:16777215,roughness:.4,metalness:u===3?1:0,clearcoat:u===3?0:1,clearcoatRoughness:u===2?.35:.06,envMapIntensity:u===3?2.3:u===4?.7:.85,...d?.mat,side:n===8?Ie:gi});return v.userData={U:p,acikMi:c,TIP:u},v.defines={...v.defines,TIP:u},v.onBeforeCompile=m=>{Object.assign(m.uniforms,p),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
`+gw).replace("#include <begin_vertex>",`#include <begin_vertex>
      vYer = position; vNl = normal; vKenar = aKenar; vGoz = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; vGun = normalize(transpose(mat3(modelMatrix)) * vec3(-.35, .9, .1));
      #if TIP == 2 || TIP == 4
      if (uErime > 0.) transformed = erit(position);
      #endif`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      #if TIP == 2 || TIP == 4
      if (uErime > 0.) { vec3 t1 = normalize(cross(normal, abs(normal.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), t2 = cross(normal, t1), o0 = erit(position); objectNormal = normalize(mix(normal, normalize(cross(erit(position + t1 * .05) - o0, erit(position + t2 * .05) - o0)), min(1., uErime * 2.5))); }
      #endif`),m.fragmentShader=m.fragmentShader.replace("#include <common>","#include <common>"+xw).replace("#include <color_fragment>",`#include <color_fragment>
govde(); diffuseColor.rgb = gRenk * (TIP == 1 ? .75 : 1.);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(gPuruz, .05, 1.);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = gMetal;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(normal + gEgri);
#if TIP >= 5
{ float l = length(gOz); if (l > .001) normal = normalize(normal + normalize(normalMatrix * gOz) * l); }
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += gKor;`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat *= saturate(gCila);
#endif`)},v.customProgramCacheKey=()=>"zar"+u,v}var Wn="#9340f0";function _w(i){let t={};return new Tt(i).getHSL(t),t.s<.15?new Tt("#d8301a"):new Tt().setHSL(t.h,Math.max(.8,t.s),.5)}var Td={},Mw=new sn(1,1),de=192;function Rg(i,t){let e=2*t+1;for(let n=0;n<2;n++)for(let[s,r]of[[1,de],[de,1]]){let o=new Float32Array(i.length);for(let a=0;a<de;a++){let l=0,c=a*r;for(let u=-t;u<=t;u++)l+=i[c+Math.min(de-1,Math.max(0,u))*s];for(let u=0;u<de;u++)o[c+u*s]=l/e,l+=i[c+Math.min(de-1,u+t+1)*s]-i[c+Math.max(0,u-t)*s]}i=o}return i}function Ed(i,t,e){let n=i+(t?"k":e?"i":"");if(Td[n])return Td[n];let s=document.createElement("canvas");s.width=s.height=de;let r=s.getContext("2d",{willReadFrequently:!0}),o=i==="6"||i==="9";r.font=`700 ${i.length>1?118:146}px ${mw}`,r.textAlign="center",r.textBaseline="alphabetic",r.fontVariantNumeric="lining-nums";let a=r.measureText(i),l=de/2+(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2-(o?7:0);r.fillStyle="#fff",r.fillText(i,de/2+(a.actualBoundingBoxLeft-a.actualBoundingBoxRight)/2,l),o&&r.fillRect(de/2-30,l+13,60,8);let c=r.getImageData(0,0,de,de),u=Float32Array.from({length:de*de},(_,S)=>c.data[S*4+3]/255),d=Rg(u,2),h=Rg(u,5),f=r.createImageData(de,de),p=wi("boya"+i),v=document.createElement("canvas"),m=document.createElement("canvas"),g=document.createElement("canvas");for(let _ of[v,m,g])_.width=_.height=de;let y=r.createImageData(de,de);for(let _=0;_<de*de;_++){let S=_%de,b=_/de|0,x=u[_],w=Math.min(1,Math.max(0,(h[_]-.45)*2.4)),I=(.62+.38*w)*(.94+p()*.1),T=Math.min(1,h[_]*1.5)*(t?.25:.8),P=x+(1-x)*T;for(let O=0;O<3;O++)c.data[_*4+O]=255*I*x/Math.max(P,.001),y.data[_*4+O]=255*(e?Math.min(1,x*(.55+.45*w)+h[_]*.3):x);c.data[_*4+3]=P*255,y.data[_*4+3]=255;let B=(O,V)=>d[Math.min(de-1,Math.max(0,V))*de+Math.min(de-1,Math.max(0,O))],R=(B(S+1,b)-B(S-1,b))*3.4,N=(B(S,b-1)-B(S,b+1))*3.4,D=Math.hypot(R,N,1);f.data.set([(R/D*.5+.5)*255,(N/D*.5+.5)*255,(1/D*.5+.5)*255,255],_*4)}v.getContext("2d").putImageData(c,0,0),m.getContext("2d").putImageData(f,0,0),g.getContext("2d").putImageData(y,0,0);let M=(_,S)=>{let b=new Oi(_);return S&&(b.colorSpace=qe),b.anisotropy=8,b};return Td[n]={map:M(v,1),normalMap:M(m),emissiveMap:M(g,1)}}var bw=(i,t)=>i.yuzluk?t===10?"00":t+"0":i.birlik?String(t%10):String(t);function Or(i,t,e,n=1){let s=Yo(i.b),r=new nn,o=vw(t,e,s,n),a=new Qt(Cg(i.b),o);a.castShadow=!0,r.add(a);let{acikMi:l,TIP:c,U:u}=o.userData,d=Nr[n]?.yazi,h=n===3||!!d?.kor,f=u.uKor.value.clone().multiplyScalar(c===2&&n===2?.2:.12),p=d?new Tt(d.color):c===2?e&&n===2?new Tt("#cfc0a4"):f:h?new Tt("#3a1410"):n===4?new Tt("#e2d6ff"):new Tt(l?"#22120a":"#efe0bd"),v=[],m=[...s.ad],g=m.length,y=(I,T)=>{let P=m.indexOf(I),B=m.indexOf(T);m[P]=T,m[B]=I},M=m[i.ust];M!==i.s&&(y(M,i.s),i.b!==4&&M+i.s!==g+1&&y(g+1-M,g+1-i.s));let _=(I,T,P,B,R,N)=>{let D=new zn({...Ed(I,l||c===2&&!(e&&n===2),h),color:p,emissive:d?d.emissive:h?e?new Tt("#6b625c"):u.uKor.value:c===2||l?"#000":n===4?"#b596ff":"#e9d5a8",emissiveIntensity:d?(N?d.on:d.az)*(e?.6:1):h?N?1.5:.7:n===4?N?.85:.3:N?.34:.1,normalScale:new zt(.9,.9),metalness:0,roughness:.72,envMapIntensity:.7,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),O=new Qt(Mw,D);B=B.clone().addScaledVector(P,-B.dot(P)).normalize(),O.quaternion.setFromRotationMatrix(new te().makeBasis(B.clone().cross(P),B,P)),O.position.copy(T).addScaledVector(P,.006),O.scale.setScalar(R),r.add(O),v.push(D),D.userData.m=O,N&&(D.userData.on=!0)};s.yuz.forEach((I,T)=>{if(i.b===4)for(let P of I.k){let B=s.v[P].clone().sub(I.m);_(String(m[P]),I.m.clone().addScaledVector(B,.47),I.n,B,.56,m[P]===i.s)}else _(bw(i,m[T]),i.b===10?I.m.clone().addScaledVector(I.y,.1):i.b===20?I.m.clone().addScaledVector(I.y,-.03):I.m,I.n,I.y,{6:1.05,8:.82,10:.68,12:.76,20:.62}[i.b],T===i.ust)});let S=i.ust,b=i.b===4?s.yuz.find(I=>I.k.includes(S)):s.yuz[S],x=s.yon[S].clone(),w=i.b===4?s.v[S].clone().sub(b.m):b.y.clone();return w.addScaledVector(x,-w.dot(x)).normalize(),u.uOn.value.copy(i.b===4?b.m:s.yuz[S].m),r.userData={mz:o,U:u,yazilar:v,f:s,ad:m,taban:new ae().setFromRotationMatrix(new te().makeBasis(w.clone().cross(x),w,x)).invert(),d4:i.b===4},r}function Ic(i){i.userData.mz.dispose(),i.userData.yazilar.forEach(t=>t.dispose())}function Ig(i,t){for(let e of[i.userData.mz,...i.userData.yazilar])e.transparent=!0,e.opacity=t}var Sw=new sn(1,1),Ko={transparent:!0,depthWrite:!1,blending:ei,blendSrc:$e,blendDst:Vn,blendSrcAlpha:$e,blendDstAlpha:Vn,premultipliedAlpha:!0},qn=(i,t,e,n={})=>()=>{let s=new Qt(Sw,new Ce({...Ko,uniforms:{uGur:{value:Lr()},uT:{value:-1},uCik:{value:0},uKart:{value:new F(0,0,-99)},...Object.fromEntries(Object.entries(n).map(([r,o])=>[r,{value:o()}]))},vertexShader:`varying vec2 vP; void main(){ vP = (uv - .5) * ${2*i}.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vP; uniform highp sampler3D uGur; uniform float uT, uCik; uniform vec3 uKart; ${t}
float kart(){ return 1. - smoothstep(uKart.z + 2., uKart.z - 7., gl_FragCoord.y) * smoothstep(uKart.x - 2., uKart.x + 5., gl_FragCoord.x) * smoothstep(uKart.y + 2., uKart.y - 5., gl_FragCoord.x); } // yapragin arkasinda kalir
float kiy(vec2 p){ return smoothstep(${i}., ${i-1.8}, length(p)); }
void yaz(vec3 c, float a){ float k = kart() * kiy(vP) * (1. - uCik); gl_FragColor = vec4(pow(max(c, 0.), vec3(.4545)) * k, clamp(a, 0., 1.) * k); }
${e}`}));return s.renderOrder=-1,s.boy=2*i,s};var $o=150;function Pg(i){let t=new sn(1,1,6,6),e=new To;e.index=t.index,e.attributes.position=t.attributes.position,e.attributes.uv=t.attributes.uv,e.instanceCount=0;let n=new Float32Array($o*4),s=new Float32Array($o*4),r=new Float32Array($o*4),o=new Float32Array($o*2),a={aPoz:[n,4],aDon:[s,4],aRenk:[r,4],aBil:[o,2]};for(let[h,[f,p]]of Object.entries(a))e.setAttribute(h,new lo(f,p));let l=new Qt(e,new Ce({...Ko,side:Ie,vertexShader:`attribute vec4 aPoz, aDon, aRenk; attribute vec2 aBil; varying vec2 vU; varying vec4 vR; varying float vTur, vIsik;
      vec3 don(vec3 v, vec4 q){ return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
      void main(){ vU = position.xy * 2.; vR = aRenk; vTur = aBil.x; vec3 p = position, n = vec3(0., 0., 1.);
        if (aBil.x > 1.5 && aBil.x < 2.5) { float k = sin(aBil.y) * .95; p = vec3(p.x * cos(k), p.y - abs(p.x) * .12 * k, abs(p.x) * sin(k)); n = normalize(vec3(-sign(p.x) * sin(k), 0., cos(k))); }
        else { float b = aBil.x > .5 ? 1.1 : .7; p.z = (p.x * p.x - .06) * b + p.y * p.y * b * .5; n = normalize(vec3(-2. * p.x * b, -p.y * b, 1.)); }
        p = don(p * aPoz.w, aDon); n = don(n, aDon); vIsik = abs(dot(n, normalize(vec3(-.3, .85, .45)))); gl_Position = projectionMatrix * modelViewMatrix * vec4(p + aPoz.xyz, 1.); }`,fragmentShader:`varying vec2 vU; varying vec4 vR; varying float vTur, vIsik;
      void main(){ vec2 p = vU; float d, s = .3 + .85 * vIsik; vec3 c = vR.rgb;
        if (vTur < .5) { float y = p.y * .5 + .5, w = .56 * pow(max(0., sin(3.1416 * pow(clamp(y, 0., 1.), .72))), .85) * (1. + .05 * abs(fract(y * 9.) - .5)); d = abs(p.x) - w; float or = smoothstep(.05, .015, abs(p.x)), dm = smoothstep(.12, .02, abs(fract((y - abs(p.x) * .55) * 6.) - .5)) * .35; c = mix(c, c * 1.9 + .03, max(or, dm)); c *= p.x > 0. ? 1. : .78; }
        else if (vTur < 1.5) { vec2 q = vec2(p.x, p.y + .1); float a = atan(q.x, q.y), r = .8 * (1. - .16 * exp(-a * a * 9.)) * (1. - .28 * smoothstep(1.6, 3.14, abs(a))); d = length(q) - r; c = mix(c * .55, c * 1.25, smoothstep(-.8, .7, p.y)); c += vec3(.12, .06, .07) * smoothstep(-.16, -.02, d); }
        else if (vTur < 2.5) { float x = abs(p.x), ust = .30 + .26 * sin(min(x, .55) * 2.86) - max(0., x - .5) * .62, alt = -.04 - .1 * x + .26 * abs(sin(x * 9.4 - .3)) * step(.12, x) - .34 * smoothstep(.16, .0, x); d = max(p.y - ust * .9, alt - p.y); d = max(d, x - .98); float kf = length((p - vec2(0., .3)) * vec2(1.25, 1.)) - .15, ku = max(abs(x - .085) - .05 * (1. - (p.y - .38) / .2), max(.36 - p.y, p.y - .58)); d = min(d, min(kf, ku)); s = .55 + .6 * vIsik; c += vec3(.1, .01, .015) * smoothstep(-.06, 0., d); }
        else { d = max(abs(p.x) * .9 + abs(p.y) * .5, abs(p.y) * .9) - .6 + .12 * sin(p.x * 9. + p.y * 5.); }
        float e = fwidth(d) + .001, a = smoothstep(e, -e, d) * vR.a; if (a < .01) discard; gl_FragColor = vec4(pow(max(c * s, 0.), vec3(.4545)) * a, a); }`}));l.frustumCulled=!1,l.renderOrder=4,i.add(l);let c=[],u=new Tt,d=new ae;return{m:l,ekle(h){c.length>=$o&&c.shift(),u.set(h.renk);let f=Math.random;c.push({p:new F(h.x,h.y,h.z),v:new F(h.vx||0,h.vy||0,h.vz||0),g:h.g,s:h.s??.95,b:h.b,by:h.by||0,t:0,o:h.o,gec:h.gec||0,tur:h.tur||0,a:h.a??1,r:u.r,gr:u.g,bl:u.b,f:f()*6.28,kan:h.kan||0,salin:h.salin||0,q:h.q?h.q.clone():new ae().setFromEuler(new An(f()*6.28,f()*6.28,f()*6.28)),e:new F(f()-.5,f()-.5,f()-.5).normalize(),h:h.h??2+f()*4})},adim(h){let f=0;c=c.filter(p=>p.gec>0?(p.gec-=h,!0):(p.t+=h)<p.o);for(let p of c){if(p.gec>0)continue;let v=Math.pow(p.s,h*60),m=p.t/p.o;p.v.multiplyScalar(v),p.g&&p.v.addScaledVector(p.g,h),p.p.addScaledVector(p.v,h),p.salin&&(p.p.x+=Math.sin(p.t*3.1+p.f)*p.salin*h),p.q.premultiply(d.setFromAxisAngle(p.e,p.h*h)),p.f+=p.kan*h,n.set([p.p.x,p.p.y,p.p.z,(p.b+p.by*m)*Math.min(1,m*14+.3)],f*4),p.q.toArray(s,f*4),r.set([p.r,p.gr,p.bl,p.a*Math.min(1,m*20)*(1-Math.max(0,(m-.75)*4))],f*4),o.set([p.tur,p.f],f*2),f++}if(e.instanceCount=f,l.visible=f>0,f)for(let p in a)e.attributes[p].needsUpdate=!0}}}var Br=900;function Lg(i){let t=new Float32Array(Br*3),e=new Float32Array(Br*4),n=new Float32Array(Br),s=Array.from({length:Br},()=>null),r=new Se,o=0;r.setAttribute("position",new Xe(t,3)),r.setAttribute("aRenk",new Xe(e,4)),r.setAttribute("aBoy",new Xe(n,1)),r.boundingSphere=new fi(new F,1e4);let a=new Ce({uniforms:{uOlcek:{value:1}},transparent:!0,depthWrite:!1,blending:ei,blendSrc:$e,blendDst:Vn,blendSrcAlpha:$e,blendDstAlpha:Vn,premultipliedAlpha:!0,vertexShader:"attribute vec4 aRenk; attribute float aBoy; uniform float uOlcek; varying vec4 vR; void main(){ vR = aRenk; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = abs(aBoy) * uOlcek / -p.z; }",fragmentShader:"varying vec4 vR; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = vR.a < 0. ? pow(max(0., 1. - d), 1.4) * -vR.a : (pow(max(0., 1. - d), 3.) + smoothstep(.35, 0., d)) * vR.a; if (a < .003) discard; gl_FragColor = vec4(vR.rgb * a, vR.a < 0. ? a : 0.); }"}),l=new co(r,a);l.renderOrder=5,i.add(l);let c=new Tt;return{m:a,ekle(u){c.set(u.renk),s[o]={x:u.x,y:u.y,z:u.z,vx:u.vx||0,vy:u.vy||0,vz:u.vz||0,g:u.g||0,s:u.s||.96,b:u.b,by:u.by||0,a:u.a??1,t:0,o:u.o,r:c.r,gr:c.g,bl:c.b,toz:!!u.toz,zem:!!u.zem},o=(o+1)%Br},adim(u){let d=!1;for(let h=0;h<Br;h++){let f=s[h];if(!f){n[h]=0;continue}if(d=!0,f.t+=u,f.t>=f.o){s[h]=null,n[h]=0;continue}let p=Math.pow(f.s,u*60);f.vx*=p,f.vy=f.vy*p-f.g*u,f.vz*=p,f.x+=f.vx*u,f.y+=f.vy*u,f.z+=f.vz*u,f.zem&&f.y<.03&&(f.y=.03,f.vy*=-.35);let v=f.t/f.o,m=f.a*Math.min(1,v*12)*(1-v*v);t.set([f.x,f.y,f.z],h*3),e.set([f.r,f.gr,f.bl,f.toz?-m:m],h*4),n[h]=f.b+f.by*v}for(let h of["position","aRenk","aBoy"])r.attributes[h].needsUpdate=!0;return d}}}function Ng(i,t){let n=new Float32Array(5040),s=new Float32Array(420*12),r=Array(420).fill(null),o=new Se,a=[],l=0;for(let p=0;p<420;p++)a.push(p*4,p*4+1,p*4+2,p*4+2,p*4+1,p*4+3);o.setIndex(a),o.setAttribute("position",new Xe(n,3)),o.setAttribute("color",new Xe(s,3)),o.boundingSphere=new fi(new F,1e4);let c=new Qt(o,new Un({vertexColors:!0,transparent:!0,depthWrite:!1,toneMapped:!1,side:Ie,blending:ei,blendSrc:$e,blendDst:$e,blendSrcAlpha:Mr,blendDstAlpha:$e}));c.renderOrder=6,c.frustumCulled=!1,i.add(c);let u=new Tt,d=new F,h=new F,f=new F;return{ekle(p){u.set(p.renk),r[l]={p:new F(p.x,p.y,p.z),v:new F(p.vx,p.vy,p.vz),g:p.g||new F,s:p.s??.985,t:0,o:p.o,k:p.k||.03,u:p.u||.035,r:u.r,gr:u.g,b:u.b,ak:p.ak??.6},l=(l+1)%420},adim(p){for(let v=0;v<420;v++){let m=r[v],g=v*12;if(!m||(m.t+=p)>=m.o){r[v]=null,n[g]!==1e4&&n.fill(1e4,g,g+12);continue}m.v.multiplyScalar(Math.pow(m.s,p*60)).addScaledVector(m.g,p),m.p.addScaledVector(m.v,p);let y=m.t/m.o,M=1-y*y,_=m.k*(1-y*.6);d.copy(m.v).multiplyScalar(-m.u),h.copy(t.position).sub(m.p).cross(m.v).normalize().multiplyScalar(_),f.copy(m.p).add(h).toArray(n,g),f.copy(m.p).sub(h).toArray(n,g+3),f.copy(m.p).add(d).addScaledVector(h,.15).toArray(n,g+6),f.copy(m.p).add(d).addScaledVector(h,-.15).toArray(n,g+9);let S=Math.max(0,m.ak*(1-y*2.4));for(let b=0;b<4;b++){let x=b<2?M:M*.25;s[g+b*3]=(m.r+(1-m.r)*S)*x,s[g+b*3+1]=(m.gr+(1-m.gr)*S*.9)*x,s[g+b*3+2]=(m.b+(1-m.b)*S*.8)*x}}o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}}function Og(i){let t=new Es,e=(d,h,f,p,v,m,g,y=.1)=>{let M=new Qt(new mi(m,g,y),new Un({color:new Tt(d).multiplyScalar(h),side:Ie}));M.position.set(f,p,v),M.lookAt(0,0,0),t.add(M)},n=new is(30,32,24),s=[],r=new Tt("#140f0e"),o=new Tt("#5b534e"),a=new Tt("#24262e"),l=new Tt;for(let d=0;d<n.attributes.position.count;d++){let h=n.attributes.position.getY(d)/30;l.copy(o).lerp(h>.15?a:r,Math.min(1,Math.abs(h-.15)*1.8)),s.push(l.r,l.g,l.b)}n.setAttribute("color",new ee(s,3)),t.add(new Qt(n,new Un({vertexColors:!0,side:Ke})));for(let[d,h]of[[-1,-1],[1,-1],[-1,1],[1,1]])e("#fff3e2",13,-8+d*1.35,12.5+h*.5,-1+h*1.6,2.3,2.9);e("#dfe8ff",5,12,9,7,1.4,9),e("#fff",5,3,15,-10,9,.9),e("#a9b8dc",2.2,15,2,-7,2.4,10),e("#e0714e",3.4,-15,0,6,2.4,9),e("#f3dcc4",3,0,2,16,13,1.4),e("#b4bfdc",1.3,-11,-5,-9,3,5);let c=new wr(i),u=c.fromScene(t,.02).texture;return c.dispose(),u}var Rd=new sn(1,1),ww={transparent:!0,depthWrite:!1,blending:ei,blendSrc:$e,blendDst:Vn,blendSrcAlpha:$e,blendDstAlpha:Vn,premultipliedAlpha:!0},Ds=9;function Cd(i){let t=new Tt(i),e={};t.getHSL(e);let n=new Tt().setHSL(e.h,Math.min(1,e.s),.2),s=new Tt().setHSL(e.h,.8,.88),r=new Tt().setHSL((e.h+(e.h<.1||e.h>.92?.035:0))%1,.95,.55),o=new Ce({...ww,uniforms:{uGur:{value:Lr()},uT:{value:-1},uRenk:{value:t},uKoyu:{value:n},uAcik:{value:s},uSicak:{value:r}},vertexShader:`varying vec2 vP; void main(){ vP = (uv - .5) * ${2*Ds}.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vP; uniform highp sampler3D uGur; uniform float uT; uniform vec3 uRenk, uKoyu, uAcik, uSicak;
      void main(){ vec2 p = vP; float r = length(p), t = max(uT, 0.); vec3 c = vec3(0.); float a = 0.; if (r > ${Ds}.) discard; float kiy = smoothstep(${Ds}., ${Ds-2.5}, r);
        // alev: zarin cevresinden yukari yalar, patlama aninda disari tasar
        float var_ = smoothstep(-.02, .1, uT) * (1. - smoothstep(1.5, 2.7, uT)), pat = exp(-t * 3.2); vec2 q = vec2(p.x * (1. + max(p.y, 0.) * .1), p.y);
        vec3 k = vec3(q.x * .115, q.y * .07 - t * .5, t * .09); vec4 w = texture(uGur, k * .7 + .37); vec4 n1 = texture(uGur, k + (w.rga - .5) * .24), n2 = texture(uGur, k * 2.3 + (n1.rga - .5) * .3 - vec3(0., t * .35, 0.));
        float n = n1.r * .55 + n2.g * .45, dil = pow(1. - abs(n2.r * 2. - 1.), 2.), yb = length(vec2(p.x * 1.02, p.y > 0. ? p.y * .5 : p.y * 1.25)), d = (n - .52) * 2.3 + (1.36 + pat * 1.2 - yb) * .62 + (dil - .5) * .3, f = smoothstep(.0, .5, d) * var_;
        float s = clamp(d * .95 + (dil - .4) * .35 - yb * .12, 0., 1.); vec3 al = mix(uKoyu, uRenk, smoothstep(.05, .42, s)); al = mix(al, uSicak, smoothstep(.4, .72, s)); al = mix(al, uAcik, smoothstep(.74, 1.05, s) * .85); c += al * f; a += f * .85 + (1. - f) * .42 * exp(-r * r * .075) * var_; // cevre kararir, alev acik haritada da gorunur
        // isin demetleri
        vec2 y = p / max(r, .001); float is = texture(uGur, vec3(y * .62, uT * .035)).r * .6 + texture(uGur, vec3(y * 1.7, .4 - uT * .05)).g * .55; is = pow(max(0., is - .34) * 1.75, 3.2) * exp(-r * .3) * smoothstep(-.02, .14, uT) * (1. - smoothstep(.9, 2.3, uT)); c += mix(uRenk, uAcik, .2) * is * .7;
        // sok dalgasi, parlama ve dolan isik
        float R = 1. + (1. - exp(-t * 3.6)) * 7.4, g = .16 + t * .9, dal = exp(-pow((r - R) / g, 2.)) * exp(-t * 4.6) * step(0., uT); c += mix(uRenk, uAcik, .5) * dal * .16; a += dal * .1;
        c += uAcik * exp(-r * r * .2) * exp(-t * 12.) * step(0., uT) * .45; float dol = smoothstep(-.42, 0., uT) * step(uT, 0.); c += uRenk * exp(-r * 1.4) * dol * .55;
        kiy *= mix(.12, 1., smoothstep(-1.5, -.45, p.y)); c *= kiy; a *= kiy; c = pow(max(c, 0.), vec3(.4545)); // altinda yazi var, orayi isikla bogma
        gl_FragColor = vec4(c, clamp(a, 0., 1.)); }`}),a=new Qt(Rd,o);return a.renderOrder=-1,a}function Bg(i,t){let{f:e,ad:n,U:s}=i.userData,r=wi(String(Math.random())),o=new nn,a=[],l=new Tt("#5d5955").lerp(s.uRenk.value,.06),c=new Tt("#141112").lerp(s.uRenk.value,.22),u=new zn({vertexColors:!0,roughness:.82,flatShading:!0,envMapIntensity:.8,transparent:!0}),d=(h,f,p)=>{let v=h.reduce((I,T)=>I.add(T),new F).divideScalar(h.length),m=v.clone().multiplyScalar(.12+r()*.3).add(new F(r()-.5,r()-.5,r()-.5).multiplyScalar(.3)),g=v.clone().multiplyScalar(.75),y=[],M=[],_=(I,T,P,B)=>{for(let R of[I,T,P])y.push(...R.clone().sub(g).toArray()),M.push(B.r,B.g,B.b)},S=l.clone().multiplyScalar(.8+r()*.4);for(let I=1;I<h.length-1;I++)_(h[0],h[I],h[I+1],S);h.forEach((I,T)=>_(h[(T+1)%h.length],I,m,c));let b=new Se;b.setAttribute("position",new ee(y,3)),b.setAttribute("color",new ee(M,3)),b.computeVertexNormals();let x=new nn;x.add(new Qt(b,u)),x.position.copy(g),o.add(x);let w={x,n:f.clone(),mer:g,yuz:p,v:new F,don:new F(r()-.5,r()-.5,r()-.5).normalize(),h:2+r()*7,R:r()};return a.push(w),w};e.yuz.forEach((h,f)=>{let p=h.k.map(v=>e.v[v].clone().multiplyScalar(.985));if(p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0])).dot(h.n)<0&&(p=p.reverse()),f!==t&&r()<.55){let v=r()*3|0,m=p[v],g=p[(v+1)%3],y=p[(v+2)%3],M=g.clone().lerp(y,.3+r()*.4);d([m,g,M],h.n,-1),d([m,M,y],h.n,-1)}else d(p,h.n,f)});for(let h of a)if(h.yuz>=0&&n[h.yuz]!==void 0){let f=e.yuz[h.yuz],p=Ed(String(n[h.yuz])),v=new Qt(Rd,new zn({map:p.map,color:"#cfc2a6",roughness:.9,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),m=f.y.clone().addScaledVector(f.n,-f.y.dot(f.n)).normalize();v.quaternion.setFromRotationMatrix(new te().makeBasis(m.clone().cross(f.n),m,f.n)),v.position.copy(f.m).multiplyScalar(.985).addScaledVector(f.y,-.03).addScaledVector(f.n,.008).sub(h.mer),v.scale.setScalar(.62),h.x.add(v)}return{ana:o,L:a,m:u,birak(){u.dispose();for(let h of a)h.x.traverse(f=>{f.isMesh&&(f.geometry!==Rd&&f.geometry.dispose(),f.material.dispose())})}}}function Dg(){let t=[];for(let e=0;e<24;e++){let n=e%2?96:70,s=e%2?8.5:7,r=e*360/24,o=e%2,a=c=>Array.from({length:13},(u,d)=>{let h=d/12;return`${(c*s*(1-h)**.8+(o?Math.sin(h*9.4)*4.4*(1-h*.5):0)).toFixed(1)},${(-56-h*n).toFixed(1)}`}),l=Array.from({length:5},(c,u)=>{let d=.1+u*.13,h=-56-d*n,f=o?Math.sin(d*9.4)*4.4*(1-d*.5):0,p=s*(1-d)**.8*.8;return`M${(f+p*.1).toFixed(1)} ${h.toFixed(1)}L${(f+p).toFixed(1)} ${(h-1.6).toFixed(1)}`}).join("");t.push(`<g transform="rotate(${r})"><g class="isin" style="--g:${Math.min(e,24-e)*13+(o?0:70)}ms"><path d="M${[...a(-1),...a(1).reverse()].join("L")}Z" class="${o?"al":"ak"}"/><path d="${l}"/></g></g>`)}return`<svg class="gunes" viewBox="-170 -170 340 340" aria-hidden="true"><g class="don">${t.join("")}<g class="cember"><circle r="58"/><circle r="51"/>${Array.from({length:36},(e,n)=>`<circle class="nk" cx="${(Math.cos(n*Math.PI/18)*54.5).toFixed(1)}" cy="${(Math.sin(n*Math.PI/18)*54.5).toFixed(1)}" r="1.5"/>`).join("")}</g></g></svg>`}var kg='<svg class="damga" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8.7 5v10L12 22l-8.7-5V7zM12 6.500l5 8.5H7zM12 2v4.5M3.3 7L12 6.500 20.7 7 17 15l3.7 2M3.3 7L7 15l-3.7 2M7 15l5 7 5-7"/></svg>';var Fg=(i,t)=>qn(i,"const vec3 MOR = vec3(.30, .05, .72), LILA = vec3(.68, .44, .95), GECE = vec3(.0035, .001, .008);",t),Id=Fg(8,`
// badem bicimli goz: x -1..1, donen: kapak icine uzaklik
float badem(vec2 p, float ac){ float k = max(0., 1. - p.x * p.x); return min(.56 * pow(k, .85) * ac - p.y, p.y + .5 * pow(k, 1.1) * ac); }
float kucuk(vec2 p, vec2 m, float b, float t0){ float t = uT - t0, ac = smoothstep(0., .22, t) * (1. - .96 * exp(-pow((t - .85 - t0 * .4) / .06, 2.))) * (1. - smoothstep(1.9, 2.3, uT - t0 * .3)); vec2 q = (p - m) / b; if (abs(q.x) > 1.) return 0.; float d = badem(q, max(ac, .001)), r = length(q * vec2(1., .9)); return smoothstep(0., .07, d) * step(.02, ac) * (.25 + 1.4 * smoothstep(.62, .2, r)) * smoothstep(.05, .11, abs(q.x) + max(0., abs(q.y) - .3) * .3); }
void main(){
  vec2 p = vP; float r = length(p); if (r > 8.) discard; float t = max(uT, 0.), dol = smoothstep(-.45, 0., uT), son = 1. - smoothstep(2.3, 3., uT); vec3 c = vec3(0.);
  vec3 k = vec3(p * .085 * (1. - .06 * r / 8.), t * .035); vec4 w = texture(uGur, k + .2); vec4 n = texture(uGur, k * 1.9 + (w.rga - .5) * .5 + vec3(0., -t * .05, 0.));
  // karanlik zarin cevresine toplanir, duman gibi dalgalanir
  float a = smoothstep(.12, .72, (1.42 - r / 5.4) - (n.r - .5) * 1.15) * dol * mix(.55, .93, smoothstep(-.05, .3, uT)) * son; c += GECE * a + MOR * .05 * a * pow(n.g, 2.);
  float isl = pow(1. - abs(n.r * 2. - 1.), 9.); c += MOR * isl * a * .16;
  // kapaklar acilir, bir kez kirpar
  float ac = smoothstep(-.02, .3, uT) * (1. + .16 * exp(-t * 4.) * sin(t * 13.)) * (1. - .97 * exp(-pow((uT - 1.45) / .07, 2.))) * (1. - smoothstep(2.25, 2.55, uT)); ac = max(ac, .012 * dol);
  vec4 kv = texture(uGur, vec3(p.x * .22, p.y * .1 - t * .06, .45)); vec2 q = (p - vec2(0., .22)) / vec2(4.3, 4.3); q.y += (w.g - .5) * .09 + (kv.r - .5) * .05 * smoothstep(-.3, .4, uT); float d = badem(q, ac), ic = smoothstep(0., .035, d) * step(abs(q.x), 1.);
  // goz aki kara, icinde damarlar. Iris: disari dogru lifli, ortasinda dikey yarik
  float R = length(vec2(p.x, p.y - .22)), aci = atan(p.y - .22, p.x); vec2 yo = vec2(cos(aci), sin(aci)); float lif = texture(uGur, vec3(yo * 1.05, R * .07 - t * .03)).r * .55 + texture(uGur, vec3(yo * 2.6, R * .16 + .3)).g * .45; lif = smoothstep(.3, .78, lif);
  float bak = 1.02 + .1 * exp(-t * 2.) , ir = smoothstep(2.12 * bak, 1.98 * bak, R), damar = pow(1. - abs(texture(uGur, vec3(p * .16, .7)).g * 2. - 1.), 22.); vec3 g = GECE + MOR * damar * .22 * smoothstep(4.4, 1.9, R) + MOR * .035 * smoothstep(3.6, 1.9, R);
  vec3 iris = mix(MOR * .22, MOR * 1.25, lif) + LILA * pow(lif, 3.) * smoothstep(2., 1.1, R) * .8; iris *= smoothstep(2.12, 1.62 + lif * .2, R) * .95 + .05; iris *= .3 + .7 * smoothstep(2.35, .7, p.y + .35 * (1. - ac)); float yar = smoothstep(0., .1, abs(p.x) - .62 * pow(max(0., 1. - pow((p.y - .22) / 1.86, 2.)), .8)); iris = mix(GECE * .5, iris, yar);
  g = mix(g, iris, ir); g *= smoothstep(0., .16, d) * .85 + .15; c = mix(c, g, ic * son); a = max(a, ic * .97 * son);
  // kapak kenari mor yanar, yukari dogru yalazlanir
  float dis = -d * 4.3, yal = texture(uGur, vec3(p.x * .16, p.y * .1 - t * .42, .2)).r * .6 + texture(uGur, vec3(p.x * .4, p.y * .22 - t * .8, .6)).g * .4, uz = step(abs(q.x), 1.06);
  c += (mix(MOR, LILA, exp(-abs(dis) * 16.)) * exp(-abs(dis) * mix(7., 24., kv.g)) * (.25 + 1.1 * kv.a * kv.a) + MOR * smoothstep(.42, .85, yal + .2 - dis * .3) * smoothstep(0., .1, dis) * step(p.y, 9.) * smoothstep(-.4, .6, p.y) * exp(-dis * .95) * .8) * uz * dol * son * (.45 + .55 * smoothstep(0., .2, uT)) * smoothstep(1.06, .8, abs(q.x));
  // karanlikta baska gozler de acilir
  float kg = kucuk(p, vec2(-3.6, 2.75), .52, .42) + kucuk(p, vec2(3.3, 3.05), .62, .6) + kucuk(p, vec2(-4.7, .95), .38, .78) + kucuk(p, vec2(4.75, 1.3), .44, .5) + kucuk(p, vec2(-1.55, 3.95), .4, .7) + kucuk(p, vec2(1.75, 4.25), .33, .88); c += mix(MOR, LILA, .22) * kg * .6;
  // acilis parlamasi
  c += LILA * exp(-R * R * .2) * exp(-t * 13.) * step(0., uT) * .35 + MOR * exp(-r * 2.4) * dol * step(uT, 0.) * .5; float RR = 1. + (1. - exp(-t * 3.4)) * 6.6; c += mix(MOR, LILA, .4) * exp(-pow((r - RR) / (.1 + t * .7), 2.)) * exp(-t * 5.) * step(0., uT) * .22;
  yaz(c, a); }`),Pd=Fg(6,`
void main(){
  vec2 p = vP; float r = length(p); if (r > 6.) discard; float t = max(uT, 0.), ac = smoothstep(.1, .62, uT), kap = smoothstep(1.12, 1.4, uT), R = mix(1.28 * ac * (1. + .05 * sin(t * 17.)), .8, kap); vec3 c = vec3(0.);
  // her sey donerek ortaya akar
  float don = 2.6 / (r + .35) + t * 3.2 * (1. - kap * .72), si = sin(don), co = cos(don); vec2 y = mat2(co, -si, si, co) * p / max(r, .001); float n = texture(uGur, vec3(y * (.42 + r * .05), r * .13 + t * .55)).r * .6 + texture(uGur, vec3(y * 1.15, r * .3 + t * .9)).g * .4, ser = smoothstep(.44, .78, n);
  float gir = ac * mix(1., .4, kap), a = gir * smoothstep(5.4, 1.2, r + (n - .5) * 1.6) * .9; c += GECE * a;
  c += mix(MOR, LILA, smoothstep(.7, .95, n)) * ser * exp(-max(0., r - R) * mix(.75, 1.9, kap)) * gir * smoothstep(R - .05, R + .35, r) * 1.05;
  float h = (r - R); c += (LILA * exp(-abs(h) * 26.) * .9 + MOR * exp(-abs(h) * 6.) * .8) * ac * (1. - .35 * kap); float ic = smoothstep(R + .02, R - .05, r) * step(.01, ac); c *= 1. - ic * .985; a = max(a, ic * .97);
  // kapanirken disari vuran ince halka
  float s = max(0., uT - 1.12), RR = .8 + (1. - exp(-s * 4.)) * 4.6; c += mix(MOR, LILA, .5) * exp(-pow((r - RR) / (.07 + s * .6), 2.)) * exp(-s * 7.) * step(.0001, s) * .3;
  yaz(c, a); }`);var Pc=qn(8,"const vec3 YES = vec3(.10, .42, .06), ACK = vec3(.62, 1., .30);",`
void main(){ vec2 p = vP; float r = length(p), t = max(uT, 0.), dol = smoothstep(-.42, 0., uT), son = 1. - smoothstep(2.6, 3.3, uT); vec4 w = texture(uGur, vec3(p * .08, uT * .05)); vec3 c = vec3(0.); float a = smoothstep(.1, .8, 1.3 - r / 5.6 - (w.r - .5) * .9) * dol * .84; c += vec3(.003, .014, .004) * a;
  vec2 y = p / max(r, .001); float is = texture(uGur, vec3(y * .55, uT * .03)).r * .6 + texture(uGur, vec3(y * 1.5, .4 - uT * .04)).g * .5; is = pow(max(0., is - .36) * 1.7, 2.6); c += mix(YES, ACK, .25) * is * exp(-r * .26) * dol * (.55 + .8 * exp(-t * 2.4)); c += YES * exp(-r * .62) * .8 * dol + ACK * exp(-r * r * .2) * exp(-t * 9.) * step(0., uT) * .4;
  for (int i = 0; i < 2; i++) { vec2 q = p * (i == 0 ? 1.15 : .8) + vec2(sin(uT * .6 + float(i)) * .3, -uT * .45), h = floor(q); vec3 z = fract(sin(vec3(dot(h, vec2(127.1, 311.7)), dot(h, vec2(269.5, 183.3)), dot(h, vec2(113.5, 271.9))) + float(i)) * 43758.5); float u = length(fract(q) - .25 - z.xy * .5); c += ACK * (smoothstep(.07, 0., u) + exp(-u * 12.) * .3) * step(.62, z.z) * (.5 + .5 * sin(uT * 4. + z.x * 40.)) * dol * smoothstep(7.5, 3., r); }
  float RR = 1. + (1. - exp(-t * 3.)) * 6.4; c += mix(YES, ACK, .5) * exp(-pow((r - RR) / (.1 + t * .8), 2.)) * exp(-t * 4.6) * step(0., uT) * .35; yaz(c * son, a * son); }`);function Lc(){let i=wi(String(Math.random())),t={position:[],aKok:[],aBil:[],aUv:[]},e=[[],[],[]],n=0,s=(c,u,d,h,f,p,v,m,g)=>(t.position.push(c,u,d),t.aKok.push(...h),t.aBil.push(f,p,v),t.aUv.push(m,g),n++),r=(c,u,d,h,f,p=0)=>{let v=Math.cos(u),m=Math.sin(u),g=i(),y=[c[0],c[1],c[2]+p],M=f===1?[0,2]:[-1,1],_=[[-1,M[0]],[1,M[0]],[-1,M[1]],[1,M[1]]].map(([S,b])=>s((b*v+S*m*.62)*d,(b*m-S*v*.62)*d,0,y,h,f,g,S,f===1?b-1:b));f===2&&_.forEach((S,b)=>{let x=b%2?1:-1,w=b>1?1:-1;t.position[S*3]=(x*v-w*m)*d,t.position[S*3+1]=(x*m+w*v)*d}),e[f].push(_[0],_[1],_[2],_[2],_[1],_[3])},o=13;for(let c=0;c<o;c++){let u=(-32+244*c/(o-1))*Math.PI/180+(i()-.5)*.22,d=Math.cos(u)*.8,h=Math.sin(u)*.8,f=(c%2?1:-1)*(Math.abs(c-(o-1)/2)<1,1),p=2.7+i()*1.7+c%2*.7,v=44,m=i()*.16,g=i()*.3,y=(i()-.5)*.5,M=[];for(let _=0;_<=v;_++){let S=_/v,b=p/v;u+=(y+Math.sin(S*5+c)*.45+f*4.6*S**5)*b,d+=Math.cos(u)*b,h+=Math.sin(u)*b;let x=.125*(1-S)**.75+.017,w=[d,h,g],I=m+S*.72,T=[-1,1].map(P=>s(-Math.sin(u)*x*P,Math.cos(u)*x*P,0,w,I,0,S,P,S*p));if(M.length&&e[0].push(M[0],M[1],T[0],T[0],M[1],T[1]),M=T,_>4&&_%4===0&&S<.93){let P=_/4%2?1:-1;r(w,u+P*(.75+i()*.35),(.34-.16*S)*(.85+i()*.5),I+.05,1,.02+i()*.1)}(_===v&&c%2===0||_===20&&c%3===1)&&r(w,i()*6,.2+i()*.12,I+.16,2,.2)}}for(let c=0;c<30;c++){let u=(-38+256*c/29)*Math.PI/180+(i()-.5)*.1,d=.86+i()*.12;r([Math.cos(u)*d,Math.sin(u)*d,.3],u+(i()-.5)*.9,.3+i()*.16,.02+i()*.16,1,i()*.15)}let a=new Se;for(let[c,u]of[["position",3],["aKok",3],["aBil",3],["aUv",2]])a.setAttribute(c,new ee(t[c],u));a.setIndex(e.flat());let l=new Qt(a,new Ce({...Ko,side:Ie,uniforms:{uT:{value:-1},uZaman:{value:0},uCik:{value:0},uKart:{value:new F(0,0,-99)}},vertexShader:`attribute vec3 aKok, aBil; attribute vec2 aUv; uniform float uT, uZaman; varying vec3 vB; varying vec2 vU; varying float vAc;
      void main(){ vB = aBil; vU = aUv; float b = 1.12 * (1. - pow(1. - clamp((uT + .3) / 1.15, 0., 1.), 2.2)), k = b - aBil.x; vAc = aBil.y < .5 ? clamp(k * 9., 0., 1.) : clamp(k * 5., 0., 1.); if (aBil.y > .5) vAc = vAc * vAc * (3. - 2. * vAc) * (1. + .35 * sin(vAc * 3.1416)); float sal = sin(uZaman * 1.9 + aKok.x * 1.3 + aKok.y) * .05 * length(aKok.xy) * .25; vec3 p = position; if (aBil.y > .5) { float e = sin(uZaman * 2.3 + aKok.x * 4.) * .1; p.xy = mat2(cos(e), sin(e), -sin(e), cos(e)) * p.xy; } gl_Position = projectionMatrix * modelViewMatrix * vec4(aKok + vec3(-aKok.y, aKok.x, 0.) * sal * .2 + p * vAc, 1.); }`,fragmentShader:`varying vec3 vB; varying vec2 vU; varying float vAc; uniform vec3 uKart; uniform float uCik; float kart(){ return 1. - smoothstep(uKart.z + 2., uKart.z - 7., gl_FragCoord.y) * smoothstep(uKart.x - 2., uKart.x + 5., gl_FragCoord.x) * smoothstep(uKart.y + 2., uKart.y - 5., gl_FragCoord.x); }
      void main(){ if (vAc < .01) discard; vec3 c; float d; vec2 p = vU;
        if (vB.y < .5) { d = abs(p.x) - 1.; float yv = sqrt(max(0., 1. - p.x * p.x)); c = mix(vec3(.10, .058, .026), vec3(.10, .24, .035), smoothstep(.15, .7, vB.z)); c *= .3 + .9 * yv * (.72 + .28 * sin(p.y * 26. + p.x * 3.)) + .35 * smoothstep(.2, .9, -p.x) * yv; }
        else if (vB.y < 1.5) { float y = p.y * .5 + .5, w = .92 * pow(max(0., sin(3.1416 * pow(clamp(y, 0., 1.), .74))), .8) * (1. + .08 * abs(fract(y * 8.) - .5)); d = abs(p.x) - w; float dm = smoothstep(.16, .03, abs(fract((y - abs(p.x) * .32) * 6.) - .5)), or = smoothstep(.09, .02, abs(p.x)); c = mix(vec3(.028, .15, .018), vec3(.15, .42, .045), vB.z); c *= (p.x > 0. ? 1. : .62) * (.6 + .6 * y); c = mix(c, vec3(.33, .62, .16), max(or * .8, dm * .28)); c *= smoothstep(0., .16, -d) * .55 + .45; }
        else { float a = atan(p.y, p.x), r = length(p), l = .92 * (.52 + .48 * pow(abs(cos(a * 2.5)), .55)); d = r - l; c = mix(vec3(.46, .2, .42), vec3(.95, .88, .92), smoothstep(.12, .75, r)) * (.72 + .28 * pow(abs(cos(a * 2.5)), .5)); float o = smoothstep(.24, .18, r); c = mix(c, vec3(.62, .8, .22) * (.6 + .4 * smoothstep(.2, 0., r)), o); }
        float e = fwidth(d) + .001, a = smoothstep(e, -e, d) * (1. - uCik) * kart(); if (a < .01) discard; gl_FragColor = vec4(pow(c, vec3(.4545)) * a, a); }`}));return l.renderOrder=-1,l.frustumCulled=!1,l.birak=()=>{a.dispose(),l.material.dispose()},l}var Ai=[-7.5,-2.2,15,9.6],Wi=.42,Dr=80,ds=Math.PI/180,Ug=(i,t,e)=>Math.min(1,Math.max(0,(e-i)/(t-i))),Tw=i=>i*i*(3-2*i),Nc=[[-.05,-7.6,1.2,50,8,-6.2,.1,-10,-9.3,.3,-60,188,1.3,170,330,1.1],[.05,-1.9,1.75,62,10,.3,.75,15,-4.7,1,-75,262,1.4,285,215,1.1],[.12,2.9,1.3,46,4,4.9,-.45,0,.4,-.3,-48,350,1.5,362,205,1.3],[.3,3.4,.92,50,4,5.2,-.5,0,.8,-.42,-44,366,1.53,384,202,1.4],[1.2,3.46,.98,47,6,5.2,-.5,0,.86,-.42,-44,363,1.52,379,204,1.38],[1.5,3.4,.98,30,2,4.75,-.5,0,1.7,-.42,-52,326,1.5,296,222,1.2],[3.4,3.4,.9,24,-2,4.75,-.5,0,1.75,-.42,-54,322,1.48,292,228,1.2]],Aw=i=>{let t=0;for(;t<Nc.length-2&&i>Nc[t+1][0];)t++;let e=Nc[t],n=Nc[t+1],s=Ug(e[0],n[0],i),r=t<2?s:t===2?1-(1-s)**3:Tw(s);return e.map((o,a)=>o+(n[a]-o)*r)},Ld=([i,t],[e,n],s,r,o)=>{let a=e-i,l=n-t,c=Math.min(s+r-.01,Math.hypot(a,l)||.01),u=(s*s+c*c-r*r)/(2*s*c),d=Math.atan2(l,a)+o*Math.acos(Math.max(-1,Math.min(1,u)));return[i+Math.cos(d)*s,t+Math.sin(d)*s]};function zg(){let i=document.createElement("canvas");i.width=Ai[2]*Dr,i.height=Ai[3]*Dr;let t=i.getContext("2d"),e=new Oi(i);e.generateMipmaps=!0,e.minFilter=ki,e.colorSpace=ri;let n=10,s=12,r=null,o=null,a=0;t.setTransform(Dr,0,0,-Dr,-Ai[0]*Dr,(Ai[1]+Ai[3])*Dr),t.lineJoin=t.lineCap="round";let l=(y,M=0,_=0)=>{t.fillStyle=t.strokeStyle=`rgb(${y},${M},${_})`},c=y=>{t.beginPath(),y.forEach(([M,_],S)=>S?t.lineTo(M,_):t.moveTo(M,_)),t.closePath(),t.fill()},u=(y,M,_,S)=>{let b=Math.atan2(M[1]-y[1],M[0]-y[0])+Math.PI/2,x=Math.cos(b),w=Math.sin(b);c([[y[0]+x*_,y[1]+w*_],[M[0]+x*S,M[1]+w*S],[M[0]-x*S,M[1]-w*S],[y[0]-x*_,y[1]-w*_]]);for(let[I,T]of[[y,_],[M,S]])t.beginPath(),t.arc(I[0],I[1],T,0,7),t.fill()},d=(y,M,_)=>{t.save(),t.translate(y[0],y[1]),t.rotate(M),_(),t.restore()},h=y=>{t.beginPath(),t.moveTo(...y[0]);for(let M=1;M<y.length;M+=3)t.bezierCurveTo(...y[M],...y[M+1],...y[M+2]);t.closePath(),t.fill()},f=(y,M,_)=>{let S=[M[0]-.12*Math.cos(_),M[1]+.2-.1*Math.sin(_)],b=Ld(y,S,1.16,1.18,1);u(y,b,.29,.185),u(b,S,.185,.105),d(S,_,()=>{h([[-.17,.12],[-.2,-.05],[-.19,-.2],[-.14,-.24],[.1,-.26],[.42,-.26],[.56,-.22],[.58,-.12],[.3,-.04],[.14,.14]])})};function p(y){let M=Aw(y),_=[M[1],M[2]],S=M[3]*ds,b=Math.sin(S),x=Math.cos(S),w=[_[0]+b*1.5,_[1]+x*1.5],I=[_[0]+b*1.24,_[1]+x*1.24],T=(P,B)=>[I[0]+Math.cos(P*ds)*B,I[1]+Math.sin(P*ds)*B];return{P:M,kal:_,e:S,tx:b,ty:x,boyun:w,om:I,el1:T(M[11],M[12]),el2:T(M[14],M[15])}}let v=(y,M)=>{let _=M/(n-1),S=.2-.62*_,b=-.06-.22*_;return[y.boyun[0]+y.ty*S+y.tx*b,y.boyun[1]-y.tx*S+y.ty*b]};function m(y,M,_){r||(r=Array.from({length:n},(I,T)=>{let[P,B]=v(y,T),R=(3+.3*Math.sin(T*2.3)+.9*T/n)/(s-1);return{l:R,n:Array.from({length:s},(N,D)=>({x:P-D*R*.95,y:B-D*R*.2,ex:P-D*R*.95,ey:B-D*R*.2}))}}));let S=Math.max(1,Math.ceil(_/.004)),b=_/S,x=M<.12?0:Math.exp(-Math.max(0,M-1.05)*2.6),w=M>.04&&M<.17?1e-60:.02;for(let I=1;I<=S;I++){let T=p(M-_+b*I),P=Math.pow(w,b);r.forEach((B,R)=>{let N=v(T,R),D=R/(n-1);B.n.forEach((O,V)=>{if(!V){O.x=N[0],O.y=N[1];return}let G=(O.x-O.ex)*P,U=(O.y-O.ey)*P,K=M*8-V*.62+R*.42;O.ex=O.x,O.ey=O.y,O.x+=Math.max(-.3,Math.min(.3,G))+(-85*x-3+Math.sin(K*.7)*14*x)*b*b,O.y+=Math.max(-.3,Math.min(.3,U))+(-34+x*(4+76*D)+(M>.13&&M<.42?(D-.62)*135:0)+Math.sin(K)*(18+44*x)*V/s*Ug(.3,.8,M))*b*b});for(let O=0;O<5;O++)for(let V=1;V<s;V++){let G=B.n[V],U=B.n[V-1],K=G.x-U.x,rt=G.y-U.y,nt=Math.hypot(K,rt)||1e-5,wt=(nt-B.l)/nt;V===1?(G.x-=K*wt,G.y-=rt*wt):(G.x-=K*wt*.5,G.y-=rt*wt*.5,U.x+=K*wt*.5,U.y+=rt*wt*.5)}for(let O of B.n)O.y<-.5&&(O.y=-.5,O.ex=O.x)})}}function g(y,M){let{P:_,kal:S,e:b,tx:x,ty:w,boyun:I,om:T,el1:P,el2:B}=y,R=r.map(G=>{let U=[];for(let K=0;K+1<s;K++){let rt=G.n[Math.max(0,K-1)],nt=G.n[K],wt=G.n[K+1],j=G.n[Math.min(s-1,K+2)];for(let ct=0;ct<4;ct++){let Mt=ct/4,It=(dt,Vt,ge,Ot)=>.5*(2*Vt+(ge-dt)*Mt+(2*dt-5*Vt+4*ge-Ot)*Mt*Mt+(3*Vt-dt-3*ge+Ot)*Mt**3);U.push([It(rt.x,nt.x,wt.x,j.x),It(rt.y,nt.y,wt.y,j.y)])}}return U.push([G.n[s-1].x,G.n[s-1].y]),U});l(70),t.lineWidth=.035;for(let G=0;G+1<n;G++){let U=R[G],K=R[G+1],rt=U.at(-1),nt=K.at(-1),wt=-5-G*7%4,j=[(U.at(wt)[0]+K.at(wt)[0])/2,(U.at(wt)[1]+K.at(wt)[1])/2];c([...U,[rt[0]*.35+j[0]*.65,rt[1]*.35+j[1]*.65],j,nt,...K.slice().reverse()]),t.stroke()}t.save(),t.globalCompositeOperation="source-atop";for(let G=1;G<n-1;G++)l(70,G%2?140:80),t.lineWidth=G%2?.045:.1,t.beginPath(),R[G].forEach((U,K)=>K?t.lineTo(...U):t.moveTo(...U)),t.globalAlpha=.5,t.stroke();t.restore(),l(105);let N=Ld(T,B,.8,.74,-1);u(T,N,.19,.14),u(N,B,.14,.085),t.beginPath(),t.arc(...B,.115,0,7),t.fill(),l(110),f([S[0]-.06,S[1]],[_[8],_[9]],_[10]*ds),l(140),f([S[0]+.06,S[1]-.02],[_[5],_[6]],_[7]*ds);{let G=(wt,j,ct)=>[wt[0]+(j[0]-wt[0])*ct,wt[1]+(j[1]-wt[1])*ct],U=[_[5],_[6]+.5],K=[_[8],_[9]+.5],rt=Math.cos(b),nt=Math.sin(b);l(120,20);for(let[wt,j]of[[K,-1],[U,1]]){let ct=G(S,wt,.42),Mt=Math.atan2(wt[1]-S[1],wt[0]-S[0])+1.57,It=Math.cos(Mt),dt=Math.sin(Mt);c([[S[0]-rt*.36,S[1]+nt*.36+.1],[S[0]+rt*.36,S[1]-nt*.36+.1],[ct[0]+It*.3,ct[1]+dt*.3],[ct[0]+It*.1+(wt[0]-S[0])*.07,ct[1]+dt*.1+(wt[1]-S[1])*.07],[ct[0],ct[1]],[ct[0]-It*.16+(wt[0]-S[0])*.1,ct[1]-dt*.16+(wt[1]-S[1])*.1],[ct[0]-It*.34,ct[1]-dt*.34]])}}d(S,-b,()=>{l(130),h([[-.33,-.3],[-.4,.2],[-.3,.5],[-.36,.95],[-.44,1.3],[-.2,1.5],[0,1.5],[.25,1.5],[.44,1.3],[.38,.95],[.3,.5],[.36,.2],[.34,-.3],[.1,-.42],[-.1,-.42],[-.33,-.3]]),l(130,190),t.lineWidth=.05,t.beginPath(),t.moveTo(-.33,.22),t.quadraticCurveTo(0,.12,.33,.2),t.stroke(),l(130,120),t.beginPath(),t.moveTo(-.34,1.2),t.lineTo(.3,.3),t.stroke()}),l(160);let D=Ld(T,P,.8,.74,-1);u(T,D,.2,.145),u(D,P,.15,.09),l(160,170),t.lineWidth=.035;for(let G of[.45,.8]){let U=[D[0]+(P[0]-D[0])*G,D[1]+(P[1]-D[1])*G],K=Math.atan2(P[1]-D[1],P[0]-D[0])+1.57;t.beginPath(),t.moveTo(U[0]+Math.cos(K)*.11,U[1]+Math.sin(K)*.11),t.lineTo(U[0]-Math.cos(K)*.11,U[1]-Math.sin(K)*.11),t.stroke()}M>.15&&d(P,_[13]*ds,()=>{l(150,120),t.fillRect(-.3,-.045,.46,.09),t.beginPath(),t.arc(-.33,0,.075,0,7),t.fill(),h([[.12,.3],[.2,.22],[.2,.1],[.2,0],[.2,-.1],[.2,-.22],[.12,-.3],[.1,-.15],[.1,.15],[.12,.3]]),l(255,0,255),h([[.18,.085],[.6,.13],[1.15,.11],[1.75,-.03],[1.2,-.1],[.6,-.095],[.18,-.085],[.17,0],[.17,0],[.18,.085]]),l(255,0,150),c([[.2,0],[1.6,-.02],[.9,-.075],[.2,-.08]])}),l(150),t.beginPath(),t.arc(...P,.13,0,7),t.fill();let O=-b*.5+_[4]*ds,V=[I[0]+Math.sin(b*.7)*.3+.05,I[1]+Math.cos(b*.7)*.3];d(I,-b,()=>{l(88),h([[-.12,.28],[-.5,.1],[-.66,-.3],[-.6,-.72],[-.4,-.6],[-.25,-.74],[-.05,-.62],[.12,-.76],[.3,-.6],[.44,-.62],[.56,-.3],[.42,.1],[.1,.28]]),l(88,130),t.lineWidth=.03;for(let[G,U]of[[-.3,-.42],[.02,-.04],[.26,.34]])t.beginPath(),t.moveTo(G*.4,.1),t.quadraticCurveTo(G*1.1,-.2,U,-.55),t.stroke()}),d(V,O,()=>{l(112),h([[.22,-.44],[.4,-.27],[.49,-.02],[.56,.13],[.44,.4],[.14,.52],[-.1,.5],[-.36,.47],[-.5,.36],[-.72,.06],[-.54,.05],[-.48,-.1],[-.45,-.26],[-.4,-.5],[-.1,-.56],[.22,-.44]]),l(112,150),t.lineWidth=.03,t.beginPath(),t.moveTo(.02,.5),t.bezierCurveTo(-.14,.26,-.14,-.1,-.06,-.46),t.stroke(),l(6),h([[.25,-.37],[.4,-.2],[.44,0],[.49,.1],[.36,.2],[.2,.17],[.13,.02],[.08,-.14],[.12,-.3],[.25,-.37]])})}return{tex:e,uc:new zt,el:new zt,govde:new zt,kare(y,M){o===null&&(o=y-.016,M=.016),M=Math.min(.06,Math.max(.001,y-o)),o=y;let _=p(y);if(m(_,y,M),t.save(),t.setTransform(1,0,0,1,0,0),a=y<.19?Math.exp(-M*24):0,a?(t.globalCompositeOperation="destination-in",t.fillStyle=`rgba(0,0,0,${a})`,t.fillRect(0,0,i.width,i.height)):t.clearRect(0,0,i.width,i.height),t.restore(),y<.13)for(let b=3;b>0;b--){t.globalAlpha=.3;let x=p(y-M*b/4),w=x.kal[0]-_.kal[0];t.save(),t.translate(0,0);let I=r;r=r.map(T=>({...T,n:T.n.map(P=>({x:P.x+w,y:P.y}))})),g(x,y),r=I,t.restore()}t.globalAlpha=1,g(_,y),e.needsUpdate=!0;let S=_.P[13]*ds;this.uc.set(_.el1[0]+Math.cos(S)*1.7,_.el1[1]+Math.sin(S)*1.7),this.el.set(..._.el1),this.govde.set(_.kal[0],_.kal[1]+.7)},birak(){e.dispose()}}}var ks="vec4 gur(vec3 p){ return texture(uGur, p); }",Oc=qn(8,ks+"const vec3 KAN = vec3(.62, .012, .02), KOR = vec3(1., .16, .1);",`
void main(){ vec2 p = vP - vec2(0., .55); float r = length(p), t = max(uT, 0.), dol = smoothstep(-.42, 0., uT), son = 1. - smoothstep(2.5, 3.2, uT); vec3 c = vec3(0.);
  float R = 3.35 * (.35 + .65 * (1. - pow(1. - dol, 3.))) * (1. + .05 * exp(-t * 5.) * sin(t * 20.)), d = r - R; vec4 w = gur(vec3(vP * .08, uT * .04)), n = gur(vec3(vP * vec2(.09, .2) + w.rg * .25, uT * .05));
  // gece
  float a = smoothstep(.1, .8, 1.35 - r / 5.6 - (n.r - .5) * .9) * dol * .86; c += vec3(.012, .001, .003) * a;
  // ay: krater ve denizler, kenari kararir
  vec2 q = p / R; float z = sqrt(max(0., 1. - dot(q, q))); vec3 yu = vec3(q, z); float ky = gur(yu * .3 + .1).r * .55 + gur(yu * .8 + .3).g * .33 + gur(yu * 1.9).r * .12, kr = gur(yu * .95 + .6).a; float yuz = smoothstep(.72, .34, ky) * .8 + .2; yuz *= .7 + .45 * smoothstep(.35, .7, kr); vec3 ayr = mix(KAN * .1, KAN * .62 + KOR * .1, yuz) * (.22 + .78 * pow(z, .6)); ayr += KOR * .35 * exp(-t * 4.) * step(0., uT);
  float ic = smoothstep(.03, -.03, d); c = mix(c, ayr, ic * dol); a = max(a, ic * dol);
  c += KAN * exp(-max(d, 0.) * 1.7) * (1. - ic) * .36 * dol * (.75 + .25 * sin(t * 2.2)) + KOR * exp(-abs(d) * 11.) * .2 * dol;
  // bulut seritleri
  float bu = smoothstep(.56, .8, n.r * .6 + gur(vec3(vP * vec2(.16, .5) + vec2(t * .05, 0.), .4)).g * .4) * smoothstep(5.8, 2., r); c = mix(c, vec3(.012, .001, .003) + KAN * .05, bu * .85 * dol); a = max(a, bu * .7 * dol);
  // acilista halka
  float RR = 1. + (1. - exp(-t * 3.2)) * 6.6; c += KOR * exp(-pow((r - RR) / (.1 + t * .8), 2.)) * exp(-t * 4.6) * step(0., uT) * .4; c += KAN * exp(-r * 1.6) * dol * step(uT, 0.) * .6;
  yaz(c * son, a * son); }`),Vg="const vec3 AY = vec3(.36, .66, .82); float egri(float x){ return .1 + .038 * x * x + .015 * x; }",Bc=qn(9,ks+Vg+"uniform sampler2D uAdam; const vec3 GECE = vec3(.0022, .003, .005);",`
vec4 adam(vec2 p, float b){ vec2 q = (p - vec2(${Ai[0].toFixed(2)}, ${Ai[1].toFixed(2)})) / vec2(${Ai[2].toFixed(2)}, ${Ai[3].toFixed(2)}); if (q.x < .003 || q.x > .997 || q.y < .003 || q.y > .997) return vec4(0.); return texture(uAdam, q, b) * smoothstep(0., .16, q.x); }
void main(){ vec2 p = vP; float r = length(p), t = max(uT, 0.), dol = smoothstep(-.42, -.04, uT), son = 1. - smoothstep(2.3, 3., uT), kt = uT - ${Wi}; vec3 c = vec3(0.);
  // kesik: zarin icinden gecen yay. Sis iki yana kayar, aradan harita gorunur
  float v = p.y - egri(p.x), yan = sign(v), ac = kt < 0. ? 0. : (1. - exp(-kt * 10.)) * exp(-kt * .5) * (1. - smoothstep(1.3, 2.1, kt)), ucu = smoothstep(6.6, 2., abs(p.x + .3)), g = .3 * ac * ucu; vec2 m = p - vec2(-.35 * ac * yan, g * yan * .8);
  vec4 w = gur(vec3(m * .06, uT * .05 + .2)); float n = gur(vec3(m * vec2(.1, .15) + (w.rg - .5) * .35 + vec2(uT * .05, 0.), uT * .05)).r * .62 + gur(vec3(m * vec2(.26, .34) + (w.gb - .5) * .3, .4 + uT * .06)).g * .38;
  float d = 1.25 - length((m - vec2(.7, 1.25)) / vec2(6.3, 3.9)) * (1.55 - .4 * dol) - (n - .5) * 1.7, a = smoothstep(0., .8, d) * .9 * dol;
  // ay isigi alan sis: golge onunde kapkara secilsin
  float ay = exp(-length((p - vec2(3.1, 1.5)) / vec2(3.4, 2.4)) * 1.1) * smoothstep(-.1, .3, uT) + .3 * exp(-r * .7); c = GECE * a + AY * a * (ay * (.09 + .34 * smoothstep(.38, .72, n)) + .012 * smoothstep(.5, .75, n));
  float ara = kt < 0. ? 1. : smoothstep(g - .05, g + .04, abs(v)); ara = mix(1., ara, min(1., ac * 3.) * ucu); a *= ara; c *= ara; c += AY * exp(-max(abs(v) - g, 0.) * 11.) * ara * a * ac * ucu * .75;
  // golge: once kenari, sonra govdesi dumana karisir
  float eri = smoothstep(1.75, 2.55, uT), yan2 = smoothstep(.3, .7, gur(vec3(p * vec2(.3, .16) + vec2(0., -uT * .16), .7)).r * .65 + gur(vec3(p * .6, uT * .1)).g * .35) * .8 + .2 * smoothstep(-.6, 3., p.y); vec2 kay = (vec2(n, w.b) - .5) * vec2(1.4, 1.1) * eri; vec4 A = adam(p - kay - vec2(0., eri * .3), 0.); float kal = smoothstep(eri * 1.25 - .22, eri * 1.25 - .02, yan2 + .02) * (1. - smoothstep(.85, 1., eri));
  float h = A.a + A.r * 1.3, kn = 0.; for (int i = 1; i < 4; i++) { vec4 B = adam(p - kay - vec2(0., eri * .3) + vec2(-.028, .036) * float(i), float(i) * .5); kn += max(0., h - B.a - B.r * 1.3) / float(i); } kn *= .12 + .88 * smoothstep(.15, .24, uT);
  vec3 G = vec3(.0016, .0022, .0034) * A.a + AY * (.018 * A.r + .05 * A.g * (1. - A.b)) + AY * kn * .34 * (.55 + .45 * smoothstep(-.6, 2.8, p.y)) * (1. + 2.2 * exp(-max(kt, 0.) * 5.) * step(0., kt));
  float par = exp(-pow((p.x + p.y * .6 - 1.2 - 9. * max(0., uT - .16)) * 1.1, 2.)); G = mix(G, mix(vec3(.16, .23, .28), vec3(.8, .93, 1.), .35 + .65 * par) * (.45 + .55 * A.g), A.b); float ga = A.a * kal; c = mix(c, G / max(A.a, .001), ga); a = max(a, ga); c += AY * ga * smoothstep(.12, 0., yan2 + .02 - eri * 1.25) * eri * .06;
  yaz(c * son, a * son); }`,{uAdam:()=>null}),Nd=qn(8,ks+Vg,`
void main(){ vec2 p = vP; float v = p.y - egri(p.x), t = uT, kt = t - ${Wi}, x = clamp((p.x + 6.8) / 12.6, 0., 1.), gec = t - x * .125, ge = .34 * pow(sin(3.1416 * pow(x, .8)), .8) + .001; vec3 c = vec3(0.); float son = smoothstep(0., .03, x) * smoothstep(1., .97, x);
  float iz = smoothstep(0., .022, gec) * exp(-max(gec, 0.) * 9.) * son, bic = smoothstep(ge, ge * .1, v > 0. ? v * 2.4 : -v * .72); float tel = .6 + .4 * gur(vec3(p.x * .05, v * 1.6, .3)).r * 2.; c += mix(AY, vec3(1.), smoothstep(ge * .5, 0., abs(v))) * bic * iz * tel * 1.1 + AY * exp(-abs(v) * 5.) * iz * .35;
  if (kt > 0.) { float u = smoothstep(7., 1., abs(p.x)), k = .055 * u * exp(-kt * 5.) + .004; c += mix(AY, vec3(1.), .75) * smoothstep(k, k * .2, abs(v)) * u * exp(-kt * 3.6) * 1.6 + AY * exp(-abs(v) * (3. + kt * 14.)) * u * exp(-kt * 5.5) * .85 + vec3(.8, .94, 1.) * exp(-dot(p, p) * .5) * exp(-kt * 12.) * .7; }
  float P = max(c.r, max(c.g, c.b)); yaz(c, min(1., P * .55)); }`),Od=qn(3,ks,`
void main(){ vec2 p = vP; float r = length(p), t = max(uT, 0.), b = 1.12 * (1. - exp(-t * 9.)); vec2 y = p / max(r, .001); float n = gur(vec3(y * .3, r * .1 - t * .13)).r * .65 + gur(vec3(p * .22, .3 - t * .12)).g * .35; float a = smoothstep(.12, -.25, r - b - (n - .5) * 1.5) * .95; vec3 c = vec3(.004, .005, .008) * a + vec3(.05, .1, .13) * smoothstep(.55, .8, n) * a * .5; yaz(c, a); }`),Dc=qn(8,ks+"const vec3 GUL = vec3(.60, .012, .07), PEM = vec3(.95, .27, .38);float kalp(vec2 p){ p.x = abs(p.x); if (p.y + p.x > 1.) return length(p - vec2(.25, .75)) - .35355; vec2 a = p - vec2(0., 1.), b = p - .5 * max(p.x + p.y, 0.); return sqrt(min(dot(a, a), dot(b, b))) * sign(p.x - p.y); }",`
void main(){ vec2 p = vP; float r = length(p), th = atan(p.y, p.x), t = max(uT, 0.), dol = smoothstep(-.44, 0., uT), son = 1. - smoothstep(2.7, 3.3, uT); vec3 c = vec3(0.); vec4 w = gur(vec3(p * .07, uT * .05));
  float a = smoothstep(.1, .85, 1.25 - r / 6. - (w.r - .5) * .8) * dol * .55; c += vec3(.035, .002, .01) * a;
  for (int i = 0; i < 6; i++) { float f = float(i), ac = smoothstep(0., 1., clamp((uT + .4 - (5. - f) * .055) / .62, 0., 1.)); ac = ac + sin(ac * 3.1416) * .07; float R = mix(1., mix(4.55, 1.55, f / 5.), ac) * (1. + .012 * sin(t * 2. + f)), N = i < 2 ? 6. : 5., don = f * .8 + (1. - ac) * 1.6 + t * .03, u = (th + don) / 6.2832 * N, k = floor(u), v = fract(u) - .5;
    // her tac yapragi bir yanindaki komsusunun ustune biner
    float buk = (gur(vec3(cos(th + don) * .35, sin(th + don) * .35, f * .17)).r - .5) * .34, lob = R * (1. - .2 * pow(abs(v) * 2., 2.6) + buk * .35) , d = r - lob; float ic = smoothstep(.035, -.035, d); if (ic > 0.) { float x = r / lob, yan = smoothstep(-.5, .5, v), kiv = smoothstep(.86, .98, x + buk * .1), dam = gur(vec3(cos(th + don) * 2.2, sin(th + don) * 2.2, x * .25 + f * .3)).r; vec3 y = mix(GUL * .06, GUL * .8, smoothstep(.5, .95, x)) * (.62 + .5 * yan) * (.8 + .35 * dam); y = mix(y, mix(GUL, PEM, .5) * (.75 + .4 * yan), kiv * .6); y *= mix(.42, 1., smoothstep(-.5, -.3, v)) * (1. + .22 * smoothstep(.1, .5, v)); y = mix(y, y * 1.25 + PEM * .06, exp(-t * 2.) * .8); c = mix(c, y, ic * dol); a = max(a, ic * dol * .98); }
    else c *= mix(1., .55 + .45 * smoothstep(0., .5, d), step(d, .5) * dol); }
  // kalp dalgalari: iki atis
  for (int i = 0; i < 2; i++) { float s = uT - float(i) * .34; if (s < 0.) continue; float R = 1.4 + (1. - exp(-s * 2.6)) * 6.4, d = abs(kalp(p / R + vec2(0., .56))) * R; c += mix(GUL, PEM, .6) * (exp(-pow(d / (.06 + s * .28), 2.)) * exp(-s * 3.4) * 1.1); a = max(a, exp(-pow(d / (.08 + s * .2), 2.)) * exp(-s * 3.4) * .6); }
  c += PEM * exp(-r * r * .22) * exp(-t * 9.) * step(0., uT) * .5 + GUL * exp(-r * 1.5) * dol * step(uT, 0.) * .7; yaz(c * son, a * son); }`),kc=qn(9,ks+"uniform vec2 uKan[7]; const vec3 ATES = vec3(1., .14, .012), KIZ = vec3(.42, .014, .006), AK = vec3(1., .36, .08);",`
float dogru(vec2 p, vec2 a, vec2 b, out float h){ vec2 q = p - a, d = b - a; h = clamp(dot(q, d) / dot(d, d), 0., 1.); return length(q - d * h); }
void main(){ vec2 p = vec2(abs(vP.x), vP.y); float r = length(p), t = max(uT, 0.), dol = smoothstep(-.4, 0., uT), son = 1. - smoothstep(2.3, 3.1, uT); vec3 c = vec3(0.);
  vec4 w = gur(vec3(vP * .09, uT * .12)), n1 = gur(vec3(vP.x * .15, vP.y * .1 - uT * .42, uT * .08) + (w.rga - .5) * .22), n2 = gur(vec3(vP.x * .36, vP.y * .22 - uT * .85, .4) + (n1.rga - .5) * .2); float n = n1.r * .58 + n2.g * .42;
  // zar: cokgen, parmak aralari iceri oyuk. d < 0 icerisi
  float d = 1e3, s = 1.; for (int i = 0, j = 6; i < 7; j = i, i++) { vec2 e = uKan[j] - uKan[i], q = p - uKan[i], b = q - e * clamp(dot(q, e) / dot(e, e), 0., 1.); d = min(d, dot(b, b)); bvec3 k = bvec3(p.y >= uKan[i].y, p.y < uKan[j].y, e.x * q.y > e.y * q.x); if (all(k) || all(not(k))) s = -s; } d = s * sqrt(d);
  for (int i = 2; i < 5; i++) { vec2 o = (uKan[i] + uKan[i + 1]) * .5, y = o - uKan[1]; float R = length(uKan[i] - uKan[i + 1]) * .62; o += normalize(y) * R * .62; d = max(d, R - length(p - o)); }
  float kem = 9., kal = 0., h; for (int i = 2; i < 6; i++) { float q = dogru(p, uKan[1], uKan[i], h); q -= .085 * (1. - h * .8); if (q < kem) kem = q; } { float q = dogru(p, uKan[0], uKan[1], h) - .15; kem = min(kem, q); }
  float ic = smoothstep(.05, -.05, d + (n - .5) * .22) * dol, koyu = smoothstep(7.5, 1., r); float a = smoothstep(.1, .8, 1.25 - r / 6.4 - (w.r - .5) * .7) * dol * .6; c += vec3(.012, .002, .001) * a;
  // deri: arkasindan ates gecer, damarli
  float dmr = pow(1. - abs(gur(vec3(p * .3, .2)).g * 2. - 1.), 10.); vec3 der = mix(KIZ * .22, KIZ * 1.1 + ATES * .16, smoothstep(.3, .8, n)) * (.55 + .7 * smoothstep(-1.6, 0., d)); der += ATES * .16 * dmr; c = mix(c, der, ic); a = max(a, ic);
  c = mix(c, vec3(.02, .004, .003) + ATES * .22 * smoothstep(-.05, .0, kem), smoothstep(.03, -.03, kem) * dol); a = max(a, smoothstep(.03, -.03, kem) * dol * .97); c += ATES * exp(-max(kem, 0.) * 13.) * .1 * dol;
  // kenardan yukari yalayan alev
  float dd = max(min(d, kem), 0.), al = smoothstep(.0, .55, n * 1.5 - .42 - dd * (.62 + .25 * smoothstep(1., -3., p.y)) + exp(-t * 4.) * .3) * step(0., d) * dol; vec3 fl = mix(KIZ, ATES, smoothstep(.1, .6, al)); fl = mix(fl, AK, smoothstep(.75, 1.1, al + (n - .5)) * .7); c = mix(c, fl * 1.15, al * .92); a = max(a, al * .85); c += ATES * exp(-abs(d) * 5.) * .4 * dol * (.5 + n);
  // patlama: zarin cevresinden yukari puskuren ates
  float pt = exp(-t * 2.4) * step(0., uT), yb = length(vec2(vP.x, vP.y > 0. ? vP.y * .42 : vP.y * 1.2)), pf = smoothstep(.0, .55, (n - .5) * 2.6 + (1.0 + pt * 2.2 - yb) * .7) * smoothstep(0., .08, uT) * smoothstep(1.5, .5, uT); c = mix(c, mix(mix(KIZ, ATES, smoothstep(.1, .6, pf)), AK, smoothstep(.75, 1.3, pf + n - .5)), pf * .9); a = max(a, pf * .9);
  c += AK * exp(-r * r * .16) * exp(-t * 10.) * step(0., uT) * .7 + ATES * exp(-r * 1.4) * dol * step(uT, 0.) * .8; float RR = 1. + (1. - exp(-t * 3.4)) * 7.6; c += ATES * exp(-pow((r - RR) / (.12 + t * .9), 2.)) * exp(-t * 4.4) * step(0., uT) * .3; yaz(c * son, a * son); }`,{uKan:()=>Array.from({length:7},()=>new zt)});function Bd(i,t,e){let n=i.material.uniforms.uKan.value,s=[[.95,.42,1.25],[1.33,.72,4.9],[1.16,.17,6.4],[1.02,-.2,5.6],[.86,-.62,4.4]],r=.95+(.72-.95)*t+e*.1;n[0].set(.35,.1),n[1].set(.35+Math.cos(r+.25)*2.6*(.4+.6*t),.2+Math.sin(r+.25)*2.6);for(let o=1;o<5;o++){let[a,l,c]=s[o],u=1.45+(l-1.45)*t+e*(.05+o*.035),d=(c-1.6)*(.45+.55*t);n[o+1].set(n[1].x+Math.cos(u)*d,n[1].y+Math.sin(u)*d)}return n[6].set(.2,-1.1*t-.2),i}var Dd=qn(6,ks,`
void main(){ vec2 p = vP; float t = max(uT, 0.); vec4 w = gur(vec3(p.x * .12, p.y * .1 - t * .2, t * .06)); float n = gur(vec3(p.x * .2, p.y * .13 - t * .34, .3) + (w.rga - .5) * .3).r, gen = .5 + max(0., p.y) * .24, ust = -.4 + t * 3.4, a = smoothstep(gen + .3, gen * .2, abs(p.x + (w.g - .5) * 1.6 * smoothstep(0., 3., p.y)) + (n - .5) * 1.1) * smoothstep(-.7, .3, p.y) * smoothstep(ust + .8, ust - 1.4, p.y) * smoothstep(0., .25, uT) * (1. - smoothstep(1.7, 3., uT)) * .62; yaz(mix(vec3(.035), vec3(.16, .15, .145), n) * a, a); }`);var H=Math.random,Me=(i,t,e)=>Math.min(1,Math.max(0,(e-i)/(t-i))),Gg=i=>i*i*(3-2*i),$=new F,kd=new F,Fr=new ae,vn=i=>i[H()*i.length|0],Zo=["#2f7d1e","#4b9a2a","#1f5f1c","#6fae35"],Ew=["#8a4a1c","#a8652a","#5e3416","#94702c"],jo=["#a30d2c","#c42348","#7d0a22","#d8506c"],Fd=["#4a2530","#5f3a3c","#38222a"],kr=(i,t,e,n,s,r,o=.2)=>{for(let a=0;a<n;a++){let l=H()*6.28;i.yon(Math.cos(l)*s*(.3+H()),Math.sin(l)*s*(.3+H())+.2,H()*.5,$),i.toz.ekle({x:t.x+$.x*.1,y:t.y+$.y*.1,z:t.z+$.z*.1,vx:$.x,vy:$.y,vz:$.z,s:.92,b:e*.55,by:e*1.2,o:.4+H()*.4,a:o,toz:!0,renk:Array.isArray(r)?vn(r):r})}},Jo=(i,t,e,n,s,r)=>{for(let o=0;o<n;o++){let a=H()*6.28,l=.7+H()*1.9;i.toz.ekle({x:t.x+Math.cos(a)*e*.5,y:.1,z:t.z+Math.sin(a)*e*.5,vx:Math.cos(a)*l,vy:.3,vz:Math.sin(a)*l,s:.91,b:.45*e,by:1.3*e,o:.5+H()*.4,a:r,toz:!0,renk:s})}},Fc=(i,t,e,n,s,r=1.2)=>{for(let o=0;o<e;o++){let a=H()*6.28,l=n*(.25+H());i.yon(Math.cos(a)*l,Math.sin(a)*l+r,H()*2,$),i.toz.ekle({x:t.x,y:t.y,z:t.z,vx:$.x,vy:$.y,vz:$.z,s:.925,b:.05+H()*.1,o:.6+H()*1.2,a:.9,renk:Array.isArray(s)?vn(s):s})}},fs=(i,t,e,n,s)=>{for(let r=0;r<e;r++){let o=s.ust?(H()-.5)*2.6+1.57:H()*6.28,a=n*(.35+H());i.yon(Math.cos(o)*a,Math.sin(o)*a+(s.yk??1),H()*2.5,$),i.uc.ekle({x:t.x+$.x*.05,y:t.y+$.y*.05,z:t.z+$.z*.05+(s.z||0),vx:$.x,vy:$.y,vz:$.z,g:i.yon(s.ruz||0,-(s.g??1.5),0).clone(),s:.945,b:s.b*(.7+H()*.6),o:(s.o||1.6)*(.7+H()*.6),tur:s.tur,renk:vn(s.renk),salin:1.1,h:2+H()*5})}},Hg=(i,t,e,n)=>{for(let s=0;s<e;s++){let r=H()*6.28,o=1+H()*2.2;i.uc.ekle({x:t.x,y:.2,z:t.z,vx:Math.cos(r)*o,vy:1.6+H()*2,vz:Math.sin(r)*o,g:new F(0,-3,0),s:.95,b:n.b*(.7+H()*.6),o:.5+H()*.5,tur:n.tur,renk:vn(n.renk),h:3+H()*5})}},Rw=(i,t,e,n,s=1)=>{for(let r=0;r<e;r++){let o=H()*6.28,a=(.8+H()*2.6)*s;i.toz.ekle({x:t.x,y:.15,z:t.z,vx:Math.cos(o)*a,vy:1.6+H()*2.6,vz:Math.sin(o)*a,g:11,s:.985,b:.05+H()*H()*.13,o:.25+H()*.25,a:1,toz:!0,renk:n})}},Uc=(i,t,e,n,s,r=1)=>{for(let o=0;o<e;o++){let a=H()*6.28,l=n*(.35+H());i.yon(Math.cos(a)*l,Math.abs(Math.sin(a))*l*r+1,H()*3,$),i.kiv.ekle({x:t.x,y:t.y,z:t.z,vx:$.x,vy:$.y,vz:$.z,g:i.yon(0,-12,0).clone(),s:.972,o:.35+H()*.7,k:.013+H()*.014,u:.06,ak:.3,renk:s})}},Ud=(i,t,e,n)=>n.copy(e).applyQuaternion(Fr.copy(t.g.quaternion).invert()),dn=(i,t,e,n,s,r,o,a,l=0,c=1.3)=>{let u=t[n];u||(u=t[n]=s(),i.ekle(u),t.cop.push(u));let d=u.material.uniforms;return d.uT.value=a,d.uCik.value=l,i.koy(u,r,o*c,o*(u.boy||1)),i.kart(u,t),u},Wg=(i,t,e)=>{for(let n of i.g.userData.yazilar)n.emissiveIntensity=n.userData.on?t:e},Qo=i=>{let t=i-Math.floor(i),e=(n,s)=>Math.exp(-(((t-n)/s)**2));return e(.12,.055)+.7*e(.36,.07)};function qg(){let i=new nn,t=new zn({color:"#b9c8d2",metalness:1,roughness:.2,envMapIntensity:1.8,flatShading:!0,emissive:"#4d6a78"}),e=new zn({color:"#4a505c",emissive:"#0b0e13",metalness:.85,roughness:.4,envMapIntensity:1.7}),n=(s,r,o,a,l,c=[1,1,1])=>{let u=new Qt(s,r);return u.position.set(o,a,l),u.scale.set(...c),i.add(u),u};n(new Rs(.13,.11,.9,4,1),t,0,.95,0,[1,1,.3]),n(new po(.1102,.5,4,1),t,0,.25,0,[1,-1,.3]),n(new mi(.62,.085,.13),e,0,1.43,0);for(let s of[-1,1])n(new is(.066,10,8),e,.32*s,1.45,0);n(new Rs(.055,.05,.5,10),e,0,1.7,0);for(let s=0;s<4;s++)n(new mo(.056,.012,6,12),t,0,1.54+s*.1,0).rotation.x=Math.PI/2;return n(new is(.085,12,10),t,0,2,0),i.birak=()=>{i.traverse(s=>s.geometry?.dispose()),t.dispose(),e.dispose()},i}var Yg={5:{hazir:()=>[Pc(),Lc()],cik:470,sarj:440,dus:190,carp(i,t,e,n,s){Jo(i,e,n.boy,Math.min(6,Math.round(e.g*.5))*s,"#5d6b45",.13),e.g>3&&Hg(i,e,Math.round(3*s),{tur:0,b:.36,renk:Zo})},iz(i,t,e,n){H()<.3&&i.toz.ekle({x:n.x+(H()-.5)*e.boy,y:n.y+(H()-.5)*e.boy,z:n.z+(H()-.5)*e.boy,vy:.5,vx:(H()-.5)*.6,b:.05+H()*.06,o:.5+H()*.5,a:.8,renk:"#a8f05a"})},indi(i,t,e,n,s){kr(i,n,e.olcek,s?8:4,2.4,"#6b7350",.16),s&&fs(i,n,7,4,{tur:0,b:e.olcek*.32,renk:Zo,o:.85,g:2.4}),i.sars=Math.max(i.sars,s?2:.8)},dolu(i,t,e,n,s){if(s.uIsik.value=n*n*.8,n<=0)return;let r=-.42*(1-n)-.001;if(dn(i,t,e,"orman",Pc,e.g.position,e.g.scale.x,r),dn(i,t,e,"filiz",Lc,e.g.position,e.g.scale.x,r,0,1.1),H()<.6){i.yon((H()-.5)*6,(H()-.5)*5,0,$);let o=e.g.position;i.toz.ekle({x:o.x+$.x,y:o.y+$.y,z:o.z+$.z,vx:-$.x*2,vy:-$.y*2,vz:-$.z*2,s:1,b:.06+H()*.06,o:.42,a:.85,renk:"#a8f05a"})}},yirmi(i,t,e,n){let s=e.g.userData.U,r=n.p;i.parla(r,"#9be85a",90),i.sars=6,Fc(i,r,80,7,["#a8f05a","#6fd23c"]),fs(i,r,26,9,{tur:0,b:e.olcek*.38,renk:Zo,o:2.3,ust:!0,g:1.8}),n.f=(o,a,l,c,u)=>{dn(i,t,e,"orman",Pc,l,c,o,u);let d=dn(i,t,e,"filiz",Lc,l,c,o,u,1.1);d.material.uniforms.uZaman.value=o,s.uIsik.value=(.14+.9*Math.exp(-o*2.4)+Math.sin(o*3)*.03)*(1-u),o>.5&&o<2.4&&H()<.07&&(i.yon((H()-.5)*5*c,2.6*c,.6,$),i.uc.ekle({x:l.x+$.x,y:l.y+$.y,z:l.z+$.z,vx:0,vy:0,vz:0,g:i.yon(.2,-1.3,0).clone(),s:.96,b:c*.3,o:1.6,tur:H()<.5?1:0,renk:H()<.5?"#f0d9e4":vn(Zo),salin:1.4}))}},bir(i,t,e,n){let s=e.g.userData.U,r=0;n.f=(o,a,l,c,u)=>{s.uKul.value=Me(.05,.8,o),s.uIsik.value=0;let d=Me(1.05,2.2,o);s.uEri.value=d*1.15,e.golge=1-d;for(let h of e.g.userData.yazilar)h.opacity=1-(h.userData.on?Me(.45,.7,d):Me(.1,.5,d));if(o>.3&&H()<(d>0&&d<1?.95:.12))for(let h=0;h<(d>0?2:1);h++){i.yon((H()-.5)*1.7*c,(H()-.5)*1.7*c,c*.8,$);let f={x:l.x+$.x,y:l.y+$.y,z:l.z+$.z};i.yon(1.2+H()*2.6,.4+H()*1.6,0,$),i.uc.ekle({...f,vx:$.x,vy:$.y,vz:$.z,g:i.yon(1.6,-.9,0).clone(),s:.97,b:c*(.24+H()*.16),o:1.3+H()*.8,tur:0,renk:vn(Ew),salin:1.6})}!r&&o>.5&&(r=1,t.k.classList.add("kuru")),d>=1&&(e.g.visible=!1)}},cik3(i,t,e,n,s){H()<.22&&fs(i,n,1,2.4,{tur:0,b:s*.3,renk:Zo,o:.8}),H()<.5&&Fc(i,n,1,1.6,"#a8f05a")}},6:{hazir:()=>[Oc()],cik:480,sarj:430,dus:180,carp(i,t,e,n,s){Jo(i,e,n.boy,Math.min(5,Math.round(e.g*.4))*s,"#6d5f5e",.12),Rw(i,e,Math.round(Math.min(10,e.g*.8)*s),"#6d0510"),n.siv&&n.siv.h.add($.set(H()-.5,0,H()-.5).multiplyScalar(e.g*.5)),e.g>11&&(i.sars=Math.max(i.sars,1.4))},iz(i,t,e,n){H()<.35&&i.toz.ekle({x:n.x,y:n.y,z:n.z,vx:(H()-.5)*.4,vy:.1,vz:(H()-.5)*.4,b:e.boy*.6,by:e.boy,o:.3+H()*.3,a:.13,toz:!0,renk:"#3a0509"})},kare(i,t,e,n,s,r,o,a){let l=e.siv??={n:new F(0,1,0),h:new F,p:a.clone(),v:new F},c=Math.max(o,.001);$.copy(a).sub(l.p).divideScalar(c).clampLength(0,14),l.p.copy(a),kd.copy($).sub(l.v).multiplyScalar(-.05).clampLength(0,.9),l.v.lerp($,.4),$.set(0,1,0).lerp(i.yon(0,.975,.22,new F),s).add(kd).sub(l.n);let u=Math.ceil(c/.009);for(let d=0;d<u;d++)l.h.addScaledVector($,95*c/u).multiplyScalar(1-3.4*c/u),l.n.addScaledVector(l.h,c/u),$.addScaledVector(l.h,-c/u);l.n.normalize(),n.uAsagi.value.copy(l.n).applyQuaternion(Fr.copy(e.g.quaternion).invert())},indi(i,t,e,n,s){kr(i,n,e.olcek,s?8:4,2.6,"#8d7a72",.16),e.siv?.h.add(i.yon((H()-.5)*9,0,3)),i.sars=Math.max(i.sars,s?2.6:.9)},dolu(i,t,e,n,s){s.uIsik.value=n*n*.34,s.uSiv.value=.16+n*.5,!(n<=0)&&dn(i,t,e,"ay",Oc,e.g.position,e.g.scale.x,-.42*(1-n)-.001)},yarasa(i,t,e,n,s){for(let r=0;r<n;r++){let o=H()*3.9-.4,a=5+H()*6;i.yon(Math.cos(o)*a,Math.sin(o)*a*.8+1.2,.4+H()*2.4,$);let l=new ae().setFromRotationMatrix(new te().makeBasis(i.sag,i.ust,i.arka)).multiply(new ae().setFromEuler(new An((H()-.5)*.7,(H()-.5)*.8,(Math.PI/2-o)*-.55+(H()-.5)*.5)));i.uc.ekle({x:t.x+$.x*.06,y:t.y+$.y*.06,z:t.z+$.z*.06,vx:$.x,vy:$.y,vz:$.z,g:i.yon(Math.cos(o)*2,2.2,0).clone(),s:.975,b:e*(.55+H()*.6),by:e*.5,o:1.1+H()*1.1,gec:H()*s,tur:2,renk:H()<.75?"#070205":"#2c0408",kan:17+H()*12,h:.25,q:l})}},yirmi(i,t,e,n){let s=e.g.userData.U,r=n.p;i.parla(r,"#ff2a2a",110),i.sars=9,this.yarasa(i,r,e.olcek,34,.8);for(let o=0;o<70;o++){let a=(H()-.5)*2.9+1.57,l=4+H()*7;i.yon(Math.cos(a)*l,Math.sin(a)*l,H()*2.5,$),i.toz.ekle({x:r.x,y:r.y,z:r.z,vx:$.x,vy:$.y,vz:$.z,s:.94,b:.06+H()*H()*.2,o:.4+H()*.6,a:1,toz:!0,renk:vn(["#6d0510","#8e0a16","#4a0309"])})}n.f=(o,a,l,c,u)=>{dn(i,t,e,"ay",Oc,l,c,o,u),s.uSiv.value=.66-.3*Me(.6,2.2,o),s.uIsik.value=(.06+.4*Math.exp(-o*2.2)+Qo(o*.95)*.14)*(1-u)}},bir(i,t,e,n){let s=e.g.userData.U,r=0;n.f=(o,a,l,c,u)=>{let d=[.12,.34,.56];for(;r<3&&o>d[r];)r++,i.sars=2+r*1.2,e.siv?.h.add(i.yon((H()-.5)*8,0,2)),r===3&&t.k.classList.add("kanli");s.uCat.value+=([0,.25,.45,.7][r]-s.uCat.value)*Math.min(1,a*22);let h=Me(.5,1.9,o);if(s.uSiv.value=.16-1.4*h*(2-h)*.98,s.uKul.value=Me(.6,2,o),o>.45&&o<2&&H()<.85)for(let f=0;f<2;f++){i.yon((H()-.5)*1.3*c,(-.45-H()*.4)*c,c*.75,$);let p={x:l.x+$.x,y:l.y+$.y,z:l.z+$.z};i.yon((H()-.5)*.4,-1.4-H()*2.6,0,$),i.toz.ekle({...p,vx:$.x,vy:$.y,vz:$.z,s:1.014,b:.06+H()*.1,o:.3+H()*.35,a:1,toz:!0,renk:vn(["#6d0510","#8e0a16","#4a0309"])})}}},cik3(i,t,e,n,s){H()<.5&&kr(i,n,s,1,1.4,"#3a0509",.2),t.ozel>=0&&H()<.1&&this.yarasa(i,n,s*.7,1,0)}},7:{hazir:()=>[Bc(),Nd(),Od(),qg()],cik:560,sarj:400,dus:110,is(i,t,e,n,s,r=.3){kr(i,t,e,n,s,["#07090d","#0f131a","#1a212c"],r)},carp(i,t,e,n,s){if(Jo(i,e,n.boy,Math.min(7,Math.round(e.g*.6))*s,"#12151b",.2),e.g>6)for(let r=0;r<5*s;r++){let o=H()*6.28,a=3+H()*5;i.kiv.ekle({x:e.x,y:.1,z:e.z,vx:Math.cos(o)*a,vy:1+H()*2.5,vz:Math.sin(o)*a,g:new F(0,-14,0),s:.95,o:.12+H()*.18,k:.012,u:.05,ak:.7,renk:"#a6d6e8"})}},iz(i,t,e,n){i.toz.ekle({x:n.x,y:n.y,z:n.z,vx:(H()-.5)*.4,vy:.12,vz:(H()-.5)*.4,b:e.boy*1.5,by:e.boy*.6,o:.28+H()*.22,a:.3,toz:!0,renk:"#06080c"})},kare(i,t,e,n,s,r,o,a){if(r>0||s<=0)return;let l=Gg(Me(.03,.24,s))*(1-Gg(Me(.74,.97,s)));n.uEri.value=l*1.15,e.golge=1-l;for(let c of e.g.userData.yazilar)c.opacity=(e.x.b?1-s*.45:1)*(1-Me(.25,.6,l));e.g.children[0].visible=l<.99,e.g.children[0].castShadow=l<.2,l>.02&&l<.985&&this.is(i,a,e.g.scale.x*1.9,e.asil?5:2,1.7,.5)},indi(i,t,e,n,s){this.is(i,n,e.olcek,s?12:6,4,.34),i.sars=Math.max(i.sars,s?3:1)},dolu(i,t,e,n,s){if(s.uIsik.value=n*.35,n<=0)return;let r=e.g.position,o=e.g.scale.x;dn(i,t,e,"suikast",Bc,r,o,-.42*(1-n)-.001),H()<.8&&(i.yon((H()-.5)*11,(H()-.3)*6,-.5,$),i.toz.ekle({x:r.x+$.x,y:r.y+$.y,z:r.z+$.z,vx:-$.x*.9,vy:-$.y*.9,vz:0,s:1,b:.7,by:.9,o:.5,a:.22,toz:!0,renk:"#06080c"})),!t.pir&&n>.5&&(t.pir=1,i.yon(-5.2*o,1.7*o,.2,$),i.toz.ekle({x:r.x+$.x,y:r.y+$.y,z:r.z+$.z,b:o*1.3,by:-o*.8,o:.24,a:.8,renk:"#cfeaf5"}))},yirmi(i,t,e,n){let s=e.g.userData.U,r=zg(),o=new F,a=0,l=0;t.cop.push(r);let c=(d,h,f,p,v=0)=>i.yon(f*h,p*h,v,o).add(d),u=(d,h,f,p)=>{i.yon(d*f,h*f,H(),$),i.kiv.ekle({x:o.x,y:o.y,z:o.z,vx:$.x,vy:$.y,vz:$.z,g:i.yon(0,-9,0).clone(),s:.945,o:p*(.4+H()),k:.014,u:.055,ak:.8,renk:"#a6d6e8"})};n.f=(d,h,f,p,v)=>{d<2.7&&r.kare(d,h);let m=dn(i,t,e,"suikast",Bc,f,p,d,v);if(m.material.uniforms.uAdam.value=r.tex,d<1.6){let g=dn(i,t,e,"savur",Nd,f,p,d,v,-1.15);g.renderOrder=4,g.visible=!0}else t.savur&&(t.savur.visible=!1);if(!a){a=1,i.sars=4;for(let g=0;g<16;g++)c(f,p,-6+H()*9,.4+H()*1.6,-.8),i.yon(6+H()*9,H()*1.4,0,$),i.toz.ekle({x:o.x,y:o.y,z:o.z,vx:$.x,vy:$.y,vz:$.z,s:.9,b:p*1.1,by:p*1.6,o:.35+H()*.4,a:.3,toz:!0,renk:"#07090d"})}if(a===1&&d>.125){a=2;for(let g=0;g<9;g++)c(f,p,4.6+H()*.9,-.55,-.6),i.yon(2+H()*4,H()*1.2,0,$),i.toz.ekle({x:o.x,y:o.y,z:o.z,vx:$.x,vy:$.y,vz:$.z,s:.9,b:p*.5,by:p*1.2,o:.5+H()*.4,a:.16,toz:!0,renk:"#5b666c"})}if(a===2&&d>Wi){a=3,i.sars=11,t.k.classList.add("kesildi"),i.parla(f,"#cfeaf5",120);for(let g=0;g<60;g++){let y=(H()-.5)*10;c(f,p,y,.1+.038*y*y,.9);let M=H()<.5?-1:1;u((H()-.3)*1.2,M*(.3+H()),3+H()*6,.5)}this.is(i,f,e.olcek,10,5,.34)}if(d>1.75&&d<2.6)for(let g=0;g<2;g++)c(f,p,2.4+H()*2.4,-.3+H()*2.8,-.7),i.yon((H()-.3)*1.6,.5+H()*1.6,0,$),i.toz.ekle({x:o.x,y:o.y,z:o.z,vx:$.x,vy:$.y,vz:$.z,s:.97,b:p*.5,by:p*1.3,o:.5+H()*.5,a:.22,toz:!0,renk:"#07090d"});s.uIsik.value=(.08+.5*Math.exp(-d*6)+1.3*Math.exp(-Math.max(0,d-Wi)*4)*(d>Wi?1:0))*(1-v),Wg(e,.9+(d>Wi?1.4*Math.exp(-(d-Wi)*2):0),.3)}},bir(i,t,e,n){let s=e.g.userData.U,r=qg(),o=new ae,a=0;r.visible=!1,i.ekle(r),t.cop.push(r);let l=new F;n.f=(c,u,d,h,f)=>{if(c<.5){e.g.position.addScaledVector(i.sag,Math.sin(c*85)*.03*h*c*2),H()<.4&&this.is(i,d,h,1,1.4,.25);return}r.visible=!0;let p=Me(.5,.62,c),v=c-.62;i.yon(.3*h,-.34*h,h*.3,l).add(d),$.copy(i.yon(.6,.74,.3)).normalize(),Iw.lookAt(kd.set(0,0,0),i.arka,$),Fr.setFromUnitVectors(Xg,$),o.copy(Fr).multiply(Cw.setFromAxisAngle(Xg,.5));let m=v>0?Math.sin(v*46)*.16*Math.exp(-v*5.5):0;if(r.quaternion.copy(o),r.rotateZ(m),r.position.copy(l).addScaledVector($,(1-p)*9),r.scale.setScalar(h*1.05*(1-Me(.2,1,f))),v>0&&!a){a=1,e.g.children[0].visible=!1,e.golge=0;for(let g of e.g.userData.yazilar)g.userData.on||(g.opacity=0);i.sars=8,i.parla(d,"#cfeaf5",60),this.is(i,d,h*1.5,34,6.5,.5),t.k.classList.add("saplandi");for(let g=0;g<20;g++){let y=H()*6.28,M=3+H()*5;i.yon(Math.cos(y)*M,Math.sin(y)*M+1,1,$),i.kiv.ekle({x:l.x,y:l.y,z:l.z,vx:$.x,vy:$.y,vz:$.z,s:.94,o:.15+H()*.25,k:.013,u:.05,ak:.8,renk:"#a6d6e8"})}}if(v>0){let g=dn(i,t,e,"golge_",Od,d,h*.92,v,f,.5);g.renderOrder=-1;for(let y of e.g.userData.yazilar)y.userData.on&&(y.emissiveIntensity=1.1+1.4*Math.exp(-v*3),y.userData.m.scale.setScalar(.62*(1+.55*Me(0,.35,v))))}}},cik3(i,t,e,n,s){H()<.8&&this.is(i,n,s,1,1.8,.3)}},8:{hazir:()=>[Dc()],cik:480,sarj:560,dus:190,carp(i,t,e,n,s){Jo(i,e,n.boy,Math.min(5,Math.round(e.g*.4))*s,"#a07a80",.12),e.g>3&&Hg(i,e,Math.round(3*s),{tur:1,b:.34,renk:jo})},iz(i,t,e,n){H()<.4&&i.toz.ekle({x:n.x+(H()-.5)*e.boy,y:n.y+(H()-.5)*e.boy,z:n.z+(H()-.5)*e.boy,vy:.4,vx:(H()-.5)*.5,b:.05+H()*.07,o:.4+H()*.5,a:.8,renk:vn(["#ff6f98","#ffb3c6"])})},kare(i,t,e,n,s,r){if(Ud(i,e,i.ust,n.uAsagi.value),e.kirik)return;let o=Qo(performance.now()/860);n.uGoz.value=r<0?s*(.55+.5*o):.5*Math.exp(-r/160)+.1+.22*o,r<0&&s>.5&&e.g.scale.multiplyScalar(1+o*.035)},indi(i,t,e,n,s){kr(i,n,e.olcek,s?7:4,2.4,"#b08a86",.14),s&&fs(i,n,7,4,{tur:1,b:e.olcek*.3,renk:jo,o:.85,g:2.4}),i.sars=Math.max(i.sars,s?1.8:.7)},dolu(i,t,e,n,s){let r=Qo(n*1.9);if(s.uIsik.value=n*.45+r*.4,s.uGoz.value=.6+r*.5,e.g.scale.multiplyScalar(1+r*.06),!(n<=0)&&(dn(i,t,e,"gul",Dc,e.g.position,e.g.scale.x,-.44*(1-n)-.001),H()<.5)){i.yon((H()-.5)*6,(H()-.5)*5,0,$);let o=e.g.position;i.toz.ekle({x:o.x+$.x,y:o.y+$.y,z:o.z+$.z,vx:-$.x*2,vy:-$.y*2,vz:-$.z*2,s:1,b:.06+H()*.07,o:.42,a:.85,renk:"#ff8fb0"})}},yirmi(i,t,e,n){let s=e.g.userData.U,r=n.p;i.parla(r,"#ff7fa5",80),i.sars=5,Fc(i,r,70,7,["#ff6f98","#ffb3c6"]),fs(i,r,34,9,{tur:1,b:e.olcek*.36,renk:jo,o:2.5,ust:!0,g:1.6}),n.f=(o,a,l,c,u)=>{dn(i,t,e,"gul",Dc,l,c,o,u);let d=Qo(o*1.15);s.uIsik.value=(.1+.6*Math.exp(-o*2.4)+d*.22)*(1-u),s.uGoz.value=.25+d*.4,e.g.scale.multiplyScalar(1+d*.035),o>.3&&o<2.5&&H()<.16&&(i.yon((H()-.5)*8*c,3.4*c,.8,$),i.uc.ekle({x:l.x+$.x,y:l.y+$.y,z:l.z+$.z,g:i.yon((H()-.5)*.6,-1.7,0).clone(),s:.965,b:c*(.24+H()*.14),o:1.9,tur:1,renk:vn(jo),salin:1.6}))}},bir(i,t,e,n){let s=e.g.userData.U,r=0,o;n.f=(a,l,c,u,d)=>{let h=Qo(a*1.9);if(s.uGoz.value=(.6+h*.5)*(1-Me(.3,.62,a)),s.uKul.value=Me(.25,1.1,a),s.uCat.value=Me(.18,.5,a)*.34*(1-Me(.6,.8,a)),a<.6){a>.2&&e.g.rotateZ(Math.sin(a*95)*.03*Me(.2,.5,a));return}if(!r){r=1,e.kirik=!0,o=Or(...e.yap);let g=o.userData.U;g.uKay.value.copy(s.uKay.value),Ud(i,e,i.sag,s.uYx.value),g.uYx.value.copy(s.uYx.value),s.uYar.value=-1,g.uYar.value=1,o.children[0].castShadow=!1,i.ekle(o),o.birak=()=>Ic(o),t.cop.push(o),i.sars=6,i.parla(c,"#ff7fa5",40),t.k.classList.add("soluk");for(let[y,M]of[[e.g,1],[o,-1]])for(let _ of y.userData.yazilar){let S=(_.userData.m.position.dot(s.uYx.value)-.27)*M;(!_.userData.on&&S>-.17||_.userData.on&&M<0)&&(_.userData.m.visible=!1)}for(let y=0;y<26;y++)i.yon((H()-.5)*5,(H()-.4)*4,1+H(),$),i.toz.ekle({x:c.x+$.x*.1*u,y:c.y+$.y*.15*u,z:c.z+$.z*u,vx:$.x,vy:$.y,vz:$.z,g:0,s:.94,b:.04+H()*.07,o:.5+H()*.4,a:.95,toz:!0,renk:vn(["#8c6a72","#c9a6ad","#5f3a45"])});fs(i,c,12,3,{tur:1,b:u*.32,renk:Fd,o:2.2,g:1.4,yk:.5})}let f=a-.6,p=1-Math.exp(-f*5),v=1+Math.exp(-f*6)*Math.sin(f*17)*.35,m=o.userData.U;m.uKul.value=s.uKul.value,m.uZaman.value=s.uZaman.value,m.uAsagi.value.copy(s.uAsagi.value),m.uGoz.value=0,m.uEri.value=s.uEri.value,o.position.copy(e.g.position),o.quaternion.copy(e.g.quaternion),o.scale.copy(e.g.scale),o.userData.yazilar.forEach((g,y)=>{g.opacity=1-Me(0,.45,d)}),e.g.position.addScaledVector(i.sag,-.2*u*p*v).addScaledVector(i.ust,-.05*u*p),e.g.quaternion.premultiply(Fr.setFromAxisAngle(i.arka,.15*p*v)),o.position.addScaledVector(i.sag,.34*u*p*v).addScaledVector(i.ust,-.13*u*p),o.quaternion.premultiply(Fr.setFromAxisAngle(i.arka,-.3*p*v)),d>0&&(m.uEri.value=d*1.12),a<2.4&&H()<.06&&fs(i,c,1,1.6,{tur:1,b:u*.28,renk:Fd,o:1.8,g:1.5,yk:.4})}},cik3(i,t,e,n,s){H()<.3&&fs(i,n,1,2.2,{tur:1,b:s*.3,renk:t.ozel<0?Fd:jo,o:.8}),H()<.5&&Fc(i,n,1,1.6,"#ff8fb0")}},9:{hazir:()=>[kc(),Dd()],cik:410,sarj:430,dus:130,alev(i,t,e,n,s){for(let r=0;r<n;r++)i.yon((H()-.5)*s,H()*s,H()*.4,$),i.toz.ekle({x:t.x+(H()-.5)*e*.7,y:t.y+(H()-.5)*e*.7,z:t.z+(H()-.5)*e*.7,vx:$.x,vy:$.y,vz:$.z,s:.94,b:e*(.55+H()*.5),by:-e*.35,o:.2+H()*.24,a:.3,renk:vn(["#ff4a12","#e0280a","#ff6a1e"])})},carp(i,t,e,n,s){Jo(i,e,n.boy,4*s,"#4a413c",.14),this.alev(i,e,n.boy,Math.round(5*s),2.4);for(let r=0;r<Math.min(12,e.g)*s;r++){let o=H()*6.28,a=2.4+H()*e.g*.5;i.kiv.ekle({x:e.x,y:.1,z:e.z,vx:Math.cos(o)*a,vy:1.5+H()*4,vz:Math.sin(o)*a,g:new F(0,-13,0),s:.96,o:.2+H()*.35,k:.015,u:.055,ak:.3,renk:"#ff5a1c"})}e.g>9&&(i.sars=Math.max(i.sars,2))},iz(i,t,e,n){this.alev(i,n,e.boy,2,.8),H()<.4&&i.toz.ekle({x:n.x,y:n.y,z:n.z,vy:.4,b:e.boy*.7,by:e.boy*.9,o:.35+H()*.3,a:.13,toz:!0,renk:"#1c1614"})},kare(i,t,e,n,s,r){if(t.oz?.z===e)return;let o=performance.now()/1e3;n.uIsik.value=r<0?.13+.08*Math.sin(o*13)*Math.sin(o*7.3):.13*Math.exp(-r/350)},indi(i,t,e,n,s){let r=n.clone().addScaledVector(i.ust,-e.olcek*.7);kr(i,n,e.olcek,s?7:4,2.4,"#5a4a40",.18),s&&(this.alev(i,r,e.olcek,8,3),Uc(i,r,14,4.5,"#ff5a1c",.8)),i.sars=Math.max(i.sars,s?4:1.4)},dolu(i,t,e,n,s){s.uIsik.value=.13+n*.6;let r=Me(.3,1,n);r<=0||(Bd(dn(i,t,e,"kanat",kc,e.g.position,e.g.scale.x*.8,-.4*(1-r)-.001),.3+.3*r,0),H()<n&&Uc(i,e.g.position,2,3.4,"#ff5a1c"),this.alev(i,e.g.position,e.g.scale.x*1.2,1,2))},yirmi(i,t,e,n){let s=e.g.userData.U,r=n.p;i.parla(r,"#ff6a26",140),i.sars=12,Uc(i,r,150,11,"#ff5a1c",1.2),this.alev(i,r,e.olcek*1.6,26,9),t.k.classList.add("damgali"),n.f=(o,a,l,c,u)=>{let d=1-Math.exp(-o*6.5)*Math.cos(o*9),h=Math.sin(o*4.4)*Math.min(1,o*1.6);if(Bd(dn(i,t,e,"kanat",kc,l,c,o,u),.6+.44*d,h),s.uIsik.value=(.12+.8*Math.exp(-o*2.2)+.06*Math.sin(o*9))*(1-u),Wg(e,1.9+1.2*Math.exp(-o*1.6),.85),o<2.4&&H()<.5){i.yon((H()-.5)*9*c,(H()*2.6-.4)*c,-.4,$);let f={x:l.x+$.x,y:l.y+$.y,z:l.z+$.z};i.yon((H()-.5)*.8,1.6+H()*2.4,0,$),i.toz.ekle({...f,vx:$.x,vy:$.y,vz:$.z,s:.985,b:.05+H()*.08,o:.7+H()*.8,a:.85,renk:"#ff5a1c"})}}},bir(i,t,e,n){let s=e.g.userData.U,r=0;n.f=(o,a,l,c,u)=>{let d=Me(.05,.75,o);s.uIsik.value=(1-d)*(.5+.4*Math.sin(o*47))*.8,s.uKul.value=Me(.12,1.05,o);for(let f of e.g.userData.yazilar)f.emissiveIntensity=(f.userData.on?1.9:.85)*Math.max(f.userData.on?.42:0,1-d*(1.05+.2*Math.sin(o*60)));o<.5&&H()<.6&&this.alev(i,l,c,1,2),o>.35&&dn(i,t,e,"duman",Dd,l,c,o-.35,u,1.1),!r&&o>.55&&(r=1,t.k.classList.add("yandi"),i.sars=3);let h=Me(1.15,2.25,o);s.uErime.value=h>0?1:0,Ud(i,e,$.copy(i.ust).multiplyScalar(-1),s.uAsagi.value),s.uEri.value=h>0?-.35+h*1.65:0,e.golge=1-h;for(let f of e.g.userData.yazilar)f.opacity=1-Me(f.userData.on?.36:.1,f.userData.on?.56:.4,h);if(h>0&&h<.95)for(let f=0;f<4;f++){i.yon((H()-.5)*1.7*c,(.8-h*1.75+(H()-.5)*.3)*c,c*.5,$);let p={x:l.x+$.x,y:l.y+$.y,z:l.z+$.z};i.yon(.8+H()*2,.3+H()*1.6,H()*.4,$),f?i.toz.ekle({...p,vx:$.x,vy:$.y,vz:$.z,s:.99,b:.03+H()*.08,o:.6+H()*.7,a:.9,toz:!0,renk:vn(["#8a8582","#4a4644","#2a2625","#b5b0ac"])}):H()<.5?i.uc.ekle({...p,vx:$.x,vy:$.y,vz:$.z,g:i.yon(1.2,.3,0).clone(),s:.97,b:c*(.1+H()*.12),o:1+H()*.7,tur:3,renk:vn(["#8a8582","#3a3635","#5e5956"])}):i.toz.ekle({...p,vx:$.x,vy:$.y+.4,vz:$.z,s:.985,b:.05+H()*.05,o:.6+H()*.5,a:.9,renk:"#ff5a1c"})}h>=1&&(e.g.visible=!1)}},cik3(i,t,e,n,s){H()<.5&&this.alev(i,n,s,1,1.6),H()<.4&&Uc(i,n,1,2.4,"#ff5a1c")}}},Xg=new F(0,1,0),Cw=new ae,Iw=new te;var et=Math.random,Ae=(i,t,e)=>Math.min(1,Math.max(0,(e-i)/(t-i))),st=new F,ta=new ae,zc=(i,t,e,n,s,r=.15)=>{for(let o=0;o<n;o++){let a=et()*6.28,l=.7+et()*1.9;i.toz.ekle({x:t.x+Math.cos(a)*e*.5,y:.1,z:t.z+Math.sin(a)*e*.5,vx:Math.cos(a)*l,vy:.3,vz:Math.sin(a)*l,s:.91,b:.45*e,by:1.3*e,o:.5+et()*.4,a:r,toz:!0,renk:s})}},Vc=(i,t,e,n,s=.2,r=9)=>{for(let o=0;o<r;o++){let a=o%2?1:-1;i.yon(a*(.5+et()*2.6),-.1+et()*.7,.4,st);let l=i.yon(a*et()*t.olcek*.8,-t.olcek*.82,t.olcek*.5);i.toz.ekle({x:e.x+l.x,y:e.y+l.y,z:e.z+l.z,vx:st.x,vy:st.y,vz:st.z,s:.9,b:t.olcek*.5,by:t.olcek*1.2,o:.45+et()*.35,a:s,toz:!0,renk:n})}},Gc=(i,t,e,n)=>{for(let s=0;s<e;s++)n(et()*6.28,s)},ea=i=>"#"+i.g.userData.U.uKor.value.getHexString(),na=i=>{let t={},e=i.g.userData.U.uKor.value.clone();return e.getHSL(t),"#"+e.setHSL(t.h<.1||t.h>.92?.014:t.h,.95,.5).getHexString()},Fs={...Yg,1:{hazir:()=>[Cd("#fff")],cik:430,sarj:360,dus:170,carp(i,t,e,n,s){let r=Math.min(9,Math.round(e.g*.7))*s;zc(i,e,n.boy,r,"#8d8478"),e.g>11&&(i.sars=Math.max(i.sars,1.6))},iz(i,t,e,n,s){et()<.55&&i.toz.ekle({x:n.x,y:n.y,z:n.z,vx:(et()-.5)*.5,vy:.2,vz:(et()-.5)*.5,b:e.boy*.7,by:e.boy*1.1,o:.35+et()*.3,a:.13,toz:!0,renk:"#"+e.g.userData.U.uKoyu.value.clone().lerp(e.g.userData.U.uRenk.value,.4).getHexString()})},indi(i,t,e,n,s){Vc(i,e,n,"#a3937a"),i.sars=Math.max(i.sars,s?3:1)},dolu(i,t,e,n,s){if(s.uIsik.value=n*n*.8,!t.alev&&n>0&&(t.alev=Cd(ea(e)),i.ekle(t.alev),t.cop.push(t.alev)),!!t.alev&&(t.alev.material.uniforms.uT.value=-.42*(1-n)-.001,i.koy(t.alev,e.g.position,e.olcek*1.3,e.g.scale.x*2*Ds),n>0&&et()<.8)){let r=et()*6.28,o=2.2+et()*1.6;i.yon(Math.cos(r)*o,Math.sin(r)*o,0,st);let a=e.g.position;i.toz.ekle({x:a.x+st.x,y:a.y+st.y,z:a.z+st.z,vx:-st.x*2.6,vy:-st.y*2.6,vz:-st.z*2.6,s:1,b:.07+et()*.08,o:.34,a:.9,renk:ea(e)})}},yirmi(i,t,e,n){let s=e.g.userData.U,r=ea(e),o=n.p;i.parla(o,r,120),i.sars=9,Gc(i,o,150,a=>{let l=2.5+et()*8;i.yon(Math.cos(a)*l,Math.sin(a)*l+1.6,et()*2,st),i.toz.ekle({x:o.x,y:o.y,z:o.z,vx:st.x,vy:st.y,vz:st.z,s:.925,b:.05+et()*.13,o:.7+et()*1.5,a:.95,renk:r})}),Gc(i,o,34,a=>{let l=9+et()*9;i.kiv.ekle({x:o.x,y:o.y,z:o.z,vx:i.yon(Math.cos(a)*l,Math.sin(a)*l,.5,st).x,vy:st.y,vz:st.z,s:.93,o:.3+et()*.35,k:.03,u:.07,renk:r})}),n.f=(a,l,c,u,d)=>{if(i.koy(t.alev,c,u*1.3,u*2*Ds),t.alev.material.uniforms.uT.value=a,s.uIsik.value=(.42+1.3*Math.exp(-a*2.6)+Math.sin(a*5)*.05)*(1-d),e.g.userData.yazilar.forEach(h=>{h.userData.on&&(h.emissiveIntensity=.5+1.1*Math.exp(-a*1.8))}),a<1.7&&et()<.75){let h=(et()-.5)*2.6*u;i.yon(h,-.3*u+et()*u,-.4,st);let f={x:c.x+st.x,y:c.y+st.y,z:c.z+st.z};i.yon((et()-.5)*.8,1.6+et()*2.4,0,st),i.toz.ekle({...f,vx:st.x,vy:st.y,vz:st.z,s:.985,b:.04+et()*.07,o:.7+et()*.8,a:.85,renk:r})}}},bir(i,t,e,n){let s=e.g.userData.U,r=0,o;n.f=(a,l,c,u,d)=>{if(!o){let f=[.16,.38,.6];for(;r<3&&a>f[r];){r++,i.sars=2+r*1.3;for(let m=0;m<8;m++)i.yon((et()-.5)*2,et()*1.4,1,st),i.toz.ekle({x:c.x+st.x*u*.5,y:c.y+st.y*u*.5,z:c.z+st.z*u,vx:st.x,vy:st.y-.5,vz:st.z,g:5,b:.05+et()*.07,o:.5,a:.9,toz:!0,renk:"#6d655d"})}s.uCat.value+=([0,.34,.62,1][r]-s.uCat.value)*Math.min(1,l*22),s.uKul.value=Ae(.1,.72,a);let p=Math.exp(-(a-(f[r-1]??9))*14)*(r?.06:0);if(e.g.rotateZ(Math.sin(a*90)*p),a<.86)return;let v=e.g.userData.f.yuz.findIndex((m,g)=>e.g.userData.ad[g]===1);o=Bg(e.g,v),o.n=v,o.ana.position.copy(c),o.ana.quaternion.copy(e.g.quaternion),o.ana.scale.setScalar(u),o.ana.birak=o.birak,i.ekle(o.ana),t.cop.push(o.ana),e.g.visible=!1,i.sars=7,t.k.classList.add("kirik"),n.y=c.clone(),n.b=u,n.q=e.g.quaternion.clone().invert();for(let m of o.L){st.copy(m.n).applyQuaternion(e.g.quaternion);let g=st.dot(i.sag),y=st.dot(i.ust),M=st.dot(i.arka);m.d=i.yon(g*(2.4+m.R*3),y*2.4+1.4+m.R*2.4,M*1.6).clone()}for(let m=0;m<60;m++){let g=et()*6.28,y=.6+et()*3;i.yon(Math.cos(g)*y,Math.sin(g)*y,et(),st),i.toz.ekle({x:c.x+st.x*.2,y:c.y+st.y*.2,z:c.z+st.z*.2,vx:st.x,vy:st.y,vz:st.z,s:.93,b:.5*u,by:1.6*u,o:.7+et()*.9,a:.2,toz:!0,renk:m%3?"#4d4844":"#87807a"})}for(let m=0;m<70;m++){let g=et()*6.28,y=1+et()*5;i.yon(Math.cos(g)*y,Math.sin(g)*y+1.5,et()*2,st),i.toz.ekle({x:c.x,y:c.y,z:c.z,vx:st.x,vy:st.y,vz:st.z,s:.97,b:.03+et()*.08,o:.5+et()*.7,a:.95,toz:!0,renk:et()<.5?"#3b3632":"#756c64"})}n.t1=a,e.golge=.55;return}let h=a-n.t1;o.m.opacity=1,o.ana.position.copy(n.y);for(let f of o.L){if(f.yuz===o.n){let p=1-Math.exp(-h*7),v=Ae(0,.16,h);st.set(0,0,0).addScaledVector(i.ust,-u*.5*p*v).addScaledVector(i.arka,.1).applyQuaternion(n.q).divideScalar(n.b),f.x.position.copy(f.mer).add(st),f.x.quaternion.setFromAxisAngle(st.set(0,0,1).copy(i.arka).applyQuaternion(n.q),-.3*p),f.x.scale.setScalar(1-d);continue}f.d.addScaledVector(i.ust,-15*l),st.copy(f.d).applyQuaternion(n.q).multiplyScalar(l/n.b),f.x.position.add(st),f.x.quaternion.multiply(ta.setFromAxisAngle(f.don,f.h*l)),f.x.scale.setScalar(Math.max(.001,1-Ae(.55,1.05,h)))}}},cik3(i,t,e,n,s){et()<.6&&(i.yon((et()-.5)*s*1.4,(et()-.5)*s*1.4,0,st),i.toz.ekle({x:n.x+st.x,y:n.y+st.y,z:n.z+st.z,vx:i.ust.x*.8,vy:i.ust.y*.8,vz:i.ust.z*.8,b:s*.5,by:s,o:.5+et()*.4,a:.16,toz:!0,renk:"#"+e.g.userData.U.uKoyu.value.clone().lerp(e.g.userData.U.uRenk.value,.5).getHexString()}))}},2:{cik:460,sarj:200,dus:180,carp(i,t,e,n,s){zc(i,e,n.boy,Math.min(6,Math.round(e.g*.5))*s,"#a39a8b",.11)},iz(){},indi(i,t,e,n,s){Vc(i,e,n,"#a3937a",.14,6),i.sars=Math.max(i.sars,s?2:.8)},dolu(i,t,e,n,s){s.uIsik.value=n*.35},yirmi(i,t,e,n){let s=e.g.userData.U,r=n.p,o=ea(e),a=e.g.userData.U.uKor.value.clone().multiplyScalar(.5);t.yer.insertAdjacentHTML("beforeend",Dg());let l=t.yer.lastChild;l.style.setProperty("--b",`${e.px*3.3}px`),l.style.setProperty("--x",`${e.ofs[0]}px`),t.k.classList.add("gunesli"),i.sars=6,Gc(i,r,90,c=>{let u=3+et()*8;i.yon(Math.cos(c)*u,Math.sin(c)*u+1.5,et()*3,st);let d=i.yon(0,-11,0);i.toz.ekle({x:r.x,y:r.y,z:r.z,vx:st.x,vy:st.y,vz:st.z,s:.955,b:.06+et()*et()*.2,o:.5+et()*.7,a:1,toz:!0,renk:et()<.75?a:"#d8cbb2"})}),n.f=(c,u,d,h,f)=>{s.uIsik.value=.35+.5*Math.exp(-c*3)}},bir(i,t,e,n){let s=e.g.userData.U,r=0;n.f=(o,a,l,c,u)=>{s.uMur.value=Ae(.12,.95,o)**1.25,s.uAsagi.value.copy(i.ust).applyQuaternion(ta.copy(e.g.quaternion).invert()),o>.75&&!r&&(r=1,e.g.children[0].geometry=Ad(20),t.k.classList.add("lekeli")),e.g.userData.yazilar.forEach(h=>{h.opacity=1-Ae(h.userData.on?.85:.3,h.userData.on?1.05:.75,o)});let d=Ae(.8,2.1,o);if(s.uErime.value=d*(2-d),e.golge=1-Ae(.8,1.5,o),d>0&&(e.g.scale.multiplyScalar(1-Ae(1.7,2.7,o)**2),e.g.position.addScaledVector(i.ust,-c*.28*d),o>2.7&&(e.g.visible=!1)),o>.8&&o<2.2&&et()<.5){i.yon((et()-.5)*1.7*c,-.75*c,c*.8,st);let h={x:l.x+st.x,y:l.y+st.y,z:l.z+st.z};i.yon(0,-2.6-et()*2.6,0,st),i.toz.ekle({...h,vx:st.x,vy:st.y,vz:st.z,s:1.012,b:.07+et()*.09,o:.3+et()*.35,a:1,toz:!0,renk:"#0f0b0c"})}}}},3:{cik:420,sarj:420,dus:130,rakam(i,t){for(let e of i.g.userData.yazilar)e.emissiveIntensity=(e.userData.on?1.5:.7)*(1-Math.min(1,t*1.1))},kivilcim(i,t,e,n,s,r=1){for(let o=0;o<e;o++){let a=et()*6.28,l=n*(.35+et());i.yon(Math.cos(a)*l,Math.abs(Math.sin(a))*l*r+1,et()*3,st),i.kiv.ekle({x:t.x,y:t.y,z:t.z,vx:st.x,vy:st.y,vz:st.z,g:i.yon(0,-17,0).clone(),s:.975,o:.35+et()*.65,k:.013+et()*.014,u:.06,ak:.32,renk:s})}},carp(i,t,e,n,s){let r=Math.min(16,Math.round(e.g*1.3))*s,o=na(n);zc(i,e,n.boy,4*s,"#77716a",.12),e.g>7&&(i.sars=Math.max(i.sars,Math.min(4.5,e.g*.3)*s));for(let a=0;a<r;a++){let l=et()*6.28,c=3+et()*e.g*.6;i.kiv.ekle({x:e.x,y:.1,z:e.z,vx:Math.cos(l)*c,vy:1.5+et()*4.5,vz:Math.sin(l)*c,g:new F(0,-15,0),s:.96,o:.18+et()*.3,k:.015,u:.06,ak:.32,renk:o})}n.isi=1},iz(i,t,e){e.isi=(e.isi||0)*.93,e.g.userData.U.uIsik.value=e.isi*.32},indi(i,t,e,n,s){let r=n.clone().addScaledVector(i.ust,-e.olcek*.8);Vc(i,e,n,"#8d8072",.22,10),s&&this.kivilcim(i,r,16,4.5,na(e),.7),i.sars=Math.max(i.sars,s?5.5:1.8),e.g.userData.U.uIsik.value=0},dolu(i,t,e,n,s,r){s.uIsik.value=n*1.15,this.rakam(e,n),t.isi||(t.isi=i.isikli(ea(e)),i.ekle(t.isi),t.cop.push(t.isi)),i.koy(t.isi,e.g.position,e.olcek*1.3,e.g.scale.x*6.5),t.isi.material.opacity=n*.7,et()<n*.9&&this.kivilcim(i,e.g.position,2,3,na(e))},yirmi(i,t,e,n){let s=e.g.userData.U,r=n.p,o=na(e),a=r.clone().addScaledVector(i.ust,-e.olcek*.75);i.parla(r,o,130),i.sars=13,this.kivilcim(i,a,150,11,o,1.15),this.kivilcim(i,a,60,5,o,1.5),t.k.classList.add("damgali");let l=t.isi,c=[.42,.8],u=0;n.f=(d,h,f,p,v)=>{for(;u<2&&d>c[u];)u++,n.v=d,i.sars=8-u*2,i.parla(f,o,80),this.kivilcim(i,f.clone().addScaledVector(i.ust,p*.5),60-u*12,9,o);let m=n.v?d-n.v:9;e.g.position.addScaledVector(i.ust,-Math.exp(-m*16)*.16*p),e.g.scale.multiplyScalar(1-Math.exp(-m*16)*.07),s.uIsik.value=(.22+.95*Math.exp(-Math.max(0,d-.8)*1.05)+.35*Math.exp(-m*6))*(1-v),l&&(i.koy(l,f,p*1.3,p*(6+5*Math.exp(-Math.min(d,m)*7))),l.material.opacity=Math.min(1,s.uIsik.value*.45)),this.rakam(e,Ae(.35,.8,s.uIsik.value)),d>.9&&d<2.6&&et()<.3&&this.kivilcim(i,f,1,3,o)}},bir(i,t,e,n){let s=e.g.userData.U,r=0,o=(a,l,c,u)=>{for(let d=0;d<c;d++){i.yon((et()-.5)*1.7*l,u*l+(et()-.5)*.35*l,l*.5,st);let h={x:a.x+st.x,y:a.y+st.y,z:a.z+st.z};i.yon((et()-.5)*.9,-1-et()*2.4,et()*.5,st),i.toz.ekle({...h,vx:st.x,vy:st.y,vz:st.z,s:1.02,b:.03+et()*.08,o:.4+et()*.6,a:1,toz:!0,renk:["#5a2612","#7a3a1c","#2e1a12","#8a4a28"][et()*4|0]})}};n.f=(a,l,c,u,d)=>{if(s.uIsik.value=0,s.uKul.value=Ae(.1,.95,a),s.uAsagi.value.copy(i.ust).multiplyScalar(-1).applyQuaternion(ta.copy(e.g.quaternion).invert()),e.g.userData.yazilar.forEach(f=>{f.emissiveIntensity=(f.userData.on?1.5:.7)*(1-Ae(.05,.6,a))*(.7+.3*Math.sin(a*60))}),a<1){et()<.5&&o(c,u,1,-.4);return}r||(r=1,i.sars=4,t.k.classList.add("pasli"));let h=Ae(1,2.15,a);s.uErime.value=1,s.uEri.value=-.35+h*1.65,e.golge=1-h,h<.92&&o(c,u,5,.75-h*1.7),e.g.userData.yazilar.forEach(f=>{f.opacity=1-Ae(f.userData.on?.34:.1,f.userData.on?.55:.4,h)}),h>=1&&(e.g.visible=!1)}},cik3(i,t,e,n,s){et()<.25&&this.kivilcim(i,n,1,2,na(e))}},4:{hazir:()=>[Id(),Pd()],cik:520,sarj:460,dus:170,cek(i,t,e,n,s){for(let r=0;r<e;r++){let o=et()*6.28,a=n*(.7+et()*.6),l=Math.cos(o),c=Math.sin(o);i.yon(l*a,c*a,.2,st);let u={x:t.x+st.x,y:t.y+st.y,z:t.z+st.z};i.yon((-l-c*.55)*a*s,(-c+l*.55)*a*s,0,st),i.toz.ekle({...u,vx:st.x,vy:st.y,vz:st.z,s:1,b:.06+et()*.09,o:.85/s,a:.9,renk:et()<.3?"#c9a4ff":Wn})}},duman(i,t,e,n,s,r=.3){for(let o=0;o<n;o++){let a=et()*6.28;i.yon(Math.cos(a)*s*(.3+et()),Math.sin(a)*s*(.3+et())+.3,et()*.4,st),i.toz.ekle({x:t.x+st.x*.1,y:t.y+st.y*.1,z:t.z+st.z*.1,vx:st.x,vy:st.y,vz:st.z,s:.93,b:e*.6,by:e*1.3,o:.45+et()*.4,a:r,toz:!0,renk:o%3?"#0d0618":"#2c1350"})}},carp(i,t,e,n,s){zc(i,e,n.boy,Math.min(6,Math.round(e.g*.5))*s,"#1c0f2e",.16),e.g>11&&(i.sars=Math.max(i.sars,1.4));for(let r=0;r<5*s;r++){let o=et()*6.28,a=1+et()*2.4;i.toz.ekle({x:e.x,y:.15,z:e.z,vx:Math.cos(o)*a,vy:.8+et()*1.6,vz:Math.sin(o)*a,s:.94,b:.05+et()*.06,o:.3+et()*.35,a:.8,renk:Wn})}},iz(i,t,e,n){et()<.6&&i.toz.ekle({x:n.x,y:n.y,z:n.z,vx:(et()-.5)*.5,vy:.15,vz:(et()-.5)*.5,b:e.boy*.8,by:e.boy*1.1,o:.3+et()*.3,a:.2,toz:!0,renk:"#12081f"}),et()<.4&&i.toz.ekle({x:n.x+(et()-.5)*e.boy,y:n.y+(et()-.5)*e.boy,z:n.z+(et()-.5)*e.boy,vy:.3,b:.05+et()*.06,o:.35+et()*.3,a:.75,renk:Wn})},kare(i,t,e,n,s,r){if(n.uAsagi.value.copy(i.ust).applyQuaternion(ta.copy(e.g.quaternion).invert()),e.x.b||t.r.tur==="d20"&&!e.asil)return;let o=Ae(.25,.75,s);n.uGoz.value=o*(1+.12*Math.sin(o*3.14))*(1-Ae(-40,150,r))},indi(i,t,e,n,s){Vc(i,e,n,"#1a0d2b",.3,s?12:6),i.sars=Math.max(i.sars,s?3.2:1),e.nur=1},dolu(i,t,e,n,s){s.uIsik.value=n*n*.45,!(n<=0)&&(t.goz||(t.goz=Id(),i.ekle(t.goz),t.cop.push(t.goz)),t.goz.material.uniforms.uT.value=-.45*(1-n)-.001,i.koy(t.goz,e.g.position,e.olcek*1.3,e.g.scale.x*t.goz.boy),i.kart(t.goz,t),et()<.85&&this.cek(i,e.g.position,1,3.2,2.2))},yirmi(i,t,e,n){let s=e.g.userData.U,r=n.p;i.parla(r,Wn,130),i.sars=9,this.duman(i,r,e.olcek,16,5,.4),Gc(i,r,110,o=>{let a=2+et()*8;i.yon(Math.cos(o)*a,Math.sin(o)*a+1.2,et()*2,st),i.toz.ekle({x:r.x,y:r.y,z:r.z,vx:st.x,vy:st.y,vz:st.z,s:.925,b:.05+et()*.1,o:.6+et()*1.3,a:.9,renk:et()<.25?"#c9a4ff":Wn})}),n.f=(o,a,l,c,u)=>{let d=t.goz;if(d&&(d.material.uniforms.uT.value=o,d.material.uniforms.uCik.value=u,i.koy(d,l,c*1.3,c*d.boy),i.kart(d,t)),s.uIsik.value=(.12+.9*Math.exp(-o*2.8)+Math.sin(o*4)*.04)*(1-u),e.g.userData.yazilar.forEach(h=>{h.userData.on&&(h.emissiveIntensity=.9+1.2*Math.exp(-o*1.8))}),o<2.2&&et()<.5){i.yon((et()-.5)*7*c,(.4+et()*1.6)*c,-.3,st);let h={x:l.x+st.x,y:l.y+st.y,z:l.z+st.z};i.yon((et()-.5)*.5,.7+et()*1.3,0,st),i.toz.ekle({...h,vx:st.x,vy:st.y,vz:st.z,s:.99,b:.04+et()*.06,o:.8+et()*.8,a:.8,renk:et()<.3?"#c9a4ff":Wn})}}},bir(i,t,e,n){let{U:s,yazilar:r}=e.g.userData,o=0,a=Pd();i.ekle(a),t.cop.push(a),n.f=(l,c,u,d,h)=>{s.uCat.value=Ae(.08,.6,l)*.8,s.uIsik.value=.5*Ae(.2,.7,l),s.uGoz.value=0,s.uAsagi.value.copy(i.arka).applyQuaternion(ta.copy(e.g.quaternion).invert());let f=Ae(.62,1.5,l),p=a.material.uniforms;if(p.uT.value=l-.5,p.uCik.value=h,i.koy(a,u,d*1.3,d*a.boy),i.kart(a,t),l<.62){i.sars=Math.max(i.sars,1+l*3);return}o||(o=1,e.g.children[0].geometry=Ad(20),i.parla(u,Wn,60)),s.uErime.value=f,e.golge=1-f,f>=1&&o<2&&(o=2,e.g.children[0].visible=!1,i.sars=7,i.parla(u,Wn,110),t.k.classList.add("yutuldu"));for(let v of r)v.userData.on?(v.emissiveIntensity=(.9+.9*Ae(.8,1.6,l))*(l>1.6?.9+.1*Math.sin(l*23)*Math.sin(l*7):1),v.userData.m.scale.setScalar(.62*(1+.5*Ae(1.2,1.6,l)))):v.opacity=1-Ae(.6,.8,l);l<1.5&&(this.cek(i,u,l>.8?3:1,3.6,2.4),et()<.6&&(i.yon((et()-.5)*7,1+et()*2.4,0,st),i.toz.ekle({x:u.x+st.x,y:u.y+st.y,z:u.z+st.z,vx:-st.x*1.9,vy:-st.y*1.9,vz:-st.z*1.9,s:1,b:d*.9,by:-d*.7,o:.5,a:.3,toz:!0,renk:"#0d0618"})))}},cik3(i,t,e,n,s){et()<.5&&this.duman(i,n,s,1,1.4,.22),et()<.5&&(i.yon((et()-.5)*s*1.6,(et()-.5)*s*1.6,.2,st),i.toz.ekle({x:n.x+st.x,y:n.y+st.y,z:n.z+st.z,vy:.4,vz:-.8,b:.05+et()*.06,o:.4+et()*.3,a:.8,renk:Wn}))}}};var zd="com.enumanscgn.zar",sL=zd+"/atis";function Kg(i,t){let e=i.sabit.reduce((o,a)=>o+a[1],0),n=i.zar.filter(o=>!o.b).map(o=>o.y*(o.g||o.s)),s=[],r=o=>(s.length?o<0?" \u2212 ":" + ":o<0?"\u2212":"")+Math.abs(o);if(n.length>4&&!t)s.push(r(n.reduce((o,a)=>o+a,0)));else for(let o of n)s.push(r(o));return e&&s.push(r(e)),s.length>1?s.join(""):""}function $g(i,t,e,n,s){let r=(d,h,f,p)=>i.every(([v,m,g,y])=>v>=f||v+g<=d||m>=p||m+y<=h);if(r((t-n)/2,e-s,(t+n)/2,e))return[0,0,t,e];let o=(d,h)=>[...new Set([0,d,...i.flatMap(f=>[f[h],f[h]+f[h+2]])])].filter(f=>f>=0&&f<=d),a=o(t,0),l=o(e,1),c=null,u=-1/0;for(let d of a)for(let h of a)if(h-d>=n){for(let f of l)for(let p of l)if(p-f>=s&&r(d,f,h,p)){let v=Math.min(h-d,760)*(p-f)-120*Math.abs((d+h-t)/2);v>u&&(u=v,c=[d,f,h,p])}}return c}var Zg=i=>`${zd}/${va.room.id}/${i}`,Vd=(i,t)=>{try{return JSON.parse(localStorage.getItem(Zg(i)))??t}catch{return t}};var jg=()=>new BroadcastChannel(Zg("hat"));var Pw=24,Lw=3400,Nw=25e3,Ow=1.12,$d=i=>document.getElementById(i),n0=()=>Vd("ayar",{}).hizli||matchMedia("(prefers-reduced-motion: reduce)").matches,Ei=(i,t,e)=>Math.min(1,Math.max(0,(e-i)/(t-i))),Bw=i=>i<.5?4*i**3:1-(-2*i+2)**3/2,Pe,ze,ke,Xc,Zd,oa,Us,Cn=[],Hd,Wd=!1,Wc=0,Ur=1.75,ia=0,ps,zs=new F,qi=new F,Xi=new F,qd=new sn(1,1),i0,s0,Dw=(i,t)=>{let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Oi(e);return n.colorSpace=qe,n},Jg=(i,t)=>Dw(i,e=>{let n=e.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);for(let[s,r]of t)n.addColorStop(s,r);e.fillStyle=n,e.fillRect(0,0,i,i)}),pn={sag:zs,ust:qi,arka:Xi,sars:0,get toz(){return Xc},get kiv(){return Zd},get uc(){return oa},get simsek(){return Us},ekle:(...i)=>ze.add(...i),cikar:(...i)=>ze.remove(...i),yon:(i,t,e,n=new F)=>n.set(0,0,0).addScaledVector(zs,i).addScaledVector(qi,t).addScaledVector(Xi,e),parla(i,t,e){Us.position.copy(i).addScaledVector(Xi,2.4),Us.color.set(t),Us.intensity=e},isikli(i){let t=new Qt(qd,new Un({map:s0,color:i,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0,blending:ei,blendSrc:Ao,blendDst:$e,blendSrcAlpha:Mr,blendDstAlpha:$e}));return t.renderOrder=-1,t},kart(i,t){if(!t.k.classList.contains("acik"))return i.material.uniforms.uKart.value.set(0,0,-99);let e=t.y.getBoundingClientRect(),n=Pe.getPixelRatio();i.material.uniforms.uKart.value.set(e.left*n,e.right*n,(innerHeight-e.top)*n)},koy(i,t,e,n,s=0){i.position.copy(t).addScaledVector(Xi,-e),i.quaternion.setFromRotationMatrix(Yd.makeBasis(zs,qi,Xi)),s&&i.rotateZ(s),i.scale.setScalar(n)}};function kw(){Pe=new fc({canvas:$d("c"),alpha:!0,antialias:!0,powerPreference:"high-performance"}),Pe.shadowMap.enabled=!0,Pe.shadowMap.type=Cs,Pe.toneMapping=Eo,Pe.toneMappingExposure=1.05,ze=new Es,ze.environment=Og(Pe),ke=new en(26,1,1,90),i0=Jg(128,[[0,"rgba(0,0,0,.85)"],[.45,"rgba(0,0,0,.5)"],[1,"rgba(0,0,0,0)"]]),s0=Jg(256,[[0,"rgba(255,255,255,.9)"],[.3,"rgba(255,255,255,.34)"],[.65,"rgba(255,255,255,.08)"],[1,"rgba(255,255,255,0)"]]);let i=new wo("#fff0dc",1.8);i.position.set(-7,15,-3),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),Object.assign(i.shadow.camera,{left:-13,right:13,top:11,bottom:-11,near:1,far:40}),i.shadow.radius=5,i.shadow.bias=-6e-4,i.shadow.normalBias=.02,ze.add(i),Us=new bo("#fff",0,16,1.5),ze.add(Us);let t=new Qt(new sn(80,60),new go({opacity:.46}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,ze.add(t),Xc=Lg(ze),Zd=Ng(ze,ke),oa=Pg(ze),Xd(),addEventListener("resize",Xd)}function Xd(){ke.clearViewOffset(),Ur=Math.min(devicePixelRatio,Ur),Pe.setPixelRatio(Ur),Pe.setSize(innerWidth,innerHeight),ke.aspect=innerWidth/innerHeight;let i=Math.max(11,15.5/ke.aspect);ke.position.set(0,i/2/Math.tan(Math.PI*13/180),6.5),ke.lookAt(0,0,1.1),ke.updateProjectionMatrix(),ke.updateMatrixWorld(),Xc.m.uniforms.uOlcek.value=innerHeight*Ur}var _n=(i,t,...e)=>{let n=document.createElement(i);return t&&(n.className=t),n.append(...e),n},Fw=new Set([1,4,5,6,8]),Uw='<svg class="kesik" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M-6 94Q50 44 106 6Q54 54 -6 94z"/></svg>';function zw(i,t,e){let n=i.isik>0||i.krit,s=_n("div",`kart t${e}`+(n?" iyi":i.isik<0?" kotu":"")),r=_n("div","yer"),o=_n("strong","toplam"," "),a=_n("div","yazi",_n("div","zemin"),_n("div","ad",i.kim?_n("span","kim",i.kim):"",_n("span","ne",i.ne+(i.krit?", kritik":""))),o,_n("div","cizgi"),_n("div","formul",Kg(i,!t)||"\xA0"));return i.son&&a.append(_n("div","son",i.son.replace("!",""))),(i.notlar.length||i.gizli)&&a.append(_n("div","not",[...i.notlar,i.gizli?"yaln\u0131z sen g\xF6r\xFCyorsun":""].filter(Boolean).join(", "))),n&&(Fw.has(e)?a.append(_n("i","muhur")):a.insertAdjacentHTML("beforeend",e===7?Uw:kg)),i.isik<0&&a.append(_n("i","leke")),s.style.setProperty("--r",i.renk),s.append(r,a),$d("kartlar").append(s),{k:s,yer:r,t:o,y:a}}var qc=new Map,r0=()=>{qc.clear(),ps.postMessage("nerede")},Qg=({data:i})=>{i?.pencere&&(i.r?qc.set(i.pencere,i.r):qc.delete(i.pencere))};function Vw(i){let t=innerWidth,e=innerHeight,n=i.getBoundingClientRect(),s=Math.max(300,n.width+24),r=Math.min(e,n.height+24),o=$g([...qc.values()],t,e,s,r),a=$d("kartlar").style,[l,c,u,d]=o||[0,0,t,e];a.left=l+"px",a.right=t-u+"px",a.bottom=d<e?e-d+8+"px":"",Pe&&(ke.setViewOffset(t,e,t/2-(l+u)/2,e/2-(c+d)/2,t,e),ke.updateMatrixWorld()),o||ps.postMessage({sol:[(t-s)/2,e*.3,(t+s)/2,e]})}function Gw(i){clearTimeout(Hd);let t=i.zar.slice(0,Pw),e=Pe&&!n0()&&t.length>0,n=Fs[i.tip]?i.tip:1;(n===4||Nr[n])&&(i={...i,renk:n===4?Wn:Nr[n].kor});let s={r:i,tip:n,G:Fs[n],S:pn,zar:[],her:[],cop:[],bas:performance.now(),hal:0,...zw(i,e,n)};for(let o of Cn)o.hal===2&&o.r.kim===i.kim&&Kd(o);let r=Cn.filter(o=>o.hal===2);if(Cn.filter(o=>o.hal<3).length>=4&&r[0]&&Kd(r[0]),e)try{let o=t.flatMap(x=>x.d===100?[{b:10,yuzluk:1,s:Math.floor(x.s%100/10)||10,x},{b:10,birlik:1,s:x.s%10||10,x}]:[{b:x.d,s:x.s,x}]),a=i.tur==="d20",l=Math.min(176,Math.max(92,innerHeight*.165));a&&o.sort((x,w)=>(w.x.b||0)-(x.x.b||0));let c=o.length,u=c<=3?.86:c<=6?.62:c<=12?.5:.42,d=c<=3?c:c<=8?4:Math.ceil(c/Math.ceil(c/6)),h=wg(o,wi(i.id),c>12?.52:c>5?.64:.8),f=o.map(x=>l*(a?x.x.b||x.x.d!==20?.6:1:c===1?.95:u)),p=0,v=0,m=[];if(a&&c>1){let x=o.findIndex(T=>T.x.d===20&&!T.x.b),w=l*.06,I=0;for(let T=0;T<c;T++)m[T]=[0,0];for(let T=x-1,P=-l/2;T>=0;T--)P-=w+f[T]/2,m[T][0]=P,P-=f[T]/2,I=Math.max(I,-P);for(let T=x+1,P=l/2;T<c;T++)P+=w+f[T]/2,m[T][0]=P,P+=f[T]/2,I=Math.max(I,P);m.forEach((T,P)=>{P!==x&&(T[1]=l*.1)}),p=I*2,v=l}else{let x=f[0]*1.06,w=Math.ceil(c/d);for(let I=0;I<c;I++){let T=Math.floor(I/d),P=Math.min(d,c-T*d);m[I]=[(I%d-(P-1)/2)*x,(T-(w-1)/2)*x]}p=d*x,v=w*x*.92,s.y.style.minWidth=`${Math.round(Math.max(190,p+26))}px`}s.yer.style.width=`${Math.round(p)}px`,s.yer.style.height=`${Math.round(v)}px`;let g=Math.round(Math.min(...f)*.2);s.yer.style.marginBottom=`${-g}px`,s.y.style.paddingTop=`${g+11}px`,s.zar=o.map((x,w)=>{let I=h[w],T=[{...x,ust:I.ust},i.renk,a&&x.x.d!==20,n],P=Or(...T),B=new Qt(qd,new Un({map:i0,transparent:!0,depthWrite:!1,opacity:0}));B.rotation.x=-Math.PI/2,B.position.y=.012;let R=new Qt(qd,B.material.clone());return R.renderOrder=-2,ze.add(P,B,R),{g:P,gl:B,ga:R,yap:T,iz:I.iz,dur:I.dur,boy:c>12?.52:c>5?.64:.8,px:f[w],ofs:m[w],x:x.x,d:x.b,asil:a&&x.x.d===20&&!x.x.b}});let y=s.zar.find(x=>x.asil),{cik:M,dus:_}=s.G,S=i.isik>0&&y?s.G.sarj:0;s.ozel=i.isik&&y?i.isik:0,s.carp=h.carp;let b=Math.max(...h.map(x=>x.dur))/Xo*1e3;s.hiz=Math.max(Ow,b/1500),s.dur=b/s.hiz,s.git=s.dur+70,s.bas=performance.now(),s.zar.forEach((x,w)=>{x.gec=s.git+Math.min(240/c,34)*w,x.sarj=x.asil?S:0,x.asil&&s.ozel&&(x.gec=s.git+Math.min(240/c,34)*c),x.kon=x.gec+M+x.sarj+_}),s.kon=Math.max(...s.zar.map(x=>x.kon)),s.var=s.kon-150}catch(o){console.error(o),jd(s)}s.zar.length||(s.yer.remove(),s.git=0,s.var=0),Cn.length||Vw(s.k),Cn.push(s),Wd||(Wd=!0,Wc=performance.now(),requestAnimationFrame(a0))}var fn=new F,sa=new F,Gd=new ae,ra=new ae,Hc=new ae,Yd=new te,o0=17,Hw=(i,t,e)=>e.set(i/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(ke).sub(ke.position).normalize().multiplyScalar(o0/Math.max(.2,e.dot(Xi)*-1)).add(ke.position);function a0(i){let t=Math.min(.05,Math.max(0,(i-Wc)/1e3));if(i-Wc>42?ia++:ia=Math.max(0,ia-.25),Wc=i,ia>14&&Ur>1&&Pe&&(Ur=1,ia=0,Xd()),Pe){ke.matrixWorld.extractBasis(zs,qi,Xi);for(let e of Cn)if(e.zar.length)try{qw(e,i,t)}catch(n){console.error(n),jd(e)}Xc.adim(t),Zd.adim(t),oa.adim(t),Us.intensity*=Math.pow(.92,t*60)}pn.sars=pn.sars>.25?pn.sars*Math.pow(.86,t*60):0,document.body.style.transform=pn.sars?`translate(${(Math.sin(i*.11)*pn.sars).toFixed(1)}px,${(Math.sin(i*.087+1)*pn.sars).toFixed(1)}px)`:"";for(let e of Cn){let n=i-e.bas;e.hal===0&&n>=e.var&&(e.hal=1,e.k.classList.add("acik"),e.say=i),e.hal===1&&Ww(e,i),e.hal===2&&i>e.son&&Kd(e)}Pe&&Pe.render(ze,ke),Cn.length?requestAnimationFrame(a0):(Wd=!1,document.body.style.transform="")}function Ww(i,t){let e=i.r,n=e.tur==="d20"&&i.zar.length?e.zar.find(a=>a.d===20&&!a.b)?.s??e.toplam:i.zar.length?0:e.toplam,s=e.toplam-n,r=i.zar.length?i.ozel?760:400:0,o=Ei(r,r+(i.zar.length&&s?380:1),t-i.say);i.t.textContent=!o&&!n&&i.zar.length?"\xA0":String(Math.round(n+s*(1-(1-o)**2))).replace("-","\u2212"),!(o<1)&&(i.hal=2,i.k.classList.add("bitti"),e.isik<0&&!i.oz&&i.k.classList.add("kirik","lekeli","pasli","yutuldu","kuru","kanli","soluk","yandi"),i.son=t+Lw+(i.ozel?700:0))}function qw(i,t,e){let n=Math.max(0,t-i.bas),s=Math.min(n,i.dur)/1e3*Xo*i.hiz,r=i.yer.getBoundingClientRect(),o=r.left+r.width/2,a=r.top+r.height/2,l=innerHeight/2/Math.tan(ke.fov*Math.PI/360)/o0,c=i.G,u=i.zar.length===1;for(;i.carp.length&&i.carp[0].n<=s;){let d=i.carp.shift();c.carp(pn,i,d,i.zar[d.i],i.zar.length>5?.35:1)}for(let d of i.her)d(t);i.zar.forEach((d,h)=>{let{g:f,gl:p,ga:v}=d,m=Math.min(s,d.dur),g=Math.floor(m),y=m-g,M=d.iz[g],_=d.iz[Math.min(g+1,d.iz.length-1)],S=f.userData.U,b=d.asil||u;fn.set(M[0]+(_[0]-M[0])*y,M[1]+(_[1]-M[1])*y,M[2]+(_[2]-M[2])*y),Gd.set(M[3],M[4],M[5],M[6]).slerp(ra.set(_[3],_[4],_[5],_[6]),y),S.uZaman.value=t/1e3,h<6&&m<d.dur-6&&c.iz(pn,i,d,fn,h);let x=n-d.gec,w=d.boy,I=d.px/l/2,T=Bw(Ei(0,c.cik,x)),P=Ei(0,c.dus,x-c.cik-d.sarj)**2.4,B=T*(1-P),R=d.sarj?Ei(0,d.sarj,x-c.cik*.8):0,N=n-d.kon;d.olcek=I;let D=w;if(T>0){Hw(o+d.ofs[0],a+d.ofs[1],sa),sa.addScaledVector(qi,B*I*(b?.62:.3)),fn.lerp(sa,T).addScaledVector(Xi,Math.sin(T*Math.PI)*1.2);let O=t/1e3+h*.7,V=b?.55:.3,G=R*(1-P)*.05;G&&fn.addScaledVector(zs,Math.sin(t*.09)*G).addScaledVector(qi,Math.sin(t*.113)*G),Yd.makeBasis(zs,qi,Xi),ra.setFromRotationMatrix(Yd),Hc.setFromAxisAngle(sa.set(1,0,0),(f.userData.d4?-.62:-.1)+Math.sin(O*1.3)*.06*V),ra.multiply(Hc),Hc.setFromAxisAngle(sa.set(0,1,0),Math.sin(O)*.12*V+(b?(T-1)*6.2832:0)),ra.multiply(Hc).multiply(f.userData.taban),Gd.slerp(ra,Math.min(1,T*1.6)),D=(w+(I-w)*T)*(1+B*(b?.46+R*.1:.2)),N>0&&(fn.addScaledVector(qi,Math.exp(-N/90)*Math.abs(Math.sin(N/62))*I*.16),d.indi||(d.indi=!0,c.indi(pn,i,d,fn,b),b&&i.k.classList.add("vurdu"),d.asil&&i.ozel&&(i.oz={t0:t,z:d,p:fn.clone()},c[i.ozel>0?"yirmi":"bir"](pn,i,d,i.oz)))),S.uSonuk.value=d.x.b?T:0,d.x.b&&Ig(f,1-T*.45)}if(f.position.copy(fn),f.quaternion.copy(Gd),f.scale.setScalar(D),c.kare?.(pn,i,d,S,T,N,e,fn),d.sarj&&!d.indi&&c.dolu&&c.dolu(pn,i,d,R,S,e),i.hal===3){let O=Ei(i.cik,i.cik+520,t);S.uEri.value=Math.max(S.uEri.value,O*1.12),f.userData.yazilar.forEach(V=>V.opacity=Math.min(V.opacity,1-Ei(0,.45,O))),f.children[0].castShadow=!1,f.visible&&O<.7&&h<8&&c.cik3?.(pn,i,d,fn,D)}T>.5&&(f.children[0].castShadow=!1),p.position.x=fn.x+.12,p.position.z=fn.z+.08,p.scale.setScalar(w*3.1),p.material.opacity=Math.max(0,.85-Math.max(0,fn.y-w)*.5)*(1-Ei(0,.3,T)),pn.koy(v,fn,D*1.15,D*(2.55+B*1.1)),v.position.addScaledVector(qi,-D*(.2+B*.75)).addScaledVector(zs,D*.1),v.material.opacity=Ei(.55,1,T)*(.62-B*.3)*(d.golge??1)*(i.hal===3?1-Ei(i.cik,i.cik+300,t):1),d.asil&&i.oz&&i.oz.f?.((t-i.oz.t0)/1e3,e,fn,D,i.hal===3?Ei(i.cik,i.cik+420,t):0)})}function jd(i){for(let t of i.zar)ze.remove(t.g,t.gl,t.ga),Ic(t.g),t.gl.material.dispose(),t.ga.material.dispose();for(let t of i.cop)ze.remove(t),t.birak?t.birak():t.material?.dispose();i.zar=[],i.cop=[]}function Kd(i){i.hal!==3&&(i.hal=3,i.cik=performance.now(),i.k.classList.add("git"),setTimeout(()=>{jd(i),i.k.remove(),Cn=Cn.filter(t=>t!==i),Cn.length||(Pe?.clear(),clearTimeout(Hd),Hd=setTimeout(()=>{Cn.length||ps.postMessage("bitti")},Nw),ps.postMessage({sol:!1}),r0())},560))}var t0=[];async function e0(i){let t=new nn,e=Or({b:20,s:1,ust:0},"#8e1b16",!1,i),n=Or({b:4,s:1,ust:0},"#8e1b16",!0,i);t.add(e,n,new Qt(oa.m.geometry,oa.m.material),...Fs[i].hazir?.()||[]),t0.push(t),await Pe.compileAsync(t,ke,ze),!(t0.length>1)&&(t.scale.setScalar(.001),ze.add(t),Pe.render(ze,ke),ze.remove(t))}va.onReady(async()=>{let i=+new URLSearchParams(location.search).get("t"),t=Fs[i]?i:1;ps=jg(),ps.onmessage=Qg,r0();try{await Promise.race([Promise.all(["700 60px Texturina","500 17px Texturina",'400 25px "Manufacturing Consent"'].map(n=>document.fonts.load(n,"0123\u0131\u011F\u015F"))),new Promise(n=>setTimeout(n,1200))]),n0()||(kw(),await e0(t))}catch(n){console.error(n),Pe=null}ps.onmessage=n=>{Qg(n),n.data?.v===1&&Gw(n.data)},ps.postMessage("hazir");let e=Vd("gecmis",[]).map(n=>String(n.tip)).filter(n=>Fs[n]);if(Pe){for(let n of new Set([...e,...Object.keys(Fs)]))if(+n!==t){for(;Cn.length;)await new Promise(s=>setTimeout(s,400));await e0(+n).catch(console.error)}}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
