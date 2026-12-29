var g0=Object.create;var mf=Object.defineProperty;var x0=Object.getOwnPropertyDescriptor;var y0=Object.getOwnPropertyNames;var v0=Object.getPrototypeOf,_0=Object.prototype.hasOwnProperty;var M0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var b0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of y0(t))!_0.call(i,s)&&s!==e&&mf(i,s,{get:()=>t[s],enumerable:!(n=x0(t,s))||n.enumerable});return i};var S0=(i,t,e)=>(e=i!=null?g0(v0(i)):{},b0(t||!i||!i.__esModule?mf(e,"default",{value:i,enumerable:!0}):e,i));var Cf=M0((Qw,eu)=>{"use strict";var Vs=typeof Reflect=="object"?Reflect:null,vf=Vs&&typeof Vs.apply=="function"?Vs.apply:function(t,e,n){return Function.prototype.apply.call(t,e,n)},ha;Vs&&typeof Vs.ownKeys=="function"?ha=Vs.ownKeys:Object.getOwnPropertySymbols?ha=function(t){return Object.getOwnPropertyNames(t).concat(Object.getOwnPropertySymbols(t))}:ha=function(t){return Object.getOwnPropertyNames(t)};function w0(i){console&&console.warn&&console.warn(i)}var Mf=Number.isNaN||function(t){return t!==t};function ue(){ue.init.call(this)}eu.exports=ue;eu.exports.once=R0;ue.EventEmitter=ue;ue.prototype._events=void 0;ue.prototype._eventsCount=0;ue.prototype._maxListeners=void 0;var _f=10;function da(i){if(typeof i!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof i)}Object.defineProperty(ue,"defaultMaxListeners",{enumerable:!0,get:function(){return _f},set:function(i){if(typeof i!="number"||i<0||Mf(i))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+i+".");_f=i}});ue.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0};ue.prototype.setMaxListeners=function(t){if(typeof t!="number"||t<0||Mf(t))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+t+".");return this._maxListeners=t,this};function bf(i){return i._maxListeners===void 0?ue.defaultMaxListeners:i._maxListeners}ue.prototype.getMaxListeners=function(){return bf(this)};ue.prototype.emit=function(t){for(var e=[],n=1;n<arguments.length;n++)e.push(arguments[n]);var s=t==="error",r=this._events;if(r!==void 0)s=s&&r.error===void 0;else if(!s)return!1;if(s){var o;if(e.length>0&&(o=e[0]),o instanceof Error)throw o;var a=new Error("Unhandled error."+(o?" ("+o.message+")":""));throw a.context=o,a}var l=r[t];if(l===void 0)return!1;if(typeof l=="function")vf(l,this,e);else for(var c=l.length,u=Ef(l,c),n=0;n<c;++n)vf(u[n],this,e);return!0};function Sf(i,t,e,n){var s,r,o;if(da(e),r=i._events,r===void 0?(r=i._events=Object.create(null),i._eventsCount=0):(r.newListener!==void 0&&(i.emit("newListener",t,e.listener?e.listener:e),r=i._events),o=r[t]),o===void 0)o=r[t]=e,++i._eventsCount;else if(typeof o=="function"?o=r[t]=n?[e,o]:[o,e]:n?o.unshift(e):o.push(e),s=bf(i),s>0&&o.length>s&&!o.warned){o.warned=!0;var a=new Error("Possible EventEmitter memory leak detected. "+o.length+" "+String(t)+" listeners added. Use emitter.setMaxListeners() to increase limit");a.name="MaxListenersExceededWarning",a.emitter=i,a.type=t,a.count=o.length,w0(a)}return i}ue.prototype.addListener=function(t,e){return Sf(this,t,e,!1)};ue.prototype.on=ue.prototype.addListener;ue.prototype.prependListener=function(t,e){return Sf(this,t,e,!0)};function T0(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}function wf(i,t,e){var n={fired:!1,wrapFn:void 0,target:i,type:t,listener:e},s=T0.bind(n);return s.listener=e,n.wrapFn=s,s}ue.prototype.once=function(t,e){return da(e),this.on(t,wf(this,t,e)),this};ue.prototype.prependOnceListener=function(t,e){return da(e),this.prependListener(t,wf(this,t,e)),this};ue.prototype.removeListener=function(t,e){var n,s,r,o,a;if(da(e),s=this._events,s===void 0)return this;if(n=s[t],n===void 0)return this;if(n===e||n.listener===e)--this._eventsCount===0?this._events=Object.create(null):(delete s[t],s.removeListener&&this.emit("removeListener",t,n.listener||e));else if(typeof n!="function"){for(r=-1,o=n.length-1;o>=0;o--)if(n[o]===e||n[o].listener===e){a=n[o].listener,r=o;break}if(r<0)return this;r===0?n.shift():A0(n,r),n.length===1&&(s[t]=n[0]),s.removeListener!==void 0&&this.emit("removeListener",t,a||e)}return this};ue.prototype.off=ue.prototype.removeListener;ue.prototype.removeAllListeners=function(t){var e,n,s;if(n=this._events,n===void 0)return this;if(n.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):n[t]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete n[t]),this;if(arguments.length===0){var r=Object.keys(n),o;for(s=0;s<r.length;++s)o=r[s],o!=="removeListener"&&this.removeAllListeners(o);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(e=n[t],typeof e=="function")this.removeListener(t,e);else if(e!==void 0)for(s=e.length-1;s>=0;s--)this.removeListener(t,e[s]);return this};function Tf(i,t,e){var n=i._events;if(n===void 0)return[];var s=n[t];return s===void 0?[]:typeof s=="function"?e?[s.listener||s]:[s]:e?E0(s):Ef(s,s.length)}ue.prototype.listeners=function(t){return Tf(this,t,!0)};ue.prototype.rawListeners=function(t){return Tf(this,t,!1)};ue.listenerCount=function(i,t){return typeof i.listenerCount=="function"?i.listenerCount(t):Af.call(i,t)};ue.prototype.listenerCount=Af;function Af(i){var t=this._events;if(t!==void 0){var e=t[i];if(typeof e=="function")return 1;if(e!==void 0)return e.length}return 0}ue.prototype.eventNames=function(){return this._eventsCount>0?ha(this._events):[]};function Ef(i,t){for(var e=new Array(t),n=0;n<t;++n)e[n]=i[n];return e}function A0(i,t){for(;t+1<i.length;t++)i[t]=i[t+1];i.pop()}function E0(i){for(var t=new Array(i.length),e=0;e<t.length;++e)t[e]=i[e].listener||i[e];return t}function R0(i,t){return new Promise(function(e,n){function s(o){i.removeListener(t,r),n(o)}function r(){typeof i.removeListener=="function"&&i.removeListener("error",s),e([].slice.call(arguments))}Rf(i,t,r,{once:!0}),t!=="error"&&C0(i,s,{once:!0})})}function C0(i,t,e){typeof i.on=="function"&&Rf(i,"error",t,e)}function Rf(i,t,e,n){if(typeof i.on=="function")n.once?i.once(t,e):i.on(t,e);else if(typeof i.addEventListener=="function")i.addEventListener(t,function s(r){n.once&&i.removeEventListener(t,s),e(r)});else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof i)}});var an=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Qc=class{constructor(t){this.messageBus=t}get id(){if(!this.messageBus.userId)throw Error("Unable to get user ID: not ready");return this.messageBus.userId}getSelection(){return an(this,void 0,void 0,function*(){let{selection:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_SELECTION",{});return t})}select(t,e){return an(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_PLAYER_SELECT",{items:t,replace:e})})}deselect(t){return an(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_PLAYER_DESELECT",{items:t})})}getName(){return an(this,void 0,void 0,function*(){let{name:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_NAME",{});return t})}setName(t){return an(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_PLAYER_SET_NAME",{name:t})})}getColor(){return an(this,void 0,void 0,function*(){let{color:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_COLOR",{});return t})}setColor(t){return an(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_PLAYER_SET_COLOR",{color:t})})}getSyncView(){return an(this,void 0,void 0,function*(){let{syncView:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_SYNC_VIEW",{});return t})}setSyncView(t){return an(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_PLAYER_SET_SYNC_VIEW",{syncView:t})})}getId(){return an(this,void 0,void 0,function*(){let{id:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_ID",{});return t})}getRole(){return an(this,void 0,void 0,function*(){let{role:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_ROLE",{});return t})}getMetadata(){return an(this,void 0,void 0,function*(){let{metadata:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_METADATA",{});return t})}setMetadata(t){return an(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_PLAYER_SET_METADATA",{update:t})})}hasPermission(t){return an(this,void 0,void 0,function*(){if((yield this.getRole())==="GM")return!0;let{permissions:n}=yield this.messageBus.sendAsync("OBR_ROOM_GET_PERMISSIONS",{});return n.indexOf(t)>-1})}getConnectionId(){return an(this,void 0,void 0,function*(){let{connectionId:t}=yield this.messageBus.sendAsync("OBR_PLAYER_GET_CONNECTION_ID",{});return t})}onChange(t){let e=n=>{t(n.player)};return this.messageBus.send("OBR_PLAYER_SUBSCRIBE",{}),this.messageBus.on("OBR_PLAYER_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_PLAYER_UNSUBSCRIBE",{}),this.messageBus.off("OBR_PLAYER_EVENT_CHANGE",e)}}},gf=Qc;var $n=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},tu=class{constructor(t){this.messageBus=t}reset(){return $n(this,void 0,void 0,function*(){let{transform:t}=yield this.messageBus.sendAsync("OBR_VIEWPORT_RESET",{});return t})}animateTo(t){return $n(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_VIEWPORT_ANIMATE_TO",{transform:t})})}animateToBounds(t){return $n(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_VIEWPORT_ANIMATE_TO_BOUNDS",{bounds:t})})}getPosition(){return $n(this,void 0,void 0,function*(){let{position:t}=yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_POSITION",{});return t})}setPosition(t){return $n(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_VIEWPORT_SET_POSITION",{position:t})})}getScale(){return $n(this,void 0,void 0,function*(){let{scale:t}=yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_SCALE",{});return t})}setScale(t){return $n(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_VIEWPORT_SET_SCALE",{scale:t})})}getWidth(){return $n(this,void 0,void 0,function*(){let{width:t}=yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_WIDTH",{});return t})}getHeight(){return $n(this,void 0,void 0,function*(){let{height:t}=yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_HEIGHT",{});return t})}transformPoint(t){return $n(this,void 0,void 0,function*(){let{point:e}=yield this.messageBus.sendAsync("OBR_VIEWPORT_TRANSFORM_POINT",{point:t});return e})}inverseTransformPoint(t){return $n(this,void 0,void 0,function*(){let{point:e}=yield this.messageBus.sendAsync("OBR_VIEWPORT_INVERSE_TRANSFORM_POINT",{point:t});return e})}},xf=tu;function yf(i){return typeof i.id=="string"}var Pf=S0(Cf());var fa,I0=new Uint8Array(16);function nu(){if(!fa&&(fa=typeof crypto<"u"&&crypto.getRandomValues&&crypto.getRandomValues.bind(crypto),!fa))throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");return fa(I0)}var He=[];for(let i=0;i<256;++i)He.push((i+256).toString(16).slice(1));function If(i,t=0){return He[i[t+0]]+He[i[t+1]]+He[i[t+2]]+He[i[t+3]]+"-"+He[i[t+4]]+He[i[t+5]]+"-"+He[i[t+6]]+He[i[t+7]]+"-"+He[i[t+8]]+He[i[t+9]]+"-"+He[i[t+10]]+He[i[t+11]]+He[i[t+12]]+He[i[t+13]]+He[i[t+14]]+He[i[t+15]]}var P0=typeof crypto<"u"&&crypto.randomUUID&&crypto.randomUUID.bind(crypto),iu={randomUUID:P0};function L0(i,t,e){if(iu.randomUUID&&!t&&!i)return iu.randomUUID();i=i||{};let n=i.random||(i.rng||nu)();if(n[6]=n[6]&15|64,n[8]=n[8]&63|128,t){e=e||0;for(let s=0;s<16;++s)t[e+s]=n[s];return t}return If(n)}var su=L0;var ru=class extends Pf.EventEmitter{constructor(t,e){super(),this.ready=!1,this.userId=null,this.ref=null,this.handleMessage=n=>{let s=n.data;if(n.origin===this.targetOrigin&&yf(s)){if(s.id==="OBR_READY"){this.ready=!0;let r=s.data;this.ref=r.ref,this.userId=r.userId}this.emit(s.id,s.data)}},this.send=(n,s,r)=>{var o;if(!this.ref)throw Error("Unable to send message: not ready");(o=window.parent)===null||o===void 0||o.postMessage({id:n,data:s,ref:this.ref,nonce:r},this.targetOrigin)},this.sendAsync=(n,s,r=5e3)=>{let o=`_${su()}`;return this.send(n,s,o),Promise.race([new Promise((a,l)=>{let c=this;function u(h){c.off(`${n}_RESPONSE${o}`,u),c.off(`${n}_ERROR${o}`,d),a(h)}function d(h){c.off(`${n}_RESPONSE${o}`,u),c.off(`${n}_ERROR${o}`,d),l(h)}this.on(`${n}_RESPONSE${o}`,u),this.on(`${n}_ERROR${o}`,d)}),...r>0?[new Promise((a,l)=>window.setTimeout(()=>l(new Error(`Message ${n} took longer than ${r}ms to get a result`)),r))]:[]])},this.roomId=e,this.targetOrigin=t,window.addEventListener("message",this.handleMessage),this.setMaxListeners(100)}destroy(){window.removeEventListener("message",this.handleMessage)}},Lf=ru;var Nf=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},ou=class{constructor(t){this.messageBus=t}show(t,e){return Nf(this,void 0,void 0,function*(){let{id:n}=yield this.messageBus.sendAsync("OBR_NOTIFICATION_SHOW",{message:t,variant:e});return n})}close(t){return Nf(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_NOTIFICATION_CLOSE",{id:t})})}},Of=ou;var Gs=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},au=class{constructor(t){this.messageBus=t}getColor(){return Gs(this,void 0,void 0,function*(){let{color:t}=yield this.messageBus.sendAsync("OBR_SCENE_FOG_GET_COLOR",{});return t})}setColor(t){return Gs(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_FOG_SET_COLOR",{color:t})})}getStrokeWidth(){return Gs(this,void 0,void 0,function*(){let{strokeWidth:t}=yield this.messageBus.sendAsync("OBR_SCENE_FOG_GET_STROKE_WIDTH",{});return t})}setStrokeWidth(t){return Gs(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_FOG_SET_STROKE_WIDTH",{strokeWidth:t})})}getFilled(){return Gs(this,void 0,void 0,function*(){let{filled:t}=yield this.messageBus.sendAsync("OBR_SCENE_FOG_GET_FILLED",{});return t})}setFilled(t){return Gs(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_FOG_SET_FILLED",{filled:t})})}onChange(t){let e=n=>{t(n.fog)};return this.messageBus.send("OBR_SCENE_FOG_SUBSCRIBE",{}),this.messageBus.on("OBR_SCENE_FOG_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_SCENE_FOG_UNSUBSCRIBE",{}),this.messageBus.off("OBR_SCENE_FOG_EVENT_CHANGE",e)}}},Bf=au;var We=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},lu=class{constructor(t){this.messageBus=t}getDpi(){return We(this,void 0,void 0,function*(){let{dpi:t}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_DPI",{});return t})}getScale(){return We(this,void 0,void 0,function*(){return yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_SCALE",{})})}setScale(t){return We(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_SCALE",{scale:t})})}getColor(){return We(this,void 0,void 0,function*(){let{color:t}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_COLOR",{});return t})}setColor(t){return We(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_COLOR",{color:t})})}getOpacity(){return We(this,void 0,void 0,function*(){let{opacity:t}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_OPACITY",{});return t})}setOpacity(t){return We(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_OPACITY",{opacity:t})})}getType(){return We(this,void 0,void 0,function*(){let{type:t}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_TYPE",{});return t})}setType(t){return We(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_TYPE",{type:t})})}getLineType(){return We(this,void 0,void 0,function*(){let{lineType:t}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_LINE_TYPE",{});return t})}setLineType(t){return We(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_LINE_TYPE",{lineType:t})})}getMeasurement(){return We(this,void 0,void 0,function*(){let{measurement:t}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_MEASUREMENT",{});return t})}setMeasurement(t){return We(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_MEASUREMENT",{measurement:t})})}getLineWidth(){return We(this,void 0,void 0,function*(){let{lineWidth:t}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_LINE_WIDTH",{});return t})}setLineWidth(t){return We(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_LINE_WIDTH",{lineWidth:t})})}snapPosition(t,e,n,s){return We(this,void 0,void 0,function*(){let{position:r}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_SNAP_POSITION",{position:t,snappingSensitivity:e,useCorners:n,useCenter:s});return r})}getDistance(t,e){return We(this,void 0,void 0,function*(){let{distance:n}=yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_DISTANCE",{from:t,to:e});return n})}onChange(t){let e=n=>{t(n.grid)};return this.messageBus.send("OBR_SCENE_GRID_SUBSCRIBE",{}),this.messageBus.on("OBR_SCENE_GRID_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_SCENE_GRID_UNSUBSCRIBE",{}),this.messageBus.off("OBR_SCENE_GRID_EVENT_CHANGE",e)}}},Df=lu;var pa=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},cu=class{constructor(t){this.messageBus=t}undo(){return pa(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_UNDO",{})})}redo(){return pa(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_REDO",{})})}canUndo(){return pa(this,void 0,void 0,function*(){let{canUndo:t}=yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_CAN_UNDO",{});return t})}canRedo(){return pa(this,void 0,void 0,function*(){let{canRedo:t}=yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_CAN_REDO",{});return t})}},kf=cu;var _u=Symbol.for("immer-nothing"),Gr=Symbol.for("immer-draftable"),bn=Symbol.for("immer-state");function Je(i,...t){throw new Error(`[Immer] minified error nr: ${i}. Full error at: https://bit.ly/3cXEKWf`)}var Hs=Object.getPrototypeOf;function ys(i){return!!i&&!!i[bn]}function Ki(i){return i?Hf(i)||Array.isArray(i)||!!i[Gr]||!!i.constructor?.[Gr]||Ws(i)||Yr(i):!1}var N0=Object.prototype.constructor.toString(),Ff=new WeakMap;function Hf(i){if(!i||typeof i!="object")return!1;let t=Object.getPrototypeOf(i);if(t===null||t===Object.prototype)return!0;let e=Object.hasOwnProperty.call(t,"constructor")&&t.constructor;if(e===Object)return!0;if(typeof e!="function")return!1;let n=Ff.get(e);return n===void 0&&(n=Function.toString.call(e),Ff.set(e,n)),n===N0}function Hr(i,t,e=!0){vs(i)===0?(e?Reflect.ownKeys(i):Object.keys(i)).forEach(s=>{t(s,i[s],i)}):i.forEach((n,s)=>t(s,n,i))}function vs(i){let t=i[bn];return t?t.type_:Array.isArray(i)?1:Ws(i)?2:Yr(i)?3:0}function Wr(i,t){return vs(i)===2?i.has(t):Object.prototype.hasOwnProperty.call(i,t)}function uu(i,t){return vs(i)===2?i.get(t):i[t]}function Wf(i,t,e){let n=vs(i);n===2?i.set(t,e):n===3?i.add(e):i[t]=e}function O0(i,t){return i===t?i!==0||1/i===1/t:i!==i&&t!==t}function Ws(i){return i instanceof Map}function Yr(i){return i instanceof Set}function xs(i){return i.copy_||i.base_}function fu(i,t){if(Ws(i))return new Map(i);if(Yr(i))return new Set(i);if(Array.isArray(i))return Array.prototype.slice.call(i);let e=Hf(i);if(t===!0||t==="class_only"&&!e){let n=Object.getOwnPropertyDescriptors(i);delete n[bn];let s=Reflect.ownKeys(n);for(let r=0;r<s.length;r++){let o=s[r],a=n[o];a.writable===!1&&(a.writable=!0,a.configurable=!0),(a.get||a.set)&&(n[o]={configurable:!0,writable:!0,enumerable:a.enumerable,value:i[o]})}return Object.create(Hs(i),n)}else{let n=Hs(i);if(n!==null&&e)return{...i};let s=Object.create(n);return Object.assign(s,i)}}function Mu(i,t=!1){return ya(i)||ys(i)||!Ki(i)||(vs(i)>1&&Object.defineProperties(i,{set:ma,add:ma,clear:ma,delete:ma}),Object.freeze(i),t&&Object.values(i).forEach(e=>Mu(e,!0))),i}function B0(){Je(2)}var ma={value:B0};function ya(i){return i===null||typeof i!="object"?!0:Object.isFrozen(i)}var pu={};function _s(i){let t=pu[i];return t||Je(0,i),t}function D0(i,t){pu[i]||(pu[i]=t)}var qr;function qf(){return qr}function k0(i,t){return{drafts_:[],parent_:i,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0}}function Uf(i,t){t&&(_s("Patches"),i.patches_=[],i.inversePatches_=[],i.patchListener_=t)}function mu(i){gu(i),i.drafts_.forEach(F0),i.drafts_=null}function gu(i){i===qr&&(qr=i.parent_)}function zf(i){return qr=k0(qr,i)}function F0(i){let t=i[bn];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function Vf(i,t){t.unfinalizedDrafts_=t.drafts_.length;let e=t.drafts_[0];return i!==void 0&&i!==e?(e[bn].modified_&&(mu(t),Je(4)),Ki(i)&&(i=ga(t,i),t.parent_||xa(t,i)),t.patches_&&_s("Patches").generateReplacementPatches_(e[bn].base_,i,t.patches_,t.inversePatches_)):i=ga(t,e,[]),mu(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),i!==_u?i:void 0}function ga(i,t,e){if(ya(t))return t;let n=i.immer_.shouldUseStrictIteration(),s=t[bn];if(!s)return Hr(t,(r,o)=>Gf(i,s,t,r,o,e),n),t;if(s.scope_!==i)return t;if(!s.modified_)return xa(i,s.base_,!0),s.base_;if(!s.finalized_){s.finalized_=!0,s.scope_.unfinalizedDrafts_--;let r=s.copy_,o=r,a=!1;s.type_===3&&(o=new Set(r),r.clear(),a=!0),Hr(o,(l,c)=>Gf(i,s,r,l,c,e,a),n),xa(i,r,!1),e&&i.patches_&&_s("Patches").generatePatches_(s,e,i.patches_,i.inversePatches_)}return s.copy_}function Gf(i,t,e,n,s,r,o){if(s==null||typeof s!="object"&&!o)return;let a=ya(s);if(!(a&&!o)){if(ys(s)){let l=r&&t&&t.type_!==3&&!Wr(t.assigned_,n)?r.concat(n):void 0,c=ga(i,s,l);if(Wf(e,n,c),ys(c))i.canAutoFreeze_=!1;else return}else o&&e.add(s);if(Ki(s)&&!a){if(!i.immer_.autoFreeze_&&i.unfinalizedDrafts_<1||t&&t.base_&&t.base_[n]===s&&a)return;ga(i,s),(!t||!t.scope_.parent_)&&typeof n!="symbol"&&(Ws(e)?e.has(n):Object.prototype.propertyIsEnumerable.call(e,n))&&xa(i,s)}}}function xa(i,t,e=!1){!i.parent_&&i.immer_.autoFreeze_&&i.canAutoFreeze_&&Mu(t,e)}function U0(i,t){let e=Array.isArray(i),n={type_:e?1:0,scope_:t?t.scope_:qf(),modified_:!1,finalized_:!1,assigned_:{},parent_:t,base_:i,draft_:null,copy_:null,revoke_:null,isManual_:!1},s=n,r=bu;e&&(s=[n],r=Xr);let{revoke:o,proxy:a}=Proxy.revocable(s,r);return n.draft_=a,n.revoke_=o,a}var bu={get(i,t){if(t===bn)return i;let e=xs(i);if(!Wr(e,t))return z0(i,e,t);let n=e[t];return i.finalized_||!Ki(n)?n:n===hu(i.base_,t)?(du(i),i.copy_[t]=yu(n,i)):n},has(i,t){return t in xs(i)},ownKeys(i){return Reflect.ownKeys(xs(i))},set(i,t,e){let n=Xf(xs(i),t);if(n?.set)return n.set.call(i.draft_,e),!0;if(!i.modified_){let s=hu(xs(i),t),r=s?.[bn];if(r&&r.base_===e)return i.copy_[t]=e,i.assigned_[t]=!1,!0;if(O0(e,s)&&(e!==void 0||Wr(i.base_,t)))return!0;du(i),xu(i)}return i.copy_[t]===e&&(e!==void 0||t in i.copy_)||Number.isNaN(e)&&Number.isNaN(i.copy_[t])||(i.copy_[t]=e,i.assigned_[t]=!0),!0},deleteProperty(i,t){return hu(i.base_,t)!==void 0||t in i.base_?(i.assigned_[t]=!1,du(i),xu(i)):delete i.assigned_[t],i.copy_&&delete i.copy_[t],!0},getOwnPropertyDescriptor(i,t){let e=xs(i),n=Reflect.getOwnPropertyDescriptor(e,t);return n&&{writable:!0,configurable:i.type_!==1||t!=="length",enumerable:n.enumerable,value:e[t]}},defineProperty(){Je(11)},getPrototypeOf(i){return Hs(i.base_)},setPrototypeOf(){Je(12)}},Xr={};Hr(bu,(i,t)=>{Xr[i]=function(){return arguments[0]=arguments[0][0],t.apply(this,arguments)}});Xr.deleteProperty=function(i,t){return Xr.set.call(this,i,t,void 0)};Xr.set=function(i,t,e){return bu.set.call(this,i[0],t,e,i[0])};function hu(i,t){let e=i[bn];return(e?xs(e):i)[t]}function z0(i,t,e){let n=Xf(t,e);return n?"value"in n?n.value:n.get?.call(i.draft_):void 0}function Xf(i,t){if(!(t in i))return;let e=Hs(i);for(;e;){let n=Object.getOwnPropertyDescriptor(e,t);if(n)return n;e=Hs(e)}}function xu(i){i.modified_||(i.modified_=!0,i.parent_&&xu(i.parent_))}function du(i){i.copy_||(i.copy_=fu(i.base_,i.scope_.immer_.useStrictShallowCopy_))}var V0=class{constructor(i){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!0,this.produce=(t,e,n)=>{if(typeof t=="function"&&typeof e!="function"){let r=e;e=t;let o=this;return function(l=r,...c){return o.produce(l,u=>e.call(this,u,...c))}}typeof e!="function"&&Je(6),n!==void 0&&typeof n!="function"&&Je(7);let s;if(Ki(t)){let r=zf(this),o=yu(t,void 0),a=!0;try{s=e(o),a=!1}finally{a?mu(r):gu(r)}return Uf(r,n),Vf(s,r)}else if(!t||typeof t!="object"){if(s=e(t),s===void 0&&(s=t),s===_u&&(s=void 0),this.autoFreeze_&&Mu(s,!0),n){let r=[],o=[];_s("Patches").generateReplacementPatches_(t,s,r,o),n(r,o)}return s}else Je(1,t)},this.produceWithPatches=(t,e)=>{if(typeof t=="function")return(o,...a)=>this.produceWithPatches(o,l=>t(l,...a));let n,s;return[this.produce(t,e,(o,a)=>{n=o,s=a}),n,s]},typeof i?.autoFreeze=="boolean"&&this.setAutoFreeze(i.autoFreeze),typeof i?.useStrictShallowCopy=="boolean"&&this.setUseStrictShallowCopy(i.useStrictShallowCopy),typeof i?.useStrictIteration=="boolean"&&this.setUseStrictIteration(i.useStrictIteration)}createDraft(i){Ki(i)||Je(8),ys(i)&&(i=G0(i));let t=zf(this),e=yu(i,void 0);return e[bn].isManual_=!0,gu(t),e}finishDraft(i,t){let e=i&&i[bn];(!e||!e.isManual_)&&Je(9);let{scope_:n}=e;return Uf(n,t),Vf(void 0,n)}setAutoFreeze(i){this.autoFreeze_=i}setUseStrictShallowCopy(i){this.useStrictShallowCopy_=i}setUseStrictIteration(i){this.useStrictIteration_=i}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(i,t){let e;for(e=t.length-1;e>=0;e--){let s=t[e];if(s.path.length===0&&s.op==="replace"){i=s.value;break}}e>-1&&(t=t.slice(e+1));let n=_s("Patches").applyPatches_;return ys(i)?n(i,t):this.produce(i,s=>n(s,t))}};function yu(i,t){let e=Ws(i)?_s("MapSet").proxyMap_(i,t):Yr(i)?_s("MapSet").proxySet_(i,t):U0(i,t);return(t?t.scope_:qf()).drafts_.push(e),e}function G0(i){return ys(i)||Je(10,i),Yf(i)}function Yf(i){if(!Ki(i)||ya(i))return i;let t=i[bn],e,n=!0;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,e=fu(i,t.scope_.immer_.useStrictShallowCopy_),n=t.scope_.immer_.shouldUseStrictIteration()}else e=fu(i,!0);return Hr(e,(s,r)=>{Wf(e,s,Yf(r))},n),t&&(t.finalized_=!1),e}function qs(){let t="replace",e="add",n="remove";function s(h,f,p,x){switch(h.type_){case 0:case 2:return o(h,f,p,x);case 1:return r(h,f,p,x);case 3:return a(h,f,p,x)}}function r(h,f,p,x){let{base_:m,assigned_:g}=h,v=h.copy_;v.length<m.length&&([m,v]=[v,m],[p,x]=[x,p]);for(let b=0;b<m.length;b++)if(g[b]&&v[b]!==m[b]){let _=f.concat([b]);p.push({op:t,path:_,value:d(v[b])}),x.push({op:t,path:_,value:d(m[b])})}for(let b=m.length;b<v.length;b++){let _=f.concat([b]);p.push({op:e,path:_,value:d(v[b])})}for(let b=v.length-1;m.length<=b;--b){let _=f.concat([b]);x.push({op:n,path:_})}}function o(h,f,p,x){let{base_:m,copy_:g}=h;Hr(h.assigned_,(v,b)=>{let _=uu(m,v),w=uu(g,v),M=b?Wr(m,v)?t:e:n;if(_===w&&M===t)return;let y=f.concat(v);p.push(M===n?{op:M,path:y}:{op:M,path:y,value:w}),x.push(M===e?{op:n,path:y}:M===n?{op:e,path:y,value:d(_)}:{op:t,path:y,value:d(_)})})}function a(h,f,p,x){let{base_:m,copy_:g}=h,v=0;m.forEach(b=>{if(!g.has(b)){let _=f.concat([v]);p.push({op:n,path:_,value:b}),x.unshift({op:e,path:_,value:b})}v++}),v=0,g.forEach(b=>{if(!m.has(b)){let _=f.concat([v]);p.push({op:e,path:_,value:b}),x.unshift({op:n,path:_,value:b})}v++})}function l(h,f,p,x){p.push({op:t,path:[],value:f===_u?void 0:f}),x.push({op:t,path:[],value:h})}function c(h,f){return f.forEach(p=>{let{path:x,op:m}=p,g=h;for(let w=0;w<x.length-1;w++){let M=vs(g),y=x[w];typeof y!="string"&&typeof y!="number"&&(y=""+y),(M===0||M===1)&&(y==="__proto__"||y==="constructor")&&Je(19),typeof g=="function"&&y==="prototype"&&Je(19),g=uu(g,y),typeof g!="object"&&Je(18,x.join("/"))}let v=vs(g),b=u(p.value),_=x[x.length-1];switch(m){case t:switch(v){case 2:return g.set(_,b);case 3:Je(16);default:return g[_]=b}case e:switch(v){case 1:return _==="-"?g.push(b):g.splice(_,0,b);case 2:return g.set(_,b);case 3:return g.add(b);default:return g[_]=b}case n:switch(v){case 1:return g.splice(_,1);case 2:return g.delete(_);case 3:return g.delete(p.value);default:return delete g[_]}default:Je(17,m)}}),h}function u(h){if(!Ki(h))return h;if(Array.isArray(h))return h.map(u);if(Ws(h))return new Map(Array.from(h.entries()).map(([p,x])=>[p,u(x)]));if(Yr(h))return new Set(Array.from(h).map(u));let f=Object.create(Hs(h));for(let p in h)f[p]=u(h[p]);return Wr(h,Gr)&&(f[Gr]=h[Gr]),f}function d(h){return ys(h)?u(h):h}D0("Patches",{applyPatches_:c,generatePatches_:s,generateReplacementPatches_:l})}var vu=new V0,gT=vu.produce,Xs=vu.produceWithPatches.bind(vu);var Ys=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})};qs();var Su=class{constructor(t){this.messageBus=t}getItems(t){return Ys(this,void 0,void 0,function*(){if(Array.isArray(t)){let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ITEMS",{ids:t});return e}else if(t){let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ALL_ITEMS",{});return e.filter(t)}else{let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ALL_ITEMS",{});return e}})}isItemArray(t){return Array.isArray(t)&&t.every(e=>typeof e!="string")}updateItems(t,e){return Ys(this,void 0,void 0,function*(){let n;this.isItemArray(t)?n=t:n=yield this.getItems(t);let[s,r]=Xs(n,e),o=s.map(l=>({id:l.id,type:l.type}));for(let l of r){let[c,u]=l.path;typeof c=="number"&&typeof u=="string"&&(o[c][u]=s[c][u])}let a=o.filter(l=>Object.keys(l).length>2);a.length!==0&&(yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_UPDATE_ITEMS",{updates:a}))})}addItems(t){return Ys(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_ADD_ITEMS",{items:t})})}deleteItems(t){return Ys(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_DELETE_ITEMS",{ids:t})})}getItemAttachments(t){return Ys(this,void 0,void 0,function*(){let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ITEM_ATTACHMENTS",{ids:t});return e})}getItemBounds(t){return Ys(this,void 0,void 0,function*(){let{bounds:e}=yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ITEM_BOUNDS",{ids:t});return e})}onChange(t){let e=n=>{t(n.items)};return this.messageBus.send("OBR_SCENE_ITEMS_SUBSCRIBE",{}),this.messageBus.on("OBR_SCENE_ITEMS_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_SCENE_ITEMS_UNSUBSCRIBE",{}),this.messageBus.off("OBR_SCENE_ITEMS_EVENT_CHANGE",e)}}},Kf=Su;var Ks=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})};qs();var wu=class{constructor(t){this.messageBus=t}getItems(t){return Ks(this,void 0,void 0,function*(){if(Array.isArray(t)){let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ITEMS",{ids:t});return e}else if(t){let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ALL_ITEMS",{});return e.filter(t)}else{let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ALL_ITEMS",{});return e}})}isItemArray(t){return Array.isArray(t)&&t.every(e=>typeof e!="string")}updateItems(t,e,n){return Ks(this,void 0,void 0,function*(){let s;this.isItemArray(t)?s=t:s=yield this.getItems(t);let[r,o]=Xs(s,e),a=r.map(c=>({id:c.id,type:c.type}));for(let c of o){let[u,d]=c.path;typeof u=="number"&&typeof d=="string"&&(a[u][d]=r[u][d])}let l=a.filter(c=>Object.keys(c).length>2);l.length!==0&&(yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_UPDATE_ITEMS",{updates:l,fastUpdate:n}))})}addItems(t){return Ks(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_ADD_ITEMS",{items:t})})}deleteItems(t){return Ks(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_DELETE_ITEMS",{ids:t})})}getItemAttachments(t){return Ks(this,void 0,void 0,function*(){let{items:e}=yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ITEM_ATTACHMENTS",{ids:t});return e})}getItemBounds(t){return Ks(this,void 0,void 0,function*(){let{bounds:e}=yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ITEM_BOUNDS",{ids:t});return e})}onChange(t){let e=n=>{t(n.items)};return this.messageBus.send("OBR_SCENE_LOCAL_SUBSCRIBE",{}),this.messageBus.on("OBR_SCENE_LOCAL_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_SCENE_LOCAL_UNSUBSCRIBE",{}),this.messageBus.off("OBR_SCENE_LOCAL_EVENT_CHANGE",e)}}},$f=wu;var Tu=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Au=class{constructor(t){this.messageBus=t,this.grid=new Df(t),this.fog=new Bf(t),this.history=new kf(t),this.items=new Kf(t),this.local=new $f(t)}isReady(){return Tu(this,void 0,void 0,function*(){let{ready:t}=yield this.messageBus.sendAsync("OBR_SCENE_IS_READY",{});return t})}onReadyChange(t){let e=n=>{t(n.ready)};return this.messageBus.send("OBR_SCENE_READY_SUBSCRIBE",{}),this.messageBus.on("OBR_SCENE_EVENT_READY_CHANGE",e),()=>{this.messageBus.send("OBR_SCENE_READY_UNSUBSCRIBE",{}),this.messageBus.off("OBR_SCENE_EVENT_READY_CHANGE",e)}}getMetadata(){return Tu(this,void 0,void 0,function*(){let{metadata:t}=yield this.messageBus.sendAsync("OBR_SCENE_GET_METADATA",{});return t})}setMetadata(t){return Tu(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_SCENE_SET_METADATA",{update:t})})}onMetadataChange(t){let e=n=>{t(n.metadata)};return this.messageBus.send("OBR_SCENE_METADATA_SUBSCRIBE",{}),this.messageBus.on("OBR_SCENE_METADATA_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_SCENE_METADATA_UNSUBSCRIBE",{}),this.messageBus.off("OBR_SCENE_METADATA_EVENT_CHANGE",e)}}},Zf=Au;function jf(i){return i.startsWith("http")?i:`${window.location.origin}${i}`}function $i(i){return i.map(t=>Object.assign(Object.assign({},t),{icon:jf(t.icon)}))}function $s(i){return Object.assign(Object.assign({},i),{url:jf(i.url)})}var Jf=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Eu=class{constructor(t){this.contextMenus={},this.handleClick=e=>{var n;let s=this.contextMenus[e.id];s&&((n=s.onClick)===null||n===void 0||n.call(s,e.context,e.elementId))},this.messageBus=t,t.on("OBR_CONTEXT_MENU_EVENT_CLICK",this.handleClick)}create(t){return Jf(this,void 0,void 0,function*(){this.messageBus.sendAsync("OBR_CONTEXT_MENU_CREATE",{id:t.id,shortcut:t.shortcut,icons:$i(t.icons),embed:t.embed&&$s(t.embed)}),this.contextMenus[t.id]=t})}remove(t){return Jf(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_CONTEXT_MENU_REMOVE",{id:t}),delete this.contextMenus[t]})}},Qf=Eu;var On=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Ru=class{constructor(t){this.tools={},this.toolActions={},this.toolModes={},this.handleToolClick=e=>{let n=this.tools[e.id];if(n)if(n.onClick){let s=n.onClick(e.context,e.elementId);Promise.resolve(s).then(r=>{r&&this.messageBus.send("OBR_TOOL_ACTIVATE",{id:e.id})})}else this.messageBus.send("OBR_TOOL_ACTIVATE",{id:e.id})},this.handleToolActionClick=e=>{var n;let s=this.toolActions[e.id];s&&((n=s.onClick)===null||n===void 0||n.call(s,e.context,e.elementId))},this.handleToolModeClick=e=>{let n=this.toolModes[e.id];if(n)if(n.onClick){let s=n.onClick(e.context,e.elementId);Promise.resolve(s).then(r=>{r&&this.messageBus.send("OBR_TOOL_MODE_ACTIVATE",{toolId:e.context.activeTool,modeId:e.id})})}else this.messageBus.send("OBR_TOOL_MODE_ACTIVATE",{toolId:e.context.activeTool,modeId:e.id})},this.handleToolModeToolClick=e=>{let n=this.toolModes[e.id];if(n)if(n.onToolClick){let s=n.onToolClick(e.context,e.event);Promise.resolve(s).then(r=>{r&&e.event.target&&!e.event.target.locked&&this.messageBus.sendAsync("OBR_PLAYER_SELECT",{items:[e.event.target.id]})})}else e.event.target&&!e.event.target.locked&&this.messageBus.sendAsync("OBR_PLAYER_SELECT",{items:[e.event.target.id]})},this.handleToolModeToolDoubleClick=e=>{let n=this.toolModes[e.id];if(n)if(n.onToolDoubleClick){let s=n.onToolDoubleClick(e.context,e.event);Promise.resolve(s).then(r=>{r&&e.event.target&&this.messageBus.sendAsync("OBR_PLAYER_SELECT",{items:[e.event.target.id]})})}else e.event.target&&this.messageBus.sendAsync("OBR_PLAYER_SELECT",{items:[e.event.target.id]})},this.handleToolModeToolDown=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onToolDown)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeToolMove=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onToolMove)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeToolUp=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onToolUp)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeToolDragStart=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onToolDragStart)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeToolDragMove=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onToolDragMove)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeToolDragEnd=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onToolDragEnd)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeToolDragCancel=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onToolDragCancel)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeKeyDown=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onKeyDown)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeKeyUp=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onKeyUp)===null||n===void 0||n.call(s,e.context,e.event))},this.handleToolModeActivate=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onActivate)===null||n===void 0||n.call(s,e.context))},this.handleToolModeDeactivate=e=>{var n;let s=this.toolModes[e.id];s&&((n=s.onDeactivate)===null||n===void 0||n.call(s,e.context))},this.messageBus=t,t.on("OBR_TOOL_EVENT_CLICK",this.handleToolClick),t.on("OBR_TOOL_ACTION_EVENT_CLICK",this.handleToolActionClick),t.on("OBR_TOOL_MODE_EVENT_CLICK",this.handleToolModeClick),t.on("OBR_TOOL_MODE_EVENT_TOOL_CLICK",this.handleToolModeToolClick),t.on("OBR_TOOL_MODE_EVENT_TOOL_DOUBLE_CLICK",this.handleToolModeToolDoubleClick),t.on("OBR_TOOL_MODE_EVENT_TOOL_DOWN",this.handleToolModeToolDown),t.on("OBR_TOOL_MODE_EVENT_TOOL_MOVE",this.handleToolModeToolMove),t.on("OBR_TOOL_MODE_EVENT_TOOL_UP",this.handleToolModeToolUp),t.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_START",this.handleToolModeToolDragStart),t.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_MOVE",this.handleToolModeToolDragMove),t.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_END",this.handleToolModeToolDragEnd),t.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_CANCEL",this.handleToolModeToolDragCancel),t.on("OBR_TOOL_MODE_EVENT_KEY_DOWN",this.handleToolModeKeyDown),t.on("OBR_TOOL_MODE_EVENT_KEY_UP",this.handleToolModeKeyUp),t.on("OBR_TOOL_MODE_EVENT_ACTIVATE",this.handleToolModeActivate),t.on("OBR_TOOL_MODE_EVENT_DEACTIVATE",this.handleToolModeDeactivate)}create(t){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_CREATE",{id:t.id,shortcut:t.shortcut,defaultMode:t.defaultMode,defaultMetadata:t.defaultMetadata,icons:$i(t.icons),disabled:t.disabled}),this.tools[t.id]=t})}remove(t){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_REMOVE",{id:t}),delete this.tools[t]})}activateTool(t){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_ACTIVATE",{id:t})})}getActiveTool(){return On(this,void 0,void 0,function*(){let{id:t}=yield this.messageBus.sendAsync("OBR_TOOL_GET_ACTIVE",{});return t})}onToolChange(t){let e=n=>{t(n.id)};return this.messageBus.send("OBR_TOOL_ACTIVE_SUBSCRIBE",{}),this.messageBus.on("OBR_TOOL_ACTIVE_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_TOOL_ACTIVE_UNSUBSCRIBE",{}),this.messageBus.off("OBR_TOOL_ACTIVE_EVENT_CHANGE",e)}}getMetadata(t){return On(this,void 0,void 0,function*(){let{metadata:e}=yield this.messageBus.sendAsync("OBR_TOOL_GET_METADATA",{id:t});return e})}setMetadata(t,e){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_SET_METADATA",{toolId:t,update:e})})}createAction(t){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_ACTION_CREATE",{id:t.id,shortcut:t.shortcut,icons:$i(t.icons),disabled:t.disabled}),this.toolActions[t.id]=t})}removeAction(t){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_ACTION_REMOVE",{id:t}),delete this.tools[t]})}createMode(t){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_MODE_CREATE",{id:t.id,shortcut:t.shortcut,icons:$i(t.icons),preventDrag:t.preventDrag,disabled:t.disabled,cursors:t.cursors}),this.toolModes[t.id]=t})}removeMode(t){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_MODE_REMOVE",{id:t}),delete this.tools[t]})}activateMode(t,e){return On(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_TOOL_MODE_ACTIVATE",{toolId:t,modeId:e})})}getActiveToolMode(){return On(this,void 0,void 0,function*(){let{id:t}=yield this.messageBus.sendAsync("OBR_TOOL_MODE_GET_ACTIVE",{});return t})}onToolModeChange(t){let e=n=>{t(n.id)};return this.messageBus.send("OBR_TOOL_MODE_ACTIVE_SUBSCRIBE",{}),this.messageBus.on("OBR_TOOL_MODE_ACTIVE_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_TOOL_MODE_ACTIVE_UNSUBSCRIBE",{}),this.messageBus.off("OBR_TOOL_MODE_ACTIVE_EVENT_CHANGE",e)}}},tp=Ru;var Zs=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Cu=class{constructor(t){this.messageBus=t}open(t){return Zs(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_POPOVER_OPEN",Object.assign({},$s(t)))})}close(t){return Zs(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_POPOVER_CLOSE",{id:t})})}getWidth(t){return Zs(this,void 0,void 0,function*(){let{width:e}=yield this.messageBus.sendAsync("OBR_POPOVER_GET_WIDTH",{id:t});return e})}setWidth(t,e){return Zs(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_POPOVER_SET_WIDTH",{id:t,width:e})})}getHeight(t){return Zs(this,void 0,void 0,function*(){let{height:e}=yield this.messageBus.sendAsync("OBR_POPOVER_GET_HEIGHT",{id:t});return e})}setHeight(t,e){return Zs(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_POPOVER_SET_HEIGHT",{id:t,height:e})})}},ep=Cu;var np=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Iu=class{constructor(t){this.messageBus=t}open(t){return np(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_MODAL_OPEN",Object.assign({},$s(t)))})}close(t){return np(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_MODAL_CLOSE",{id:t})})}},ip=Iu;var ln=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Pu=class{constructor(t){this.messageBus=t}getWidth(){return ln(this,void 0,void 0,function*(){let{width:t}=yield this.messageBus.sendAsync("OBR_ACTION_GET_WIDTH",{});return t})}setWidth(t){return ln(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ACTION_SET_WIDTH",{width:t})})}getHeight(){return ln(this,void 0,void 0,function*(){let{height:t}=yield this.messageBus.sendAsync("OBR_ACTION_GET_HEIGHT",{});return t})}setHeight(t){return ln(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ACTION_SET_HEIGHT",{height:t})})}getBadgeText(){return ln(this,void 0,void 0,function*(){let{badgeText:t}=yield this.messageBus.sendAsync("OBR_ACTION_GET_BADGE_TEXT",{});return t})}setBadgeText(t){return ln(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ACTION_SET_BADGE_TEXT",{badgeText:t})})}getBadgeBackgroundColor(){return ln(this,void 0,void 0,function*(){let{badgeBackgroundColor:t}=yield this.messageBus.sendAsync("OBR_ACTION_GET_BADGE_BACKGROUND_COLOR",{});return t})}setBadgeBackgroundColor(t){return ln(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ACTION_SET_BADGE_BACKGROUND_COLOR",{badgeBackgroundColor:t})})}getIcon(){return ln(this,void 0,void 0,function*(){let{icon:t}=yield this.messageBus.sendAsync("OBR_ACTION_GET_ICON",{});return t})}setIcon(t){return ln(this,void 0,void 0,function*(){let e=$i([{icon:t}]);yield this.messageBus.sendAsync("OBR_ACTION_SET_ICON",{icon:e[0].icon})})}getTitle(){return ln(this,void 0,void 0,function*(){let{title:t}=yield this.messageBus.sendAsync("OBR_ACTION_GET_TITLE",{});return t})}setTitle(t){return ln(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ACTION_SET_TITLE",{title:t})})}isOpen(){return ln(this,void 0,void 0,function*(){let{isOpen:t}=yield this.messageBus.sendAsync("OBR_ACTION_GET_IS_OPEN",{});return t})}open(){return ln(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ACTION_OPEN",{})})}close(){return ln(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ACTION_CLOSE",{})})}onOpenChange(t){let e=n=>{t(n.isOpen)};return this.messageBus.send("OBR_ACTION_IS_OPEN_SUBSCRIBE",{}),this.messageBus.on("OBR_ACTION_IS_OPEN_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_IS_OPEN_ACTION_UNSUBSCRIBE",{}),this.messageBus.off("OBR_ACTION_IS_OPEN_EVENT_CHANGE",e)}}},sp=Pu;var H0=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})};qs();var Lu=class{constructor(t){this.messageBus=t}startItemInteraction(t){return H0(this,void 0,void 0,function*(){let{id:e}=yield this.messageBus.sendAsync("OBR_INTERACTION_START_ITEM_INTERACTION",{baseState:t}),n=t;return[o=>{let[a,l]=Xs(n,o);return n=a,this.messageBus.send("OBR_INTERACTION_UPDATE_ITEM_INTERACTION",{id:e,patches:l}),a},()=>{this.messageBus.send("OBR_INTERACTION_STOP_ITEM_INTERACTION",{id:e})}]})}},rp=Lu;var W0=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Nu=class{constructor(t){this.messageBus=t}getPlayers(){return W0(this,void 0,void 0,function*(){let{players:t}=yield this.messageBus.sendAsync("OBR_PARTY_GET_PLAYERS",{});return t})}onChange(t){let e=n=>{t(n.players)};return this.messageBus.send("OBR_PARTY_SUBSCRIBE",{}),this.messageBus.on("OBR_PARTY_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_PARTY_UNSUBSCRIBE",{}),this.messageBus.off("OBR_PARTY_EVENT_CHANGE",e)}}},op=Nu;var Ou=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Bu=class{constructor(t){this.messageBus=t}get id(){return this.messageBus.roomId}getPermissions(){return Ou(this,void 0,void 0,function*(){let{permissions:t}=yield this.messageBus.sendAsync("OBR_ROOM_GET_PERMISSIONS",{});return t})}getMetadata(){return Ou(this,void 0,void 0,function*(){let{metadata:t}=yield this.messageBus.sendAsync("OBR_ROOM_GET_METADATA",{});return t})}setMetadata(t){return Ou(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ROOM_SET_METADATA",{update:t})})}onMetadataChange(t){let e=n=>{t(n.metadata)};return this.messageBus.send("OBR_ROOM_METADATA_SUBSCRIBE",{}),this.messageBus.on("OBR_ROOM_METADATA_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_METADATA_ROOM_UNSUBSCRIBE",{}),this.messageBus.off("OBR_ROOM_METADATA_EVENT_CHANGE",e)}}onPermissionsChange(t){let e=n=>{t(n.permissions)};return this.messageBus.send("OBR_ROOM_PERMISSIONS_SUBSCRIBE",{}),this.messageBus.on("OBR_ROOM_PERMISSIONS_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_PERMISSIONS_ROOM_UNSUBSCRIBE",{}),this.messageBus.off("OBR_ROOM_PERMISSIONS_EVENT_CHANGE",e)}}},ap=Bu;var q0=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Du=class{constructor(t){this.messageBus=t}getTheme(){return q0(this,void 0,void 0,function*(){let{theme:t}=yield this.messageBus.sendAsync("OBR_THEME_GET_THEME",{});return t})}onChange(t){let e=n=>{t(n.theme)};return this.messageBus.send("OBR_THEME_SUBSCRIBE",{}),this.messageBus.on("OBR_THEME_EVENT_CHANGE",e),()=>{this.messageBus.send("OBR_THEME_UNSUBSCRIBE",{}),this.messageBus.off("OBR_THEME_EVENT_CHANGE",e)}}},lp=Du;var va=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},ku=class{constructor(t){this.messageBus=t}uploadImages(t,e){return va(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ASSETS_UPLOAD_IMAGES",{images:t,typeHint:e})})}uploadScenes(t,e){return va(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_ASSETS_UPLOAD_SCENES",{scenes:t,disableShowScenes:e})})}downloadImages(t,e,n){return va(this,void 0,void 0,function*(){let{images:s}=yield this.messageBus.sendAsync("OBR_ASSETS_DOWNLOAD_IMAGES",{multiple:t,defaultSearch:e,typeHint:n},-1);return s})}downloadScenes(t,e){return va(this,void 0,void 0,function*(){let{scenes:n}=yield this.messageBus.sendAsync("OBR_ASSETS_DOWNLOAD_SCENES",{multiple:t,defaultSearch:e},-1);return n})}},cp=ku;var X0=function(i,t,e,n){function s(r){return r instanceof e?r:new e(function(o){o(r)})}return new(e||(e=Promise))(function(r,o){function a(u){try{c(n.next(u))}catch(d){o(d)}}function l(u){try{c(n.throw(u))}catch(d){o(d)}}function c(u){u.done?r(u.value):s(u.value).then(a,l)}c((n=n.apply(i,t||[])).next())})},Fu=class{constructor(t){this.messageBus=t}sendMessage(t,e,n){return X0(this,void 0,void 0,function*(){yield this.messageBus.sendAsync("OBR_BROADCAST_SEND_MESSAGE",{channel:t,data:e,options:n})})}onMessage(t,e){return this.messageBus.send("OBR_BROADCAST_SUBSCRIBE",{channel:t}),this.messageBus.on(`OBR_BROADCAST_MESSAGE_${t}`,e),()=>{this.messageBus.send("OBR_BROADCAST_UNSUBSCRIBE",{channel:t}),this.messageBus.off(`OBR_BROADCAST_MESSAGE_${t}`,e)}}},up=Fu;var hp=typeof TextDecoder=="function"?new TextDecoder("utf-8",{ignoreBOM:!0}):void 0,pA=typeof TextEncoder=="function"?new TextEncoder:void 0,Y0="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",Kr=Array.prototype.slice.call(Y0),_a=(i=>{let t={};return i.forEach((e,n)=>t[e]=n),t})(Kr),Zi=String.fromCharCode.bind(String);var K0=i=>{let t,e,n,s,r="",o=i.length%3;for(let a=0;a<i.length;){if((e=i.charCodeAt(a++))>255||(n=i.charCodeAt(a++))>255||(s=i.charCodeAt(a++))>255)throw new TypeError("invalid character found");t=e<<16|n<<8|s,r+=Kr[t>>18&63]+Kr[t>>12&63]+Kr[t>>6&63]+Kr[t&63]}return o?r.slice(0,o-3)+"===".substring(o):r},$0=typeof btoa=="function"?i=>btoa(i):K0,mA=typeof Uint8Array.prototype.toBase64=="function"?Function.prototype.call.bind(Uint8Array.prototype.toBase64):i=>{let e=[];for(let n=0,s=i.length;n<s;n+=4096)e.push(Zi.apply(null,i.subarray(n,n+4096)));return $0(e.join(""))};var Z0=/[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g,j0=i=>{switch(i.length){case 4:var t=(7&i.charCodeAt(0))<<18|(63&i.charCodeAt(1))<<12|(63&i.charCodeAt(2))<<6|63&i.charCodeAt(3),e=t-65536;return Zi((e>>>10)+55296)+Zi((e&1023)+56320);case 3:return Zi((15&i.charCodeAt(0))<<12|(63&i.charCodeAt(1))<<6|63&i.charCodeAt(2));default:return Zi((31&i.charCodeAt(0))<<6|63&i.charCodeAt(1))}},J0=i=>i.replace(Z0,j0),Q0=i=>{i=i.replace(/[\t\n\f\r ]+/g,"");let t=i.slice(-2)==="=="?2:i.slice(-1)==="="?1:0,e=i.length-t,n=e&3;if(n===1||t&&t+n!==4||/[^A-Za-z\d+\/]/.test(i.slice(0,e)))throw new TypeError("malformed base64.");i+="==".slice(2-(i.length&3));let s,r,o,a=[];for(let l=0;l<i.length;)s=_a[i.charAt(l++)]<<18|_a[i.charAt(l++)]<<12|(r=_a[i.charAt(l++)])<<6|(o=_a[i.charAt(l++)]),r===64?a.push(Zi(s>>16&255)):o===64?a.push(Zi(s>>16&255,s>>8&255)):a.push(Zi(s>>16&255,s>>8&255,s&255));return a.join("")},tx=typeof atob=="function"?i=>atob(i):Q0,dp=tx,ex=typeof Uint8Array.fromBase64=="function"?i=>Uint8Array.fromBase64(i):i=>{let t=dp(i),e=t.length,n=new Uint8Array(e);for(let s=0;s<e;s++)n[s]=t.charCodeAt(s);return n};var nx=hp?i=>hp.decode(ex(i)):i=>J0(dp(i)),ix=i=>{let t=i.replace(/[\t\n\f\r ]+/g,""),e=t.slice(-2)==="=="?2:t.slice(-1)==="="?1:0,n=e?t.slice(0,-e):t,s=n.length&3;if(/[^A-Za-z0-9+\/\-_]/.test(n)||/[+\/]/.test(n)&&/[-_]/.test(n)||s===1||e&&e+s!==4)throw new TypeError("malformed base64.");return n.replace(/[-_]/g,r=>r=="-"?"+":"/")},fp=i=>nx(ix(i));function pp(){let t=new URLSearchParams(window.location.search).get("obrref"),e="",n="";if(t){let r=fp(t).split(" ");r.length===2&&(e=r[0],n=r[1])}return{origin:e,roomId:n}}var mp;(function(i){i[i.MOVE=0]="MOVE",i[i.LINE=1]="LINE",i[i.QUAD=2]="QUAD",i[i.CONIC=3]="CONIC",i[i.CUBIC=4]="CUBIC",i[i.CLOSE=5]="CLOSE"})(mp||(mp={}));var Uu=pp(),Ue=new Lf(Uu.origin,Uu.roomId),rx=new xf(Ue),ox=new gf(Ue),ax=new op(Ue),lx=new Of(Ue),cx=new Zf(Ue),ux=new Qf(Ue),hx=new tp(Ue),dx=new ep(Ue),fx=new ip(Ue),px=new sp(Ue),mx=new rp(Ue),gx=new ap(Ue),xx=new lp(Ue),yx=new cp(Ue),vx=new up(Ue),_x={onReady:i=>{Ue.ready?i():Ue.once("OBR_READY",()=>i())},get isReady(){return Ue.ready},viewport:rx,player:ox,party:ax,notification:lx,scene:cx,contextMenu:ux,tool:hx,popover:dx,modal:fx,action:px,interaction:mx,room:gx,theme:xx,assets:yx,broadcast:vx,isAvailable:!!Uu.origin};var Ma=_x;var Wp=0,vh=1,qp=2;var Rs=1,Xp=2,vr=3,gi=0,Ke=1,Ie=2,Cs=0,_r=1,_h=2,Mh=3,bh=4,ei=5;var Is=100,Yp=101,Kp=102,$p=103,Zp=104,Mr=200,$e=201,jp=202,Jp=203,Eo=204,Vn=205,Qp=206,tm=207,em=208,nm=209,im=210,sm=211,rm=212,om=213,am=214,ja=0,Ja=1,Qa=2,hr=3,tl=4,el=5,nl=6,il=7,Sh=0,lm=1,cm=2,xi=0,wh=1,Th=2,Ah=3,Ro=4,Eh=5,Rh=6,Ch=7;var Ih=300,ki=301,as=302,Co=303,Io=304,dr=1e3,ui=1001,sl=1002,Me=1003,Al=1004;var Ph=1005;var Ye=1006,um=1007;var Fi=1008;var gn=1009,Lh=1010,Nh=1011,br=1012,El=1013,ni=1014,Gn=1015,ii=1016,Rl=1017,Cl=1018,Ps=1020,Oh=35902,Bh=35899,Dh=1021,kh=1022,si=1023,hi=1026,yi=1027,Fh=1028,Il=1029,ls=1030,Pl=1031;var Ll=1033,Po=33776,Lo=33777,No=33778,Oo=33779,Nl=35840,Ol=35841,Bl=35842,Dl=35843,kl=36196,Fl=37492,Ul=37496,zl=37488,Vl=37489,Bo=37490,Gl=37491,Hl=37808,Wl=37809,ql=37810,Xl=37811,Yl=37812,Kl=37813,$l=37814,Zl=37815,jl=37816,Jl=37817,Ql=37818,tc=37819,ec=37820,nc=37821,ic=36492,sc=36494,rc=36495,oc=36283,ac=36284,Do=36285,lc=36286;var Qr=2300,rl=2301,$a=2302,uh=2303,hh=2400,dh=2401,fh=2402;var hm=3200;var cc=0,dm=1,ri="",qe="srgb",to="srgb-linear",eo="linear",re="srgb";var Za=7680;var fm=519,pm=512,mm=513,gm=514,Uh=515,xm=516,ym=517,zh=518,Vh=519,vm=35044;var Gh="300 es",kn=2e3,fr=2001;function Mx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var bx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bx.Float16Array=Float16Array);function Sx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function no(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _m(){let i=no("canvas");return i.style.display="block",i}var gp={},pr=null;function Hh(...i){let t="THREE."+i.shift();pr?pr("log",t,...i):console.log(t,...i)}function Mm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=Mm(i);let t="THREE."+i.shift();if(pr)pr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Dt(...i){i=Mm(i);let t="THREE."+i.shift();if(pr)pr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fn(...i){let t=i.join(" ");t in gp||(gp[t]=!0,Ft(...i))}function bm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Sm={[ja]:ja,[Qa]:nl,[tl]:tl,[hr]:el,[Ja]:Ja,[nl]:Qa,[il]:il,[el]:hr},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zu=Math.PI/180,ol=180/Math.PI;function ko(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function wx(i,t){return(i%t+t)%t}function Vu(i,t,e){return(1-e)*i+e*t}function uc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tx(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ax(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*x;m<0&&(h=-h,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+x*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-a*f,t[e+2]=c*p+u*f+a*h-l*d,t[e+3]=u*p-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gu.copy(this).projectOnVector(t),this.sub(Gu)}reflect(t){return this.sub(Gu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gu=new F,xp=new le,Ut=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],v=s[1],b=s[4],_=s[7],w=s[2],M=s[5],y=s[8];return r[0]=o*x+a*v+l*w,r[3]=o*m+a*b+l*M,r[6]=o*g+a*_+l*y,r[1]=c*x+u*v+d*w,r[4]=c*m+u*b+d*M,r[7]=c*g+u*_+d*y,r[2]=h*x+f*v+p*w,r[5]=h*m+f*b+p*M,r[8]=h*g+f*_+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,p=e*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hu.makeScale(t,e)),this}rotate(t){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hu.makeRotation(-t)),this}translate(t,e){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hu=new Ut,yp=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vp=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ex(){let i={enabled:!0,workingColorSpace:to,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===re&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===re&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[to]:{primaries:t,whitePoint:n,transfer:eo,toXYZ:yp,fromXYZ:vp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:re,toXYZ:yp,fromXYZ:vp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var Jt=Ex();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=no("canvas")),js.width=t.width,js.height=t.height;let s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rx=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=ko(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wu(s[o].image)):r.push(Wu(s[o]))}else r=Wu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Cx=0,qu=new F,cn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ui,s=ui,r=Ye,o=Fi,a=si,l=gn,c=i.DEFAULT_ANISOTROPY,u=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=ko(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qu).x}get height(){return this.source.getSize(qu).y}get depth(){return this.source.getSize(qu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dr:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dr:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Ih;cn.DEFAULT_ANISOTROPY=1;var ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(f+1)/2,w=(g+1)/2,M=(u+h)/4,y=(d+x)/4,S=(p+m)/4;return b>_&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=y/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=y/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},io=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gr=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,d,h,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,d,h,f,p,x,m)}set(t,e,n,s,r,o,a,l,c,u,d,h,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*u,f=o*d,p=a*u,x=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,x=c*d;e[0]=h+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,x=c*d;e[0]=h-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*d,p=a*u,x=a*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-h*d,e[8]=p*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-x*d}else if(t.order==="XZY"){let h=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+x,e[5]=o*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ix,t,Px)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),ji.crossVectors(n,Sn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),ji.crossVectors(n,Sn)),ji.normalize(),ba.crossVectors(Sn,ji),s[0]=ji.x,s[4]=ba.x,s[8]=Sn.x,s[1]=ji.y,s[5]=ba.y,s[9]=Sn.y,s[2]=ji.z,s[6]=ba.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],b=n[7],_=n[11],w=n[15],M=s[0],y=s[4],S=s[8],I=s[12],A=s[1],L=s[5],O=s[9],C=s[13],N=s[2],B=s[6],D=s[10],V=s[14],X=s[3],H=s[7],Q=s[11],lt=s[15];return r[0]=o*M+a*A+l*N+c*X,r[4]=o*y+a*L+l*B+c*H,r[8]=o*S+a*O+l*D+c*Q,r[12]=o*I+a*C+l*V+c*lt,r[1]=u*M+d*A+h*N+f*X,r[5]=u*y+d*L+h*B+f*H,r[9]=u*S+d*O+h*D+f*Q,r[13]=u*I+d*C+h*V+f*lt,r[2]=p*M+x*A+m*N+g*X,r[6]=p*y+x*L+m*B+g*H,r[10]=p*S+x*O+m*D+g*Q,r[14]=p*I+x*C+m*V+g*lt,r[3]=v*M+b*A+_*N+w*X,r[7]=v*y+b*L+_*B+w*H,r[11]=v*S+b*O+_*D+w*Q,r[15]=v*I+b*C+_*V+w*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*f-c*h,b=a*f-c*d,_=a*h-l*d,w=o*f-c*u,M=o*h-l*u,y=o*d-a*u;return e*(x*v-m*b+g*_)-n*(p*v-m*w+g*M)+s*(p*b-x*w+g*y)-r*(p*_-x*M+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*a-n*o,b=e*l-s*o,_=e*c-r*o,w=n*l-s*a,M=n*c-r*a,y=s*c-r*l,S=u*x-d*p,I=u*m-h*p,A=u*g-f*p,L=d*m-h*x,O=d*g-f*x,C=h*g-f*m,N=v*C-b*O+_*L+w*A-M*I+y*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return t[0]=(a*C-l*O+c*L)*B,t[1]=(s*O-n*C-r*L)*B,t[2]=(x*y-m*M+g*w)*B,t[3]=(h*M-d*y-f*w)*B,t[4]=(l*A-o*C-c*I)*B,t[5]=(e*C-s*A+r*I)*B,t[6]=(m*_-p*y-g*b)*B,t[7]=(u*y-h*_+f*b)*B,t[8]=(o*O-a*A+c*S)*B,t[9]=(n*A-e*O-r*S)*B,t[10]=(p*M-x*_+g*v)*B,t[11]=(d*_-u*M-f*v)*B,t[12]=(a*I-o*L-l*S)*B,t[13]=(e*L-n*I+s*S)*B,t[14]=(x*b-p*w-m*v)*B,t[15]=(u*w-d*b+h*v)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,p=r*d,x=o*u,m=o*d,g=a*d,v=l*c,b=l*u,_=l*d,w=n.x,M=n.y,y=n.z;return s[0]=(1-(x+g))*w,s[1]=(f+_)*w,s[2]=(p-b)*w,s[3]=0,s[4]=(f-_)*M,s[5]=(1-(h+g))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(p+b)*y,s[9]=(m-v)*y,s[10]=(1-(h+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Js.set(s[0],s[1],s[2]).length(),a=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let c=1/o,u=1/a,d=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,e.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=kn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===kn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===fr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=kn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===kn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===fr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Js=new F,Zn=new te,Ix=new F(0,0,0),Px=new F(1,1,1),ji=new F,ba=new F,Sn=new F,_p=new te,Mp=new le,An=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _p.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_p,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mp.setFromEuler(this),this.setFromQuaternion(Mp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lx=0,bp=new F,Qs=new le,Ci=new te,Sa=new F,$r=new F,Nx=new F,Ox=new le,Sp=new F(1,0,0),wp=new F(0,1,0),Tp=new F(0,0,1),Ap={type:"added"},Bx={type:"removed"},tr={type:"childadded",child:null},Xu={type:"childremoved",child:null},Yu=!0,Ku=!0,mn=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=ko(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new An,n=new le,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Ut}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Yu,this.matrixWorldAutoUpdate=Ku,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Sp,t)}rotateY(t){return this.rotateOnAxis(wp,t)}rotateZ(t){return this.rotateOnAxis(Tp,t)}translateOnAxis(t,e){return bp.copy(t).applyQuaternion(this.quaternion),this.position.add(bp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sp,t)}translateY(t){return this.translateOnAxis(wp,t)}translateZ(t){return this.translateOnAxis(Tp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sa.copy(t):Sa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt($r,Sa,this.up):Ci.lookAt(Sa,$r,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ci),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ap),tr.child=t,this.dispatchEvent(tr),tr.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bx),Xu.child=t,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ap),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,Nx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Ox,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ku}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ku=t}};mn.DEFAULT_UP=new F(0,1,0);var nn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dx={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function $u(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var St=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=wx(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$u(o,r,t+1/3),this.g=$u(o,r,t),this.b=$u(o,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=wm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Jt.workingToColorSpace(tn.copy(this),t),Math.round($t(tn.r*255,0,255))*65536+Math.round($t(tn.g*255,0,255))*256+Math.round($t(tn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=qe){Jt.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(Ms),jn.s===0&&(jn.h=Ms.h),Ms.s===0&&(Ms.h=jn.h);let n=Vu(jn.h,Ms.h,e),s=Vu(jn.s,Ms.s,e),r=Vu(jn.l,Ms.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new St;St.NAMES=wm;var As=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new F,Ii=new F,Zu=new F,Pi=new F,er=new F,nr=new F,Ep=new F,ju=new F,Ju=new F,Qu=new F,th=new ie,eh=new ie,nh=new ie,ro=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),Ii.subVectors(n,e),Zu.subVectors(t,e);let o=Jn.dot(Jn),a=Jn.dot(Ii),l=Jn.dot(Zu),c=Ii.dot(Ii),u=Ii.dot(Zu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return th.setScalar(0),eh.setScalar(0),nh.setScalar(0),th.fromBufferAttribute(t,e),eh.fromBufferAttribute(t,n),nh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(eh,r.y),o.addScaledVector(nh,r.z),o}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),Ii.subVectors(t,e),Jn.cross(Ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Jn.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;er.subVectors(s,n),nr.subVectors(r,n),ju.subVectors(t,n);let l=er.dot(ju),c=nr.dot(ju);if(l<=0&&c<=0)return e.copy(n);Ju.subVectors(t,s);let u=er.dot(Ju),d=nr.dot(Ju);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(er,o);Qu.subVectors(t,r);let f=er.dot(Qu),p=nr.dot(Qu);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(nr,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Ep.subVectors(r,s),a=(d-u)/(d-u+(f-p)),e.copy(s).addScaledVector(Ep,a);let g=1/(m+x+h);return o=x*g,a=h*g,e.copy(n).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},es=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(t.matrixWorld),this.union(wa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Zr),Ta.subVectors(this.max,Zr),ir.subVectors(t.a,Zr),sr.subVectors(t.b,Zr),rr.subVectors(t.c,Zr),!ih(kx,ir,sr,rr,Ta)))return!1;Ji.subVectors(sr,ir),Qi.subVectors(rr,sr),bs.subVectors(ir,rr);let e=[0,-Ji.z,Ji.y,0,-Qi.z,Qi.y,0,-bs.z,bs.y,Ji.z,0,-Ji.x,Qi.z,0,-Qi.x,bs.z,0,-bs.x,-Ji.y,Ji.x,0,-Qi.y,Qi.x,0,-bs.y,bs.x,0];return ih(e,ir,sr,rr,Ta)?(Aa.crossVectors(Ji,Qi),e=[Aa.x,Aa.y,Aa.z],ih(e,ir,sr,rr,Ta)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new F,new F,new F,new F,new F,new F,new F,new F],Qn=new F,wa=new es,ir=new F,sr=new F,rr=new F,Ji=new F,Qi=new F,bs=new F,Zr=new F,Ta=new F,Aa=new F,Ss=new F,kx=[1,0,0,0,1,0,0,0,1];function ih(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ss.fromArray(i,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),u=n.dot(Ss);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Re=new F,Ea=new Gt,Fx=0,Xe=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vm,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?Wh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ax(t,this.array)}};var oo=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ao=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ux=new es,jr=new F,sh=new F,fi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ux.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jr.subVectors(t,this.center);let e=jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jr.copy(t.center).add(sh)),this.expandByPoint(jr.copy(t.center).sub(sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zx=0,Dn=new te,rh=new mn,or=new F,wn=new es,Jr=new es,li=new F,Ra=new F,Ca=new F,be=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=ko(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mx(t)?ao:oo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return rh.lookAt(t),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ra.addVectors(this.boundingBox.min,wn.min),Ca.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ra),this.boundingBox.expandByPoint(Ca)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ra.addVectors(wn.min,Jr.min),Ca.addVectors(wn.max,Jr.max),wn.expandByPoint(Ra),wn.expandByPoint(Ca)):(wn.expandByPoint(Jr.min),wn.expandByPoint(Jr.max))}wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(li));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)li.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(t,c),li.add(or)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new F,l[I]=new F;let u=new F,d=new F,h=new F,f=new Gt,p=new Gt,x=new Gt,m=new F,g=new F;function v(I,A,L){c[I]=c[A]=c[L]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,A),h.fromBufferAttribute(n,L),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,L),d.sub(u),h.sub(u),p.sub(f),x.sub(f);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(O),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(O),a[I].add(m),a[A].add(m),a[L].add(m),l[I].add(g),l[A].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,A=b.length;I<A;++I){let L=b[I],O=L.start,C=L.count;for(let N=O,B=Math.min(t.count,O+C);N<B;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new F,w=new F,M=new F,y=new F;function S(I){M.fromBufferAttribute(s,I),y.copy(M);let A=a[I];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),w.crossVectors(y,A);let O=w.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,O)}for(let I=0,A=n.count;I<A;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,d=new F;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new Xe(h,u,d)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oh=new F,Vx=new F,Gx=new Ut,ti=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oh.subVectors(n,e).cross(Vx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gx.getNormalMatrix(t),s=this.coplanarPoint(oh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hx=0,pi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=ko(),this.name="",this.type="Material",this.blending=_r,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eo,this.blendDst=Vn,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ni=new F,ah=new F,Ia=new F,Pa=new F,lo=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ah.copy(t).add(e).multiplyScalar(.5),Ia.copy(e).sub(t).normalize(),Pa.copy(this.origin).sub(ah);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ia),a=Pa.dot(this.direction),l=-Pa.dot(Ia),c=Pa.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ah).addScaledVector(Ia,h),f}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,h=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,b=n.z-o.z,_=Math.abs(l),w=Math.abs(c),M=Math.abs(u),y,S,I,A,L,O,C,N,B,D,V,X;if(_>=w&&_>=M?(I=l,O=d,B=p,X=g,l>=0?(y=c,S=u,A=h,L=f,C=x,N=m,D=v,V=b):(y=u,S=c,A=f,L=h,C=m,N=x,D=b,V=v)):w>=M?(I=c,O=h,B=x,X=v,c>=0?(y=u,S=l,A=f,L=d,C=m,N=p,D=b,V=g):(y=l,S=u,A=d,L=f,C=p,N=m,D=g,V=b)):(I=u,O=f,B=m,X=b,u>=0?(y=l,S=c,A=d,L=h,C=p,N=x,D=g,V=v):(y=c,S=l,A=h,L=d,C=x,N=p,D=v,V=g)),I===0)return null;let H=y/I,Q=S/I,lt=1/I,st=A-H*O,Vt=L-Q*O,j=C-H*B,xt=N-Q*B,wt=D-H*X,Pt=V-Q*X,Mt=wt*xt-Pt*j,Ht=st*Pt-Vt*wt,Ae=j*Vt-xt*st;if(s){if(Mt<0||Ht<0||Ae<0)return null}else if((Mt<0||Ht<0||Ae<0)&&(Mt>0||Ht>0||Ae>0))return null;let Nt=Mt+Ht+Ae;if(Nt===0)return null;let ae=lt*(Mt*O+Ht*B+Ae*X);return(Nt>0?ae<0:ae>0)?null:this.at(ae/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Un=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rp=new te,ws=new lo,La=new fi,Cp=new F,Na=new F,Oa=new F,Ba=new F,Ip=new F,Pp=new F,Lp=new F,Da=new Gt,ka=new Gt,Fa=new Gt,lh=new ie,Ua=new ie,Np=new F,za=new F,Qt=class extends mn{constructor(t=new be,e=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ua.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(lh.fromBufferAttribute(o[c],e),a?Ua.addScaledVector(lh,d):Ua.addScaledVector(lh.sub(n),d))}n.add(Ua)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(La.containsPoint(ws.origin)===!1&&(ws.intersectSphere(La,Cp)===null||ws.origin.distanceToSquared(Cp)>(t.far-t.near)**2))&&(Rp.copy(r).invert(),ws.copy(t.ray).applyMatrix4(Rp),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=b;_<w;_+=3){let M=a.getX(_),y=a.getX(_+1),S=a.getX(_+2);s=Va(this,g,t,n,c,u,d,M,y,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=Va(this,o,t,n,c,u,d,v,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=b;_<w;_+=3){let M=_,y=_+1,S=_+2;s=Va(this,g,t,n,c,u,d,M,y,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,b=m+1,_=m+2;s=Va(this,o,t,n,c,u,d,v,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Wx(i,t,e,n,s,r,o,a){let l;if(t.side===Ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===gi,a),l===null)return null;za.copy(a),za.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(za);return c<e.near||c>e.far?null:{distance:c,point:za.clone(),object:i}}function Va(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Na),i.getVertexAttribute("position",l,Oa),i.getVertexAttribute("position",c,Ba);let u=Wx(i,t,e,n,Na,Oa,Ba,Np);if(u){let d=new F;ro.getBarycoord(Np,Na,Oa,Ba,d),s&&(i.getVertexAttribute("uv",a,Da),i.getVertexAttribute("uv",l,ka),i.getVertexAttribute("uv",c,Fa),u.uv=new Gt().addScaledVector(Da,d.x).addScaledVector(ka,d.y).addScaledVector(Fa,d.z)),r&&(i.getVertexAttribute("uv1",a,Da),i.getVertexAttribute("uv1",l,ka),i.getVertexAttribute("uv1",c,Fa),u.uv1=new Gt().addScaledVector(Da,d.x).addScaledVector(ka,d.y).addScaledVector(Fa,d.z)),o&&(i.getVertexAttribute("normal",a,Ip),i.getVertexAttribute("normal",l,Pp),i.getVertexAttribute("normal",c,Lp),u.normal=new F().addScaledVector(Ip,d.x).addScaledVector(Pp,d.y).addScaledVector(Lp,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new F,materialIndex:0};ro.getNormal(Na,Oa,Ba,h.normal),u.face=h,u.barycoord=d}return u}var cl=class extends cn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Me,u=Me,d,h){super(null,o,a,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var co=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ts=new fi,qx=new Gt(.5,.5),Ga=new F,ns=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],b=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,f-u,g-p,w-v).normalize(),s[1].setComponents(c+o,f+u,g+p,w+v).normalize(),s[2].setComponents(c+a,f+d,g+x,w+b).normalize(),s[3].setComponents(c-a,f-d,g-x,w-b).normalize(),n)s[4].setComponents(l,h,m,_).normalize(),s[5].setComponents(c-l,f-h,g-m,w-_).normalize();else if(s[4].setComponents(c-l,f-h,g-m,w-_).normalize(),e===kn)s[5].setComponents(c+l,f+h,g+m,w+_).normalize();else if(e===fr)s[5].setComponents(l,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=qx.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ga.x=s.normal.x>0?t.max.x:t.min.x,Ga.y=s.normal.y>0?t.max.y:t.min.y,Ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Op=new te,ul=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(Op,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var hl=class extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bp=new te,ph=new lo,Ha=new fi,Wa=new F,uo=class extends mn{constructor(t=new be,e=new hl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,t.ray.intersectsSphere(Ha)===!1)return;Bp.copy(s).invert(),ph.copy(t.ray).applyMatrix4(Bp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,x=f;p<x;p++){let m=c.getX(p);Wa.fromBufferAttribute(d,m),Dp(Wa,m,l,s,t,e,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,x=f;p<x;p++)Wa.fromBufferAttribute(d,p),Dp(Wa,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dp(i,t,e,n,s,r,o){let a=ph.distanceSqToPoint(i);if(a<e){let l=new F;ph.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ho=class extends cn{constructor(t=[],e=ki,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bi=class extends cn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends cn{constructor(t,e,n=ni,s,r,o,a=Me,l=Me,c,u=hi,d=1){if(u!==hi&&u!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fo=class extends Di{constructor(t,e=ni,n=ki,s,r,o=Me,a=Me,l,c=hi){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},po=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mi=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(d,2));function p(x,m,g,v,b,_,w,M,y,S,I){let A=_/y,L=w/S,O=_/2,C=w/2,N=M/2,B=y+1,D=S+1,V=0,X=0,H=new F;for(let Q=0;Q<D;Q++){let lt=Q*L-C;for(let st=0;st<B;st++){let Vt=st*A-O;H[x]=Vt*v,H[m]=lt*b,H[g]=N,c.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[g]=M>0?1:-1,u.push(H.x,H.y,H.z),d.push(st/y),d.push(1-Q/S),V+=1}}for(let Q=0;Q<S;Q++)for(let lt=0;lt<y;lt++){let st=h+lt+B*Q,Vt=h+lt+B*(Q+1),j=h+(lt+1)+B*(Q+1),xt=h+(lt+1)+B*Q;l.push(st,Vt,xt),l.push(Vt,j,xt),X+=6}a.addGroup(f,X,I),f+=X,h+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Es=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,x=[],m=n/2,g=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function v(){let _=new F,w=new F,M=0,y=(e-t)/n;for(let S=0;S<=r;S++){let I=[],A=S/r,L=A*(e-t)+t;for(let O=0;O<=s;O++){let C=O/s,N=C*l+a,B=Math.sin(N),D=Math.cos(N);w.x=L*B,w.y=-A*n+m,w.z=L*D,d.push(w.x,w.y,w.z),_.set(B,y,D).normalize(),h.push(_.x,_.y,_.z),f.push(C,1-A),I.push(p++)}x.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let A=x[I][S],L=x[I+1][S],O=x[I+1][S+1],C=x[I][S+1];(t>0||I!==0)&&(u.push(A,L,C),M+=3),(e>0||I!==r-1)&&(u.push(L,O,C),M+=3)}c.addGroup(g,M,0),g+=M}function b(_){let w=p,M=new Gt,y=new F,S=0,I=_===!0?t:e,A=_===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*A,0),h.push(0,A,0),f.push(.5,.5),p++;let L=p;for(let O=0;O<=s;O++){let N=O/s*l+a,B=Math.cos(N),D=Math.sin(N);y.x=I*D,y.y=m*A,y.z=I*B,d.push(y.x,y.y,y.z),h.push(0,A,0),M.x=B*.5+.5,M.y=D*.5*A+.5,f.push(M.x,M.y),p++}for(let O=0;O<s;O++){let C=w+O,N=L+O;_===!0?u.push(N,N+1,C):u.push(N+1,N,C),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mo=class i extends Es{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sn=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=t/a,h=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*h-o;for(let b=0;b<c;b++){let _=b*d-r;p.push(_,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let b=v+c*g,_=v+c*(g+1),w=v+1+c*(g+1),M=v+1+c*g;f.push(b,_,M),f.push(_,w,M)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var is=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new F,h=new F,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],b=g/n,_=o+b*a,w=t*Math.cos(_),M=Math.sqrt(t*t-w*w),y=0;g===0&&o===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let I=S/e,A=s+I*r;d.x=-M*Math.cos(A),d.y=w,d.z=M*Math.sin(A),p.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(I+y,1-b),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let b=u[g][v+1],_=u[g][v],w=u[g+1][v],M=u[g+1][v+1];(g!==0||o>0)&&f.push(b,_,M),(g!==n-1||l<Math.PI)&&f.push(_,w,M)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var go=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new F,f=new F,p=new F;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,b=(s+1)*(x-1)+m,_=(s+1)*x+m;l.push(g,v,_),l.push(v,b,_)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var xo=class extends pi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new St(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kp(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function kp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Tm={clone:Ls,merge:rn},Yx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yx,this.fragmentShader=Kx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=Xx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new St().setHex(s.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dl=class extends Ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zn=class extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yo=class extends zn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var fl=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ar(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dh:r=t,a=2*e-n;break;case fh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:o=t,l=2*n-e;break;case fh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,b=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+v*o[c+w]+b*o[l+w]+_*o[d+w];return r}},gl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},xl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yl=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let h=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*h+p*2,v=d[g],b=d[g+1],_=t*h+p*2,w=u[_],M=u[_+1],y=Zx(n,e,v,w,s);r[p]=Am(y,x,b,M,m)}return r}};function Am(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $x(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Zx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Am(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=$x(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ar(e,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ar(t.times,Array),values:ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),qa(t.settings)&&(n.settings={inTangents:ar(t.settings.inTangents,Array),outTangents:ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case rl:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break;case uh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;qa(this.settings)&&(Fp(this.settings.inTangents,t),Fp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;qa(this.settings)&&(Up(this.settings.inTangents,t),Up(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Dt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Sx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$a,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[h+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Up(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=rl;var rs=class extends En{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Qr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="color";var _l=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="number";var Ml=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)le.slerpFlat(r,0,o,c-a,o,c,l);return r}},vo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends En{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Qr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};bl.prototype.ValueTypeName="vector";var Sl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Em=new Sl,wl=class{constructor(t){this.manager=t!==void 0?t:Em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var _o=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var ch=new te,zp=new F,Vp=new F,Mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zp.setFromMatrixPosition(t.matrixWorld),e.position.copy(zp),Vp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===fr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xa=new F,Ya=new le,ci=new F,bo=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xa,Ya,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Ya,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Xa,Ya,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Ya,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new F,Gp=new Gt,Hp=new Gt,en=class extends bo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ol*2*Math.atan(Math.tan(zu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Gp,Hp),e.subVectors(Hp,Gp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var mh=class extends Mo{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},So=class extends _o{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},wo=class extends bo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gh=class extends Mo{constructor(){super(new wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends _o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ao=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var lr=-90,cr=1,yr=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(lr,cr,t,e);s.layers=this.layers,this.add(s);let r=new en(lr,cr,t,e);r.layers=this.layers,this.add(r);let o=new en(lr,cr,t,e);o.layers=this.layers,this.add(o);let a=new en(lr,cr,t,e);a.layers=this.layers,this.add(a);let l=new en(lr,cr,t,e);l.layers=this.layers,this.add(l);let c=new en(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tl=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Xh="\\[\\]\\.:\\/",jx=new RegExp("["+Xh+"]","g"),Yh="[^"+Xh+"]",Jx="[^"+Xh.replace("\\.","")+"]",Qx=/((?:WC+[\/:])*)/.source.replace("WC",Yh),ty=/(WCOD+)?/.source.replace("WCOD",Jx),ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),iy=new RegExp("^"+Qx+ty+ey+ny+"$"),sy=["material","materials","bones","map"],Ka=["__proto__","constructor","prototype"],xh=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jx,"")}static parseTrackName(t){let e=iy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ka.includes(n)||Ka.includes(e.objectIndex)||Ka.includes(s)||Ka.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=xh;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P2=new Float32Array(1);var yh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Kh(i,t,e,n){let s=ry(n);switch(e){case Dh:return i*t;case Fh:return i*t/s.components*s.byteLength;case Il:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case Pl:return i*t*2/s.components*s.byteLength;case kh:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case Ll:return i*t*4/s.components*s.byteLength;case Po:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case No:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:case Dl:return Math.max(i,16)*Math.max(t,8)/4;case Nl:case Bl:return Math.max(i,8)*Math.max(t,8)/2;case kl:case Fl:case zl:case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ul:case Bo:case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ic:case sc:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Do:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ry(i){switch(i){case gn:case Lh:return{byteLength:1,components:1};case br:case Nh:case ii:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case ni:case El:case Gn:return{byteLength:4,components:1};case Oh:case Bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $m(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ay(i){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let x=h[f],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,x=h.length;p<x;p++){let m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var ly=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cy=`#ifdef USE_ALPHAHASH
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
#endif`,uy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,py=`#ifdef USE_AOMAP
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
#endif`,my=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gy=`#ifdef USE_BATCHING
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
#endif`,xy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_y=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,My=`#ifdef USE_IRIDESCENCE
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
#endif`,by=`#ifdef USE_BUMPMAP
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
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ry=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Py=`#define PI 3.141592653589793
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
} // validated`,Ly=`vec3 transformedNormal = objectNormal;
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
#endif`,Ny=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,By=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ky="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uy=`#ifdef USE_ENVMAP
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
#endif`,zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vy=`#ifdef USE_ENVMAP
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
#endif`,Gy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hy=`#ifdef USE_ENVMAP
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
#endif`,Wy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ky=`#ifdef USE_GRADIENTMAP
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
}`,$y=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qy=`#ifdef USE_ANISOTROPY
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
#endif`,tv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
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
#endif`,rv=`uniform sampler2D dfgLUT;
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
}`,ov=`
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xv=`#if defined( USE_POINTS_UV )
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
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mv=`#if defined( USE_MORPHCOLORS )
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
#endif`,bv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sv=`#ifdef USE_MORPHTARGETS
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
#endif`,wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Iv=`#ifdef USE_NORMALMAP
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
#endif`,Pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ov=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xv=`float getShadowMask() {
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
}`,Yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,$v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l_=`uniform sampler2D t2D;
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform float backgroundBlurriness;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`#include <common>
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
}`,p_=`#if DEPTH_PACKING == 3200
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
}`,m_=`#define DISTANCE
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
}`,g_=`#define DISTANCE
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,__=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,b_=`uniform vec3 diffuse;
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
}`,S_=`#define LAMBERT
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
}`,w_=`#define LAMBERT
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
}`,T_=`#define MATCAP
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
}`,A_=`#define MATCAP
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
}`,E_=`#define NORMAL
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
}`,R_=`#define NORMAL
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
}`,C_=`#define PHONG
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
}`,I_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,L_=`#define STANDARD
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
}`,N_=`#define TOON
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
}`,O_=`#define TOON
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
}`,B_=`uniform float size;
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
}`,D_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,F_=`uniform vec3 color;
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
}`,U_=`uniform float rotation;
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
}`,z_=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:ly,alphahash_pars_fragment:cy,alphamap_fragment:uy,alphamap_pars_fragment:hy,alphatest_fragment:dy,alphatest_pars_fragment:fy,aomap_fragment:py,aomap_pars_fragment:my,batching_pars_vertex:gy,batching_vertex:xy,begin_vertex:yy,beginnormal_vertex:vy,bsdfs:_y,iridescence_fragment:My,bumpmap_pars_fragment:by,clipping_planes_fragment:Sy,clipping_planes_pars_fragment:wy,clipping_planes_pars_vertex:Ty,clipping_planes_vertex:Ay,color_fragment:Ey,color_pars_fragment:Ry,color_pars_vertex:Cy,color_vertex:Iy,common:Py,defaultnormal_vertex:Ly,displacementmap_pars_vertex:Ny,displacementmap_vertex:Oy,emissivemap_fragment:By,emissivemap_pars_fragment:Dy,colorspace_fragment:ky,colorspace_pars_fragment:Fy,envmap_fragment:Uy,envmap_common_pars_fragment:zy,envmap_pars_fragment:Vy,envmap_pars_vertex:Gy,envmap_physical_pars_fragment:Qy,envmap_vertex:Hy,fog_vertex:Wy,fog_pars_vertex:qy,fog_fragment:Xy,fog_pars_fragment:Yy,gradientmap_pars_fragment:Ky,lightmap_pars_fragment:$y,lights_lambert_fragment:Zy,lights_lambert_pars_fragment:jy,lights_pars_begin:Jy,lights_toon_fragment:tv,lights_toon_pars_fragment:ev,lights_phong_fragment:nv,lights_phong_pars_fragment:iv,lights_physical_fragment:sv,lights_physical_pars_fragment:rv,lights_fragment_begin:ov,lights_fragment_maps:av,lights_fragment_end:lv,lightprobes_pars_fragment:cv,logdepthbuf_fragment:uv,logdepthbuf_pars_fragment:hv,logdepthbuf_pars_vertex:dv,logdepthbuf_vertex:fv,map_fragment:pv,map_pars_fragment:mv,map_particle_fragment:gv,map_particle_pars_fragment:xv,metalnessmap_fragment:yv,metalnessmap_pars_fragment:vv,morphinstance_vertex:_v,morphcolor_vertex:Mv,morphnormal_vertex:bv,morphtarget_pars_vertex:Sv,morphtarget_vertex:wv,normal_fragment_begin:Tv,normal_fragment_maps:Av,normal_pars_fragment:Ev,normal_pars_vertex:Rv,normal_vertex:Cv,normalmap_pars_fragment:Iv,clearcoat_normal_fragment_begin:Pv,clearcoat_normal_fragment_maps:Lv,clearcoat_pars_fragment:Nv,iridescence_pars_fragment:Ov,opaque_fragment:Bv,packing:Dv,premultiplied_alpha_fragment:kv,project_vertex:Fv,dithering_fragment:Uv,dithering_pars_fragment:zv,roughnessmap_fragment:Vv,roughnessmap_pars_fragment:Gv,shadowmap_pars_fragment:Hv,shadowmap_pars_vertex:Wv,shadowmap_vertex:qv,shadowmask_pars_fragment:Xv,skinbase_vertex:Yv,skinning_pars_vertex:Kv,skinning_vertex:$v,skinnormal_vertex:Zv,specularmap_fragment:jv,specularmap_pars_fragment:Jv,tonemapping_fragment:Qv,tonemapping_pars_fragment:t_,transmission_fragment:e_,transmission_pars_fragment:n_,uv_pars_fragment:i_,uv_pars_vertex:s_,uv_vertex:r_,worldpos_vertex:o_,background_vert:a_,background_frag:l_,backgroundCube_vert:c_,backgroundCube_frag:u_,cube_vert:h_,cube_frag:d_,depth_vert:f_,depth_frag:p_,distance_vert:m_,distance_frag:g_,equirect_vert:x_,equirect_frag:y_,linedashed_vert:v_,linedashed_frag:__,meshbasic_vert:M_,meshbasic_frag:b_,meshlambert_vert:S_,meshlambert_frag:w_,meshmatcap_vert:T_,meshmatcap_frag:A_,meshnormal_vert:E_,meshnormal_frag:R_,meshphong_vert:C_,meshphong_frag:I_,meshphysical_vert:P_,meshphysical_frag:L_,meshtoon_vert:N_,meshtoon_frag:O_,points_vert:B_,points_frag:D_,shadow_vert:k_,shadow_frag:F_,sprite_vert:U_,sprite_frag:z_},zo=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ho(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Cs});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Ye),new yr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},fc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yr(1,10,null),this._boxMesh=new Qt(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ki||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pc(i,t,e){return new zo(i,{minFilter:Fi,generateMipmaps:t,type:ii,colorSpace:to,depthBuffer:e})}function Tr(i,t,e){return new Ce({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:Ke,blending:Cs,depthTest:!1,depthWrite:!1})}function Rm(i){return Tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cm(i){return Tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var V_=256,Im=256,G_=512,jh=class{constructor(t){this._cubeMapGenerator=new fc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(uc(6/r),16),V_),a=Math.min(2*o,Im),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=pc(o,!1,!1),n.texture.minFilter=Ye);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=H_());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ki||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(uc(s),Im),G_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function H_(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},_i={basic:{uniforms:rn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:rn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:rn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:rn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:rn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new St(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:rn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:rn([_t.points,_t.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:rn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:rn([_t.common,_t.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:rn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:rn([_t.sprite,_t.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:rn([_t.common,_t.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:rn([_t.lights,_t.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};_i.physical={uniforms:rn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var hc={r:0,b:0,g:0},W_=new te,Zm=new Ut;Zm.set(-1,0,0,0,1,0,0,0,1);function q_(i,t,e,n,s,r){let o=new St(0),a=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function x(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let y=M.mapping;(y===ki||y===as||y===Co||y===Io)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=t.get(M)}return M}function m(w){let M=w.background,y=f.get(w);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(w,y));let S=w.backgroundBlurriness;if(y.texture!==M||y.version!==M.pmremVersion||y.blurriness!==S){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new jh(i)),y.renderTarget=p.fromTexture(M,S,y.renderTarget),y.texture!==M&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),M.addEventListener("dispose",y.onTextureDispose),y.texture=M),y.version=M.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function g(w){let M=!1,y=x(w);y===null?b(o,a):y&&y.isColor&&(b(y,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,M){let y=x(M);y&&y.isCubeTexture?(c===void 0&&(c=new Qt(new mi(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:Ls(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(W_.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zm),c.material.toneMapped=Jt.getTransfer(y.colorSpace)!==re,(u!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Qt(new sn(2,2),new Ce({name:"BackgroundMaterial",uniforms:Ls(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(y.colorSpace)!==re,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,M){w.getRGB(hc,qh(i)),e.buffers.color.setClear(hc.r,hc.g,hc.b,M,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,b(o,a)},render:g,addToRenderList:v,dispose:_}}function X_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(L,O,C,N,B){let D=!1,V=d(L,N,C,O);r!==V&&(r=V,c(r.object)),D=f(L,N,C,B),D&&p(L,N,C,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,_(L,O,C,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function d(L,O,C,N){let B=N.wireframe===!0,D=n[O.id];D===void 0&&(D={},n[O.id]=D);let V=L.isInstancedMesh===!0?L.id:0,X=D[V];X===void 0&&(X={},D[V]=X);let H=X[C.id];H===void 0&&(H={},X[C.id]=H);let Q=H[B];return Q===void 0&&(Q=h(l()),H[B]=Q),Q}function h(L){let O=[],C=[],N=[];for(let B=0;B<e;B++)O[B]=0,C[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:C,attributeDivisors:N,object:L,attributes:{},index:null}}function f(L,O,C,N){let B=r.attributes,D=O.attributes,V=0,X=C.getAttributes();for(let H in X)if(X[H].location>=0){let lt=B[H],st=D[H];if(st===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(st=L.instanceColor)),lt===void 0||lt.attribute!==st||st&&lt.data!==st.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function p(L,O,C,N){let B={},D=O.attributes,V=0,X=C.getAttributes();for(let H in X)if(X[H].location>=0){let lt=D[H];lt===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(lt=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(lt=L.instanceColor));let st={};st.attribute=lt,lt&&lt.data&&(st.data=lt.data),B[H]=st,V++}r.attributes=B,r.attributesNum=V,r.index=N}function x(){let L=r.newAttributes;for(let O=0,C=L.length;O<C;O++)L[O]=0}function m(L){g(L,0)}function g(L,O){let C=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;C[L]=1,N[L]===0&&(i.enableVertexAttribArray(L),N[L]=1),B[L]!==O&&(i.vertexAttribDivisor(L,O),B[L]=O)}function v(){let L=r.newAttributes,O=r.enabledAttributes;for(let C=0,N=O.length;C<N;C++)O[C]!==L[C]&&(i.disableVertexAttribArray(C),O[C]=0)}function b(L,O,C,N,B,D,V){V===!0?i.vertexAttribIPointer(L,O,C,B,D):i.vertexAttribPointer(L,O,C,N,B,D)}function _(L,O,C,N){x();let B=N.attributes,D=C.getAttributes(),V=O.defaultAttributeValues;for(let X in D){let H=D[X];if(H.location>=0){let Q=B[X];if(Q===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let lt=Q.normalized,st=Q.itemSize,Vt=t.get(Q);if(Vt===void 0)continue;let j=Vt.buffer,xt=Vt.type,wt=Vt.bytesPerElement,Pt=xt===i.INT||xt===i.UNSIGNED_INT||Q.gpuType===El;if(Q.isInterleavedBufferAttribute){let Mt=Q.data,Ht=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Ae=Q.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Nt=0;Nt<H.locationSize;Nt++)g(H.location+Nt,Mt.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Nt=0;Nt<H.locationSize;Nt++)m(H.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Nt=0;Nt<H.locationSize;Nt++)b(H.location+Nt,st/H.locationSize,xt,lt,Ht*wt,(Ae+st/H.locationSize*Nt)*wt,Pt)}else{if(Q.isInstancedBufferAttribute){for(let Mt=0;Mt<H.locationSize;Mt++)g(H.location+Mt,Q.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Mt=0;Mt<H.locationSize;Mt++)m(H.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Mt=0;Mt<H.locationSize;Mt++)b(H.location+Mt,st/H.locationSize,xt,lt,st*wt,st/H.locationSize*Mt*wt,Pt)}}else if(V!==void 0){let lt=V[X];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(H.location,lt);break;case 3:i.vertexAttrib3fv(H.location,lt);break;case 4:i.vertexAttrib4fv(H.location,lt);break;default:i.vertexAttrib1fv(H.location,lt)}}}}v()}function w(){I();for(let L in n){let O=n[L];for(let C in O){let N=O[C];for(let B in N){let D=N[B];for(let V in D)u(D[V].object),delete D[V];delete N[B]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let C in O){let N=O[C];for(let B in N){let D=N[B];for(let V in D)u(D[V].object),delete D[V];delete N[B]}}delete n[L.id]}function y(L){for(let O in n){let C=n[O];for(let N in C){let B=C[N];if(B[L.id]===void 0)continue;let D=B[L.id];for(let V in D)u(D[V].object),delete D[V];delete B[L.id]}}}function S(L){for(let O in n){let C=n[O],N=L.isInstancedMesh===!0?L.id:0,B=C[N];if(B!==void 0){for(let D in B){let V=B[D];for(let X in V)u(V[X].object),delete V[X];delete B[D]}delete C[N],Object.keys(C).length===0&&delete n[O]}}}function I(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Y_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function K_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==si&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let S=y===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==gn&&y!==Gn&&!S&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ft("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:w,samples:M}}function $_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,b=v*4,_=g.clippingState||null;l.value=_,_=u(p,h,b,f);for(let w=0;w!==b;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,_=f;b!==x;++b,_+=4)o.copy(d[b]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Pm=256,Z_=3,j_=20,jm=256,Jm=16,J_=3,Q_=new F,t1=new St,wr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Q_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(t1));let m=new yr(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pm,uc(t))}_fromTexture(t,e){t.mapping===ki||t.mapping===as?this._setSize(t.image.length===0?Pm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=pc(t,!1,!1),n=Math.log2(t)-Z_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=e1(),this._integrationMaterial=n1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-J_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(jm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=i1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function e1(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jm}u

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
	`)}function n1(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jm}},`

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
	`)}function i1(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j_}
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
	`)}function s1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Co||f===Io)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new zo(p.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Co||f===Io,x=f===ki||f===as;if(p||x){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new wr(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new wr(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Co?h.mapping=ki:f===Io&&(h.mapping=as),h}function l(h){let f=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function r1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fn("WebGLRenderer: "+n+" extension not supported."),s}}}function o1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,b=m.count>=65535?ao:oo,_=new b(Math.ceil(v/3)*6,1),w=_.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,I=0;S<v;S+=3){let A=y[S+0],L=y[S+1],O=y[S+2];w[I++]=A,w[I++]=L,w[I++]=L,w[I++]=O,w[I++]=O,w[I++]=A}}else{g=m.version;for(let y=0,S=0;y<v;y+=3){let I=y+0,A=y+1,L=y+2;w[S++]=I,w[S++]=A,w[S++]=A,w[S++]=L,w[S++]=L,w[S++]=I}}_.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,_)}function h(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function a1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*o),e.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=h[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function l1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Dt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function c1(i,t,e){let n=new WeakMap,s=new ie;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let I=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*w*4*d),y=new io(M,_,w,d);y.type=Gn,y.needsUpdate=!0;let S=b*4;for(let A=0;A<d;A++){let L=m[A],O=g[A],C=v[A],N=_*w*4*A;for(let B=0;B<L.count;B++){let D=B*S;f===!0&&(s.fromBufferAttribute(L,B),M[N+D+0]=s.x,M[N+D+1]=s.y,M[N+D+2]=s.z,M[N+D+3]=0),p===!0&&(s.fromBufferAttribute(O,B),M[N+D+4]=s.x,M[N+D+5]=s.y,M[N+D+6]=s.z,M[N+D+7]=0),x===!0&&(s.fromBufferAttribute(C,B),M[N+D+8]=s.x,M[N+D+9]=s.y,M[N+D+10]=s.z,M[N+D+11]=C.itemSize===4?s.w:1)}}h={count:d,texture:y,size:new Gt(_,w)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function u1(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var h1={[wh]:"LINEAR_TONE_MAPPING",[Th]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[Ro]:"ACES_FILMIC_TONE_MAPPING",[Rh]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[Eh]:"CUSTOM_TONE_MAPPING"};function d1(i,t,e,n,s,r){let o=new Tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new be;u.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ee([0,2,0,0,2,0],2));let d=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Qt(u,d),f=new wo(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,b=[],_=!1,w=performance.now();this.setSize=function(M,y){o.setSize(M,y),a!==null&&a.setSize(M,y),l!==null&&l.setSize(M,y);for(let S=0;S<b.length;S++){let I=b[S];I.setSize&&I.setSize(M,y)}},this.setEffects=function(M){b=M,_=b.length>0&&b[0].isRenderPass===!0;let y=o.width,S=o.height;b.length>0&&a===null&&(a=new Tn(y,S,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(y,S,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(A=>A.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Di(y,S),r===!0&&(c.format=yi,c.type=Ps)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let A=0;A<b.length;A++){let L=b[A];L.setSize&&L.setSize(y,S),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,y){if(m||M.toneMapping===xi&&b.length===0)return!1;if(v=y,y!==null){let S=y.width,I=y.height;(o.width!==S||o.height!==I)&&this.setSize(S,I)}return _===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=xi,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=g,m=!0;let y=performance.now(),S=(y-w)/1e3;w=y;let I=o,A=a;for(let L=0;L<b.length;L++){let O=b[L];O.enabled!==!1&&(O.render(M,A,I,S),O.needsSwap!==!1&&(I=A,A=A===a?l:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,d.defines={},Jt.getTransfer(p)===re&&(d.defines.SRGB_TRANSFER="");let L=h1[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(v),M.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Qm=new cn,tg=new Di(1,1),eg=new fo(1),ng=new io,ig=new gr,sg=new ho,Lm=[],Nm=[],Om=new Float32Array(16),Bm=new Float32Array(9),Dm=new Float32Array(4);function Ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lm[s];if(r===void 0&&(r=new Float32Array(s),Lm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gc(i,t){let e=Nm[t];e===void 0&&(e=new Int32Array(t),Nm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function f1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function x1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;Dm.set(n),i.uniformMatrix2fv(this.addr,!1,Dm),Oe(e,n)}}function y1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;Bm.set(n),i.uniformMatrix3fv(this.addr,!1,Bm),Oe(e,n)}}function v1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;Om.set(n),i.uniformMatrix4fv(this.addr,!1,Om),Oe(e,n)}}function _1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function w1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function xc(i){return i.version===0&&(i.compareFunction=Vh,i.needsUpdate=!0),i}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xc(tg):r=Qm,e.setTexture2D(t||r,s)}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ig,s)}function I1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xc(eg):r=sg,e.setTextureCube(t||r,s)}function P1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ng,s)}function L1(i){switch(i){case 5126:return f1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return y1;case 35676:return v1;case 5124:case 35670:return _1;case 35667:case 35671:return M1;case 35668:case 35672:return b1;case 35669:case 35673:return S1;case 5125:return w1;case 36294:return T1;case 36295:return A1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return P1}}function N1(i,t){i.uniform1fv(this.addr,t)}function O1(i,t){let e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function B1(i,t){let e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function D1(i,t){let e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function k1(i,t){let e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function F1(i,t){let e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U1(i,t){let e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function z1(i,t){i.uniform1iv(this.addr,t)}function V1(i,t){i.uniform2iv(this.addr,t)}function G1(i,t){i.uniform3iv(this.addr,t)}function H1(i,t){i.uniform4iv(this.addr,t)}function W1(i,t){i.uniform1uiv(this.addr,t)}function q1(i,t){i.uniform2uiv(this.addr,t)}function X1(i,t){i.uniform3uiv(this.addr,t)}function Y1(i,t){i.uniform4uiv(this.addr,t)}function K1(i,t,e){let n=this.cache,s=t.length,r=gc(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=xc(tg):o=Qm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function $1(i,t,e){let n=this.cache,s=t.length,r=gc(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ig,r[o])}function Z1(i,t,e){let n=this.cache,s=t.length,r=gc(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=xc(eg):o=sg;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function j1(i,t,e){let n=this.cache,s=t.length,r=gc(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ng,r[o])}function J1(i){switch(i){case 5126:return N1;case 35664:return O1;case 35665:return B1;case 35666:return D1;case 35674:return k1;case 35675:return F1;case 35676:return U1;case 5124:case 35670:return z1;case 35667:case 35671:return V1;case 35668:case 35672:return G1;case 35669:case 35673:return H1;case 5125:return W1;case 36294:return q1;case 36295:return X1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return j1}}var Jh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L1(e.type)}},Qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J1(e.type)}},td=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},$h=/(\w+)(\])?(\[|\.)?/g;function km(i,t){i.seq.push(t),i.map[t.id]=t}function Q1(i,t,e){let n=i.name,s=n.length;for($h.lastIndex=0;;){let r=$h.exec(n),o=$h.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){km(e,c===void 0?new Jh(a,i,t):new Qh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new td(a),km(e,d)),e=d}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Q1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Fm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var tM=37297,eM=0;function nM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Um=new Ut;function iM(i){Jt._getMatrix(Um,Jt.workingColorSpace,i);let t=`mat3( ${Um.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case eo:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+nM(i.getShaderSource(t),a)}else return r}function sM(i,t){let e=iM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rM={[wh]:"Linear",[Th]:"Reinhard",[Ah]:"Cineon",[Ro]:"ACESFilmic",[Rh]:"AgX",[Ch]:"Neutral",[Eh]:"Custom"};function oM(i,t){let e=rM[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dc=new F;function aM(){Jt.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function cM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Uo(i){return i!==""}function Vm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ed(i){return i.replace(hM,dM)}function dM(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ed(e)}var fM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hm(i){return i.replace(fM,pM)}function pM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var mM={[Rs]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function gM(i){return mM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xM={[as]:"ENVMAP_MODE_REFRACTION"};function yM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vM={[Sh]:"ENVMAP_BLENDING_MULTIPLY",[lm]:"ENVMAP_BLENDING_MIX",[cm]:"ENVMAP_BLENDING_ADD"};function _M(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vM[i.combine]||"ENVMAP_BLENDING_NONE"}function MM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=gM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=yM(e),d=_M(e),h=lM(e),f=cM(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Uo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Uo).join(`
`),m.length>0&&(m+=`
`)):(x=[Wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),m=[Wm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==xi?oM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,sM("linearToOutputTexel",e.outputColorSpace),aM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uo).join(`
`)),o=ed(o),o=Vm(o,e),o=Gm(o,e),a=ed(a),a=Vm(a,e),a=Gm(a,e),o=Hm(o),a=Hm(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,b=g+m+a,_=Fm(s,s.VERTEX_SHADER,v),w=Fm(s,s.FRAGMENT_SHADER,b);s.attachShader(p,_),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(_)||"",C=s.getShaderInfoLog(w)||"",N=L.trim(),B=O.trim(),D=C.trim(),V=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,w);else{let H=zm(s,_,"vertex"),Q=zm(s,w,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+H+`
`+Q)}else N!==""?Ft("WebGLProgram: Program Info Log:",N):(B===""||D==="")&&(X=!1);X&&(A.diagnostics={runnable:V,programLog:N,vertexShader:{log:B,prefix:x},fragmentShader:{log:D,prefix:m}})}s.deleteShader(_),s.deleteShader(w),y=new Sr(s,p),S=uM(s,p)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,tM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=eM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}var bM=0,nd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new id(t),e.set(t,n)),n}},id=class{constructor(t){this.id=bM++,this.code=t,this.usedTimes=0}};function SM(i){return i===ls||i===Bo||i===Do}function wM(i,t,e,n,s,r){let o=new so,a=new nd,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,I,A,L,O){let C=A.fog,N=L.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,D=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=t.get(y.envMap||B,D),X=h[y.type],H=n.precision;y.precision!==null&&(H=n.getMaxPrecision(y.precision),H!==y.precision&&Ft("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));let Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,lt=Q!==void 0?Q.length:0,st=0;N.morphAttributes.position!==void 0&&(st=1),N.morphAttributes.normal!==void 0&&(st=2),N.morphAttributes.color!==void 0&&(st=3);let Vt,j,xt,wt;if(X){let vt=_i[X];Vt=vt.vertexShader,j=vt.fragmentShader}else{Vt=y.vertexShader,j=y.fragmentShader;let vt=a.getVertexShaderStage(y),qt=a.getFragmentShaderStage(y);a.update(y,vt,qt),xt=vt.id,wt=qt.id}let Pt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Ht=L.isInstancedMesh===!0,Ae=L.isBatchedMesh===!0,Nt=!!y.map,ae=!!y.matcap,xe=!!V,Zt=xe&&V.isPMREMTexture===!0,Ve=!!y.aoMap,Se=!!y.lightMap,In=!!y.bumpMap&&y.wireframe===!1,ye=!!y.normalMap,Xn=!!y.displacementMap,Ge=!!y.emissiveMap,Mn=!!y.metalnessMap,Pn=!!y.roughnessMap,Ln=y.anisotropy>0,z=y.clearcoat>0,Nn=y.diffuseRoughness>0,ve=y.dispersion>0,_e=y.retroreflectivity>0,dt=y.iridescence>0,Pe=y.sheen>0,Ot=y.transmission>0,zt=Ln&&!!y.anisotropyMap,P=z&&!!y.clearcoatMap,T=z&&!!y.clearcoatNormalMap,W=z&&!!y.clearcoatRoughnessMap,rt=Nn&&!!y.diffuseRoughnessMap,nt=dt&&!!y.iridescenceMap,ut=dt&&!!y.iridescenceThicknessMap,ft=Pe&&!!y.sheenColorMap,J=Pe&&!!y.sheenRoughnessMap,tt=!!y.specularMap,ht=!!y.specularColorMap,At=!!y.specularIntensityMap,k=Ot&&!!y.transmissionMap,Z=Ot&&!!y.thicknessMap,ot=!!y.gradientMap,ct=!!y.alphaMap,gt=y.alphaTest>0,yt=!!y.alphaHash,Bt=!!y.extensions,at=xi;y.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(at=i.toneMapping);let Wt=Zt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,It={shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:Vt,fragmentShader:j,defines:y.defines,customVertexShaderID:xt,customFragmentShaderID:wt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:Ae,batchingColor:Ae&&L._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&L.instanceColor!==null,instancingMorph:Ht&&L.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Nt,matcap:ae,envMap:xe,envMapMode:xe&&V.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Wt.length-1:null,envMapSize:Zt?Wt[0].width:null,aoMap:Ve,lightMap:Se,bumpMap:In,normalMap:ye,displacementMap:Xn,emissiveMap:Ge,normalMapObjectSpace:ye&&y.normalMapType===dm,normalMapTangentSpace:ye&&y.normalMapType===cc,packedNormalMap:ye&&y.normalMapType===cc&&SM(y.normalMap.format),metalnessMap:Mn,roughnessMap:Pn,anisotropy:Ln,anisotropyMap:zt,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:Nn,diffuseRoughnessMap:rt,dispersion:ve,retroreflection:_e,iridescence:dt,iridescenceMap:nt,iridescenceThicknessMap:ut,sheen:Pe,sheenColorMap:ft,sheenRoughnessMap:J,specularMap:tt,specularColorMap:ht,specularIntensityMap:At,transmission:Ot,transmissionMap:k,thicknessMap:Z,gradientMap:ot,opaque:y.transparent===!1&&y.blending===_r&&y.alphaToCoverage===!1,alphaMap:ct,alphaTest:gt,alphaHash:yt,combine:y.combine,mapUv:Nt&&f(y.map.channel),aoMapUv:Ve&&f(y.aoMap.channel),lightMapUv:Se&&f(y.lightMap.channel),bumpMapUv:In&&f(y.bumpMap.channel),normalMapUv:ye&&f(y.normalMap.channel),displacementMapUv:Xn&&f(y.displacementMap.channel),emissiveMapUv:Ge&&f(y.emissiveMap.channel),metalnessMapUv:Mn&&f(y.metalnessMap.channel),roughnessMapUv:Pn&&f(y.roughnessMap.channel),anisotropyMapUv:zt&&f(y.anisotropyMap.channel),clearcoatMapUv:P&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(y.sheenRoughnessMap.channel),specularMapUv:tt&&f(y.specularMap.channel),specularColorMapUv:ht&&f(y.specularColorMap.channel),specularIntensityMapUv:At&&f(y.specularIntensityMap.channel),transmissionMapUv:k&&f(y.transmissionMap.channel),thicknessMapUv:Z&&f(y.thicknessMap.channel),alphaMapUv:ct&&f(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ye||Ln),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Nt||ct),fog:!!C,useFog:y.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&ye===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:st,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Nt&&y.map.isVideoTexture===!0&&Jt.getTransfer(y.map.colorSpace)===re,decodeVideoTextureEmissive:Ge&&y.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(y.emissiveMap.colorSpace)===re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ie,flipSided:y.side===Ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Bt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&y.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)S.push(I),S.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let S=h[y.type],I;if(S){let A=_i[S];I=Tm.clone(A.uniforms)}else I=y.uniforms;return I}function b(y,S){let I=u.get(S);return I!==void 0?++I.usedTimes:(I=new MM(i,S,y,s),c.push(I),u.set(S,I)),I}function _(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function w(y){a.remove(y)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:M}}function TM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function AM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,x,m,g){let v=i[t];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},i[t]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=m,v.group=g),t++,v}function l(h,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let b=a(h,f,p,x,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(h,f,p,x,m,g){let v=a(h,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function u(h,f){e.length>1&&e.sort(h||AM),n.length>1&&n.sort(f||qm),s.length>1&&s.sort(f||qm)}function d(){for(let h=t,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function EM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Xm,i.set(n,[o])):s>=r.length?(o=new Xm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function RM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new St};break;case"SpotLight":e={position:new F,direction:new F,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function CM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var IM=0;function PM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function LM(i){let t=new RM,e=CM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new te,o=new te;function a(c){let u=0,d=0,h=0,f=0,p=0,x=0,m=0,g=0,v=0,b=0,_=0,w=0,M=0,y=0,S=0,I=0;c.sort(PM);for(let L=0,O=c.length;L<O;L++){let C=c[L],N=C.color,B=C.intensity,D=C.distance,V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ls?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=N.r*B,d+=N.g*B,h+=N.b*B;else if(C.isSunLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,Q=e.get(C);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=V;let lt=H.getViewportCount();for(let st=0;st<lt;st++)n.sunShadowMatrix[x+st]=H.getMatrix(st),n.sunShadowCascade[x+st]=H._cascadeData[st];x+=lt,p++}n.sun[f]=X,f++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,Q=e.get(C);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=C.shadow.matrix,w++}n.directional[m]=X,m++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(N).multiplyScalar(B),X.distance=D,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[v]=X;let H=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,H.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[v]=H.matrix,C.castShadow){let Q=e.get(C);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=V,y++}v++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(N).multiplyScalar(B),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[b]=X,b++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let H=C.shadow,Q=e.get(C);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,Q.shadowCameraNear=H.camera.near,Q.shadowCameraFar=H.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=X,g++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(B),X.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[_]=X,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==b||A.hemiLength!==_||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==M||A.numSpotShadows!==y||A.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=b,A.hemiLength=_,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=M,A.numSpotShadows=y,A.numSpotMaps=S,n.version=IM++)}function l(c,u){let d=0,h=0,f=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let _=c[v];if(_.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),d++}else if(_.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),h++}else if(_.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Ym(i){let t=new LM(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function NM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ym(i),t.set(s,[a])):r>=o.length?(a=new Ym(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var OM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BM=`uniform sampler2D shadow_pass;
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
}`,DM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],kM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Km=new te,Fo=new F,Zh=new F;function FM(i,t,e){let n=new ns,s=new Gt,r=new Gt,o=new ie,a=new fl,l=new pl,c={},u=e.maxTextureSize,d={[gi]:Ke,[Ke]:gi,[Ie]:Ie},h=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:OM,fragmentShader:BM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new be;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let g=this.type;this.render=function(M,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Xp&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Cs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let C=g!==this.type;C&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=M.length;N<B;N++){let D=M[N],V=D.shadow;if(V===void 0){Ft("WebGLShadowMap:",D,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let X=V.getFrameExtents();s.multiply(X),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,V.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=H,V.map===null||C===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===vr){if(D.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Tn(s.x,s.y,{format:ls,type:ii,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),V.map.texture.name=D.name+".shadowMap",V.map.depthTexture=new Di(s.x,s.y,Gn),V.map.depthTexture.name=D.name+".shadowMapDepth",V.map.depthTexture.format=hi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Me,V.map.depthTexture.magFilter=Me}else D.isPointLight?(V.map=new zo(s.x),V.map.depthTexture=new fo(s.x,ni)):(V.map=new Tn(s.x,s.y),V.map.depthTexture=new Di(s.x,s.y,ni)),V.map.depthTexture.name=D.name+".shadowMap",V.map.depthTexture.format=hi,this.type===Rs?(V.map.depthTexture.compareFunction=H?zh:Uh,V.map.depthTexture.minFilter=Ye,V.map.depthTexture.magFilter=Ye):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Me,V.map.depthTexture.magFilter=Me);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();D.isPointLight!==!0&&V.updateMatrices(D,S);let lt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let st=0;st<Q;st++){let Vt=V.getCamera(st);if(D.isPointLight){let j=V.camera,xt=V.matrix,wt=D.distance||j.far;wt!==j.far&&(j.far=wt,j.updateProjectionMatrix()),Fo.setFromMatrixPosition(D.matrixWorld),j.position.copy(Fo),Zh.copy(j.position),Zh.add(DM[st]),j.up.copy(kM[st]),j.lookAt(Zh),j.updateMatrixWorld(),xt.makeTranslation(-Fo.x,-Fo.y,-Fo.z),Km.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Km,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,st),i.clear();else{st===0&&(i.setRenderTarget(V.map),i.clear());let j=V.getViewport(st);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),O.viewport(o)}n=V.getFrustum(st),_(y,S,Vt,D,lt,this.type)}V.isPointLightShadow!==!0&&this.type===vr&&v(V,S),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,A,L)};function v(M,y){let S=t.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Tn(s.x,s.y,{format:ls,type:ii}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(y,null,S,h,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(y,null,S,f,x,null)}function b(M,y,S,I){let A=null,L=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=A.uuid,C=y.uuid,N=c[O];N===void 0&&(N={},c[O]=N);let B=N[C];B===void 0&&(B=A.clone(),N[C]=B,y.addEventListener("dispose",w)),A=B}if(A.visible=y.visible,A.wireframe=y.wireframe,I===vr?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:d[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=S}return A}function _(M,y,S,I,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===vr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let N=t.update(M),B=M.material;if(Array.isArray(B)){let D=N.groups;for(let V=0,X=D.length;V<X;V++){let H=D[V],Q=B[H.materialIndex];if(Q&&Q.visible){let lt=b(M,Q,I,L);M.onBeforeShadow(i,M,y,S,N,lt,H),i.renderBufferDirect(S,null,N,lt,M,H),M.onAfterShadow(i,M,y,S,N,lt,H)}}}else if(B.visible){let D=b(M,B,I,L);M.onBeforeShadow(i,M,y,S,N,D,null),i.renderBufferDirect(S,null,N,D,M,null),M.onAfterShadow(i,M,y,S,N,D,null)}}let C=M.children;for(let N=0,B=C.length;N<B;N++)_(C[N],y,S,I,A,L)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let I=c[S],A=M.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function UM(i,t){function e(){let k=!1,Z=new ie,ot=null,ct=new ie(0,0,0,0);return{setMask:function(gt){ot!==gt&&!k&&(i.colorMask(gt,gt,gt,gt),ot=gt)},setLocked:function(gt){k=gt},setClear:function(gt,yt,Bt,at,Wt){Wt===!0&&(gt*=at,yt*=at,Bt*=at),Z.set(gt,yt,Bt,at),ct.equals(Z)===!1&&(i.clearColor(gt,yt,Bt,at),ct.copy(Z))},reset:function(){k=!1,ot=null,ct.set(-1,0,0,0)}}}function n(){let k=!1,Z=!1,ot=null,ct=null,gt=null;return{setReversed:function(yt){if(Z!==yt){let Bt=t.get("EXT_clip_control");yt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Z=yt;let at=gt;gt=null,this.setClear(at)}},getReversed:function(){return Z},setTest:function(yt){yt?Mt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(yt){ot!==yt&&!k&&(i.depthMask(yt),ot=yt)},setFunc:function(yt){if(Z&&(yt=Sm[yt]),ct!==yt){switch(yt){case ja:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case el:i.depthFunc(i.GEQUAL);break;case nl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=yt}},setLocked:function(yt){k=yt},setClear:function(yt){gt!==yt&&(gt=yt,Z&&(yt=1-yt),i.clearDepth(yt))},reset:function(){k=!1,ot=null,ct=null,gt=null,Z=!1}}}function s(){let k=!1,Z=null,ot=null,ct=null,gt=null,yt=null,Bt=null,at=null,Wt=null;return{setTest:function(It){k||(It?Mt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(It){Z!==It&&!k&&(i.stencilMask(It),Z=It)},setFunc:function(It,vt,qt){(ot!==It||ct!==vt||gt!==qt)&&(i.stencilFunc(It,vt,qt),ot=It,ct=vt,gt=qt)},setOp:function(It,vt,qt){(yt!==It||Bt!==vt||at!==qt)&&(i.stencilOp(It,vt,qt),yt=It,Bt=vt,at=qt)},setLocked:function(It){k=It},setClear:function(It){Wt!==It&&(i.clearStencil(It),Wt=It)},reset:function(){k=!1,Z=null,ot=null,ct=null,gt=null,yt=null,Bt=null,at=null,Wt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,_=null,w=null,M=null,y=null,S=new St(0,0,0),I=0,A=!1,L=null,O=null,C=null,N=null,B=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,X=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=X>=2);let Q=null,lt={},st=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),j=new ie().fromArray(st),xt=new ie().fromArray(Vt);function wt(k,Z,ot,ct){let gt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(k,yt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<ot;Bt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(Z+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return yt}let Pt={};Pt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(hr),ye(!1),Xn(vh),Mt(i.CULL_FACE),Se(Cs);function Mt(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Ht(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Ae(k,Z){return k===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Z&&h[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),h[i.DRAW_FRAMEBUFFER]=Z,h[i.READ_FRAMEBUFFER]=Z,!0):h[k]===Z?!1:(i.bindFramebuffer(k,Z),h[k]=Z,!0)}function Nt(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),h[k]||null}function ae(k,Z){let ot=p,ct=!1;if(k){ot=f.get(Z),ot===void 0&&(ot=[],f.set(Z,ot));let gt=k.textures;if(ot.length!==gt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Bt=gt.length;yt<Bt;yt++)ot[yt]=i.COLOR_ATTACHMENT0+yt;ot.length=gt.length,ct=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,ct=!0);ct&&i.drawBuffers(ot)}function xe(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let Zt={[Is]:i.FUNC_ADD,[Yp]:i.FUNC_SUBTRACT,[Kp]:i.FUNC_REVERSE_SUBTRACT};Zt[$p]=i.MIN,Zt[Zp]=i.MAX;let Ve={[Mr]:i.ZERO,[$e]:i.ONE,[jp]:i.SRC_COLOR,[Eo]:i.SRC_ALPHA,[im]:i.SRC_ALPHA_SATURATE,[em]:i.DST_COLOR,[Qp]:i.DST_ALPHA,[Jp]:i.ONE_MINUS_SRC_COLOR,[Vn]:i.ONE_MINUS_SRC_ALPHA,[nm]:i.ONE_MINUS_DST_COLOR,[tm]:i.ONE_MINUS_DST_ALPHA,[sm]:i.CONSTANT_COLOR,[rm]:i.ONE_MINUS_CONSTANT_COLOR,[om]:i.CONSTANT_ALPHA,[am]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(k,Z,ot,ct,gt,yt,Bt,at,Wt,It){if(k===Cs){m===!0&&(Ht(i.BLEND),m=!1);return}if(m===!1&&(Mt(i.BLEND),m=!0),k!==ei){if(k!==g||It!==A){if((v!==Is||w!==Is)&&(i.blendEquation(i.FUNC_ADD),v=Is,w=Is),It)switch(k){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _h:i.blendFunc(i.ONE,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",k);break}else switch(k){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _h:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mh:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",k);break}b=null,_=null,M=null,y=null,S.set(0,0,0),I=0,g=k,A=It}return}gt=gt||Z,yt=yt||ot,Bt=Bt||ct,(Z!==v||gt!==w)&&(i.blendEquationSeparate(Zt[Z],Zt[gt]),v=Z,w=gt),(ot!==b||ct!==_||yt!==M||Bt!==y)&&(i.blendFuncSeparate(Ve[ot],Ve[ct],Ve[yt],Ve[Bt]),b=ot,_=ct,M=yt,y=Bt),(at.equals(S)===!1||Wt!==I)&&(i.blendColor(at.r,at.g,at.b,Wt),S.copy(at),I=Wt),g=k,A=!1}function In(k,Z){k.side===Ie?Ht(i.CULL_FACE):Mt(i.CULL_FACE);let ot=k.side===Ke;Z&&(ot=!ot),ye(ot),k.blending===_r&&k.transparent===!1?Se(Cs):Se(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let ct=k.stencilWrite;a.setTest(ct),ct&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Mn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(k){L!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),L=k)}function Xn(k){k!==Wp?(Mt(i.CULL_FACE),k!==O&&(k===vh?i.cullFace(i.BACK):k===qp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),O=k}function Ge(k){k!==C&&(V&&i.lineWidth(k),C=k)}function Mn(k,Z,ot){k?(Mt(i.POLYGON_OFFSET_FILL),(N!==Z||B!==ot)&&(N=Z,B=ot,o.getReversed()&&(Z=-Z,ot=-ot),i.polygonOffset(Z,ot))):Ht(i.POLYGON_OFFSET_FILL)}function Pn(k){k?Mt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function Ln(k){k===void 0&&(k=i.TEXTURE0+D-1),Q!==k&&(i.activeTexture(k),Q=k)}function z(k,Z,ot){ot===void 0&&(Q===null?ot=i.TEXTURE0+D-1:ot=Q);let ct=lt[ot];ct===void 0&&(ct={type:void 0,texture:void 0},lt[ot]=ct),(ct.type!==k||ct.texture!==Z)&&(Q!==ot&&(i.activeTexture(ot),Q=ot),i.bindTexture(k,Z||Pt[k]),ct.type=k,ct.texture=Z)}function Nn(){let k=lt[Q];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(k){Dt("WebGLState:",k)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(k){Dt("WebGLState:",k)}}function dt(){try{i.texSubImage2D(...arguments)}catch(k){Dt("WebGLState:",k)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(k){Dt("WebGLState:",k)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Dt("WebGLState:",k)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Dt("WebGLState:",k)}}function P(){try{i.texStorage2D(...arguments)}catch(k){Dt("WebGLState:",k)}}function T(){try{i.texStorage3D(...arguments)}catch(k){Dt("WebGLState:",k)}}function W(){try{i.texImage2D(...arguments)}catch(k){Dt("WebGLState:",k)}}function rt(){try{i.texImage3D(...arguments)}catch(k){Dt("WebGLState:",k)}}function nt(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function ut(k,Z){d[k]!==Z&&(i.pixelStorei(k,Z),d[k]=Z)}function ft(k){j.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),j.copy(k))}function J(k){xt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),xt.copy(k))}function tt(k,Z){let ot=c.get(Z);ot===void 0&&(ot=new WeakMap,c.set(Z,ot));let ct=ot.get(k);ct===void 0&&(ct=i.getUniformBlockIndex(Z,k.name),i.uniformBlockBinding(Z,ct,ct),ot.set(k,ct))}function ht(k,Z,ot){let gt=c.get(Z).get(k);l[gt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,ot),l[gt]=ot)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Q=null,lt={},h={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,_=null,w=null,M=null,y=null,S=new St(0,0,0),I=0,A=!1,L=null,O=null,C=null,N=null,B=null,j.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:Ht,bindFramebuffer:Ae,getBoundFramebuffer:Nt,drawBuffers:ae,useProgram:xe,setBlending:Se,setMaterial:In,setFlipSided:ye,setCullFace:Xn,setLineWidth:Ge,setPolygonOffset:Mn,setScissorTest:Pn,activeTexture:Ln,bindTexture:z,unbindTexture:Nn,compressedTexImage2D:ve,compressedTexImage3D:_e,texImage2D:W,texImage3D:rt,pixelStorei:ut,getParameter:nt,updateUBOMapping:tt,uniformBlockBinding:ht,texStorage2D:P,texStorage3D:T,texSubImage2D:dt,texSubImage3D:Pe,compressedTexSubImage2D:Ot,compressedTexSubImage3D:zt,scissor:ft,viewport:J,reset:At}}function zM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):no("canvas")}function v(P,T,W){let rt=1,nt=zt(P);if((nt.width>W||nt.height>W)&&(rt=W/Math.max(nt.width,nt.height)),rt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ut=Math.floor(rt*nt.width),ft=Math.floor(rt*nt.height);h===void 0&&(h=g(ut,ft));let J=T?g(ut,ft):h;return J.width=ut,J.height=ft,J.getContext("2d").drawImage(P,0,0,ut,ft),Ft("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ut+"x"+ft+")."),J}else return"data"in P&&Ft("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function b(P){return P.type===Gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,T,W,rt,nt,ut=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ft;rt&&(ft=t.get("EXT_texture_norm16"),ft||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8),W===i.UNSIGNED_SHORT&&ft&&(J=ft.R16_EXT),W===i.SHORT&&ft&&(J=ft.R16_SNORM_EXT)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),T===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8),W===i.UNSIGNED_SHORT&&ft&&(J=ft.RG16_EXT),W===i.SHORT&&ft&&(J=ft.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_SHORT&&ft&&(J=ft.RGB16_EXT),W===i.SHORT&&ft&&(J=ft.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let tt=ut?eo:Jt.getTransfer(nt);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=tt===re?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ft&&(J=ft.RGBA16_EXT),W===i.SHORT&&ft&&(J=ft.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(P,T){let W;return P?T===null||T===ni||T===Ps?W=i.DEPTH24_STENCIL8:T===Gn?W=i.DEPTH32F_STENCIL8:T===br&&(W=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ni||T===Ps?W=i.DEPTH_COMPONENT24:T===Gn?W=i.DEPTH_COMPONENT32F:T===br&&(W=i.DEPTH_COMPONENT16),W}function S(P,T){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Me&&P.minFilter!==Ye?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function I(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),x.register(P,T,T)}function A(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function L(P){C(P.target)}function O(P){N(P.target)}function C(P){P.removeEventListener("dispose",L),A(P),D(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&d.delete(P)}function N(P){P.removeEventListener("dispose",O),A(P),X(P)}function B(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):C(T))}p.clear(),d.clear()}function D(P){let T=n.get(P);if(T.__webglInit===void 0)return;let W=P.source,rt=f.get(W);if(rt){let nt=rt[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&V(P),Object.keys(rt).length===0&&f.delete(W)}n.remove(P)}function V(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let W=P.source,rt=f.get(W);delete rt[T.__cacheKey],o.memory.textures--}function X(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&C(W),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let ut=0;ut<T.__webglFramebuffer[nt].length;ut++)i.deleteFramebuffer(T.__webglFramebuffer[nt][ut]);else i.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)i.deleteFramebuffer(T.__webglFramebuffer[nt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let rt=P.textures;for(let nt=0,ut=rt.length;nt<ut;nt++){let ft=n.get(rt[nt]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(rt[nt])}n.remove(P)}let H=0;function Q(){H=0}function lt(){return H}function st(P){H=P}function Vt(){let P=H;return P>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function j(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function xt(P,T){let W=n.get(P);if(P.isVideoTexture&&Pe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let rt=P.image;if(rt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(W,P,T);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function wt(P,T){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Se(W,P,T);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function Pt(P,T){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Se(W,P,T);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function Mt(P,T){let W=n.get(P);if(P.version>0&&W.__version!==P.version){In(W,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}let Ht={[dr]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},Ae={[Me]:i.NEAREST,[Al]:i.NEAREST_MIPMAP_NEAREST,[Ph]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[um]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},Nt={[pm]:i.NEVER,[Vh]:i.ALWAYS,[mm]:i.LESS,[Uh]:i.LEQUAL,[gm]:i.EQUAL,[zh]:i.GEQUAL,[xm]:i.GREATER,[ym]:i.NOTEQUAL};function ae(P,T){let W=T.magFilter,rt=T.minFilter;if(T.type===Gn&&T.format!==hi&&T.format!==yi&&t.has("OES_texture_float_linear")===!1&&((W!==Me||rt!==Me&&rt!==Al)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Me,rt=rt!==Me&&rt!==Ye&&T.mipmaps.length>0?Al:Me),i.texParameteri(P,i.TEXTURE_WRAP_S,Ht[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ht[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ht[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ae[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ae[rt]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Me||T.minFilter!==Ph&&T.minFilter!==Fi||T.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xe(P,T){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",L),I(T));let rt=T.source,nt=f.get(rt);nt===void 0&&(nt={},f.set(rt,nt));let ut=j(T);if(ut!==P.__cacheKey){nt[ut]===void 0&&(nt[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),nt[ut].usedTimes++;let ft=nt[P.__cacheKey];ft!==void 0&&(nt[P.__cacheKey].usedTimes--,ft.usedTimes===0&&V(T)),P.__cacheKey=ut,P.__webglTexture=nt[ut].texture}return W}function Zt(P,T,W){return Math.floor(Math.floor(P/W)/T)}function Ve(P,T,W,rt){let ut=P.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,rt,T.data);else{ut.sort((At,k)=>At.start-k.start);let ft=0;for(let At=1;At<ut.length;At++){let k=ut[ft],Z=ut[At],ot=k.start+k.count,ct=Zt(Z.start,T.width,4),gt=Zt(k.start,T.width,4);Z.start<=ot+1&&ct===gt&&Zt(Z.start+Z.count-1,T.width,4)===ct?k.count=Math.max(k.count,Z.start+Z.count-k.start):(++ft,ut[ft]=Z)}ut.length=ft+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let At=0,k=ut.length;At<k;At++){let Z=ut[At],ot=Math.floor(Z.start/4),ct=Math.ceil(Z.count/4),gt=ot%T.width,yt=Math.floor(ot/T.width),Bt=ct,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,gt,yt,Bt,at,W,rt,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function Se(P,T,W){let rt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=i.TEXTURE_3D);let nt=xe(P,T),ut=T.source;e.bindTexture(rt,P.__webglTexture,i.TEXTURE0+W);let ft=n.get(ut);if(ut.version!==ft.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let at=Jt.getPrimaries(Jt.workingColorSpace),Wt=T.colorSpace===ri?null:Jt.getPrimaries(T.colorSpace),It=T.colorSpace===ri||at===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let tt=v(T.image,!1,s.maxTextureSize);tt=Ot(T,tt);let ht=r.convert(T.format,T.colorSpace),At=r.convert(T.type),k=M(T.internalFormat,ht,At,T.normalized,T.colorSpace,T.isVideoTexture);ae(rt,T);let Z,ot=T.mipmaps,ct=T.isVideoTexture!==!0,gt=ft.__version===void 0||nt===!0,yt=ut.dataReady,Bt=S(T,tt);if(T.isDepthTexture)k=y(T.format===yi,T.type),gt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,k,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,k,tt.width,tt.height,0,ht,At,null));else if(T.isDataTexture)if(ot.length>0){ct&&gt&&e.texStorage2D(i.TEXTURE_2D,Bt,k,ot[0].width,ot[0].height);for(let at=0,Wt=ot.length;at<Wt;at++)Z=ot[at],ct?yt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Z.width,Z.height,ht,At,Z.data):e.texImage2D(i.TEXTURE_2D,at,k,Z.width,Z.height,0,ht,At,Z.data);T.generateMipmaps=!1}else ct?(gt&&e.texStorage2D(i.TEXTURE_2D,Bt,k,tt.width,tt.height),yt&&Ve(T,tt,ht,At)):e.texImage2D(i.TEXTURE_2D,0,k,tt.width,tt.height,0,ht,At,tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ct&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,k,ot[0].width,ot[0].height,tt.depth);for(let at=0,Wt=ot.length;at<Wt;at++)if(Z=ot[at],T.format!==si)if(ht!==null)if(ct){if(yt)if(T.layerUpdates.size>0){let It=Kh(Z.width,Z.height,T.format,T.type);for(let vt of T.layerUpdates){let qt=Z.data.subarray(vt*It/Z.data.BYTES_PER_ELEMENT,(vt+1)*It/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,vt,Z.width,Z.height,1,ht,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Z.width,Z.height,tt.depth,ht,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,k,Z.width,Z.height,tt.depth,0,Z.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Z.width,Z.height,tt.depth,ht,At,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,k,Z.width,Z.height,tt.depth,0,ht,At,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ct&&gt&&e.texStorage2D(i.TEXTURE_2D,Bt,k,ot[0].width,ot[0].height);for(let at=0,Wt=ot.length;at<Wt;at++)Z=ot[at],T.format!==si?ht!==null?ct?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,at,k,Z.width,Z.height,0,Z.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?yt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Z.width,Z.height,ht,At,Z.data):e.texImage2D(i.TEXTURE_2D,at,k,Z.width,Z.height,0,ht,At,Z.data)}else if(T.isDataArrayTexture)if(ct){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,k,tt.width,tt.height,tt.depth),yt)if(T.layerUpdates.size>0){let at=Kh(tt.width,tt.height,T.format,T.type);for(let Wt of T.layerUpdates){let It=tt.data.subarray(Wt*at/tt.data.BYTES_PER_ELEMENT,(Wt+1)*at/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,tt.width,tt.height,1,ht,At,It)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ht,At,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,tt.width,tt.height,tt.depth,0,ht,At,tt.data);else if(T.isData3DTexture)ct?(gt&&e.texStorage3D(i.TEXTURE_3D,Bt,k,tt.width,tt.height,tt.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ht,At,tt.data)):e.texImage3D(i.TEXTURE_3D,0,k,tt.width,tt.height,tt.depth,0,ht,At,tt.data);else if(T.isFramebufferTexture){if(gt)if(ct)e.texStorage2D(i.TEXTURE_2D,Bt,k,tt.width,tt.height);else{let at=tt.width,Wt=tt.height;for(let It=0;It<Bt;It++)e.texImage2D(i.TEXTURE_2D,It,k,at,Wt,0,ht,At,null),at>>=1,Wt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==at){at.appendChild(tt),d.add(T),at.onpaint=qt=>{let Ee=qt.changedElements;for(let Yn of d)Ee.includes(Yn.image)&&(Yn.needsUpdate=!0)},at.requestPaint();return}let Wt;try{Wt=at.getElementImageDefaultSize(tt)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;at.requestPaint();return}let It=Math.ceil(Wt.width),vt=Math.ceil(Wt.height);if(It===0||vt===0)return;(gt||P.__width!==It||P.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,It,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=It,P.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:It,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ct&&gt){let at=zt(ot[0]);e.texStorage2D(i.TEXTURE_2D,Bt,k,at.width,at.height)}for(let at=0,Wt=ot.length;at<Wt;at++)Z=ot[at],ct?yt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ht,At,Z):e.texImage2D(i.TEXTURE_2D,at,k,ht,At,Z);T.generateMipmaps=!1}else if(ct){if(gt){let at=zt(tt);e.texStorage2D(i.TEXTURE_2D,Bt,k,at.width,at.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,At,tt)}else e.texImage2D(i.TEXTURE_2D,0,k,ht,At,tt);b(T)&&T.mipmapsAutoUpdate===!0&&_(rt),ft.__version=ut.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function In(P,T,W){if(T.image.length!==6)return;let rt=xe(P,T),nt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let ut=n.get(nt);if(nt.version!==ut.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);let ft=Jt.getPrimaries(Jt.workingColorSpace),J=T.colorSpace===ri?null:Jt.getPrimaries(T.colorSpace),tt=T.colorSpace===ri||ft===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ht=T.isCompressedTexture||T.image[0].isCompressedTexture,At=T.image[0]&&T.image[0].isDataTexture,k=[];for(let vt=0;vt<6;vt++)!ht&&!At?k[vt]=v(T.image[vt],!0,s.maxCubemapSize):k[vt]=At?T.image[vt].image:T.image[vt],k[vt]=Ot(T,k[vt]);let Z=k[0],ot=r.convert(T.format,T.colorSpace),ct=r.convert(T.type),gt=M(T.internalFormat,ot,ct,T.normalized,T.colorSpace),yt=T.isVideoTexture!==!0,Bt=ut.__version===void 0||rt===!0,at=nt.dataReady,Wt=S(T,Z);ae(i.TEXTURE_CUBE_MAP,T);let It;if(T.isDepthTexture){if(gt=y(T.format===yi,T.type),Bt)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,Z.width,Z.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,Z.width,Z.height,0,ot,ct,null)}else if(ht){yt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,gt,Z.width,Z.height);for(let vt=0;vt<6;vt++){It=k[vt].mipmaps;for(let qt=0;qt<It.length;qt++){let Ee=It[qt];T.format!==si?ot!==null?yt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,0,0,Ee.width,Ee.height,ot,Ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,gt,Ee.width,Ee.height,0,Ee.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,0,0,Ee.width,Ee.height,ot,ct,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt,gt,Ee.width,Ee.height,0,ot,ct,Ee.data)}}}else{if(It=T.mipmaps,yt&&Bt){It.length>0&&Wt++;let vt=zt(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,gt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(At){yt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,k[vt].width,k[vt].height,ot,ct,k[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,k[vt].width,k[vt].height,0,ot,ct,k[vt].data);for(let qt=0;qt<It.length;qt++){let Yn=It[qt].image[vt].image;yt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,0,0,Yn.width,Yn.height,ot,ct,Yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,gt,Yn.width,Yn.height,0,ot,ct,Yn.data)}}else{yt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ot,ct,k[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,ot,ct,k[vt]);for(let qt=0;qt<It.length;qt++){let Ee=It[qt];yt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,0,0,ot,ct,Ee.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,qt+1,gt,ot,ct,Ee.image[vt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ut.__version=nt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ye(P,T,W,rt,nt,ut){let ft=r.convert(W.format,W.colorSpace),J=r.convert(W.type),tt=M(W.internalFormat,ft,J,W.normalized,W.colorSpace),ht=n.get(T),At=n.get(W);if(At.__renderTarget=T,!ht.__hasExternalTextures){let k=Math.max(1,T.width>>ut),Z=Math.max(1,T.height>>ut);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,ut,tt,k,Z,T.depth,0,ft,J,null):e.texImage2D(nt,ut,tt,k,Z,0,ft,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),dt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,nt,At.__webglTexture,0,_e(T)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,nt,At.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xn(P,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let rt=T.depthTexture,nt=rt&&rt.isDepthTexture?rt.type:null,ut=y(T.stencilBuffer,nt),ft=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(T),ut,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(T),ut,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ut,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,P)}else{let rt=T.textures;for(let nt=0;nt<rt.length;nt++){let ut=rt[nt],ft=r.convert(ut.format,ut.colorSpace),J=r.convert(ut.type),tt=M(ut.internalFormat,ft,J,ut.normalized,ut.colorSpace);dt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(T),tt,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(T),tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,tt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(P,T,W){let rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(T.depthTexture);nt.__renderTarget=T;let ut=rt?T.depthTexture.image[0]:T.depthTexture.image;(!nt.__webglTexture||ut.width!==T.width||ut.height!==T.height)&&(ut.width=T.width,ut.height=T.height,T.depthTexture.needsUpdate=!0),rt?Mt(T.depthTexture,0):xt(T.depthTexture,0);let ft=nt.__webglTexture,J=_e(T),tt=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ht=T.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===hi)dt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,tt,ft,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ht,tt,ft,0);else if(T.depthTexture.format===yi)dt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,tt,ft,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ht,tt,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mn(P){let T=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let rt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",nt)};rt.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=rt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let rt=0;rt<6;rt++)Ge(T.__webglFramebuffer[rt],P,rt);else P.texture.mipmaps.length>0?Ge(T.__webglFramebuffer[0],P,0):Ge(T.__webglFramebuffer,P,0);else if(W){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=i.createRenderbuffer(),Xn(T.__webglDepthbuffer[rt],P,!1);else{let nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ut)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Xn(T.__webglDepthbuffer,P,!1);else{let nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(P,T,W){let rt=n.get(P);T!==void 0&&ye(rt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Mn(P)}function Ln(P){let T=P.texture,W=n.get(P),rt=n.get(T);P.addEventListener("dispose",O),I(P);let nt=P.textures,ut=P.isWebGLCubeRenderTarget===!0,ft=nt.length>1;if(ft||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=T.version,o.memory.textures++),ut){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let tt=0;tt<T.mipmaps.length;tt++)W.__webglFramebuffer[J][tt]=i.createFramebuffer()}else W.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)W.__webglFramebuffer[J]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ft)for(let J=0,tt=nt.length;J<tt;J++){let ht=n.get(nt[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&dt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<nt.length;J++){let tt=nt[J];W.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let ht=r.convert(tt.format,tt.colorSpace),At=r.convert(tt.type),k=M(tt.internalFormat,ht,At,tt.normalized,tt.colorSpace,P.isXRRenderTarget===!0),Z=_e(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,k,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,W.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Xn(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),ae(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)ye(W.__webglFramebuffer[J][tt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,tt);else ye(W.__webglFramebuffer[J],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let J=0,tt=nt.length;J<tt;J++){let ht=nt[J],At=n.get(ht),k=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,At.__webglTexture),ae(k,ht),ye(W.__webglFramebuffer,P,ht,i.COLOR_ATTACHMENT0+J,k,0),b(ht)&&_(k)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,rt.__webglTexture),ae(J,T),T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)ye(W.__webglFramebuffer[tt],P,T,i.COLOR_ATTACHMENT0,J,tt);else ye(W.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,J,0);b(T)?_(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Mn(P)}function z(P){let T=P.textures;for(let W=0,rt=T.length;W<rt;W++){let nt=T[W];if(b(nt)&&nt.mipmapsAutoUpdate===!0){let ut=w(P),ft=n.get(nt).__webglTexture;e.bindTexture(ut,ft),_(ut),e.unbindTexture()}}}let Nn=[];function ve(P){if(P.samples>0){if(dt(P)===!1){let T=P.textures,W=P.width,rt=P.height,nt=i.COLOR_BUFFER_BIT,ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(P),J=T.length>1;if(J)for(let ht=0;ht<T.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<T.length;ht++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let At=n.get(T[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,W,rt,0,0,W,rt,nt,i.NEAREST),l===!0&&(Nn.length=0,Nn.push(i.COLOR_ATTACHMENT0+ht),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Nn.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<T.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let At=n.get(T[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function _e(P){return Math.min(s.maxSamples,P.samples)}function dt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Pe(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Ot(P,T){let W=P.colorSpace,rt=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==to&&W!==ri&&(Jt.getTransfer(W)===re?(rt!==si||nt!==gn)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",W)),T}function zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=Q,this.getTextureUnits=lt,this.setTextureUnits=st,this.setTexture2D=xt,this.setTexture2DArray=wt,this.setTexture3D=Pt,this.setTextureCube=Mt,this.rebindTextures=Pn,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Mn,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=dt,this.dispose=B}function VM(i,t){function e(n,s=ri){let r,o=Jt.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lh)return i.BYTE;if(n===Nh)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===El)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===Dh)return i.ALPHA;if(n===kh)return i.RGB;if(n===si)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Fh)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Ll)return i.RGBA_INTEGER;if(n===Po||n===Lo||n===No||n===Oo)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nl||n===Ol||n===Bl||n===Dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Fl||n===Ul||n===zl||n===Vl||n===Bo||n===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Fl)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zl)return r.COMPRESSED_R11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bo)return r.COMPRESSED_RG11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hl||n===Wl||n===ql||n===Xl||n===Yl||n===Kl||n===$l||n===Zl||n===jl||n===Jl||n===Ql||n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===ac||n===Do||n===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var GM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HM=`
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

}`,sd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:GM,fragmentShader:HM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rd=class extends di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new sd,g={},v=e.getContextAttributes(),b=null,_=null,w=[],M=[],y=new Gt,S=null,I=null,A=new en;A.viewport=new ie;let L=new en;L.viewport=new ie;let O=[A,L],C=new Tl,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let xt=w[j];return xt===void 0&&(xt=new xr,w[j]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(j){let xt=w[j];return xt===void 0&&(xt=new xr,w[j]=xt),xt.getGripSpace()},this.getHand=function(j){let xt=w[j];return xt===void 0&&(xt=new xr,w[j]=xt),xt.getHandSpace()};function D(j){let xt=M.indexOf(j.inputSource);if(xt===-1)return;let wt=w[xt];wt!==void 0&&(wt.update(j.inputSource,j.frame,c||o),wt.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",X);for(let j=0;j<w.length;j++){let xt=M[j];xt!==null&&(M[j]=null,w[j].disconnect(xt))}N=null,B=null,m.reset();for(let j in g)delete g[j];if(t.setRenderTarget(b),f=null,h=null,d=null,s=null,_=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Pt=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?yi:hi,Pt=v.stencil?Ps:ni);let Ht={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ht),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new Tn(h.textureWidth,h.textureHeight,{format:si,type:gn,depthTexture:new Di(h.textureWidth,h.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Tn(f.framebufferWidth,f.framebufferHeight,{format:si,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(j){for(let xt=0;xt<j.removed.length;xt++){let wt=j.removed[xt],Pt=M.indexOf(wt);Pt>=0&&(M[Pt]=null,w[Pt].disconnect(wt))}for(let xt=0;xt<j.added.length;xt++){let wt=j.added[xt],Pt=M.indexOf(wt);if(Pt===-1){for(let Ht=0;Ht<w.length;Ht++)if(Ht>=M.length){M.push(wt),Pt=Ht;break}else if(M[Ht]===null){M[Ht]=wt,Pt=Ht;break}if(Pt===-1)break}let Mt=w[Pt];Mt&&Mt.connect(wt)}}function H(j,xt){xt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(xt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let xt=j.near,wt=j.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),C.near=L.near=A.near=xt,C.far=L.far=A.far=wt,(N!==C.near||B!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,B=C.far),C.layers.mask=j.layers.mask|6,A.layers.mask=C.layers.mask&-5,L.layers.mask=C.layers.mask&-3;let Pt=j.parent,Mt=C.cameras;H(C,Pt);for(let Ht=0;Ht<Mt.length;Ht++)H(Mt[Ht],Pt);C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),Q(j,C,Pt)};function Q(j,xt,wt){wt===null?j.matrix.copy(xt.matrixWorld):(j.matrix.copy(wt.matrixWorld),j.matrix.invert(),j.matrix.multiply(xt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(xt.projectionMatrix),j.projectionMatrixInverse.copy(xt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ol*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(j){return g[j]};let lt=null;function st(j,xt){if(u=xt.getViewerPose(c||o),p=xt,u!==null){let wt=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Pt=!1;wt.length!==C.cameras.length&&(C.cameras.length=0,Pt=!0);for(let Nt=0;Nt<wt.length;Nt++){let ae=wt[Nt],xe=null;if(f!==null)xe=f.getViewport(ae);else{let Ve=d.getViewSubImage(h,ae);xe=Ve.viewport,Nt===0&&(t.setRenderTargetTextures(_,Ve.colorTexture,Ve.depthStencilTexture),t.setRenderTarget(_))}let Zt=O[Nt];Zt===void 0&&(Zt=new en,Zt.layers.enable(Nt),Zt.viewport=new ie,O[Nt]=Zt),Zt.matrix.fromArray(ae.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(ae.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(xe.x,xe.y,xe.width,xe.height),Nt===0&&(C.matrix.copy(Zt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Pt===!0&&C.cameras.push(Zt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Nt=d.getDepthInformation(wt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Nt=0;Nt<wt.length;Nt++){let ae=wt[Nt].camera;if(ae){let xe=g[ae];xe||(xe=new po,g[ae]=xe);let Zt=d.getCameraImage(ae);xe.sourceTexture=Zt}}}}for(let wt=0;wt<w.length;wt++){let Pt=M[wt],Mt=w[wt];Pt!==null&&Mt!==void 0&&Mt.update(Pt,xt,c||o)}lt&&lt(j,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),p=null}let Vt=new $m;Vt.setAnimationLoop(st),this.setAnimationLoop=function(j){lt=j},this.dispose=function(){}}},WM=new te,rg=new Ut;rg.set(-1,0,0,0,1,0,0,0,1);function qM(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,qh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,b,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ke&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ke&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,_=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(WM.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ke&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function XM(i,t,e,n){let s={},r={};function o(v,b){let _=b.program;n.uniformBlockBinding(v,_,s[v.id])}function a(v,b){let _=s[v.id];_===void 0&&(p(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",m));let w=b.program;n.updateUBOMapping(v,w);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let b=i.createBuffer(),_=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,y=_.length;M<y;M++){let S=_[M];if(Array.isArray(S))for(let I=0,A=S.length;I<A;I++)u(S[I],M,I,w);else u(S,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,b,_,w){if(h(v,b,_,w)===!0){let M=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let I=0;I<y.length;I++){let A=y[I],L=x(A,!0);d(A,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function d(v,b,_){typeof v=="number"||typeof v=="boolean"?b[_]=v:v.isMatrix3?(b[_]=v.elements[0],b[_+1]=v.elements[1],b[_+2]=v.elements[2],b[_+3]=0,b[_+4]=v.elements[3],b[_+5]=v.elements[4],b[_+6]=v.elements[5],b[_+7]=0,b[_+8]=v.elements[6],b[_+9]=v.elements[7],b[_+10]=v.elements[8],b[_+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-_),_):v.toArray(b,_)}function h(v,b,_,w){let M=v.value,y=b+"_"+_;if(Array.isArray(M)){w[y]===void 0&&(w[y]=[]);let S=w[y],I=!1;for(let A=0;A<M.length;A++)f(M[A],S,A)===!0&&(I=!0);return I}return f(M,w,y)}function f(v,b,_){if(b[_]===void 0)return typeof v=="number"||typeof v=="boolean"?b[_]=v:ArrayBuffer.isView(v)?b[_]=v.slice():b[_]=v.clone(),!0;{let w=b[_];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return b[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let b=v.uniforms,_=0,w=16;for(let y=0,S=b.length;y<S;y++){let I=Array.isArray(b[y])?b[y]:[b[y]];for(let A=0,L=I.length;A<L;A++){let O=I[A],C=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(b[y])||Array.isArray(O.value),B=_;for(let V=0,X=C.length;V<X;V++){let H=C[V],Q=x(H,N),lt=_%w,st=lt%Q.boundary,Vt=lt+st;_+=st,Vt!==0&&w-Vt<Q.storage&&(_+=w-Vt),V===0&&(B=_),_+=Q.storage}let D=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new D((_-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}let M=_%w;return M>0&&(_+=w-M),v.__size=_,v.__cache={},this}function x(v,b){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let b=v.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var YM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function KM(){return vi===null&&(vi=new cl(YM,16,16,ls,ii),vi.name="DFG_LUT",vi.minFilter=Ye,vi.magFilter=Ye,vi.wrapS=ui,vi.wrapT=ui,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var mc=class{constructor(t={}){let{canvas:e=_m(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Ll,Pl,Il]),g=new Set([gn,ni,br,Ps,Rl,Cl]),v=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,y=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,O=null,C=null,N=null,B=null;this._outputColorSpace=qe;let D=0,V=0,X=null,H=-1,Q=null,lt=new ie,st=new ie,Vt=null,j=new St(0),xt=0,wt=e.width,Pt=e.height,Mt=1,Ht=null,Ae=null,Nt=new ie(0,0,wt,Pt),ae=new ie(0,0,wt,Pt),xe=!1,Zt=new ns,Ve=new ul,Se=!1,In=!1,ye=new te,Xn=new F,Ge=new ie,Mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pn=!1;function Ln(){return X===null?Mt:1}let z=n;function Nn(E,U){return e.getContext(E,U)}let ve,_e,dt,Pe,Ot,zt,P,T,W,rt,nt,ut,ft,J,tt,ht,At,k,Z,ot,ct,gt,yt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",vt,!1),z===null){let U="webgl2";if(z=Nn(U,E),z===null)throw Nn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(E){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Dt("WebGLRenderer: "+E.message),E}function Bt(){ve=new r1(z),ve.init(),ct=new VM(z,ve),_e=new K_(z,ve,t,ct),dt=new UM(z,ve),_e.reversedDepthBuffer&&h&&dt.buffers.depth.setReversed(!0),C=z.createFramebuffer(),N=z.createFramebuffer(),B=z.createFramebuffer(),Pe=new l1(z),Ot=new TM,zt=new zM(z,ve,dt,Ot,_e,ct,Pe),P=new s1(A),T=new ay(z),gt=new X_(z,T),W=new o1(z,T,Pe,gt),rt=new u1(z,W,T,gt,Pe),k=new c1(z,_e,zt),tt=new $_(Ot),nt=new wM(A,P,ve,_e,gt,tt),ut=new qM(A,Ot),ft=new EM,J=new NM(ve),At=new q_(A,P,dt,rt,p,l),ht=new FM(A,rt,_e),yt=new XM(z,Pe,_e,dt),Z=new Y_(z,ve,Pe),ot=new a1(z,ve,Pe),Pe.programs=nt.programs,A.capabilities=_e,A.extensions=ve,A.properties=Ot,A.renderLists=ft,A.shadowMap=ht,A.state=dt,A.info=Pe}x!==gn&&(I=new d1(x,e.width,e.height,a,s,r));let at=new rd(A,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=ve.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ve.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(E){E===void 0||E===Mt||(Mt=E,this.setSize(wt,Pt,!1))},this.getSize=function(E){return E.set(wt,Pt)},this.setSize=function(E,U,K=!0){if(at.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,Pt=U,e.width=Math.floor(E*Mt),e.height=Math.floor(U*Mt),K===!0&&(e.style.width=E+"px",e.style.height=U+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(wt*Mt,Pt*Mt).floor()},this.setDrawingBufferSize=function(E,U,K){wt=E,Pt=U,Mt=K,e.width=Math.floor(E*K),e.height=Math.floor(U*K),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===gn){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(lt)},this.getViewport=function(E){return E.copy(Nt)},this.setViewport=function(E,U,K,q){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,U,K,q),dt.viewport(lt.copy(Nt).multiplyScalar(Ln()).round())},this.getScissor=function(E){return E.copy(ae)},this.setScissor=function(E,U,K,q){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,U,K,q),dt.scissor(st.copy(ae).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(E){dt.setScissorTest(xe=E)},this.setOpaqueSort=function(E){Ht=E},this.setTransparentSort=function(E){Ae=E},this.getClearColor=function(E){return E.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,K=!0){let q=0;if(E){let Y=!1;if(X!==null){let pt=X.texture.format;Y=m.has(pt)}if(Y){let pt=X.texture.type,Et=g.has(pt),mt=At.getClearColor(),bt=At.getClearAlpha(),Lt=mt.r,kt=mt.g,jt=mt.b;Et?(v[0]=Lt,v[1]=kt,v[2]=jt,v[3]=bt,z.clearBufferuiv(z.COLOR,0,v)):(b[0]=Lt,b[1]=kt,b[2]=jt,b[3]=bt,z.clearBufferiv(z.COLOR,0,b))}else q|=z.COLOR_BUFFER_BIT}U&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),I!==null&&I.dispose(),At.dispose(),ft.dispose(),J.dispose(),zt.dispose(),Ot.dispose(),P.dispose(),rt.dispose(),W.dispose(),gt.dispose(),yt.dispose(),nt.dispose(),at.dispose(),at.removeEventListener("sessionstart",rf),at.removeEventListener("sessionend",of),ps.stop()};function Wt(E){E.preventDefault(),Hh("WebGLRenderer: Context Lost."),L=!0}function It(){Hh("WebGLRenderer: Context Restored."),L=!1;let E=Pe.autoReset,U=ht.enabled,K=ht.autoUpdate,q=ht.needsUpdate,Y=ht.type;Bt(),Pe.autoReset=E,ht.enabled=U,ht.autoUpdate=K,ht.needsUpdate=q,ht.type=Y}function vt(E){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function qt(E){let U=E.target;U.removeEventListener("dispose",qt),Ee(U)}function Ee(E){Yn(E),Ot.remove(E)}function Yn(E){let U=Ot.get(E).programs;U!==void 0&&(U.forEach(function(K){nt.releaseProgram(K)}),(E.isShaderMaterial||E.isNodeMaterial)&&nt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,K,q,Y,pt){U===null&&(U=Mn);let Et=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,mt=f0(E,U,K,q,Y);dt.setMaterial(q,Et);let bt=K.index,Lt=1;if(q.wireframe===!0){if(bt=W.getWireframeAttribute(K),bt===void 0)return;Lt=2}let kt=K.drawRange,jt=K.attributes.position,Ct=kt.start*Lt,Kt=(kt.start+kt.count)*Lt;pt!==null&&(Ct=Math.max(Ct,pt.start*Lt),Kt=Math.min(Kt,(pt.start+pt.count)*Lt)),bt!==null?(Ct=Math.max(Ct,0),Kt=Math.min(Kt,bt.count)):jt!=null&&(Ct=Math.max(Ct,0),Kt=Math.min(Kt,jt.count));let we=Kt-Ct;if(we<0||we===1/0)return;gt.setup(Y,q,mt,K,bt);let de,he=Z;if(bt!==null&&(de=T.get(bt),he=ot,he.setIndex(de)),Y.isMesh)q.wireframe===!0?(dt.setLineWidth(q.wireframeLinewidth*Ln()),he.setMode(z.LINES)):he.setMode(z.TRIANGLES);else if(Y.isLine){let Ze=q.linewidth;Ze===void 0&&(Ze=1),dt.setLineWidth(Ze*Ln()),Y.isLineSegments?he.setMode(z.LINES):Y.isLineLoop?he.setMode(z.LINE_LOOP):he.setMode(z.LINE_STRIP)}else Y.isPoints?he.setMode(z.POINTS):Y.isSprite&&he.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))he.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Ze=Y._multiDrawStarts,Rt=Y._multiDrawCounts,on=Y._multiDrawCount,se=bt?T.get(bt).bytesPerElement:1,ms=Ot.get(q).currentProgram.getUniforms();for(let je=0;je<on;je++)ms.setValue(z,"_gl_DrawID",je),he.render(Ze[je]/se,Rt[je])}else if(Y.isInstancedMesh)he.renderInstances(Ct,we,Y.count);else if(K.isInstancedBufferGeometry){let Ze=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Rt=Math.min(K.instanceCount,Ze);he.renderInstances(Ct,we,Rt)}else he.render(Ct,we)};function sf(E,U,K,q){O!==null&&E.isNodeMaterial&&O.setObject(q,E),Se===!0&&tt.setState(E,K,!1),E.transparent===!0&&E.side===Ie&&E.forceSinglePass===!1?(E.side=Ke,E.needsUpdate=!0,Vr(E,U,q),E.side=gi,E.needsUpdate=!0,Vr(E,U,q),E.side=Ie):Vr(E,U,q)}this.compile=function(E,U,K=null){K===null&&(K=E),O!==null&&O.renderStart(E,U,K),M=J.get(K),M.init(U),S.push(M),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),E!==K&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),In=this.localClippingEnabled,Se=tt.init(this.clippingPlanes,In),Se===!0&&tt.setGlobalState(this.clippingPlanes,U),O!==null&&ht.render(M.state.shadowsArray,K,U);let q=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let pt=Y.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){let mt=pt[Et];sf(mt,K,U,Y),q.add(mt)}else sf(pt,K,U,Y),q.add(pt)}),M=S.pop(),O!==null&&O.renderEnd(),q},this.compileAsync=function(E,U,K=null){let q=this.compile(E,U,K);return new Promise(Y=>{function pt(){if(q.forEach(function(Et){let bt=Ot.get(Et).currentProgram;(bt===void 0||bt.isReady())&&q.delete(Et)}),q.size===0){Y(E);return}setTimeout(pt,10)}ve.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let jc=null;function h0(E){jc&&jc(E)}function rf(){ps.stop()}function of(){ps.start()}let ps=new $m;ps.setAnimationLoop(h0),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(E){jc=E,at.setAnimationLoop(E),E===null?ps.stop():ps.start()},at.addEventListener("sessionstart",rf),at.addEventListener("sessionend",of),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(E,U);let K=at.enabled===!0&&at.isPresenting===!0,q=I!==null&&(X===null||K)&&I.begin(A,X);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(U),U=at.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,U,X),M=J.get(E,S.length),M.init(U),M.state.textureUnits=zt.getTextureUnits(),S.push(M),ye.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ve.setFromArrayCamera(U):Zt.setFromProjectionMatrix(ye,kn,U.reversedDepth),In=this.localClippingEnabled,Se=tt.init(this.clippingPlanes,In),w=ft.get(E,y.length),w.init(),y.push(w),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Et=A.xr.getDepthSensingMesh();Et!==null&&Jc(Et,U,-1/0,A.sortObjects)}Jc(E,U,0,A.sortObjects),w.finish(),O!==null&&O.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(Ht,Ae),Pn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Pn&&At.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Se===!0&&tt.beginShadows();let Y=M.state.shadowsArray;if(ht.render(Y,E,U),Se===!0&&tt.endShadows(),(q&&I.hasRenderPass())===!1){let Et=w.opaque,mt=w.transmissive;if(M.setupLights(),U.isArrayCamera){let bt=U.cameras;if(mt.length>0)for(let Lt=0,kt=bt.length;Lt<kt;Lt++){let jt=bt[Lt];lf(Et,mt,E,jt)}Pn&&At.render(E);for(let Lt=0,kt=bt.length;Lt<kt;Lt++){let jt=bt[Lt];af(w,E,jt,jt.viewport)}}else mt.length>0&&lf(Et,mt,E,U),Pn&&At.render(E),af(w,E,U)}X!==null&&V===0&&(zt.updateMultisampleRenderTarget(X),zt.updateRenderTargetMipmap(X)),q&&I.end(A),E.isScene===!0&&E.onAfterRender(A,E,U),gt.resetDefaultState(),H=-1,Q=null,S.pop(),S.length>0?(M=S[S.length-1],zt.setTextureUnits(M.state.textureUnits),Se===!0&&tt.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,O!==null&&O.renderEnd()};function Jc(E,U,K,q){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Et=U.isArrayCamera?Ve:Zt;if(!E.frustumCulled||E.intersectsFrustum(Et)){q&&Ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ye);let mt=rt.update(E),bt=E.material;bt.visible&&w.push(E,mt,bt,K,Ge.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let Et=U.isArrayCamera?Ve:Zt;if(!E.frustumCulled||E.intersectsFrustum(Et)){let mt=rt.update(E),bt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ge.copy(E.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ge.copy(mt.boundingSphere.center)),Ge.applyMatrix4(E.matrixWorld).applyMatrix4(ye)),Array.isArray(bt)){let Lt=mt.groups;for(let kt=0,jt=Lt.length;kt<jt;kt++){let Ct=Lt[kt],Kt=bt[Ct.materialIndex];Kt&&Kt.visible&&w.push(E,mt,Kt,K,Ge.z,Ct,U)}}else bt.visible&&w.push(E,mt,bt,K,Ge.z,null,U)}}}let pt=E.children;for(let Et=0,mt=pt.length;Et<mt;Et++)Jc(pt[Et],U,K,q)}function af(E,U,K,q){let{opaque:Y,transmissive:pt,transparent:Et}=E;M.setupLightsView(K),Se===!0&&tt.setGlobalState(A.clippingPlanes,K),q&&dt.viewport(lt.copy(q)),Y.length>0&&ca(Y,U,K),pt.length>0&&ca(pt,U,K),Et.length>0&&ca(Et,U,K),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function lf(E,U,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let Ct=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new Tn(1,1,{generateMipmaps:!0,type:Ct?ii:gn,minFilter:Fi,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let pt=M.state.transmissionRenderTarget[q.id],Et=q.viewport||lt;pt.setSize(Et.z*A.transmissionResolutionScale,Et.w*A.transmissionResolutionScale);let mt=A.getRenderTarget(),bt=A.getActiveCubeFace(),Lt=A.getActiveMipmapLevel();A.setRenderTarget(pt),A.getClearColor(j),xt=A.getClearAlpha(),xt<1&&A.setClearColor(16777215,.5),A.clear(),Pn&&At.render(K);let kt=A.toneMapping;A.toneMapping=xi;let jt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),Se===!0&&tt.setGlobalState(A.clippingPlanes,q),ca(E,K,q),zt.updateMultisampleRenderTarget(pt),zt.updateRenderTargetMipmap(pt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Kt=0,we=U.length;Kt<we;Kt++){let de=U[Kt],{object:he,geometry:Ze,material:Rt,group:on}=de;if(Rt.side===Ie&&he.layers.test(q.layers)){let se=Rt.side;Rt.side=Ke,Rt.needsUpdate=!0,cf(he,K,q,Ze,Rt,on),Rt.side=se,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(zt.updateMultisampleRenderTarget(pt),zt.updateRenderTargetMipmap(pt))}A.setRenderTarget(mt,bt,Lt),A.setClearColor(j,xt),jt!==void 0&&(q.viewport=jt),A.toneMapping=kt}function ca(E,U,K){let q=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,pt=E.length;Y<pt;Y++){let Et=E[Y],{object:mt,geometry:bt,group:Lt}=Et,kt=Et.material;kt.allowOverride===!0&&q!==null&&(kt=q),mt.layers.test(K.layers)&&cf(mt,U,K,bt,kt,Lt)}}function cf(E,U,K,q,Y,pt){O!==null&&Y.isNodeMaterial&&O.setObject(E,Y),E.onBeforeRender(A,U,K,q,Y,pt),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(A,U,K,q,E,pt),Y.transparent===!0&&Y.side===Ie&&Y.forceSinglePass===!1?(Y.side=Ke,Y.needsUpdate=!0,A.renderBufferDirect(K,U,q,Y,E,pt),Y.side=gi,Y.needsUpdate=!0,A.renderBufferDirect(K,U,q,Y,E,pt),Y.side=Ie):A.renderBufferDirect(K,U,q,Y,E,pt),E.onAfterRender(A,U,K,q,Y,pt)}function uf(E){let U=0;for(let K of E)K.texture!==null&&U++;return U}function Vr(E,U,K){U.isScene!==!0&&(U=Mn);let q=Ot.get(E),Y=M.state.lights,pt=M.state.shadowsArray,Et=Y.state.version,mt=nt.getParameters(E,Y.state,pt,U,K,M.state.lightProbeGridArray),bt=nt.getProgramCacheKey(mt),Lt=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let kt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=P.get(E.envMap||q.environment,kt),q.envMapRotation=q.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Lt===void 0&&(E.addEventListener("dispose",qt),Lt=new Map,q.programs=Lt,q.programVariants=new Map);let jt=Lt.get(bt);if(jt!==void 0){if(q.currentProgram===jt&&q.lightsStateVersion===Et)return df(E,mt),jt}else mt.uniforms=nt.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,K,mt),E.onBeforeCompile(mt,A),jt=nt.acquireProgram(mt,bt),Lt.set(bt,jt),q.uniforms=mt.uniforms;let Ct=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=tt.uniform),df(E,mt),q.needsLights=m0(E),q.lightsStateVersion=Et,q.needsLights&&(Ct.ambientLightColor.value=Y.state.ambient,Ct.sunLights.value=Y.state.sun,Ct.sunLightShadows.value=Y.state.sunShadow,Ct.directionalLights.value=Y.state.directional,Ct.directionalLightShadows.value=Y.state.directionalShadow,Ct.spotLights.value=Y.state.spot,Ct.spotLightShadows.value=Y.state.spotShadow,Ct.rectAreaLights.value=Y.state.rectArea,Ct.ltc_1.value=Y.state.rectAreaLTC1,Ct.ltc_2.value=Y.state.rectAreaLTC2,Ct.pointLights.value=Y.state.point,Ct.pointLightShadows.value=Y.state.pointShadow,Ct.hemisphereLights.value=Y.state.hemi,Ct.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ct.sunShadowCascade.value=Y.state.sunShadowCascade,Ct.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ct.spotLightMatrix.value=Y.state.spotLightMatrix,Ct.spotLightMap.value=Y.state.spotLightMap,Ct.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=uf(M.state.lightProbeGridArray),q.currentProgram=jt,q.uniformsList=null,jt}function d0(E,U,K,q,Y){let pt=Ot.get(E),Et=pt.currentProgram.id+","+q+","+Y,mt=pt.programVariants.get(Et);return mt===void 0?(mt=Vr(E,U,K),pt.programVariants.set(Et,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=q,pt.toneMapping=Y),mt}function hf(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Sr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function df(E,U){let K=Ot.get(E);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function f0(E,U,K,q,Y){U.isScene!==!0&&(U=Mn),zt.resetTextureUnits();let pt=U.fog,Et=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,mt=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Jt.workingColorSpace,bt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Lt=P.get(q.envMap||Et,bt),kt=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,jt=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ct=!!K.morphAttributes.position,Kt=!!K.morphAttributes.normal,we=!!K.morphAttributes.color,de=xi;q.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(de=A.toneMapping);let he=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ze=he!==void 0?he.length:0,Rt=Ot.get(q),on=M.state.lights;if(Se===!0&&(In===!0||E!==Q)){let pe=E===Q&&q.id===H;tt.setState(q,E,pe)}let se=!1,ms=!1;q.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==on.state.version||Y.isBatchedMesh&&Rt.batching===!1||!Y.isBatchedMesh&&Rt.batching===!0||Y.isBatchedMesh&&Rt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Rt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Rt.instancing===!1||!Y.isInstancedMesh&&Rt.instancing===!0||Y.isSkinnedMesh&&Rt.skinning===!1||!Y.isSkinnedMesh&&Rt.skinning===!0||Y.isInstancedMesh&&Rt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Rt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Rt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Rt.instancingMorph===!1&&Y.morphTexture!==null||Rt.envMap!==Lt||q.fog===!0&&Rt.fog!==pt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==tt.numPlanes||Rt.numIntersection!==tt.numIntersection)||Rt.vertexAlphas!==kt||Rt.vertexTangents!==jt||Rt.morphTargets!==Ct||Rt.morphNormals!==Kt||Rt.morphColors!==we||Rt.morphTargetsCount!==Ze||Rt.numLightProbeGrids!==uf(M.state.lightProbeGridArray)?se=!0:(Rt.outputColorSpace!==mt||Rt.toneMapping!==de)&&(ms=!0):(se=!0,Rt.__version=q.version);let je=Rt.currentProgram;(se===!0||ms===!0)&&(je=ms===!0?d0(q,U,Y,mt,de):Vr(q,U,Y),O&&q.isNodeMaterial&&O.onUpdateProgram(q,je,Rt));let ua=!1,Yi=!1,gs=!1,ne=je.getUniforms(),Fe=Rt.uniforms;if(dt.useProgram(je.program)&&(ua=!0,Yi=!0,gs=!0),q.id!==H&&(H=q.id,Yi=!0),ua||Q!==E){dt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ne.setValue(z,"projectionMatrix",E.projectionMatrix),ne.setValue(z,"viewMatrix",E.matrixWorldInverse);let Le=ne.map.cameraPosition;Le!==void 0&&Le.setValue(z,Xn.setFromMatrixPosition(E.matrixWorld)),_e.logarithmicDepthBuffer&&ne.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ne.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,Yi=!0,gs=!0)}if(Rt.needsLights&&(on.state.sunShadowMap.length>0&&ne.setValue(z,"sunShadowMap",on.state.sunShadowMap,zt),on.state.directionalShadowMap.length>0&&ne.setValue(z,"directionalShadowMap",on.state.directionalShadowMap,zt),on.state.spotShadowMap.length>0&&ne.setValue(z,"spotShadowMap",on.state.spotShadowMap,zt),on.state.pointShadowMap.length>0&&ne.setValue(z,"pointShadowMap",on.state.pointShadowMap,zt)),Y.isSkinnedMesh){ne.setOptional(z,Y,"bindMatrix"),ne.setOptional(z,Y,"bindMatrixInverse");let pe=Y.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),ne.setValue(z,"boneTexture",pe.boneTexture,zt))}Y.isBatchedMesh&&(ne.setOptional(z,Y,"batchingTexture"),ne.setValue(z,"batchingTexture",Y._matricesTexture,zt),ne.setOptional(z,Y,"batchingIdTexture"),ne.setValue(z,"batchingIdTexture",Y._indirectTexture,zt),ne.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ne.setValue(z,"batchingColorTexture",Y._colorsTexture,zt));let Kn=K.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&k.update(Y,K,je),(Yi||Rt.receiveShadow!==Y.receiveShadow)&&(Rt.receiveShadow=Y.receiveShadow,ne.setValue(z,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(Fe.envMapIntensity.value=U.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=KM()),Yi){if(ne.setValue(z,"toneMappingExposure",A.toneMappingExposure),Rt.needsLights&&p0(Fe,gs),pt&&q.fog===!0&&ut.refreshFogUniforms(Fe,pt),ut.refreshMaterialUniforms(Fe,q,Mt,Pt,M.state.transmissionRenderTarget[E.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let pe=_,Le=0;for(let ai of M.state.lightProbeGridArray)ai.texture!==null&&(pe.textures[Le]=ai.texture,pe.min[Le]=ai.boundingBox.min,pe.max[Le]=ai.boundingBox.max,pe.resolution[Le]=ai.resolution,pe.intensity[Le]=ai.intensity,Le++);for(let ai in pe)pe[ai].length=Le;Fe.probesSH.value=pe.textures,Fe.probesMin.value=pe.min,Fe.probesMax.value=pe.max,Fe.probesResolution.value=pe.resolution,Fe.probesIntensity.value=pe.intensity}Sr.upload(z,hf(Rt),Fe,zt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Sr.upload(z,hf(Rt),Fe,zt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ne.setValue(z,"center",Y.center),ne.setValue(z,"modelViewMatrix",Y.modelViewMatrix),ne.setValue(z,"normalMatrix",Y.normalMatrix),ne.setValue(z,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let pe=q.uniformsGroups;for(let Le=0,ai=pe.length;Le<ai;Le++){let pf=pe[Le];yt.update(pf,je),yt.bind(pf,je)}}return je}function p0(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function m0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(E,U,K){let q=Ot.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ot.get(E.texture).__webglTexture=U,Ot.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let K=Ot.get(E);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,K=0){X=E,D=U,V=K;let q=null,Y=!1,pt=!1;if(E){let mt=Ot.get(E);if(mt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(z.FRAMEBUFFER,mt.__webglFramebuffer),lt.copy(E.viewport),st.copy(E.scissor),Vt=E.scissorTest,dt.viewport(lt),dt.scissor(st),dt.setScissorTest(Vt),H=-1;return}else if(mt.__webglFramebuffer===void 0)zt.setupRenderTarget(E);else if(mt.__hasExternalTextures)zt.rebindTextures(E,Ot.get(E.texture).__webglTexture,Ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let kt=E.depthTexture;if(mt.__boundDepthTexture!==kt){if(kt!==null&&Ot.has(kt)&&(E.width!==kt.image.width||E.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(E)}}let bt=E.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(pt=!0);let Lt=Ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Lt[U])?q=Lt[U][K]:q=Lt[U],Y=!0):E.samples>0&&zt.useMultisampledRTT(E)===!1?q=Ot.get(E).__webglMultisampledFramebuffer:Array.isArray(Lt)?q=Lt[K]:q=Lt,lt.copy(E.viewport),st.copy(E.scissor),Vt=E.scissorTest}else lt.copy(Nt).multiplyScalar(Mt).round(),st.copy(ae).multiplyScalar(Mt).round(),Vt=xe;if(K!==0&&(q=C),dt.bindFramebuffer(z.FRAMEBUFFER,q)&&dt.drawBuffers(E,q),dt.viewport(lt),dt.scissor(st),dt.setScissorTest(Vt),Y){let mt=Ot.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,K)}else if(pt){let mt=U;for(let bt=0;bt<E.textures.length;bt++){let Lt=Ot.get(E.textures[bt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+bt,Lt.__webglTexture,K,mt)}}else if(E!==null&&K!==0){let mt=Ot.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,mt.__webglTexture,K)}H=-1};function ff(E){let U=Ot.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=_e.textureFormatReadable(E.format),U.__typeReadable=_e.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,K,q,Y,pt,Et,mt=0){if(!(E&&E.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(bt=bt[Et]),Array.isArray(bt)&&(bt=bt[0]),bt){let Lt=dt.getBoundFramebuffer(z.READ_FRAMEBUFFER);dt.bindFramebuffer(z.READ_FRAMEBUFFER,bt);try{let kt=E.textures[mt],jt=kt.format,Ct=kt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+mt);let Kt=ff(kt);if(Kt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-q&&K>=0&&K<=E.height-Y&&z.readPixels(U,K,q,Y,ct.convert(jt),ct.convert(Ct),pt)}finally{dt.bindFramebuffer(z.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(E,U,K,q,Y,pt,Et,mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(bt=bt[Et]),Array.isArray(bt)&&(bt=bt[0]),bt)if(U>=0&&U<=E.width-q&&K>=0&&K<=E.height-Y){let Lt=dt.getBoundFramebuffer(z.READ_FRAMEBUFFER);dt.bindFramebuffer(z.READ_FRAMEBUFFER,bt);let kt=E.textures[mt],jt=kt.format,Ct=kt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+mt);let Kt=ff(kt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,we),z.bufferData(z.PIXEL_PACK_BUFFER,pt.byteLength,z.STREAM_READ),z.readPixels(U,K,q,Y,ct.convert(jt),ct.convert(Ct),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(z.READ_FRAMEBUFFER,Lt);let de=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await bm(z,de,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,we),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(we),z.deleteSync(de),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,K=0){let q=Math.pow(2,-K),Y=Math.floor(E.image.width*q),pt=Math.floor(E.image.height*q),Et=U!==null?U.x:0,mt=U!==null?U.y:0;zt.setTexture2D(E,0),dt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,Et,mt,Y,pt),dt.unbindTexture()},this.copyTextureToTexture=function(E,U,K=null,q=null,Y=0,pt=0){let Et,mt,bt,Lt,kt,jt,Ct,Kt,we,de=E.isCompressedTexture?E.mipmaps[pt]:E.image;if(K!==null)Et=K.max.x-K.min.x,mt=K.max.y-K.min.y,bt=K.isBox3?K.max.z-K.min.z:1,Lt=K.min.x,kt=K.min.y,jt=K.isBox3?K.min.z:0;else{let ne=Math.pow(2,-Y);Et=Math.floor(E.width*ne),mt=Math.floor(E.height*ne),E.isDataArrayTexture?bt=de.depth:E.isData3DTexture?bt=Math.floor(de.depth*ne):bt=1,Lt=0,kt=0,jt=0}q!==null?(Ct=q.x,Kt=q.y,we=q.z):(Ct=0,Kt=0,we=0);let he=ct.convert(U.format),Ze=ct.convert(U.type),Rt;U.isData3DTexture?(zt.setTexture3D(U,0),Rt=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(zt.setTexture2DArray(U,0),Rt=z.TEXTURE_2D_ARRAY):(zt.setTexture2D(U,0),Rt=z.TEXTURE_2D),dt.activeTexture(z.TEXTURE0),dt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),dt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),dt.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let on=dt.getParameter(z.UNPACK_ROW_LENGTH),se=dt.getParameter(z.UNPACK_IMAGE_HEIGHT),ms=dt.getParameter(z.UNPACK_SKIP_PIXELS),je=dt.getParameter(z.UNPACK_SKIP_ROWS),ua=dt.getParameter(z.UNPACK_SKIP_IMAGES);dt.pixelStorei(z.UNPACK_ROW_LENGTH,de.width),dt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,de.height),dt.pixelStorei(z.UNPACK_SKIP_PIXELS,Lt),dt.pixelStorei(z.UNPACK_SKIP_ROWS,kt),dt.pixelStorei(z.UNPACK_SKIP_IMAGES,jt);let Yi=E.isDataArrayTexture||E.isData3DTexture,gs=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let ne=Ot.get(E),Fe=Ot.get(U),Kn=Ot.get(ne.__renderTarget),pe=Ot.get(Fe.__renderTarget);dt.bindFramebuffer(z.READ_FRAMEBUFFER,Kn.__webglFramebuffer),dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Le=0;Le<bt;Le++)Yi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ot.get(E).__webglTexture,Y,jt+Le),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ot.get(U).__webglTexture,pt,we+Le)),z.blitFramebuffer(Lt,kt,Lt+Et,kt+mt,Ct,Kt,Ct+Et,Kt+mt,z.DEPTH_BUFFER_BIT,z.NEAREST);dt.bindFramebuffer(z.READ_FRAMEBUFFER,null),dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Ot.has(E)){let ne=Ot.get(E),Fe=Ot.get(U);dt.bindFramebuffer(z.READ_FRAMEBUFFER,N),dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,B);for(let Kn=0;Kn<bt;Kn++)Yi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.__webglTexture,Y,jt+Kn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ne.__webglTexture,Y),gs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.__webglTexture,pt,we+Kn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Fe.__webglTexture,pt),Y!==0?z.blitFramebuffer(Lt,kt,Lt+Et,kt+mt,Ct,Kt,Ct+Et,Kt+mt,z.COLOR_BUFFER_BIT,z.NEAREST):gs?z.copyTexSubImage3D(Rt,pt,Ct,Kt,we+Kn,Lt,kt,Et,mt):z.copyTexSubImage2D(Rt,pt,Ct,Kt,Lt,kt,Et,mt);dt.bindFramebuffer(z.READ_FRAMEBUFFER,null),dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else gs?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Rt,pt,Ct,Kt,we,Et,mt,bt,he,Ze,de.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(Rt,pt,Ct,Kt,we,de.width,de.height,bt,he,de.data):z.texSubImage3D(Rt,pt,Ct,Kt,we,Et,mt,bt,he,Ze,de):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,pt,Ct,Kt,Et,mt,he,Ze,de.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,pt,Ct,Kt,de.width,de.height,he,de.data):z.texSubImage2D(z.TEXTURE_2D,pt,Ct,Kt,Et,mt,he,Ze,de);dt.pixelStorei(z.UNPACK_ROW_LENGTH,on),dt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,se),dt.pixelStorei(z.UNPACK_SKIP_PIXELS,ms),dt.pixelStorei(z.UNPACK_SKIP_ROWS,je),dt.pixelStorei(z.UNPACK_SKIP_IMAGES,ua),pt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(Rt),dt.unbindTexture()},this.initRenderTarget=function(E){Ot.get(E).__webglFramebuffer===void 0&&zt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?zt.setTextureCube(E,0):E.isData3DTexture?zt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?zt.setTexture2DArray(E,0):zt.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){D=0,V=0,X=null,dt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var us=class i{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new R);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new R);let n=this.elements,s=t.x,r=t.y,o=t.z;return e.x=n[0]*s+n[1]*r+n[2]*o,e.y=n[3]*s+n[4]*r+n[5]*o,e.z=n[6]*s+n[7]*r+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new i);let n=this.elements,s=t.elements,r=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],u=n[4],d=n[5],h=n[6],f=n[7],p=n[8],x=s[0],m=s[1],g=s[2],v=s[3],b=s[4],_=s[5],w=s[6],M=s[7],y=s[8];return r[0]=o*x+a*v+l*w,r[1]=o*m+a*b+l*M,r[2]=o*g+a*_+l*y,r[3]=c*x+u*v+d*w,r[4]=c*m+u*b+d*M,r[5]=c*g+u*_+d*y,r[6]=h*x+f*v+p*w,r[7]=h*m+f*b+p*M,r[8]=h*g+f*_+p*y,e}scale(t,e){e===void 0&&(e=new i);let n=this.elements,s=e.elements;for(let r=0;r!==3;r++)s[3*r+0]=t.x*n[3*r+0],s[3*r+1]=t.y*n[3*r+1],s[3*r+2]=t.z*n[3*r+2];return e}solve(t,e){e===void 0&&(e=new R);let n=3,s=4,r=[],o,a;for(o=0;o<n*s;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+s*a]=this.elements[o+3*a];r[3]=t.x,r[7]=t.y,r[11]=t.z;let l=3,c=l,u,d=4,h;do{if(o=c-l,r[o+s*o]===0){for(a=o+1;a<c;a++)if(r[o+s*a]!==0){u=d;do h=d-u,r[h+s*o]+=r[h+s*a];while(--u);break}}if(r[o+s*o]!==0)for(a=o+1;a<c;a++){let f=r[o+s*a]/r[o+s*o];u=d;do h=d-u,r[h+s*a]=h<=o?0:r[h+s*a]-r[h+s*o]*f;while(--u)}}while(--l);if(e.z=r[2*s+3]/r[2*s+2],e.y=(r[1*s+3]-r[1*s+2]*e.z)/r[1*s+1],e.x=(r[0*s+3]-r[0*s+2]*e.z-r[0*s+1]*e.y)/r[0*s+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new i);let e=3,n=6,s=$M,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)s[r+n*o]=this.elements[r+3*o];s[3]=1,s[9]=0,s[15]=0,s[4]=0,s[10]=1,s[16]=0,s[5]=0,s[11]=0,s[17]=1;let a=3,l=a,c,u=n,d;do{if(r=l-a,s[r+n*r]===0){for(o=r+1;o<l;o++)if(s[r+n*o]!==0){c=u;do d=u-c,s[d+n*r]+=s[d+n*o];while(--c);break}}if(s[r+n*r]!==0)for(o=r+1;o<l;o++){let h=s[r+n*o]/s[r+n*r];c=u;do d=u-c,s[d+n*o]=d<=r?0:s[d+n*o]-s[d+n*r]*h;while(--c)}}while(--a);r=2;do{o=r-1;do{let h=s[r+n*o]/s[r+n*r];c=n;do d=n-c,s[d+n*o]=s[d+n*o]-s[d+n*r]*h;while(--c)}while(o--)}while(--r);r=2;do{let h=1/s[r+n*r];c=n;do d=n-c,s[d+n*r]=s[d+n*r]*h;while(--c)}while(r--);r=2;do{o=2;do{if(d=s[e+o+n*r],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,o,d)}while(o--)}while(r--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,s=t.z,r=t.w,o=e+e,a=n+n,l=s+s,c=e*o,u=e*a,d=e*l,h=n*a,f=n*l,p=s*l,x=r*o,m=r*a,g=r*l,v=this.elements;return v[0]=1-(h+p),v[1]=u-g,v[2]=d+m,v[3]=u+g,v[4]=1-(c+p),v[5]=f-x,v[6]=d-m,v[7]=f+x,v[8]=1-(c+h),this}transpose(t){t===void 0&&(t=new i);let e=this.elements,n=t.elements,s;return n[0]=e[0],n[4]=e[4],n[8]=e[8],s=e[1],n[1]=e[3],n[3]=s,s=e[2],n[2]=e[6],n[6]=s,s=e[5],n[5]=e[7],n[7]=s,t}},$M=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],R=class i{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new i);let n=t.x,s=t.y,r=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*r-l*s,e.y=l*n-o*r,e.z=o*s-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new i(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new i(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new us([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,s=Math.sqrt(t*t+e*e+n*n);if(s>0){let r=1/s;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return s}unit(t){t===void 0&&(t=new i);let e=this.x,n=this.y,s=this.z,r=Math.sqrt(e*e+n*n+s*s);return r>0?(r=1/r,t.x=e*r,t.y=n*r,t.z=s*r):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z;return Math.sqrt((r-e)*(r-e)+(o-n)*(o-n)+(a-s)*(a-s))}distanceSquared(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z;return(r-e)*(r-e)+(o-n)*(o-n)+(a-s)*(a-s)}scale(t,e){e===void 0&&(e=new i);let n=this.x,s=this.y,r=this.z;return e.x=t*n,e.y=t*s,e.z=t*r,e}vmul(t,e){return e===void 0&&(e=new i),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new i),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new i),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let s=ZM,r=1/n;s.set(this.x*r,this.y*r,this.z*r);let o=jM;Math.abs(s.x)<.9?(o.set(1,0,0),s.cross(o,t)):(o.set(0,1,0),s.cross(o,t)),s.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let s=this.x,r=this.y,o=this.z;n.x=s+(t.x-s)*e,n.y=r+(t.y-r)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(og),og.almostEquals(t,e)}clone(){return new i(this.x,this.y,this.z)}};R.ZERO=new R(0,0,0);R.UNIT_X=new R(1,0,0);R.UNIT_Y=new R(0,1,0);R.UNIT_Z=new R(0,0,1);var ZM=new R,jM=new R,og=new R,Rn=class i{constructor(t){t===void 0&&(t={}),this.lowerBound=new R,this.upperBound=new R,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,s){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(t[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,ag),c=ag),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return e&&(e.vadd(r,r),e.vadd(o,o)),s&&(r.x-=s,r.y-=s,r.z-=s,o.x+=s,o.y+=s,o.z+=s),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new i().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,s=t.lowerBound,r=t.upperBound,o=s.x<=n.x&&n.x<=r.x||e.x<=r.x&&r.x<=n.x,a=s.y<=n.y&&n.y<=r.y||e.y<=r.y&&r.y<=n.y,l=s.z<=n.z&&n.z<=r.z||e.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,s=t.lowerBound,r=t.upperBound;return e.x<=s.x&&n.x>=r.x&&e.y<=s.y&&n.y>=r.y&&e.z<=s.z&&n.z>=r.z}getCorners(t,e,n,s,r,o,a,l){let c=this.lowerBound,u=this.upperBound;t.copy(c),e.set(u.x,c.y,c.z),n.set(u.x,u.y,c.z),s.set(c.x,u.y,u.z),r.set(u.x,c.y,u.z),o.set(c.x,u.y,c.z),a.set(c.x,c.y,u.z),l.copy(u)}toLocalFrame(t,e){let n=lg,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],d=n[7];this.getCorners(s,r,o,a,l,c,u,d);for(let h=0;h!==8;h++){let f=n[h];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=lg,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],d=n[7];this.getCorners(s,r,o,a,l,c,u,d);for(let h=0;h!==8;h++){let f=n[h];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,s=1/e.x,r=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*s,l=(this.upperBound.x-n.x)*s,c=(this.lowerBound.y-n.y)*r,u=(this.upperBound.y-n.y)*r,d=(this.lowerBound.z-n.z)*o,h=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,u)),Math.min(d,h)),p=Math.min(Math.min(Math.max(a,l),Math.max(c,u)),Math.max(d,h));return!(p<0||f>p)}},ag=new R,lg=[new R,new R,new R,new R,new R,new R,new R,new R],Sc=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:s}=e;if(s>n){let r=s;s=n,n=r}return this.matrix[(n*(n+1)>>1)+s-1]}set(t,e,n){let{index:s}=t,{index:r}=e;if(r>s){let o=r;r=s,s=o}this.matrix[(s*(s+1)>>1)+r-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},wc=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let s=n[t].indexOf(e);return s!==-1&&n[t].splice(s,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let s=0,r=n.length;s<r;s++)n[s].call(this,t)}return this}},un=class i{constructor(t,e,n,s){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),s===void 0&&(s=1),this.x=t,this.y=e,this.z=n,this.w=s}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new R),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=JM,s=QM;t.tangents(n,s),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new i);let n=this.x,s=this.y,r=this.z,o=this.w,a=t.x,l=t.y,c=t.z,u=t.w;return e.x=n*u+o*a+s*c-r*l,e.y=s*u+o*l+r*a-n*c,e.z=r*u+o*c+n*l-s*a,e.w=o*u-n*a-s*l-r*c,e}inverse(t){t===void 0&&(t=new i);let e=this.x,n=this.y,s=this.z,r=this.w;this.conjugate(t);let o=1/(e*e+n*n+s*s+r*r);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new i),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new R);let n=t.x,s=t.y,r=t.z,o=this.x,a=this.y,l=this.z,c=this.w,u=c*n+a*r-l*s,d=c*s+l*n-o*r,h=c*r+o*s-a*n,f=-o*n-a*s-l*r;return e.x=u*c+f*-o+d*-l-h*-a,e.y=d*c+f*-a+h*-o-u*-l,e.z=h*c+f*-l+u*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,s,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let u=o*a+l*c;if(u>.499&&(n=2*Math.atan2(o,c),s=Math.PI/2,r=0),u<-.499&&(n=-2*Math.atan2(o,c),s=-Math.PI/2,r=0),n===void 0){let d=o*o,h=a*a,f=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*h-2*f),s=Math.asin(2*u),r=Math.atan2(2*o*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=s,t.x=r}setFromEuler(t,e,n,s){s===void 0&&(s="XYZ");let r=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),u=Math.sin(n/2);return s==="XYZ"?(this.x=l*o*a+r*c*u,this.y=r*c*a-l*o*u,this.z=r*o*u+l*c*a,this.w=r*o*a-l*c*u):s==="YXZ"?(this.x=l*o*a+r*c*u,this.y=r*c*a-l*o*u,this.z=r*o*u-l*c*a,this.w=r*o*a+l*c*u):s==="ZXY"?(this.x=l*o*a-r*c*u,this.y=r*c*a+l*o*u,this.z=r*o*u+l*c*a,this.w=r*o*a-l*c*u):s==="ZYX"?(this.x=l*o*a-r*c*u,this.y=r*c*a+l*o*u,this.z=r*o*u-l*c*a,this.w=r*o*a+l*c*u):s==="YZX"?(this.x=l*o*a+r*c*u,this.y=r*c*a+l*o*u,this.z=r*o*u-l*c*a,this.w=r*o*a-l*c*u):s==="XZY"&&(this.x=l*o*a-r*c*u,this.y=r*c*a-l*o*u,this.z=r*o*u+l*c*a,this.w=r*o*a+l*c*u),this}clone(){return new i(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new i);let s=this.x,r=this.y,o=this.z,a=this.w,l=t.x,c=t.y,u=t.z,d=t.w,h,f,p,x,m;return f=s*l+r*c+o*u+a*d,f<0&&(f=-f,l=-l,c=-c,u=-u,d=-d),1-f>1e-6?(h=Math.acos(f),p=Math.sin(h),x=Math.sin((1-e)*h)/p,m=Math.sin(e*h)/p):(x=1-e,m=e),n.x=x*s+m*l,n.y=x*r+m*c,n.z=x*o+m*u,n.w=x*a+m*d,n}integrate(t,e,n,s){s===void 0&&(s=new i);let r=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,u=this.z,d=this.w,h=e*.5;return s.x+=h*(r*d+o*u-a*c),s.y+=h*(o*d+a*l-r*u),s.z+=h*(a*d+r*c-o*l),s.w+=h*(-r*l-o*c-a*u),s}},JM=new R,QM=new R,tb={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Tt=class i{constructor(t){t===void 0&&(t={}),this.id=i.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,s){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Tt.idCounter=0;Tt.types=tb;var oe=class i{constructor(t){t===void 0&&(t={}),this.position=new R,this.quaternion=new un,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return i.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return i.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new R),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,s){return s===void 0&&(s=new R),n.vsub(t,s),e.conjugate(cg),cg.vmult(s,s),s}static pointToWorldFrame(t,e,n,s){return s===void 0&&(s=new R),e.vmult(n,s),s.vadd(t,s),s}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new R),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,s){return s===void 0&&(s=new R),e.w*=-1,e.vmult(n,s),e.w*=-1,s}},cg=new un,qo=class i extends Tt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:s=[],axes:r,boundingSphereRadius:o}=t;super({type:Tt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=s,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let s=new R;for(let r=0;r!==t.length;r++){let o=t[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],s),s.normalize();let u=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(s)||n[d].almostEquals(s)){u=!0;break}u||n.push(s.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let s=0;s<this.faces[t].length;s++)if(!this.vertices[this.faces[t][s]])throw new Error(`Vertex ${this.faces[t][s]} not found!`);let e=this.faceNormals[t]||new R;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let s=0;s<this.faces[t].length;s++)console.warn(`.vertices[${this.faces[t][s]}] = Vec3(${this.vertices[this.faces[t][s]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],s=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];i.computeNormal(s,r,o,e)}static computeNormal(t,e,n,s){let r=new R,o=new R;e.vsub(t,o),n.vsub(e,r),r.cross(o,s),s.isZero()||s.normalize()}clipAgainstHull(t,e,n,s,r,o,a,l,c){let u=new R,d=-1,h=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){u.copy(n.faceNormals[p]),r.vmult(u,u);let x=u.dot(o);x>h&&(h=x,d=p)}let f=[];for(let p=0;p<n.faces[d].length;p++){let x=n.vertices[n.faces[d][p]],m=new R;m.copy(x),r.vmult(m,m),s.vadd(m,m),f.push(m)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,s,r,o,a,l){let c=new R,u=new R,d=new R,h=new R,f=new R,p=new R,x=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let g=0;g!==m.uniqueAxes.length;g++){n.vmult(m.uniqueAxes[g],c);let v=m.testSepAxis(c,t,e,n,s,r);if(v===!1)return!1;v<x&&(x=v,o.copy(c))}else{let g=a?a.length:m.faces.length;for(let v=0;v<g;v++){let b=a?a[v]:v;c.copy(m.faceNormals[b]),n.vmult(c,c);let _=m.testSepAxis(c,t,e,n,s,r);if(_===!1)return!1;_<x&&(x=_,o.copy(c))}}if(t.uniqueAxes)for(let g=0;g!==t.uniqueAxes.length;g++){r.vmult(t.uniqueAxes[g],u);let v=m.testSepAxis(u,t,e,n,s,r);if(v===!1)return!1;v<x&&(x=v,o.copy(u))}else{let g=l?l.length:t.faces.length;for(let v=0;v<g;v++){let b=l?l[v]:v;u.copy(t.faceNormals[b]),r.vmult(u,u);let _=m.testSepAxis(u,t,e,n,s,r);if(_===!1)return!1;_<x&&(x=_,o.copy(u))}}for(let g=0;g!==m.uniqueEdges.length;g++){n.vmult(m.uniqueEdges[g],h);for(let v=0;v!==t.uniqueEdges.length;v++)if(r.vmult(t.uniqueEdges[v],f),h.cross(f,p),!p.almostZero()){p.normalize();let b=m.testSepAxis(p,t,e,n,s,r);if(b===!1)return!1;b<x&&(x=b,o.copy(p))}}return s.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,s,r,o){let a=this;i.project(a,t,n,s,od),i.project(e,t,r,o,ad);let l=od[0],c=od[1],u=ad[0],d=ad[1];if(l<d||u<c)return!1;let h=l-d,f=u-c;return h<f?h:f}calculateLocalInertia(t,e){let n=new R,s=new R;this.computeLocalAABB(s,n);let r=n.x-s.x,o=n.y-s.y,a=n.z-s.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*r*2*r+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],s=this.vertices[e[0]];return-n.dot(s)}clipFaceAgainstHull(t,e,n,s,r,o,a){let l=new R,c=new R,u=new R,d=new R,h=new R,f=new R,p=new R,x=new R,m=this,g=[],v=s,b=g,_=-1,w=Number.MAX_VALUE;for(let A=0;A<m.faces.length;A++){l.copy(m.faceNormals[A]),n.vmult(l,l);let L=l.dot(t);L<w&&(w=L,_=A)}if(_<0)return;let M=m.faces[_];M.connectedFaces=[];for(let A=0;A<m.faces.length;A++)for(let L=0;L<m.faces[A].length;L++)M.indexOf(m.faces[A][L])!==-1&&A!==_&&M.connectedFaces.indexOf(A)===-1&&M.connectedFaces.push(A);let y=M.length;for(let A=0;A<y;A++){let L=m.vertices[M[A]],O=m.vertices[M[(A+1)%y]];L.vsub(O,c),u.copy(c),n.vmult(u,u),e.vadd(u,u),d.copy(this.faceNormals[_]),n.vmult(d,d),e.vadd(d,d),u.cross(d,h),h.negate(h),f.copy(L),n.vmult(f,f),e.vadd(f,f);let C=M.connectedFaces[A];p.copy(this.faceNormals[C]);let N=this.getPlaneConstantOfFace(C);x.copy(p),n.vmult(x,x);let B=N-x.dot(e);for(this.clipFaceAgainstPlane(v,b,x,B);v.length;)v.shift();for(;b.length;)v.push(b.shift())}p.copy(this.faceNormals[_]);let S=this.getPlaneConstantOfFace(_);x.copy(p),n.vmult(x,x);let I=S-x.dot(e);for(let A=0;A<v.length;A++){let L=x.dot(v[A])+I;if(L<=r&&(console.log(`clamped: depth=${L} to minDist=${r}`),L=r),L<=o){let O=v[A];if(L<=1e-6){let C={point:O,normal:x,depth:L};a.push(C)}}}}clipFaceAgainstPlane(t,e,n,s){let r,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];r=n.dot(l)+s;for(let u=0;u<a;u++){if(c=t[u],o=n.dot(c)+s,r<0)if(o<0){let d=new R;d.copy(c),e.push(d)}else{let d=new R;l.lerp(c,r/(r-o),d),e.push(d)}else if(o<0){let d=new R;l.lerp(c,r/(r-o),d),e.push(d),e.push(c)}l=c,r=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new R);let n=this.vertices,s=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)e.vmult(n[r],s[r]),t.vadd(s[r],s[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let s=0;s<this.vertices.length;s++){let r=n[s];r.x<t.x?t.x=r.x:r.x>e.x&&(e.x=r.x),r.y<t.y?t.y=r.y:r.y>e.y&&(e.y=r.y),r.z<t.z?t.z=r.z:r.z>e.z&&(e.z=r.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new R);let n=this.faceNormals,s=this.worldFaceNormals;for(let r=0;r!==e;r++)t.vmult(n[r],s[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let s=e[n].lengthSquared();s>t&&(t=s)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,s){let r=this.vertices,o,a,l,c,u,d,h=new R;for(let f=0;f<r.length;f++){h.copy(r[f]),e.vmult(h,h),t.vadd(h,h);let p=h;(o===void 0||p.x<o)&&(o=p.x),(c===void 0||p.x>c)&&(c=p.x),(a===void 0||p.y<a)&&(a=p.y),(u===void 0||p.y>u)&&(u=p.y),(l===void 0||p.z<l)&&(l=p.z),(d===void 0||p.z>d)&&(d=p.z)}n.set(o,a,l),s.set(c,u,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new R);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,s=this.vertices;if(e){for(let r=0;r<n;r++){let o=s[r];e.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];e.vmult(o,o)}}if(t)for(let r=0;r<n;r++){let o=s[r];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,s=this.faceNormals,r=null,o=new R;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=s[a],c=e[n[a][0]],u=new R;t.vsub(c,u);let d=l.dot(u),h=new R;o.vsub(c,h);let f=l.dot(h);if(d<0&&f>0||d>0&&f<0)return!1}return r?1:-1}static project(t,e,n,s,r){let o=t.vertices.length,a=nb,l=0,c=0,u=ib,d=t.vertices;u.setZero(),oe.vectorToLocalFrame(n,s,e,a),oe.pointToLocalFrame(n,s,u,u);let h=u.dot(a);c=l=d[0].dot(a);for(let f=1;f<o;f++){let p=d[f].dot(a);p>l&&(l=p),p<c&&(c=p)}if(c-=h,l-=h,c>l){let f=c;c=l,l=f}r[0]=l,r[1]=c}},od=[],ad=[],eb=new R,nb=new R,ib=new R,dd=class i extends Tt{constructor(t){super({type:Tt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,s=R,r=[new s(-t,-e,-n),new s(t,-e,-n),new s(t,e,-n),new s(-t,e,-n),new s(-t,-e,n),new s(t,-e,n),new s(t,e,n),new s(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new s(0,0,1),new s(0,1,0),new s(1,0,0)],l=new qo({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new R),i.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let s=t;n.x=1/12*e*(2*s.y*2*s.y+2*s.z*2*s.z),n.y=1/12*e*(2*s.x*2*s.x+2*s.z*2*s.z),n.z=1/12*e*(2*s.y*2*s.y+2*s.x*2*s.x)}getSideNormals(t,e){let n=t,s=this.halfExtents;if(n[0].set(s.x,0,0),n[1].set(0,s.y,0),n[2].set(0,0,s.z),n[3].set(-s.x,0,0),n[4].set(0,-s.y,0),n[5].set(0,0,-s.z),e!==void 0)for(let r=0;r!==n.length;r++)e.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let s=this.halfExtents,r=[[s.x,s.y,s.z],[-s.x,s.y,s.z],[-s.x,-s.y,s.z],[-s.x,-s.y,-s.z],[s.x,-s.y,-s.z],[s.x,s.y,-s.z],[-s.x,s.y,-s.z],[s.x,-s.y,s.z]];for(let o=0;o<r.length;o++)cs.set(r[o][0],r[o][1],r[o][2]),e.vmult(cs,cs),t.vadd(cs,cs),n(cs.x,cs.y,cs.z)}calculateWorldAABB(t,e,n,s){let r=this.halfExtents;Mi[0].set(r.x,r.y,r.z),Mi[1].set(-r.x,r.y,r.z),Mi[2].set(-r.x,-r.y,r.z),Mi[3].set(-r.x,-r.y,-r.z),Mi[4].set(r.x,-r.y,-r.z),Mi[5].set(r.x,r.y,-r.z),Mi[6].set(-r.x,r.y,-r.z),Mi[7].set(r.x,-r.y,r.z);let o=Mi[0];e.vmult(o,o),t.vadd(o,o),s.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=Mi[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,u=l.y,d=l.z;c>s.x&&(s.x=c),u>s.y&&(s.y=u),d>s.z&&(s.z=d),c<n.x&&(n.x=c),u<n.y&&(n.y=u),d<n.z&&(n.z=d)}}},cs=new R,Mi=[new R,new R,new R,new R,new R,new R,new R,new R],Sd={DYNAMIC:1,STATIC:2,KINEMATIC:4},wd={AWAKE:0,SLEEPY:1,SLEEPING:2},Yt=class i extends wc{constructor(t){t===void 0&&(t={}),super(),this.id=i.idCounter++,this.index=-1,this.world=null,this.vlambda=new R,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new R,this.previousPosition=new R,this.interpolatedPosition=new R,this.initPosition=new R,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new R,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new R,this.force=new R;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?i.STATIC:i.DYNAMIC,typeof t.type==typeof i.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=i.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new R,this.quaternion=new un,this.initQuaternion=new un,this.previousQuaternion=new un,this.interpolatedQuaternion=new un,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new R,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new R,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new R,this.invInertia=new R,this.invInertiaWorld=new us,this.invMassSolve=0,this.invInertiaSolve=new R,this.invInertiaWorldSolve=new us,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new R(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new R(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Rn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new R,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=i.AWAKE,this.wakeUpAfterNarrowphase=!1,t===i.SLEEPING&&this.dispatchEvent(i.wakeupEvent)}sleep(){this.sleepState=i.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),s=this.sleepSpeedLimit**2;e===i.AWAKE&&n<s?(this.sleepState=i.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(i.sleepyEvent)):e===i.SLEEPY&&n>s?this.wakeUp():e===i.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(i.sleepEvent))}}updateSolveMassProperties(){this.sleepState===i.SLEEPING||this.type===i.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new R),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new R),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new R),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new R),this.quaternion.vmult(t,e),e}addShape(t,e,n){let s=new R,r=new un;return e&&s.copy(e),n&&r.copy(n),this.shapes.push(t),this.shapeOffsets.push(s),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,s=0;for(let r=0;r!==n;r++){let o=t[r];o.updateBoundingSphereRadius();let a=e[r].length(),l=o.boundingSphereRadius;a+l>s&&(s=a+l)}this.boundingRadius=s}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,s=t.length,r=sb,o=rb,a=this.quaternion,l=this.aabb,c=ob;for(let u=0;u!==s;u++){let d=t[u];a.vmult(e[u],r),r.vadd(this.position,r),a.mult(n[u],o),d.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),u===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=ab,s=lb;n.setRotationFromQuaternion(this.quaternion),n.transpose(s),n.scale(e,n),n.mmult(s,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new R),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=ub;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new R),this.type!==i.DYNAMIC)return;let n=hb,s=db;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,s),this.applyForce(n,s)}applyTorque(t){this.type===i.DYNAMIC&&(this.sleepState===i.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new R),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=e,s=fb;s.copy(t),s.scale(this.invMass,s),this.velocity.vadd(s,this.velocity);let r=pb;n.cross(t,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new R),this.type!==i.DYNAMIC)return;let n=mb,s=gb;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,s),this.applyImpulse(n,s)}updateMassProperties(){let t=xb;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),dd.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new R;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===i.DYNAMIC||this.type===i.KINEMATIC)||this.sleepState===i.SLEEPING)return;let s=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,u=this.invMass,d=this.invInertiaWorld,h=this.linearFactor,f=u*t;s.x+=a.x*f*h.x,s.y+=a.y*f*h.y,s.z+=a.z*f*h.z;let p=d.elements,x=this.angularFactor,m=l.x*x.x,g=l.y*x.y,v=l.z*x.z;r.x+=t*(p[0]*m+p[1]*g+p[2]*v),r.y+=t*(p[3]*m+p[4]*g+p[5]*v),r.z+=t*(p[6]*m+p[7]*g+p[8]*v),o.x+=s.x*t,o.y+=s.y*t,o.z+=s.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};Yt.idCounter=0;Yt.COLLIDE_EVENT_NAME="collide";Yt.DYNAMIC=Sd.DYNAMIC;Yt.STATIC=Sd.STATIC;Yt.KINEMATIC=Sd.KINEMATIC;Yt.AWAKE=wd.AWAKE;Yt.SLEEPY=wd.SLEEPY;Yt.SLEEPING=wd.SLEEPING;Yt.wakeupEvent={type:"wakeup"};Yt.sleepyEvent={type:"sleepy"};Yt.sleepEvent={type:"sleep"};var sb=new R,rb=new un,ob=new Rn,ab=new us,lb=new us,cb=new us,ub=new R,hb=new R,db=new R,fb=new R,pb=new R,mb=new R,gb=new R,xb=new R,fd=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Yt.STATIC)!==0||t.sleepState===Yt.SLEEPING)&&((e.type&Yt.STATIC)!==0||e.sleepState===Yt.SLEEPING))}intersectionTest(t,e,n,s){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,s):this.doBoundingSphereBroadphase(t,e,n,s)}doBoundingSphereBroadphase(t,e,n,s){let r=yb;e.position.vsub(t.position,r);let o=(t.boundingRadius+e.boundingRadius)**2;r.lengthSquared()<o&&(n.push(t),s.push(e))}doBoundingBoxBroadphase(t,e,n,s){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),s.push(e))}makePairsUnique(t,e){let n=vb,s=_b,r=Mb,o=t.length;for(let a=0;a!==o;a++)s[a]=t[a],r[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=s[a].id,c=r[a].id,u=l<c?`${l},${c}`:`${c},${l}`;n[u]=a,n.keys.push(u)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(s[c]),e.push(r[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new R;t.position.vsub(e.position,n);let s=t.shapes[0],r=e.shapes[0];return Math.pow(s.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},yb=new R;new R;new un;new R;var vb={keys:[]},_b=[],Mb=[];new R;var rI=new R;new R;var pd=class extends fd{constructor(){super()}collisionPairs(t,e,n){let s=t.bodies,r=s.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=s[l],a=s[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let s=0;s<t.bodies.length;s++){let r=t.bodies[s];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(e)&&n.push(r)}return n}},Cr=class{constructor(){this.rayFromWorld=new R,this.rayToWorld=new R,this.hitNormalWorld=new R,this.hitPointWorld=new R,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,s,r,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(s),this.shape=r,this.body=o,this.distance=a}},Mg,bg,Sg,wg,Tg,Ag,Eg,Td={CLOSEST:1,ANY:2,ALL:4};Mg=Tt.types.SPHERE;bg=Tt.types.PLANE;Sg=Tt.types.BOX;wg=Tt.types.CYLINDER;Tg=Tt.types.CONVEXPOLYHEDRON;Ag=Tt.types.HEIGHTFIELD;Eg=Tt.types.TRIMESH;var Hn=class i{get[Mg](){return this._intersectSphere}get[bg](){return this._intersectPlane}get[Sg](){return this._intersectBox}get[wg](){return this._intersectConvex}get[Tg](){return this._intersectConvex}get[Ag](){return this._intersectHeightfield}get[Eg](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new R),e===void 0&&(e=new R),this.from=t.clone(),this.to=e.clone(),this.direction=new R,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=i.ANY,this.result=new Cr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||i.ANY,this.result=e.result||new Cr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(ug),ld.length=0,t.broadphase.aabbQuery(t,ug,ld),this.intersectBodies(ld),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let s=bb,r=Sb;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],r),t.quaternion.vmult(t.shapeOffsets[o],s),s.vadd(t.position,s),this.intersectShape(l,r,s,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,s=t.length;!this.result.shouldStop&&n<s;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,s){let r=this.from;if(Ub(r,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,s,t)}_intersectBox(t,e,n,s,r){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,s,r)}_intersectPlane(t,e,n,s,r){let o=this.from,a=this.to,l=this.direction,c=new R(0,0,1);e.vmult(c,c);let u=new R;o.vsub(n,u);let d=u.dot(c);a.vsub(n,u);let h=u.dot(c);if(d*h>0||o.distanceTo(a)<d)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let p=new R,x=new R,m=new R;o.vsub(n,p);let g=-c.dot(p)/f;l.scale(g,x),o.vadd(x,m),this.reportIntersection(c,m,r,s,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,s=this.to,r=this.from;e.x=Math.min(s.x,r.x),e.y=Math.min(s.y,r.y),e.z=Math.min(s.z,r.z),n.x=Math.max(s.x,r.x),n.y=Math.max(s.y,r.y),n.z=Math.max(s.z,r.z)}_intersectHeightfield(t,e,n,s,r){t.data,t.elementSize;let o=wb;o.from.copy(this.from),o.to.copy(this.to),oe.pointToLocalFrame(n,e,o.from,o.from),oe.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=Tb,l,c,u,d;l=c=0,u=d=t.data.length-1;let h=new Rn;o.getAABB(h),t.getIndexOfPosition(h.lowerBound.x,h.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(h.upperBound.x,h.upperBound.y,a,!0),u=Math.min(u,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<u;f++)for(let p=c;p<d;p++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,p,h),!!h.overlapsRay(o)){if(t.getConvexTrianglePillar(f,p,!1),oe.pointToWorldFrame(n,e,t.pillarOffset,yc),this._intersectConvex(t.pillarConvex,e,yc,s,r,hg),this.result.shouldStop)return;t.getConvexTrianglePillar(f,p,!0),oe.pointToWorldFrame(n,e,t.pillarOffset,yc),this._intersectConvex(t.pillarConvex,e,yc,s,r,hg)}}}_intersectSphere(t,e,n,s,r){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,u=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,h=u**2-4*c*d,f=Ab,p=Eb;if(!(h<0))if(h===0)o.lerp(a,h,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,s,-1);else{let x=(-u-Math.sqrt(h))/(2*c),m=(-u+Math.sqrt(h))/(2*c);if(x>=0&&x<=1&&(o.lerp(a,x,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,s,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,s,-1))}}_intersectConvex(t,e,n,s,r,o){let a=Rb,l=dg,c=o&&o.faceList||null,u=t.faces,d=t.vertices,h=t.faceNormals,f=this.direction,p=this.from,x=this.to,m=p.distanceTo(x),g=c?c.length:u.length,v=this.result;for(let b=0;!v.shouldStop&&b<g;b++){let _=c?c[b]:b,w=u[_],M=h[_],y=e,S=n;l.copy(d[w[0]]),y.vmult(l,l),l.vadd(S,l),l.vsub(p,l),y.vmult(M,a);let I=f.dot(a);if(Math.abs(I)<this.precision)continue;let A=a.dot(l)/I;if(!(A<0)){f.scale(A,yn),yn.vadd(p,yn),oi.copy(d[w[0]]),y.vmult(oi,oi),S.vadd(oi,oi);for(let L=1;!v.shouldStop&&L<w.length-1;L++){bi.copy(d[w[L]]),Si.copy(d[w[L+1]]),y.vmult(bi,bi),y.vmult(Si,Si),S.vadd(bi,bi),S.vadd(Si,Si);let O=yn.distanceTo(p);!(i.pointInTriangle(yn,oi,bi,Si)||i.pointInTriangle(yn,bi,oi,Si))||O>m||this.reportIntersection(a,yn,r,s,_)}}}}_intersectTrimesh(t,e,n,s,r,o){let a=Pb,l=kb,c=Fb,u=dg,d=Lb,h=Nb,f=Ob,p=Db,x=Bb,m=t.indices;t.vertices;let g=this.from,v=this.to,b=this.direction;c.position.copy(n),c.quaternion.copy(e),oe.vectorToLocalFrame(n,e,b,d),oe.pointToLocalFrame(n,e,g,h),oe.pointToLocalFrame(n,e,v,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,h.x*=t.scale.x,h.y*=t.scale.y,h.z*=t.scale.z,f.vsub(h,d),d.normalize();let _=h.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let w=0,M=l.length;!this.result.shouldStop&&w!==M;w++){let y=l[w];t.getNormal(y,a),t.getVertex(m[y*3],oi),oi.vsub(h,u);let S=d.dot(a),I=a.dot(u)/S;if(I<0)continue;d.scale(I,yn),yn.vadd(h,yn),t.getVertex(m[y*3+1],bi),t.getVertex(m[y*3+2],Si);let A=yn.distanceSquared(h);!(i.pointInTriangle(yn,bi,oi,Si)||i.pointInTriangle(yn,oi,bi,Si))||A>_||(oe.vectorToWorldFrame(e,a,x),oe.pointToWorldFrame(n,e,yn,p),this.reportIntersection(x,p,r,s,y))}l.length=0}reportIntersection(t,e,n,s,r){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case i.ALL:this.hasHit=!0,c.set(o,a,t,e,n,s,l),c.hasHit=!0,this.callback(c);break;case i.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,s,l));break;case i.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,s,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,s){s.vsub(e,Os),n.vsub(e,Vo),t.vsub(e,cd);let r=Os.dot(Os),o=Os.dot(Vo),a=Os.dot(cd),l=Vo.dot(Vo),c=Vo.dot(cd),u,d;return(u=l*a-o*c)>=0&&(d=r*c-o*a)>=0&&u+d<r*l-o*o}};Hn.CLOSEST=Td.CLOSEST;Hn.ANY=Td.ANY;Hn.ALL=Td.ALL;var ug=new Rn,ld=[],Vo=new R,cd=new R,bb=new R,Sb=new un,yn=new R,oi=new R,bi=new R,Si=new R;new R;new Cr;var hg={faceList:[0]},yc=new R,wb=new Hn,Tb=[],Ab=new R,Eb=new R,Rb=new R,Cb=new R,Ib=new R,dg=new R,Pb=new R,Lb=new R,Nb=new R,Ob=new R,Bb=new R,Db=new R;new Rn;var kb=[],Fb=new oe,Os=new R,vc=new R;function Ub(i,t,e){e.vsub(i,Os);let n=Os.dot(t);return t.scale(n,vc),vc.vadd(i,vc),e.distanceTo(vc)}var Tc=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},md=class i{constructor(t,e,n){n===void 0&&(n={}),n=Tc.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=i.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};md.idCounter=0;var Ac=class{constructor(){this.spatial=new R,this.rotational=new R}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},Xo=class i{constructor(t,e,n,s){n===void 0&&(n=-1e6),s===void 0&&(s=1e6),this.id=i.idCounter++,this.minForce=n,this.maxForce=s,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Ac,this.jacobianElementB=new Ac,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let s=e,r=t,o=n;this.a=4/(o*(1+4*s)),this.b=4*s/(1+4*s),this.eps=4/(o*o*r*(1+4*s))}computeB(t,e,n){let s=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*t-s*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.position,o=s.position;return t.spatial.dot(r)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.velocity,o=s.velocity,a=n.angularVelocity,l=s.angularVelocity;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.vlambda,o=s.vlambda,a=n.wlambda,l=s.wlambda;return t.multiplyVectors(r,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.force,o=n.torque,a=s.force,l=s.torque,c=n.invMassSolve,u=s.invMassSolve;return r.scale(c,fg),a.scale(u,pg),n.invInertiaWorldSolve.vmult(o,mg),s.invInertiaWorldSolve.vmult(l,gg),t.multiplyVectors(fg,mg)+e.multiplyVectors(pg,gg)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,s=this.bj,r=n.invMassSolve,o=s.invMassSolve,a=n.invInertiaWorldSolve,l=s.invInertiaWorldSolve,c=r+o;return a.vmult(t.rotational,_c),c+=_c.dot(t.rotational),l.vmult(e.rotational,_c),c+=_c.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,s=this.bi,r=this.bj,o=zb;s.vlambda.addScaledVector(s.invMassSolve*t,e.spatial,s.vlambda),r.vlambda.addScaledVector(r.invMassSolve*t,n.spatial,r.vlambda),s.invInertiaWorldSolve.vmult(e.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(t,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Xo.idCounter=0;var fg=new R,pg=new R,mg=new R,gg=new R,_c=new R,zb=new R,gd=class extends Xo{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new R,this.rj=new R,this.ni=new R}computeB(t){let e=this.a,n=this.b,s=this.bi,r=this.bj,o=this.ri,a=this.rj,l=Vb,c=Gb,u=s.velocity,d=s.angularVelocity;s.force,s.torque;let h=r.velocity,f=r.angularVelocity;r.force,r.torque;let p=Hb,x=this.jacobianElementA,m=this.jacobianElementB,g=this.ni;o.cross(g,l),a.cross(g,c),g.negate(x.spatial),l.negate(x.rotational),m.spatial.copy(g),m.rotational.copy(c),p.copy(r.position),p.vadd(a,p),p.vsub(s.position,p),p.vsub(o,p);let v=g.dot(p),b=this.restitution+1,_=b*h.dot(g)-b*u.dot(g)+f.dot(c)-d.dot(l),w=this.computeGiMf();return-v*e-_*n-t*w}getImpactVelocityAlongNormal(){let t=Wb,e=qb,n=Xb,s=Yb,r=Kb;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,s),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(s,e),t.vsub(e,r),this.ni.dot(r)}},Vb=new R,Gb=new R,Hb=new R,Wb=new R,qb=new R,Xb=new R,Yb=new R,Kb=new R;var oI=new R,aI=new R;var lI=new R,cI=new R;new R;new R;var uI=new R,hI=new R;var dI=new R,fI=new R,Ec=class extends Xo{constructor(t,e,n){super(t,e,-n,n),this.ri=new R,this.rj=new R,this.t=new R}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,s=this.rj,r=$b,o=Zb,a=this.t;n.cross(a,r),s.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let u=this.computeGW(),d=this.computeGiMf();return-u*e-t*d}},$b=new R,Zb=new R,Ir=class i{constructor(t,e,n){n=Tc.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=i.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};Ir.idCounter=0;var Pr=class i{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=i.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};Pr.idCounter=0;var pI=new R,mI=new R,gI=new R,xI=new R,yI=new R,vI=new R,_I=new R,MI=new R,bI=new R,SI=new R,wI=new R;var TI=new R,AI=new R;new R;new R;new R;var EI=new R,RI=new R,CI=new R;new Hn;new R;var II=new R,PI=new R,LI=[new R(1,0,0),new R(0,1,0),new R(0,0,1)],NI=new R;var OI=new R,BI=new R,DI=new R;var kI=new R,FI=new R,UI=new R,zI=new R;var VI=new R,GI=new R,HI=new R;var Rc=class extends Tt{constructor(t){if(super({type:Tt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new R);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,s){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=t[l]-r,s[l]=t[l]+r}}};var WI=new R,qI=new R;var XI=new R,YI=new R,KI=new R,$I=new R,ZI=new R,jI=new R,JI=new R;var Cc=class extends Tt{constructor(){super({type:Tt.types.PLANE}),this.worldNormal=new R,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new R),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,s){Ui.set(0,0,1),e.vmult(Ui,Ui);let r=Number.MAX_VALUE;n.set(-r,-r,-r),s.set(r,r,r),Ui.x===1?s.x=t.x:Ui.x===-1&&(n.x=t.x),Ui.y===1?s.y=t.y:Ui.y===-1&&(n.y=t.y),Ui.z===1?s.z=t.z:Ui.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},Ui=new R;var QI=new R,tP=new R,eP=new R,nP=new R,iP=new R,sP=new R,rP=new R,oP=new R,aP=new R;var lP=new R,cP=new Rn;var uP=new R,hP=new Rn,dP=new R,fP=new R,pP=new R,mP=new R,gP=new R,xP=new R,yP=new R,vP=new Rn,_P=new R,MP=new oe,bP=new Rn,xd=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},yd=class extends xd{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,s=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,u=t,d,h,f,p,x,m;if(a!==0)for(let _=0;_!==c;_++)l[_].updateSolveMassProperties();let g=Jb,v=Qb,b=jb;g.length=a,v.length=a,b.length=a;for(let _=0;_!==a;_++){let w=o[_];b[_]=0,v[_]=w.computeB(u),g[_]=1/w.computeC()}if(a!==0){for(let M=0;M!==c;M++){let y=l[M],S=y.vlambda,I=y.wlambda;S.set(0,0,0),I.set(0,0,0)}for(n=0;n!==s;n++){p=0;for(let M=0;M!==a;M++){let y=o[M];d=v[M],h=g[M],m=b[M],x=y.computeGWlambda(),f=h*(d-x-y.eps*m),m+f<y.minForce?f=y.minForce-m:m+f>y.maxForce&&(f=y.maxForce-m),b[M]+=f,p+=f>0?f:-f,y.addToWlambda(f)}if(p*p<r)break}for(let M=0;M!==c;M++){let y=l[M],S=y.velocity,I=y.angularVelocity;y.vlambda.vmul(y.linearFactor,y.vlambda),S.vadd(y.vlambda,S),y.wlambda.vmul(y.angularFactor,y.wlambda),I.vadd(y.wlambda,I)}let _=o.length,w=1/u;for(;_--;)o[_].multiplier=b[_]*w}return n}},jb=[],Jb=[],Qb=[];var SP=Yt.STATIC;var vd=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},_d=class extends vd{constructor(){super(...arguments),this.type=R}constructObject(){return new R}},ge={sphereSphere:Tt.types.SPHERE,spherePlane:Tt.types.SPHERE|Tt.types.PLANE,boxBox:Tt.types.BOX|Tt.types.BOX,sphereBox:Tt.types.SPHERE|Tt.types.BOX,planeBox:Tt.types.PLANE|Tt.types.BOX,convexConvex:Tt.types.CONVEXPOLYHEDRON,sphereConvex:Tt.types.SPHERE|Tt.types.CONVEXPOLYHEDRON,planeConvex:Tt.types.PLANE|Tt.types.CONVEXPOLYHEDRON,boxConvex:Tt.types.BOX|Tt.types.CONVEXPOLYHEDRON,sphereHeightfield:Tt.types.SPHERE|Tt.types.HEIGHTFIELD,boxHeightfield:Tt.types.BOX|Tt.types.HEIGHTFIELD,convexHeightfield:Tt.types.CONVEXPOLYHEDRON|Tt.types.HEIGHTFIELD,sphereParticle:Tt.types.PARTICLE|Tt.types.SPHERE,planeParticle:Tt.types.PLANE|Tt.types.PARTICLE,boxParticle:Tt.types.BOX|Tt.types.PARTICLE,convexParticle:Tt.types.PARTICLE|Tt.types.CONVEXPOLYHEDRON,cylinderCylinder:Tt.types.CYLINDER,sphereCylinder:Tt.types.SPHERE|Tt.types.CYLINDER,planeCylinder:Tt.types.PLANE|Tt.types.CYLINDER,boxCylinder:Tt.types.BOX|Tt.types.CYLINDER,convexCylinder:Tt.types.CONVEXPOLYHEDRON|Tt.types.CYLINDER,heightfieldCylinder:Tt.types.HEIGHTFIELD|Tt.types.CYLINDER,particleCylinder:Tt.types.PARTICLE|Tt.types.CYLINDER,sphereTrimesh:Tt.types.SPHERE|Tt.types.TRIMESH,planeTrimesh:Tt.types.PLANE|Tt.types.TRIMESH},Md=class{get[ge.sphereSphere](){return this.sphereSphere}get[ge.spherePlane](){return this.spherePlane}get[ge.boxBox](){return this.boxBox}get[ge.sphereBox](){return this.sphereBox}get[ge.planeBox](){return this.planeBox}get[ge.convexConvex](){return this.convexConvex}get[ge.sphereConvex](){return this.sphereConvex}get[ge.planeConvex](){return this.planeConvex}get[ge.boxConvex](){return this.boxConvex}get[ge.sphereHeightfield](){return this.sphereHeightfield}get[ge.boxHeightfield](){return this.boxHeightfield}get[ge.convexHeightfield](){return this.convexHeightfield}get[ge.sphereParticle](){return this.sphereParticle}get[ge.planeParticle](){return this.planeParticle}get[ge.boxParticle](){return this.boxParticle}get[ge.convexParticle](){return this.convexParticle}get[ge.cylinderCylinder](){return this.convexConvex}get[ge.sphereCylinder](){return this.sphereConvex}get[ge.planeCylinder](){return this.planeConvex}get[ge.boxCylinder](){return this.boxConvex}get[ge.convexCylinder](){return this.convexConvex}get[ge.heightfieldCylinder](){return this.heightfieldCylinder}get[ge.particleCylinder](){return this.particleCylinder}get[ge.sphereTrimesh](){return this.sphereTrimesh}get[ge.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new _d,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,s,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new gd(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&s.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,u=s.material||e.material;return c&&u&&c.restitution>=0&&u.restitution>=0&&(a.restitution=c.restitution*u.restitution),a.si=r||n,a.sj=o||s,a}createFrictionEquationsFromContact(t,e){let n=t.bi,s=t.bj,r=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,u=r.material||n.material,d=o.material||s.material;if(u&&d&&u.friction>=0&&d.friction>=0&&(c=u.friction*d.friction),c>0){let h=c*(a.frictionGravity||a.gravity).length(),f=n.invMass+s.invMass;f>0&&(f=1/f);let p=this.frictionEquationPool,x=p.length?p.pop():new Ec(n,s,h*f),m=p.length?p.pop():new Ec(n,s,h*f);return x.bi=m.bi=n,x.bj=m.bj=s,x.minForce=m.minForce=-h*f,x.maxForce=m.maxForce=h*f,x.ri.copy(t.ri),x.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(x.t,m.t),x.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),x.enabled=m.enabled=t.enabled,e.push(x,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],s=this.frictionResult[this.frictionResult.length-1];Ns.setZero(),Er.setZero(),Rr.setZero();let r=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==r?(Ns.vadd(e.ni,Ns),Er.vadd(e.ri,Er),Rr.vadd(e.rj,Rr)):(Ns.vsub(e.ni,Ns),Er.vadd(e.rj,Er),Rr.vadd(e.ri,Rr));let o=1/t;Er.scale(o,n.ri),Rr.scale(o,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),Ns.normalize(),Ns.tangents(n.t,s.t)}getContacts(t,e,n,s,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=s,this.frictionResult=o;let l=nS,c=iS,u=tS,d=eS;for(let h=0,f=t.length;h!==f;h++){let p=t[h],x=e[h],m=null;p.material&&x.material&&(m=n.getContactMaterial(p.material,x.material)||null);let g=p.type&Yt.KINEMATIC&&x.type&Yt.STATIC||p.type&Yt.STATIC&&x.type&Yt.KINEMATIC||p.type&Yt.KINEMATIC&&x.type&Yt.KINEMATIC;for(let v=0;v<p.shapes.length;v++){p.quaternion.mult(p.shapeOrientations[v],l),p.quaternion.vmult(p.shapeOffsets[v],u),u.vadd(p.position,u);let b=p.shapes[v];for(let _=0;_<x.shapes.length;_++){x.quaternion.mult(x.shapeOrientations[_],c),x.quaternion.vmult(x.shapeOffsets[_],d),d.vadd(x.position,d);let w=x.shapes[_];if(!(b.collisionFilterMask&w.collisionFilterGroup&&w.collisionFilterMask&b.collisionFilterGroup)||u.distanceTo(d)>b.boundingSphereRadius+w.boundingSphereRadius)continue;let M=null;b.material&&w.material&&(M=n.getContactMaterial(b.material,w.material)||null),this.currentContactMaterial=M||m||n.defaultContactMaterial;let y=b.type|w.type,S=this[y];if(S){let I=!1;b.type<w.type?I=S.call(this,b,w,u,d,l,c,p,x,b,w,g):I=S.call(this,w,b,d,u,c,l,x,p,b,w,g),I&&g&&(n.shapeOverlapKeeper.set(b.id,w.id),n.bodyOverlapKeeper.set(p.id,x.id))}}}}}sphereSphere(t,e,n,s,r,o,a,l,c,u,d){if(d)return n.distanceSquared(s)<(t.radius+e.radius)**2;let h=this.createContactEquation(a,l,t,e,c,u);s.vsub(n,h.ni),h.ni.normalize(),h.ri.copy(h.ni),h.rj.copy(h.ni),h.ri.scale(t.radius,h.ri),h.rj.scale(-e.radius,h.rj),h.ri.vadd(n,h.ri),h.ri.vsub(a.position,h.ri),h.rj.vadd(s,h.rj),h.rj.vsub(l.position,h.rj),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}spherePlane(t,e,n,s,r,o,a,l,c,u,d){let h=this.createContactEquation(a,l,t,e,c,u);if(h.ni.set(0,0,1),o.vmult(h.ni,h.ni),h.ni.negate(h.ni),h.ni.normalize(),h.ni.scale(t.radius,h.ri),n.vsub(s,Mc),h.ni.scale(h.ni.dot(Mc),xg),Mc.vsub(xg,h.rj),-Mc.dot(h.ni)<=t.radius){if(d)return!0;let f=h.ri,p=h.rj;f.vadd(n,f),f.vsub(a.position,f),p.vadd(s,p),p.vsub(l.position,p),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}}boxBox(t,e,n,s,r,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,s,r,o,a,l,t,e,d)}sphereBox(t,e,n,s,r,o,a,l,c,u,d){let h=this.v3pool,f=CS;n.vsub(s,bc),e.getSideNormals(f,o);let p=t.radius,x=!1,m=PS,g=LS,v=NS,b=null,_=0,w=0,M=0,y=null;for(let D=0,V=f.length;D!==V&&x===!1;D++){let X=AS;X.copy(f[D]);let H=X.length();X.normalize();let Q=bc.dot(X);if(Q<H+p&&Q>0){let lt=ES,st=RS;lt.copy(f[(D+1)%3]),st.copy(f[(D+2)%3]);let Vt=lt.length(),j=st.length();lt.normalize(),st.normalize();let xt=bc.dot(lt),wt=bc.dot(st);if(xt<Vt&&xt>-Vt&&wt<j&&wt>-j){let Pt=Math.abs(Q-H-p);if((y===null||Pt<y)&&(y=Pt,w=xt,M=wt,b=H,m.copy(X),g.copy(lt),v.copy(st),_++,d))return!0}}}if(_){x=!0;let D=this.createContactEquation(a,l,t,e,c,u);m.scale(-p,D.ri),D.ni.copy(m),D.ni.negate(D.ni),m.scale(b,m),g.scale(w,g),m.vadd(g,m),v.scale(M,v),m.vadd(v,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),D.rj.vadd(s,D.rj),D.rj.vsub(l.position,D.rj),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}let S=h.get(),I=IS;for(let D=0;D!==2&&!x;D++)for(let V=0;V!==2&&!x;V++)for(let X=0;X!==2&&!x;X++)if(S.set(0,0,0),D?S.vadd(f[0],S):S.vsub(f[0],S),V?S.vadd(f[1],S):S.vsub(f[1],S),X?S.vadd(f[2],S):S.vsub(f[2],S),s.vadd(S,I),I.vsub(n,I),I.lengthSquared()<p*p){if(d)return!0;x=!0;let H=this.createContactEquation(a,l,t,e,c,u);H.ri.copy(I),H.ri.normalize(),H.ni.copy(H.ri),H.ri.scale(p,H.ri),H.rj.copy(S),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),H.rj.vadd(s,H.rj),H.rj.vsub(l.position,H.rj),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult)}h.release(S),S=null;let A=h.get(),L=h.get(),O=h.get(),C=h.get(),N=h.get(),B=f.length;for(let D=0;D!==B&&!x;D++)for(let V=0;V!==B&&!x;V++)if(D%3!==V%3){f[V].cross(f[D],A),A.normalize(),f[D].vadd(f[V],L),O.copy(n),O.vsub(L,O),O.vsub(s,O);let X=O.dot(A);A.scale(X,C);let H=0;for(;H===D%3||H===V%3;)H++;N.copy(n),N.vsub(C,N),N.vsub(L,N),N.vsub(s,N);let Q=Math.abs(X),lt=N.length();if(Q<f[H].length()&&lt<p){if(d)return!0;x=!0;let st=this.createContactEquation(a,l,t,e,c,u);L.vadd(C,st.rj),st.rj.copy(st.rj),N.negate(st.ni),st.ni.normalize(),st.ri.copy(st.rj),st.ri.vadd(s,st.ri),st.ri.vsub(n,st.ri),st.ri.normalize(),st.ri.scale(p,st.ri),st.ri.vadd(n,st.ri),st.ri.vsub(a.position,st.ri),st.rj.vadd(s,st.rj),st.rj.vsub(l.position,st.rj),this.result.push(st),this.createFrictionEquationsFromContact(st,this.frictionResult)}}h.release(A,L,O,C,N)}planeBox(t,e,n,s,r,o,a,l,c,u,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,s,r,o,a,l,t,e,d)}convexConvex(t,e,n,s,r,o,a,l,c,u,d,h,f){let p=KS;if(!(n.distanceTo(s)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,r,s,o,p,h,f)){let x=[],m=$S;t.clipAgainstHull(n,r,e,s,o,p,-100,100,x);let g=0;for(let v=0;v!==x.length;v++){if(d)return!0;let b=this.createContactEquation(a,l,t,e,c,u),_=b.ri,w=b.rj;p.negate(b.ni),x[v].normal.negate(m),m.scale(x[v].depth,m),x[v].point.vadd(m,_),w.copy(x[v].point),_.vsub(n,_),w.vsub(s,w),_.vadd(n,_),_.vsub(a.position,_),w.vadd(s,w),w.vsub(l.position,w),this.result.push(b),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(b,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(t,e,n,s,r,o,a,l,c,u,d){let h=this.v3pool;n.vsub(s,OS);let f=e.faceNormals,p=e.faces,x=e.vertices,m=t.radius,g=!1;for(let v=0;v!==x.length;v++){let b=x[v],_=FS;o.vmult(b,_),s.vadd(_,_);let w=kS;if(_.vsub(n,w),w.lengthSquared()<m*m){if(d)return!0;g=!0;let M=this.createContactEquation(a,l,t,e,c,u);M.ri.copy(w),M.ri.normalize(),M.ni.copy(M.ri),M.ri.scale(m,M.ri),_.vsub(s,M.rj),M.ri.vadd(n,M.ri),M.ri.vsub(a.position,M.ri),M.rj.vadd(s,M.rj),M.rj.vsub(l.position,M.rj),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult);return}}for(let v=0,b=p.length;v!==b&&g===!1;v++){let _=f[v],w=p[v],M=US;o.vmult(_,M);let y=zS;o.vmult(x[w[0]],y),y.vadd(s,y);let S=VS;M.scale(-m,S),n.vadd(S,S);let I=GS;S.vsub(y,I);let A=I.dot(M),L=HS;if(n.vsub(y,L),A<0&&L.dot(M)>0){let O=[];for(let C=0,N=w.length;C!==N;C++){let B=h.get();o.vmult(x[w[C]],B),s.vadd(B,B),O.push(B)}if(TS(O,M,n)){if(d)return!0;g=!0;let C=this.createContactEquation(a,l,t,e,c,u);M.scale(-m,C.ri),M.negate(C.ni);let N=h.get();M.scale(-A,N);let B=h.get();M.scale(-m,B),n.vsub(s,C.rj),C.rj.vadd(B,C.rj),C.rj.vadd(N,C.rj),C.rj.vadd(s,C.rj),C.rj.vsub(l.position,C.rj),C.ri.vadd(n,C.ri),C.ri.vsub(a.position,C.ri),h.release(N),h.release(B),this.result.push(C),this.createFrictionEquationsFromContact(C,this.frictionResult);for(let D=0,V=O.length;D!==V;D++)h.release(O[D]);return}else for(let C=0;C!==w.length;C++){let N=h.get(),B=h.get();o.vmult(x[w[(C+1)%w.length]],N),o.vmult(x[w[(C+2)%w.length]],B),s.vadd(N,N),s.vadd(B,B);let D=BS;B.vsub(N,D);let V=DS;D.unit(V);let X=h.get(),H=h.get();n.vsub(N,H);let Q=H.dot(V);V.scale(Q,X),X.vadd(N,X);let lt=h.get();if(X.vsub(n,lt),Q>0&&Q*Q<D.lengthSquared()&&lt.lengthSquared()<m*m){if(d)return!0;let st=this.createContactEquation(a,l,t,e,c,u);X.vsub(s,st.rj),X.vsub(n,st.ni),st.ni.normalize(),st.ni.scale(m,st.ri),st.rj.vadd(s,st.rj),st.rj.vsub(l.position,st.rj),st.ri.vadd(n,st.ri),st.ri.vsub(a.position,st.ri),this.result.push(st),this.createFrictionEquationsFromContact(st,this.frictionResult);for(let Vt=0,j=O.length;Vt!==j;Vt++)h.release(O[Vt]);h.release(N),h.release(B),h.release(X),h.release(lt),h.release(H);return}h.release(N),h.release(B),h.release(X),h.release(lt),h.release(H)}for(let C=0,N=O.length;C!==N;C++)h.release(O[C])}}}planeConvex(t,e,n,s,r,o,a,l,c,u,d){let h=WS,f=qS;f.set(0,0,1),r.vmult(f,f);let p=0,x=XS;for(let m=0;m!==e.vertices.length;m++)if(h.copy(e.vertices[m]),o.vmult(h,h),s.vadd(h,h),h.vsub(n,x),f.dot(x)<=0){if(d)return!0;let v=this.createContactEquation(a,l,t,e,c,u),b=YS;f.scale(f.dot(x),b),h.vsub(b,b),b.vsub(n,v.ri),v.ni.copy(f),h.vsub(s,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(s,v.rj),v.rj.vsub(l.position,v.rj),this.result.push(v),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(t,e,n,s,r,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,d)}sphereHeightfield(t,e,n,s,r,o,a,l,c,u,d){let h=e.data,f=t.radius,p=e.elementSize,x=aw,m=ow;oe.pointToLocalFrame(s,o,n,m);let g=Math.floor((m.x-f)/p)-1,v=Math.ceil((m.x+f)/p)+1,b=Math.floor((m.y-f)/p)-1,_=Math.ceil((m.y+f)/p)+1;if(v<0||_<0||g>h.length||b>h[0].length)return;g<0&&(g=0),v<0&&(v=0),b<0&&(b=0),_<0&&(_=0),g>=h.length&&(g=h.length-1),v>=h.length&&(v=h.length-1),_>=h[0].length&&(_=h[0].length-1),b>=h[0].length&&(b=h[0].length-1);let w=[];e.getRectMinMax(g,b,v,_,w);let M=w[0],y=w[1];if(m.z-f>y||m.z+f<M)return;let S=this.result;for(let I=g;I<v;I++)for(let A=b;A<_;A++){let L=S.length,O=!1;if(e.getConvexTrianglePillar(I,A,!1),oe.pointToWorldFrame(s,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(O=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,l,t,e,d)),d&&O||(e.getConvexTrianglePillar(I,A,!0),oe.pointToWorldFrame(s,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(O=this.sphereConvex(t,e.pillarConvex,n,x,r,o,a,l,t,e,d)),d&&O))return!0;if(S.length-L>2)return}}boxHeightfield(t,e,n,s,r,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,d)}convexHeightfield(t,e,n,s,r,o,a,l,c,u,d){let h=e.data,f=e.elementSize,p=t.boundingSphereRadius,x=sw,m=rw,g=iw;oe.pointToLocalFrame(s,o,n,g);let v=Math.floor((g.x-p)/f)-1,b=Math.ceil((g.x+p)/f)+1,_=Math.floor((g.y-p)/f)-1,w=Math.ceil((g.y+p)/f)+1;if(b<0||w<0||v>h.length||_>h[0].length)return;v<0&&(v=0),b<0&&(b=0),_<0&&(_=0),w<0&&(w=0),v>=h.length&&(v=h.length-1),b>=h.length&&(b=h.length-1),w>=h[0].length&&(w=h[0].length-1),_>=h[0].length&&(_=h[0].length-1);let M=[];e.getRectMinMax(v,_,b,w,M);let y=M[0],S=M[1];if(!(g.z-p>S||g.z+p<y))for(let I=v;I<b;I++)for(let A=_;A<w;A++){let L=!1;if(e.getConvexTrianglePillar(I,A,!1),oe.pointToWorldFrame(s,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,l,null,null,d,m,null)),d&&L||(e.getConvexTrianglePillar(I,A,!0),oe.pointToWorldFrame(s,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(L=this.convexConvex(t,e.pillarConvex,n,x,r,o,a,l,null,null,d,m,null)),d&&L))return!0}}sphereParticle(t,e,n,s,r,o,a,l,c,u,d){let h=QS;if(h.set(0,0,1),s.vsub(n,h),h.lengthSquared()<=t.radius*t.radius){if(d)return!0;let p=this.createContactEquation(l,a,e,t,c,u);h.normalize(),p.rj.copy(h),p.rj.scale(t.radius,p.rj),p.ni.copy(h),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(t,e,n,s,r,o,a,l,c,u,d){let h=ZS;h.set(0,0,1),a.quaternion.vmult(h,h);let f=jS;if(s.vsub(a.position,f),h.dot(f)<=0){if(d)return!0;let x=this.createContactEquation(l,a,e,t,c,u);x.ni.copy(h),x.ni.negate(x.ni),x.ri.set(0,0,0);let m=JS;h.scale(h.dot(s),m),s.vsub(m,m),x.rj.copy(m),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,s,r,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,s,r,o,a,l,t,e,d)}convexParticle(t,e,n,s,r,o,a,l,c,u,d){let h=-1,f=ew,p=nw,x=null,m=tw;if(m.copy(s),m.vsub(n,m),r.conjugate(yg),yg.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,r),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(r);for(let g=0,v=t.faces.length;g!==v;g++){let b=[t.worldVertices[t.faces[g][0]]],_=t.worldFaceNormals[g];s.vsub(b[0],vg);let w=-_.dot(vg);if(x===null||Math.abs(w)<Math.abs(x)){if(d)return!0;x=w,h=g,f.copy(_)}}if(h!==-1){let g=this.createContactEquation(l,a,e,t,c,u);f.scale(x,p),p.vadd(s,p),p.vsub(n,p),g.rj.copy(p),f.negate(g.ni),g.ri.set(0,0,0);let v=g.ri,b=g.rj;v.vadd(s,v),v.vsub(l.position,v),b.vadd(n,b),b.vsub(a.position,b),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,s,r,o,a,l,c,u,d){return this.convexHeightfield(e,t,s,n,o,r,l,a,c,u,d)}particleCylinder(t,e,n,s,r,o,a,l,c,u,d){return this.convexParticle(e,t,s,n,o,r,l,a,c,u,d)}sphereTrimesh(t,e,n,s,r,o,a,l,c,u,d){let h=hS,f=dS,p=fS,x=pS,m=mS,g=gS,v=_S,b=uS,_=lS,w=MS;oe.pointToLocalFrame(s,o,n,m);let M=t.radius;v.lowerBound.set(m.x-M,m.y-M,m.z-M),v.upperBound.set(m.x+M,m.y+M,m.z+M),e.getTrianglesInAABB(v,w);let y=cS,S=t.radius*t.radius;for(let C=0;C<w.length;C++)for(let N=0;N<3;N++)if(e.getVertex(e.indices[w[C]*3+N],y),y.vsub(m,_),_.lengthSquared()<=S){if(b.copy(y),oe.pointToWorldFrame(s,o,b,y),y.vsub(n,_),d)return!0;let B=this.createContactEquation(a,l,t,e,c,u);B.ni.copy(_),B.ni.normalize(),B.ri.copy(B.ni),B.ri.scale(t.radius,B.ri),B.ri.vadd(n,B.ri),B.ri.vsub(a.position,B.ri),B.rj.copy(y),B.rj.vsub(l.position,B.rj),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}for(let C=0;C<w.length;C++)for(let N=0;N<3;N++){e.getVertex(e.indices[w[C]*3+N],h),e.getVertex(e.indices[w[C]*3+(N+1)%3],f),f.vsub(h,p),m.vsub(f,g);let B=g.dot(p);m.vsub(h,g);let D=g.dot(p);if(D>0&&B<0&&(m.vsub(h,g),x.copy(p),x.normalize(),D=g.dot(x),x.scale(D,g),g.vadd(h,g),g.distanceTo(m)<t.radius)){if(d)return!0;let X=this.createContactEquation(a,l,t,e,c,u);g.vsub(m,X.ni),X.ni.normalize(),X.ni.scale(t.radius,X.ri),X.ri.vadd(n,X.ri),X.ri.vsub(a.position,X.ri),oe.pointToWorldFrame(s,o,g,g),g.vsub(l.position,X.rj),oe.vectorToWorldFrame(o,X.ni,X.ni),oe.vectorToWorldFrame(o,X.ri,X.ri),this.result.push(X),this.createFrictionEquationsFromContact(X,this.frictionResult)}}let I=xS,A=yS,L=vS,O=aS;for(let C=0,N=w.length;C!==N;C++){e.getTriangleVertices(w[C],I,A,L),e.getNormal(w[C],O),m.vsub(I,g);let B=g.dot(O);if(O.scale(B,g),m.vsub(g,g),B=g.distanceTo(m),Hn.pointInTriangle(g,I,A,L)&&B<t.radius){if(d)return!0;let D=this.createContactEquation(a,l,t,e,c,u);g.vsub(m,D.ni),D.ni.normalize(),D.ni.scale(t.radius,D.ri),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),oe.pointToWorldFrame(s,o,g,g),g.vsub(l.position,D.rj),oe.vectorToWorldFrame(o,D.ni,D.ni),oe.vectorToWorldFrame(o,D.ri,D.ri),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult)}}w.length=0}planeTrimesh(t,e,n,s,r,o,a,l,c,u,d){let h=new R,f=sS;f.set(0,0,1),r.vmult(f,f);for(let p=0;p<e.vertices.length/3;p++){e.getVertex(p,h);let x=new R;x.copy(h),oe.pointToWorldFrame(s,o,x,h);let m=rS;if(h.vsub(n,m),f.dot(m)<=0){if(d)return!0;let v=this.createContactEquation(a,l,t,e,c,u);v.ni.copy(f);let b=oS;f.scale(m.dot(f),b),h.vsub(b,b),v.ri.copy(b),v.ri.vsub(a.position,v.ri),v.rj.copy(h),v.rj.vsub(l.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}},Ns=new R,Er=new R,Rr=new R,tS=new R,eS=new R,nS=new un,iS=new un,sS=new R,rS=new R,oS=new R,aS=new R,lS=new R;new R;var cS=new R,uS=new R,hS=new R,dS=new R,fS=new R,pS=new R,mS=new R,gS=new R,xS=new R,yS=new R,vS=new R,_S=new Rn,MS=[],Mc=new R,xg=new R,bS=new R,SS=new R,wS=new R;function TS(i,t,e){let n=null,s=i.length;for(let r=0;r!==s;r++){let o=i[r],a=bS;i[(r+1)%s].vsub(o,a);let l=SS;a.cross(t,l);let c=wS;e.vsub(o,c);let u=l.dot(c);if(n===null||u>0&&n===!0||u<=0&&n===!1){n===null&&(n=u>0);continue}else return!1}return!0}var bc=new R,AS=new R,ES=new R,RS=new R,CS=[new R,new R,new R,new R,new R,new R],IS=new R,PS=new R,LS=new R,NS=new R,OS=new R,BS=new R,DS=new R,kS=new R,FS=new R,US=new R,zS=new R,VS=new R,GS=new R,HS=new R;new R;new R;var WS=new R,qS=new R,XS=new R,YS=new R,KS=new R,$S=new R,ZS=new R,jS=new R,JS=new R,QS=new R,yg=new un,tw=new R;new R;var ew=new R,vg=new R,nw=new R,iw=new R,sw=new R,rw=[0],ow=new R,aw=new R,Ic=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),s=this.current,r=0;for(;n>s[r];)r++;if(n!==s[r]){for(let o=s.length-1;o>=r;o--)s[o+1]=s[o];s[r]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,s=this.previous,r=n.length,o=s.length,a=0;for(let l=0;l<r;l++){let c=!1,u=n[l];for(;u>s[a];)a++;c=u===s[a],c||_g(t,u)}a=0;for(let l=0;l<o;l++){let c=!1,u=s[l];for(;u>n[a];)a++;c=n[a]===u,c||_g(e,u)}}};function _g(i,t){i.push((t&4294901760)>>16,t&65535)}var ud=(i,t)=>i<t?`${i}-${t}`:`${t}-${i}`,bd=class{constructor(){this.data={keys:[]}}get(t,e){let n=ud(t,e);return this.data[n]}set(t,e,n){let s=ud(t,e);this.get(t,e)||this.data.keys.push(s),this.data[s]=n}delete(t,e){let n=ud(t,e),s=this.data.keys.indexOf(n);s!==-1&&this.data.keys.splice(s,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},Pc=class extends wc{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new R,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new R,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new pd,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new yd,this.constraints=[],this.narrowphase=new Md(this),this.collisionMatrix=new Sc,this.collisionMatrixPrevious=new Sc,this.bodyOverlapKeeper=new Ic,this.shapeOverlapKeeper=new Ic,this.contactmaterials=[],this.contactMaterialTable=new bd,this.defaultMaterial=new Pr("default"),this.defaultContactMaterial=new Ir(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Cr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,s){return n===void 0&&(n={}),n.mode=Hn.ALL,n.from=t,n.to=e,n.callback=s,hd.intersectWorld(this,n)}raycastAny(t,e,n,s){return n===void 0&&(n={}),n.mode=Hn.ANY,n.from=t,n.to=e,n.result=s,hd.intersectWorld(this,n)}raycastClosest(t,e,n,s){return n===void 0&&(n={}),n.mode=Hn.CLOSEST,n.from=t,n.to=e,n.result=s,hd.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Yt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,s=n.indexOf(t);if(s!==-1){n.splice(s,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let s=e[n].shapes;for(let r=0;r<s.length;r++){let o=s[r];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Be.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let s=n-this.lastCallTime;this.step(t,s,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let s=Be.now(),r=0;for(;this.accumulator>=t&&r<n&&(this.internalStep(t),this.accumulator-=t,r++,!(Be.now()-s>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=dw,s=fw,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,u=this.profile,d=Yt.DYNAMIC,h=-1/0,f=this.constraints,p=hw;l.length();let x=l.x,m=l.y,g=l.z,v=0;for(c&&(h=Be.now()),v=0;v!==r;v++){let C=o[v];if(C.type===d){let N=C.force,B=C.mass;N.x+=B*x,N.y+=B*m,N.z+=B*g}}for(let C=0,N=this.subsystems.length;C!==N;C++)this.subsystems[C].update();c&&(h=Be.now()),n.length=0,s.length=0,this.broadphase.collisionPairs(this,n,s),c&&(u.broadphase=Be.now()-h);let b=f.length;for(v=0;v!==b;v++){let C=f[v];if(!C.collideConnected)for(let N=n.length-1;N>=0;N-=1)(C.bodyA===n[N]&&C.bodyB===s[N]||C.bodyB===n[N]&&C.bodyA===s[N])&&(n.splice(N,1),s.splice(N,1))}this.collisionMatrixTick(),c&&(h=Be.now());let _=uw,w=e.length;for(v=0;v!==w;v++)_.push(e[v]);e.length=0;let M=this.frictionEquations.length;for(v=0;v!==M;v++)p.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,s,this,e,_,this.frictionEquations,p),c&&(u.narrowphase=Be.now()-h),c&&(h=Be.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);let y=e.length;for(let C=0;C!==y;C++){let N=e[C],B=N.bi,D=N.bj,V=N.si,X=N.sj,H;if(B.material&&D.material?H=this.getContactMaterial(B.material,D.material)||this.defaultContactMaterial:H=this.defaultContactMaterial,H.friction,B.material&&D.material&&(B.material.friction>=0&&D.material.friction>=0&&B.material.friction*D.material.friction,B.material.restitution>=0&&D.material.restitution>=0&&(N.restitution=B.material.restitution*D.material.restitution)),a.addEquation(N),B.allowSleep&&B.type===Yt.DYNAMIC&&B.sleepState===Yt.SLEEPING&&D.sleepState===Yt.AWAKE&&D.type!==Yt.STATIC){let Q=D.velocity.lengthSquared()+D.angularVelocity.lengthSquared(),lt=D.sleepSpeedLimit**2;Q>=lt*2&&(B.wakeUpAfterNarrowphase=!0)}if(D.allowSleep&&D.type===Yt.DYNAMIC&&D.sleepState===Yt.SLEEPING&&B.sleepState===Yt.AWAKE&&B.type!==Yt.STATIC){let Q=B.velocity.lengthSquared()+B.angularVelocity.lengthSquared(),lt=B.sleepSpeedLimit**2;Q>=lt*2&&(D.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(B,D,!0),this.collisionMatrixPrevious.get(B,D)||(Go.body=D,Go.contact=N,B.dispatchEvent(Go),Go.body=B,D.dispatchEvent(Go)),this.bodyOverlapKeeper.set(B.id,D.id),this.shapeOverlapKeeper.set(V.id,X.id)}for(this.emitContactEvents(),c&&(u.makeContactConstraints=Be.now()-h,h=Be.now()),v=0;v!==r;v++){let C=o[v];C.wakeUpAfterNarrowphase&&(C.wakeUp(),C.wakeUpAfterNarrowphase=!1)}for(b=f.length,v=0;v!==b;v++){let C=f[v];C.update();for(let N=0,B=C.equations.length;N!==B;N++){let D=C.equations[N];a.addEquation(D)}}a.solve(t,this),c&&(u.solve=Be.now()-h),a.removeAllEquations();let S=Math.pow;for(v=0;v!==r;v++){let C=o[v];if(C.type&d){let N=S(1-C.linearDamping,t),B=C.velocity;B.scale(N,B);let D=C.angularVelocity;if(D){let V=S(1-C.angularDamping,t);D.scale(V,D)}}}this.dispatchEvent(cw),c&&(h=Be.now());let A=this.stepnumber%(this.quatNormalizeSkip+1)===0,L=this.quatNormalizeFast;for(v=0;v!==r;v++)o[v].integrate(t,A,L);this.clearForces(),this.broadphase.dirty=!0,c&&(u.integrate=Be.now()-h),this.stepnumber+=1,this.dispatchEvent(lw);let O=!0;if(this.allowSleep)for(O=!1,v=0;v!==r;v++){let C=o[v];C.sleepTick(this.time),C.sleepState!==Yt.SLEEPING&&(O=!0)}this.hasActiveBodies=O}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(zi,Vi),t){for(let r=0,o=zi.length;r<o;r+=2)Ho.bodyA=this.getBodyById(zi[r]),Ho.bodyB=this.getBodyById(zi[r+1]),this.dispatchEvent(Ho);Ho.bodyA=Ho.bodyB=null}if(e){for(let r=0,o=Vi.length;r<o;r+=2)Wo.bodyA=this.getBodyById(Vi[r]),Wo.bodyB=this.getBodyById(Vi[r+1]),this.dispatchEvent(Wo);Wo.bodyA=Wo.bodyB=null}zi.length=Vi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),s=this.hasAnyEventListener("endShapeContact");if((n||s)&&this.shapeOverlapKeeper.getDiff(zi,Vi),n){for(let r=0,o=zi.length;r<o;r+=2){let a=this.getShapeById(zi[r]),l=this.getShapeById(zi[r+1]);Gi.shapeA=a,Gi.shapeB=l,a&&(Gi.bodyA=a.body),l&&(Gi.bodyB=l.body),this.dispatchEvent(Gi)}Gi.bodyA=Gi.bodyB=Gi.shapeA=Gi.shapeB=null}if(s){for(let r=0,o=Vi.length;r<o;r+=2){let a=this.getShapeById(Vi[r]),l=this.getShapeById(Vi[r+1]);Hi.shapeA=a,Hi.shapeB=l,a&&(Hi.bodyA=a.body),l&&(Hi.bodyB=l.body),this.dispatchEvent(Hi)}Hi.bodyA=Hi.bodyB=Hi.shapeA=Hi.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let s=t[n];s.force,s.torque,s.force.set(0,0,0),s.torque.set(0,0,0)}}};new Rn;var hd=new Hn,Be=globalThis.performance||{};if(!Be.now){let i=Date.now();Be.timing&&Be.timing.navigationStart&&(i=Be.timing.navigationStart),Be.now=()=>Date.now()-i}new R;var lw={type:"postStep"},cw={type:"preStep"},Go={type:Yt.COLLIDE_EVENT_NAME,body:null,contact:null},uw=[],hw=[],dw=[],fw=[],zi=[],Vi=[],Ho={type:"beginContact",bodyA:null,bodyB:null},Wo={type:"endContact",bodyA:null,bodyB:null},Gi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Hi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var Yo=60,Wi=(1+5**.5)/2,hs=[-1,1],Rg=hs.flatMap(i=>hs.flatMap(t=>hs.map(e=>[i,t,e]))),mw={4:[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]],6:Rg,8:[0,1,2].flatMap(i=>hs.map(t=>[0,1,2].map(e=>i===e?t:0))),10:[[0,0,1],[0,0,-1],...Array.from({length:10},(i,t)=>[Math.cos(t*Math.PI/5),Math.sin(t*Math.PI/5),(t%2?1:-1)*(1-Math.cos(Math.PI/5))/(1+Math.cos(Math.PI/5))])],12:[...Rg,...hs.flatMap(i=>hs.flatMap(t=>[[0,i/Wi,t*Wi],[i/Wi,t*Wi,0],[t*Wi,0,i/Wi]]))],20:hs.flatMap(i=>hs.flatMap(t=>[[0,i,t*Wi],[i,t*Wi,0],[t*Wi,0,i]]))},gw={4:1.12,6:1.08,8:1.02,10:1.05,12:1.06,20:1.12},Ad={};function Ko(i){if(Ad[i])return Ad[i];let t=mw[i].map(l=>new F(...l)),e=gw[i]/t[0].length();t.forEach(l=>l.multiplyScalar(e));let n=[],s=new F;for(let l=0;l<t.length;l++)for(let c=l+1;c<t.length;c++)for(let u=c+1;u<t.length;u++){if(s.subVectors(t[c],t[l]).cross(t[u].clone().sub(t[l])),s.length()<1e-6)continue;s.normalize();let d=s.dot(t[l]);if(d<0&&(s.negate(),d=-d),t.some(g=>g.dot(s)>d+1e-4)||n.some(g=>g.n.dot(s)>.9999))continue;let h=t.map((g,v)=>v).filter(g=>t[g].dot(s)>d-1e-4),f=h.reduce((g,v)=>g.add(t[v]),new F).divideScalar(h.length),p=t[h[0]].clone().sub(f).normalize(),x=s.clone().cross(p),m=g=>{let v=t[g].clone().sub(f);return Math.atan2(v.dot(x),v.dot(p))};n.push({n:s.clone(),m:f,u:d,k:h.sort((g,v)=>m(g)-m(v))})}for(let l of n){let c=i===10?t[l.k.find(u=>u<2)].clone().sub(l.m).negate():t[l.k[0]].clone().sub(l.m);i===6&&c.add(t[l.k[1]]).sub(l.m),l.y=c.normalize()}let r=i===4?t.map(l=>l.clone().normalize()):n.map(l=>l.n),o=[],a=1;return r.forEach((l,c)=>{if(o[c])return;o[c]=a;let u=r.findIndex(d=>d.dot(l)<-.999);u>=0&&(o[u]=r.length+1-a),a++}),Ad[i]={v:t,yuz:n,yon:r,ad:o,ic:Math.min(...n.map(l=>l.u))}}function wi(i){let t=0;for(let e of i)t=Math.imul(t^e.charCodeAt(0),2654435761)>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/2**32}}function Cg(i,t,e){let n;for(let s=0;s<6;s++){let r=new Pc({gravity:new R(0,-58,0),allowSleep:!0}),o=new Pr;r.solver.iterations=12,r.addContactMaterial(new Ir(o,o,{friction:.32,restitution:.42}));let a=(A,L,O)=>{let C=new Yt({mass:0,material:o,shape:new Cc,collisionFilterGroup:1,collisionFilterMask:7});return C.quaternion.setFromEuler(...O),C.position.set(A,0,L),r.addBody(C),C},l=a(0,0,[-Math.PI/2,0,0]);a(-6,0,[0,Math.PI/2,0]),a(6,0,[0,-Math.PI/2,0]),a(0,-3.3,[0,0,0]);let c=Math.PI*(.3+t()*.4),u=Math.cos(c)*9,d=8.6,h=(t()-.5)*2.4,f=-.6+(t()-.5),p=Math.hypot(h-u,f-d),x=(h-u)/p,m=(f-d)/p,g=14.8+t()*3,v=Math.max(3,Math.ceil(Math.sqrt(i.length))),b=[],_=0,w=i.map((A,L)=>{let O=Ko(A.b),C=new Yt({mass:1,material:o,linearDamping:.26,angularDamping:.34,sleepSpeedLimit:.35,sleepTimeLimit:.1,collisionFilterGroup:6,collisionFilterMask:7}),N=new qo({vertices:O.v.map(H=>new R(H.x*e,H.y*e,H.z*e)),faces:O.yuz.map(H=>H.k)});N.collisionFilterGroup=2,N.collisionFilterMask=1,C.addShape(N);let B=new Rc(O.ic*e*1.14);B.collisionFilterGroup=4,B.collisionFilterMask=4,C.addShape(B);let D=(L%v-(Math.min(v,i.length)-1)/2)*2.1*e,V=Math.floor(L/v);C.position.set(u-m*D-x*V*1.9*e,2.6+t()*1.2,d+x*D-m*V*1.9*e),C.quaternion.setFromEuler(t()*6.3,t()*6.3,t()*6.3);let X=g*(.92+t()*.16);return C.velocity.set(x*X+(t()-.5)*2,1.5+t()*2.5,m*X+(t()-.5)*2),C.angularVelocity.set(m*X*1.3+(t()-.5)*8,(t()-.5)*14,-x*X*1.3+(t()-.5)*8),C.addEventListener("collide",H=>{let Q=Math.abs(H.contact.getImpactVelocityAlongNormal());Q>4&&H.body===l&&b.push({n:_,i:L,x:C.position.x,z:C.position.z,g:Q})}),r.addBody(C),C}),M=w.map(()=>[]);for(;_<Yo*5&&(r.step(1/Yo),w.forEach((A,L)=>M[L].push([A.position.x,A.position.y,A.position.z,A.quaternion.x,A.quaternion.y,A.quaternion.z,A.quaternion.w])),!w.every(A=>A.sleepState===Yt.SLEEPING));_++);let y=new le,S=new F,I=!1;if(n=i.map((A,L)=>{let O=M[L],C=O.at(-1);y.set(C[3],C[4],C[5],C[6]);let N=-2,B=0;Ko(A.b).yon.forEach((V,X)=>{let H=S.copy(V).applyQuaternion(y).y;H>N&&(N=H,B=X)}),(N<.985||Math.abs(C[0])>6.4||C[2]>6)&&(I=!0);let D=O.length-1;for(;D>0;){let V=O[D-1];if(Math.hypot(V[0]-C[0],V[1]-C[1],V[2]-C[2])>.05||Math.abs(V[3]*C[3]+V[4]*C[4]+V[5]*C[5]+V[6]*C[6])<.9992)break;D--}return{iz:O,ust:B,dur:D}}),n.carp=b,n.deneme=s,!I)break}return n}var Ti;function Lr(i=48){if(Ti)return Ti;let t=new Uint8Array(i**3*4),e=wi("duman");for(let[o,a]of[[0,[4,8,16]],[1,[3,6,12]],[3,[2,4,8]]]){let l=new Float32Array(i**3),c=1;for(let h of a){let f=Float32Array.from({length:h**3},e),p=Array.from({length:i},(x,m)=>{let g=m/i*h,v=Math.floor(g),b=g-v;return[v,(v+1)%h,b*b*(3-2*b)]});for(let x=0,m=0;x<i;x++)for(let g=0;g<i;g++)for(let v=0;v<i;v++,m++){let[b,_,w]=p[v],[M,y,S]=p[g],[I,A,L]=p[x],O=(C,N)=>f[N*h*h+C*h+b]*(1-w)+f[N*h*h+C*h+_]*w;l[m]+=c*((O(M,I)*(1-S)+O(y,I)*S)*(1-L)+(O(M,A)*(1-S)+O(y,A)*S)*L)}c*=.5}let u=9,d=-9;for(let h of l)u=Math.min(u,h),d=Math.max(d,h);for(let h=0;h<l.length;h++)t[h*4+o]=(l[h]-u)/(d-u)*255}let n=5,s=Array.from({length:n**3},()=>[e(),e(),e()]),r=o=>(o+n)%n;for(let o=0,a=0;o<i;o++)for(let l=0;l<i;l++)for(let c=0;c<i;c++,a++){let u=c/i*n,d=l/i*n,h=o/i*n,f=Math.floor(u),p=Math.floor(d),x=Math.floor(h),m=9,g=9;for(let v=-1;v<2;v++)for(let b=-1;b<2;b++)for(let _=-1;_<2;_++){let w=s[(r(x+v)*n+r(p+b))*n+r(f+_)],M=Math.hypot(f+_+w[0]-u,p+b+w[1]-d,x+v+w[2]-h);M<m?(g=m,m=M):M<g&&(g=M)}t[a*4+2]=Math.min(1,(g-m)*1.6)*255}return Ti=new gr(t,i,i,i),Ti.wrapS=Ti.wrapT=Ti.wrapR=dr,Ti.minFilter=Ti.magFilter=Ye,Ti.needsUpdate=!0,Ti}var Nr={5:{kor:"#6fd23c",renk:{uKoyu:"#04160a",uRenk:"#1c7a2c",uAcik:"#b9ee8a"},mat:{metalness:0,clearcoat:1,clearcoatRoughness:.16,envMapIntensity:.55},yazi:{color:"#f1ecc8",emissive:"#cfe89a",on:.42,az:.14}},6:{kor:"#d3121f",renk:{uKoyu:"#0b0205",uRenk:"#6e0410",uAcik:"#e22a30"},mat:{metalness:1,clearcoat:1,clearcoatRoughness:.1,envMapIntensity:.95},yazi:{color:"#efe6dc",emissive:"#e8d6cc",on:.42,az:.12}},7:{kor:"#a6d6e8",renk:{uKoyu:"#040508",uRenk:"#28313f",uAcik:"#c3d3dc"},mat:{metalness:1,clearcoat:0,clearcoatRoughness:.2,envMapIntensity:1.7},yazi:{color:"#cfe0ea",emissive:"#a6d6e8",on:.95,az:.3}},8:{kor:"#ff4f86",renk:{uKoyu:"#3d0619",uRenk:"#b52556",uAcik:"#ffc6d4"},mat:{metalness:0,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.8},yazi:{color:"#fff3ea",emissive:"#ffdfe0",on:.42,az:.16}},9:{kor:"#ff4a12",renk:{uKoyu:"#160706",uRenk:"#6b1410",uAcik:"#d8532c"},mat:{metalness:1,clearcoat:1,clearcoatRoughness:.3,envMapIntensity:1.2},yazi:{color:"#3a1006",emissive:"#ff6a26",on:1.9,az:.85,kor:!0}}},Ig=`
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
#endif`,Pg=`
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
`,Lg=`
#if TIP == 9
    gKor += (uKor * 1.8 + vec3(.5, .3, .05)) * smoothstep(.06, 0., e);
#elif TIP == 7
    gKor += uKor * .5 * smoothstep(.035, 0., e);
#endif`;var xw=.045,yw="Texturina,Georgia,serif",Ed={};function Og(i){if(Ed[i])return Ed[i];let t=Ko(i),e=[],n=[],s=[],r=(l,c,u,d)=>{c[0].clone().sub(l[0]).cross(u[0].clone().sub(l[0])).dot(l[0])<0&&([c,u]=[u,c]);for(let f of[l,c,u])e.push(...f[0].toArray()),n.push(...f[1].toArray()),s.push(d)},o=t.yuz.map(l=>{let c=9;return l.k.forEach((u,d)=>{let h=t.v[u],f=t.v[l.k[(d+1)%l.k.length]].clone().sub(h).normalize(),p=l.m.clone().sub(h);c=Math.min(c,p.addScaledVector(f,-p.dot(f)).length())}),new Map(l.k.map(u=>[u,l.m.clone().lerp(t.v[u],1-xw/c)]))});t.yuz.forEach((l,c)=>{let u=h=>l.n.clone().lerp(t.v[h].clone().normalize(),.13).normalize(),d=l.k.length;l.k.forEach((h,f)=>{let p=l.k[(f+1)%d];r([l.m,l.n],[o[c].get(h),u(h)],[o[c].get(p),u(p)],0)})});for(let l=0;l<t.yuz.length;l++)for(let c=l+1;c<t.yuz.length;c++){let u=t.yuz[l].k.filter(g=>t.yuz[c].k.includes(g));if(u.length!==2)continue;let[d,h]=u,f=[o[l].get(d),t.yuz[l].n],p=[o[l].get(h),t.yuz[l].n],x=[o[c].get(h),t.yuz[c].n],m=[o[c].get(d),t.yuz[c].n];r(f,p,x,1),r(f,x,m,1)}t.v.forEach((l,c)=>{let u=l.clone().normalize(),d=new F(1,.3,.2).cross(u).normalize(),h=u.clone().cross(d),f=t.yuz.map((x,m)=>x.k.includes(c)?[o[m].get(c),x.n]:null).filter(Boolean).sort((x,m)=>Math.atan2(x[0].dot(h),x[0].dot(d))-Math.atan2(m[0].dot(h),m[0].dot(d))),p=[f.reduce((x,m)=>x.add(m[0]),new F).divideScalar(f.length).multiplyScalar(1.012),u];f.forEach((x,m)=>r(p,x,f[(m+1)%f.length],1))});let a=new be;return a.setAttribute("position",new ee(e,3)),a.setAttribute("normal",new ee(n,3)),a.setAttribute("aKenar",new ee(s,1)),Ed[i]=a}var vw=`attribute float aKenar; varying vec3 vYer, vGoz, vNl, vGun; varying float vKenar; uniform float uErime, uZaman; uniform vec3 uAsagi; uniform highp sampler3D uGur;
#if TIP == 4
// bosluga cekilir: ortasi once gider, kenarlari donerek pesinden akar. uAsagi kameraya bakar
vec3 erit(vec3 p){ float e = uErime, z = dot(p, uAsagi); vec3 y = p - uAsagi * z; float r = length(y), k = smoothstep(r * .42, .42 + r * .58, e), a = e * e * (5.2 - r * 2.4) + k * 1.6; y = y * cos(a) + cross(uAsagi, y) * sin(a); return y * (1. - k) * (1. + e * .25 * (1. - k)) + uAsagi * (z * (1. - e * .75) - k * 1.1); }
#else
// murekkep gibi asagi akar: once kosesi yuvarlanir, sonra coker, alti yayilir, yer yer damlar
vec3 erit(vec3 p){ float e = uErime, y = dot(p, uAsagi), ko = texture(uGur, (p - uAsagi * y) * .72 + .3).r; vec3 yan = p - uAsagi * y; p = mix(p, normalize(p) * .98, smoothstep(0., .35, e) * .8); y = dot(p, uAsagi); yan = p - uAsagi * y; float c = smoothstep(.1, 1., e), dam = smoothstep(.52, .8, ko) * smoothstep(.25, 1., e) * (1. - smoothstep(-.2, .7, y)); return yan * (1. + c * .34 - dam * .25) + uAsagi * (mix(y, -.78 + (y + 1.) * .16, c) - dam * (.42 + ko * .4)); }
#endif`,_w=`
varying vec3 vYer, vGoz, vNl, vGun; varying float vKenar; uniform highp sampler3D uGur; uniform vec4 uYuz[20]; uniform int uYuzN;
uniform vec3 uKoyu, uRenk, uAcik, uKor, uKay, uOn, uAsagi; uniform float uEk, uIsik, uKul, uCat, uEri, uSonuk, uZaman, uMur, uErime, uGoz; float gCat, gPuruz, gMetal, gCila; vec3 gRenk, gKor, gEgri, gOz; // gOz: zarin uzayinda egim
// d: yuz kenarina uzaklik, s: kenar boyunca yer
vec2 kenar(vec3 n){ float d = 9., s = 0.; for (int i = 0; i < uYuzN; i++) { vec3 m = uYuz[i].xyz; float c = dot(m, n); if (c > .99 || c < -.99) continue; float u = (uYuz[i].w - dot(m, vYer)) / sqrt(1. - c * c); if (u < d) { d = u; s = dot(vYer, normalize(cross(n, m))); } } return vec2(d, s); }
vec3 yuzN(vec3 n){ float en = -2.; vec3 r = n; for (int i = 0; i < uYuzN; i++) { float c = dot(uYuz[i].xyz, vYer) - uYuz[i].w; if (c > en) { en = c; r = uYuz[i].xyz; } } return r; }${Ig}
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
  gRenk = mix(gRenk, vec3(dot(gRenk, vec3(.33))) * .42, uSonuk); gRenk *= mix(vec3(1.), uAcik, .0); gKor = uKor * uIsik * oy * 1.1;${Pg}#else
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
#endif${Lg}
  }
}`,Mw=i=>i.kom??=Math.min(...i.yuz.flatMap((t,e)=>i.yuz.filter((n,s)=>e!==s&&t.k.filter(r=>n.k.includes(r)).length===2).map(n=>t.n.dot(n.n))))-.02,hn=i=>new St(i),Rd={};function Id(i,t=3){if(Rd[i])return Rd[i];let e=Og(i),n=["position","normal","aKenar"].map(c=>e.attributes[c]),s=[],r=c=>n.flatMap(u=>Array.from({length:u.itemSize},(d,h)=>u.array[c*u.itemSize+h])),o=(c,u)=>c.map((d,h)=>(d+u[h])/2);for(let c=0;c<n[0].count;c+=3)s.push([r(c),r(c+1),r(c+2)]);for(let c=0;c<t;c++)s=s.flatMap(([u,d,h])=>{let f=o(u,d),p=o(d,h),x=o(h,u);return[[u,f,x],[f,d,p],[x,p,h],[f,p,x]]});let a=s.flat(),l=new be;return l.setAttribute("position",new ee(a.flatMap(c=>c.slice(0,3)),3)),l.setAttribute("normal",new ee(a.flatMap(c=>c.slice(3,6)),3)),l.setAttribute("aKenar",new ee(a.map(c=>c[6]),1)),Rd[i]=l}function bw(i,t,e,n){let s={},r=new St(i);r.getHSL(s);let o=s.s<.08,a=(m,g)=>new St().setHSL(s.h,o?s.s:Math.min(1,m),g),l=n===2||n===1&&t,c=n===1&&!t&&r.r*.2126+r.g*.7152+r.b*.0722>.36,u=l?2:n,d=Nr[n],h=d?Object.fromEntries(Object.entries(d.renk).map(([m,g])=>[m,hn(g)])):l?n===2&&t?{uKoyu:hn("#1c130d"),uRenk:hn("#3f2c1e"),uAcik:hn("#6a4e38")}:{uKoyu:hn("#5b4a38"),uRenk:hn("#98836a"),uAcik:hn("#d8cbb2")}:n===4?{uKoyu:hn(t?"#170c24":"#050208"),uRenk:hn(t?"#46246e":"#470f7c"),uAcik:hn("#cda6f5")}:n===3?{uKoyu:hn("#4b484b"),uRenk:hn("#8d898c"),uAcik:hn("#e0d9d0")}:c?{uKoyu:a(s.s*.9,s.l*.55),uRenk:r.clone(),uAcik:a(s.s,Math.min(.95,s.l+.2))}:{uKoyu:a(s.s,Math.max(.012,s.l*.07)),uRenk:a(s.s*.95,Math.min(.33,Math.max(.22,s.l*.8))),uAcik:a(s.s*.8,Math.min(.68,s.l+.24))},f=Array.from({length:20},(m,g)=>{let v=e.yuz[g];return v?new ie(v.n.x,v.n.y,v.n.z,v.u):new ie}),p=Object.fromEntries(Object.entries({...h,uKor:d?hn(d.kor):n===1&&t?hn("#3a2416"):Sw(i),uKay:new F(Math.random(),Math.random(),Math.random()),uOn:new F,uAsagi:new F(0,1,0),uGur:Lr(),uYuz:f,uYuzN:e.yuz.length,uEk:t?1:0,uIsik:0,uKul:0,uCat:0,uEri:0,uSonuk:0,uMur:0,uErime:0,uGoz:0,uZaman:0,...d&&{uKom:Mw(e),uSiv:.16,uYar:0,uSus:e.yuz.length===4||e.yuz.length===10?0:1,uYx:new F(1,0,0)}}).map(([m,g])=>[m,{value:g}])),x=new yo({color:16777215,roughness:.4,metalness:u===3?1:0,clearcoat:u===3?0:1,clearcoatRoughness:u===2?.35:.06,envMapIntensity:u===3?2.3:u===4?.7:.85,...d?.mat,side:n===8?Ie:gi});return x.userData={U:p,acikMi:c,TIP:u},x.defines={...x.defines,TIP:u},x.onBeforeCompile=m=>{Object.assign(m.uniforms,p),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
`+vw).replace("#include <begin_vertex>",`#include <begin_vertex>
      vYer = position; vNl = normal; vKenar = aKenar; vGoz = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz; vGun = normalize(transpose(mat3(modelMatrix)) * vec3(-.35, .9, .1));
      #if TIP == 2 || TIP == 4
      if (uErime > 0.) transformed = erit(position);
      #endif`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
      #if TIP == 2 || TIP == 4
      if (uErime > 0.) { vec3 t1 = normalize(cross(normal, abs(normal.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), t2 = cross(normal, t1), o0 = erit(position); objectNormal = normalize(mix(normal, normalize(cross(erit(position + t1 * .05) - o0, erit(position + t2 * .05) - o0)), min(1., uErime * 2.5))); }
      #endif`),m.fragmentShader=m.fragmentShader.replace("#include <common>","#include <common>"+_w).replace("#include <color_fragment>",`#include <color_fragment>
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
#endif`)},x.customProgramCacheKey=()=>"zar"+u,x}var Wn="#9340f0";function Sw(i){let t={};return new St(i).getHSL(t),t.s<.15?new St("#d8301a"):new St().setHSL(t.h,Math.max(.8,t.s),.5)}var Cd={},ww=new sn(1,1),fe=192;function Ng(i,t){let e=2*t+1;for(let n=0;n<2;n++)for(let[s,r]of[[1,fe],[fe,1]]){let o=new Float32Array(i.length);for(let a=0;a<fe;a++){let l=0,c=a*r;for(let u=-t;u<=t;u++)l+=i[c+Math.min(fe-1,Math.max(0,u))*s];for(let u=0;u<fe;u++)o[c+u*s]=l/e,l+=i[c+Math.min(fe-1,u+t+1)*s]-i[c+Math.max(0,u-t)*s]}i=o}return i}function Pd(i,t,e){let n=i+(t?"k":e?"i":"");if(Cd[n])return Cd[n];let s=document.createElement("canvas");s.width=s.height=fe;let r=s.getContext("2d",{willReadFrequently:!0}),o=i==="6"||i==="9";r.font=`700 ${i.length>1?118:146}px ${yw}`,r.textAlign="center",r.textBaseline="alphabetic",r.fontVariantNumeric="lining-nums";let a=r.measureText(i),l=fe/2+(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2-(o?7:0);r.fillStyle="#fff",r.fillText(i,fe/2+(a.actualBoundingBoxLeft-a.actualBoundingBoxRight)/2,l),o&&r.fillRect(fe/2-30,l+13,60,8);let c=r.getImageData(0,0,fe,fe),u=Float32Array.from({length:fe*fe},(_,w)=>c.data[w*4+3]/255),d=Ng(u,2),h=Ng(u,5),f=r.createImageData(fe,fe),p=wi("boya"+i),x=document.createElement("canvas"),m=document.createElement("canvas"),g=document.createElement("canvas");for(let _ of[x,m,g])_.width=_.height=fe;let v=r.createImageData(fe,fe);for(let _=0;_<fe*fe;_++){let w=_%fe,M=_/fe|0,y=u[_],S=Math.min(1,Math.max(0,(h[_]-.45)*2.4)),I=(.62+.38*S)*(.94+p()*.1),A=Math.min(1,h[_]*1.5)*(t?.25:.8),L=y+(1-y)*A;for(let D=0;D<3;D++)c.data[_*4+D]=255*I*y/Math.max(L,.001),v.data[_*4+D]=255*(e?Math.min(1,y*(.55+.45*S)+h[_]*.3):y);c.data[_*4+3]=L*255,v.data[_*4+3]=255;let O=(D,V)=>d[Math.min(fe-1,Math.max(0,V))*fe+Math.min(fe-1,Math.max(0,D))],C=(O(w+1,M)-O(w-1,M))*3.4,N=(O(w,M-1)-O(w,M+1))*3.4,B=Math.hypot(C,N,1);f.data.set([(C/B*.5+.5)*255,(N/B*.5+.5)*255,(1/B*.5+.5)*255,255],_*4)}x.getContext("2d").putImageData(c,0,0),m.getContext("2d").putImageData(f,0,0),g.getContext("2d").putImageData(v,0,0);let b=(_,w)=>{let M=new Bi(_);return w&&(M.colorSpace=qe),M.anisotropy=8,M};return Cd[n]={map:b(x,1),normalMap:b(m),emissiveMap:b(g,1)}}var Tw=(i,t)=>i.yuzluk?t===10?"00":t+"0":i.birlik?String(t%10):String(t);function Or(i,t,e,n=1){let s=Ko(i.b),r=new nn,o=bw(t,e,s,n),a=new Qt(Og(i.b),o);a.castShadow=!0,r.add(a);let{acikMi:l,TIP:c,U:u}=o.userData,d=Nr[n]?.yazi,h=n===3||!!d?.kor,f=u.uKor.value.clone().multiplyScalar(c===2&&n===2?.2:.12),p=d?new St(d.color):c===2?e&&n===2?new St("#cfc0a4"):f:h?new St("#3a1410"):n===4?new St("#e2d6ff"):new St(l?"#22120a":"#efe0bd"),x=[],m=[...s.ad],g=m.length,v=(I,A)=>{let L=m.indexOf(I),O=m.indexOf(A);m[L]=A,m[O]=I},b=m[i.ust];b!==i.s&&(v(b,i.s),i.b!==4&&b+i.s!==g+1&&v(g+1-b,g+1-i.s));let _=(I,A,L,O,C,N)=>{let B=new zn({...Pd(I,l||c===2&&!(e&&n===2),h),color:p,emissive:d?d.emissive:h?e?new St("#6b625c"):u.uKor.value:c===2||l?"#000":n===4?"#b596ff":"#e9d5a8",emissiveIntensity:d?(N?d.on:d.az)*(e?.6:1):h?N?1.5:.7:n===4?N?.85:.3:N?.34:.1,normalScale:new Gt(.9,.9),metalness:0,roughness:.72,envMapIntensity:.7,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),D=new Qt(ww,B);O=O.clone().addScaledVector(L,-O.dot(L)).normalize(),D.quaternion.setFromRotationMatrix(new te().makeBasis(O.clone().cross(L),O,L)),D.position.copy(A).addScaledVector(L,.006),D.scale.setScalar(C),r.add(D),x.push(B),B.userData.m=D,N&&(B.userData.on=!0)};s.yuz.forEach((I,A)=>{if(i.b===4)for(let L of I.k){let O=s.v[L].clone().sub(I.m);_(String(m[L]),I.m.clone().addScaledVector(O,.47),I.n,O,.56,m[L]===i.s)}else _(Tw(i,m[A]),i.b===10?I.m.clone().addScaledVector(I.y,.1):i.b===20?I.m.clone().addScaledVector(I.y,-.03):I.m,I.n,I.y,{6:1.05,8:.82,10:.68,12:.76,20:.62}[i.b],A===i.ust)});let w=i.ust,M=i.b===4?s.yuz.find(I=>I.k.includes(w)):s.yuz[w],y=s.yon[w].clone(),S=i.b===4?s.v[w].clone().sub(M.m):M.y.clone();return S.addScaledVector(y,-S.dot(y)).normalize(),u.uOn.value.copy(i.b===4?M.m:s.yuz[w].m),r.userData={mz:o,U:u,yazilar:x,f:s,ad:m,taban:new le().setFromRotationMatrix(new te().makeBasis(S.clone().cross(y),S,y)).invert(),d4:i.b===4},r}function Lc(i){i.userData.mz.dispose(),i.userData.yazilar.forEach(t=>t.dispose())}function Bg(i,t){for(let e of[i.userData.mz,...i.userData.yazilar])e.transparent=!0,e.opacity=t}var Aw=new sn(1,1),$o={transparent:!0,depthWrite:!1,blending:ei,blendSrc:$e,blendDst:Vn,blendSrcAlpha:$e,blendDstAlpha:Vn,premultipliedAlpha:!0},qn=(i,t,e,n={})=>()=>{let s=new Qt(Aw,new Ce({...$o,uniforms:{uGur:{value:Lr()},uT:{value:-1},uCik:{value:0},uKart:{value:new F(0,0,-99)},...Object.fromEntries(Object.entries(n).map(([r,o])=>[r,{value:o()}]))},vertexShader:`varying vec2 vP; void main(){ vP = (uv - .5) * ${2*i}.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vP; uniform highp sampler3D uGur; uniform float uT, uCik; uniform vec3 uKart; ${t}
float kart(){ return 1. - smoothstep(uKart.z + 2., uKart.z - 7., gl_FragCoord.y) * smoothstep(uKart.x - 2., uKart.x + 5., gl_FragCoord.x) * smoothstep(uKart.y + 2., uKart.y - 5., gl_FragCoord.x); } // yapragin arkasinda kalir
float kiy(vec2 p){ return smoothstep(${i}., ${i-1.8}, length(p)); }
void yaz(vec3 c, float a){ float k = kart() * kiy(vP) * (1. - uCik); gl_FragColor = vec4(pow(max(c, 0.), vec3(.4545)) * k, clamp(a, 0., 1.) * k); }
${e}`}));return s.renderOrder=-1,s.boy=2*i,s};var Zo=150;function Dg(i){let t=new sn(1,1,6,6),e=new Ao;e.index=t.index,e.attributes.position=t.attributes.position,e.attributes.uv=t.attributes.uv,e.instanceCount=0;let n=new Float32Array(Zo*4),s=new Float32Array(Zo*4),r=new Float32Array(Zo*4),o=new Float32Array(Zo*2),a={aPoz:[n,4],aDon:[s,4],aRenk:[r,4],aBil:[o,2]};for(let[h,[f,p]]of Object.entries(a))e.setAttribute(h,new co(f,p));let l=new Qt(e,new Ce({...$o,side:Ie,vertexShader:`attribute vec4 aPoz, aDon, aRenk; attribute vec2 aBil; varying vec2 vU; varying vec4 vR; varying float vTur, vIsik;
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
        float e = fwidth(d) + .001, a = smoothstep(e, -e, d) * vR.a; if (a < .01) discard; gl_FragColor = vec4(pow(max(c * s, 0.), vec3(.4545)) * a, a); }`}));l.frustumCulled=!1,l.renderOrder=4,i.add(l);let c=[],u=new St,d=new le;return{m:l,ekle(h){c.length>=Zo&&c.shift(),u.set(h.renk);let f=Math.random;c.push({p:new F(h.x,h.y,h.z),v:new F(h.vx||0,h.vy||0,h.vz||0),g:h.g,s:h.s??.95,b:h.b,by:h.by||0,t:0,o:h.o,gec:h.gec||0,tur:h.tur||0,a:h.a??1,r:u.r,gr:u.g,bl:u.b,f:f()*6.28,kan:h.kan||0,salin:h.salin||0,q:h.q?h.q.clone():new le().setFromEuler(new An(f()*6.28,f()*6.28,f()*6.28)),e:new F(f()-.5,f()-.5,f()-.5).normalize(),h:h.h??2+f()*4})},adim(h){let f=0;c=c.filter(p=>p.gec>0?(p.gec-=h,!0):(p.t+=h)<p.o);for(let p of c){if(p.gec>0)continue;let x=Math.pow(p.s,h*60),m=p.t/p.o;p.v.multiplyScalar(x),p.g&&p.v.addScaledVector(p.g,h),p.p.addScaledVector(p.v,h),p.salin&&(p.p.x+=Math.sin(p.t*3.1+p.f)*p.salin*h),p.q.premultiply(d.setFromAxisAngle(p.e,p.h*h)),p.f+=p.kan*h,n.set([p.p.x,p.p.y,p.p.z,(p.b+p.by*m)*Math.min(1,m*14+.3)],f*4),p.q.toArray(s,f*4),r.set([p.r,p.gr,p.bl,p.a*Math.min(1,m*20)*(1-Math.max(0,(m-.75)*4))],f*4),o.set([p.tur,p.f],f*2),f++}if(e.instanceCount=f,l.visible=f>0,f)for(let p in a)e.attributes[p].needsUpdate=!0;return c.length>0}}}var Br=900;function kg(i){let t=new Float32Array(Br*3),e=new Float32Array(Br*4),n=new Float32Array(Br),s=Array.from({length:Br},()=>null),r=new be,o=0;r.setAttribute("position",new Xe(t,3)),r.setAttribute("aRenk",new Xe(e,4)),r.setAttribute("aBoy",new Xe(n,1)),r.boundingSphere=new fi(new F,1e4);let a=new Ce({uniforms:{uOlcek:{value:1}},transparent:!0,depthWrite:!1,blending:ei,blendSrc:$e,blendDst:Vn,blendSrcAlpha:$e,blendDstAlpha:Vn,premultipliedAlpha:!0,vertexShader:"attribute vec4 aRenk; attribute float aBoy; uniform float uOlcek; varying vec4 vR; void main(){ vR = aRenk; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = abs(aBoy) * uOlcek / -p.z; }",fragmentShader:"varying vec4 vR; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = vR.a < 0. ? pow(max(0., 1. - d), 1.4) * -vR.a : (pow(max(0., 1. - d), 3.) + smoothstep(.35, 0., d)) * vR.a; if (a < .003) discard; gl_FragColor = vec4(vR.rgb * a, vR.a < 0. ? a : 0.); }"}),l=new uo(r,a);l.renderOrder=5,i.add(l);let c=new St;return{m:a,ekle(u){c.set(u.renk),s[o]={x:u.x,y:u.y,z:u.z,vx:u.vx||0,vy:u.vy||0,vz:u.vz||0,g:u.g||0,s:u.s||.96,b:u.b,by:u.by||0,a:u.a??1,t:0,o:u.o,r:c.r,gr:c.g,bl:c.b,toz:!!u.toz,zem:!!u.zem},o=(o+1)%Br},adim(u){let d=!1;for(let h=0;h<Br;h++){let f=s[h];if(!f){n[h]=e[h*4+3]=0;continue}if(d=!0,f.t+=u,f.t>=f.o){s[h]=null,n[h]=e[h*4+3]=0;continue}let p=Math.pow(f.s,u*60);f.vx*=p,f.vy=f.vy*p-f.g*u,f.vz*=p,f.x+=f.vx*u,f.y+=f.vy*u,f.z+=f.vz*u,f.zem&&f.y<.03&&(f.y=.03,f.vy*=-.35);let x=f.t/f.o,m=f.a*Math.min(1,x*12)*(1-x*x);t.set([f.x,f.y,f.z],h*3),e.set([f.r,f.gr,f.bl,f.toz?-m:m],h*4),n[h]=f.b+f.by*x}for(let h of["position","aRenk","aBoy"])r.attributes[h].needsUpdate=!0;return d}}}function Fg(i,t){let n=new Float32Array(5040),s=new Float32Array(420*12),r=Array(420).fill(null),o=new be,a=[],l=0;for(let p=0;p<420;p++)a.push(p*4,p*4+1,p*4+2,p*4+2,p*4+1,p*4+3);o.setIndex(a),o.setAttribute("position",new Xe(n,3)),o.setAttribute("color",new Xe(s,3)),o.boundingSphere=new fi(new F,1e4);let c=new Qt(o,new Un({vertexColors:!0,transparent:!0,depthWrite:!1,toneMapped:!1,side:Ie,blending:ei,blendSrc:$e,blendDst:$e,blendSrcAlpha:Mr,blendDstAlpha:$e}));c.renderOrder=6,c.frustumCulled=!1,i.add(c);let u=new St,d=new F,h=new F,f=new F;return{ekle(p){u.set(p.renk),r[l]={p:new F(p.x,p.y,p.z),v:new F(p.vx,p.vy,p.vz),g:p.g||new F,s:p.s??.985,t:0,o:p.o,k:p.k||.03,u:p.u||.035,r:u.r,gr:u.g,b:u.b,ak:p.ak??.6},l=(l+1)%420},adim(p){let x=!1;for(let m=0;m<420;m++){let g=r[m],v=m*12;if(!g||(g.t+=p)>=g.o){r[m]=null,n[v]!==1e4&&n.fill(1e4,v,v+12);continue}x=!0,g.v.multiplyScalar(Math.pow(g.s,p*60)).addScaledVector(g.g,p),g.p.addScaledVector(g.v,p);let b=g.t/g.o,_=1-b*b,w=g.k*(1-b*.6);d.copy(g.v).multiplyScalar(-g.u),h.copy(t.position).sub(g.p).cross(g.v).normalize().multiplyScalar(w),f.copy(g.p).add(h).toArray(n,v),f.copy(g.p).sub(h).toArray(n,v+3),f.copy(g.p).add(d).addScaledVector(h,.15).toArray(n,v+6),f.copy(g.p).add(d).addScaledVector(h,-.15).toArray(n,v+9);let M=Math.max(0,g.ak*(1-b*2.4));for(let y=0;y<4;y++){let S=y<2?_:_*.25;s[v+y*3]=(g.r+(1-g.r)*M)*S,s[v+y*3+1]=(g.gr+(1-g.gr)*M*.9)*S,s[v+y*3+2]=(g.b+(1-g.b)*M*.8)*S}}return o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0,x}}}function Ug(i){let t=new As,e=(d,h,f,p,x,m,g,v=.1)=>{let b=new Qt(new mi(m,g,v),new Un({color:new St(d).multiplyScalar(h),side:Ie}));b.position.set(f,p,x),b.lookAt(0,0,0),t.add(b)},n=new is(30,32,24),s=[],r=new St("#140f0e"),o=new St("#5b534e"),a=new St("#24262e"),l=new St;for(let d=0;d<n.attributes.position.count;d++){let h=n.attributes.position.getY(d)/30;l.copy(o).lerp(h>.15?a:r,Math.min(1,Math.abs(h-.15)*1.8)),s.push(l.r,l.g,l.b)}n.setAttribute("color",new ee(s,3)),t.add(new Qt(n,new Un({vertexColors:!0,side:Ke})));for(let[d,h]of[[-1,-1],[1,-1],[-1,1],[1,1]])e("#fff3e2",13,-8+d*1.35,12.5+h*.5,-1+h*1.6,2.3,2.9);e("#dfe8ff",5,12,9,7,1.4,9),e("#fff",5,3,15,-10,9,.9),e("#a9b8dc",2.2,15,2,-7,2.4,10),e("#e0714e",3.4,-15,0,6,2.4,9),e("#f3dcc4",3,0,2,16,13,1.4),e("#b4bfdc",1.3,-11,-5,-9,3,5);let c=new wr(i),u=c.fromScene(t,.02).texture;return c.dispose(),u}var Ld=new sn(1,1),Ew={transparent:!0,depthWrite:!1,blending:ei,blendSrc:$e,blendDst:Vn,blendSrcAlpha:$e,blendDstAlpha:Vn,premultipliedAlpha:!0},Bs=9;function Nd(i){let t=new St(i),e={};t.getHSL(e);let n=new St().setHSL(e.h,Math.min(1,e.s),.2),s=new St().setHSL(e.h,.8,.88),r=new St().setHSL((e.h+(e.h<.1||e.h>.92?.035:0))%1,.95,.55),o=new Ce({...Ew,uniforms:{uGur:{value:Lr()},uT:{value:-1},uRenk:{value:t},uKoyu:{value:n},uAcik:{value:s},uSicak:{value:r}},vertexShader:`varying vec2 vP; void main(){ vP = (uv - .5) * ${2*Bs}.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vP; uniform highp sampler3D uGur; uniform float uT; uniform vec3 uRenk, uKoyu, uAcik, uSicak;
      void main(){ vec2 p = vP; float r = length(p), t = max(uT, 0.); vec3 c = vec3(0.); float a = 0.; if (r > ${Bs}.) discard; float kiy = smoothstep(${Bs}., ${Bs-2.5}, r);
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
        gl_FragColor = vec4(c, clamp(a, 0., 1.)); }`}),a=new Qt(Ld,o);return a.renderOrder=-1,a}function zg(i,t){let{f:e,ad:n,U:s}=i.userData,r=wi(String(Math.random())),o=new nn,a=[],l=new St("#5d5955").lerp(s.uRenk.value,.06),c=new St("#141112").lerp(s.uRenk.value,.22),u=new zn({vertexColors:!0,roughness:.82,flatShading:!0,envMapIntensity:.8,transparent:!0}),d=(h,f,p)=>{let x=h.reduce((I,A)=>I.add(A),new F).divideScalar(h.length),m=x.clone().multiplyScalar(.12+r()*.3).add(new F(r()-.5,r()-.5,r()-.5).multiplyScalar(.3)),g=x.clone().multiplyScalar(.75),v=[],b=[],_=(I,A,L,O)=>{for(let C of[I,A,L])v.push(...C.clone().sub(g).toArray()),b.push(O.r,O.g,O.b)},w=l.clone().multiplyScalar(.8+r()*.4);for(let I=1;I<h.length-1;I++)_(h[0],h[I],h[I+1],w);h.forEach((I,A)=>_(h[(A+1)%h.length],I,m,c));let M=new be;M.setAttribute("position",new ee(v,3)),M.setAttribute("color",new ee(b,3)),M.computeVertexNormals();let y=new nn;y.add(new Qt(M,u)),y.position.copy(g),o.add(y);let S={x:y,n:f.clone(),mer:g,yuz:p,v:new F,don:new F(r()-.5,r()-.5,r()-.5).normalize(),h:2+r()*7,R:r()};return a.push(S),S};e.yuz.forEach((h,f)=>{let p=h.k.map(x=>e.v[x].clone().multiplyScalar(.985));if(p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0])).dot(h.n)<0&&(p=p.reverse()),f!==t&&r()<.55){let x=r()*3|0,m=p[x],g=p[(x+1)%3],v=p[(x+2)%3],b=g.clone().lerp(v,.3+r()*.4);d([m,g,b],h.n,-1),d([m,b,v],h.n,-1)}else d(p,h.n,f)});for(let h of a)if(h.yuz>=0&&n[h.yuz]!==void 0){let f=e.yuz[h.yuz],p=Pd(String(n[h.yuz])),x=new Qt(Ld,new zn({map:p.map,color:"#cfc2a6",roughness:.9,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),m=f.y.clone().addScaledVector(f.n,-f.y.dot(f.n)).normalize();x.quaternion.setFromRotationMatrix(new te().makeBasis(m.clone().cross(f.n),m,f.n)),x.position.copy(f.m).multiplyScalar(.985).addScaledVector(f.y,-.03).addScaledVector(f.n,.008).sub(h.mer),x.scale.setScalar(.62),h.x.add(x)}return{ana:o,L:a,m:u,birak(){u.dispose();for(let h of a)h.x.traverse(f=>{f.isMesh&&(f.geometry!==Ld&&f.geometry.dispose(),f.material.dispose())})}}}function Vg(){let t=[];for(let e=0;e<24;e++){let n=e%2?96:70,s=e%2?8.5:7,r=e*360/24,o=e%2,a=c=>Array.from({length:13},(u,d)=>{let h=d/12;return`${(c*s*(1-h)**.8+(o?Math.sin(h*9.4)*4.4*(1-h*.5):0)).toFixed(1)},${(-56-h*n).toFixed(1)}`}),l=Array.from({length:5},(c,u)=>{let d=.1+u*.13,h=-56-d*n,f=o?Math.sin(d*9.4)*4.4*(1-d*.5):0,p=s*(1-d)**.8*.8;return`M${(f+p*.1).toFixed(1)} ${h.toFixed(1)}L${(f+p).toFixed(1)} ${(h-1.6).toFixed(1)}`}).join("");t.push(`<g transform="rotate(${r})"><g class="isin" style="--g:${Math.min(e,24-e)*13+(o?0:70)}ms"><path d="M${[...a(-1),...a(1).reverse()].join("L")}Z" class="${o?"al":"ak"}"/><path d="${l}"/></g></g>`)}return`<svg class="gunes" viewBox="-170 -170 340 340" aria-hidden="true"><g class="don">${t.join("")}<g class="cember"><circle r="58"/><circle r="51"/>${Array.from({length:36},(e,n)=>`<circle class="nk" cx="${(Math.cos(n*Math.PI/18)*54.5).toFixed(1)}" cy="${(Math.sin(n*Math.PI/18)*54.5).toFixed(1)}" r="1.5"/>`).join("")}</g></g></svg>`}var Gg='<svg class="damga" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8.7 5v10L12 22l-8.7-5V7zM12 6.500l5 8.5H7zM12 2v4.5M3.3 7L12 6.500 20.7 7 17 15l3.7 2M3.3 7L7 15l-3.7 2M7 15l5 7 5-7"/></svg>';var Hg=(i,t)=>qn(i,"const vec3 MOR = vec3(.30, .05, .72), LILA = vec3(.68, .44, .95), GECE = vec3(.0035, .001, .008);",t),Od=Hg(8,`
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
  yaz(c, a); }`),Bd=Hg(6,`
void main(){
  vec2 p = vP; float r = length(p); if (r > 6.) discard; float t = max(uT, 0.), ac = smoothstep(.1, .62, uT), kap = smoothstep(1.12, 1.4, uT), R = mix(1.28 * ac * (1. + .05 * sin(t * 17.)), .8, kap); vec3 c = vec3(0.);
  // her sey donerek ortaya akar
  float don = 2.6 / (r + .35) + t * 3.2 * (1. - kap * .72), si = sin(don), co = cos(don); vec2 y = mat2(co, -si, si, co) * p / max(r, .001); float n = texture(uGur, vec3(y * (.42 + r * .05), r * .13 + t * .55)).r * .6 + texture(uGur, vec3(y * 1.15, r * .3 + t * .9)).g * .4, ser = smoothstep(.44, .78, n);
  float gir = ac * mix(1., .4, kap), a = gir * smoothstep(5.4, 1.2, r + (n - .5) * 1.6) * .9; c += GECE * a;
  c += mix(MOR, LILA, smoothstep(.7, .95, n)) * ser * exp(-max(0., r - R) * mix(.75, 1.9, kap)) * gir * smoothstep(R - .05, R + .35, r) * 1.05;
  float h = (r - R); c += (LILA * exp(-abs(h) * 26.) * .9 + MOR * exp(-abs(h) * 6.) * .8) * ac * (1. - .35 * kap); float ic = smoothstep(R + .02, R - .05, r) * step(.01, ac); c *= 1. - ic * .985; a = max(a, ic * .97);
  // kapanirken disari vuran ince halka
  float s = max(0., uT - 1.12), RR = .8 + (1. - exp(-s * 4.)) * 4.6; c += mix(MOR, LILA, .5) * exp(-pow((r - RR) / (.07 + s * .6), 2.)) * exp(-s * 7.) * step(.0001, s) * .3;
  yaz(c, a); }`);var Nc=qn(8,"const vec3 YES = vec3(.10, .42, .06), ACK = vec3(.62, 1., .30);",`
void main(){ vec2 p = vP; float r = length(p), t = max(uT, 0.), dol = smoothstep(-.42, 0., uT), son = 1. - smoothstep(2.6, 3.3, uT); vec4 w = texture(uGur, vec3(p * .08, uT * .05)); vec3 c = vec3(0.); float a = smoothstep(.1, .8, 1.3 - r / 5.6 - (w.r - .5) * .9) * dol * .84; c += vec3(.003, .014, .004) * a;
  vec2 y = p / max(r, .001); float is = texture(uGur, vec3(y * .55, uT * .03)).r * .6 + texture(uGur, vec3(y * 1.5, .4 - uT * .04)).g * .5; is = pow(max(0., is - .36) * 1.7, 2.6); c += mix(YES, ACK, .25) * is * exp(-r * .26) * dol * (.55 + .8 * exp(-t * 2.4)); c += YES * exp(-r * .62) * .8 * dol + ACK * exp(-r * r * .2) * exp(-t * 9.) * step(0., uT) * .4;
  for (int i = 0; i < 2; i++) { vec2 q = p * (i == 0 ? 1.15 : .8) + vec2(sin(uT * .6 + float(i)) * .3, -uT * .45), h = floor(q); vec3 z = fract(sin(vec3(dot(h, vec2(127.1, 311.7)), dot(h, vec2(269.5, 183.3)), dot(h, vec2(113.5, 271.9))) + float(i)) * 43758.5); float u = length(fract(q) - .25 - z.xy * .5); c += ACK * (smoothstep(.07, 0., u) + exp(-u * 12.) * .3) * step(.62, z.z) * (.5 + .5 * sin(uT * 4. + z.x * 40.)) * dol * smoothstep(7.5, 3., r); }
  float RR = 1. + (1. - exp(-t * 3.)) * 6.4; c += mix(YES, ACK, .5) * exp(-pow((r - RR) / (.1 + t * .8), 2.)) * exp(-t * 4.6) * step(0., uT) * .35; yaz(c * son, a * son); }`);function Oc(){let i=wi(String(Math.random())),t={position:[],aKok:[],aBil:[],aUv:[]},e=[[],[],[]],n=0,s=(c,u,d,h,f,p,x,m,g)=>(t.position.push(c,u,d),t.aKok.push(...h),t.aBil.push(f,p,x),t.aUv.push(m,g),n++),r=(c,u,d,h,f,p=0)=>{let x=Math.cos(u),m=Math.sin(u),g=i(),v=[c[0],c[1],c[2]+p],b=f===1?[0,2]:[-1,1],_=[[-1,b[0]],[1,b[0]],[-1,b[1]],[1,b[1]]].map(([w,M])=>s((M*x+w*m*.62)*d,(M*m-w*x*.62)*d,0,v,h,f,g,w,f===1?M-1:M));f===2&&_.forEach((w,M)=>{let y=M%2?1:-1,S=M>1?1:-1;t.position[w*3]=(y*x-S*m)*d,t.position[w*3+1]=(y*m+S*x)*d}),e[f].push(_[0],_[1],_[2],_[2],_[1],_[3])},o=13;for(let c=0;c<o;c++){let u=(-32+244*c/(o-1))*Math.PI/180+(i()-.5)*.22,d=Math.cos(u)*.8,h=Math.sin(u)*.8,f=(c%2?1:-1)*(Math.abs(c-(o-1)/2)<1,1),p=2.7+i()*1.7+c%2*.7,x=44,m=i()*.16,g=i()*.3,v=(i()-.5)*.5,b=[];for(let _=0;_<=x;_++){let w=_/x,M=p/x;u+=(v+Math.sin(w*5+c)*.45+f*4.6*w**5)*M,d+=Math.cos(u)*M,h+=Math.sin(u)*M;let y=.125*(1-w)**.75+.017,S=[d,h,g],I=m+w*.72,A=[-1,1].map(L=>s(-Math.sin(u)*y*L,Math.cos(u)*y*L,0,S,I,0,w,L,w*p));if(b.length&&e[0].push(b[0],b[1],A[0],A[0],b[1],A[1]),b=A,_>4&&_%4===0&&w<.93){let L=_/4%2?1:-1;r(S,u+L*(.75+i()*.35),(.34-.16*w)*(.85+i()*.5),I+.05,1,.02+i()*.1)}(_===x&&c%2===0||_===20&&c%3===1)&&r(S,i()*6,.2+i()*.12,I+.16,2,.2)}}for(let c=0;c<30;c++){let u=(-38+256*c/29)*Math.PI/180+(i()-.5)*.1,d=.86+i()*.12;r([Math.cos(u)*d,Math.sin(u)*d,.3],u+(i()-.5)*.9,.3+i()*.16,.02+i()*.16,1,i()*.15)}let a=new be;for(let[c,u]of[["position",3],["aKok",3],["aBil",3],["aUv",2]])a.setAttribute(c,new ee(t[c],u));a.setIndex(e.flat());let l=new Qt(a,new Ce({...$o,side:Ie,uniforms:{uT:{value:-1},uZaman:{value:0},uCik:{value:0},uKart:{value:new F(0,0,-99)}},vertexShader:`attribute vec3 aKok, aBil; attribute vec2 aUv; uniform float uT, uZaman; varying vec3 vB; varying vec2 vU; varying float vAc;
      void main(){ vB = aBil; vU = aUv; float b = 1.12 * (1. - pow(1. - clamp((uT + .3) / 1.15, 0., 1.), 2.2)), k = b - aBil.x; vAc = aBil.y < .5 ? clamp(k * 9., 0., 1.) : clamp(k * 5., 0., 1.); if (aBil.y > .5) vAc = vAc * vAc * (3. - 2. * vAc) * (1. + .35 * sin(vAc * 3.1416)); float sal = sin(uZaman * 1.9 + aKok.x * 1.3 + aKok.y) * .05 * length(aKok.xy) * .25; vec3 p = position; if (aBil.y > .5) { float e = sin(uZaman * 2.3 + aKok.x * 4.) * .1; p.xy = mat2(cos(e), sin(e), -sin(e), cos(e)) * p.xy; } gl_Position = projectionMatrix * modelViewMatrix * vec4(aKok + vec3(-aKok.y, aKok.x, 0.) * sal * .2 + p * vAc, 1.); }`,fragmentShader:`varying vec3 vB; varying vec2 vU; varying float vAc; uniform vec3 uKart; uniform float uCik; float kart(){ return 1. - smoothstep(uKart.z + 2., uKart.z - 7., gl_FragCoord.y) * smoothstep(uKart.x - 2., uKart.x + 5., gl_FragCoord.x) * smoothstep(uKart.y + 2., uKart.y - 5., gl_FragCoord.x); }
      void main(){ if (vAc < .01) discard; vec3 c; float d; vec2 p = vU;
        if (vB.y < .5) { d = abs(p.x) - 1.; float yv = sqrt(max(0., 1. - p.x * p.x)); c = mix(vec3(.10, .058, .026), vec3(.10, .24, .035), smoothstep(.15, .7, vB.z)); c *= .3 + .9 * yv * (.72 + .28 * sin(p.y * 26. + p.x * 3.)) + .35 * smoothstep(.2, .9, -p.x) * yv; }
        else if (vB.y < 1.5) { float y = p.y * .5 + .5, w = .92 * pow(max(0., sin(3.1416 * pow(clamp(y, 0., 1.), .74))), .8) * (1. + .08 * abs(fract(y * 8.) - .5)); d = abs(p.x) - w; float dm = smoothstep(.16, .03, abs(fract((y - abs(p.x) * .32) * 6.) - .5)), or = smoothstep(.09, .02, abs(p.x)); c = mix(vec3(.028, .15, .018), vec3(.15, .42, .045), vB.z); c *= (p.x > 0. ? 1. : .62) * (.6 + .6 * y); c = mix(c, vec3(.33, .62, .16), max(or * .8, dm * .28)); c *= smoothstep(0., .16, -d) * .55 + .45; }
        else { float a = atan(p.y, p.x), r = length(p), l = .92 * (.52 + .48 * pow(abs(cos(a * 2.5)), .55)); d = r - l; c = mix(vec3(.46, .2, .42), vec3(.95, .88, .92), smoothstep(.12, .75, r)) * (.72 + .28 * pow(abs(cos(a * 2.5)), .5)); float o = smoothstep(.24, .18, r); c = mix(c, vec3(.62, .8, .22) * (.6 + .4 * smoothstep(.2, 0., r)), o); }
        float e = fwidth(d) + .001, a = smoothstep(e, -e, d) * (1. - uCik) * kart(); if (a < .01) discard; gl_FragColor = vec4(pow(c, vec3(.4545)) * a, a); }`}));return l.renderOrder=-1,l.frustumCulled=!1,l.birak=()=>{a.dispose(),l.material.dispose()},l}var Ai=[-6.3,-1.5,11.9,7.1],Ei=.68,Ds=[0,2.5],jo=[0,1.9],Dr=96,Wg=Math.PI/180,Rw=(i,t,e)=>Math.min(1,Math.max(0,(e-i)/(t-i))),Bc=[[-.06,-2.9,-1.9,62,-4.6,-2.4,6,0,.6],[.13,-1.62,1.86,7,-3.95,.3,-4,.1,1.07],[.24,-1.8,1.62,12,-4,.1,-2,0,1],[.48,-1.78,1.6,12,-4,.1,-1,0,1.01],[.61,.1,1.7,8,-2.7,.15,5,.16,1.04],[.685,-3.55,2,-3,-4.6,.6,-7,-.3,1.1],[.86,-3.95,1.75,34,-4.75,0,-9,-.34,1.05],[1.12,-3.62,1.2,76,-4.7,-1,-7,-.28,1.02],[1.9,-3.58,1.12,79,-4.7,-1.1,-4,-.22,1],[2.7,-3.5,.2,84,-4.6,-2,-2,-.1,.84]],Cw=[i=>1-(1-i)**3,i=>i*i*(3-2*i),i=>i,i=>i*i*(3-2*i),i=>i**2.2,i=>1-(1-i)**2,i=>1-(1-i)**3,i=>i,i=>i*i*(3-2*i)],Dc=i=>{let t=0;for(;t<Bc.length-2&&i>Bc[t+1][0];)t++;let e=Bc[t],n=Bc[t+1],s=Cw[t](Rw(e[0],n[0],i));return e.map((r,o)=>r+(n[o]-r)*s)},Dd=[];function kd(){if(Dd.length)return Dd.pop();let i=document.createElement("canvas");i.width=Math.round(Ai[2]*Dr),i.height=Math.round(Ai[3]*Dr);let t=i.getContext("2d"),e=new Bi(i);e.premultiplyAlpha=!0,e.generateMipmaps=!0,e.minFilter=Fi,e.colorSpace=ri,t.setTransform(Dr,0,0,-Dr,-Ai[0]*Dr,(Ai[1]+Ai[3])*Dr),t.lineJoin=t.lineCap="round";let n=null,s=h=>{let f=new Path2D;return h.forEach((p,x)=>x?p.length===2?f.lineTo(...p):f.bezierCurveTo(...p):f.moveTo(...p)),f.closePath(),f},r=(h,f,...p)=>{let x=t.createLinearGradient(...h,...f);return p.forEach((m,g)=>x.addColorStop(g/(p.length-1),m)),x},o=(h,f,p=0,x=.12,m=[-3,5],g=[2,0])=>{t.fillStyle=f,t.fill(h),p&&(t.save(),t.clip(h),t.lineWidth=x,t.strokeStyle=r(m,g,`rgba(150,196,216,${p})`,`rgba(96,128,146,${p*.35})`,"rgba(60,80,96,0)"),t.stroke(h),t.restore())},a=(h,f,p)=>{t.strokeStyle=f,t.lineWidth=p,t.stroke((()=>{let x=new Path2D;return h.forEach((m,g)=>g?x.bezierCurveTo(...m):x.moveTo(...m)),x})())},l=(h,f,p,x)=>{let m=Math.atan2(f[1]-h[1],f[0]-h[0])+Math.PI/2,g=Math.cos(m),v=Math.sin(m),b=new Path2D;return b.arc(h[0],h[1],p,m,m+Math.PI),b.lineTo(f[0]-g*x,f[1]-v*x),b.arc(f[0],f[1],x,m+Math.PI,m+2*Math.PI),b.closePath(),b},c=(h,f)=>{let p=h[7],x=Math.sin(f*2.1)*.03;t.save(),t.translate(p*.5,x),o(s([[-1.2,2.2],[-1.9,1.8,-2.8,1.62,-3.4,1.05],[-3.95,.5,-4.35,-.4,-4.7,-1.6],[4.6,-1.6],[4.25,-.4,3.85,.55,3.3,1.05],[2.7,1.62,1.9,1.8,1.2,2.2]]),r([0,2.2],[0,-1.5],"#20252e","#12151b","#090b0f"),.5,.16);for(let[m,g,v]of[[-2.2,-3.1,.9],[-1.5,-2,1],[2.1,3,.7],[1.4,1.9,.8]])a([[m,1.55],[m*1.1,.8,g,.2,g*1.06,-1.5]],`rgba(5,6,9,${.75*v})`,.13),a([[m-.1,1.55],[m*1.1-.1,.8,g-.1,.2,g*1.06-.1,-1.5]],`rgba(74,90,106,${.4*v})`,.045);o(s([[-1.62,2.1],[-1.75,1.2,-1,.35,.1,.28],[1.15,.35,1.75,1.2,1.55,2.1]]),r([-1,2],[1,.3],"#2b313c","#171b22","#0c0e13"),.55,.1),a([[-1.35,1.62],[-.7,.95,.7,.9,1.3,1.55]],"rgba(4,5,8,.8)",.11),a([[-1.2,1.2],[-.6,.7,.7,.62,1.12,1.15]],"rgba(4,5,8,.7)",.08),a([[-1.32,1.7],[-.7,1.05,.7,1,1.28,1.63]],"rgba(92,112,130,.35)",.035),t.restore()},u=h=>{t.save(),t.translate(...jo),t.rotate(h[6]*Wg),t.translate(-jo[0],-jo[1]),o(s([[-1.72,1.35],[-1.95,2.3,-1.78,3.35,-1.32,4.15],[-.98,4.78,-.5,5.18,.02,5.34],[.62,5.24,1.1,4.82,1.42,4.1],[1.8,3.25,1.86,2.3,1.66,1.35],[.9,.82,-.95,.82,-1.72,1.35]]),r([-1.5,5],[1.3,1.2],"#3c4552","#232933","#12151b","#0d1015"),.85,.14,[-2,5.4],[1.4,2.4]),t.fillStyle="rgba(8,10,14,.55)",t.fill(s([[.35,5.3],[.9,4.9,1.5,4.1,1.75,3],[1.9,2.2,1.8,1.6,1.66,1.2],[1.2,1.2],[1.4,2.4,1.36,3.9,.35,5.3]])),a([[-.72,4.86],[-1.3,4.1,-1.56,3,-1.42,1.7]],"rgba(8,10,14,.6)",.1),a([[-.62,4.9],[-1.2,4.1,-1.46,3,-1.32,1.7]],"rgba(124,150,170,.28)",.04);let f=s([[-1.02,1.62],[-1.3,2.5,-1.24,3.4,-.86,4.02],[-.6,4.42,-.3,4.62,.06,4.66],[.44,4.6,.74,4.36,.95,3.96],[1.26,3.3,1.26,2.5,1,1.62],[.5,1.2,-.5,1.2,-1.02,1.62]]);t.lineWidth=.17,t.strokeStyle=r([-1.3,4.6],[1.2,1.8],"#55616f","#2a313b","#14181e"),t.stroke(f),t.fillStyle=r([0,4.6],[0,2.4],"#020203","#07080a"),t.fill(f),t.save(),t.clip(f),o(s([[-1.2,3.02],[-.75,3.08,-.35,2.98,-.16,3.2],[-.06,3.3,.1,3.3,.18,3.2],[.38,2.98,.78,3.06,1.2,2.98],[1.15,1.9,.7,1.25,.02,1.12],[-.7,1.25,-1.15,1.9,-1.2,3.02]]),r([-.9,3],[.9,1.5],"#333b47","#1c2129","#0c0e12"),.6,.07),t.fillStyle="rgba(120,146,166,.17)",t.fill(s([[-.13,3.2],[-.3,2.75,-.32,2.55,-.24,2.42],[.02,2.36],[.02,3.25]])),t.fillStyle="rgba(3,4,6,.5)",t.fill(s([[.05,3.22],[.26,2.75,.3,2.55,.24,2.42],[.5,2.2,.8,1.7,.7,1.2],[1.3,1.6],[1.25,3]]));for(let[p,x]of[[2.6,.5],[2.2,.6],[1.82,.42]])a([[-1.05,p+.24],[-.5,p-.06,.4,p-.1,1,p+.2]],`rgba(3,4,6,${x})`,.06),a([[-1.05,p+.29],[-.5,p,.1,p-.04,.4,p+0]],`rgba(120,144,164,${x*.3})`,.025);t.restore(),t.restore()},d=h=>{let f=[h[1],h[2]],p=[h[4],h[5]],x=Math.atan2(f[1]-p[1],f[0]-p[0]),m=[f[0]-.2*Math.cos(x)-.12,f[1]-.2*Math.sin(x)-.12],g=[-2.5+h[7]*.5,.66];o(l(g,p,.95,.86),r([g[0]-.6,g[1]+1],[g[0]+.9,g[1]-1],"#262c36","#171b22","#0c0e12"),.55,.13,[g[0]-1.6,g[1]+1.6],[g[0]+.6,g[1]-.4]),t.save(),t.translate(...p),t.rotate(x);let v=Math.hypot(m[0]-p[0],m[1]-p[1]),b=s([[-.55,.62],[-.2,.92,v*.3,.8,v*.56,.72],[v*.62,.3,v*.62,-.3,v*.54,-.76],[v*.3,-.95,-.2,-.98,-.6,-.62],[-.98,-.3,-.96,.3,-.55,.62]]);t.fillStyle="#07080b",t.fill(s([[v*.5,.72],[v*.7,.5,v*.7,-.5,v*.5,-.76]])),t.restore();let _=()=>{t.save(),t.translate(...p),t.rotate(x),o(b,r([0,.9],[.2,-.95],"#303844","#1a1f27","#0b0d11"),.75,.12,[-.9,1.4],[v*.7,-.7]);for(let[S,I]of[[-.3,.7],[.05,.8],[.42,.55]])a([[S,.8],[S+.22,.35,S+.2,-.1,S-.06,-.5]],`rgba(5,6,9,${I})`,.085),a([[S-.07,.82],[S+.15,.35,S+.13,-.05,S-.1,-.4]],`rgba(110,134,154,${I*.4})`,.03);t.restore()};t.save(),t.translate(...p),t.rotate(x);let w=Math.hypot(m[0]-p[0],m[1]-p[1]);o(s([[w*.42,.62],[w*.97,.43],[w*.99,-.42],[w*.42,-.62],[w*.36,0]]),r([0,.7],[0,-.7],"#4a4038","#2a2420","#120f0d"),.4,.06,[0,1],[w,-.6]);for(let S of[.68,.8,.92])t.strokeStyle="rgba(8,7,6,.85)",t.lineWidth=.1,t.beginPath(),t.moveTo(w*S,.68-S*.27),t.quadraticCurveTo(w*S+.1,0,w*S,-.67+S*.27),t.stroke(),t.strokeStyle="rgba(150,150,150,.25)",t.lineWidth=.025,t.beginPath(),t.moveTo(w*S-.055,.64-S*.27),t.quadraticCurveTo(w*S+.045,.1,w*S-.03,-.2),t.stroke();t.restore(),_(),t.save(),t.translate(...f),t.rotate(h[3]*Wg),o(s([[-1.02,.15],[.3,.17],[.3,-.17],[-1.02,-.15]]),r([0,.2],[0,-.2],"#3a332d","#1b1714","#0c0a09")),t.fillStyle=r([-1.1,.2],[-1.1,-.2],"#9fb0bb","#3d4852"),t.beginPath(),t.arc(-1.08,0,.19,0,7),t.fill();let M=s([[.4,.36],[2.7,.34],[3.4,.3,3.95,.16,4.35,-.04],[3.6,-.3,2.9,-.42,2.3,-.45],[.62,-.45],[.56,-.3,.48,-.26,.4,-.24]]);t.fillStyle=r([0,.36],[0,-.45],"#8fa3b0","#6c7f8c","#51626e"),t.fill(M),t.save(),t.clip(M),t.fillStyle=r([.4,0],[4.3,0],"#dbe6ec","#f6fbfd","#c3d2da"),t.fill(s([[.3,-.14],[2.5,-.13],[3.4,-.1,3.9,-.06,4.4,-.03],[4.4,-.6],[.3,-.6]]));let y=.9-h[1]*.34;for(let[S,I,A]of[[0,.42,.62],[.95,.3,.5],[1.9,.2,.35],[-1.3,.3,.5]])t.fillStyle=`rgba(28,38,46,${A})`,t.fill(s([[y+S,.5],[y+S+I,.5],[y+S+I-.5,-.6],[y+S-.5,-.6]]));t.strokeStyle="rgba(255,255,255,.75)",t.lineWidth=.035,t.stroke(M),t.strokeStyle="rgba(20,28,34,.5)",t.lineWidth=.03,t.beginPath(),t.moveTo(.3,-.13),t.bezierCurveTo(2.5,-.12,3.4,-.09,4.3,-.04),t.stroke(),t.restore(),o(s([[.24,.52],[.42,.5],[.44,-.42],[.26,-.5]]),r([.2,.5],[.4,-.5],"#8c9ca7","#2c353d")),t.fillStyle="#0a0c10",t.fill(s([[-.86,.3],[-.7,.52,0,.55,.2,.4],[.3,.1,.28,-.3,.14,-.46],[-.2,-.6,-.7,-.52,-.86,-.34]]));for(let S=0;S<4;S++){let I=-.82+S*.255,A=[0,.05,.06,.02][S],L=s([[I,.3+A],[I+.02,.46+A,I+.22,.46+A,I+.235,.3+A],[I+.25,0,I+.24,-.2,I+.21,-.38-A],[I+.18,-.5-A,I+.05,-.5-A,I+.02,-.38-A],[I-.01,-.2,I-.01,.1,I,.3+A]]);o(L,r([I,.45],[I+.25,-.45],"#454f5c","#262c35","#101318"),.8,.05,[I-.3,.8],[I+.3,-.3]),t.strokeStyle="rgba(6,8,11,.7)",t.lineWidth=.035,t.beginPath(),t.moveTo(I+.02,.02),t.lineTo(I+.22,0),t.stroke()}o(s([[-.5,.36],[-.3,.62,.1,.66,.3,.52],[.4,.4,.3,.3,.14,.33],[-.1,.36,-.3,.3,-.5,.36]]),r([-.4,.6],[.3,.3],"#4c5765","#1d2229"),.8,.05,[-.6,.9],[.4,.1]),t.restore()};return{tex:e,P:null,kare(h,f){let p=this.P=Dc(h),x=n===null?0:Math.hypot(p[1]-Dc(h-f)[1],p[2]-Dc(h-f)[2]);if(n=h,t.save(),t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,i.width,i.height),t.restore(),c(p,h),u(p),x>.25&&h>.1)for(let m=5;m>0;m--)t.globalAlpha=.2,d(Dc(h-f*m/5));t.globalAlpha=1,d(p),e.needsUpdate=!0},birak(){n=null,Dd.push(this)}}}var ks="vec4 gur(vec3 p){ return texture(uGur, p); }",kc=qn(8,ks+"const vec3 KAN = vec3(.62, .012, .02), KOR = vec3(1., .16, .1);",`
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
  yaz(c * son, a * son); }`),qg="const vec3 AY = vec3(.36, .66, .82), KOR = vec3(1., .13, .03); float egri(float x){ return .62 + .05 * x * x; }",kr=i=>i.toFixed(3),Fc=qn(9,ks+qg+"uniform sampler2D uAdam; uniform vec4 uDur, uPir; uniform float uGoz, uBas; const vec3 GECE = vec3(.0022, .003, .005);",`
vec4 adam(vec2 p, float b){ vec2 q = (p - vec2(${kr(Ai[0])}, ${kr(Ai[1])})) / vec2(${kr(Ai[2])}, ${kr(Ai[3])}); return textureLod(uAdam, clamp(q, 0., 1.), b) * smoothstep(0., .05, q.x) * smoothstep(1., .95, q.x) * smoothstep(0., .22, q.y) * step(q.y, 1.); }
void main(){ vec2 p = vP; float r = length(p), t = max(uT, 0.), dol = smoothstep(-.42, -.08, uT), son = 1. - smoothstep(2.35, 3., uT), kt = uT - ${Ei}; vec3 c = vec3(0.);
  float v = p.y - egri(p.x), yan = sign(v), ac = kt < 0. ? 0. : (1. - exp(-kt * 12.)) * exp(-kt * .8) * (1. - smoothstep(.9, 1.6, kt)), ucu = smoothstep(6.4, 2.4, abs(p.x)), g = .26 * ac * ucu; vec2 m = p - vec2(-.3 * ac * yan, g * yan * .8);
  // sis: ortasi ay isigi alir, suikastci onunde kapkara secilir
  vec4 w = gur(vec3(m * .06, uT * .05 + .2)); float n = gur(vec3(m * vec2(.11, .14) + (w.rg - .5) * .35, uT * .06)).r * .62 + gur(vec3(m * vec2(.28, .34) + (w.gb - .5) * .3, .4 + uT * .07)).g * .38;
  float a = smoothstep(0., .8, 1.6 - length((m - vec2(0., 2.1)) / vec2(6.1, 5.)) * (1.55 - .4 * dol) - (n - .5) * 1.35) * .93 * dol; c = GECE * a + AY * a * smoothstep(-.05, .25, uT) * exp(-length((p - vec2(0., 3.3)) / vec2(3.3, 2.7)) * 1.15) * (.1 + .36 * smoothstep(.36, .72, n));
  float ara = kt < 0. ? 1. : smoothstep(g - .05, g + .04, abs(v)); ara = mix(1., ara, min(1., ac * 3.) * ucu); a *= ara; c *= ara;
  // suikastci: karanliktan belirir, sonunda dumana karisir
  float eri = smoothstep(1.85, 2.6, uT), cz = smoothstep(.3, .7, gur(vec3(p * vec2(.2, .13) + vec2(0., -uT * .14), .7)).r * .65 + gur(vec3(p * .5, uT * .1)).g * .35); vec2 M = vec2(${Ds.map(kr)}), f = (p - M - uDur.yz) / uDur.x + M, kay = (vec2(n, w.b) - .5) * vec2(1.3, 1.) * eri; vec4 A = adam(f - kay, 0.); vec3 b = pow(A.rgb / max(A.a, .001), vec3(2.2));
  b *= .78 + .5 * gur(vec3(f.x * .5 + f.y * .3, f.y * .16 - f.x * .1, .35)).r; float sol = max(0., A.a - adam(f - kay + vec2(-.1, .1), 2.).a), sag = max(0., A.a - adam(f - kay + vec2(.1, .07), 2.).a), pat = kt > 0. ? exp(-kt * 5.) : 0.; b += AY * sol * (.5 + 2. * pat) + KOR * sag * .22 + b * pat * 2.;
  b *= smoothstep(.25, 1., uDur.w); float ga = A.a * smoothstep(0., .45, uDur.w) * smoothstep(eri * 1.27 - .25, eri * 1.27 - .02, cz + .001) * (1. - smoothstep(.8, 1., eri)); c = mix(c, b, ga); a = max(a, ga); c += (AY * .8 + KOR * .25) * exp(-max(abs(v) - g, 0.) * 9.) * ara * a * ac * ucu * (1. - ga) * .6;
  // gozler: iki ince kor. Bir an yildiz gibi parlar
  float cb = cos(uBas), sb = sin(uBas); vec2 B = vec2(${jo.map(kr)}), h = f - B; h = vec2(h.x * cb + h.y * sb, h.y * cb - h.x * sb) + B; vec2 e = vec2(abs(h.x - .02) - .48, h.y - 3.5); e.y -= e.x * .34; float en = .31, gk = .13 * min(1., uGoz) * (1. - pow(min(1., abs(e.x) / en), 1.7)), ey = e.y > 0. ? e.y * 1.9 : -e.y, gz = smoothstep(.03, -.03, ey - gk) * step(abs(e.x), en) * min(1., uGoz * 3.); c = mix(c, KOR * 1.1 + vec3(.5, .34, .2) * smoothstep(.02, -.1, ey - gk), gz); c += KOR * exp(-length(e * vec2(1., 1.7)) * 4.6) * .5 * min(uGoz, 1.6) * dol; a = max(a, gz);
  vec2 y = abs(p - uPir.xy); c += vec3(1., .96, .92) * uPir.z * (exp(-y.y * 24. - y.x * uPir.w) + exp(-y.x * 24. - y.y * uPir.w * .8) + .6 * exp(-length(y) * 9.)); yaz(c * son, a * son); }`,{uAdam:()=>null,uDur:()=>new ie(1,0,0,0),uPir:()=>new ie(0,0,0,3),uGoz:()=>0,uBas:()=>0}),Fd=qn(8,ks+qg,`
void main(){ vec2 p = vP; float v = p.y - egri(p.x), kt = uT - ${Ei}, x = clamp((5.6 - p.x) / 11.2, 0., 1.), gec = kt + .075 - x * .075, ge = .42 * pow(sin(3.1416 * pow(x, .8)), .8) + .001; vec3 c = vec3(0.); float uc2 = smoothstep(0., .16, x) * smoothstep(1., .84, x);
  float iz = smoothstep(0., .014, gec) * exp(-max(gec, 0.) * 10.) * uc2, bic = smoothstep(ge, ge * .1, v > 0. ? v * 2.4 : -v * .72); float tel = .6 + .4 * gur(vec3(p.x * .05, v * 1.6, .3)).r * 2.; c += mix(AY, vec3(1.), smoothstep(ge * .5, 0., abs(v))) * bic * iz * tel * 1.2 + AY * exp(-abs(v) * 5.) * iz * .4;
  if (kt > 0.) { float u = smoothstep(7., 1., abs(p.x)), k = .06 * u * exp(-kt * 4.) + .004; c += mix(vec3(1.), KOR * 1.2, smoothstep(.05, .4, kt)) * smoothstep(k, k * .2, abs(v)) * u * exp(-kt * 4.) * 1.6 + mix(AY, KOR, smoothstep(.02, .25, kt)) * exp(-abs(v) * (3. + kt * 12.)) * u * exp(-kt * 4.5) * .85 + vec3(.8, .94, 1.) * exp(-dot(p, p) * .5) * exp(-kt * 14.) * .6; }
  float P = max(c.r, max(c.g, c.b)); yaz(c, min(1., P * .55)); }`),Ud=qn(3,ks,`
void main(){ vec2 p = vP; float r = length(p), t = max(uT, 0.), b = 1.12 * (1. - exp(-t * 9.)); vec2 y = p / max(r, .001); float n = gur(vec3(y * .3, r * .1 - t * .13)).r * .65 + gur(vec3(p * .22, .3 - t * .12)).g * .35; float a = smoothstep(.12, -.25, r - b - (n - .5) * 1.5) * .95; vec3 c = vec3(.004, .005, .008) * a + vec3(.05, .1, .13) * smoothstep(.55, .8, n) * a * .5; yaz(c, a); }`),Uc=qn(8,ks+"const vec3 GUL = vec3(.60, .012, .07), PEM = vec3(.95, .27, .38);float kalp(vec2 p){ p.x = abs(p.x); if (p.y + p.x > 1.) return length(p - vec2(.25, .75)) - .35355; vec2 a = p - vec2(0., 1.), b = p - .5 * max(p.x + p.y, 0.); return sqrt(min(dot(a, a), dot(b, b))) * sign(p.x - p.y); }",`
void main(){ vec2 p = vP; float r = length(p), th = atan(p.y, p.x), t = max(uT, 0.), dol = smoothstep(-.44, 0., uT), son = 1. - smoothstep(2.7, 3.3, uT); vec3 c = vec3(0.); vec4 w = gur(vec3(p * .07, uT * .05));
  float a = smoothstep(.1, .85, 1.25 - r / 6. - (w.r - .5) * .8) * dol * .55; c += vec3(.035, .002, .01) * a;
  for (int i = 0; i < 6; i++) { float f = float(i), ac = smoothstep(0., 1., clamp((uT + .4 - (5. - f) * .055) / .62, 0., 1.)); ac = ac + sin(ac * 3.1416) * .07; float R = mix(1., mix(4.55, 1.55, f / 5.), ac) * (1. + .012 * sin(t * 2. + f)), N = i < 2 ? 6. : 5., don = f * .8 + (1. - ac) * 1.6 + t * .03, u = (th + don) / 6.2832 * N, k = floor(u), v = fract(u) - .5;
    // her tac yapragi bir yanindaki komsusunun ustune biner
    float buk = (gur(vec3(cos(th + don) * .35, sin(th + don) * .35, f * .17)).r - .5) * .34, lob = R * (1. - .2 * pow(abs(v) * 2., 2.6) + buk * .35) , d = r - lob; float ic = smoothstep(.035, -.035, d); if (ic > 0.) { float x = r / lob, yan = smoothstep(-.5, .5, v), kiv = smoothstep(.86, .98, x + buk * .1), dam = gur(vec3(cos(th + don) * 2.2, sin(th + don) * 2.2, x * .25 + f * .3)).r; vec3 y = mix(GUL * .06, GUL * .8, smoothstep(.5, .95, x)) * (.62 + .5 * yan) * (.8 + .35 * dam); y = mix(y, mix(GUL, PEM, .5) * (.75 + .4 * yan), kiv * .6); y *= mix(.42, 1., smoothstep(-.5, -.3, v)) * (1. + .22 * smoothstep(.1, .5, v)); y = mix(y, y * 1.25 + PEM * .06, exp(-t * 2.) * .8); c = mix(c, y, ic * dol); a = max(a, ic * dol * .98); }
    else c *= mix(1., .55 + .45 * smoothstep(0., .5, d), step(d, .5) * dol); }
  // kalp dalgalari: iki atis
  for (int i = 0; i < 2; i++) { float s = uT - float(i) * .34; if (s < 0.) continue; float R = 1.4 + (1. - exp(-s * 2.6)) * 6.4, d = abs(kalp(p / R + vec2(0., .56))) * R; c += mix(GUL, PEM, .6) * (exp(-pow(d / (.06 + s * .28), 2.)) * exp(-s * 3.4) * 1.1); a = max(a, exp(-pow(d / (.08 + s * .2), 2.)) * exp(-s * 3.4) * .6); }
  c += PEM * exp(-r * r * .22) * exp(-t * 9.) * step(0., uT) * .5 + GUL * exp(-r * 1.5) * dol * step(uT, 0.) * .7; yaz(c * son, a * son); }`),zc=qn(9,ks+"uniform vec2 uKan[7]; const vec3 ATES = vec3(1., .14, .012), KIZ = vec3(.42, .014, .006), AK = vec3(1., .36, .08);",`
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
  c += AK * exp(-r * r * .16) * exp(-t * 10.) * step(0., uT) * .7 + ATES * exp(-r * 1.4) * dol * step(uT, 0.) * .8; float RR = 1. + (1. - exp(-t * 3.4)) * 7.6; c += ATES * exp(-pow((r - RR) / (.12 + t * .9), 2.)) * exp(-t * 4.4) * step(0., uT) * .3; yaz(c * son, a * son); }`,{uKan:()=>Array.from({length:7},()=>new Gt)});function zd(i,t,e){let n=i.material.uniforms.uKan.value,s=[[.95,.42,1.25],[1.33,.72,4.9],[1.16,.17,6.4],[1.02,-.2,5.6],[.86,-.62,4.4]],r=.95+(.72-.95)*t+e*.1;n[0].set(.35,.1),n[1].set(.35+Math.cos(r+.25)*2.6*(.4+.6*t),.2+Math.sin(r+.25)*2.6);for(let o=1;o<5;o++){let[a,l,c]=s[o],u=1.45+(l-1.45)*t+e*(.05+o*.035),d=(c-1.6)*(.45+.55*t);n[o+1].set(n[1].x+Math.cos(u)*d,n[1].y+Math.sin(u)*d)}return n[6].set(.2,-1.1*t-.2),i}var Vd=qn(6,ks,`
void main(){ vec2 p = vP; float t = max(uT, 0.); vec4 w = gur(vec3(p.x * .12, p.y * .1 - t * .2, t * .06)); float n = gur(vec3(p.x * .2, p.y * .13 - t * .34, .3) + (w.rga - .5) * .3).r, gen = .5 + max(0., p.y) * .24, ust = -.4 + t * 3.4, a = smoothstep(gen + .3, gen * .2, abs(p.x + (w.g - .5) * 1.6 * smoothstep(0., 3., p.y)) + (n - .5) * 1.1) * smoothstep(-.7, .3, p.y) * smoothstep(ust + .8, ust - 1.4, p.y) * smoothstep(0., .25, uT) * (1. - smoothstep(1.7, 3., uT)) * .62; yaz(mix(vec3(.035), vec3(.16, .15, .145), n) * a, a); }`);var G=Math.random,ce=(i,t,e)=>Math.min(1,Math.max(0,(e-i)/(t-i))),Vc=i=>i*i*(3-2*i),$=new F,Gd=new F,Ur=new le,vn=i=>i[G()*i.length|0],Jo=["#2f7d1e","#4b9a2a","#1f5f1c","#6fae35"],Iw=["#8a4a1c","#a8652a","#5e3416","#94702c"],Qo=["#a30d2c","#c42348","#7d0a22","#d8506c"],Hd=["#4a2530","#5f3a3c","#38222a"],Fr=(i,t,e,n,s,r,o=.2)=>{for(let a=0;a<n;a++){let l=G()*6.28;i.yon(Math.cos(l)*s*(.3+G()),Math.sin(l)*s*(.3+G())+.2,G()*.5,$),i.toz.ekle({x:t.x+$.x*.1,y:t.y+$.y*.1,z:t.z+$.z*.1,vx:$.x,vy:$.y,vz:$.z,s:.92,b:e*.55,by:e*1.2,o:.4+G()*.4,a:o,toz:!0,renk:Array.isArray(r)?vn(r):r})}},ta=(i,t,e,n,s,r)=>{for(let o=0;o<n;o++){let a=G()*6.28,l=.7+G()*1.9;i.toz.ekle({x:t.x+Math.cos(a)*e*.5,y:.1,z:t.z+Math.sin(a)*e*.5,vx:Math.cos(a)*l,vy:.3,vz:Math.sin(a)*l,s:.91,b:.45*e,by:1.3*e,o:.5+G()*.4,a:r,toz:!0,renk:s})}},Gc=(i,t,e,n,s,r=1.2)=>{for(let o=0;o<e;o++){let a=G()*6.28,l=n*(.25+G());i.yon(Math.cos(a)*l,Math.sin(a)*l+r,G()*2,$),i.toz.ekle({x:t.x,y:t.y,z:t.z,vx:$.x,vy:$.y,vz:$.z,s:.925,b:.05+G()*.1,o:.6+G()*1.2,a:.9,renk:Array.isArray(s)?vn(s):s})}},ds=(i,t,e,n,s)=>{for(let r=0;r<e;r++){let o=s.ust?(G()-.5)*2.6+1.57:G()*6.28,a=n*(.35+G());i.yon(Math.cos(o)*a,Math.sin(o)*a+(s.yk??1),G()*2.5,$),i.uc.ekle({x:t.x+$.x*.05,y:t.y+$.y*.05,z:t.z+$.z*.05+(s.z||0),vx:$.x,vy:$.y,vz:$.z,g:i.yon(s.ruz||0,-(s.g??1.5),0).clone(),s:.945,b:s.b*(.7+G()*.6),o:(s.o||1.6)*(.7+G()*.6),tur:s.tur,renk:vn(s.renk),salin:1.1,h:2+G()*5})}},Xg=(i,t,e,n)=>{for(let s=0;s<e;s++){let r=G()*6.28,o=1+G()*2.2;i.uc.ekle({x:t.x,y:.2,z:t.z,vx:Math.cos(r)*o,vy:1.6+G()*2,vz:Math.sin(r)*o,g:new F(0,-3,0),s:.95,b:n.b*(.7+G()*.6),o:.5+G()*.5,tur:n.tur,renk:vn(n.renk),h:3+G()*5})}},Pw=(i,t,e,n,s=1)=>{for(let r=0;r<e;r++){let o=G()*6.28,a=(.8+G()*2.6)*s;i.toz.ekle({x:t.x,y:.15,z:t.z,vx:Math.cos(o)*a,vy:1.6+G()*2.6,vz:Math.sin(o)*a,g:11,s:.985,b:.05+G()*G()*.13,o:.25+G()*.25,a:1,toz:!0,renk:n})}},Hc=(i,t,e,n,s,r=1)=>{for(let o=0;o<e;o++){let a=G()*6.28,l=n*(.35+G());i.yon(Math.cos(a)*l,Math.abs(Math.sin(a))*l*r+1,G()*3,$),i.kiv.ekle({x:t.x,y:t.y,z:t.z,vx:$.x,vy:$.y,vz:$.z,g:i.yon(0,-12,0).clone(),s:.972,o:.35+G()*.7,k:.013+G()*.014,u:.06,ak:.3,renk:s})}},Wd=(i,t,e,n)=>n.copy(e).applyQuaternion(Ur.copy(t.g.quaternion).invert()),dn=(i,t,e,n,s,r,o,a,l=0,c=1.3)=>{let u=t[n];u||(u=t[n]=s(),i.ekle(u),t.cop.push(u));let d=u.material.uniforms;return d.uT.value=a,d.uCik.value=l,i.koy(u,r,o*c,o*(u.boy||1)),i.kart(u,t),u},Yg=(i,t,e)=>{for(let n of i.g.userData.yazilar)n.emissiveIntensity=n.userData.on?t:e},ea=i=>{let t=i-Math.floor(i),e=(n,s)=>Math.exp(-(((t-n)/s)**2));return e(.12,.055)+.7*e(.36,.07)};function Kg(){let i=new nn,t=new zn({color:"#b9c8d2",metalness:1,roughness:.2,envMapIntensity:1.8,flatShading:!0,emissive:"#4d6a78"}),e=new zn({color:"#4a505c",emissive:"#0b0e13",metalness:.85,roughness:.4,envMapIntensity:1.7}),n=(s,r,o,a,l,c=[1,1,1])=>{let u=new Qt(s,r);return u.position.set(o,a,l),u.scale.set(...c),i.add(u),u};n(new Es(.13,.11,.9,4,1),t,0,.95,0,[1,1,.3]),n(new mo(.1102,.5,4,1),t,0,.25,0,[1,-1,.3]),n(new mi(.62,.085,.13),e,0,1.43,0);for(let s of[-1,1])n(new is(.066,10,8),e,.32*s,1.45,0);n(new Es(.055,.05,.5,10),e,0,1.7,0);for(let s=0;s<4;s++)n(new go(.056,.012,6,12),t,0,1.54+s*.1,0).rotation.x=Math.PI/2;return n(new is(.085,12,10),t,0,2,0),i.birak=()=>{i.traverse(s=>s.geometry?.dispose()),t.dispose(),e.dispose()},i}var Zg={5:{hazir:()=>[Nc(),Oc()],cik:470,sarj:440,dus:190,carp(i,t,e,n,s){ta(i,e,n.boy,Math.min(6,Math.round(e.g*.5))*s,"#5d6b45",.13),e.g>3&&Xg(i,e,Math.round(3*s),{tur:0,b:.36,renk:Jo})},iz(i,t,e,n){G()<.3&&i.toz.ekle({x:n.x+(G()-.5)*e.boy,y:n.y+(G()-.5)*e.boy,z:n.z+(G()-.5)*e.boy,vy:.5,vx:(G()-.5)*.6,b:.05+G()*.06,o:.5+G()*.5,a:.8,renk:"#a8f05a"})},indi(i,t,e,n,s){Fr(i,n,e.olcek,s?8:4,2.4,"#6b7350",.16),s&&ds(i,n,7,4,{tur:0,b:e.olcek*.32,renk:Jo,o:.85,g:2.4}),i.sars=Math.max(i.sars,s?2:.8)},dolu(i,t,e,n,s){if(s.uIsik.value=n*n*.8,n<=0)return;let r=-.42*(1-n)-.001;if(dn(i,t,e,"orman",Nc,e.g.position,e.g.scale.x,r),dn(i,t,e,"filiz",Oc,e.g.position,e.g.scale.x,r,0,1.1),G()<.6){i.yon((G()-.5)*6,(G()-.5)*5,0,$);let o=e.g.position;i.toz.ekle({x:o.x+$.x,y:o.y+$.y,z:o.z+$.z,vx:-$.x*2,vy:-$.y*2,vz:-$.z*2,s:1,b:.06+G()*.06,o:.42,a:.85,renk:"#a8f05a"})}},yirmi(i,t,e,n){let s=e.g.userData.U,r=n.p;i.parla(r,"#9be85a",90),i.sars=6,Gc(i,r,80,7,["#a8f05a","#6fd23c"]),ds(i,r,26,9,{tur:0,b:e.olcek*.38,renk:Jo,o:2.3,ust:!0,g:1.8}),n.f=(o,a,l,c,u)=>{dn(i,t,e,"orman",Nc,l,c,o,u);let d=dn(i,t,e,"filiz",Oc,l,c,o,u,1.1);d.material.uniforms.uZaman.value=o,s.uIsik.value=(.14+.9*Math.exp(-o*2.4)+Math.sin(o*3)*.03)*(1-u),o>.5&&o<2.4&&G()<.07&&(i.yon((G()-.5)*5*c,2.6*c,.6,$),i.uc.ekle({x:l.x+$.x,y:l.y+$.y,z:l.z+$.z,vx:0,vy:0,vz:0,g:i.yon(.2,-1.3,0).clone(),s:.96,b:c*.3,o:1.6,tur:G()<.5?1:0,renk:G()<.5?"#f0d9e4":vn(Jo),salin:1.4}))}},bir(i,t,e,n){let s=e.g.userData.U,r=0;n.f=(o,a,l,c,u)=>{s.uKul.value=ce(.05,.8,o),s.uIsik.value=0;let d=ce(1.05,2.2,o);s.uEri.value=d*1.15,e.golge=1-d;for(let h of e.g.userData.yazilar)h.opacity=1-(h.userData.on?ce(.45,.7,d):ce(.1,.5,d));if(o>.3&&G()<(d>0&&d<1?.95:.12))for(let h=0;h<(d>0?2:1);h++){i.yon((G()-.5)*1.7*c,(G()-.5)*1.7*c,c*.8,$);let f={x:l.x+$.x,y:l.y+$.y,z:l.z+$.z};i.yon(1.2+G()*2.6,.4+G()*1.6,0,$),i.uc.ekle({...f,vx:$.x,vy:$.y,vz:$.z,g:i.yon(1.6,-.9,0).clone(),s:.97,b:c*(.24+G()*.16),o:1.3+G()*.8,tur:0,renk:vn(Iw),salin:1.6})}!r&&o>.5&&(r=1,t.k.classList.add("kuru")),d>=1&&(e.g.visible=!1)}},cik3(i,t,e,n,s){G()<.22&&ds(i,n,1,2.4,{tur:0,b:s*.3,renk:Jo,o:.8}),G()<.5&&Gc(i,n,1,1.6,"#a8f05a")}},6:{hazir:()=>[kc()],cik:480,sarj:430,dus:180,carp(i,t,e,n,s){ta(i,e,n.boy,Math.min(5,Math.round(e.g*.4))*s,"#6d5f5e",.12),Pw(i,e,Math.round(Math.min(10,e.g*.8)*s),"#6d0510"),n.siv&&n.siv.h.add($.set(G()-.5,0,G()-.5).multiplyScalar(e.g*.5)),e.g>11&&(i.sars=Math.max(i.sars,1.4))},iz(i,t,e,n){G()<.35&&i.toz.ekle({x:n.x,y:n.y,z:n.z,vx:(G()-.5)*.4,vy:.1,vz:(G()-.5)*.4,b:e.boy*.6,by:e.boy,o:.3+G()*.3,a:.13,toz:!0,renk:"#3a0509"})},kare(i,t,e,n,s,r,o,a){let l=e.siv??={n:new F(0,1,0),h:new F,p:a.clone(),v:new F},c=Math.max(o,.001);$.copy(a).sub(l.p).divideScalar(c).clampLength(0,14),l.p.copy(a),Gd.copy($).sub(l.v).multiplyScalar(-.05).clampLength(0,.9),l.v.lerp($,.4),$.set(0,1,0).lerp(i.yon(0,.975,.22,new F),s).add(Gd).sub(l.n);let u=Math.ceil(c/.009);for(let d=0;d<u;d++)l.h.addScaledVector($,95*c/u).multiplyScalar(1-3.4*c/u),l.n.addScaledVector(l.h,c/u),$.addScaledVector(l.h,-c/u);l.n.normalize(),n.uAsagi.value.copy(l.n).applyQuaternion(Ur.copy(e.g.quaternion).invert())},indi(i,t,e,n,s){Fr(i,n,e.olcek,s?8:4,2.6,"#8d7a72",.16),e.siv?.h.add(i.yon((G()-.5)*9,0,3)),i.sars=Math.max(i.sars,s?2.6:.9)},dolu(i,t,e,n,s){s.uIsik.value=n*n*.34,s.uSiv.value=.16+n*.5,!(n<=0)&&dn(i,t,e,"ay",kc,e.g.position,e.g.scale.x,-.42*(1-n)-.001)},yarasa(i,t,e,n,s){for(let r=0;r<n;r++){let o=G()*3.9-.4,a=5+G()*6;i.yon(Math.cos(o)*a,Math.sin(o)*a*.8+1.2,.4+G()*2.4,$);let l=new le().setFromRotationMatrix(new te().makeBasis(i.sag,i.ust,i.arka)).multiply(new le().setFromEuler(new An((G()-.5)*.7,(G()-.5)*.8,(Math.PI/2-o)*-.55+(G()-.5)*.5)));i.uc.ekle({x:t.x+$.x*.06,y:t.y+$.y*.06,z:t.z+$.z*.06,vx:$.x,vy:$.y,vz:$.z,g:i.yon(Math.cos(o)*2,2.2,0).clone(),s:.975,b:e*(.55+G()*.6),by:e*.5,o:1.1+G()*1.1,gec:G()*s,tur:2,renk:G()<.75?"#070205":"#2c0408",kan:17+G()*12,h:.25,q:l})}},yirmi(i,t,e,n){let s=e.g.userData.U,r=n.p;i.parla(r,"#ff2a2a",110),i.sars=9,this.yarasa(i,r,e.olcek,34,.8);for(let o=0;o<70;o++){let a=(G()-.5)*2.9+1.57,l=4+G()*7;i.yon(Math.cos(a)*l,Math.sin(a)*l,G()*2.5,$),i.toz.ekle({x:r.x,y:r.y,z:r.z,vx:$.x,vy:$.y,vz:$.z,s:.94,b:.06+G()*G()*.2,o:.4+G()*.6,a:1,toz:!0,renk:vn(["#6d0510","#8e0a16","#4a0309"])})}n.f=(o,a,l,c,u)=>{dn(i,t,e,"ay",kc,l,c,o,u),s.uSiv.value=.66-.3*ce(.6,2.2,o),s.uIsik.value=(.06+.4*Math.exp(-o*2.2)+ea(o*.95)*.14)*(1-u)}},bir(i,t,e,n){let s=e.g.userData.U,r=0;n.f=(o,a,l,c,u)=>{let d=[.12,.34,.56];for(;r<3&&o>d[r];)r++,i.sars=2+r*1.2,e.siv?.h.add(i.yon((G()-.5)*8,0,2)),r===3&&t.k.classList.add("kanli");s.uCat.value+=([0,.25,.45,.7][r]-s.uCat.value)*Math.min(1,a*22);let h=ce(.5,1.9,o);if(s.uSiv.value=.16-1.4*h*(2-h)*.98,s.uKul.value=ce(.6,2,o),o>.45&&o<2&&G()<.85)for(let f=0;f<2;f++){i.yon((G()-.5)*1.3*c,(-.45-G()*.4)*c,c*.75,$);let p={x:l.x+$.x,y:l.y+$.y,z:l.z+$.z};i.yon((G()-.5)*.4,-1.4-G()*2.6,0,$),i.toz.ekle({...p,vx:$.x,vy:$.y,vz:$.z,s:1.014,b:.06+G()*.1,o:.3+G()*.35,a:1,toz:!0,renk:vn(["#6d0510","#8e0a16","#4a0309"])})}}},cik3(i,t,e,n,s){G()<.5&&Fr(i,n,s,1,1.4,"#3a0509",.2),t.ozel>=0&&G()<.1&&this.yarasa(i,n,s*.7,1,0)}},7:{hazir:()=>{let i=kd(),t=Fc();return i.kare(.3,.016),i.birak(),t.material.uniforms.uAdam.value=i.tex,[t,Fd(),Ud(),Kg()]},cik:560,sarj:400,dus:110,is(i,t,e,n,s,r=.3){Fr(i,t,e,n,s,["#07090d","#0f131a","#1a212c"],r)},carp(i,t,e,n,s){if(ta(i,e,n.boy,Math.min(7,Math.round(e.g*.6))*s,"#12151b",.2),e.g>6)for(let r=0;r<5*s;r++){let o=G()*6.28,a=3+G()*5;i.kiv.ekle({x:e.x,y:.1,z:e.z,vx:Math.cos(o)*a,vy:1+G()*2.5,vz:Math.sin(o)*a,g:new F(0,-14,0),s:.95,o:.12+G()*.18,k:.012,u:.05,ak:.7,renk:"#a6d6e8"})}},iz(i,t,e,n){i.toz.ekle({x:n.x,y:n.y,z:n.z,vx:(G()-.5)*.4,vy:.12,vz:(G()-.5)*.4,b:e.boy*1.5,by:e.boy*.6,o:.28+G()*.22,a:.3,toz:!0,renk:"#06080c"})},kare(i,t,e,n,s,r,o,a){if(r>0||s<=0)return;let l=Vc(ce(.03,.24,s))*(1-Vc(ce(.74,.97,s)));n.uEri.value=l*1.15,e.golge=1-l;for(let c of e.g.userData.yazilar)c.opacity=(e.x.b?1-s*.45:1)*(1-ce(.25,.6,l));e.g.children[0].visible=l<.99,e.g.children[0].castShadow=l<.2,l>.02&&l<.985&&this.is(i,a,e.g.scale.x*1.9,e.asil?5:2,1.7,.5)},indi(i,t,e,n,s){this.is(i,n,e.olcek,s?12:6,4,.34),i.sars=Math.max(i.sars,s?3:1)},dolu(i,t,e,n,s){if(s.uIsik.value=n*.35,n<=0)return;let r=e.g.position,o=e.g.scale.x,a=dn(i,t,e,"suikast",Fc,r,o,-.42*(1-n)-.001).material.uniforms;a.uDur.value.set(.6,0,0,0),a.uGoz.value=Vc(ce(.42,.7,n))*(1-.9*Math.exp(-(((n-.82)/.045)**2))),G()<.8&&(i.yon((G()-.5)*11,(G()-.3)*7,-.5,$),i.toz.ekle({x:r.x+$.x,y:r.y+$.y,z:r.z+$.z,vx:-$.x*.9,vy:-$.y*.9,vz:0,s:1,b:.7,by:.9,o:.5,a:.22,toz:!0,renk:"#06080c"}))},yirmi(i,t,e,n){let s=e.g.userData.U,r=kd(),o=new F,a=0;t.cop.push(r);let l=(c,u,d,h,f=0)=>i.yon(d*u,h*u,f,o).add(c);n.f=(c,u,d,h,f)=>{c<2.75&&r.kare(c,u);let p=r.P,x=dn(i,t,e,"suikast",Fc,d,h,c,f).material.uniforms,m=p[8],g=ce(-.02,.14,c);x.uAdam.value=r.tex,x.uDur.value.set(m,0,0,g),x.uBas.value=p[6]*Math.PI/180,x.uGoz.value=(1+1.2*Math.exp(-Math.abs(c-Ei)*7))*(1-Vc(ce(2.35,2.75,c)));let v=ce(.2,.4,c),b=ce(.4,.58,c),_=p[3]*Math.PI/180;if(v>0&&v<1){let w=.5+v*3.7,M=.3-v*.2;x.uPir.value.set((p[1]+Math.cos(_)*w-Math.sin(_)*M-Ds[0])*m+Ds[0],(p[2]+Math.sin(_)*w+Math.cos(_)*M-Ds[1])*m+Ds[1],Math.sin(v*Math.PI)*1.1,3.2)}else b>0&&b<1?x.uPir.value.set(.62,3.62,Math.sin(b*Math.PI)*1.2,2.4):x.uPir.value.z=0;if(c>.55&&c<1.7){let w=dn(i,t,e,"savur",Fd,d,h,c,f,-1.15);w.renderOrder=4,w.visible=!0}else t.savur&&(t.savur.visible=!1);if(a||(a=1,i.sars=5,this.is(i,d,h*1.4,14,6,.4)),a===1&&c>Ei){a=2,i.sars=11,t.k.classList.add("kesildi"),i.parla(d,"#cfeaf5",120);for(let w=0;w<60;w++){let M=(G()-.5)*10,y=G()<.5?-1:1,S=3+G()*6;l(d,h,M,.62+.05*M*M,.9),i.yon((-.9+G()*.7)*S,y*(.3+G())*S,G(),$),i.kiv.ekle({x:o.x,y:o.y,z:o.z,vx:$.x,vy:$.y,vz:$.z,g:i.yon(0,-9,0).clone(),s:.945,o:.5*(.4+G()),k:.014,u:.055,ak:.8,renk:G()<.3?"#ff6a3c":"#a6d6e8"})}this.is(i,d,e.olcek,10,5,.34)}if(c>1.85&&c<2.6)for(let w=0;w<2;w++)l(d,h,(G()-.5)*6,.4+G()*3.4,-.7),i.yon((G()-.5)*1.6,.5+G()*1.6,0,$),i.toz.ekle({x:o.x,y:o.y,z:o.z,vx:$.x,vy:$.y,vz:$.z,s:.97,b:h*.6,by:h*1.5,o:.5+G()*.5,a:.22,toz:!0,renk:"#07090d"});s.uIsik.value=(.08+.5*Math.exp(-c*6)+(c>Ei?1.3*Math.exp(-(c-Ei)*4):0))*(1-f),Yg(e,.9+(c>Ei?1.4*Math.exp(-(c-Ei)*2):0),.3)}},bir(i,t,e,n){let s=e.g.userData.U,r=Kg(),o=new le,a=0;r.visible=!1,i.ekle(r),t.cop.push(r);let l=new F;n.f=(c,u,d,h,f)=>{if(c<.5){e.g.position.addScaledVector(i.sag,Math.sin(c*85)*.03*h*c*2),G()<.4&&this.is(i,d,h,1,1.4,.25);return}r.visible=!0;let p=ce(.5,.62,c),x=c-.62;i.yon(.3*h,-.34*h,h*.3,l).add(d),$.copy(i.yon(.6,.74,.3)).normalize(),Nw.lookAt(Gd.set(0,0,0),i.arka,$),Ur.setFromUnitVectors($g,$),o.copy(Ur).multiply(Lw.setFromAxisAngle($g,.5));let m=x>0?Math.sin(x*46)*.16*Math.exp(-x*5.5):0;if(r.quaternion.copy(o),r.rotateZ(m),r.position.copy(l).addScaledVector($,(1-p)*9),r.scale.setScalar(h*1.05*(1-ce(.2,1,f))),x>0&&!a){a=1,e.g.children[0].visible=!1,e.golge=0;for(let g of e.g.userData.yazilar)g.userData.on||(g.opacity=0);i.sars=8,i.parla(d,"#cfeaf5",60),this.is(i,d,h*1.5,34,6.5,.5),t.k.classList.add("saplandi");for(let g=0;g<20;g++){let v=G()*6.28,b=3+G()*5;i.yon(Math.cos(v)*b,Math.sin(v)*b+1,1,$),i.kiv.ekle({x:l.x,y:l.y,z:l.z,vx:$.x,vy:$.y,vz:$.z,s:.94,o:.15+G()*.25,k:.013,u:.05,ak:.8,renk:"#a6d6e8"})}}if(x>0){let g=dn(i,t,e,"golge_",Ud,d,h*.92,x,f,.5);g.renderOrder=-1;for(let v of e.g.userData.yazilar)v.userData.on&&(v.emissiveIntensity=1.1+1.4*Math.exp(-x*3),v.userData.m.scale.setScalar(.62*(1+.55*ce(0,.35,x))))}}},cik3(i,t,e,n,s){G()<.8&&this.is(i,n,s,1,1.8,.3)}},8:{hazir:()=>[Uc()],cik:480,sarj:560,dus:190,carp(i,t,e,n,s){ta(i,e,n.boy,Math.min(5,Math.round(e.g*.4))*s,"#a07a80",.12),e.g>3&&Xg(i,e,Math.round(3*s),{tur:1,b:.34,renk:Qo})},iz(i,t,e,n){G()<.4&&i.toz.ekle({x:n.x+(G()-.5)*e.boy,y:n.y+(G()-.5)*e.boy,z:n.z+(G()-.5)*e.boy,vy:.4,vx:(G()-.5)*.5,b:.05+G()*.07,o:.4+G()*.5,a:.8,renk:vn(["#ff6f98","#ffb3c6"])})},kare(i,t,e,n,s,r){if(Wd(i,e,i.ust,n.uAsagi.value),e.kirik)return;let o=ea(performance.now()/860);n.uGoz.value=r<0?s*(.55+.5*o):.5*Math.exp(-r/160)+.1+.22*o,r<0&&s>.5&&e.g.scale.multiplyScalar(1+o*.035)},indi(i,t,e,n,s){Fr(i,n,e.olcek,s?7:4,2.4,"#b08a86",.14),s&&ds(i,n,7,4,{tur:1,b:e.olcek*.3,renk:Qo,o:.85,g:2.4}),i.sars=Math.max(i.sars,s?1.8:.7)},dolu(i,t,e,n,s){let r=ea(n*1.9);if(s.uIsik.value=n*.45+r*.4,s.uGoz.value=.6+r*.5,e.g.scale.multiplyScalar(1+r*.06),!(n<=0)&&(dn(i,t,e,"gul",Uc,e.g.position,e.g.scale.x,-.44*(1-n)-.001),G()<.5)){i.yon((G()-.5)*6,(G()-.5)*5,0,$);let o=e.g.position;i.toz.ekle({x:o.x+$.x,y:o.y+$.y,z:o.z+$.z,vx:-$.x*2,vy:-$.y*2,vz:-$.z*2,s:1,b:.06+G()*.07,o:.42,a:.85,renk:"#ff8fb0"})}},yirmi(i,t,e,n){let s=e.g.userData.U,r=n.p;i.parla(r,"#ff7fa5",80),i.sars=5,Gc(i,r,70,7,["#ff6f98","#ffb3c6"]),ds(i,r,34,9,{tur:1,b:e.olcek*.36,renk:Qo,o:2.5,ust:!0,g:1.6}),n.f=(o,a,l,c,u)=>{dn(i,t,e,"gul",Uc,l,c,o,u);let d=ea(o*1.15);s.uIsik.value=(.1+.6*Math.exp(-o*2.4)+d*.22)*(1-u),s.uGoz.value=.25+d*.4,e.g.scale.multiplyScalar(1+d*.035),o>.3&&o<2.5&&G()<.16&&(i.yon((G()-.5)*8*c,3.4*c,.8,$),i.uc.ekle({x:l.x+$.x,y:l.y+$.y,z:l.z+$.z,g:i.yon((G()-.5)*.6,-1.7,0).clone(),s:.965,b:c*(.24+G()*.14),o:1.9,tur:1,renk:vn(Qo),salin:1.6}))}},bir(i,t,e,n){let s=e.g.userData.U,r=0,o;n.f=(a,l,c,u,d)=>{let h=ea(a*1.9);if(s.uGoz.value=(.6+h*.5)*(1-ce(.3,.62,a)),s.uKul.value=ce(.25,1.1,a),s.uCat.value=ce(.18,.5,a)*.34*(1-ce(.6,.8,a)),a<.6){a>.2&&e.g.rotateZ(Math.sin(a*95)*.03*ce(.2,.5,a));return}if(!r){r=1,e.kirik=!0,o=Or(...e.yap);let g=o.userData.U;g.uKay.value.copy(s.uKay.value),Wd(i,e,i.sag,s.uYx.value),g.uYx.value.copy(s.uYx.value),s.uYar.value=-1,g.uYar.value=1,o.children[0].castShadow=!1,i.ekle(o),o.birak=()=>Lc(o),t.cop.push(o),i.sars=6,i.parla(c,"#ff7fa5",40),t.k.classList.add("soluk");for(let[v,b]of[[e.g,1],[o,-1]])for(let _ of v.userData.yazilar){let w=(_.userData.m.position.dot(s.uYx.value)-.27)*b;(!_.userData.on&&w>-.17||_.userData.on&&b<0)&&(_.userData.m.visible=!1)}for(let v=0;v<26;v++)i.yon((G()-.5)*5,(G()-.4)*4,1+G(),$),i.toz.ekle({x:c.x+$.x*.1*u,y:c.y+$.y*.15*u,z:c.z+$.z*u,vx:$.x,vy:$.y,vz:$.z,g:0,s:.94,b:.04+G()*.07,o:.5+G()*.4,a:.95,toz:!0,renk:vn(["#8c6a72","#c9a6ad","#5f3a45"])});ds(i,c,12,3,{tur:1,b:u*.32,renk:Hd,o:2.2,g:1.4,yk:.5})}let f=a-.6,p=1-Math.exp(-f*5),x=1+Math.exp(-f*6)*Math.sin(f*17)*.35,m=o.userData.U;m.uKul.value=s.uKul.value,m.uZaman.value=s.uZaman.value,m.uAsagi.value.copy(s.uAsagi.value),m.uGoz.value=0,m.uEri.value=s.uEri.value,o.position.copy(e.g.position),o.quaternion.copy(e.g.quaternion),o.scale.copy(e.g.scale),o.userData.yazilar.forEach((g,v)=>{g.opacity=1-ce(0,.45,d)}),e.g.position.addScaledVector(i.sag,-.2*u*p*x).addScaledVector(i.ust,-.05*u*p),e.g.quaternion.premultiply(Ur.setFromAxisAngle(i.arka,.15*p*x)),o.position.addScaledVector(i.sag,.34*u*p*x).addScaledVector(i.ust,-.13*u*p),o.quaternion.premultiply(Ur.setFromAxisAngle(i.arka,-.3*p*x)),d>0&&(m.uEri.value=d*1.12),a<2.4&&G()<.06&&ds(i,c,1,1.6,{tur:1,b:u*.28,renk:Hd,o:1.8,g:1.5,yk:.4})}},cik3(i,t,e,n,s){G()<.3&&ds(i,n,1,2.2,{tur:1,b:s*.3,renk:t.ozel<0?Hd:Qo,o:.8}),G()<.5&&Gc(i,n,1,1.6,"#ff8fb0")}},9:{hazir:()=>[zc(),Vd()],cik:410,sarj:430,dus:130,alev(i,t,e,n,s){for(let r=0;r<n;r++)i.yon((G()-.5)*s,G()*s,G()*.4,$),i.toz.ekle({x:t.x+(G()-.5)*e*.7,y:t.y+(G()-.5)*e*.7,z:t.z+(G()-.5)*e*.7,vx:$.x,vy:$.y,vz:$.z,s:.94,b:e*(.55+G()*.5),by:-e*.35,o:.2+G()*.24,a:.3,renk:vn(["#ff4a12","#e0280a","#ff6a1e"])})},carp(i,t,e,n,s){ta(i,e,n.boy,4*s,"#4a413c",.14),this.alev(i,e,n.boy,Math.round(5*s),2.4);for(let r=0;r<Math.min(12,e.g)*s;r++){let o=G()*6.28,a=2.4+G()*e.g*.5;i.kiv.ekle({x:e.x,y:.1,z:e.z,vx:Math.cos(o)*a,vy:1.5+G()*4,vz:Math.sin(o)*a,g:new F(0,-13,0),s:.96,o:.2+G()*.35,k:.015,u:.055,ak:.3,renk:"#ff5a1c"})}e.g>9&&(i.sars=Math.max(i.sars,2))},iz(i,t,e,n){this.alev(i,n,e.boy,2,.8),G()<.4&&i.toz.ekle({x:n.x,y:n.y,z:n.z,vy:.4,b:e.boy*.7,by:e.boy*.9,o:.35+G()*.3,a:.13,toz:!0,renk:"#1c1614"})},kare(i,t,e,n,s,r){if(t.oz?.z===e)return;let o=performance.now()/1e3;n.uIsik.value=r<0?.13+.08*Math.sin(o*13)*Math.sin(o*7.3):.13*Math.exp(-r/350)},indi(i,t,e,n,s){let r=n.clone().addScaledVector(i.ust,-e.olcek*.7);Fr(i,n,e.olcek,s?7:4,2.4,"#5a4a40",.18),s&&(this.alev(i,r,e.olcek,8,3),Hc(i,r,14,4.5,"#ff5a1c",.8)),i.sars=Math.max(i.sars,s?4:1.4)},dolu(i,t,e,n,s){s.uIsik.value=.13+n*.6;let r=ce(.3,1,n);r<=0||(zd(dn(i,t,e,"kanat",zc,e.g.position,e.g.scale.x*.8,-.4*(1-r)-.001),.3+.3*r,0),G()<n&&Hc(i,e.g.position,2,3.4,"#ff5a1c"),this.alev(i,e.g.position,e.g.scale.x*1.2,1,2))},yirmi(i,t,e,n){let s=e.g.userData.U,r=n.p;i.parla(r,"#ff6a26",140),i.sars=12,Hc(i,r,150,11,"#ff5a1c",1.2),this.alev(i,r,e.olcek*1.6,26,9),t.k.classList.add("damgali"),n.f=(o,a,l,c,u)=>{let d=1-Math.exp(-o*6.5)*Math.cos(o*9),h=Math.sin(o*4.4)*Math.min(1,o*1.6);if(zd(dn(i,t,e,"kanat",zc,l,c,o,u),.6+.44*d,h),s.uIsik.value=(.12+.8*Math.exp(-o*2.2)+.06*Math.sin(o*9))*(1-u),Yg(e,1.9+1.2*Math.exp(-o*1.6),.85),o<2.4&&G()<.5){i.yon((G()-.5)*9*c,(G()*2.6-.4)*c,-.4,$);let f={x:l.x+$.x,y:l.y+$.y,z:l.z+$.z};i.yon((G()-.5)*.8,1.6+G()*2.4,0,$),i.toz.ekle({...f,vx:$.x,vy:$.y,vz:$.z,s:.985,b:.05+G()*.08,o:.7+G()*.8,a:.85,renk:"#ff5a1c"})}}},bir(i,t,e,n){let s=e.g.userData.U,r=0;n.f=(o,a,l,c,u)=>{let d=ce(.05,.75,o);s.uIsik.value=(1-d)*(.5+.4*Math.sin(o*47))*.8,s.uKul.value=ce(.12,1.05,o);for(let f of e.g.userData.yazilar)f.emissiveIntensity=(f.userData.on?1.9:.85)*Math.max(f.userData.on?.42:0,1-d*(1.05+.2*Math.sin(o*60)));o<.5&&G()<.6&&this.alev(i,l,c,1,2),o>.35&&dn(i,t,e,"duman",Vd,l,c,o-.35,u,1.1),!r&&o>.55&&(r=1,t.k.classList.add("yandi"),i.sars=3);let h=ce(1.15,2.25,o);s.uErime.value=h>0?1:0,Wd(i,e,$.copy(i.ust).multiplyScalar(-1),s.uAsagi.value),s.uEri.value=h>0?-.35+h*1.65:0,e.golge=1-h;for(let f of e.g.userData.yazilar)f.opacity=1-ce(f.userData.on?.36:.1,f.userData.on?.56:.4,h);if(h>0&&h<.95)for(let f=0;f<4;f++){i.yon((G()-.5)*1.7*c,(.8-h*1.75+(G()-.5)*.3)*c,c*.5,$);let p={x:l.x+$.x,y:l.y+$.y,z:l.z+$.z};i.yon(.8+G()*2,.3+G()*1.6,G()*.4,$),f?i.toz.ekle({...p,vx:$.x,vy:$.y,vz:$.z,s:.99,b:.03+G()*.08,o:.6+G()*.7,a:.9,toz:!0,renk:vn(["#8a8582","#4a4644","#2a2625","#b5b0ac"])}):G()<.5?i.uc.ekle({...p,vx:$.x,vy:$.y,vz:$.z,g:i.yon(1.2,.3,0).clone(),s:.97,b:c*(.1+G()*.12),o:1+G()*.7,tur:3,renk:vn(["#8a8582","#3a3635","#5e5956"])}):i.toz.ekle({...p,vx:$.x,vy:$.y+.4,vz:$.z,s:.985,b:.05+G()*.05,o:.6+G()*.5,a:.9,renk:"#ff5a1c"})}h>=1&&(e.g.visible=!1)}},cik3(i,t,e,n,s){G()<.5&&this.alev(i,n,s,1,1.6),G()<.4&&Hc(i,n,1,2.4,"#ff5a1c")}}},$g=new F(0,1,0),Lw=new le,Nw=new te;var et=Math.random,Te=(i,t,e)=>Math.min(1,Math.max(0,(e-i)/(t-i))),it=new F,na=new le,Wc=(i,t,e,n,s,r=.15)=>{for(let o=0;o<n;o++){let a=et()*6.28,l=.7+et()*1.9;i.toz.ekle({x:t.x+Math.cos(a)*e*.5,y:.1,z:t.z+Math.sin(a)*e*.5,vx:Math.cos(a)*l,vy:.3,vz:Math.sin(a)*l,s:.91,b:.45*e,by:1.3*e,o:.5+et()*.4,a:r,toz:!0,renk:s})}},qc=(i,t,e,n,s=.2,r=9)=>{for(let o=0;o<r;o++){let a=o%2?1:-1;i.yon(a*(.5+et()*2.6),-.1+et()*.7,.4,it);let l=i.yon(a*et()*t.olcek*.8,-t.olcek*.82,t.olcek*.5);i.toz.ekle({x:e.x+l.x,y:e.y+l.y,z:e.z+l.z,vx:it.x,vy:it.y,vz:it.z,s:.9,b:t.olcek*.5,by:t.olcek*1.2,o:.45+et()*.35,a:s,toz:!0,renk:n})}},Xc=(i,t,e,n)=>{for(let s=0;s<e;s++)n(et()*6.28,s)},ia=i=>"#"+i.g.userData.U.uKor.value.getHexString(),sa=i=>{let t={},e=i.g.userData.U.uKor.value.clone();return e.getHSL(t),"#"+e.setHSL(t.h<.1||t.h>.92?.014:t.h,.95,.5).getHexString()},Fs={...Zg,1:{hazir:()=>[Nd("#fff")],cik:430,sarj:360,dus:170,carp(i,t,e,n,s){let r=Math.min(9,Math.round(e.g*.7))*s;Wc(i,e,n.boy,r,"#8d8478"),e.g>11&&(i.sars=Math.max(i.sars,1.6))},iz(i,t,e,n,s){et()<.55&&i.toz.ekle({x:n.x,y:n.y,z:n.z,vx:(et()-.5)*.5,vy:.2,vz:(et()-.5)*.5,b:e.boy*.7,by:e.boy*1.1,o:.35+et()*.3,a:.13,toz:!0,renk:"#"+e.g.userData.U.uKoyu.value.clone().lerp(e.g.userData.U.uRenk.value,.4).getHexString()})},indi(i,t,e,n,s){qc(i,e,n,"#a3937a"),i.sars=Math.max(i.sars,s?3:1)},dolu(i,t,e,n,s){if(s.uIsik.value=n*n*.8,!t.alev&&n>0&&(t.alev=Nd(ia(e)),i.ekle(t.alev),t.cop.push(t.alev)),!!t.alev&&(t.alev.material.uniforms.uT.value=-.42*(1-n)-.001,i.koy(t.alev,e.g.position,e.olcek*1.3,e.g.scale.x*2*Bs),n>0&&et()<.8)){let r=et()*6.28,o=2.2+et()*1.6;i.yon(Math.cos(r)*o,Math.sin(r)*o,0,it);let a=e.g.position;i.toz.ekle({x:a.x+it.x,y:a.y+it.y,z:a.z+it.z,vx:-it.x*2.6,vy:-it.y*2.6,vz:-it.z*2.6,s:1,b:.07+et()*.08,o:.34,a:.9,renk:ia(e)})}},yirmi(i,t,e,n){let s=e.g.userData.U,r=ia(e),o=n.p;i.parla(o,r,120),i.sars=9,Xc(i,o,150,a=>{let l=2.5+et()*8;i.yon(Math.cos(a)*l,Math.sin(a)*l+1.6,et()*2,it),i.toz.ekle({x:o.x,y:o.y,z:o.z,vx:it.x,vy:it.y,vz:it.z,s:.925,b:.05+et()*.13,o:.7+et()*1.5,a:.95,renk:r})}),Xc(i,o,34,a=>{let l=9+et()*9;i.kiv.ekle({x:o.x,y:o.y,z:o.z,vx:i.yon(Math.cos(a)*l,Math.sin(a)*l,.5,it).x,vy:it.y,vz:it.z,s:.93,o:.3+et()*.35,k:.03,u:.07,renk:r})}),n.f=(a,l,c,u,d)=>{if(i.koy(t.alev,c,u*1.3,u*2*Bs),t.alev.material.uniforms.uT.value=a,s.uIsik.value=(.42+1.3*Math.exp(-a*2.6)+Math.sin(a*5)*.05)*(1-d),e.g.userData.yazilar.forEach(h=>{h.userData.on&&(h.emissiveIntensity=.5+1.1*Math.exp(-a*1.8))}),a<1.7&&et()<.75){let h=(et()-.5)*2.6*u;i.yon(h,-.3*u+et()*u,-.4,it);let f={x:c.x+it.x,y:c.y+it.y,z:c.z+it.z};i.yon((et()-.5)*.8,1.6+et()*2.4,0,it),i.toz.ekle({...f,vx:it.x,vy:it.y,vz:it.z,s:.985,b:.04+et()*.07,o:.7+et()*.8,a:.85,renk:r})}}},bir(i,t,e,n){let s=e.g.userData.U,r=0,o;n.f=(a,l,c,u,d)=>{if(!o){let f=[.16,.38,.6];for(;r<3&&a>f[r];){r++,i.sars=2+r*1.3;for(let m=0;m<8;m++)i.yon((et()-.5)*2,et()*1.4,1,it),i.toz.ekle({x:c.x+it.x*u*.5,y:c.y+it.y*u*.5,z:c.z+it.z*u,vx:it.x,vy:it.y-.5,vz:it.z,g:5,b:.05+et()*.07,o:.5,a:.9,toz:!0,renk:"#6d655d"})}s.uCat.value+=([0,.34,.62,1][r]-s.uCat.value)*Math.min(1,l*22),s.uKul.value=Te(.1,.72,a);let p=Math.exp(-(a-(f[r-1]??9))*14)*(r?.06:0);if(e.g.rotateZ(Math.sin(a*90)*p),a<.86)return;let x=e.g.userData.f.yuz.findIndex((m,g)=>e.g.userData.ad[g]===1);o=zg(e.g,x),o.n=x,o.ana.position.copy(c),o.ana.quaternion.copy(e.g.quaternion),o.ana.scale.setScalar(u),o.ana.birak=o.birak,i.ekle(o.ana),t.cop.push(o.ana),e.g.visible=!1,i.sars=7,t.k.classList.add("kirik"),n.y=c.clone(),n.b=u,n.q=e.g.quaternion.clone().invert();for(let m of o.L){it.copy(m.n).applyQuaternion(e.g.quaternion);let g=it.dot(i.sag),v=it.dot(i.ust),b=it.dot(i.arka);m.d=i.yon(g*(2.4+m.R*3),v*2.4+1.4+m.R*2.4,b*1.6).clone()}for(let m=0;m<60;m++){let g=et()*6.28,v=.6+et()*3;i.yon(Math.cos(g)*v,Math.sin(g)*v,et(),it),i.toz.ekle({x:c.x+it.x*.2,y:c.y+it.y*.2,z:c.z+it.z*.2,vx:it.x,vy:it.y,vz:it.z,s:.93,b:.5*u,by:1.6*u,o:.7+et()*.9,a:.2,toz:!0,renk:m%3?"#4d4844":"#87807a"})}for(let m=0;m<70;m++){let g=et()*6.28,v=1+et()*5;i.yon(Math.cos(g)*v,Math.sin(g)*v+1.5,et()*2,it),i.toz.ekle({x:c.x,y:c.y,z:c.z,vx:it.x,vy:it.y,vz:it.z,s:.97,b:.03+et()*.08,o:.5+et()*.7,a:.95,toz:!0,renk:et()<.5?"#3b3632":"#756c64"})}n.t1=a,e.golge=.55;return}let h=a-n.t1;o.m.opacity=1,o.ana.position.copy(n.y);for(let f of o.L){if(f.yuz===o.n){let p=1-Math.exp(-h*7),x=Te(0,.16,h);it.set(0,0,0).addScaledVector(i.ust,-u*.5*p*x).addScaledVector(i.arka,.1).applyQuaternion(n.q).divideScalar(n.b),f.x.position.copy(f.mer).add(it),f.x.quaternion.setFromAxisAngle(it.set(0,0,1).copy(i.arka).applyQuaternion(n.q),-.3*p),f.x.scale.setScalar(1-d);continue}f.d.addScaledVector(i.ust,-15*l),it.copy(f.d).applyQuaternion(n.q).multiplyScalar(l/n.b),f.x.position.add(it),f.x.quaternion.multiply(na.setFromAxisAngle(f.don,f.h*l)),f.x.scale.setScalar(Math.max(.001,1-Te(.55,1.05,h)))}}},cik3(i,t,e,n,s){et()<.6&&(i.yon((et()-.5)*s*1.4,(et()-.5)*s*1.4,0,it),i.toz.ekle({x:n.x+it.x,y:n.y+it.y,z:n.z+it.z,vx:i.ust.x*.8,vy:i.ust.y*.8,vz:i.ust.z*.8,b:s*.5,by:s,o:.5+et()*.4,a:.16,toz:!0,renk:"#"+e.g.userData.U.uKoyu.value.clone().lerp(e.g.userData.U.uRenk.value,.5).getHexString()}))}},2:{cik:460,sarj:200,dus:180,carp(i,t,e,n,s){Wc(i,e,n.boy,Math.min(6,Math.round(e.g*.5))*s,"#a39a8b",.11)},iz(){},indi(i,t,e,n,s){qc(i,e,n,"#a3937a",.14,6),i.sars=Math.max(i.sars,s?2:.8)},dolu(i,t,e,n,s){s.uIsik.value=n*.35},yirmi(i,t,e,n){let s=e.g.userData.U,r=n.p,o=ia(e),a=e.g.userData.U.uKor.value.clone().multiplyScalar(.5);t.yer.insertAdjacentHTML("beforeend",Vg());let l=t.yer.lastChild;l.style.setProperty("--b",`${e.px*3.3}px`),l.style.setProperty("--x",`${e.ofs[0]}px`),t.k.classList.add("gunesli"),i.sars=6,Xc(i,r,90,c=>{let u=3+et()*8;i.yon(Math.cos(c)*u,Math.sin(c)*u+1.5,et()*3,it);let d=i.yon(0,-11,0);i.toz.ekle({x:r.x,y:r.y,z:r.z,vx:it.x,vy:it.y,vz:it.z,s:.955,b:.06+et()*et()*.2,o:.5+et()*.7,a:1,toz:!0,renk:et()<.75?a:"#d8cbb2"})}),n.f=(c,u,d,h,f)=>{s.uIsik.value=.35+.5*Math.exp(-c*3)}},bir(i,t,e,n){let s=e.g.userData.U,r=0;n.f=(o,a,l,c,u)=>{s.uMur.value=Te(.12,.95,o)**1.25,s.uAsagi.value.copy(i.ust).applyQuaternion(na.copy(e.g.quaternion).invert()),o>.75&&!r&&(r=1,e.g.children[0].geometry=Id(20),t.k.classList.add("lekeli")),e.g.userData.yazilar.forEach(h=>{h.opacity=1-Te(h.userData.on?.85:.3,h.userData.on?1.05:.75,o)});let d=Te(.8,2.1,o);if(s.uErime.value=d*(2-d),e.golge=1-Te(.8,1.5,o),d>0&&(e.g.scale.multiplyScalar(1-Te(1.7,2.7,o)**2),e.g.position.addScaledVector(i.ust,-c*.28*d),o>2.7&&(e.g.visible=!1)),o>.8&&o<2.2&&et()<.5){i.yon((et()-.5)*1.7*c,-.75*c,c*.8,it);let h={x:l.x+it.x,y:l.y+it.y,z:l.z+it.z};i.yon(0,-2.6-et()*2.6,0,it),i.toz.ekle({...h,vx:it.x,vy:it.y,vz:it.z,s:1.012,b:.07+et()*.09,o:.3+et()*.35,a:1,toz:!0,renk:"#0f0b0c"})}}}},3:{cik:420,sarj:420,dus:130,rakam(i,t){for(let e of i.g.userData.yazilar)e.emissiveIntensity=(e.userData.on?1.5:.7)*(1-Math.min(1,t*1.1))},kivilcim(i,t,e,n,s,r=1){for(let o=0;o<e;o++){let a=et()*6.28,l=n*(.35+et());i.yon(Math.cos(a)*l,Math.abs(Math.sin(a))*l*r+1,et()*3,it),i.kiv.ekle({x:t.x,y:t.y,z:t.z,vx:it.x,vy:it.y,vz:it.z,g:i.yon(0,-17,0).clone(),s:.975,o:.35+et()*.65,k:.013+et()*.014,u:.06,ak:.32,renk:s})}},carp(i,t,e,n,s){let r=Math.min(16,Math.round(e.g*1.3))*s,o=sa(n);Wc(i,e,n.boy,4*s,"#77716a",.12),e.g>7&&(i.sars=Math.max(i.sars,Math.min(4.5,e.g*.3)*s));for(let a=0;a<r;a++){let l=et()*6.28,c=3+et()*e.g*.6;i.kiv.ekle({x:e.x,y:.1,z:e.z,vx:Math.cos(l)*c,vy:1.5+et()*4.5,vz:Math.sin(l)*c,g:new F(0,-15,0),s:.96,o:.18+et()*.3,k:.015,u:.06,ak:.32,renk:o})}n.isi=1},iz(i,t,e){e.isi=(e.isi||0)*.93,e.g.userData.U.uIsik.value=e.isi*.32},indi(i,t,e,n,s){let r=n.clone().addScaledVector(i.ust,-e.olcek*.8);qc(i,e,n,"#8d8072",.22,10),s&&this.kivilcim(i,r,16,4.5,sa(e),.7),i.sars=Math.max(i.sars,s?5.5:1.8),e.g.userData.U.uIsik.value=0},dolu(i,t,e,n,s,r){s.uIsik.value=n*1.15,this.rakam(e,n),t.isi||(t.isi=i.isikli(ia(e)),i.ekle(t.isi),t.cop.push(t.isi)),i.koy(t.isi,e.g.position,e.olcek*1.3,e.g.scale.x*6.5),t.isi.material.opacity=n*.7,et()<n*.9&&this.kivilcim(i,e.g.position,2,3,sa(e))},yirmi(i,t,e,n){let s=e.g.userData.U,r=n.p,o=sa(e),a=r.clone().addScaledVector(i.ust,-e.olcek*.75);i.parla(r,o,130),i.sars=13,this.kivilcim(i,a,150,11,o,1.15),this.kivilcim(i,a,60,5,o,1.5),t.k.classList.add("damgali");let l=t.isi,c=[.42,.8],u=0;n.f=(d,h,f,p,x)=>{for(;u<2&&d>c[u];)u++,n.v=d,i.sars=8-u*2,i.parla(f,o,80),this.kivilcim(i,f.clone().addScaledVector(i.ust,p*.5),60-u*12,9,o);let m=n.v?d-n.v:9;e.g.position.addScaledVector(i.ust,-Math.exp(-m*16)*.16*p),e.g.scale.multiplyScalar(1-Math.exp(-m*16)*.07),s.uIsik.value=(.22+.95*Math.exp(-Math.max(0,d-.8)*1.05)+.35*Math.exp(-m*6))*(1-x),l&&(i.koy(l,f,p*1.3,p*(6+5*Math.exp(-Math.min(d,m)*7))),l.material.opacity=Math.min(1,s.uIsik.value*.45)),this.rakam(e,Te(.35,.8,s.uIsik.value)),d>.9&&d<2.6&&et()<.3&&this.kivilcim(i,f,1,3,o)}},bir(i,t,e,n){let s=e.g.userData.U,r=0,o=(a,l,c,u)=>{for(let d=0;d<c;d++){i.yon((et()-.5)*1.7*l,u*l+(et()-.5)*.35*l,l*.5,it);let h={x:a.x+it.x,y:a.y+it.y,z:a.z+it.z};i.yon((et()-.5)*.9,-1-et()*2.4,et()*.5,it),i.toz.ekle({...h,vx:it.x,vy:it.y,vz:it.z,s:1.02,b:.03+et()*.08,o:.4+et()*.6,a:1,toz:!0,renk:["#5a2612","#7a3a1c","#2e1a12","#8a4a28"][et()*4|0]})}};n.f=(a,l,c,u,d)=>{if(s.uIsik.value=0,s.uKul.value=Te(.1,.95,a),s.uAsagi.value.copy(i.ust).multiplyScalar(-1).applyQuaternion(na.copy(e.g.quaternion).invert()),e.g.userData.yazilar.forEach(f=>{f.emissiveIntensity=(f.userData.on?1.5:.7)*(1-Te(.05,.6,a))*(.7+.3*Math.sin(a*60))}),a<1){et()<.5&&o(c,u,1,-.4);return}r||(r=1,i.sars=4,t.k.classList.add("pasli"));let h=Te(1,2.15,a);s.uErime.value=1,s.uEri.value=-.35+h*1.65,e.golge=1-h,h<.92&&o(c,u,5,.75-h*1.7),e.g.userData.yazilar.forEach(f=>{f.opacity=1-Te(f.userData.on?.34:.1,f.userData.on?.55:.4,h)}),h>=1&&(e.g.visible=!1)}},cik3(i,t,e,n,s){et()<.25&&this.kivilcim(i,n,1,2,sa(e))}},4:{hazir:()=>[Od(),Bd()],cik:520,sarj:460,dus:170,cek(i,t,e,n,s){for(let r=0;r<e;r++){let o=et()*6.28,a=n*(.7+et()*.6),l=Math.cos(o),c=Math.sin(o);i.yon(l*a,c*a,.2,it);let u={x:t.x+it.x,y:t.y+it.y,z:t.z+it.z};i.yon((-l-c*.55)*a*s,(-c+l*.55)*a*s,0,it),i.toz.ekle({...u,vx:it.x,vy:it.y,vz:it.z,s:1,b:.06+et()*.09,o:.85/s,a:.9,renk:et()<.3?"#c9a4ff":Wn})}},duman(i,t,e,n,s,r=.3){for(let o=0;o<n;o++){let a=et()*6.28;i.yon(Math.cos(a)*s*(.3+et()),Math.sin(a)*s*(.3+et())+.3,et()*.4,it),i.toz.ekle({x:t.x+it.x*.1,y:t.y+it.y*.1,z:t.z+it.z*.1,vx:it.x,vy:it.y,vz:it.z,s:.93,b:e*.6,by:e*1.3,o:.45+et()*.4,a:r,toz:!0,renk:o%3?"#0d0618":"#2c1350"})}},carp(i,t,e,n,s){Wc(i,e,n.boy,Math.min(6,Math.round(e.g*.5))*s,"#1c0f2e",.16),e.g>11&&(i.sars=Math.max(i.sars,1.4));for(let r=0;r<5*s;r++){let o=et()*6.28,a=1+et()*2.4;i.toz.ekle({x:e.x,y:.15,z:e.z,vx:Math.cos(o)*a,vy:.8+et()*1.6,vz:Math.sin(o)*a,s:.94,b:.05+et()*.06,o:.3+et()*.35,a:.8,renk:Wn})}},iz(i,t,e,n){et()<.6&&i.toz.ekle({x:n.x,y:n.y,z:n.z,vx:(et()-.5)*.5,vy:.15,vz:(et()-.5)*.5,b:e.boy*.8,by:e.boy*1.1,o:.3+et()*.3,a:.2,toz:!0,renk:"#12081f"}),et()<.4&&i.toz.ekle({x:n.x+(et()-.5)*e.boy,y:n.y+(et()-.5)*e.boy,z:n.z+(et()-.5)*e.boy,vy:.3,b:.05+et()*.06,o:.35+et()*.3,a:.75,renk:Wn})},kare(i,t,e,n,s,r){if(n.uAsagi.value.copy(i.ust).applyQuaternion(na.copy(e.g.quaternion).invert()),e.x.b||t.r.tur==="d20"&&!e.asil)return;let o=Te(.25,.75,s);n.uGoz.value=o*(1+.12*Math.sin(o*3.14))*(1-Te(-40,150,r))},indi(i,t,e,n,s){qc(i,e,n,"#1a0d2b",.3,s?12:6),i.sars=Math.max(i.sars,s?3.2:1),e.nur=1},dolu(i,t,e,n,s){s.uIsik.value=n*n*.45,!(n<=0)&&(t.goz||(t.goz=Od(),i.ekle(t.goz),t.cop.push(t.goz)),t.goz.material.uniforms.uT.value=-.45*(1-n)-.001,i.koy(t.goz,e.g.position,e.olcek*1.3,e.g.scale.x*t.goz.boy),i.kart(t.goz,t),et()<.85&&this.cek(i,e.g.position,1,3.2,2.2))},yirmi(i,t,e,n){let s=e.g.userData.U,r=n.p;i.parla(r,Wn,130),i.sars=9,this.duman(i,r,e.olcek,16,5,.4),Xc(i,r,110,o=>{let a=2+et()*8;i.yon(Math.cos(o)*a,Math.sin(o)*a+1.2,et()*2,it),i.toz.ekle({x:r.x,y:r.y,z:r.z,vx:it.x,vy:it.y,vz:it.z,s:.925,b:.05+et()*.1,o:.6+et()*1.3,a:.9,renk:et()<.25?"#c9a4ff":Wn})}),n.f=(o,a,l,c,u)=>{let d=t.goz;if(d&&(d.material.uniforms.uT.value=o,d.material.uniforms.uCik.value=u,i.koy(d,l,c*1.3,c*d.boy),i.kart(d,t)),s.uIsik.value=(.12+.9*Math.exp(-o*2.8)+Math.sin(o*4)*.04)*(1-u),e.g.userData.yazilar.forEach(h=>{h.userData.on&&(h.emissiveIntensity=.9+1.2*Math.exp(-o*1.8))}),o<2.2&&et()<.5){i.yon((et()-.5)*7*c,(.4+et()*1.6)*c,-.3,it);let h={x:l.x+it.x,y:l.y+it.y,z:l.z+it.z};i.yon((et()-.5)*.5,.7+et()*1.3,0,it),i.toz.ekle({...h,vx:it.x,vy:it.y,vz:it.z,s:.99,b:.04+et()*.06,o:.8+et()*.8,a:.8,renk:et()<.3?"#c9a4ff":Wn})}}},bir(i,t,e,n){let{U:s,yazilar:r}=e.g.userData,o=0,a=Bd();i.ekle(a),t.cop.push(a),n.f=(l,c,u,d,h)=>{s.uCat.value=Te(.08,.6,l)*.8,s.uIsik.value=.5*Te(.2,.7,l),s.uGoz.value=0,s.uAsagi.value.copy(i.arka).applyQuaternion(na.copy(e.g.quaternion).invert());let f=Te(.62,1.5,l),p=a.material.uniforms;if(p.uT.value=l-.5,p.uCik.value=h,i.koy(a,u,d*1.3,d*a.boy),i.kart(a,t),l<.62){i.sars=Math.max(i.sars,1+l*3);return}o||(o=1,e.g.children[0].geometry=Id(20),i.parla(u,Wn,60)),s.uErime.value=f,e.golge=1-f,f>=1&&o<2&&(o=2,e.g.children[0].visible=!1,i.sars=7,i.parla(u,Wn,110),t.k.classList.add("yutuldu"));for(let x of r)x.userData.on?(x.emissiveIntensity=(.9+.9*Te(.8,1.6,l))*(l>1.6?.9+.1*Math.sin(l*23)*Math.sin(l*7):1),x.userData.m.scale.setScalar(.62*(1+.5*Te(1.2,1.6,l)))):x.opacity=1-Te(.6,.8,l);l<1.5&&(this.cek(i,u,l>.8?3:1,3.6,2.4),et()<.6&&(i.yon((et()-.5)*7,1+et()*2.4,0,it),i.toz.ekle({x:u.x+it.x,y:u.y+it.y,z:u.z+it.z,vx:-it.x*1.9,vy:-it.y*1.9,vz:-it.z*1.9,s:1,b:d*.9,by:-d*.7,o:.5,a:.3,toz:!0,renk:"#0d0618"})))}},cik3(i,t,e,n,s){et()<.5&&this.duman(i,n,s,1,1.4,.22),et()<.5&&(i.yon((et()-.5)*s*1.6,(et()-.5)*s*1.6,.2,it),i.toz.ekle({x:n.x+it.x,y:n.y+it.y,z:n.z+it.z,vy:.4,vz:-.8,b:.05+et()*.06,o:.4+et()*.3,a:.8,renk:Wn}))}}};var qd="com.enumanscgn.zar",aL=qd+"/atis";function jg(i,t){let e=i.sabit.reduce((o,a)=>o+a[1],0),n=i.zar.filter(o=>!o.b).map(o=>o.y*(o.g||o.s)),s=[],r=o=>(s.length?o<0?" \u2212 ":" + ":o<0?"\u2212":"")+Math.abs(o);if(n.length>4&&!t)s.push(r(n.reduce((o,a)=>o+a,0)));else for(let o of n)s.push(r(o));return e&&s.push(r(e)),s.length>1?s.join(""):""}function Jg(i,t,e,n,s){let r=(d,h,f,p)=>i.every(([x,m,g,v])=>x>=f||x+g<=d||m>=p||m+v<=h);if(r((t-n)/2,e-s,(t+n)/2,e))return[0,0,t,e];let o=(d,h)=>[...new Set([0,d,...i.flatMap(f=>[f[h],f[h]+f[h+2]])])].filter(f=>f>=0&&f<=d),a=o(t,0),l=o(e,1),c=null,u=-1/0;for(let d of a)for(let h of a)if(h-d>=n){for(let f of l)for(let p of l)if(p-f>=s&&r(d,f,h,p)){let x=Math.min(h-d,760)*(p-f)-120*Math.abs((d+h-t)/2);x>u&&(u=x,c=[d,f,h,p])}}return c}var Qg=i=>`${qd}/${Ma.room.id}/${i}`,Xd=(i,t)=>{try{return JSON.parse(localStorage.getItem(Qg(i)))??t}catch{return t}};var t0=()=>new BroadcastChannel(Qg("hat"));var Ow=24,Bw=3400,Dw=25e3,kw=1.12,tf=i=>document.getElementById(i),r0=()=>Xd("ayar",{}).hizli||matchMedia("(prefers-reduced-motion: reduce)").matches,Ri=(i,t,e)=>Math.min(1,Math.max(0,(e-i)/(t-i))),Fw=i=>i<.5?4*i**3:1-(-2*i+2)**3/2,ke,ze,De,Zc,ef,la,Us,Cn=[],Kd,$d=!1,Kc=0,zr=1.75,ra=0,fs,zs=new F,qi=new F,Xi=new F,Zd=new sn(1,1),o0,a0,Uw=(i,t)=>{let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Bi(e);return n.colorSpace=qe,n},e0=(i,t)=>Uw(i,e=>{let n=e.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);for(let[s,r]of t)n.addColorStop(s,r);e.fillStyle=n,e.fillRect(0,0,i,i)}),pn={sag:zs,ust:qi,arka:Xi,sars:0,get toz(){return Zc},get kiv(){return ef},get uc(){return la},get simsek(){return Us},ekle:(...i)=>ze.add(...i),cikar:(...i)=>ze.remove(...i),yon:(i,t,e,n=new F)=>n.set(0,0,0).addScaledVector(zs,i).addScaledVector(qi,t).addScaledVector(Xi,e),parla(i,t,e){Us.position.copy(i).addScaledVector(Xi,2.4),Us.color.set(t),Us.intensity=e},isikli(i){let t=new Qt(Zd,new Un({map:a0,color:i,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0,blending:ei,blendSrc:Eo,blendDst:$e,blendSrcAlpha:Mr,blendDstAlpha:$e}));return t.renderOrder=-1,t},kart(i,t){if(!t.k.classList.contains("acik"))return i.material.uniforms.uKart.value.set(0,0,-99);let e=t.y.getBoundingClientRect(),n=ke.getPixelRatio();i.material.uniforms.uKart.value.set(e.left*n,e.right*n,(innerHeight-e.top)*n)},koy(i,t,e,n,s=0){i.position.copy(t).addScaledVector(Xi,-e),i.quaternion.setFromRotationMatrix(Jd.makeBasis(zs,qi,Xi)),s&&i.rotateZ(s),i.scale.setScalar(n)}};function zw(){ke=new mc({canvas:tf("c"),alpha:!0,antialias:!0,powerPreference:"high-performance"}),ke.shadowMap.enabled=!0,ke.shadowMap.type=Rs,ke.toneMapping=Ro,ke.toneMappingExposure=1.05,ze=new As,ze.environment=Ug(ke),De=new en(26,1,1,90),o0=e0(128,[[0,"rgba(0,0,0,.85)"],[.45,"rgba(0,0,0,.5)"],[1,"rgba(0,0,0,0)"]]),a0=e0(256,[[0,"rgba(255,255,255,.9)"],[.3,"rgba(255,255,255,.34)"],[.65,"rgba(255,255,255,.08)"],[1,"rgba(255,255,255,0)"]]);let i=new To("#fff0dc",1.8);i.position.set(-7,15,-3),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),Object.assign(i.shadow.camera,{left:-13,right:13,top:11,bottom:-11,near:1,far:40}),i.shadow.radius=5,i.shadow.bias=-6e-4,i.shadow.normalBias=.02,ze.add(i),Us=new So("#fff",0,16,1.5),ze.add(Us);let t=new Qt(new sn(80,60),new xo({opacity:.46}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,ze.add(t),Zc=kg(ze),ef=Fg(ze,De),la=Dg(ze),jd(),addEventListener("resize",jd)}function jd(){De.clearViewOffset(),zr=Math.min(devicePixelRatio,zr),ke.setPixelRatio(zr),ke.setSize(innerWidth,innerHeight),De.aspect=innerWidth/innerHeight;let i=Math.max(11,15.5/De.aspect);De.position.set(0,i/2/Math.tan(Math.PI*13/180),6.5),De.lookAt(0,0,1.1),De.updateProjectionMatrix(),De.updateMatrixWorld(),Zc.m.uniforms.uOlcek.value=innerHeight*zr}var _n=(i,t,...e)=>{let n=document.createElement(i);return t&&(n.className=t),n.append(...e),n},Vw=new Set([1,4,5,6,8]),Gw='<svg class="kesik" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M-6 94Q50 44 106 6Q54 54 -6 94z"/></svg>';function Hw(i,t,e){let n=i.isik>0||i.krit,s=_n("div",`kart t${e}`+(n?" iyi":i.isik<0?" kotu":"")),r=_n("div","yer"),o=_n("strong","toplam"," "),a=_n("div","yazi",_n("div","zemin"),_n("div","ad",i.kim?_n("span","kim",i.kim):"",_n("span","ne",i.ne+(i.krit?", kritik":""))),o,_n("div","cizgi"),_n("div","formul",jg(i,!t)||"\xA0"));return i.son&&a.append(_n("div","son",i.son.replace("!",""))),(i.notlar.length||i.gizli)&&a.append(_n("div","not",[...i.notlar,i.gizli?"yaln\u0131z sen g\xF6r\xFCyorsun":""].filter(Boolean).join(", "))),n&&(Vw.has(e)?a.append(_n("i","muhur")):a.insertAdjacentHTML("beforeend",e===7?Gw:Gg)),i.isik<0&&a.append(_n("i","leke")),s.style.setProperty("--r",i.renk),s.append(r,a),tf("kartlar").append(s),{k:s,yer:r,t:o,y:a}}var $c=new Map,l0=()=>{$c.clear(),fs.postMessage("nerede")},n0=({data:i})=>{i?.pencere&&(i.r?$c.set(i.pencere,i.r):$c.delete(i.pencere))};function Ww(i){let t=innerWidth,e=innerHeight,n=i.getBoundingClientRect(),s=Math.max(300,n.width+24),r=Math.min(e,n.height+24),o=Jg([...$c.values()],t,e,s,r),a=tf("kartlar").style,[l,c,u,d]=o||[0,0,t,e];a.left=l+"px",a.right=t-u+"px",a.bottom=d<e?e-d+8+"px":"",ke&&(De.setViewOffset(t,e,t/2-(l+u)/2,e/2-(c+d)/2,t,e),De.updateMatrixWorld()),o||fs.postMessage({sol:[(t-s)/2,e*.3,(t+s)/2,e]})}function qw(i){clearTimeout(Kd);let t=i.zar.slice(0,Ow),e=ke&&!r0()&&t.length>0,n=Fs[i.tip]?i.tip:1;(n===4||Nr[n])&&(i={...i,renk:n===4?Wn:Nr[n].kor});let s={r:i,tip:n,G:Fs[n],S:pn,zar:[],her:[],cop:[],bas:performance.now(),hal:0,...Hw(i,e,n)};for(let o of Cn)o.hal===2&&o.r.kim===i.kim&&Qd(o);let r=Cn.filter(o=>o.hal===2);if(Cn.filter(o=>o.hal<3).length>=4&&r[0]&&Qd(r[0]),e)try{let o=t.flatMap(y=>y.d===100?[{b:10,yuzluk:1,s:Math.floor(y.s%100/10)||10,x:y},{b:10,birlik:1,s:y.s%10||10,x:y}]:[{b:y.d,s:y.s,x:y}]),a=i.tur==="d20",l=Math.min(176,Math.max(92,innerHeight*.165));a&&o.sort((y,S)=>(S.x.b||0)-(y.x.b||0));let c=o.length,u=c<=3?.86:c<=6?.62:c<=12?.5:.42,d=c<=3?c:c<=8?4:Math.ceil(c/Math.ceil(c/6)),h=Cg(o,wi(i.id),c>12?.52:c>5?.64:.8),f=o.map(y=>l*(a?y.x.b||y.x.d!==20?.6:1:c===1?.95:u)),p=0,x=0,m=[];if(a&&c>1){let y=o.findIndex(A=>A.x.d===20&&!A.x.b),S=l*.06,I=0;for(let A=0;A<c;A++)m[A]=[0,0];for(let A=y-1,L=-l/2;A>=0;A--)L-=S+f[A]/2,m[A][0]=L,L-=f[A]/2,I=Math.max(I,-L);for(let A=y+1,L=l/2;A<c;A++)L+=S+f[A]/2,m[A][0]=L,L+=f[A]/2,I=Math.max(I,L);m.forEach((A,L)=>{L!==y&&(A[1]=l*.1)}),p=I*2,x=l}else{let y=f[0]*1.06,S=Math.ceil(c/d);for(let I=0;I<c;I++){let A=Math.floor(I/d),L=Math.min(d,c-A*d);m[I]=[(I%d-(L-1)/2)*y,(A-(S-1)/2)*y]}p=d*y,x=S*y*.92,s.y.style.minWidth=`${Math.round(Math.max(190,p+26))}px`}s.yer.style.width=`${Math.round(p)}px`,s.yer.style.height=`${Math.round(x)}px`;let g=Math.round(Math.min(...f)*.2);s.yer.style.marginBottom=`${-g}px`,s.y.style.paddingTop=`${g+11}px`,s.zar=o.map((y,S)=>{let I=h[S],A=[{...y,ust:I.ust},i.renk,a&&y.x.d!==20,n],L=Or(...A),O=new Qt(Zd,new Un({map:o0,transparent:!0,depthWrite:!1,opacity:0}));O.rotation.x=-Math.PI/2,O.position.y=.012;let C=new Qt(Zd,O.material.clone());return C.renderOrder=-2,ze.add(L,O,C),{g:L,gl:O,ga:C,yap:A,iz:I.iz,dur:I.dur,boy:c>12?.52:c>5?.64:.8,px:f[S],ofs:m[S],x:y.x,d:y.b,asil:a&&y.x.d===20&&!y.x.b}});let v=s.zar.find(y=>y.asil),{cik:b,dus:_}=s.G,w=i.isik>0&&v?s.G.sarj:0;s.ozel=i.isik&&v?i.isik:0,s.carp=h.carp;let M=Math.max(...h.map(y=>y.dur))/Yo*1e3;s.hiz=Math.max(kw,M/1500),s.dur=M/s.hiz,s.git=s.dur+70,s.bas=performance.now(),s.zar.forEach((y,S)=>{y.gec=s.git+Math.min(240/c,34)*S,y.sarj=y.asil?w:0,y.asil&&s.ozel&&(y.gec=s.git+Math.min(240/c,34)*c),y.kon=y.gec+b+y.sarj+_}),s.kon=Math.max(...s.zar.map(y=>y.kon)),s.var=s.kon-150}catch(o){console.error(o),nf(s)}s.zar.length||(s.yer.remove(),s.git=0,s.var=0),Cn.length||Ww(s.k),Cn.push(s),$d||($d=!0,Kc=performance.now(),requestAnimationFrame(u0))}var fn=new F,oa=new F,Yd=new le,aa=new le,Yc=new le,Jd=new te,c0=17,Xw=(i,t,e)=>e.set(i/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(De).sub(De.position).normalize().multiplyScalar(c0/Math.max(.2,e.dot(Xi)*-1)).add(De.position);function u0(i){let t=Math.min(.05,Math.max(0,(i-Kc)/1e3));i-Kc>42?ra++:ra=Math.max(0,ra-.25),Kc=i,ra>14&&zr>1&&ke&&(zr=1,ra=0,jd());let e=!1;if(ke){De.matrixWorld.extractBasis(zs,qi,Xi);for(let n of Cn)if(n.zar.length)try{Kw(n,i,t)}catch(s){console.error(s),nf(n)}e=[Zc,ef,la].map(n=>n.adim(t)).some(Boolean),Us.intensity*=Math.pow(.92,t*60)}pn.sars=pn.sars>.25?pn.sars*Math.pow(.86,t*60):0,document.body.style.transform=pn.sars?`translate(${(Math.sin(i*.11)*pn.sars).toFixed(1)}px,${(Math.sin(i*.087+1)*pn.sars).toFixed(1)}px)`:"";for(let n of Cn){let s=i-n.bas;n.hal===0&&s>=n.var&&(n.hal=1,n.k.classList.add("acik"),n.say=i),n.hal===1&&Yw(n,i),n.hal===2&&i>n.son&&Qd(n)}ke&&ke.render(ze,De),Cn.length||e?requestAnimationFrame(u0):($d=!1,document.body.style.transform="")}function Yw(i,t){let e=i.r,n=e.tur==="d20"&&i.zar.length?e.zar.find(a=>a.d===20&&!a.b)?.s??e.toplam:i.zar.length?0:e.toplam,s=e.toplam-n,r=i.zar.length?i.ozel?760:400:0,o=Ri(r,r+(i.zar.length&&s?380:1),t-i.say);i.t.textContent=!o&&!n&&i.zar.length?"\xA0":String(Math.round(n+s*(1-(1-o)**2))).replace("-","\u2212"),!(o<1)&&(i.hal=2,i.k.classList.add("bitti"),e.isik<0&&!i.oz&&i.k.classList.add("kirik","lekeli","pasli","yutuldu","kuru","kanli","soluk","yandi"),i.son=t+Bw+(i.ozel?700:0))}function Kw(i,t,e){let n=Math.max(0,t-i.bas),s=Math.min(n,i.dur)/1e3*Yo*i.hiz,r=i.yer.getBoundingClientRect(),o=r.left+r.width/2,a=r.top+r.height/2,l=innerHeight/2/Math.tan(De.fov*Math.PI/360)/c0,c=i.G,u=i.zar.length===1;for(;i.carp.length&&i.carp[0].n<=s;){let d=i.carp.shift();c.carp(pn,i,d,i.zar[d.i],i.zar.length>5?.35:1)}for(let d of i.her)d(t);i.zar.forEach((d,h)=>{let{g:f,gl:p,ga:x}=d,m=Math.min(s,d.dur),g=Math.floor(m),v=m-g,b=d.iz[g],_=d.iz[Math.min(g+1,d.iz.length-1)],w=f.userData.U,M=d.asil||u;fn.set(b[0]+(_[0]-b[0])*v,b[1]+(_[1]-b[1])*v,b[2]+(_[2]-b[2])*v),Yd.set(b[3],b[4],b[5],b[6]).slerp(aa.set(_[3],_[4],_[5],_[6]),v),w.uZaman.value=t/1e3,h<6&&m<d.dur-6&&c.iz(pn,i,d,fn,h);let y=n-d.gec,S=d.boy,I=d.px/l/2,A=Fw(Ri(0,c.cik,y)),L=Ri(0,c.dus,y-c.cik-d.sarj)**2.4,O=A*(1-L),C=d.sarj?Ri(0,d.sarj,y-c.cik*.8):0,N=n-d.kon;d.olcek=I;let B=S;if(A>0){Xw(o+d.ofs[0],a+d.ofs[1],oa),oa.addScaledVector(qi,O*I*(M?.62:.3)),fn.lerp(oa,A).addScaledVector(Xi,Math.sin(A*Math.PI)*1.2);let D=t/1e3+h*.7,V=M?.55:.3,X=C*(1-L)*.05;X&&fn.addScaledVector(zs,Math.sin(t*.09)*X).addScaledVector(qi,Math.sin(t*.113)*X),Jd.makeBasis(zs,qi,Xi),aa.setFromRotationMatrix(Jd),Yc.setFromAxisAngle(oa.set(1,0,0),(f.userData.d4?-.62:-.1)+Math.sin(D*1.3)*.06*V),aa.multiply(Yc),Yc.setFromAxisAngle(oa.set(0,1,0),Math.sin(D)*.12*V+(M?(A-1)*6.2832:0)),aa.multiply(Yc).multiply(f.userData.taban),Yd.slerp(aa,Math.min(1,A*1.6)),B=(S+(I-S)*A)*(1+O*(M?.46+C*.1:.2)),N>0&&(fn.addScaledVector(qi,Math.exp(-N/90)*Math.abs(Math.sin(N/62))*I*.16),d.indi||(d.indi=!0,c.indi(pn,i,d,fn,M),M&&i.k.classList.add("vurdu"),d.asil&&i.ozel&&(i.oz={t0:t,z:d,p:fn.clone()},c[i.ozel>0?"yirmi":"bir"](pn,i,d,i.oz)))),w.uSonuk.value=d.x.b?A:0,d.x.b&&Bg(f,1-A*.45)}if(f.position.copy(fn),f.quaternion.copy(Yd),f.scale.setScalar(B),c.kare?.(pn,i,d,w,A,N,e,fn),d.sarj&&!d.indi&&c.dolu&&c.dolu(pn,i,d,C,w,e),i.hal===3){let D=Ri(i.cik,i.cik+520,t);w.uEri.value=Math.max(w.uEri.value,D*1.12),f.userData.yazilar.forEach(V=>V.opacity=Math.min(V.opacity,1-Ri(0,.45,D))),f.children[0].castShadow=!1,f.visible&&D<.7&&h<8&&c.cik3?.(pn,i,d,fn,B)}A>.5&&(f.children[0].castShadow=!1),p.position.x=fn.x+.12,p.position.z=fn.z+.08,p.scale.setScalar(S*3.1),p.material.opacity=Math.max(0,.85-Math.max(0,fn.y-S)*.5)*(1-Ri(0,.3,A)),pn.koy(x,fn,B*1.15,B*(2.55+O*1.1)),x.position.addScaledVector(qi,-B*(.2+O*.75)).addScaledVector(zs,B*.1),x.material.opacity=Ri(.55,1,A)*(.62-O*.3)*(d.golge??1)*(i.hal===3?1-Ri(i.cik,i.cik+300,t):1),d.asil&&i.oz&&i.oz.f?.((t-i.oz.t0)/1e3,e,fn,B,i.hal===3?Ri(i.cik,i.cik+420,t):0)})}function nf(i){for(let t of i.zar)ze.remove(t.g,t.gl,t.ga),Lc(t.g),t.gl.material.dispose(),t.ga.material.dispose();for(let t of i.cop)ze.remove(t),t.birak?t.birak():t.material?.dispose();i.zar=[],i.cop=[]}function Qd(i){i.hal!==3&&(i.hal=3,i.cik=performance.now(),i.k.classList.add("git"),setTimeout(()=>{nf(i),i.k.remove(),Cn=Cn.filter(t=>t!==i),Cn.length||(clearTimeout(Kd),Kd=setTimeout(()=>{Cn.length||fs.postMessage("bitti")},Dw),fs.postMessage({sol:!1}),l0())},560))}var i0=[];async function s0(i){let t=new nn,e=Or({b:20,s:1,ust:0},"#8e1b16",!1,i),n=Or({b:4,s:1,ust:0},"#8e1b16",!0,i);t.add(e,n,new Qt(la.m.geometry,la.m.material),...Fs[i].hazir?.()||[]),i0.push(t),await ke.compileAsync(t,De,ze),!(i0.length>1)&&(t.scale.setScalar(.001),ze.add(t),ke.render(ze,De),ze.remove(t))}Ma.onReady(async()=>{let i=+new URLSearchParams(location.search).get("t"),t=Fs[i]?i:1;fs=t0(),fs.onmessage=n0,l0();try{await Promise.race([Promise.all(["700 60px Texturina","500 17px Texturina",'400 25px "Manufacturing Consent"'].map(n=>document.fonts.load(n,"0123\u0131\u011F\u015F"))),new Promise(n=>setTimeout(n,1200))]),r0()||(zw(),await s0(t))}catch(n){console.error(n),ke=null}fs.onmessage=n=>{n0(n),n.data?.v===1&&qw(n.data)},fs.postMessage("hazir");let e=Xd("gecmis",[]).map(n=>String(n.tip)).filter(n=>Fs[n]);if(ke){for(let n of new Set([...e,...Object.keys(Fs)]))if(+n!==t){for(;Cn.length;)await new Promise(s=>setTimeout(s,400));await s0(+n).catch(console.error)}}});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
