var QM=Object.defineProperty;var JM=(r,t,i)=>t in r?QM(r,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[t]=i;var Gv=(r,t,i)=>JM(r,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var wd={exports:{}},yl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vv;function $M(){if(Vv)return yl;Vv=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:r,type:s,key:h,ref:l!==void 0?l:null,props:c}}return yl.Fragment=t,yl.jsx=i,yl.jsxs=i,yl}var kv;function tE(){return kv||(kv=1,wd.exports=$M()),wd.exports}var H=tE(),Dd={exports:{}},de={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xv;function eE(){if(Xv)return de;Xv=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(V){return V===null||typeof V!="object"?null:(V=S&&V[S]||V["@@iterator"],typeof V=="function"?V:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function L(V,yt,it){this.props=V,this.context=yt,this.refs=x,this.updater=it||R}L.prototype.isReactComponent={},L.prototype.setState=function(V,yt){if(typeof V!="object"&&typeof V!="function"&&V!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,V,yt,"setState")},L.prototype.forceUpdate=function(V){this.updater.enqueueForceUpdate(this,V,"forceUpdate")};function N(){}N.prototype=L.prototype;function A(V,yt,it){this.props=V,this.context=yt,this.refs=x,this.updater=it||R}var F=A.prototype=new N;F.constructor=A,M(F,L.prototype),F.isPureReactComponent=!0;var P=Array.isArray;function O(){}var I={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function C(V,yt,it){var lt=it.ref;return{$$typeof:r,type:V,key:yt,ref:lt!==void 0?lt:null,props:it}}function G(V,yt){return C(V.type,yt,V.props)}function k(V){return typeof V=="object"&&V!==null&&V.$$typeof===r}function st(V){var yt={"=":"=0",":":"=2"};return"$"+V.replace(/[=:]/g,function(it){return yt[it]})}var ft=/\/+/g;function nt(V,yt){return typeof V=="object"&&V!==null&&V.key!=null?st(""+V.key):yt.toString(36)}function X(V){switch(V.status){case"fulfilled":return V.value;case"rejected":throw V.reason;default:switch(typeof V.status=="string"?V.then(O,O):(V.status="pending",V.then(function(yt){V.status==="pending"&&(V.status="fulfilled",V.value=yt)},function(yt){V.status==="pending"&&(V.status="rejected",V.reason=yt)})),V.status){case"fulfilled":return V.value;case"rejected":throw V.reason}}throw V}function ot(V,yt,it,lt,wt){var Ot=typeof V;(Ot==="undefined"||Ot==="boolean")&&(V=null);var Dt=!1;if(V===null)Dt=!0;else switch(Ot){case"bigint":case"string":case"number":Dt=!0;break;case"object":switch(V.$$typeof){case r:case t:Dt=!0;break;case _:return Dt=V._init,ot(Dt(V._payload),yt,it,lt,wt)}}if(Dt)return wt=wt(V),Dt=lt===""?"."+nt(V,0):lt,P(wt)?(it="",Dt!=null&&(it=Dt.replace(ft,"$&/")+"/"),ot(wt,yt,it,"",function(B){return B})):wt!=null&&(k(wt)&&(wt=G(wt,it+(wt.key==null||V&&V.key===wt.key?"":(""+wt.key).replace(ft,"$&/")+"/")+Dt)),yt.push(wt)),1;Dt=0;var Rt=lt===""?".":lt+":";if(P(V))for(var Vt=0;Vt<V.length;Vt++)lt=V[Vt],Ot=Rt+nt(lt,Vt),Dt+=ot(lt,yt,it,Ot,wt);else if(Vt=E(V),typeof Vt=="function")for(V=Vt.call(V),Vt=0;!(lt=V.next()).done;)lt=lt.value,Ot=Rt+nt(lt,Vt++),Dt+=ot(lt,yt,it,Ot,wt);else if(Ot==="object"){if(typeof V.then=="function")return ot(X(V),yt,it,lt,wt);throw yt=String(V),Error("Objects are not valid as a React child (found: "+(yt==="[object Object]"?"object with keys {"+Object.keys(V).join(", ")+"}":yt)+"). If you meant to render a collection of children, use an array instead.")}return Dt}function Q(V,yt,it){if(V==null)return V;var lt=[],wt=0;return ot(V,lt,"","",function(Ot){return yt.call(it,Ot,wt++)}),lt}function mt(V){if(V._status===-1){var yt=V._result,it=yt();it.then(function(lt){(V._status===0||V._status===-1)&&(V._status=1,V._result=lt,it.status===void 0&&(it.status="fulfilled",it.value=lt))},function(lt){(V._status===0||V._status===-1)&&(V._status=2,V._result=lt,it.status===void 0&&(it.status="rejected",it.reason=lt))}),V._status===-1&&(V._status=0,V._result=it)}if(V._status===1)return V._result.default;throw V._result}var Tt=typeof reportError=="function"?reportError:function(V){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var yt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof V=="object"&&V!==null&&typeof V.message=="string"?String(V.message):String(V),error:V});if(!window.dispatchEvent(yt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",V);return}console.error(V)};function Ht(V){var yt=I.T,it={};it.types=yt!==null?yt.types:null,I.T=it;try{var lt=V(),wt=I.S;wt!==null&&wt(it,lt),typeof lt=="object"&&lt!==null&&typeof lt.then=="function"&&lt.then(O,Tt)}catch(Ot){Tt(Ot)}finally{yt!==null&&it.types!==null&&(yt.types=it.types),I.T=yt}}function Jt(V){var yt=I.T;if(yt!==null){var it=yt.types;it===null?yt.types=[V]:it.indexOf(V)===-1&&it.push(V)}else Ht(Jt.bind(null,V))}var he={map:Q,forEach:function(V,yt,it){Q(V,function(){yt.apply(this,arguments)},it)},count:function(V){var yt=0;return Q(V,function(){yt++}),yt},toArray:function(V){return Q(V,function(yt){return yt})||[]},only:function(V){if(!k(V))throw Error("React.Children.only expected to receive a single React element child.");return V}};return de.Activity=g,de.Children=he,de.Component=L,de.Fragment=i,de.Profiler=l,de.PureComponent=A,de.StrictMode=s,de.Suspense=p,de.ViewTransition=y,de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,de.__COMPILER_RUNTIME={__proto__:null,c:function(V){return I.H.useMemoCache(V)}},de.addTransitionType=Jt,de.cache=function(V){return function(){return V.apply(null,arguments)}},de.cacheSignal=function(){return null},de.cloneElement=function(V,yt,it){if(V==null)throw Error("The argument must be a React element, but you passed "+V+".");var lt=M({},V.props),wt=V.key;if(yt!=null)for(Ot in yt.key!==void 0&&(wt=""+yt.key),yt)!w.call(yt,Ot)||Ot==="key"||Ot==="__self"||Ot==="__source"||Ot==="ref"&&yt.ref===void 0||(lt[Ot]=yt[Ot]);var Ot=arguments.length-2;if(Ot===1)lt.children=it;else if(1<Ot){for(var Dt=Array(Ot),Rt=0;Rt<Ot;Rt++)Dt[Rt]=arguments[Rt+2];lt.children=Dt}return C(V.type,wt,lt)},de.createContext=function(V){return V={$$typeof:h,_currentValue:V,_currentValue2:V,_threadCount:0,Provider:null,Consumer:null},V.Provider=V,V.Consumer={$$typeof:c,_context:V},V},de.createElement=function(V,yt,it){var lt,wt={},Ot=null;if(yt!=null)for(lt in yt.key!==void 0&&(Ot=""+yt.key),yt)w.call(yt,lt)&&lt!=="key"&&lt!=="__self"&&lt!=="__source"&&(wt[lt]=yt[lt]);var Dt=arguments.length-2;if(Dt===1)wt.children=it;else if(1<Dt){for(var Rt=Array(Dt),Vt=0;Vt<Dt;Vt++)Rt[Vt]=arguments[Vt+2];wt.children=Rt}if(V&&V.defaultProps)for(lt in Dt=V.defaultProps,Dt)wt[lt]===void 0&&(wt[lt]=Dt[lt]);return C(V,Ot,wt)},de.createRef=function(){return{current:null}},de.forwardRef=function(V){return{$$typeof:d,render:V}},de.isValidElement=k,de.lazy=function(V){return{$$typeof:_,_payload:{_status:-1,_result:V},_init:mt}},de.memo=function(V,yt){return{$$typeof:m,type:V,compare:yt===void 0?null:yt}},de.startTransition=Ht,de.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},de.use=function(V){return I.H.use(V)},de.useActionState=function(V,yt,it){return I.H.useActionState(V,yt,it)},de.useCallback=function(V,yt){return I.H.useCallback(V,yt)},de.useContext=function(V){return I.H.useContext(V)},de.useDebugValue=function(){},de.useDeferredValue=function(V,yt){return I.H.useDeferredValue(V,yt)},de.useEffect=function(V,yt){return I.H.useEffect(V,yt)},de.useEffectEvent=function(V){return I.H.useEffectEvent(V)},de.useId=function(){return I.H.useId()},de.useImperativeHandle=function(V,yt,it){return I.H.useImperativeHandle(V,yt,it)},de.useInsertionEffect=function(V,yt){return I.H.useInsertionEffect(V,yt)},de.useLayoutEffect=function(V,yt){return I.H.useLayoutEffect(V,yt)},de.useMemo=function(V,yt){return I.H.useMemo(V,yt)},de.useOptimistic=function(V,yt){return I.H.useOptimistic(V,yt)},de.useReducer=function(V,yt,it){return I.H.useReducer(V,yt,it)},de.useRef=function(V){return I.H.useRef(V)},de.useState=function(V){return I.H.useState(V)},de.useSyncExternalStore=function(V,yt,it){return I.H.useSyncExternalStore(V,yt,it)},de.useTransition=function(){return I.H.useTransition()},de.version="19.3.1",de}var jv;function pm(){return jv||(jv=1,Dd.exports=eE()),Dd.exports}var Ue=pm(),Nd={exports:{}},xl={},Ud={exports:{}},Ld={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qv;function nE(){return qv||(qv=1,(function(r){function t(X,ot){var Q=X.length;X.push(ot);t:for(;0<Q;){var mt=Q-1>>>1,Tt=X[mt];if(0<l(Tt,ot))X[mt]=ot,X[Q]=Tt,Q=mt;else break t}}function i(X){return X.length===0?null:X[0]}function s(X){if(X.length===0)return null;var ot=X[0],Q=X.pop();if(Q!==ot){X[0]=Q;t:for(var mt=0,Tt=X.length,Ht=Tt>>>1;mt<Ht;){var Jt=2*(mt+1)-1,he=X[Jt],V=Jt+1,yt=X[V];if(0>l(he,Q))V<Tt&&0>l(yt,he)?(X[mt]=yt,X[V]=Q,mt=V):(X[mt]=he,X[Jt]=Q,mt=Jt);else if(V<Tt&&0>l(yt,Q))X[mt]=yt,X[V]=Q,mt=V;else break t}}return ot}function l(X,ot){var Q=X.sortIndex-ot.sortIndex;return Q!==0?Q:X.id-ot.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();r.unstable_now=function(){return h.now()-d}}var p=[],m=[],_=1,g=null,y=3,S=!1,E=!1,R=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function A(X){for(var ot=i(m);ot!==null;){if(ot.callback===null)s(m);else if(ot.startTime<=X)s(m),ot.sortIndex=ot.expirationTime,t(p,ot);else break;ot=i(m)}}function F(X){if(R=!1,A(X),!E)if(i(p)!==null)E=!0,P||(P=!0,k());else{var ot=i(m);ot!==null&&nt(F,ot.startTime-X)}}var P=!1,O=-1,I=5,w=-1;function C(){return M?!0:!(r.unstable_now()-w<I)}function G(){if(M=!1,P){var X=r.unstable_now();w=X;var ot=!0;try{t:{E=!1,R&&(R=!1,L(O),O=-1),S=!0;var Q=y;try{e:{for(A(X),g=i(p);g!==null&&!(g.expirationTime>X&&C());){var mt=g.callback;if(typeof mt=="function"){g.callback=null,y=g.priorityLevel;var Tt=mt(g.expirationTime<=X);if(X=r.unstable_now(),typeof Tt=="function"){g.callback=Tt,A(X),ot=!0;break e}g===i(p)&&s(p),A(X)}else s(p);g=i(p)}if(g!==null)ot=!0;else{var Ht=i(m);Ht!==null&&nt(F,Ht.startTime-X),ot=!1}}break t}finally{g=null,y=Q,S=!1}ot=void 0}}finally{ot?k():P=!1}}}var k;if(typeof N=="function")k=function(){N(G)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,ft=st.port2;st.port1.onmessage=G,k=function(){ft.postMessage(null)}}else k=function(){x(G,0)};function nt(X,ot){O=x(function(){X(r.unstable_now())},ot)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(X){X.callback=null},r.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<X?Math.floor(1e3/X):5},r.unstable_getCurrentPriorityLevel=function(){return y},r.unstable_next=function(X){switch(y){case 1:case 2:case 3:var ot=3;break;default:ot=y}var Q=y;y=ot;try{return X()}finally{y=Q}},r.unstable_requestPaint=function(){M=!0},r.unstable_runWithPriority=function(X,ot){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var Q=y;y=X;try{return ot()}finally{y=Q}},r.unstable_scheduleCallback=function(X,ot,Q){var mt=r.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?mt+Q:mt):Q=mt,X){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=Q+Tt,X={id:_++,callback:ot,priorityLevel:X,startTime:Q,expirationTime:Tt,sortIndex:-1},Q>mt?(X.sortIndex=Q,t(m,X),i(p)===null&&X===i(m)&&(R?(L(O),O=-1):R=!0,nt(F,Q-mt))):(X.sortIndex=Tt,t(p,X),E||S||(E=!0,P||(P=!0,k()))),X},r.unstable_shouldYield=C,r.unstable_wrapCallback=function(X){var ot=y;return function(){var Q=y;y=ot;try{return X.apply(this,arguments)}finally{y=Q}}}})(Ld)),Ld}var Yv;function iE(){return Yv||(Yv=1,Ud.exports=nE()),Ud.exports}var Od={exports:{}},Pn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wv;function aE(){if(Wv)return Pn;Wv=1;var r=pm();function t(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)g+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,g,y){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:_,containerInfo:g,implementation:y}}var p=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Pn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Pn.browser=function(_){return{$$typeof:c,_reason:_}},Pn.createPortal=function(_,g){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return d(_,g,null,y)},Pn.flushSync=function(_){var g=p.T,y=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=g,s.p=y,s.d.f()}},Pn.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},Pn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Pn.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var y=g.as,S=m(y,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,R=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;y==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:R}):y==="script"&&s.d.X(_,{crossOrigin:S,integrity:E,fetchPriority:R,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Pn.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var y=m(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},Pn.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var y=g.as,S=m(y,g.crossOrigin);s.d.L(_,y,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Pn.preloadModule=function(_,g){if(typeof _=="string")if(g){var y=m(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},Pn.requestFormReset=function(_){s.d.r(_)},Pn.unstable_batchedUpdates=function(_,g){return _(g)},Pn.useFormState=function(_,g,y){return p.H.useFormState(_,g,y)},Pn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Pn.version="19.3.1",Pn}var Zv;function sE(){if(Zv)return Od.exports;Zv=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Od.exports=aE(),Od.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kv;function rE(){if(Kv)return xl;Kv=1;var r=iE(),t=pm(),i=sE();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,o=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(o=u.return,o!==null){a=o;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===o)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==o.return)a=u,o=f;else{for(var v=!1,b=u.child;b;){if(b===a){v=!0,a=u,o=f;break}if(b===o){v=!0,o=u,a=f;break}b=b.sibling}if(!v){for(b=f.child;b;){if(b===a){v=!0,a=f,o=u;break}if(b===o){v=!0,o=f,a=u;break}b=b.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==o)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,o,u,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,o,u,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,o,u,f))return!0;e=e.sibling}return!1}function y(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function S(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function E(e){var n=[null,null],a=y(e);return a===null||R(n,e,a.child,{foundSelf:!1}),n}function R(e,n,a,o){for(;a!==null;){if(a===n)o.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(o.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(e,n,a.child,o))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,L=null;function N(e,n,a){return e===a?!0:e===n?(x=e,!0):!1}function A(e,n,a){return e===a?(L=e,!1):e===n?(L!==null&&(x=e),!0):!1}function F(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function P(e,n,a){for(var o=0,u=e;u;u=a(u))o++;u=0;for(var f=n;f;f=a(f))u++;for(;0<o-u;)e=a(e),o--;for(;0<u-o;)n=a(n),u--;for(;o--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var O=Object.assign,I=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),ft=Symbol.for("react.consumer"),nt=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),mt=Symbol.for("react.memo"),Tt=Symbol.for("react.lazy"),Ht=Symbol.for("react.activity"),Jt=Symbol.for("react.legacy_hidden"),he=Symbol.for("react.memo_cache_sentinel"),V=Symbol.for("react.view_transition"),yt=Symbol.for("react.recoverable"),it=Symbol.iterator;function lt(e){return e===null||typeof e!="object"?null:(e=it&&e[it]||e["@@iterator"],typeof e=="function"?e:null)}var wt=Symbol.for("react.client.reference");function Ot(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===wt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case G:return"Fragment";case st:return"Profiler";case k:return"StrictMode";case ot:return"Suspense";case Q:return"SuspenseList";case Ht:return"Activity";case V:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case C:return"Portal";case nt:return e.displayName||"Context";case ft:return(e._context.displayName||"Context")+".Consumer";case X:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case mt:return n=e.displayName||null,n!==null?n:Ot(e.type)||"Memo";case Tt:n=e._payload,e=e._init;try{return Ot(e(n))}catch{}}return null}var Dt=Array.isArray,Rt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Vt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B={pending:!1,data:null,method:null,action:null},bt=[],j=-1;function ht(e){return{current:e}}function ct(e){0>j||(e.current=bt[j],bt[j]=null,j--)}function pt(e,n){j++,bt[j]=e.current,e.current=n}var Mt=ht(null),W=ht(null),Nt=ht(null),Wt=ht(null);function U(e,n){switch(pt(Nt,n),pt(W,e),pt(Mt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?K_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=K_(n),e=Q_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ct(Mt),pt(Mt,e)}function T(){ct(Mt),ct(W),ct(Nt)}function et(e){var n=e.memoizedState;n!==null&&(Zr._currentValue=n.memoizedState,pt(Wt,e)),n=Mt.current;var a=Q_(n,e.type);n!==a&&(pt(W,e),pt(Mt,a))}function gt(e){W.current===e&&(ct(Mt),ct(W)),Wt.current===e&&(ct(Wt),Zr._currentValue=B)}var Ct,xt;function Kt(e){if(Ct===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ct=n&&n[1]||"",xt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ct+e+xt}var Bt=!1;function te(e,n){if(!e||Bt)return"";Bt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var o={DetermineComponentFrameRoot:function(){try{if(n){var Et=function(){throw Error()};if(Object.defineProperty(Et.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Et,[])}catch(kt){var K=kt}Reflect.construct(e,[],Et)}else{try{Et.call()}catch(kt){K=kt}Et=!1;try{var ut=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Et=!0,new e}finally{Et&&(ut!==void 0?Object.defineProperty(e.prototype,"props",ut):delete e.prototype.props)}}}else{try{throw Error()}catch(kt){K=kt}(Et=e())&&typeof Et.catch=="function"&&Et.catch(function(){})}}catch(kt){if(kt&&K&&typeof kt.stack=="string")return[kt.stack,K.stack]}return[null,null]}};o.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(o.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=o.DetermineComponentFrameRoot(),v=f[0],b=f[1];if(v&&b){var z=v.split(`
`),$=b.split(`
`);for(u=o=0;o<z.length&&!z[o].includes("DetermineComponentFrameRoot");)o++;for(;u<$.length&&!$[u].includes("DetermineComponentFrameRoot");)u++;if(o===z.length||u===$.length)for(o=z.length-1,u=$.length-1;1<=o&&0<=u&&z[o]!==$[u];)u--;for(;1<=o&&0<=u;o--,u--)if(z[o]!==$[u]){if(o!==1||u!==1)do if(o--,u--,0>u||z[o]!==$[u]){var dt=`
`+z[o].replace(" at new "," at ");return e.displayName&&dt.includes("<anonymous>")&&(dt=dt.replace("<anonymous>",e.displayName)),dt}while(1<=o&&0<=u);break}}}finally{Bt=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Kt(a):""}function ae(e,n){switch(e.tag){case 26:case 27:case 5:return Kt(e.type);case 16:return Kt("Lazy");case 13:return e.child!==n&&n!==null?Kt("Suspense Fallback"):Kt("Suspense");case 19:return Kt("SuspenseList");case 0:case 15:return te(e.type,!1);case 11:return te(e.type.render,!1);case 1:return te(e.type,!0);case 31:return Kt("Activity");case 30:return Kt("ViewTransition");default:return""}}function Lt(e){try{var n="",a=null;do n+=ae(e,a),a=e,e=e.return;while(e);return n}catch(o){return`
Error generating stack: `+o.message+`
`+o.stack}}var Xt=Object.prototype.hasOwnProperty,ue=r.unstable_scheduleCallback,se=r.unstable_cancelCallback,jt=r.unstable_shouldYield,me=r.unstable_requestPaint,Y=r.unstable_now,zt=r.unstable_getCurrentPriorityLevel,Gt=r.unstable_ImmediatePriority,$t=r.unstable_UserBlockingPriority,Ut=r.unstable_NormalPriority,At=r.unstable_LowPriority,ie=r.unstable_IdlePriority,pe=r.log,je=r.unstable_setDisableYieldValue,Re=null,nn=null;function yn(e){if(typeof pe=="function"&&je(e),nn&&typeof nn.setStrictMode=="function")try{nn.setStrictMode(Re,e)}catch{}}var In=Math.clz32?Math.clz32:Xl,ca=Math.log,wo=Math.LN2;function Xl(e){return e>>>=0,e===0?32:31-(ca(e)/wo|0)|0}var As=256,ua=262144,Rs=4194304;function mi(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Cs(e,n,a){var o=e.pendingLanes;if(o===0)return 0;var u=0,f=e.suspendedLanes,v=e.pingedLanes;e=e.warmLanes;var b=o&134217727;return b!==0?(o=b&~f,o!==0?u=mi(o):(v&=b,v!==0?u=mi(v):a||(a=b&~e,a!==0&&(u=mi(a))))):(b=o&~f,b!==0?u=mi(b):v!==0?u=mi(v):a||(a=o&~e,a!==0&&(u=mi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ia(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function jl(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var o=31-In(a),u=1<<o;n|=e[o],a&=~u}return n}function nf(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ql(){var e=Rs;return Rs<<=1,(Rs&62914560)===0&&(Rs=4194304),e}function Do(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function ws(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function af(e,n,a,o,u,f){var v=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var b=e.entanglements,z=e.expirationTimes,$=e.hiddenUpdates;for(a=v&~a;0<a;){var dt=31-In(a),Et=1<<dt;b[dt]=0,z[dt]=-1;var K=$[dt];if(K!==null)for($[dt]=null,dt=0;dt<K.length;dt++){var ut=K[dt];ut!==null&&(ut.lane&=-536870913)}a&=~Et}o!==0&&D(e,o,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(v&~n))}function D(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var o=31-In(n);e.entangledLanes|=n,e.entanglements[o]=e.entanglements[o]|1073741824|a&261930}function tt(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var o=31-In(a),u=1<<o;u&n|e[o]&n&&(e[o]|=n),a&=~u}}function _t(e,n){var a=n&-n;return a=(a&42)!==0?1:vt(a),(a&(e.suspendedLanes|n))!==0?0:a}function vt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function at(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Pt(){var e=Vt.p;return e!==0?e:(e=window.event,e===void 0?32:Ov(e.type))}function qt(e,n){var a=Vt.p;try{return Vt.p=e,n()}finally{Vt.p=a}}var Zt=Math.random().toString(36).slice(2),Ft="__reactFiber$"+Zt,ee="__reactProps$"+Zt,ce="__reactContainer$"+Zt,oe="__reactEvents$"+Zt,Ee="__reactListeners$"+Zt,He="__reactHandles$"+Zt,$e="__reactResources$"+Zt,Ie="__reactMarker$"+Zt,Le="__reactLoad$"+Zt;function le(e){delete e[Ft],delete e[ee],delete e[Ee],delete e[He]}function Be(e){var n;if(n=e[Ft])return n;for(var a=e.parentNode;a;){if(n=a[ce]||a[Ft]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=pv(e);e!==null;){if(a=e[Ft])return a;e=pv(e)}return n}e=a,a=e.parentNode}return null}function xe(e){if(e=e[Ft]||e[ce]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function xn(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function ii(e){var n=e[$e];return n||(n=e[$e]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Oe(e){e[Ie]=!0}function Ba(e){e[Le]=void 0}var Ke=new Set,Vn={};function fn(e,n){rn(e,n),rn(e+"Capture",n)}function rn(e,n){for(Vn[e]=n,e=0;e<n.length;e++)Ke.add(n[e])}var Bn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),hr={},ji={};function gS(e){return Xt.call(ji,e)?!0:Xt.call(hr,e)?!1:Bn.test(e)?ji[e]=!0:(hr[e]=!0,!1)}var Pe=!1;function zm(){var e=Pe;return Pe=!1,e}function Yl(e,n,a){if(gS(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var o=n.toLowerCase().slice(0,5);if(o!=="data-"&&o!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function Wl(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function fa(e,n,a,o){if(o===null)e.removeAttribute(a);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,o)}}function ai(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Im(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function _S(e,n,a){var o=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var u=o.get,f=o.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(e,n,{enumerable:o.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function sf(e){if(!e._valueTracker){var n=Im(e)?"checked":"value";e._valueTracker=_S(e,n,""+e[n])}}function Bm(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),o="";return e&&(o=Im(e)?e.checked?"true":"false":e.value),e=o,e!==a?(n.setValue(e),!0):!1}var vS=/[\n"\\]/g;function gi(e){return e.replace(vS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function rf(e,n,a,o,u,f,v,b){e.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?e.type=v:e.removeAttribute("type"),n!=null?v==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ai(n)):e.value!==""+ai(n)&&(e.value=""+ai(n)):v!=="submit"&&v!=="reset"||e.removeAttribute("value"),n!=null?v==="number"&&e.value==n?of(e,ai(e.value)):of(e,ai(n)):a!=null?of(e,ai(a)):o!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?e.name=""+ai(b):e.removeAttribute("name")}function Fm(e,n,a,o,u,f,v,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){sf(e);return}a=a!=null?""+ai(a):"",n=n!=null?""+ai(n):a,b||n===e.value||(e.value=n),e.defaultValue=n}o=o??u,o=typeof o!="function"&&typeof o!="symbol"&&!!o,e.checked=b?e.checked:!!o,e.defaultChecked=!!o,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(e.name=v),sf(e)}function of(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function dr(e,n,a,o){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&o&&(e[a].defaultSelected=!0)}else{for(a=""+ai(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,o&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Hm(e,n,a){if(n!=null&&(n=""+ai(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+ai(a):""}function Gm(e,n,a,o){if(n==null){if(o!=null){if(a!=null)throw Error(s(92));if(Dt(o)){if(1<o.length)throw Error(s(93));o=o[0]}a=o}a==null&&(a=""),n=a}a=ai(n),e.defaultValue=a,o=e.textContent,o===a&&o!==""&&o!==null&&(e.value=o),sf(e)}function pr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var yS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Vm(e,n,a){var o=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?o?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":o?e.setProperty(n,a):typeof a!="number"||a===0||yS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function km(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var o in a)!a.hasOwnProperty(o)||n!=null&&n.hasOwnProperty(o)||(o.indexOf("--")===0?e.setProperty(o,""):o==="float"?e.cssFloat="":e[o]="",Pe=!0);for(var u in n)o=n[u],n.hasOwnProperty(u)&&a[u]!==o&&(Vm(e,u,o),Pe=!0)}else for(var f in n)n.hasOwnProperty(f)&&Vm(e,f,n[f])}function lf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),SS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zl(e){return SS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function qi(){}var cf=null;function uf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var mr=null,gr=null;function Xm(e){var n=xe(e);if(n&&(e=n.stateNode)){var a=e[ee]||null;t:switch(e=n.stateNode,n.type){case"input":if(rf(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+gi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var o=a[n];if(o!==e&&o.form===e.form){var u=o[ee]||null;if(!u)throw Error(s(90));rf(o,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)o=a[n],o.form===e.form&&Bm(o)}break t;case"textarea":Hm(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&dr(e,!!a.multiple,n,!1)}}}var ff=!1;function jm(e,n,a){if(ff)return e(n,a);ff=!0;try{var o=e(n);return o}finally{if(ff=!1,(mr!==null||gr!==null)&&(Zc(),mr&&(n=mr,e=gr,gr=mr=null,Xm(n),e)))for(n=0;n<e.length;n++)Xm(e[n])}}function No(e,n){var a=e.stateNode;if(a===null)return null;var o=a[ee]||null;if(o===null)return null;a=o[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(o=!o.disabled)||(e=e.type,o=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!o;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),hf=!1;if(ha)try{var Uo={};Object.defineProperty(Uo,"passive",{get:function(){hf=!0}}),window.addEventListener("test",Uo,Uo),window.removeEventListener("test",Uo,Uo)}catch{hf=!1}var Fa=null,df=null,Kl=null;function qm(){if(Kl)return Kl;var e,n=df,a=n.length,o,u="value"in Fa?Fa.value:Fa.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var v=a-e;for(o=1;o<=v&&n[a-o]===u[f-o];o++);return Kl=u.slice(e,1<o?1-o:void 0)}function Ql(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Jl(){return!0}function Ym(){return!1}function kn(e){function n(a,o,u,f,v){this._reactName=a,this._targetInst=u,this.type=o,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var b in e)e.hasOwnProperty(b)&&(a=e[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Jl:Ym,this.isPropagationStopped=Ym,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Jl)},persist:function(){},isPersistent:Jl}),n}var Ha={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$l=kn(Ha),Lo=O({},Ha,{view:0,detail:0}),MS=kn(Lo),pf,mf,Oo,tc=O({},Lo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_f,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Oo&&(Oo&&e.type==="mousemove"?(pf=e.screenX-Oo.screenX,mf=e.screenY-Oo.screenY):mf=pf=0,Oo=e),pf)},movementY:function(e){return"movementY"in e?e.movementY:mf}}),Wm=kn(tc),ES=O({},tc,{dataTransfer:0}),TS=kn(ES),bS=O({},Lo,{relatedTarget:0}),gf=kn(bS),AS=O({},Ha,{animationName:0,elapsedTime:0,pseudoElement:0}),RS=kn(AS),CS=O({},Ha,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),wS=kn(CS),DS=O({},Ha,{data:0}),Zm=kn(DS),NS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},US={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},LS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function OS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=LS[e])?!!n[e]:!1}function _f(){return OS}var PS=O({},Lo,{key:function(e){if(e.key){var n=NS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ql(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?US[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_f,charCode:function(e){return e.type==="keypress"?Ql(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ql(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),zS=kn(PS),IS=O({},tc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Km=kn(IS),BS=O({},Ha,{submitter:0}),FS=kn(BS),HS=O({},Lo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_f}),GS=kn(HS),VS=O({},Ha,{propertyName:0,elapsedTime:0,pseudoElement:0}),kS=kn(VS),XS=O({},tc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),jS=kn(XS),qS=O({},Ha,{newState:0,oldState:0,source:0}),YS=kn(qS),WS=[9,13,27,32],vf=ha&&"CompositionEvent"in window,Po=null;ha&&"documentMode"in document&&(Po=document.documentMode);var ZS=ha&&"TextEvent"in window&&!Po,Qm=ha&&(!vf||Po&&8<Po&&11>=Po),Jm=" ",$m=!1;function t0(e,n){switch(e){case"keyup":return WS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function e0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var _r=!1;function KS(e,n){switch(e){case"compositionend":return e0(n);case"keypress":return n.which!==32?null:($m=!0,Jm);case"textInput":return e=n.data,e===Jm&&$m?null:e;default:return null}}function QS(e,n){if(_r)return e==="compositionend"||!vf&&t0(e,n)?(e=qm(),Kl=df=Fa=null,_r=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Qm&&n.locale!=="ko"?null:n.data;default:return null}}var JS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function n0(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!JS[e.type]:n==="textarea"}function i0(e,n,a,o){mr?gr?gr.push(o):gr=[o]:mr=o,n=eu(n,"onChange"),0<n.length&&(a=new $l("onChange","change",null,a,o),e.push({event:a,listeners:n}))}var zo=null,Io=null;function $S(e){X_(e,0)}function ec(e){var n=xn(e);if(Bm(n))return e}function a0(e,n){if(e==="change")return n}var s0=!1;if(ha){var yf;if(ha){var xf="oninput"in document;if(!xf){var r0=document.createElement("div");r0.setAttribute("oninput","return;"),xf=typeof r0.oninput=="function"}yf=xf}else yf=!1;s0=yf&&(!document.documentMode||9<document.documentMode)}function o0(){zo&&(zo.detachEvent("onpropertychange",l0),Io=zo=null)}function l0(e){if(e.propertyName==="value"&&ec(Io)){var n=[];i0(n,Io,e,uf(e)),jm($S,n)}}function t1(e,n,a){e==="focusin"?(o0(),zo=n,Io=a,zo.attachEvent("onpropertychange",l0)):e==="focusout"&&o0()}function e1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ec(Io)}function n1(e,n){if(e==="click")return ec(n)}function i1(e,n){if(e==="input"||e==="change")return ec(n)}function a1(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var si=typeof Object.is=="function"?Object.is:a1;function Bo(e,n){if(si(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),o=Object.keys(n);if(a.length!==o.length)return!1;for(o=0;o<a.length;o++){var u=a[o];if(!Xt.call(n,u)||!si(e[u],n[u]))return!1}return!0}function Sf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function c0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function u0(e,n){var a=c0(e);e=0;for(var o;a;){if(a.nodeType===3){if(o=e+a.textContent.length,e<=n&&o>=n)return{node:a,offset:n-e};e=o}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=c0(a)}}function f0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?f0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function h0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Sf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Sf(e.document)}return n}function Mf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var s1=ha&&"documentMode"in document&&11>=document.documentMode,vr=null,Ef=null,Fo=null,Tf=!1;function d0(e,n,a){var o=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Tf||vr==null||vr!==Sf(o)||(o=vr,"selectionStart"in o&&Mf(o)?o={start:o.selectionStart,end:o.selectionEnd}:(o=(o.ownerDocument&&o.ownerDocument.defaultView||window).getSelection(),o={anchorNode:o.anchorNode,anchorOffset:o.anchorOffset,focusNode:o.focusNode,focusOffset:o.focusOffset}),Fo&&Bo(Fo,o)||(Fo=o,o=eu(Ef,"onSelect"),0<o.length&&(n=new $l("onSelect","select",null,n,a),e.push({event:n,listeners:o}),n.target=vr)))}function Ds(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var yr={animationend:Ds("Animation","AnimationEnd"),animationiteration:Ds("Animation","AnimationIteration"),animationstart:Ds("Animation","AnimationStart"),transitionrun:Ds("Transition","TransitionRun"),transitionstart:Ds("Transition","TransitionStart"),transitioncancel:Ds("Transition","TransitionCancel"),transitionend:Ds("Transition","TransitionEnd")},bf={},p0={};ha&&(p0=document.createElement("div").style,"AnimationEvent"in window||(delete yr.animationend.animation,delete yr.animationiteration.animation,delete yr.animationstart.animation),"TransitionEvent"in window||delete yr.transitionend.transition);function Ns(e){if(bf[e])return bf[e];if(!yr[e])return e;var n=yr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in p0)return bf[e]=n[a];return e}var m0=Ns("animationend"),g0=Ns("animationiteration"),_0=Ns("animationstart"),r1=Ns("transitionrun"),o1=Ns("transitionstart"),l1=Ns("transitioncancel"),v0=Ns("transitionend"),y0=new Map,Af="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Af.push("scrollEnd");function Ni(e,n){y0.set(e,n),fn(n,[e])}var c1=0;function da(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Pi.identifierPrefix;var a=c1++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function x0(e){if(e==null||typeof e=="string")return e;var n=null,a=Fr;if(a!==null)for(var o=0;o<a.length;o++){var u=e[a[o]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function pa(e,n){return e=x0(e),n=x0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var nc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},_i=[],xr=0,Rf=0;function ic(){for(var e=xr,n=Rf=xr=0;n<e;){var a=_i[n];_i[n++]=null;var o=_i[n];_i[n++]=null;var u=_i[n];_i[n++]=null;var f=_i[n];if(_i[n++]=null,o!==null&&u!==null){var v=o.pending;v===null?u.next=u:(u.next=v.next,v.next=u),o.pending=u}f!==0&&S0(a,u,f)}}function ac(e,n,a,o){_i[xr++]=e,_i[xr++]=n,_i[xr++]=a,_i[xr++]=o,Rf|=o,e.lanes|=o,e=e.alternate,e!==null&&(e.lanes|=o)}function Cf(e,n,a,o){return ac(e,n,a,o),sc(e)}function Us(e,n){return ac(e,null,null,n),sc(e)}function S0(e,n,a){e.lanes|=a;var o=e.alternate;o!==null&&(o.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,o=f.alternate,o!==null&&(o.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-In(a),e=f.hiddenUpdates,o=e[u],o===null?e[u]=[n]:o.push(n),n.lane=a|536870912),f):null}function sc(e){if(50<ol)throw ol=0,Wc=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Sr={};function u1(e,n,a,o){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=o,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(e,n,a,o){return new u1(e,n,a,o)}function wf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ma(e,n){var a=e.alternate;return a===null?(a=Wn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function M0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function rc(e,n,a,o,u,f){var v=0;if(o=e,typeof o=="function")wf(o)&&(v=1);else if(typeof o=="string")v=BM(e,a,Mt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(o){case Ht:return e=Wn(31,a,n,u),e.elementType=Ht,e.lanes=f,e;case G:return Ls(a.children,u,f,n);case k:v=8,u|=24;break;case st:return e=Wn(12,a,n,u|2),e.elementType=st,e.lanes=f,e;case ot:return e=Wn(13,a,n,u),e.elementType=ot,e.lanes=f,e;case Q:return e=Wn(19,a,n,u),e.elementType=Q,e.lanes=f,e;case Jt:case V:return e=u|32,e=Wn(30,a,n,e),e.elementType=V,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof o=="object"&&o!==null)switch(o.$$typeof){case nt:v=10;break t;case ft:v=9;break t;case X:v=11;break t;case mt:v=14;break t;case Tt:v=16,o=null;break t}v=29,a=Error(s(130,e===null?"null":typeof e,"")),o=null}return n=Wn(v,a,n,u),n.elementType=e,n.type=o,n.lanes=f,n}function Ls(e,n,a,o){return e=Wn(7,e,o,n),e.lanes=a,e}function Df(e,n,a){return e=Wn(6,e,null,n),e.lanes=a,e}function E0(e){var n=Wn(18,null,null,0);return n.stateNode=e,n}function Nf(e,n,a){return n=Wn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var T0=new WeakMap;function vi(e,n){if(typeof e=="object"&&e!==null){var a=T0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Lt(n)},T0.set(e,n),n)}return{value:e,source:n,stack:Lt(n)}}var Mr=[],Er=0,oc=null,Ho=0,yi=[],xi=0,Ga=null,Yi=1,Wi="";function ga(e,n){Mr[Er++]=Ho,Mr[Er++]=oc,oc=e,Ho=n}function b0(e,n,a){yi[xi++]=Yi,yi[xi++]=Wi,yi[xi++]=Ga,Ga=e;var o=Yi;e=Wi;var u=32-In(o)-1;o&=~(1<<u),a+=1;var f=32-In(n)+u;if(30<f){var v=u-u%5;f=(o&(1<<v)-1).toString(32),o>>=v,u-=v,Yi=1<<32-In(n)+u|a<<u|o,Wi=f+e}else Yi=1<<f|a<<u|o,Wi=e}function lc(e){e.return!==null&&(ga(e,1),b0(e,1,0))}function Uf(e){for(;e===oc;)oc=Mr[--Er],Mr[Er]=null,Ho=Mr[--Er],Mr[Er]=null;for(;e===Ga;)Ga=yi[--xi],yi[xi]=null,Wi=yi[--xi],yi[xi]=null,Yi=yi[--xi],yi[xi]=null}function A0(e,n){yi[xi++]=Yi,yi[xi++]=Wi,yi[xi++]=Ga,Yi=n.id,Wi=n.overflow,Ga=e}var bn=null,Qe=null,Se=!1,Va=null,Si=!1,Lf=Error(s(519));function ka(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Go(vi(n,e)),Lf}function R0(e){var n=e.stateNode,a=e.type,o=e.memoizedProps;switch(n[Ft]=e,n[ee]=o,a){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<cl.length;a++)be(cl[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":be("invalid",n),Fm(n,o.value,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name,!0);break;case"select":be("invalid",n);break;case"textarea":be("invalid",n),Gm(n,o.value,o.defaultValue,o.children)}a=o.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||o.suppressHydrationWarning===!0||W_(n.textContent,a)?(o.popover!=null&&(be("beforetoggle",n),be("toggle",n)),o.onScroll!=null&&be("scroll",n),o.onScrollEnd!=null&&be("scrollend",n),o.onClick!=null&&(n.onclick=qi),n=!0):n=!1,n||ka(e,!0)}function cc(e){for(bn=e.return;bn;)switch(bn.tag){case 5:case 31:case 13:Si=!1;return;case 27:case 3:Si=!0;return;default:bn=bn.return}}function Tr(e){if(e!==bn)return!1;if(!Se)return cc(e),Se=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||cd(e.type,e.memoizedProps)),a=!a),a&&Qe&&ka(e),cc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Qe=dv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Qe=dv(e)}else n===27?(n=Qe,ss(e.type)?(e=vd,vd=null,Qe=e):Qe=n):Qe=bn?Ei(e.stateNode.nextSibling):null;return!0}function Os(){Qe=bn=null,Se=!1}function Of(){var e=Va;return e!==null&&(Qn===null?Qn=e:Qn.push.apply(Qn,e),Va=null),e}function Go(e){Va===null?Va=[e]:Va.push(e)}var Pf=ht(null),Ps=null,_a=null;function Xa(e,n,a){pt(Pf,n._currentValue),n._currentValue=a}function va(e){e._currentValue=Pf.current,ct(Pf)}function uc(e,n,a){for(;e!==null;){var o=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,o!==null&&(o.childLanes|=n)):o!==null&&(o.childLanes&n)!==n&&(o.childLanes|=n),e===a)break;e=e.return}}function zf(e,n,a,o){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var v=u.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=u;for(var z=0;z<n.length;z++)if(b.context===n[z]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),uc(f.return,a,e),o||(v=null);break t}f=b.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(s(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),uc(v,a,e),v=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,v=u.alternate,v!==null&&(v.lanes|=a),uc(u.return,a,e),v=u.child,v=v!==null?v.sibling:null):v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===e){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function zs(e,n,a,o){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var b=u.type;si(u.pendingProps.value,v.value)||(e!==null?e.push(b):e=[b])}}else if(u===Wt.current){if(v=u.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Zr):e=[Zr])}u=u.return}return e!==null&&zf(n,e,a,o),n.flags|=262144,e!==null}function fc(e){for(e=e.firstContext;e!==null;){if(!si(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Is(e){Ps=e,_a=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Dn(e){return C0(Ps,e)}function hc(e,n){return Ps===null&&Is(e),C0(e,n)}function C0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},_a===null){if(e===null)throw Error(s(308));_a=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else _a=_a.next=n;return a}var f1=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,o){e.push(o)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},h1=r.unstable_scheduleCallback,d1=r.unstable_NormalPriority,hn={$$typeof:nt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function If(){return{controller:new f1,data:new Map,refCount:0}}function Vo(e){e.refCount--,e.refCount===0&&h1(d1,function(){e.controller.abort()})}function w0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var o=n[e];a.indexOf(o)===-1&&a.push(o)}}}var ko=null;function p1(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Xo=null,Bf=0,Bs=0,br=null;function m1(e,n){if(Xo===null){var a=Xo=[];Bf=0,Bs=td(),br={status:"pending",value:void 0,then:function(o){a.push(o)}}}return Bf++,n.then(D0,D0),n}function D0(){if(--Bf===0&&(ko=null,Xo!==null)){br!==null&&(br.status="fulfilled");var e=Xo;Xo=null,Bs=0,br=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function g1(e,n){var a=[],o={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){o.status="fulfilled",o.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(o.status="rejected",o.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),o}var N0=Rt.S;Rt.S=function(e,n){if(E_=Y(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&m1(e,n),ko!==null)for(var a=kr;a!==null;)w0(a,ko),a=a.next;if(a=e.types,a!==null){for(var o=kr;o!==null;)w0(o,a),o=o.next;if(Bs!==0){o=ko,o===null&&(o=ko=[]);for(var u=0;u<a.length;u++){var f=a[u];o.indexOf(f)===-1&&o.push(f)}}}N0!==null&&N0(e,n)};var Fs=ht(null);function Ff(){var e=Fs.current;return e!==null?e:Ze.pooledCache}function dc(e,n){n===null?pt(Fs,Fs.current):pt(Fs,n.pool)}function U0(){var e=Ff();return e===null?null:{parent:hn._currentValue,pool:e}}var Ar=Error(s(460)),Hf=Error(s(474)),pc=Error(s(542)),mc={then:function(){}};function L0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function O0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(qi,qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,z0(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(qi,qi);else{if(e=Ze,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(o){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=o}},function(o){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=o}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,z0(e),e}throw Gs=n,Ar}}function Hs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Gs=a,Ar):a}}var Gs=null;function P0(){if(Gs===null)throw Error(s(459));var e=Gs;return Gs=null,e}function z0(e){if(e===Ar||e===pc)throw Error(s(483))}var Rr=null,jo=0;function gc(e){var n=jo;return jo+=1,Rr===null&&(Rr=[]),O0(Rr,e,n)}function ja(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function _c(e,n){throw n.$$typeof===I?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function I0(e){function n(J,q){if(e){var rt=J.deletions;rt===null?(J.deletions=[q],J.flags|=16):rt.push(q)}}function a(J,q){if(!e)return null;for(;q!==null;)n(J,q),q=q.sibling;return null}function o(J){for(var q=new Map;J!==null;)J.key===null?q.set(J.index,J):q.set(J.key,J),J=J.sibling;return q}function u(J,q){return J=ma(J,q),J.index=0,J.sibling=null,J}function f(J,q,rt){return J.index=rt,e?(rt=J.alternate,rt!==null?(rt=rt.index,rt<q?(J.flags|=2,q):rt):(J.flags|=134217730,q)):(J.flags|=1048576,q)}function v(J){return e&&J.alternate===null&&(J.flags|=134217730),J}function b(J,q,rt,St){return q===null||q.tag!==6?(q=Df(rt,J.mode,St),q.return=J,q):(q=u(q,rt),q.return=J,q)}function z(J,q,rt,St){var Qt=rt.type;return Qt===G?(J=dt(J,q,rt.props.children,St,rt.key),ja(J,rt),J):q!==null&&(q.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===Tt&&Hs(Qt)===q.type)?(q=u(q,rt.props),ja(q,rt),q.return=J,q):(q=rc(rt.type,rt.key,rt.props,null,J.mode,St),ja(q,rt),q.return=J,q)}function $(J,q,rt,St){return q===null||q.tag!==4||q.stateNode.containerInfo!==rt.containerInfo||q.stateNode.implementation!==rt.implementation?(q=Nf(rt,J.mode,St),q.return=J,q):(q=u(q,rt.children||[]),q.return=J,q)}function dt(J,q,rt,St,Qt){return q===null||q.tag!==7?(q=Ls(rt,J.mode,St,Qt),q.return=J,q):(q=u(q,rt),q.return=J,q)}function Et(J,q,rt){if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return q=Df(""+q,J.mode,rt),q.return=J,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case w:return rt=rc(q.type,q.key,q.props,null,J.mode,rt),ja(rt,q),rt.return=J,rt;case C:return q=Nf(q,J.mode,rt),q.return=J,q;case Tt:return q=Hs(q),Et(J,q,rt)}if(Dt(q)||lt(q))return q=Ls(q,J.mode,rt,null),q.return=J,q;if(typeof q.then=="function")return Et(J,gc(q),rt);if(q.$$typeof===nt)return Et(J,hc(J,q),rt);_c(J,q)}return null}function K(J,q,rt,St){var Qt=q!==null?q.key:null;if(typeof rt=="string"&&rt!==""||typeof rt=="number"||typeof rt=="bigint")return Qt!==null?null:b(J,q,""+rt,St);if(typeof rt=="object"&&rt!==null){switch(rt.$$typeof){case w:return rt.key===Qt?z(J,q,rt,St):null;case C:return rt.key===Qt?$(J,q,rt,St):null;case Tt:return rt=Hs(rt),K(J,q,rt,St)}if(Dt(rt)||lt(rt))return Qt!==null?null:dt(J,q,rt,St,null);if(typeof rt.then=="function")return K(J,q,gc(rt),St);if(rt.$$typeof===nt)return K(J,q,hc(J,rt),St);_c(J,rt)}return null}function ut(J,q,rt,St,Qt){if(typeof St=="string"&&St!==""||typeof St=="number"||typeof St=="bigint")return J=J.get(rt)||null,b(q,J,""+St,Qt);if(typeof St=="object"&&St!==null){switch(St.$$typeof){case w:return J=J.get(St.key===null?rt:St.key)||null,z(q,J,St,Qt);case C:return J=J.get(St.key===null?rt:St.key)||null,$(q,J,St,Qt);case Tt:return St=Hs(St),ut(J,q,rt,St,Qt)}if(Dt(St)||lt(St))return J=J.get(rt)||null,dt(q,J,St,Qt,null);if(typeof St.then=="function")return ut(J,q,rt,gc(St),Qt);if(St.$$typeof===nt)return ut(J,q,rt,hc(q,St),Qt);_c(q,St)}return null}function kt(J,q,rt,St){for(var Qt=null,we=null,re=q,fe=q=0,mn=null;re!==null&&fe<rt.length;fe++){re.index>fe?(mn=re,re=null):mn=re.sibling;var De=K(J,re,rt[fe],St);if(De===null){re===null&&(re=mn);break}e&&re&&De.alternate===null&&n(J,re),q=f(De,q,fe),we===null?Qt=De:we.sibling=De,we=De,re=mn}if(fe===rt.length)return a(J,re),Se&&ga(J,fe),Qt;if(re===null){for(;fe<rt.length;fe++)re=Et(J,rt[fe],St),re!==null&&(q=f(re,q,fe),we===null?Qt=re:we.sibling=re,we=re);return Se&&ga(J,fe),Qt}for(re=o(re);fe<rt.length;fe++)mn=ut(re,J,fe,rt[fe],St),mn!==null&&(e&&(De=mn.alternate,De!==null&&re.delete(De.key===null?fe:De.key)),q=f(mn,q,fe),we===null?Qt=mn:we.sibling=mn,we=mn);return e&&re.forEach(function(us){return n(J,us)}),Se&&ga(J,fe),Qt}function ne(J,q,rt,St){if(rt==null)throw Error(s(151));for(var Qt=null,we=null,re=q,fe=q=0,mn=null,De=rt.next();re!==null&&!De.done;fe++,De=rt.next()){re.index>fe?(mn=re,re=null):mn=re.sibling;var us=K(J,re,De.value,St);if(us===null){re===null&&(re=mn);break}e&&re&&us.alternate===null&&n(J,re),q=f(us,q,fe),we===null?Qt=us:we.sibling=us,we=us,re=mn}if(De.done)return a(J,re),Se&&ga(J,fe),Qt;if(re===null){for(;!De.done;fe++,De=rt.next())De=Et(J,De.value,St),De!==null&&(q=f(De,q,fe),we===null?Qt=De:we.sibling=De,we=De);return Se&&ga(J,fe),Qt}for(re=o(re);!De.done;fe++,De=rt.next())De=ut(re,J,fe,De.value,St),De!==null&&(e&&(mn=De.alternate,mn!==null&&re.delete(mn.key===null?fe:mn.key)),q=f(De,q,fe),we===null?Qt=De:we.sibling=De,we=De);return e&&re.forEach(function(KM){return n(J,KM)}),Se&&ga(J,fe),Qt}function _e(J,q,rt,St){if(typeof rt=="object"&&rt!==null&&rt.type===G&&rt.key===null&&rt.props.ref===void 0&&(rt=rt.props.children),typeof rt=="object"&&rt!==null){switch(rt.$$typeof){case w:t:{for(var Qt=rt.key;q!==null;){if(q.key===Qt){if(Qt=rt.type,Qt===G){if(q.tag===7){a(J,q.sibling),St=u(q,rt.props.children),ja(St,rt),St.return=J,J=St;break t}}else if(q.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===Tt&&Hs(Qt)===q.type){a(J,q.sibling),St=u(q,rt.props),ja(St,rt),St.return=J,J=St;break t}a(J,q);break}else n(J,q);q=q.sibling}rt.type===G?(St=Ls(rt.props.children,J.mode,St,rt.key),ja(St,rt),St.return=J,J=St):(St=rc(rt.type,rt.key,rt.props,null,J.mode,St),ja(St,rt),St.return=J,J=St)}return v(J);case C:t:{for(Qt=rt.key;q!==null;){if(q.key===Qt)if(q.tag===4&&q.stateNode.containerInfo===rt.containerInfo&&q.stateNode.implementation===rt.implementation){a(J,q.sibling),St=u(q,rt.children||[]),St.return=J,J=St;break t}else{a(J,q);break}else n(J,q);q=q.sibling}St=Nf(rt,J.mode,St),St.return=J,J=St}return v(J);case Tt:return rt=Hs(rt),_e(J,q,rt,St)}if(Dt(rt))return kt(J,q,rt,St);if(lt(rt)){if(Qt=lt(rt),typeof Qt!="function")throw Error(s(150));return rt=Qt.call(rt),ne(J,q,rt,St)}if(typeof rt.then=="function")return _e(J,q,gc(rt),St);if(rt.$$typeof===nt)return _e(J,q,hc(J,rt),St);_c(J,rt)}return typeof rt=="string"&&rt!==""||typeof rt=="number"||typeof rt=="bigint"?(rt=""+rt,q!==null&&q.tag===6?(a(J,q.sibling),St=u(q,rt),St.return=J,J=St):(a(J,q),St=Df(rt,J.mode,St),St.return=J,J=St),v(J)):a(J,q)}return function(J,q,rt,St){try{jo=0;var Qt=_e(J,q,rt,St);return Rr=null,Qt}catch(re){if(re===Ar||re===pc)throw re;var we=Wn(29,re,null,J.mode);return we.lanes=St,we.return=J,we}finally{}}}var Vs=I0(!0),B0=I0(!1),qa=!1;function Gf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Vf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ya(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Wa(e,n,a){var o=e.updateQueue;if(o===null)return null;if(o=o.shared,(Fe&2)!==0){var u=o.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),o.pending=n,n=sc(e),S0(e,null,a),n}return ac(e,o,n,a),sc(e)}function qo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,tt(e,a)}}function kf(e,n){var a=e.updateQueue,o=e.alternate;if(o!==null&&(o=o.updateQueue,a===o)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:o.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:o.shared,callbacks:o.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Xf=!1;function Yo(){if(Xf){var e=br;if(e!==null)throw e}}function Wo(e,n,a,o){Xf=!1;var u=e.updateQueue;qa=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var z=b,$=z.next;z.next=null,v===null?f=$:v.next=$,v=z;var dt=e.alternate;dt!==null&&(dt=dt.updateQueue,b=dt.lastBaseUpdate,b!==v&&(b===null?dt.firstBaseUpdate=$:b.next=$,dt.lastBaseUpdate=z))}if(f!==null){var Et=u.baseState;v=0,dt=$=z=null,b=f;do{var K=b.lane&-536870913,ut=K!==b.lane;if(ut?(Ce&K)===K:(o&K)===K){K!==0&&K===Bs&&(Xf=!0),dt!==null&&(dt=dt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var kt=e,ne=b;K=n;var _e=a;switch(ne.tag){case 1:if(kt=ne.payload,typeof kt=="function"){Et=kt.call(_e,Et,K);break t}Et=kt;break t;case 3:kt.flags=kt.flags&-65537|128;case 0:if(kt=ne.payload,K=typeof kt=="function"?kt.call(_e,Et,K):kt,K==null)break t;Et=O({},Et,K);break t;case 2:qa=!0}}K=b.callback,K!==null&&(e.flags|=64,ut&&(e.flags|=8192),ut=u.callbacks,ut===null?u.callbacks=[K]:ut.push(K))}else ut={lane:K,tag:b.tag,payload:b.payload,callback:b.callback,next:null},dt===null?($=dt=ut,z=Et):dt=dt.next=ut,v|=K;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;ut=b,b=ut.next,ut.next=null,u.lastBaseUpdate=ut,u.shared.pending=null}}while(!0);dt===null&&(z=Et),u.baseState=z,u.firstBaseUpdate=$,u.lastBaseUpdate=dt,f===null&&(u.shared.lanes=0),es|=v,e.lanes=v,e.memoizedState=Et}}function F0(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function H0(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)F0(a[e],n)}var Za=ht(null),vc=ht(0);function G0(e,n){e=Ea,pt(vc,e),pt(Za,n),Ea=e|n.baseLanes}function jf(){pt(vc,Ea),pt(Za,Za.current)}function qf(){Ea=vc.current,ct(Za),ct(vc)}var Nn=ht(null),Fn=null;function Ka(e){var n=e.alternate;pt(Un,Un.current&1),pt(Nn,e),Fn===null&&(n===null||Za.current!==null||n.memoizedState!==null)&&(Fn=e)}function Yf(e){pt(Un,Un.current),pt(Nn,e),Fn===null&&(Fn=e)}function V0(e){e.tag===22?(pt(Un,Un.current),pt(Nn,e),Fn===null&&(Fn=e)):Qa()}function Qa(){pt(Un,Un.current),pt(Nn,Nn.current)}function ri(e){ct(Nn),Fn===e&&(Fn=null),ct(Un)}var Un=ht(0);function Zo(e,n){pt(Nn,Nn.current),pt(Un,n)}function Wf(e){ct(Un),ct(Nn),Fn===e&&(Fn=null)}function yc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||gd(a)||_d(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ya=0,ge=null,qe=null,dn=null,xc=!1,Cr=!1,ks=!1,Sc=0,Ko=0,wr=null,_1=0;function on(){throw Error(s(321))}function Zf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!si(e[a],n[a]))return!1;return!0}function Kf(e,n,a,o,u,f){return ya=f,ge=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Rt.H=e===null||e.memoizedState===null?bg:Ag,ks=!1,f=a(o,u),ks=!1,Cr&&(f=X0(n,a,o,u)),k0(e),f}function k0(e){Rt.H=Cc;var n=qe!==null&&qe.next!==null;if(ya=0,dn=qe=ge=null,xc=!1,Ko=0,wr=null,n)throw Error(s(300));e===null||pn||(e=e.dependencies,e!==null&&fc(e)&&(pn=!0))}function X0(e,n,a,o){ge=e;var u=0;do{if(Cr&&(wr=null),Ko=0,Cr=!1,25<=u)throw Error(s(301));if(u+=1,dn=qe=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Rt.H=b1,f=n(a,o)}while(Cr);return f}function v1(){var e=Rt.H,n=e.useState()[0];return n=typeof n.then=="function"?Qo(n):n,e=e.useState()[0],(qe!==null?qe.memoizedState:null)!==e&&(ge.flags|=1024),n}function Qf(){var e=Sc!==0;return Sc=0,e}function Jf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function $f(e){if(xc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}xc=!1}ya=0,dn=qe=ge=null,Cr=!1,Ko=Sc=0,wr=null}function Xn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?ge.memoizedState=dn=e:dn=dn.next=e,dn}function un(){if(qe===null){var e=ge.alternate;e=e!==null?e.memoizedState:null}else e=qe.next;var n=dn===null?ge.memoizedState:dn.next;if(n!==null)dn=n,qe=e;else{if(e===null)throw ge.alternate===null?Error(s(467)):Error(s(310));qe=e,e={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},dn===null?ge.memoizedState=dn=e:dn=dn.next=e}return dn}function Mc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Qo(e){var n=Ko;return Ko+=1,wr===null&&(wr=[]),e=O0(wr,e,n),n=ge,(dn===null?n.memoizedState:dn.next)===null&&(n=n.alternate,Rt.H=n===null||n.memoizedState===null?bg:Ag),e}function Ec(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Qo(e);if(e.$$typeof===yt)return;if(e.$$typeof===nt)return Dn(e)}throw Error(s(438,String(e)))}function th(e){var n=null,a=ge.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var o=ge.alternate;o!==null&&(o=o.updateQueue,o!==null&&(o=o.memoCache,o!=null&&(n={data:o.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Mc(),ge.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),o=0;o<e;o++)a[o]=he;return n.index++,a}function xa(e,n){return typeof n=="function"?n(e):n}function Tc(e){var n=un();return eh(n,qe,e)}function eh(e,n,a){var o=e.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=a;var u=e.baseQueue,f=o.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}n.baseQueue=u=f,o.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var b=v=null,z=null,$=n,dt=!1;do{var Et=$.lane&-536870913;if(Et!==$.lane?(Ce&Et)===Et:(ya&Et)===Et){var K=$.revertLane;if(K===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),Et===Bs&&(dt=!0);else if((ya&K)===K){$=$.next,K===Bs&&(dt=!0);continue}else Et={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},z===null?(b=z=Et,v=f):z=z.next=Et,ge.lanes|=K,es|=K;Et=$.action,ks&&a(f,Et),f=$.hasEagerState?$.eagerState:a(f,Et)}else K={lane:Et,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},z===null?(b=z=K,v=f):z=z.next=K,ge.lanes|=Et,es|=Et;$=$.next}while($!==null&&$!==n);if(z===null?v=f:z.next=b,!si(f,e.memoizedState)&&(pn=!0,dt&&(a=br,a!==null)))throw a;e.memoizedState=f,e.baseState=v,e.baseQueue=z,o.lastRenderedState=f}return u===null&&(o.lanes=0),[e.memoizedState,o.dispatch]}function nh(e){var n=un(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var o=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do f=e(f,v.action),v=v.next;while(v!==u);si(f,n.memoizedState)||(pn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,o]}function j0(e,n,a){var o=ge,u=un(),f=Se;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!si((qe||u).memoizedState,a);if(v&&(u.memoizedState=a,pn=!0),u=u.queue,sh(W0.bind(null,o,u,e),[e]),e=u.getSnapshot!==n||v||dn!==null&&(dn.memoizedState.tag&1)!==0,Dr(e?9:8,{destroy:void 0},Y0.bind(null,o,u,a,n),null),e){if(o.flags|=2048,Ze===null)throw Error(s(349));f||(ya&127)!==0||q0(o,n,a)}return a}function q0(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=ge.updateQueue,n===null?(n=Mc(),ge.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Y0(e,n,a,o){n.value=a,n.getSnapshot=o,Z0(n)&&K0(e)}function W0(e,n,a){return a(function(){Z0(n)&&K0(e)})}function Z0(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!si(e,a)}catch{return!0}}function K0(e){var n=Us(e,2);n!==null&&Jn(n,e,2)}function ih(e){var n=Xn();if(typeof e=="function"){var a=e;if(e=a(),ks){yn(!0);try{a()}finally{yn(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:e},n}function Q0(e,n,a,o){return e.baseState=a,eh(e,qe,typeof o=="function"?o:xa)}function y1(e,n,a,o,u){if(Rc(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};Rt.T!==null?a(!0):f.isTransition=!1,o(f),a=n.pending,a===null?(f.next=n.pending=f,J0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function J0(e,n){var a=n.action,o=n.payload,u=e.state;if(n.isTransition){var f=Rt.T,v={};v.types=f!==null?f.types:null,Rt.T=v;try{var b=a(u,o),z=Rt.S;z!==null&&z(v,b),$0(e,n,b)}catch($){ah(e,n,$)}finally{f!==null&&v.types!==null&&(f.types=v.types),Rt.T=f}}else try{f=a(u,o),$0(e,n,f)}catch($){ah(e,n,$)}}function $0(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(o){tg(e,n,o)},function(o){return ah(e,n,o)}):tg(e,n,a)}function tg(e,n,a){n.status="fulfilled",n.value=a,eg(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,J0(e,a)))}function ah(e,n,a){var o=e.pending;if(e.pending=null,o!==null){o=o.next;do n.status="rejected",n.reason=a,eg(n),n=n.next;while(n!==o)}e.action=null}function eg(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function ng(e,n){return n}function ig(e,n){if(Se){var a=Ze.formState;if(a!==null){t:{var o=ge;if(Se){if(Qe){e:{for(var u=Qe,f=Si;u.nodeType!==8;){if(!f){u=null;break e}if(u=Ei(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Qe=Ei(u.nextSibling),o=u.data==="F!";break t}}ka(o)}o=!1}o&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ng,lastRenderedState:n},a.queue=o,a=Mg.bind(null,ge,o),o.dispatch=a,o=ih(!1),f=uh.bind(null,ge,!1,o.queue),o=Xn(),u={state:n,dispatch:null,action:e,pending:null},o.queue=u,a=y1.bind(null,ge,u,f,a),u.dispatch=a,o.memoizedState=e,[n,a,!1]}function ag(e){var n=un();return sg(n,qe,e)}function sg(e,n,a){if(n=eh(e,n,ng)[0],e=Tc(xa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var o=Qo(n)}catch(v){throw v===Ar?pc:v}else o=n;n=un();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(ge.flags|=2048,Dr(9,{destroy:void 0},x1.bind(null,u,a),null)),[o,f,e]}function x1(e,n){e.action=n}function rg(e){var n=un(),a=qe;if(a!==null)return sg(n,a,e);un(),n=n.memoizedState,a=un();var o=a.queue.dispatch;return a.memoizedState=e,[n,o,!1]}function Dr(e,n,a,o){return e={tag:e,create:a,deps:o,inst:n,next:null},n=ge.updateQueue,n===null&&(n=Mc(),ge.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(o=a.next,a.next=e,e.next=o,n.lastEffect=e),e}function og(){return un().memoizedState}function bc(e,n,a,o){var u=Xn();ge.flags|=e,u.memoizedState=Dr(1|n,{destroy:void 0},a,o===void 0?null:o)}function Ac(e,n,a,o){var u=un();o=o===void 0?null:o;var f=u.memoizedState.inst;qe!==null&&o!==null&&Zf(o,qe.memoizedState.deps)?u.memoizedState=Dr(n,f,a,o):(ge.flags|=e,u.memoizedState=Dr(1|n,f,a,o))}function lg(e,n){bc(8390656,8,e,n)}function sh(e,n){Ac(2048,8,e,n)}function S1(e){ge.flags|=4;var n=ge.updateQueue;if(n===null)n=Mc(),ge.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function cg(e){var n=un().memoizedState;return S1({ref:n,nextImpl:e}),function(){if((Fe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function ug(e,n){return Ac(4,2,e,n)}function fg(e,n){return Ac(4,4,e,n)}function hg(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function dg(e,n,a){a=a!=null?a.concat([e]):null,Ac(4,4,hg.bind(null,n,e),a)}function rh(){}function pg(e,n){var a=un();n=n===void 0?null:n;var o=a.memoizedState;return n!==null&&Zf(n,o[1])?o[0]:(a.memoizedState=[e,n],e)}function mg(e,n){var a=un();n=n===void 0?null:n;var o=a.memoizedState;if(n!==null&&Zf(n,o[1]))return o[0];if(o=e(),ks){yn(!0);try{e()}finally{yn(!1)}}return a.memoizedState=[o,n],o}function oh(e,n,a){return a===void 0||(ya&1073741824)!==0&&(Ce&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=b_(),ge.lanes|=e,es|=e,a)}function gg(e,n,a,o){return si(a,n)?a:Za.current!==null?(e=oh(e,a,o),si(e,n)||(pn=!0),e):(ya&106)===0||(ya&1073741824)!==0&&(Ce&261930)===0?(pn=!0,e.memoizedState=a):(e=b_(),ge.lanes|=e,es|=e,n)}function _g(e,n,a,o,u){var f=Vt.p;Vt.p=f!==0&&8>f?f:8;var v=Rt.T,b={};b.types=v!==null?v.types:null,Rt.T=b,uh(e,!1,n,a);try{var z=u(),$=Rt.S;if($!==null&&$(b,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var dt=g1(z,o);Jo(e,n,dt,ui(e))}else Jo(e,n,o,ui(e))}catch(Et){Jo(e,n,{then:function(){},status:"rejected",reason:Et},ui())}finally{Vt.p=f,v!==null&&b.types!==null&&(v.types=b.types),Rt.T=v}}function M1(){}function lh(e,n,a,o){if(e.tag!==5)throw Error(s(476));var u=vg(e).queue;_g(e,u,n,B,a===null?M1:function(){return yg(e),a(o)})}function vg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:B,baseState:B,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:B},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function yg(e){var n=vg(e);n.next===null&&(n=e.alternate.memoizedState),Jo(e,n.next.queue,{},ui())}function ch(){return Dn(Zr)}function xg(){return un().memoizedState}function Sg(){return un().memoizedState}function E1(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=ui();e=Ya(a);var o=Wa(n,e,a);o!==null&&(Jn(o,n,a),qo(o,n,a)),n={cache:If()},e.payload=n;return}n=n.return}}function T1(e,n,a){var o=ui();a={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Rc(e)?Eg(n,a):(a=Cf(e,n,a,o),a!==null&&(Jn(a,e,o),Tg(a,n,o)))}function Mg(e,n,a){var o=ui();Jo(e,n,a,o)}function Jo(e,n,a,o){var u={lane:o,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Rc(e))Eg(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,b=f(v,a);if(u.hasEagerState=!0,u.eagerState=b,si(b,v))return ac(e,n,u,0),Ze===null&&ic(),!1}catch{}finally{}if(a=Cf(e,n,u,o),a!==null)return Jn(a,e,o),Tg(a,n,o),!0}return!1}function uh(e,n,a,o){if(o={lane:2,revertLane:td(),gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},Rc(e)){if(n)throw Error(s(479))}else n=Cf(e,a,o,2),n!==null&&Jn(n,e,2)}function Rc(e){var n=e.alternate;return e===ge||n!==null&&n===ge}function Eg(e,n){Cr=xc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Tg(e,n,a){if((a&4194048)!==0){var o=n.lanes;o&=e.pendingLanes,a|=o,n.lanes=a,tt(e,a)}}var Cc={readContext:Dn,use:Ec,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useLayoutEffect:on,useInsertionEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useSyncExternalStore:on,useId:on,useHostTransitionStatus:on,useFormState:on,useActionState:on,useOptimistic:on,useMemoCache:on,useCacheRefresh:on,useEffectEvent:on},bg={readContext:Dn,use:Ec,useCallback:function(e,n){return Xn().memoizedState=[e,n===void 0?null:n],e},useContext:Dn,useEffect:lg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,bc(4194308,4,hg.bind(null,n,e),a)},useLayoutEffect:function(e,n){return bc(4194308,4,e,n)},useInsertionEffect:function(e,n){bc(4,2,e,n)},useMemo:function(e,n){var a=Xn();n=n===void 0?null:n;var o=e();if(ks){yn(!0);try{e()}finally{yn(!1)}}return a.memoizedState=[o,n],o},useReducer:function(e,n,a){var o=Xn();if(a!==void 0){var u=a(n);if(ks){yn(!0);try{a(n)}finally{yn(!1)}}}else u=n;return o.memoizedState=o.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},o.queue=e,e=e.dispatch=T1.bind(null,ge,e),[o.memoizedState,e]},useRef:function(e){var n=Xn();return e={current:e},n.memoizedState=e},useState:function(e){e=ih(e);var n=e.queue,a=Mg.bind(null,ge,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:rh,useDeferredValue:function(e,n){var a=Xn();return oh(a,e,n)},useTransition:function(){var e=ih(!1);return e=_g.bind(null,ge,e.queue,!0,!1),Xn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var o=ge,u=Xn();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ze===null)throw Error(s(349));(Ce&127)!==0||q0(o,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,lg(W0.bind(null,o,f,e),[e]),o.flags|=2048,Dr(9,{destroy:void 0},Y0.bind(null,o,f,a,n),null),a},useId:function(){var e=Xn(),n=Ze.identifierPrefix;if(Se){var a=Wi,o=Yi;a=(o&~(1<<32-In(o)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Sc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=_1++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:ch,useFormState:ig,useActionState:ig,useOptimistic:function(e){var n=Xn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=uh.bind(null,ge,!0,a),a.dispatch=n,[e,n]},useMemoCache:th,useCacheRefresh:function(){return Xn().memoizedState=E1.bind(null,ge)},useEffectEvent:function(e){var n=Xn(),a={impl:e};return n.memoizedState=a,function(){if((Fe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Ag={readContext:Dn,use:Ec,useCallback:pg,useContext:Dn,useEffect:sh,useImperativeHandle:dg,useInsertionEffect:ug,useLayoutEffect:fg,useMemo:mg,useReducer:Tc,useRef:og,useState:function(){return Tc(xa)},useDebugValue:rh,useDeferredValue:function(e,n){var a=un();return gg(a,qe.memoizedState,e,n)},useTransition:function(){var e=Tc(xa)[0],n=un().memoizedState;return[typeof e=="boolean"?e:Qo(e),n]},useSyncExternalStore:j0,useId:xg,useHostTransitionStatus:ch,useFormState:ag,useActionState:ag,useOptimistic:function(e,n){var a=un();return Q0(a,qe,e,n)},useMemoCache:th,useCacheRefresh:Sg,useEffectEvent:cg},b1={readContext:Dn,use:Ec,useCallback:pg,useContext:Dn,useEffect:sh,useImperativeHandle:dg,useInsertionEffect:ug,useLayoutEffect:fg,useMemo:mg,useReducer:nh,useRef:og,useState:function(){return nh(xa)},useDebugValue:rh,useDeferredValue:function(e,n){var a=un();return qe===null?oh(a,e,n):gg(a,qe.memoizedState,e,n)},useTransition:function(){var e=nh(xa)[0],n=un().memoizedState;return[typeof e=="boolean"?e:Qo(e),n]},useSyncExternalStore:j0,useId:xg,useHostTransitionStatus:ch,useFormState:rg,useActionState:rg,useOptimistic:function(e,n){var a=un();return qe!==null?Q0(a,qe,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:th,useCacheRefresh:Sg,useEffectEvent:cg};function fh(e,n,a,o){n=e.memoizedState,a=a(o,n),a=a==null?n:O({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var hh={enqueueSetState:function(e,n,a){e=e._reactInternals;var o=ui(),u=Ya(o);u.payload=n,a!=null&&(u.callback=a),n=Wa(e,u,o),n!==null&&(Jn(n,e,o),qo(n,e,o))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var o=ui(),u=Ya(o);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Wa(e,u,o),n!==null&&(Jn(n,e,o),qo(n,e,o))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=ui(),o=Ya(a);o.tag=2,n!=null&&(o.callback=n),n=Wa(e,o,a),n!==null&&(Jn(n,e,a),qo(n,e,a))}};function Rg(e,n,a,o,u,f,v){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(o,f,v):n.prototype&&n.prototype.isPureReactComponent?!Bo(a,o)||!Bo(u,f):!0}function Cg(e,n,a,o){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,o),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,o),n.state!==e&&hh.enqueueReplaceState(n,n.state,null)}function Xs(e,n){var a=n;if("ref"in n){a={};for(var o in n)o!=="ref"&&(a[o]=n[o])}if(e=e.defaultProps){a===n&&(a=O({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function wg(e){nc(e)}function Dg(e){console.error(e)}function Ng(e){nc(e)}function wc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(o){setTimeout(function(){throw o})}}function Ug(e,n,a){try{var o=e.onCaughtError;o(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function dh(e,n,a){return a=Ya(a),a.tag=3,a.payload={element:null},a.callback=function(){wc(e,n)},a}function Lg(e){return e=Ya(e),e.tag=3,e}function Og(e,n,a,o){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=o.value;e.payload=function(){return u(f)},e.callback=function(){Ug(n,a,o)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(e.callback=function(){Ug(n,a,o),typeof u!="function"&&(ns===null?ns=new Set([this]):ns.add(this));var b=o.stack;this.componentDidCatch(o.value,{componentStack:b!==null?b:""})})}function A1(e,n,a,o,u){if(a.flags|=32768,o!==null&&typeof o=="object"&&typeof o.then=="function"){if(n=a.alternate,n!==null&&zs(n,a,u,!0),a=Nn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Fn===null?Kc():a.alternate===null&&ln===0&&(ln=3),a.flags&=-257,a.flags|=65536,a.lanes=u,o===mc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([o]):n.add(o),Qh(e,o,u)),!1;case 22:return a.flags|=65536,o===mc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([o])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([o]):a.add(o)),Qh(e,o,u)),!1}throw Error(s(435,a.tag))}return Qh(e,o,u),Kc(),!1}if(Se)return n=Nn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,o!==Lf&&(e=Error(s(422),{cause:o}),Go(vi(e,a)))):(o!==Lf&&(n=Error(s(423),{cause:o}),Go(vi(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,o=vi(o,a),u=dh(e.stateNode,o,u),kf(e,u),ln!==4&&(ln=2)),!1;var f=Error(s(520),{cause:o});if(f=vi(f,a),rl===null?rl=[f]:rl.push(f),ln!==4&&(ln=2),n===null)return!0;o=vi(o,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=dh(a.stateNode,o,e),kf(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ns===null||!ns.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Lg(u),Og(u,e,a,o),kf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ph=Error(s(461)),pn=!1;function Sn(e,n,a,o){n.child=e===null?B0(n,null,a,o):Vs(n,e.child,a,o)}function Pg(e,n,a,o,u){a=a.render;var f=n.ref;if("ref"in o){var v={};for(var b in o)b!=="ref"&&(v[b]=o[b])}else v=o;return Is(n),o=Kf(e,n,a,v,f,u),b=Qf(),e!==null&&!pn?(Jf(e,n,u),Sa(e,n,u)):(Se&&b&&lc(n),n.flags|=1,Sn(e,n,o,u),n.child)}function zg(e,n,a,o,u){if(e===null){var f=a.type;return typeof f=="function"&&!wf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Ig(e,n,f,o,u)):(e=rc(a.type,null,o,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Mh(e,u)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:Bo,a(v,o)&&e.ref===n.ref)return Sa(e,n,u)}return n.flags|=1,e=ma(f,o),e.ref=n.ref,e.return=n,n.child=e}function Ig(e,n,a,o,u){if(e!==null){var f=e.memoizedProps;if(Bo(f,o)&&e.ref===n.ref)if(pn=!1,n.pendingProps=o=f,Mh(e,u))(e.flags&131072)!==0&&(pn=!0);else return n.lanes=e.lanes,Sa(e,n,u)}return mh(e,n,a,o,u)}function Bg(e,n,a,o){var u=o.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),o.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(o=n.child=e.child,u=0;o!==null;)u=u|o.lanes|o.childLanes,o=o.sibling;o=u&~f}else o=0,n.child=null;return Fg(e,n,f,a,o)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&dc(n,f!==null?f.cachePool:null),f!==null?G0(n,f):jf(),V0(n);else return o=n.lanes=536870912,Fg(e,n,f!==null?f.baseLanes|a:a,a,o)}else f!==null?(dc(n,f.cachePool),G0(n,f),Qa(),n.memoizedState=null):(e!==null&&dc(n,null),jf(),Qa());return Sn(e,n,u,a),n.child}function $o(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Fg(e,n,a,o,u){var f=Ff();return f=f===null?null:{parent:hn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&dc(n,null),jf(),V0(n),e!==null&&zs(e,n,o,!0),n.childLanes=u,null}function Dc(e,n){return n=Nc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Hg(e,n,a){return Vs(n,e.child,null,a),e=Dc(n,n.pendingProps),e.flags|=2,ri(n),n.memoizedState=null,e}function R1(e,n,a){var o=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Se){if(o.mode==="hidden")return e=Dc(n,o),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},$o(null,e);if(Yf(n),(e=Qe)?(e=hv(e,Si),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ga!==null?{id:Yi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},a=E0(e),a.return=n,n.child=a,bn=n,Qe=null)):e=null,e===null)throw ka(n);return n.lanes=536870912,null}return Dc(n,o)}var f=e.memoizedState;if(f!==null){var v=f.dehydrated;if(Yf(n),u)if(n.flags&256)n.flags&=-257,n=Hg(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(pn||zs(e,n,a,!1),u=(a&e.childLanes)!==0,pn||u){if(Za.current===null){if(o=Ze,o!==null&&(v=_t(o,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,Us(e,v),Jn(o,e,v),ph;Kc()}n=Hg(e,n,a)}else e=f.treeContext,Qe=Ei(v.nextSibling),bn=n,Se=!0,Va=null,Si=!1,e!==null&&A0(n,e),n=Dc(n,o),n.flags|=134221824;return n}return e=ma(e.child,{mode:o.mode,children:o.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Nr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function mh(e,n,a,o,u){return Is(n),a=Kf(e,n,a,o,void 0,u),o=Qf(),e!==null&&!pn?(Jf(e,n,u),Sa(e,n,u)):(Se&&o&&lc(n),n.flags|=1,Sn(e,n,a,u),n.child)}function Gg(e,n,a,o,u,f){return Is(n),n.updateQueue=null,a=X0(n,o,a,u),k0(e),o=Qf(),e!==null&&!pn?(Jf(e,n,f),Sa(e,n,f)):(Se&&o&&lc(n),n.flags|=1,Sn(e,n,a,f),n.child)}function Vg(e,n,a,o,u){if(Is(n),n.stateNode===null){var f=Sr,v=a.contextType;typeof v=="object"&&v!==null&&(f=Dn(v)),f=new a(o,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=hh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=o,f.state=n.memoizedState,f.refs={},Gf(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?Dn(v):Sr,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(fh(n,a,v,o),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&hh.enqueueReplaceState(f,f.state,null),Wo(n,o,f,u),Yo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!0}else if(e===null){f=n.stateNode;var b=n.memoizedProps,z=Xs(a,b);f.props=z;var $=f.context,dt=a.contextType;v=Sr,typeof dt=="object"&&dt!==null&&(v=Dn(dt));var Et=a.getDerivedStateFromProps;dt=typeof Et=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,dt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||$!==v)&&Cg(n,f,o,v),qa=!1;var K=n.memoizedState;f.state=K,Wo(n,o,f,u),Yo(),$=n.memoizedState,b||K!==$||qa?(typeof Et=="function"&&(fh(n,a,Et,o),$=n.memoizedState),(z=qa||Rg(n,a,z,o,K,$,v))?(dt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=o,n.memoizedState=$),f.props=o,f.state=$,f.context=v,o=z):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),o=!1)}else{f=n.stateNode,Vf(e,n),v=n.memoizedProps,dt=Xs(a,v),f.props=dt,Et=n.pendingProps,K=f.context,$=a.contextType,z=Sr,typeof $=="object"&&$!==null&&(z=Dn($)),b=a.getDerivedStateFromProps,($=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==Et||K!==z)&&Cg(n,f,o,z),qa=!1,K=n.memoizedState,f.state=K,Wo(n,o,f,u),Yo();var ut=n.memoizedState;v!==Et||K!==ut||qa||e!==null&&e.dependencies!==null&&fc(e.dependencies)?(typeof b=="function"&&(fh(n,a,b,o),ut=n.memoizedState),(dt=qa||Rg(n,a,dt,o,K,ut,z)||e!==null&&e.dependencies!==null&&fc(e.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(o,ut,z),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(o,ut,z)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===e.memoizedProps&&K===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&K===e.memoizedState||(n.flags|=1024),n.memoizedProps=o,n.memoizedState=ut),f.props=o,f.state=ut,f.context=z,o=dt):(typeof f.componentDidUpdate!="function"||v===e.memoizedProps&&K===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&K===e.memoizedState||(n.flags|=1024),o=!1)}return f=o,Nr(e,n),o=(n.flags&128)!==0,f||o?(f=n.stateNode,a=o&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&o?(n.child=Vs(n,e.child,null,u),n.child=Vs(n,null,a,u)):Sn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Sa(e,n,u),e}function kg(e,n,a,o){return Os(),n.flags|=256,Sn(e,n,a,o),n.child}var gh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _h(e){return{baseLanes:e,cachePool:U0()}}function vh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=ci),e}function Xg(e,n,a){var o=n.pendingProps,u=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=e!==null&&e.memoizedState===null?!1:(Un.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,e===null){if(Se){if(u?Ka(n):Qa(),(e=Qe)?(e=hv(e,Si),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ga!==null?{id:Yi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},a=E0(e),a.return=n,n.child=a,bn=n,Qe=null)):e=null,e===null)throw ka(n);return _d(e)?n.lanes=32:n.lanes=536870912,null}return f=o.children,o=o.fallback,u?(Qa(),u=n.mode,f=Nc({mode:"hidden",children:f},u),o=Ls(o,u,a,null),f.return=n,o.return=n,f.sibling=o,n.child=f,o=n.child,o.memoizedState=_h(a),o.childLanes=vh(e,v,a),n.memoizedState=gh,$o(null,o)):(Ka(n),yh(n,f))}var b=e.memoizedState;if(b!==null){var z=b.dehydrated;if(z!==null)return C1(e,n,f,v,o,z,b,a)}return u?(Qa(),u=o.fallback,f=n.mode,b=e.child,z=b.sibling,o=ma(b,{mode:"hidden",children:o.children}),o.subtreeFlags=b.subtreeFlags&1206910976,z!==null?u=ma(z,u):(u=Ls(u,f,a,null),u.flags|=2),u.return=n,o.return=n,o.sibling=u,n.child=o,$o(null,o),o=n.child,u=e.child.memoizedState,u===null?u=_h(a):(f=u.cachePool,f!==null?(b=hn._currentValue,f=f.parent!==b?{parent:b,pool:b}:f):f=U0(),u={baseLanes:u.baseLanes|a,cachePool:f}),o.memoizedState=u,o.childLanes=vh(e,v,a),n.memoizedState=gh,$o(e.child,o)):(Ka(n),a=e.child,e=a.sibling,a=ma(a,{mode:"visible",children:o.children}),a.return=n,a.sibling=null,e!==null&&(v=n.deletions,v===null?(n.deletions=[e],n.flags|=16):v.push(e)),n.child=a,n.memoizedState=null,a)}function yh(e,n){return n=Nc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Nc(e,n){return e=Wn(22,e,null,n),e.lanes=0,e}function Uc(e,n,a){return Vs(n,e.child,null,a),e=yh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function C1(e,n,a,o,u,f,v,b){if(a)return n.flags&256?(Ka(n),n.flags&=-257,Uc(e,n,b)):n.memoizedState!==null?(Qa(),n.child=e.child,n.flags|=128,null):(Qa(),f=u.fallback,v=n.mode,u=Nc({mode:"visible",children:u.children},v),f=Ls(f,v,b,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Vs(n,e.child,null,b),u=n.child,u.memoizedState=_h(b),u.childLanes=vh(e,o,b),n.memoizedState=gh,$o(null,u));if(Ka(n),_d(f)){if(o=f.nextSibling&&f.nextSibling.dataset,o)var z=o.dgst;return o=z,o!==""&&(u=Error(s(419)),u.stack="",u.digest=o,Go({value:u,source:null,stack:null})),Uc(e,n,b)}if(pn||zs(e,n,b,!1),o=(b&e.childLanes)!==0,pn||o){if(Za.current!==null)return Uc(e,n,b);if(o=Ze,o!==null&&(u=_t(o,b),u!==0&&u!==v.retryLane))throw v.retryLane=u,Us(e,u),Jn(o,e,u),ph;return gd(f)||Kc(),Uc(e,n,b)}return gd(f)?(n.flags|=192,n.child=e.child,null):(e=v.treeContext,Qe=Ei(f.nextSibling),bn=n,Se=!0,Va=null,Si=!1,e!==null&&A0(n,e),n=yh(n,u.children),n.flags|=134221824,n)}function jg(e,n,a){e.lanes|=n;var o=e.alternate;o!==null&&(o.lanes|=n),uc(e.return,n,a)}function qg(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&yc(a)===null&&(n=e),e=e.sibling}return n}function Lc(e,n,a,o,u,f){var v=e.memoizedState;v===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:o,tail:a,tailMode:u,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=o,v.tail=a,v.tailMode=u,v.treeForkCount=f)}function xh(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Sh(e,n,a){var o=n.pendingProps,u=o.revealOrder,f=o.tail;o=o.children;var v=Un.current;if(n.flags&128)return Zo(n,v),null;var b=(v&2)!==0;if(b?(v=v&1|2,n.flags|=128):v&=1,Zo(n,v),u==="backwards"&&e!==null?(xh(e),Sn(e,n,o,a),xh(e)):Sn(e,n,o,a),o=Se?Ho:0,!b&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&jg(e,a,n);else if(e.tag===19)jg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":a=qg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,xh(n)),Lc(n,!0,u,null,f,o);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&yc(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}Lc(n,!0,a,null,f,o);break;case"together":Lc(n,!1,null,null,void 0,o);break;case"independent":n.memoizedState=null;break;default:a=qg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Lc(n,!1,u,a,f,o)}return n.child}function Yg(e,n,a){var o=n.pendingProps;return Xa(n,n.type,o.value),Sn(e,n,o.children,a),n.child}function Sa(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),es|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(zs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=ma(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=ma(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Mh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&fc(e)))}function w1(e,n,a){switch(n.tag){case 3:U(n,n.stateNode.containerInfo),Xa(n,hn,e.memoizedState.cache),Os();break;case 27:case 5:et(n);break;case 4:U(n,n.stateNode.containerInfo);break;case 10:Xa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Yf(n),null;break;case 13:var o=n.memoizedState;if(o!==null){if(o.dehydrated!==null)return Ka(n),n.flags|=128,null;o=zs(e,n,a,!1);var u=n.child.childLanes;return o||(a&u)!==0?Xg(e,n,a):(Ka(n),e=Sa(e,n,a),e!==null?e.sibling:null)}Ka(n);break;case 19:if(n.flags&128)return Sh(e,n,a);if(u=(e.flags&128)!==0,o=(a&n.childLanes)!==0,o||(zs(e,n,a,!1),o=(a&n.childLanes)!==0),u){if(o)return Sh(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Zo(n,Un.current),o)break;return null;case 22:return n.lanes=0,Bg(e,n,a,n.pendingProps);case 24:Xa(n,hn,e.memoizedState.cache)}return Sa(e,n,a)}function Wg(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)pn=!0;else{if(!Mh(e,a)&&(n.flags&128)===0)return pn=!1,w1(e,n,a);pn=(e.flags&131072)!==0}else pn=!1,Se&&(n.flags&1048576)!==0&&b0(n,Ho,n.index);switch(n.lanes=0,n.tag){case 16:t:{var o=n.pendingProps;if(e=Hs(n.elementType),n.type=e,typeof e=="function")wf(e)?(o=Xs(e,o),n.tag=1,n=Vg(null,n,e,o,a)):(n.tag=0,n=mh(null,n,e,o,a));else{if(e!=null){var u=e.$$typeof;if(u===X){n.tag=11,n=Pg(null,n,e,o,a);break t}else if(u===mt){n.tag=14,n=zg(null,n,e,o,a);break t}else if(u===nt){n.tag=10,n.type=e,n=Yg(null,n,a);break t}}throw n=Ot(e)||e,Error(s(306,n,""))}}return n;case 0:return mh(e,n,n.type,n.pendingProps,a);case 1:return o=n.type,u=Xs(o,n.pendingProps),Vg(e,n,o,u,a);case 3:t:{if(U(n,n.stateNode.containerInfo),e===null)throw Error(s(387));o=n.pendingProps;var f=n.memoizedState;u=f.element,Vf(e,n),Wo(n,o,null,a);var v=n.memoizedState;if(o=v.cache,Xa(n,hn,o),o!==f.cache&&zf(n,[hn],a,!0),Yo(),o=v.element,f.isDehydrated)if(f={element:o,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=kg(e,n,o,a);break t}else if(o!==u){u=vi(Error(s(424)),n),Go(u),n=kg(e,n,o,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Qe=Ei(e.firstChild),bn=n,Se=!0,Va=null,Si=!0,a=B0(n,null,o,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Os(),o===u){n=Sa(e,n,a);break t}Sn(e,n,o,a)}n=n.child}return n;case 26:return Nr(e,n),e===null?(a=yv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=J_(n.type,n.pendingProps,Nt.current,n)):n.memoizedState=yv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return et(n),e===null&&Se&&(o=n.stateNode=mv(n.type,n.pendingProps,Nt.current),bn=n,Si=!0,u=Qe,ss(n.type)?(vd=u,Qe=Ei(o.firstChild)):Qe=u),Sn(e,n,n.pendingProps.children,a),Nr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Se&&((u=o=Qe)&&(o=EM(o,n.type,n.pendingProps,Si),o!==null?(n.stateNode=o,bn=n,Qe=Ei(o.firstChild),Si=!1,u=!0):u=!1),u||ka(n)),et(n),u=n.type,f=n.pendingProps,v=e!==null?e.memoizedProps:null,o=f.children,cd(u,f)?o=null:v!==null&&cd(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=Kf(e,n,v1,null,null,a),Zr._currentValue=u),Nr(e,n),Sn(e,n,o,a),n.child;case 6:return e===null&&Se&&((e=a=Qe)&&(a=TM(a,n.pendingProps,Si),a!==null?(n.stateNode=a,bn=n,Qe=null,e=!0):e=!1),e||ka(n)),null;case 13:return Xg(e,n,a);case 4:return U(n,n.stateNode.containerInfo),o=n.pendingProps,e===null?n.child=Vs(n,null,o,a):Sn(e,n,o,a),n.child;case 11:return Pg(e,n,n.type,n.pendingProps,a);case 7:return o=n.pendingProps,Nr(e,n),Sn(e,n,o,a),n.child;case 8:return Sn(e,n,n.pendingProps.children,a),n.child;case 12:return Sn(e,n,n.pendingProps.children,a),n.child;case 10:return Yg(e,n,a);case 9:return u=n.type._context,o=n.pendingProps.children,Is(n),u=Dn(u),o=o(u),n.flags|=1,Sn(e,n,o,a),n.child;case 14:return zg(e,n,n.type,n.pendingProps,a);case 15:return Ig(e,n,n.type,n.pendingProps,a);case 19:return Sh(e,n,a);case 31:return R1(e,n,a);case 22:return Bg(e,n,a,n.pendingProps);case 24:return Is(n),o=Dn(hn),e===null?(u=Ff(),u===null&&(u=Ze,f=If(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:o,cache:u},Gf(n),Xa(n,hn,u)):((e.lanes&a)!==0&&(Vf(e,n),Wo(n,null,null,a),Yo()),u=e.memoizedState,f=n.memoizedState,u.parent!==o?(u={parent:o,cache:o},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Xa(n,hn,o)):(o=f.cache,Xa(n,hn,o),o!==u.cache&&zf(n,[hn],a,!0))),Sn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),o=n.pendingProps,o.name!=null&&o.name!=="auto"?n.flags|=e===null?18882560:18874368:Se&&lc(n),e!==null&&e.memoizedProps.name!==o.name?n.flags|=4194816:Nr(e,n),Sn(e,n,o.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ma(e){e.flags|=4}function Eh(e,n,a,o,u){var f;if((f=(e.mode&32)!==0)&&(f=a===null?Ev(n,o):Ev(n,o)&&(o.src!==a.src||o.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(w_())e.flags|=8192;else throw Gs=mc,Hf}else e.flags&=-16777217}function Zg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Tv(n))if(w_())e.flags|=8192;else throw Gs=mc,Hf}function Oc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?ql():536870912,e.lanes|=n,zr|=n)}function tl(e,n){if(!Se)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,o=null;a!==null;)a.alternate!==null&&(o=a),a=a.sibling;o===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:o.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function Je(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,o=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags&1206910976,o|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,o|=u.subtreeFlags,o|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=o,e.childLanes=a,n}function D1(e,n,a){var o=n.pendingProps;switch(Uf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,o=null,e!==null&&(o=e.memoizedState.cache),n.memoizedState.cache!==o&&(n.flags|=2048),va(hn),T(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Tr(n)?Ma(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Of())),Je(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Ma(n),f!==null?(Je(n),Zg(n,f)):(Je(n),Eh(n,u,null,o,a))):f?f!==e.memoizedState?(Ma(n),Je(n),Zg(n,f)):(Je(n),n.flags&=-16777217):(e=e.memoizedProps,e!==o&&Ma(n),Je(n),Eh(n,u,e,o,a)),null;case 27:if(gt(n),a=Nt.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Ma(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}e=Mt.current,Tr(n)?R0(n):(e=mv(u,o,a),n.stateNode=e,Ma(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(gt(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==o&&Ma(n);else{if(!o){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}if(f=Mt.current,Tr(n))R0(n);else{var v=fl(Nt.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof o.is=="string"?v.createElement("select",{is:o.is}):v.createElement("select"),o.multiple?f.multiple=!0:o.size&&(f.size=o.size);break;default:f=typeof o.is=="string"?v.createElement(u,{is:o.is}):v.createElement(u)}}f[Ft]=n,f[ee]=o;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(On(f,u,o),u){case"button":case"input":case"select":case"textarea":o=!!o.autoFocus;break t;case"img":o=!0;break t;default:o=!1}o&&Ma(n)}}return Je(n),n.subtreeFlags&=-33554433,Eh(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==o&&Ma(n);else{if(typeof o!="string"&&n.stateNode===null)throw Error(s(166));if(e=Nt.current,Tr(n)){if(e=n.stateNode,a=n.memoizedProps,o=null,u=bn,u!==null)switch(u.tag){case 27:case 5:o=u.memoizedProps}e[Ft]=n,e=!!(e.nodeValue===a||o!==null&&o.suppressHydrationWarning===!0||W_(e.nodeValue,a)),e||ka(n,!0)}else e=fl(e).createTextNode(o),e[Ft]=n,n.stateNode=e}return Je(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(o=Tr(n),a!==null){if(e===null){if(!o)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Ft]=n}else Os(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),e=!1}else a=Of(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(ri(n),n):(ri(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Je(n),null;case 13:if(o=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Tr(n),o!==null&&o.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Ft]=n}else Os(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),u=!1}else u=Of(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ri(n),n):(ri(n),null)}return ri(n),(n.flags&128)!==0?(n.lanes=a,n):(a=o!==null,e=e!==null&&e.memoizedState!==null,a&&(o=n.child,u=null,o.alternate!==null&&o.alternate.memoizedState!==null&&o.alternate.memoizedState.cachePool!==null&&(u=o.alternate.memoizedState.cachePool.pool),f=null,o.memoizedState!==null&&o.memoizedState.cachePool!==null&&(f=o.memoizedState.cachePool.pool),f!==u&&(o.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Oc(n,n.updateQueue),Je(n),null);case 4:return T(),e===null&&ad(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return va(n.type),Je(n),null;case 19:if(Wf(n),o=n.memoizedState,o===null)return Je(n),null;if(u=(n.flags&128)!==0,f=o.rendering,f===null)if(u)tl(o,!1);else{if(ln!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=yc(e),f!==null){for(n.flags|=128,tl(o,!1),e=f.updateQueue,n.updateQueue=e,Oc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)M0(a,e),a=a.sibling;return Zo(n,Un.current&1|2),Se&&ga(n,o.treeForkCount),n.child}e=e.sibling}o.tail!==null&&Y()>qc&&(n.flags|=128,u=!0,tl(o,!1),n.lanes=4194304)}else{if(!u)if(e=yc(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Oc(n,e),tl(o,!0),o.tail===null&&o.tailMode!=="collapsed"&&o.tailMode!=="visible"&&!f.alternate&&!Se)return Je(n),null}else 2*Y()-o.renderingStartTime>qc&&a!==536870912&&(n.flags|=128,u=!0,tl(o,!1),n.lanes=4194304);o.isBackwards?(f.sibling=n.child,n.child=f):(e=o.last,e!==null?e.sibling=f:n.child=f,o.last=f)}if(o.tail!==null){e=o.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Y(),e.sibling=null,f=Un.current,f=u?f&1|2:f&1,o.tailMode==="visible"||o.tailMode==="collapsed"||!a||Se?Zo(n,f):(a=f,pt(Nn,n),pt(Un,a),Fn===null&&(Fn=n)),Se&&ga(n,o.treeForkCount),e}return Je(n),null;case 22:case 23:return ri(n),qf(),o=n.memoizedState!==null,e!==null?e.memoizedState!==null!==o&&(n.flags|=8192):o&&(n.flags|=8192),o?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Oc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==a&&(n.flags|=2048),e!==null&&ct(Fs),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),va(hn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(s(156,n.tag))}function N1(e,n){switch(Uf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return va(hn),T(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return gt(n),null;case 31:if(n.memoizedState!==null){if(ri(n),n.alternate===null)throw Error(s(340));Os()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(ri(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Os()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Wf(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return T(),null;case 10:return va(n.type),null;case 22:case 23:return ri(n),qf(),e!==null&&ct(Fs),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return va(hn),null;case 25:return null;default:return null}}function Kg(e,n){switch(Uf(n),n.tag){case 3:va(hn),T();break;case 26:case 27:case 5:gt(n);break;case 4:T();break;case 31:n.memoizedState!==null&&ri(n);break;case 13:ri(n);break;case 19:Wf(n);break;case 10:va(n.type);break;case 22:case 23:ri(n),qf(),e!==null&&ct(Fs);break;case 24:va(hn)}}function el(e,n){try{var a=n.updateQueue,o=a!==null?a.lastEffect:null;if(o!==null){var u=o.next;a=u;do{if((a.tag&e)===e){o=void 0;var f=a.create,v=a.inst;o=f(),v.destroy=o}a=a.next}while(a!==u)}}catch(b){ke(n,n.return,b)}}function Ja(e,n,a){try{var o=n.updateQueue,u=o!==null?o.lastEffect:null;if(u!==null){var f=u.next;o=f;do{if((o.tag&e)===e){var v=o.inst,b=v.destroy;if(b!==void 0){v.destroy=void 0,u=n;var z=a,$=b;try{$()}catch(dt){ke(u,z,dt)}}}o=o.next}while(o!==f)}}catch(dt){ke(n,n.return,dt)}}function Qg(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{H0(n,a)}catch(o){ke(e,e.return,o)}}}function Jg(e,n,a){a.props=Xs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(o){ke(e,n,o)}}function Zi(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var o=e.stateNode;break;case 30:var u=e.stateNode,f=da(e.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=sv(f)),o=u.ref;break;case 7:if(e.stateNode===null){var v=new fi(e);g(e.child,!1,SM,v,void 0,void 0),e.stateNode=v}o=e.stateNode;break;default:o=e.stateNode}typeof a=="function"?e.refCleanup=a(o):a.current=o}}catch(b){ke(e,n,b)}}function Ln(e,n){var a=e.ref,o=e.refCleanup;if(a!==null)if(typeof o=="function")try{o()}catch(u){ke(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ke(e,n,u)}else a.current=null}function Pc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)fv(e.stateNode,n[a])}function $g(e){for(var n=e.return;n!==null&&(bh(n)&&fv(e.stateNode,n.stateNode),!Th(n));)n=n.return}function nl(e){for(var n=e.return;n!==null&&(bh(n)&&MM(e.stateNode,n.stateNode),!Th(n));)n=n.return}function Th(e){return e.tag===5||e.tag===3||e.tag===27}function bh(e){return e&&e.tag===7&&e.stateNode!==null}function Ah(e){var n=e.type,a=e.memoizedProps,o=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&o.focus();break t;case"img":a.src?o.src=a.src:a.srcSet&&(o.srcset=a.srcSet)}}catch(u){ke(e,e.return,u)}}function Rh(e,n,a){try{var o=e.stateNode;iM(o,e.type,a,n),o[ee]=n}catch(u){ke(e,e.return,u)}}function t_(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ss(e.type)||e.tag===4}function Ch(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||t_(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ss(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function wh(e,n,a,o){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=qi)),Pc(e,o),Pe=!0;else if(u!==4&&(u===27&&(Pc(e,o),o=null,ss(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(wh(e,n,a,o),e=e.sibling;e!==null;)wh(e,n,a,o),e=e.sibling}function zc(e,n,a,o){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Pc(e,o),Pe=!0;else if(u!==4&&(u===27&&(Pc(e,o),o=null,ss(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(zc(e,n,a,o),e=e.sibling;e!==null;)zc(e,n,a,o),e=e.sibling}function e_(e){var n=e.stateNode,a=e.memoizedProps;try{for(var o=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);On(n,o,a),n[Ft]=e,n[ee]=a}catch(f){ke(e,e.return,f)}}var Ic=!1,oi=null;function n_(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ic=!0)}var Ki=null;function i_(){var e=Ki;return Ki=null,e}var Zn=0;function Ur(e,n,a,o,u){return Zn=0,a_(e.child,n,a,o,u)}function a_(e,n,a,o,u){for(var f=!1;e!==null;){if(e.tag===5){var v=e.stateNode;if(o!==null){var b=hd(v);o.push(b),b.view&&(f=!0)}else f||hd(v).view&&(f=!0);Ic=!0,iv(v,Zn===0?n:n+"_"+Zn,a),Zn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||a_(e.child,n,a,o,u)&&(f=!0));e=e.sibling}return f}function Qi(e,n){for(;e!==null;)e.tag===5?av(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Qi(e.child,n)),e=e.sibling}function Bc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Bc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=pa(n.default,n.share),n!=="none"&&(Ur(e,a,n,null,!1)||Qi(e.child,!1))}e=e.sibling}}function Dh(e,n){if(e.tag===30){var a=e.stateNode,o=e.memoizedProps,u=da(o,a),f=pa(o.default,a.paired?o.share:o.enter);f!=="none"?Ur(e,u,f,null,!1)?(Bc(e),a.paired||n||Hr(e,o.onEnter)):Qi(e.child,!1):Bc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Dh(e,n),e=e.sibling;else Bc(e)}function Nh(e){if(oi!==null&&oi.size!==0){var n=oi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,o=a.name;if(o!=null&&o!=="auto"){var u=n.get(o);if(u!==void 0){var f=pa(a.default,a.share);if(f!=="none"&&(Ur(e,o,f,null,!1)?(f=e.stateNode,u.paired=f,f.paired=u,Hr(e,a.onShare)):Qi(e.child,!1)),n.delete(o),n.size===0)break}}}Nh(e)}e=e.sibling}}}function Uh(e){if(e.tag===30){var n=e.memoizedProps,a=da(n,e.stateNode),o=oi!==null?oi.get(a):void 0,u=pa(n.default,o!==void 0?n.share:n.exit);u!=="none"&&(Ur(e,a,u,null,!1)?o!==void 0?(u=e.stateNode,o.paired=u,u.paired=o,oi.delete(a),Hr(e,n.onShare)):Hr(e,n.onExit):Qi(e.child,!1)),oi!==null&&Nh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Uh(e),e=e.sibling;else oi!==null&&Nh(e)}function s_(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=da(n,e.stateNode);n=pa(n.default,n.update),e.flags&=-5,n!=="none"&&Ur(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&s_(e);e=e.sibling}}function Lh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Qi(e.child,!1))}Lh(e)}e=e.sibling}}function Fc(e){if(e.tag===30)e.stateNode.paired=null,Qi(e.child,!1),Lh(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Fc(e),e=e.sibling;else Lh(e)}function r_(e){for(e=e.child;e!==null;)e.tag===30?Qi(e.child,!1):(e.subtreeFlags&33554432)!==0&&r_(e),e=e.sibling}function Oh(e,n,a,o,u,f,v){for(var b=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(f!==null&&Zn<f.length){var $=f[Zn],dt=hd(z);($.view||dt.view)&&(b=!0);var Et;if(Et=(e.flags&4)===0)if(dt.clip)Et=!0;else{Et=$.rect;var K=dt.rect;Et=Et.y!==K.y||Et.x!==K.x||Et.height!==K.height||Et.width!==K.width}Et&&(e.flags|=4),dt.abs?dt=!$.abs:($=$.rect,dt=dt.rect,dt=$.height!==dt.height||$.width!==dt.width),dt&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&iv(z,Zn===0?a:a+"_"+Zn,u),b&&(e.flags&4)!==0||(Ki===null&&(Ki=[]),Ki.push(z,Zn===0?o:o+"_"+Zn,n.memoizedProps)),Zn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?e.flags|=n.flags&32:Oh(e,n.child,a,o,u,f,v)&&(b=!0));n=n.sibling}return b}function o_(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,o=e.stateNode,u=da(a,o),f=pa(a.default,a.update),v;v=e.memoizedState,e.memoizedState=null,o=e;var b=e.child;Zn=0,u=Oh(o,b,u,u,f,v,!1),(e.flags&4)!==0&&u&&Hr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&o_(e);e=e.sibling}}var An=!1,Ge=!1,Ji=!1,Ph=!1,l_=typeof WeakSet=="function"?WeakSet:Set,Rn=null,$i=!1,il=!1,Hc=!1,zh=!1;function U1(e,n,a){if(e=e.containerInfo,od=Kr,e=h0(e),Mf(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else t:{o=(o=e.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var f=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{o.nodeType,v.nodeType}catch{o=null;break t}var b=0,z=-1,$=-1,dt=0,Et=0,K=e,ut=null;e:for(;;){for(var kt;K!==o||f!==0&&K.nodeType!==3||(z=b+f),K!==v||u!==0&&K.nodeType!==3||($=b+u),K.nodeType===3&&(b+=K.nodeValue.length),(kt=K.firstChild)!==null;)ut=K,K=kt;for(;;){if(K===e)break e;if(ut===o&&++dt===f&&(z=b),ut===v&&++Et===u&&($=b),(kt=K.nextSibling)!==null)break;K=ut,ut=K.parentNode}K=kt}o=z===-1||$===-1?null:{start:z,end:$}}else o=null}o=o||{start:0,end:0}}else o=null;for(ld={focusedElem:e,selectionRange:o},Kr=!1,a=(a&335544064)===a,Rn=n,n=a?9270:1024;Rn!==null;){if(e=Rn,a&&(o=e.deletions,o!==null))for(f=0;f<o.length;f++)a&&Uh(o[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&n_(e),Gc(a);else{if(e.tag===22){if(o=e.alternate,e.memoizedState!==null){o!==null&&o.memoizedState===null&&a&&Uh(o),Gc(a);continue}else if(o!==null&&o.memoizedState!==null){a&&n_(e),Gc(a);continue}}o=e.child,(e.subtreeFlags&n)!==0&&o!==null?(o.return=e,Rn=o):(a&&s_(e),Gc(a))}}oi=null}function Gc(e){for(;Rn!==null;){var n=Rn,a=e,o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&o!==null){a=void 0,u=o.memoizedProps,o=o.memoizedState;var f=n.stateNode;try{var v=Xs(n.type,u);a=f.getSnapshotBeforeUpdate(v,o),f.__reactInternalSnapshotBeforeUpdate=a}catch(b){ke(n,n.return,b)}}break;case 3:if((u&1024)!==0){if(o=n.stateNode.containerInfo,a=o.nodeType,a===9)md(o);else if(a===1)switch(o.nodeName){case"HEAD":case"HTML":case"BODY":md(o);break;default:o.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&o!==null&&(a=da(o.memoizedProps,o.stateNode),u=n.memoizedProps,u=pa(u.default,u.update),u!=="none"&&Ur(o,a,u,o.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(o=n.sibling,o!==null){o.return=n.return,Rn=o;break}Rn=n.return}}function c_(e,n,a){var o=a.flags;switch(a.tag){case 0:case 11:case 15:ta(e,a),o&4&&el(5,a);break;case 1:if(ta(e,a),o&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(v){ke(a,a.return,v)}else{var u=Xs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(v){ke(a,a.return,v)}}o&64&&Qg(a),o&512&&Zi(a,a.return);break;case 3:if(ta(e,a),o&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{H0(e,n)}catch(v){ke(a,a.return,v)}}break;case 27:n===null&&o&4&&e_(a);case 26:case 5:ta(e,a),n===null&&o&4&&Ah(a),o&512&&Zi(a,a.return);break;case 12:ta(e,a);break;case 31:ta(e,a),o&4&&d_(e,a);break;case 13:ta(e,a),o&4&&p_(e,a),o&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=X1.bind(null,a),bM(e,a))));break;case 22:if(o=a.memoizedState!==null||An,!o){var f=n!==null&&n.memoizedState!==null||Ge;n=An,u=Ge,An=o,(Ge=f)&&!u?(o=2,(a.subtreeFlags&8772)!==0&&(o|=1),Oi(e,a,o)):ta(e,a),An=n,Ge=u}break;case 30:ta(e,a),o&512&&Zi(a,a.return);break;case 7:o&512&&Zi(a,a.return);default:ta(e,a)}}function Ih(e,n){for(e=e.child;e!==null;)u_(e,n),e=e.sibling}function u_(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var o=a.style;typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"}else{var u=e.stateNode,f=e.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(z){ke(e,e.return,z)}Bh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Pe=!0}catch(z){ke(e,e.return,z)}break;case 18:try{var b=e.stateNode;n?nv(b,!0):nv(e.stateNode,!1)}catch(z){ke(e,e.return,z)}break;case 22:case 23:e.memoizedState===null&&Ih(e,n);break;default:Ih(e,n)}}function Bh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,o=n;switch(a.tag){case 4:u_(a,o);break t;case 22:a.memoizedState===null&&Bh(a,o);break t;default:Bh(a,o)}}e=e.sibling}}function f_(e){var n=e.alternate;n!==null&&(e.alternate=null,f_(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&le(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tn=null,Kn=!1;function Ui(e,n,a){for(a=a.child;a!==null;)h_(e,n,a),a=a.sibling}function h_(e,n,a){if(nn&&typeof nn.onCommitFiberUnmount=="function")try{nn.onCommitFiberUnmount(Re,a)}catch{}switch(a.tag){case 26:Ge||Ln(a,n),Ui(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ge&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ge||Ln(a,n),nl(a);var o=tn,u=Kn;ss(a.type)&&(tn=a.stateNode,Kn=!1),Ui(e,n,a),gv(a.stateNode,a.type,a.memoizedProps),tn=o,Kn=u;break;case 5:Ge||Ln(a,n),nl(a);case 6:if(a.tag===6&&nl(a),o=tn,u=Kn,tn=null,Ui(e,n,a),tn=o,Kn=u,tn!==null)if(Kn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),Pe=!0}catch(f){ke(a,n,f)}else try{tn.removeChild(a.stateNode),Pe=!0}catch(f){ke(a,n,f)}break;case 18:tn!==null&&(Kn?(e=tn,ev(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Qr(e)):ev(tn,a.stateNode));break;case 4:o=tn,u=Kn,tn=a.stateNode.containerInfo,Kn=!0,Ui(e,n,a),tn=o,Kn=u;break;case 0:case 11:case 14:case 15:Ja(2,a,n),Ge||Ja(4,a,n),Ui(e,n,a);break;case 1:Ge||(Ln(a,n),o=a.stateNode,typeof o.componentWillUnmount=="function"&&Jg(a,n,o)),Ui(e,n,a);break;case 21:Ui(e,n,a);break;case 22:Ge=(o=Ge)||a.memoizedState!==null,Ui(e,n,a),Ge=o;break;case 30:Ln(a,n),Ui(e,n,a);break;case 7:Ge||Ln(a,n),Ui(e,n,a);break;default:Ui(e,n,a)}}function d_(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Qr(e)}catch(a){ke(n,n.return,a)}}}function p_(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Qr(e)}catch(a){ke(n,n.return,a)}}function L1(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new l_),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new l_),n;default:throw Error(s(435,e.tag))}}function Vc(e,n){var a=L1(e);n.forEach(function(o){if(!a.has(o)){a.add(o);var u=j1.bind(null,e,o);o.then(u,u)}})}function jn(e,n,a){var o=n.deletions;if(o!==null)for(var u=0;u<o.length;u++){var f=o[u],v=e,b=n,z=b;t:for(;z!==null;){switch(z.tag){case 27:if(ss(z.type)){tn=z.stateNode,Kn=!1;break t}break;case 5:tn=z.stateNode,Kn=!1;break t;case 3:case 4:tn=z.stateNode.containerInfo,Kn=!0;break t}z=z.return}if(tn===null)throw Error(s(160));h_(v,b,f),tn=null,Kn=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)m_(n,e,a),n=n.sibling}var Li=null;function m_(e,n,a){var o=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(o=e.updateQueue,o=o!==null?o.events:null,o!==null))for(var f=0;f<o.length;f++){var v=o[f];v.ref.impl=v.nextImpl}jn(n,e,a),qn(e),u&4&&(Ja(3,e,e.return),el(3,e),Ja(5,e,e.return));break;case 1:jn(n,e,a),qn(e),u&512&&(Ge||o===null||Ln(o,o.return)),u&64&&An&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Li,jn(n,e,a),qn(e),u&512&&(Ge||o===null||Ln(o,o.return)),u&4)if(u=o!==null?o.memoizedState:null,a=e.memoizedState,o===null)if(a===null)if(e.stateNode===null)if(An)e.stateNode=J_(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":o=u.getElementsByTagName("title")[0],(!o||o[Ie]||o[Ft]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=u.createElement(n),u.head.insertBefore(o,u.querySelector("head > title"))),On(o,n,a),o[Ft]=e,Oe(o),n=o;break t;case"link":if(f=Mv("link","href",u).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(o=f[v],o.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&o.getAttribute("rel")===(a.rel==null?null:a.rel)&&o.getAttribute("title")===(a.title==null?null:a.title)&&o.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}o=u.createElement(n),On(o,n,a),u.head.appendChild(o);break;case"meta":if(f=Mv("meta","content",u).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(o=f[v],o.getAttribute("content")===(a.content==null?null:""+a.content)&&o.getAttribute("name")===(a.name==null?null:a.name)&&o.getAttribute("property")===(a.property==null?null:a.property)&&o.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&o.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}o=u.createElement(n),On(o,n,a),u.head.appendChild(o);break;default:throw Error(s(468,n))}o[Ft]=e,Oe(o),n=o}e.stateNode=n}else An||Md(f,e.type,e.stateNode);else e.stateNode=Sv(f,a,e.memoizedProps);else u!==a?(u===null?(n=o.stateNode,n===null||Ge||n.parentNode.removeChild(n)):u.count--,a===null?An||Md(f,e.type,e.stateNode):Sv(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Rh(e,e.memoizedProps,o.memoizedProps);break;case 27:jn(n,e,a),qn(e),u&512&&(Ge||o===null||Ln(o,o.return)),o!==null&&u&4&&Rh(e,e.memoizedProps,o.memoizedProps);break;case 5:if(f=Ji,Ji=!1,jn(n,e,a),Ji=f,qn(e),u&512&&(Ge||o===null||Ln(o,o.return)),e.flags&32){n=e.stateNode;try{pr(n,""),Pe=!0}catch(dt){ke(e,e.return,dt)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,Rh(e,n,o!==null?o.memoizedProps:n)),u&1024&&(Ph=!0);break;case 6:if(jn(n,e,a),qn(e),u&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,Pe=!0}catch(dt){ke(e,e.return,dt)}}break;case 3:if(Pe=!1,iu=null,f=Li,Li=hl(n.containerInfo),jn(n,e,a),Li=f,qn(e),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Qr(n.containerInfo)}catch(dt){ke(e,e.return,dt)}Ph&&(Ph=!1,g_(e)),Pe=!1;break;case 4:u=Ji,Ji=An,o=zm(),f=Li,Li=hl(e.stateNode.containerInfo),jn(n,e,a),qn(e),Li=f,Pe&&il&&(Hc=!0),Pe=o,Ji=u;break;case 12:jn(n,e,a),qn(e);break;case 31:jn(n,e,a),qn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Vc(e,n)));break;case 13:jn(n,e,a),qn(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(jc=Y()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Vc(e,n)));break;case 22:f=e.memoizedState!==null,v=o!==null&&o.memoizedState!==null;var b=An,z=Ge,$=Ji;An=b||f,Ji=$||f,Ge=z||v,jn(n,e,a),Ge=z,Ji=$,An=b,qn(e),u&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||o===null||v||An||Ge||(n=v||Ge,a=An,o=Ge,An=f||An,Ge=n,$a(e,2),An=a,Ge=o),!f&&Ji||Ih(e,f)),u&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Vc(e,a))));break;case 19:jn(n,e,a),qn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Vc(e,n)));break;case 30:u&512&&(Ge||o===null||Ln(o,o.return)),u=zm(),f=il,v=(a&335544064)===a,b=e.memoizedProps,il=v&&pa(b.default,b.update)!=="none",jn(n,e,a),qn(e),v&&o!==null&&Pe&&(e.flags|=4),il=f,Pe=u;break;case 21:break;case 7:u&512&&(Ge||o===null||Ln(o,o.return)),o&&o.stateNode!==null&&(o.stateNode._fragmentFiber=e);default:jn(n,e,a),qn(e)}}function qn(e){var n=e.flags;if(n&2){try{for(var a,o=e.return;o!==null;){if(t_(o)){a=o;break}o=o.return}o=null;for(var u=e.return;u!==null;){if(bh(u)){var f=u.stateNode;o===null?o=[f]:o.push(f)}if(Th(u))break;u=u.return}var v=o;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,z=Ch(e);zc(e,z,b,v);break;case 5:var $=a.stateNode;a.flags&32&&(pr($,""),a.flags&=-33);var dt=Ch(e);zc(e,dt,$,v);break;case 3:case 4:var Et=a.stateNode.containerInfo,K=Ch(e);wh(e,K,Et,v);break;default:throw Error(s(161))}}catch(ut){ke(e,e.return,ut)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function g_(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;g_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Kr=!0,n.reset(),Kr=!1),e=e.sibling}}function Lr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)__(n,e),n=n.sibling;else o_(n)}function __(e,n){var a=e.alternate;if(a===null)Dh(e,!1);else switch(e.tag){case 3:if(zh=$i=!1,i_(),Lr(n,e),!$i&&!Hc){if(e=Ki,e!==null)for(var o=0;o<e.length;o+=3){a=e[o];var u=e[o+1];av(a,e[o+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),zh=!0}Ki=null;break;case 5:Lr(n,e);break;case 4:o=$i,$i=!1,Lr(n,e),$i&&(Hc=!0),$i=o;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Dh(e,!1):Lr(n,e));break;case 30:o=$i,u=i_(),$i=!1,Lr(n,e),$i&&(e.flags|=4);var f=e.memoizedProps,v=e.stateNode;n=da(f,v),v=da(a.memoizedProps,v);var b=pa(f.default,f.update);b==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,Zn=0,n=Oh(e,a,n,v,b,f,!0),Zn!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Hr(e,e.memoizedProps.onUpdate),Ki=u):u!==null&&(u.push.apply(u,Ki),Ki=u),$i=(e.flags&32)!==0?!0:o;break;default:Lr(n,e)}}function ta(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)c_(e,n.alternate,n),n=n.sibling}function $a(e,n){for(e=e.child;e!==null;){var a=e,o=n;switch(a.tag){case 0:case 11:case 14:case 15:Ja(4,a,a.return),$a(a,o);break;case 1:Ln(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Jg(a,a.return,u),$a(a,o);break;case 27:(o&2)!==0&&gv(a.stateNode,a.type,a.memoizedProps);case 5:Ln(a,a.return),a.tag!==5&&a.tag!==27||nl(a),$a(a,o);break;case 6:nl(a);break;case 26:Ln(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ge||u.parentNode.removeChild(u),$a(a,o);break;case 22:a.memoizedState===null&&$a(a,o);break;case 30:Ln(a,a.return),$a(a,o);break;case 7:Ln(a,a.return);default:$a(a,o)}e=e.sibling}}function Oi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var o=n.alternate,u=e,f=n,v=f.flags,b=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Oi(u,f,a),el(4,f);break;case 1:if(Oi(u,f,a),o=f,u=o.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(dt){ke(o,o.return,dt)}if(o=f,u=o.updateQueue,u!==null){var z=o.stateNode;try{var $=u.shared.hiddenCallbacks;if($!==null)for(u.shared.hiddenCallbacks=null,u=0;u<$.length;u++)F0($[u],z)}catch(dt){ke(o,o.return,dt)}}b&&v&64&&Qg(f),Zi(f,f.return);break;case 27:(a&2)!==0&&e_(f);case 5:f.tag!==5&&f.tag!==27||$g(f),Oi(u,f,a),b&&o===null&&v&4&&Ah(f),Zi(f,f.return);break;case 6:$g(f);break;case 26:z=f.stateNode,f.memoizedState!==null||z===null||An||Md(hl(z.ownerDocument),f.type,z),Oi(u,f,a),b&&o===null&&v&4&&Ah(f),Zi(f,f.return);break;case 12:Oi(u,f,a);break;case 31:Oi(u,f,a),b&&v&4&&d_(u,f);break;case 13:Oi(u,f,a),b&&v&4&&p_(u,f);break;case 22:f.memoizedState===null&&Oi(u,f,a),Zi(f,f.return);break;case 30:Oi(u,f,a),Zi(f,f.return);break;case 7:Zi(f,f.return);default:Oi(u,f,a)}n=n.sibling}}function Fh(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Vo(a))}function Hh(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Vo(e))}function Mi(e,n,a,o){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)v_(e,n,a,o),n=n.sibling;else u&&r_(n)}function v_(e,n,a,o){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Fc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Mi(e,n,a,o),f&2048&&el(9,n);break;case 1:Mi(e,n,a,o);break;case 3:Mi(e,n,a,o),u&&zh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Vo(f)));break;case 12:if(f&2048){Mi(e,n,a,o),f=n.stateNode;try{var v=n.memoizedProps,b=v.id,z=v.onPostCommit;typeof z=="function"&&z(b,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch($){ke(n,n.return,$)}}else Mi(e,n,a,o);break;case 31:Mi(e,n,a,o);break;case 13:Mi(e,n,a,o);break;case 23:break;case 22:v=n.stateNode,b=n.alternate,n.memoizedState!==null?(u&&b!==null&&b.memoizedState===null&&Fc(b),v._visibility&2?Mi(e,n,a,o):al(e,n)):(u&&b!==null&&b.memoizedState!==null&&Fc(n),v._visibility&2?Mi(e,n,a,o):(v._visibility|=2,Or(e,n,a,o,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Fh(b,n);break;case 24:Mi(e,n,a,o),f&2048&&Hh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Qi(f.child,!0),Qi(n.child,!0))),Mi(e,n,a,o);break;default:Mi(e,n,a,o)}}function Or(e,n,a,o,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,v=n,b=a,z=o,$=v.flags;switch(v.tag){case 0:case 11:case 15:Or(f,v,b,z,u),el(8,v);break;case 23:break;case 22:var dt=v.stateNode;v.memoizedState!==null?dt._visibility&2?Or(f,v,b,z,u):al(f,v):(dt._visibility|=2,Or(f,v,b,z,u)),u&&$&2048&&Fh(v.alternate,v);break;case 24:Or(f,v,b,z,u),u&&$&2048&&Hh(v.alternate,v);break;default:Or(f,v,b,z,u)}n=n.sibling}}function al(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,o=n,u=o.flags;switch(o.tag){case 22:al(a,o),u&2048&&Fh(o.alternate,o);break;case 24:al(a,o),u&2048&&Hh(o.alternate,o);break;default:al(a,o)}n=n.sibling}}var js=8192;function qs(e,n,a){if(e.subtreeFlags&js)for(e=e.child;e!==null;)y_(e,n,a),e=e.sibling}function y_(e,n,a){switch(e.tag){case 26:qs(e,n,a),e.flags&js&&(e.memoizedState!==null?FM(a,Li,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Av(a,e)));break;case 5:qs(e,n,a),e.flags&js&&(e=e.stateNode,(n&335544128)===n&&Av(a,e));break;case 3:case 4:var o=Li;Li=hl(e.stateNode.containerInfo),qs(e,n,a),Li=o;break;case 22:e.memoizedState===null&&(o=e.alternate,o!==null&&o.memoizedState!==null?(o=js,js=16777216,qs(e,n,a),js=o):qs(e,n,a));break;case 30:if((e.flags&js)!==0&&(o=e.memoizedProps.name,o!=null&&o!=="auto")){var u=e.stateNode;u.paired=null,oi===null&&(oi=new Map),oi.set(o,u)}qs(e,n,a);break;default:qs(e,n,a)}}function x_(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function sl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Rn=o,M_(o,e)}x_(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)S_(e),e=e.sibling}function S_(e){switch(e.tag){case 0:case 11:case 15:sl(e),e.flags&2048&&Ja(9,e,e.return);break;case 3:sl(e);break;case 12:sl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,kc(e)):sl(e);break;default:sl(e)}}function kc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];Rn=o,M_(o,e)}x_(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ja(8,n,n.return),kc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,kc(n));break;default:kc(n)}e=e.sibling}}function M_(e,n){for(;Rn!==null;){var a=Rn;switch(a.tag){case 0:case 11:case 15:Ja(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var o=a.memoizedState.cachePool.pool;o!=null&&o.refCount++}break;case 24:Vo(a.memoizedState.cache)}if(o=a.child,o!==null)o.return=a,Rn=o;else t:for(a=e;Rn!==null;){o=Rn;var u=o.sibling,f=o.return;if(f_(o),o===a){Rn=null;break t}if(u!==null){u.return=f,Rn=u;break t}Rn=f}}}var O1={getCacheForType:function(e){var n=Dn(hn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Dn(hn).controller.signal}},P1=typeof WeakMap=="function"?WeakMap:Map,Fe=0,Ze=null,Te=null,Ce=0,Ve=0,li=null,ts=!1,Pr=!1,Gh=!1,Ea=0,ln=0,es=0,Ys=0,Xc=0,ci=0,zr=0,rl=null,Qn=null,Vh=!1,jc=0,E_=0,qc=1/0,Yc=null,ns=null,an=0,Pi=null,Ws=null,ea=0,kh=0,Xh=null,T_=null,Ir=null,Br=null,Fr=null,ol=0,Wc=null;function ui(){return(Fe&2)!==0&&Ce!==0?Ce&-Ce:Rt.T!==null?td():Pt()}function b_(){if(ci===0)if((Ce&536870912)===0||Se){var e=ua;ua<<=1,(ua&3932160)===0&&(ua=262144),ci=e}else ci=536870912;return e=Nn.current,e!==null&&(e.flags|=32),ci}function Hr(e,n){if(n!=null){var a=e.stateNode,o=a.ref;o===null&&(o=a.ref=sv(da(e.memoizedProps,a))),Br===null&&(Br=[]),Br.push(n.bind(null,o))}}function Jn(e,n,a){(e===Ze&&(Ve===2||Ve===9)||e.cancelPendingCommit!==null)&&(Gr(e,0),is(e,Ce,ci,!1)),ws(e,a),((Fe&2)===0||e!==Ze)&&(e===Ze&&((Fe&2)===0&&(Ys|=a),ln===4&&is(e,Ce,ci,!1)),na(e))}function A_(e,n,a){if((Fe&6)!==0)throw Error(s(327));var o=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ia(e,n),u=o?B1(e,n):qh(e,n,!0),f=o;do{if(u===0){Pr&&!o&&is(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!z1(a)){u=qh(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var v=0;else v=e.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var b=e;u=rl;var z=b.current.memoizedState.isDehydrated;if(z&&(Gr(b,v).flags|=256),v=qh(b,v,!1),v!==2&&v!==6){if(Gh&&!z){b.errorRecoveryDisabledLanes|=f,Ys|=f,u=4;break t}f=Qn,Qn=u,f!==null&&(Qn===null?Qn=f:Qn.push.apply(Qn,f))}u=v}if(f=!1,u!==2)continue}}if(u===1){Gr(e,0),is(e,n,0,!0);break}t:{switch(o=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:is(o,n,ci,!ts);break t;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=jc+300-Y(),10<u)){if(is(o,n,ci,!ts),Cs(o,0,!0)!==0)break t;ea=n,o.timeoutHandle=fd(R_.bind(null,o,a,Qn,Yc,Vh,n,ci,Ys,zr,ts,f,"Throttled",-0,0),u);break t}R_(o,a,Qn,Yc,Vh,n,ci,Ys,zr,ts,f,null,-0,0)}}break}while(!0);na(e)}function R_(e,n,a,o,u,f,v,b,z,$,dt,Et,K,ut){e.timeoutHandle=-1;var kt=n.subtreeFlags,ne=(f&335544064)===f;if(Et=null,(ne||kt&8192||(kt&16785408)===16785408)&&(Et={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},oi=null,y_(n,f,Et),ne&&(kt=Et,ne=e.containerInfo,ne=(ne.nodeType===9?ne:ne.ownerDocument).__reactViewTransition,ne!=null&&(kt.count++,kt.waitingForViewTransition=!0,kt=ml.bind(kt),ne.finished.then(kt,kt))),kt=(f&62914560)===f?jc-Y():(f&4194048)===f?E_-Y():0,kt=HM(Et,kt),kt!==null)){ea=f,e.cancelPendingCommit=kt(P_.bind(null,e,n,f,a,o,u,v,b,z,$,dt,Et,null,K,ut)),is(e,f,v,!$);return}P_(e,n,f,a,o,u,v,b,z,$,dt,Et)}function z1(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var o=0;o<a.length;o++){var u=a[o],f=u.getSnapshot;u=u.value;try{if(!si(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function is(e,n,a,o){n=jl(e,n),n&=~Xc,n&=~Ys,e.suspendedLanes|=n,e.pingedLanes&=~n,o&&(e.warmLanes|=n),o=e.expirationTimes;for(var u=n;0<u;){var f=31-In(u),v=1<<f;o[f]=-1,u&=~v}a!==0&&D(e,a,n)}function Zc(){return(Fe&6)===0?(ll(0),!1):!0}function jh(){if(Te!==null){if(Ve===0)var e=Te.return;else e=Te,_a=Ps=null,$f(e),Rr=null,jo=0,e=Te;for(;e!==null;)Kg(e.alternate,e),e=e.return;Te=null}}function Gr(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,rM(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ea=0,jh(),Ze=e,Te=a=ma(e.current,null),Ce=n,Ve=0,li=null,ts=!1,Pr=Ia(e,n),Gh=!1,zr=ci=Xc=Ys=es=ln=0,Qn=rl=null,Vh=!1,Ea=jl(e,n),ic(),a}function C_(e,n){ge=null,Rt.H=Cc,n===Ar||n===pc?(n=P0(),Ve=3):n===Hf?(n=P0(),Ve=4):Ve=n===ph?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,li=n,Te===null&&(ln=1,wc(e,vi(n,e.current)))}function w_(){var e=Nn.current;return e===null?!0:(Ce&4194048)===Ce?Fn===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?e===Fn:!1}function D_(){var e=Rt.H;return Rt.H=Cc,e===null?Cc:e}function N_(){var e=Rt.A;return Rt.A=O1,e}function Kc(){ln=4,ts||(Ce&4194048)!==Ce&&Nn.current!==null||(Pr=!0),(es&134217727)===0&&(Ys&134217727)===0||Ze===null||is(Ze,Ce,ci,!1)}function qh(e,n,a){var o=Fe;Fe|=2;var u=D_(),f=N_();(Ze!==e||Ce!==n)&&(Yc=null,Gr(e,n)),n=!1;var v=ln;t:do try{if(Ve!==0&&Te!==null){var b=Te,z=li;switch(Ve){case 8:jh(),v=6;break t;case 3:case 2:case 9:case 6:Nn.current===null&&(n=!0);var $=Ve;if(Ve=0,li=null,Vr(e,b,z,$),a&&Pr){v=0;break t}break;default:$=Ve,Ve=0,li=null,Vr(e,b,z,$)}}I1(),v=ln;break}catch(dt){C_(e,dt)}while(!0);return n&&e.shellSuspendCounter++,_a=Ps=null,Fe=o,Rt.H=u,Rt.A=f,Te===null&&(Ze=null,Ce=0,ic()),v}function I1(){for(;Te!==null;)U_(Te)}function B1(e,n){var a=Fe;Fe|=2;var o=D_(),u=N_();Ze!==e||Ce!==n?(Yc=null,qc=Y()+500,Gr(e,n)):Pr=Ia(e,n);t:do try{if(Ve!==0&&Te!==null){n=Te;var f=li;e:switch(Ve){case 1:Ve=0,li=null,Vr(e,n,f,1);break;case 2:case 9:if(L0(f)){Ve=0,li=null,L_(n);break}n=function(){Ve!==2&&Ve!==9||Ze!==e||(Ve=7),na(e)},f.then(n,n);break t;case 3:Ve=7;break t;case 4:Ve=5;break t;case 7:L0(f)?(Ve=0,li=null,L_(n)):(Ve=0,li=null,Vr(e,n,f,7));break;case 5:var v=null;switch(Te.tag){case 26:v=Te.memoizedState;case 5:case 27:var b=Te;if(v?Tv(v):b.stateNode.complete){Ve=0,li=null;var z=b.sibling;if(z!==null)Te=z;else{var $=b.return;$!==null?(Te=$,Qc($)):Te=null}break e}}Ve=0,li=null,Vr(e,n,f,5);break;case 6:Ve=0,li=null,Vr(e,n,f,6);break;case 8:jh(),ln=6;break t;default:throw Error(s(462))}}F1();break}catch(dt){C_(e,dt)}while(!0);return _a=Ps=null,Rt.H=o,Rt.A=u,Fe=a,Te!==null?0:(Ze=null,Ce=0,ic(),ln)}function F1(){for(;Te!==null&&!jt();)U_(Te)}function U_(e){var n=Wg(e.alternate,e,Ea);e.memoizedProps=e.pendingProps,n===null?Qc(e):Te=n}function L_(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Gg(a,n,n.pendingProps,n.type,void 0,Ce);break;case 11:n=Gg(a,n,n.pendingProps,n.type.render,n.ref,Ce);break;case 5:$f(n);var o=n;o===bn&&(Se?(cc(o),o.tag===5&&o.stateNode!=null&&(Qe=o.stateNode)):(cc(o),Se=!0));default:Kg(a,n),n=Te=M0(n,Ea),n=Wg(a,n,Ea)}e.memoizedProps=e.pendingProps,n===null?Qc(e):Te=n}function Vr(e,n,a,o){_a=Ps=null,$f(n),Rr=null,jo=0;var u=n.return;try{if(A1(e,u,n,a,Ce)){ln=1,wc(e,vi(a,e.current)),Te=null;return}}catch(f){if(u!==null)throw Te=u,f;ln=1,wc(e,vi(a,e.current)),Te=null;return}n.flags&32768?(Se||o===1?e=!0:Pr||(Ce&536870912)!==0?e=!1:(ts=e=!0,(o===2||o===9||o===3||o===6)&&(o=Nn.current,o!==null&&o.tag===13&&(o.flags|=16384))),O_(n,e)):Qc(n)}function Qc(e){var n=e;do{if((n.flags&32768)!==0){O_(n,ts);return}e=n.return;var a=D1(n.alternate,n,Ea);if(a!==null){Te=a;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=e}while(n!==null);ln===0&&(ln=5)}function O_(e,n){do{var a=N1(e.alternate,e);if(a!==null){a.flags&=32767,Te=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Te=e;return}Te=e=a}while(e!==null);ln=6,Te=null}function P_(e,n,a,o,u,f,v,b,z,$,dt,Et){e.cancelPendingCommit=null;do Jc();while(an!==0);if((Fe&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===Ze&&(Te=Ze=null,Ce=0),Ws=n,Pi=e,ea=a,Xh=u,T_=o,H1(e,n,a,v,b,z,Et)}}function H1(e,n,a,o,u,f,v){var b=n.lanes|n.childLanes;if(kh=b,b|=Rf,af(e,a,b,o,u,f),Br=null,(a&335544064)===a?(Fr=p1(e),o=10262):(Fr=null,o=10256),(n.subtreeFlags&o)!==0||(n.flags&o)!==0?(e.callbackNode=null,e.callbackPriority=0,q1(Ut,function(){return Kh(),null})):(e.callbackNode=null,e.callbackPriority=0),Ic=!1,o=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||o){o=Rt.T,Rt.T=null,u=Vt.p,Vt.p=2,f=Fe,Fe|=4;try{U1(e,n,a)}finally{Fe=f,Vt.p=u,Rt.T=o}}an=1,Ic?Ir=hM(v,e.containerInfo,Fr,Yh,Wh,V1,Zh,Kh,G1):(Yh(),Wh(),Zh())}function G1(e){if(an!==0){var n=Pi.onRecoverableError;n(e,{componentStack:null})}}function V1(){an===3&&(an=0,__(Ws,Pi),an=4)}function Yh(){if(an===1){an=0;var e=Pi,n=Ws,a=ea,o=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||o){o=Rt.T,Rt.T=null;var u=Vt.p;Vt.p=2;var f=Fe;Fe|=4;try{il=Hc=!1,m_(n,e,a),a=ld;var v=h0(e.containerInfo),b=a.focusedElem,z=a.selectionRange;if(v!==b&&b&&b.ownerDocument&&f0(b.ownerDocument.documentElement,b)){if(z!==null&&Mf(b)){var $=z.start,dt=z.end;if(dt===void 0&&(dt=$),"selectionStart"in b)b.selectionStart=$,b.selectionEnd=Math.min(dt,b.value.length);else{var Et=b.ownerDocument||document,K=Et&&Et.defaultView||window;if(K.getSelection){var ut=K.getSelection(),kt=b.textContent.length,ne=Math.min(z.start,kt),_e=z.end===void 0?ne:Math.min(z.end,kt);!ut.extend&&ne>_e&&(v=_e,_e=ne,ne=v);var J=u0(b,ne),q=u0(b,_e);if(J&&q&&(ut.rangeCount!==1||ut.anchorNode!==J.node||ut.anchorOffset!==J.offset||ut.focusNode!==q.node||ut.focusOffset!==q.offset)){var rt=Et.createRange();rt.setStart(J.node,J.offset),ut.removeAllRanges(),ne>_e?(ut.addRange(rt),ut.extend(q.node,q.offset)):(rt.setEnd(q.node,q.offset),ut.addRange(rt))}}}}for(Et=[],ut=b;ut=ut.parentNode;)ut.nodeType===1&&Et.push({element:ut,left:ut.scrollLeft,top:ut.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<Et.length;b++){var St=Et[b];St.element.scrollLeft=St.left,St.element.scrollTop=St.top}}Kr=!!od,ld=od=null}finally{Fe=f,Vt.p=u,Rt.T=o}}e.current=n,an=2}}function Wh(){if(an===2){an=0;var e=Pi,n=Ws,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Rt.T,Rt.T=null;var o=Vt.p;Vt.p=2;var u=Fe;Fe|=4;try{c_(e,n.alternate,n)}finally{Fe=u,Vt.p=o,Rt.T=a}}an=3}}function Zh(){if(an===4||an===3){an=0;var e=Ir;Ir=null,me();var n=Pi,a=Ws,o=ea,u=T_,f=(o&335544064)===o?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?an=5:(an=0,Ws=Pi=null,z_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ns=null),at(o),a=a.stateNode,nn&&typeof nn.onCommitFiberRoot=="function")try{nn.onCommitFiberRoot(Re,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Rt.T,f=Vt.p,Vt.p=2,Rt.T=null;try{for(var v=n.onRecoverableError,b=0;b<u.length;b++){var z=u[b];v(z.value,{componentStack:z.stack})}}finally{Rt.T=a,Vt.p=f}}if(u=Br,v=Fr,Fr=null,u!==null&&(Br=null,v===null&&(v=[]),e!==null))for(z=0;z<u.length;z++)a=(0,u[z])(v),a!==void 0&&e.finished.finally(a);(ea&3)!==0&&Jc(),na(n),f=n.pendingLanes,(o&261930)!==0&&(f&42)!==0?n===Wc?ol++:(ol=0,Wc=n):(ol=0,Wc=null),ll(0)}}function z_(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Vo(n)))}function Jc(){return Ir!==null&&(Ir.skipTransition(),Ir=null),Yh(),Wh(),Zh(),Kh()}function Kh(){if(an!==5)return!1;var e=Pi,n=kh;kh=0;var a=at(ea),o=Rt.T,u=Vt.p;try{Vt.p=32>a?32:a,Rt.T=null,a=Xh,Xh=null;var f=Pi,v=ea;if(an=0,Ws=Pi=null,ea=0,(Fe&6)!==0)throw Error(s(331));var b=Fe;if(Fe|=4,S_(f.current),v_(f,f.current,v,a),Fe=b,ll(0,!1),nn&&typeof nn.onPostCommitFiberRoot=="function")try{nn.onPostCommitFiberRoot(Re,f)}catch{}return!0}finally{Vt.p=u,Rt.T=o,z_(e,n)}}function I_(e,n,a){n=vi(a,n),n=dh(e.stateNode,n,2),e=Wa(e,n,2),e!==null&&(ws(e,2),na(e))}function ke(e,n,a){if(e.tag===3)I_(e,e,a);else for(;n!==null;){if(n.tag===3){I_(n,e,a);break}else if(n.tag===1){var o=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof o.componentDidCatch=="function"&&(ns===null||!ns.has(o))){e=vi(a,e),a=Lg(2),o=Wa(n,a,2),o!==null&&(Og(a,o,n,e),ws(o,2),na(o));break}}n=n.return}}function Qh(e,n,a){var o=e.pingCache;if(o===null){o=e.pingCache=new P1;var u=new Set;o.set(n,u)}else u=o.get(n),u===void 0&&(u=new Set,o.set(n,u));u.has(a)||(Gh=!0,u.add(a),e=k1.bind(null,e,n,a),n.then(e,e))}function k1(e,n,a){var o=e.pingCache;o!==null&&o.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ze===e&&(Ce&a)===a&&((ln===4||ln===3&&(Ce&62914560)===Ce&&300>Y()-jc)&&(Fe&2)===0?Gr(e,0):Xc|=a,zr===Ce&&(zr=0)),na(e)}function B_(e,n){n===0&&(n=ql()),e=Us(e,n),e!==null&&(ws(e,n),na(e))}function X1(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),B_(e,a)}function j1(e,n){var a=0;switch(e.tag){case 31:case 13:var o=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:o=e.stateNode;break;case 22:o=e.stateNode._retryCache;break;default:throw Error(s(314))}o!==null&&o.delete(n),B_(e,a)}function q1(e,n){return ue(e,n)}var kr=null,Xr=null,Jh=!1,$c=!1,$h=!1,as=0;function na(e){e!==Xr&&e.next===null&&(Xr===null?kr=Xr=e:Xr=Xr.next=e),$c=!0,Jh||(Jh=!0,W1())}function ll(e,n){if(!$h&&$c){$h=!0;do for(var a=!1,o=kr;o!==null;){if(e!==0){var u=o.pendingLanes;if(u===0)var f=0;else{var v=o.suspendedLanes,b=o.pingedLanes;f=(1<<31-In(42|e)+1)-1,f&=u&~(v&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,V_(o,f))}else f=Ce,f=Cs(o,o===Ze?f:0,o.cancelPendingCommit!==null||o.timeoutHandle!==-1),(f&3)===0||Ia(o,f)||(a=!0,V_(o,f));o=o.next}while(a);$h=!1}}function Y1(){F_()}function F_(){$c=Jh=!1;var e=0;as!==0&&sM()&&(e=as);for(var n=Y(),a=null,o=kr;o!==null;){var u=o.next,f=H_(o,n);f===0?(o.next=null,a===null?kr=u:a.next=u,u===null&&(Xr=a)):(a=o,(e!==0||(f&3)!==0)&&($c=!0)),o=u}an!==0&&an!==5||ll(e),as!==0&&(as=0)}function H_(e,n){for(var a=e.suspendedLanes,o=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var v=31-In(f),b=1<<v,z=u[v];z===-1?((b&a)===0||(b&o)!==0)&&(u[v]=nf(b,n)):z<=n&&(e.expiredLanes|=b),f&=~b}if(n=Ze,a=Ce,a=Cs(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o=e.callbackNode,a===0||e===n&&(Ve===2||Ve===9)||e.cancelPendingCommit!==null)return o!==null&&o!==null&&se(o),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ia(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(o!==null&&se(o),at(a)){case 2:case 8:a=$t;break;case 32:a=Ut;break;case 268435456:a=ie;break;default:a=Ut}return o=G_.bind(null,e),a=ue(a,o),e.callbackPriority=n,e.callbackNode=a,n}return o!==null&&o!==null&&se(o),e.callbackPriority=2,e.callbackNode=null,2}function G_(e,n){if(an!==0&&an!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Jc()&&e.callbackNode!==a)return null;var o=Ce;return o=Cs(e,e===Ze?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),o===0?null:(A_(e,o,n),H_(e,Y()),e.callbackNode!=null&&e.callbackNode===a?G_.bind(null,e):null)}function V_(e,n){if(Jc())return null;A_(e,n,!0)}function W1(){oM(function(){(Fe&6)!==0?ue(Gt,Y1):F_()})}function td(){if(as===0){var e=Bs;e===0&&(e=As,As<<=1,(As&261888)===0&&(As=256)),as=e}return as}function k_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Zl(e)}function Z1(e,n,a,o,u){if(n==="submit"&&a&&a.stateNode===u){var f=k_((u[ee]||null).action),v=o.submitter;v&&(n=(n=v[ee]||null)?k_(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var b=new $l("action","action",null,o,u);e.push({event:b,listeners:[{instance:null,listener:function(){if(o.defaultPrevented){if(as!==0){var z=new FormData(u,v);lh(a,{pending:!0,data:z,method:u.method,action:f},null,z)}}else typeof f=="function"&&(b.preventDefault(),z=new FormData(u,v),lh(a,{pending:!0,data:z,method:u.method,action:f},f,z))},currentTarget:u}]})}}for(var ed=0;ed<Af.length;ed++){var nd=Af[ed],K1=nd.toLowerCase(),Q1=nd[0].toUpperCase()+nd.slice(1);Ni(K1,"on"+Q1)}Ni(m0,"onAnimationEnd"),Ni(g0,"onAnimationIteration"),Ni(_0,"onAnimationStart"),Ni("dblclick","onDoubleClick"),Ni("focusin","onFocus"),Ni("focusout","onBlur"),Ni(r1,"onTransitionRun"),Ni(o1,"onTransitionStart"),Ni(l1,"onTransitionCancel"),Ni(v0,"onTransitionEnd"),rn("onMouseEnter",["mouseout","mouseover"]),rn("onMouseLeave",["mouseout","mouseover"]),rn("onPointerEnter",["pointerout","pointerover"]),rn("onPointerLeave",["pointerout","pointerover"]),fn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),fn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),fn("onBeforeInput",["compositionend","keypress","textInput","paste"]),fn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),fn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),fn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var cl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),J1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cl));function X_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var o=e[a],u=o.event;o=o.listeners;t:{var f=void 0;if(n)for(var v=o.length-1;0<=v;v--){var b=o[v],z=b.instance,$=b.currentTarget;if(b=b.listener,z!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=$;try{f(u)}catch(dt){nc(dt)}u.currentTarget=null,f=z}else for(v=0;v<o.length;v++){if(b=o[v],z=b.instance,$=b.currentTarget,b=b.listener,z!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=$;try{f(u)}catch(dt){nc(dt)}u.currentTarget=null,f=z}}}}function be(e,n){var a=n[oe];a===void 0&&(a=n[oe]=new Set);var o=e+"__bubble";a.has(o)||(j_(n,e,2,!1),a.add(o))}function id(e,n,a){var o=0;n&&(o|=4),j_(a,e,o,n)}var tu="_reactListening"+Math.random().toString(36).slice(2);function ad(e){if(!e[tu]){e[tu]=!0,Ke.forEach(function(a){a!=="selectionchange"&&(J1.has(a)||id(a,!1,e),id(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[tu]||(n[tu]=!0,id("selectionchange",!1,n))}}function j_(e,n,a,o){switch(Ov(n)){case 2:var u=XM;break;case 8:u=jM;break;default:u=Td}a=u.bind(null,n,a,e),u=void 0,!hf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),o?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function sd(e,n,a,o,u){var f=o;if((n&1)===0&&(n&2)===0&&o!==null)t:for(;;){if(o===null)return;var v=o.tag;if(v===3||v===4){var b=o.stateNode.containerInfo;if(b===u)break;if(v===4)for(v=o.return;v!==null;){var z=v.tag;if((z===3||z===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;b!==null;){if(v=Be(b),v===null)return;if(z=v.tag,z===5||z===6||z===26||z===27){o=f=v;continue t}b=b.parentNode}}o=o.return}jm(function(){var $=f,dt=uf(a),Et=[];t:{var K=y0.get(e);if(K!==void 0){var ut=$l,kt=e;switch(e){case"keypress":if(Ql(a)===0)break t;case"keydown":case"keyup":ut=zS;break;case"focusin":kt="focus",ut=gf;break;case"focusout":kt="blur",ut=gf;break;case"beforeblur":case"afterblur":ut=gf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ut=Wm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ut=TS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ut=GS;break;case m0:case g0:case _0:ut=RS;break;case v0:ut=kS;break;case"scroll":case"scrollend":ut=MS;break;case"wheel":ut=jS;break;case"copy":case"cut":case"paste":ut=wS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ut=Km;break;case"submit":ut=FS;break;case"toggle":case"beforetoggle":ut=YS}var ne=(n&4)!==0,_e=!ne&&(e==="scroll"||e==="scrollend"),J=ne?K!==null?K+"Capture":null:K;ne=[];for(var q=$,rt;q!==null;){var St=q;if(rt=St.stateNode,St=St.tag,St!==5&&St!==26&&St!==27||rt===null||J===null||(St=No(q,J),St!=null&&ne.push(ul(q,St,rt))),_e)break;q=q.return}0<ne.length&&(K=new ut(K,kt,null,a,dt),Et.push({event:K,listeners:ne}))}}if((n&7)===0){t:{if(ut=e==="mouseover"||e==="pointerover",K=e==="mouseout"||e==="pointerout",ut&&a!==cf&&(kt=a.relatedTarget||a.fromElement)&&(Be(kt)||kt[ce]))break t;(K||ut)&&(kt=dt.window===dt?dt:(ut=dt.ownerDocument)?ut.defaultView||ut.parentWindow:window,K?(ut=a.relatedTarget||a.toElement,K=$,ut=ut?Be(ut):null,ut!==null&&(_e=c(ut),ne=ut.tag,ut!==_e||ne!==5&&ne!==27&&ne!==6)&&(ut=null)):(K=null,ut=$),K!==ut&&(ne=Wm,St="onMouseLeave",J="onMouseEnter",q="mouse",(e==="pointerout"||e==="pointerover")&&(ne=Km,St="onPointerLeave",J="onPointerEnter",q="pointer"),_e=K==null?kt:xn(K),rt=ut==null?kt:xn(ut),kt=new ne(St,q+"leave",K,a,dt),kt.target=_e,kt.relatedTarget=rt,St=null,Be(dt)===$&&(ne=new ne(J,q+"enter",ut,a,dt),ne.target=rt,ne.relatedTarget=_e,St=ne),_e=St,ne=K&&ut?P(K,ut,$1):null,K!==null&&q_(Et,kt,K,ne,!1),ut!==null&&_e!==null&&q_(Et,_e,ut,ne,!0)))}t:{if(K=$?xn($):window,ut=K.nodeName&&K.nodeName.toLowerCase(),ut==="select"||ut==="input"&&K.type==="file")var Qt=a0;else if(n0(K))if(s0)Qt=i1;else{Qt=e1;var we=t1}else ut=K.nodeName,!ut||ut.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?$&&lf($.elementType)&&(Qt=a0):Qt=n1;if(Qt&&(Qt=Qt(e,$))){i0(Et,Qt,a,dt);break t}we&&we(e,K,$)}switch(we=$?xn($):window,e){case"focusin":(n0(we)||we.contentEditable==="true")&&(vr=we,Ef=$,Fo=null);break;case"focusout":Fo=Ef=vr=null;break;case"mousedown":Tf=!0;break;case"contextmenu":case"mouseup":case"dragend":Tf=!1,d0(Et,a,dt);break;case"selectionchange":if(s1)break;case"keydown":case"keyup":d0(Et,a,dt)}var re;if(vf)t:{switch(e){case"compositionstart":var fe="onCompositionStart";break t;case"compositionend":fe="onCompositionEnd";break t;case"compositionupdate":fe="onCompositionUpdate";break t}fe=void 0}else _r?t0(e,a)&&(fe="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(fe="onCompositionStart");fe&&(Qm&&a.locale!=="ko"&&(_r||fe!=="onCompositionStart"?fe==="onCompositionEnd"&&_r&&(re=qm()):(Fa=dt,df="value"in Fa?Fa.value:Fa.textContent,_r=!0)),we=eu($,fe),0<we.length&&(fe=new Zm(fe,e,null,a,dt),Et.push({event:fe,listeners:we}),re?fe.data=re:(re=e0(a),re!==null&&(fe.data=re)))),(re=ZS?KS(e,a):QS(e,a))&&(fe=eu($,"onBeforeInput"),0<fe.length&&(we=new Zm("onBeforeInput","beforeinput",null,a,dt),Et.push({event:we,listeners:fe}),we.data=re)),Z1(Et,e,$,a,dt)}X_(Et,n)})}function ul(e,n,a){return{instance:e,listener:n,currentTarget:a}}function eu(e,n){for(var a=n+"Capture",o=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=No(e,a),u!=null&&o.unshift(ul(e,u,f)),u=No(e,n),u!=null&&o.push(ul(e,u,f))),e.tag===3)return o;e=e.return}return[]}function $1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function q_(e,n,a,o,u){for(var f=n._reactName,v=[];a!==null&&a!==o;){var b=a,z=b.alternate,$=b.stateNode;if(b=b.tag,z!==null&&z===o)break;b!==5&&b!==26&&b!==27||$===null||(z=$,u?($=No(a,f),$!=null&&v.unshift(ul(a,$,z))):u||($=No(a,f),$!=null&&v.push(ul(a,$,z)))),a=a.return}v.length!==0&&e.push({event:n,listeners:v})}var tM=/\r\n?/g,eM=/\u0000|\uFFFD/g;function Y_(e){return(typeof e=="string"?e:""+e).replace(tM,`
`).replace(eM,"")}function W_(e,n){return n=Y_(n),Y_(e)===n}function Xe(e,n,a,o,u,f){switch(a){case"children":if(typeof o=="string")n==="body"||n==="textarea"&&o===""||pr(e,o);else if(typeof o=="number"||typeof o=="bigint")n!=="body"&&pr(e,""+o);else return;break;case"className":Wl(e,"class",o);break;case"tabIndex":Wl(e,"tabindex",o);break;case"dir":case"role":case"viewBox":case"width":case"height":Wl(e,a,o);break;case"style":km(e,o,f);return;case"data":if(n!=="object"){Wl(e,"data",o);break}case"src":case"href":if(o===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(o==null||typeof o=="function"||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Zl(o),e.setAttribute(a,o);break;case"action":case"formAction":if(typeof o=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Xe(e,n,"name",u.name,u,null),Xe(e,n,"formEncType",u.formEncType,u,null),Xe(e,n,"formMethod",u.formMethod,u,null),Xe(e,n,"formTarget",u.formTarget,u,null)):(Xe(e,n,"encType",u.encType,u,null),Xe(e,n,"method",u.method,u,null),Xe(e,n,"target",u.target,u,null)));if(o==null||typeof o=="symbol"||typeof o=="boolean"){e.removeAttribute(a);break}o=Zl(o),e.setAttribute(a,o);break;case"onClick":o!=null&&(e.onclick=qi);return;case"onScroll":o!=null&&be("scroll",e);return;case"onScrollEnd":o!=null&&be("scrollend",e);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=o&&typeof o!="function"&&typeof o!="symbol";break;case"muted":e.muted=o&&typeof o!="function"&&typeof o!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(o==null||typeof o=="function"||typeof o=="boolean"||typeof o=="symbol"){e.removeAttribute("xlink:href");break}a=Zl(o),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":o&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":o===!0?e.setAttribute(a,""):o!==!1&&o!=null&&typeof o!="function"&&typeof o!="symbol"?e.setAttribute(a,o):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":o!=null&&typeof o!="function"&&typeof o!="symbol"&&!isNaN(o)&&1<=o?e.setAttribute(a,o):e.removeAttribute(a);break;case"rowSpan":case"start":o==null||typeof o=="function"||typeof o=="symbol"||isNaN(o)?e.removeAttribute(a):e.setAttribute(a,o);break;case"popover":be("beforetoggle",e),be("toggle",e),Yl(e,"popover",o);break;case"xlinkActuate":fa(e,"http://www.w3.org/1999/xlink","xlink:actuate",o);break;case"xlinkArcrole":fa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",o);break;case"xlinkRole":fa(e,"http://www.w3.org/1999/xlink","xlink:role",o);break;case"xlinkShow":fa(e,"http://www.w3.org/1999/xlink","xlink:show",o);break;case"xlinkTitle":fa(e,"http://www.w3.org/1999/xlink","xlink:title",o);break;case"xlinkType":fa(e,"http://www.w3.org/1999/xlink","xlink:type",o);break;case"xmlBase":fa(e,"http://www.w3.org/XML/1998/namespace","xml:base",o);break;case"xmlLang":fa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",o);break;case"xmlSpace":fa(e,"http://www.w3.org/XML/1998/namespace","xml:space",o);break;case"is":Yl(e,"is",o);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=xS.get(a)||a,Yl(e,a,o);else return}Pe=!0}function rd(e,n,a,o,u,f){switch(a){case"style":km(e,o,f);return;case"dangerouslySetInnerHTML":if(o!=null){if(typeof o!="object"||!("__html"in o))throw Error(s(61));if(a=o.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof o=="string")pr(e,o);else if(typeof o=="number"||typeof o=="bigint")pr(e,""+o);else return;break;case"onScroll":o!=null&&be("scroll",e);return;case"onScrollEnd":o!=null&&be("scrollend",e);return;case"onClick":o!=null&&(e.onclick=qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Vn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=e[ee]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,u),typeof o=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,o,u);break t}Pe=!0,a in e?e[a]=o:o===!0?e.setAttribute(a,""):Yl(e,a,o)}return}Pe=!0}function On(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",e),be("load",e);var o=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":o=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Xe(e,n,f,v,a,null)}}u&&Xe(e,n,"srcSet",a.srcSet,a,null),o&&Xe(e,n,"src",a.src,a,null);return;case"input":be("invalid",e);var b=f=v=u=null,z=null,$=null;for(o in a)if(a.hasOwnProperty(o)){var dt=a[o];if(dt!=null)switch(o){case"name":u=dt;break;case"type":v=dt;break;case"checked":z=dt;break;case"defaultChecked":$=dt;break;case"value":f=dt;break;case"defaultValue":b=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(s(137,n));break;default:Xe(e,n,o,dt,a,null)}}Fm(e,f,b,z,$,v,u,!1);return;case"select":be("invalid",e),o=v=f=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":f=b;break;case"defaultValue":v=b;break;case"multiple":o=b;default:Xe(e,n,u,b,a,null)}n=f,a=v,e.multiple=!!o,n!=null?dr(e,!!o,n,!1):a!=null&&dr(e,!!o,a,!0);return;case"textarea":be("invalid",e),f=u=o=null;for(v in a)if(a.hasOwnProperty(v)&&(b=a[v],b!=null))switch(v){case"value":o=b;break;case"defaultValue":u=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Xe(e,n,v,b,a,null)}Gm(e,o,u,f);return;case"option":for(z in a)if(a.hasOwnProperty(z)&&(o=a[z],o!=null))switch(z){case"selected":e.selected=o&&typeof o!="function"&&typeof o!="symbol";break;default:Xe(e,n,z,o,a,null)}return;case"dialog":be("beforetoggle",e),be("toggle",e),be("cancel",e),be("close",e);break;case"iframe":case"object":be("load",e);break;case"video":case"audio":for(o=0;o<cl.length;o++)be(cl[o],e);break;case"image":be("error",e),be("load",e);break;case"details":be("toggle",e);break;case"embed":case"source":case"link":be("error",e),be("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(o=a[$],o!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Xe(e,n,$,o,a,null)}return;default:if(lf(n)){for(dt in a)a.hasOwnProperty(dt)&&(o=a[dt],o!==void 0&&rd(e,n,dt,o,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(o=a[b],o!=null&&Xe(e,n,b,o,a,null))}var nM={};function iM(e,n,a,o){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,v=null,b=null,z=null,$=null,dt=null;for(ut in a){var Et=a[ut];if(a.hasOwnProperty(ut)&&Et!=null)switch(ut){case"checked":break;case"value":break;case"defaultValue":z=Et;default:o.hasOwnProperty(ut)||Xe(e,n,ut,null,o,Et)}}for(var K in o){var ut=o[K];if(Et=a[K],o.hasOwnProperty(K)&&(ut!=null||Et!=null))switch(K){case"type":ut!==Et&&(Pe=!0),f=ut;break;case"name":ut!==Et&&(Pe=!0),u=ut;break;case"checked":ut!==Et&&(Pe=!0),$=ut;break;case"defaultChecked":ut!==Et&&(Pe=!0),dt=ut;break;case"value":ut!==Et&&(Pe=!0),v=ut;break;case"defaultValue":ut!==Et&&(Pe=!0),b=ut;break;case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(s(137,n));break;default:ut!==Et&&Xe(e,n,K,ut,o,Et)}}rf(e,v,b,z,$,dt,f,u);return;case"select":ut=v=b=K=null;for(f in a)if(z=a[f],a.hasOwnProperty(f)&&z!=null)switch(f){case"value":break;case"multiple":ut=z;default:o.hasOwnProperty(f)||Xe(e,n,f,null,o,z)}for(u in o)if(f=o[u],z=a[u],o.hasOwnProperty(u)&&(f!=null||z!=null))switch(u){case"value":f!==z&&(Pe=!0),K=f;break;case"defaultValue":f!==z&&(Pe=!0),b=f;break;case"multiple":f!==z&&(Pe=!0),v=f;default:f!==z&&Xe(e,n,u,f,o,z)}n=b,a=v,o=ut,K!=null?dr(e,!!a,K,!1):!!o!=!!a&&(n!=null?dr(e,!!a,n,!0):dr(e,!!a,a?[]:"",!1));return;case"textarea":ut=K=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!o.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Xe(e,n,b,null,o,u)}for(v in o)if(u=o[v],f=a[v],o.hasOwnProperty(v)&&(u!=null||f!=null))switch(v){case"value":u!==f&&(Pe=!0),K=u;break;case"defaultValue":u!==f&&(Pe=!0),ut=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Xe(e,n,v,u,o,f)}Hm(e,K,ut);return;case"option":for(var kt in a)if(K=a[kt],a.hasOwnProperty(kt)&&K!=null&&!o.hasOwnProperty(kt))switch(kt){case"selected":e.selected=!1;break;default:Xe(e,n,kt,null,o,K)}for(z in o)if(K=o[z],ut=a[z],o.hasOwnProperty(z)&&K!==ut&&(K!=null||ut!=null))switch(z){case"selected":K!==ut&&(Pe=!0),e.selected=K&&typeof K!="function"&&typeof K!="symbol";break;default:Xe(e,n,z,K,o,ut)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ne in a)K=a[ne],a.hasOwnProperty(ne)&&K!=null&&!o.hasOwnProperty(ne)&&Xe(e,n,ne,null,o,K);for($ in o)if(K=o[$],ut=a[$],o.hasOwnProperty($)&&K!==ut&&(K!=null||ut!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(s(137,n));break;default:Xe(e,n,$,K,o,ut)}return;default:if(lf(n)){for(var _e in a)K=a[_e],a.hasOwnProperty(_e)&&K!==void 0&&!o.hasOwnProperty(_e)&&rd(e,n,_e,void 0,o,K);for(dt in o)K=o[dt],ut=a[dt],!o.hasOwnProperty(dt)||K===ut||K===void 0&&ut===void 0||rd(e,n,dt,K,o,ut);return}}for(var J in a)K=a[J],a.hasOwnProperty(J)&&K!=null&&!o.hasOwnProperty(J)&&Xe(e,n,J,null,o,K);for(Et in o)K=o[Et],ut=a[Et],!o.hasOwnProperty(Et)||K===ut||K==null&&ut==null||Xe(e,n,Et,K,o,ut)}function Z_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function aM(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),o=0;o<a.length;o++){var u=a[o],f=u.transferSize,v=u.initiatorType,b=u.duration;if(f&&b&&Z_(v)){for(v=0,b=u.responseEnd,o+=1;o<a.length;o++){var z=a[o],$=z.startTime;if($>b)break;var dt=z.transferSize,Et=z.initiatorType;dt&&Z_(Et)&&(z=z.responseEnd,v+=dt*(z<b?1:(b-$)/(z-$)))}if(--o,n+=8*(f+v)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var od=null,ld=null;function fl(e){return e.nodeType===9?e:e.ownerDocument}function K_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Q_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function J_(e,n,a,o){return a=fl(a).createElement(e),a[Ft]=o,a[ee]=n,On(a,e,n),Oe(a),a}function cd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ud=null;function sM(){var e=window.event;return e&&e.type==="popstate"?e===ud?!1:(ud=e,!0):(ud=null,!1)}var fd=typeof setTimeout=="function"?setTimeout:void 0,rM=typeof clearTimeout=="function"?clearTimeout:void 0,$_=typeof Promise=="function"?Promise:void 0,tv=typeof requestAnimationFrame=="function"?requestAnimationFrame:fd,oM=typeof queueMicrotask=="function"?queueMicrotask:typeof $_<"u"?function(e){return $_.resolve(null).then(e).catch(lM)}:fd;function lM(e){setTimeout(function(){throw e})}function ss(e){return e==="head"}function ev(e,n){var a=n,o=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(o===0){e.removeChild(u),Qr(n);return}o--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")o++;else if(a==="html")yd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,yd(a);for(var f=a.firstChild;f;){var v=f.nextSibling,b=f.nodeName;f[Ie]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&yd(e.ownerDocument.body);a=u}while(a);Qr(n)}function nv(e,n){var a=e;e=0;do{var o=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=o}while(a)}function iv(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var o=1;else for(var u=o=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&o++}o===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function av(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function cM(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function hd(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return cM(n,a,e)}function uM(e){return e.documentElement.clientHeight}function fM(e){this.addEventListener("load",e),this.addEventListener("error",e)}function hM(e,n,a,o,u,f,v,b,z){var $=n.nodeType===9?n:n.ownerDocument;try{var dt=$.startViewTransition({update:function(){var K=$.defaultView,ut=K.navigation&&K.navigation.transition,kt=$.fonts.status;o();var ne=[];if(kt==="loaded"&&(uM($),$.fonts.status==="loading"&&ne.push($.fonts.ready)),kt=ne.length,e!==null)for(var _e=e.suspenseyImages,J=0,q=0;q<_e.length;q++){var rt=_e[q];if(!rt.complete){var St=rt.getBoundingClientRect();if(0<St.bottom&&0<St.right&&St.top<K.innerHeight&&St.left<K.innerWidth){if(J+=bv(rt),J>au){ne.length=kt;break}rt=new Promise(fM.bind(rt)),ne.push(rt)}}}if(0<ne.length)return K=Promise.race([Promise.all(ne),new Promise(function(Qt){return setTimeout(Qt,500)})]).then(u,u),(ut?Promise.allSettled([ut.finished,K]):K).then(f,f);if(u(),ut)return ut.finished.then(f,f);f()},types:a});$.__reactViewTransition=dt;var Et=[];return dt.ready.then(function(){for(var K=$.documentElement.getAnimations({subtree:!0}),ut=0;ut<K.length;ut++){var kt=K[ut],ne=kt.effect,_e=ne.pseudoElement;if(_e!=null&&_e.startsWith("::view-transition")){Et.push(kt),kt=ne.getKeyframes();for(var J=_e=void 0,q=!0,rt=0;rt<kt.length;rt++){var St=kt[rt],Qt=St.width;if(_e===void 0)_e=Qt;else if(_e!==Qt){q=!1;break}if(Qt=St.height,J===void 0)J=Qt;else if(J!==Qt){q=!1;break}delete St.width,delete St.height,St.transform==="none"&&delete St.transform}q&&_e!==void 0&&J!==void 0&&(ne.setKeyframes(kt),q=getComputedStyle(ne.target,ne.pseudoElement),q.width!==_e||q.height!==J)&&(q=kt[0],q.width=_e,q.height=J,q=kt[kt.length-1],q.width=_e,q.height=J,ne.setKeyframes(kt))}}v()},function(K){$.__reactViewTransition===dt&&($.__reactViewTransition=null);try{if(typeof K=="object"&&K!==null)switch(K.name){case"InvalidStateError":(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null)}K!==null&&z(K)}finally{o(),u(),v()}}),dt.finished.finally(function(){for(var K=0;K<Et.length;K++)Et[K].cancel();$.__reactViewTransition===dt&&($.__reactViewTransition=null),b()}),dt}catch{return o(),u(),v(),null}}function Zs(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Zs.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Zs.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),o=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===e&&f.pseudoElement===n&&o.push(a[u])}return o},Zs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function sv(e){return{name:e,group:new Zs("group",e),imagePair:new Zs("image-pair",e),old:new Zs("old",e),new:new Zs("new",e)}}function fi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}fi.prototype.addEventListener=function(e,n,a){var o=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(o=a.signal||null,o!==null&&o.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(ov(f,e,n,a)===-1){var v=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(z){v.removeEventListener(e,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),o!==null&&(u=v.removeEventListener.bind(v,e,n,a),o.addEventListener("abort",u,{once:!0}),u=o.removeEventListener.bind(o,"abort",u)),o=jr(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:u}),g(this._fragmentFiber.child,!1,dM,e,b,o)}this._eventListeners=f}};function dM(e,n,a,o){return M(e).addEventListener(n,a,o),!1}fi.prototype.removeEventListener=function(e,n,a){var o=this._eventListeners;if(o!==null&&(n=ov(o,e,n,a),n!==-1)){var u=o[n];a=u.attachedListener;var f=u.cleanup;u=jr(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,pM,e,a,u),o.splice(n,1),f!==null&&f()}};function pM(e,n,a,o){return M(e).removeEventListener(n,a,o),!1}function jr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function rv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function ov(e,n,a,o){if(e.length===0)return-1;o=rv(o);for(var u=0;u<e.length;u++){var f=e[u];if(f.type===n&&f.listener===a&&rv(f.optionsOrUseCapture)===o)return u}return-1}fi.prototype.dispatchEvent=function(e){var n=y(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var o=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];o.addEventListener(f.type,f.attachedListener,jr(f.optionsOrUseCapture))}if(n.appendChild(o),e=o.dispatchEvent(e),a)for(u=0;u<a.length;u++)f=a[u],o.removeEventListener(f.type,f.attachedListener,jr(f.optionsOrUseCapture));return n.removeChild(o),e}return n.dispatchEvent(e)},fi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,lv,e,void 0,void 0)};function lv(e,n){return e.tag===6?!1:(e=M(e),AM(e,n))}fi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,dd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!lv(n[a],e);a--);};function dd(e,n){return n.push(e),!1}fi.prototype.blur=function(){var e=y(this._fragmentFiber);e!==null&&(e=M(e),e=fl(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,mM,e,void 0,void 0))};function mM(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}fi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,gM,e,void 0,void 0)};function gM(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}fi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,_M,e,void 0,void 0);for(var a=n=0;a<zi.length;a++){var o=zi[a];o.fragmentInstance===this&&o.observer===e?e.unobserve(o.instance):zi[n++]=o}zi.length=n}};function _M(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var zi=[],pd=!1;function vM(e,n,a){zi.push({fragmentInstance:e,observer:n,instance:a}),pd||(pd=!0,RM(function(){pd=!1;var o=zi;zi=[];for(var u=0;u<o.length;u++){var f=o[u];f.observer.unobserve(f.instance)}}))}fi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,yM,e,void 0,void 0),e};function yM(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}fi.prototype.getRootNode=function(e){var n=y(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},fi.prototype.compareDocumentPosition=function(e){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,dd,a,void 0,void 0);var o=M(n);if(a.length===0){if(a=o,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=o=a.compareDocumentPosition(e);return a===e?u=Node.DOCUMENT_POSITION_CONTAINS:o&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:o;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;o=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(e),b=u.compareDocumentPosition(e),z=v&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=o&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=o&&n===e||f&&u===e||z||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!o&&n===e||!f&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||xM(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function xM(e,n,a,o,u){var f=Be(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=y(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=P(a,f,F),n===null?n=!1:(g(n,!0,N,f,a),f=x,x=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===o)&&(n=P(o,f,F),n===null?n=!1:(g(n,!0,A,f,o),f=x,L=x=null,n=f!==null)),n):!1}function cv(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,dd,n,void 0,void 0);var a=e!==!1;if(n.length===0){var o=E(this._fragmentFiber);if(o=a?o[1]||o[0]||y(this._fragmentFiber):o[0]||o[1],o===null)return;if(o.tag===6){e=M(o),cv(e,a);return}if(o=M(o),o.nodeType!==9){if(o.nodeType===11){a="host"in o?o.host:null,a!==null&&a.scrollIntoView(e);return}o.scrollIntoView(e)}}for(o=a?n.length-1:0;o!==(a?-1:n.length);){var u=n[o];u.tag===6?(u=M(u),cv(u,a)):M(u).scrollIntoView(e),o+=a?-1:1}};function SM(e,n){return e=M(e),uv(e,n),!1}function uv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function fv(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];e.addEventListener(u.type,u.attachedListener,jr(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,b=0;b<zi.length;b++){var z=zi[b];(z.fragmentInstance!==n||z.observer!==f||z.instance!==e)&&(zi[v++]=z)}zi.length=v,f.observe(e)}),uv(e,n))}function MM(e,n){var a=n._eventListeners;if(a!==null)for(var o=0;o<a.length;o++){var u=a[o];e.removeEventListener(u.type,u.attachedListener,jr(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?vM(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function md(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":md(a),le(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function EM(e,n,a,o){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!o&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(o){if(!e[Ie])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=Ei(e.nextSibling),e===null)break}return null}function TM(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ei(e.nextSibling),e===null))return null;return e}function hv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ei(e.nextSibling),e===null))return null;return e}function gd(e){return e.data==="$?"||e.data==="$~"}function _d(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function bM(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var o=function(){n(),a.removeEventListener("DOMContentLoaded",o)};a.addEventListener("DOMContentLoaded",o),e._reactRetry=o}}function Ei(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var vd=null;function dv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ei(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function pv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function AM(e,n){function a(){o=!0}if(e.ownerDocument.activeElement===e)return!0;var o=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return o}function RM(e){tv(function(){tv(function(n){return e(n)})})}function mv(e,n,a){switch(n=fl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function gv(e,n,a){for(var o in a){var u=a[o];a.hasOwnProperty(o)&&u!=null&&Xe(e,n,o,null,nM,u)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===qi&&(e.onclick=null),le(e)}function yd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);le(e)}var Ti=new Map,_v=new Set;function hl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ta=Vt.d;Vt.d={f:CM,r:wM,D:DM,C:NM,L:UM,m:LM,X:PM,S:OM,M:zM};function CM(){var e=Ta.f(),n=Zc();return e||n}function wM(e){var n=xe(e);n!==null&&n.tag===5&&n.type==="form"?yg(n):Ta.r(e)}var qr=typeof document>"u"?null:document;function vv(e,n,a){var o=qr;if(o&&typeof n=="string"&&n){var u=gi(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),_v.has(u)||(_v.add(u),e={rel:e,crossOrigin:a,href:n},o.querySelector(u)===null&&(n=o.createElement("link"),On(n,"link",e),Oe(n),o.head.appendChild(n)))}}function DM(e){Ta.D(e),vv("dns-prefetch",e,null)}function NM(e,n){Ta.C(e,n),vv("preconnect",e,n)}function UM(e,n,a){Ta.L(e,n,a);var o=qr;if(o&&e&&n){var u='link[rel="preload"][as="'+gi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+gi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+gi(a.imageSizes)+'"]')):u+='[href="'+gi(e)+'"]';var f=u;switch(n){case"style":f=Yr(e);break;case"script":f=Wr(e)}if(!(Ti.has(f)||(e=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Ti.set(f,e),o.querySelector(u)!==null||n==="style"&&o.querySelector(dl(f))||n==="script"&&o.querySelector(pl(f))))){var v=o.createElement("link");On(v,"link",e),n==="style"&&(v[Le]=!0,v.onload=v.onerror=function(){Ba(v)}),Oe(v),o.head.appendChild(v)}}}function LM(e,n){Ta.m(e,n);var a=qr;if(a&&e){var o=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+gi(o)+'"][href="'+gi(e)+'"]',f=u;switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Wr(e)}if(!Ti.has(f)&&(e=O({rel:"modulepreload",href:e},n),Ti.set(f,e),a.querySelector(u)===null)){switch(o){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(pl(f)))return}o=a.createElement("link"),On(o,"link",e),Oe(o),a.head.appendChild(o)}}}function OM(e,n,a){Ta.S(e,n,a);var o=qr;if(o&&e){var u=ii(o).hoistableStyles,f=Yr(e);n=n||"default";var v=u.get(f);if(!v){var b={loading:0,preload:null};if(v=o.querySelector(dl(f)))b.loading=5;else{e=O({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Ti.get(f))&&xd(e,a);var z=v=o.createElement("link");Oe(z),On(z,"link",e),z._p=new Promise(function($,dt){z.onload=$,z.onerror=dt}),z.addEventListener("load",function(){b.loading|=1}),z.addEventListener("error",function(){b.loading|=2}),b.loading|=4,nu(v,n,o)}v={type:"stylesheet",instance:v,count:1,state:b},u.set(f,v)}}}function PM(e,n){Ta.X(e,n);var a=qr;if(a&&e){var o=ii(a).hoistableScripts,u=Wr(e),f=o.get(u);f||(f=a.querySelector(pl(u)),f||(e=O({src:e,async:!0},n),(n=Ti.get(u))&&Sd(e,n),f=a.createElement("script"),Oe(f),On(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function zM(e,n){Ta.M(e,n);var a=qr;if(a&&e){var o=ii(a).hoistableScripts,u=Wr(e),f=o.get(u);f||(f=a.querySelector(pl(u)),f||(e=O({src:e,async:!0,type:"module"},n),(n=Ti.get(u))&&Sd(e,n),f=a.createElement("script"),Oe(f),On(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},o.set(u,f))}}function yv(e,n,a,o){var u=(u=Nt.current)?hl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Yr(a.href),n=ii(u).hoistableStyles,o=n.get(a),o||(o={type:"style",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Yr(a.href);var f=ii(u).hoistableStyles,v=f.get(e);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,v),(f=u.querySelector(dl(e)))?f._p||(v.instance=f,v.state.loading=5):(f=Ti.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ti.set(e,f)),IM(u,e,f,v.state))),n&&o===null)throw Error(s(528,""));return v}if(n&&o!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Wr(a),n=ii(u).hoistableScripts,o=n.get(a),o||(o={type:"script",instance:null,count:0,state:null},n.set(a,o)),o):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Yr(e){return'href="'+gi(e)+'"'}function dl(e){return'link[rel="stylesheet"]['+e+"]"}function xv(e){return O({},e,{"data-precedence":e.precedence,precedence:null})}function IM(e,n,a,o){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Le]!==!0){o.loading=1;return}}else n=e.createElement("link"),n[Le]=!0,n.onload=n.onerror=Ba.bind(null,n),On(n,"link",a),Oe(n),e.head.appendChild(n);o.preload=n,n.addEventListener("load",function(){return o.loading|=1}),n.addEventListener("error",function(){return o.loading|=2})}function Wr(e){return'[src="'+gi(e)+'"]'}function pl(e){return"script[async]"+e}function Sv(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var o=e.querySelector('style[data-href~="'+gi(a.href)+'"]');if(o)return n.instance=o,Oe(o),o;var u=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return o=(e.ownerDocument||e).createElement("style"),Oe(o),On(o,"style",u),nu(o,a.precedence,e),n.instance=o;case"stylesheet":u=Yr(a.href);var f=e.querySelector(dl(u));if(f)return n.state.loading|=4,n.instance=f,Oe(f),f;o=xv(a),(u=Ti.get(u))&&xd(o,u),f=(e.ownerDocument||e).createElement("link"),Oe(f);var v=f;return v._p=new Promise(function(b,z){v.onload=b,v.onerror=z}),On(f,"link",o),n.state.loading|=4,nu(f,a.precedence,e),n.instance=f;case"script":return f=Wr(a.src),(u=e.querySelector(pl(f)))?(n.instance=u,Oe(u),u):(o=a,(u=Ti.get(f))&&(o=O({},a),Sd(o,u)),e=e.ownerDocument||e,u=e.createElement("script"),Oe(u),On(u,"link",o),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(o=n.instance,n.state.loading|=4,nu(o,a.precedence,e));return n.instance}function nu(e,n,a){for(var o=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=o.length?o[o.length-1]:null,f=u,v=0;v<o.length;v++){var b=o[v];if(b.dataset.precedence===n)f=b;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function xd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Sd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var iu=null;function Mv(e,n,a){if(iu===null){var o=new Map,u=iu=new Map;u.set(a,o)}else u=iu,o=u.get(a),o||(o=new Map,u.set(a,o));if(o.has(e))return o;for(o.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[Ie]||f[Ft]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=e+v;var b=o.get(v);b?b.push(f):o.set(v,[f])}}return o}function Md(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function BM(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Ev(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Tv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function bv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Av(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=bv(n),e.suspenseyImages.push(n)),e=GM.bind(e),n.decode().then(e,e))}function FM(e,n,a,o){if(a.type==="stylesheet"&&(typeof o.media!="string"||matchMedia(o.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Yr(o.href),f=n.querySelector(dl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=ml.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Oe(f);return}f=n.ownerDocument||n,o=xv(o),(u=Ti.get(u))&&xd(o,u),f=f.createElement("link"),Oe(f);var v=f;v._p=new Promise(function(b,z){v.onload=b,v.onerror=z}),On(f,"link",o),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=ml.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var au=0;function HM(e,n){return e.stylesheets&&e.count===0&&ru(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var o=setTimeout(function(){if(e.stylesheets&&ru(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&au===0&&(au=62500*aM());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ru(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>au?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(o),clearTimeout(u)}}:null}function Rv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ru(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function ml(){this.count--,Rv(this)}function GM(){this.imgCount--,Rv(this)}var su=null;function ru(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,su=new Map,n.forEach(VM,e),su=null,ml.call(e))}function VM(e,n){if(!(n.state.loading&4)){var a=su.get(e);if(a)var o=a.get(null);else{a=new Map,su.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var v=u[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),o=v)}o&&a.set(null,o)}u=n.instance,v=u.getAttribute("data-precedence"),f=a.get(v)||o,f===o&&a.set(null,u),a.set(v,u),this.count++,o=ml.bind(this),u.addEventListener("load",o),u.addEventListener("error",o),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Zr={$$typeof:nt,Provider:null,Consumer:null,_currentValue:B,_currentValue2:B,_threadCount:0};function kM(e,n,a,o,u,f,v,b,z){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Do(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Do(0),this.hiddenUpdates=Do(null),this.identifierPrefix=o,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function Cv(e,n,a,o,u,f,v,b,z,$,dt,Et){return e=new kM(e,n,a,v,z,$,dt,Et,b),n=1,f===!0&&(n|=24),f=Wn(3,null,null,n),e.current=f,f.stateNode=e,n=If(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:o,isDehydrated:a,cache:n},Gf(f),e}function wv(e){return e?(e=Sr,e):Sr}function Dv(e,n,a,o,u,f){u=wv(u),o.context===null?o.context=u:o.pendingContext=u,o=Ya(n),o.payload={element:a},f=f===void 0?null:f,f!==null&&(o.callback=f),a=Wa(e,o,n),a!==null&&(Jn(a,e,n),qo(a,e,n))}function Nv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Ed(e,n){Nv(e,n),(e=e.alternate)&&Nv(e,n)}function Uv(e){if(e.tag===13||e.tag===31){var n=Us(e,67108864);n!==null&&Jn(n,e,67108864),Ed(e,67108864)}}function Lv(e){if(e.tag===13||e.tag===31){var n=ui();n=vt(n);var a=Us(e,n);a!==null&&Jn(a,e,n),Ed(e,n)}}var Kr=!0;function XM(e,n,a,o){var u=Rt.T;Rt.T=null;var f=Vt.p;try{Vt.p=2,Td(e,n,a,o)}finally{Vt.p=f,Rt.T=u}}function jM(e,n,a,o){var u=Rt.T;Rt.T=null;var f=Vt.p;try{Vt.p=8,Td(e,n,a,o)}finally{Vt.p=f,Rt.T=u}}function Td(e,n,a,o){if(Kr){var u=bd(o);if(u===null)sd(e,n,o,ou,a),Pv(e,o);else if(YM(u,e,n,a,o))o.stopPropagation();else if(Pv(e,o),n&4&&-1<qM.indexOf(e)){for(;u!==null;){var f=xe(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=mi(f.pendingLanes);if(v!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;v;){var z=1<<31-In(v);b.entanglements[1]|=z,v&=~z}na(f),(Fe&6)===0&&(qc=Y()+500,ll(0))}}break;case 31:case 13:b=Us(f,2),b!==null&&Jn(b,f,2),Zc(),Ed(f,2)}if(f=bd(o),f===null&&sd(e,n,o,ou,a),f===u)break;u=f}u!==null&&o.stopPropagation()}else sd(e,n,o,null,a)}}function bd(e){return e=uf(e),Ad(e)}var ou=null;function Ad(e){if(ou=null,e=Be(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return ou=e,null}function Ov(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(zt()){case Gt:return 2;case $t:return 8;case Ut:case At:return 32;case ie:return 268435456;default:return 32}default:return 32}}var Rd=!1,rs=null,os=null,ls=null,gl=new Map,_l=new Map,cs=[],qM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Pv(e,n){switch(e){case"focusin":case"focusout":rs=null;break;case"dragenter":case"dragleave":os=null;break;case"mouseover":case"mouseout":ls=null;break;case"pointerover":case"pointerout":gl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":_l.delete(n.pointerId)}}function vl(e,n,a,o,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:o,nativeEvent:f,targetContainers:[u]},n!==null&&(n=xe(n),n!==null&&Uv(n)),e):(e.eventSystemFlags|=o,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function YM(e,n,a,o,u){switch(n){case"focusin":return rs=vl(rs,e,n,a,o,u),!0;case"dragenter":return os=vl(os,e,n,a,o,u),!0;case"mouseover":return ls=vl(ls,e,n,a,o,u),!0;case"pointerover":var f=u.pointerId;return gl.set(f,vl(gl.get(f)||null,e,n,a,o,u)),!0;case"gotpointercapture":return f=u.pointerId,_l.set(f,vl(_l.get(f)||null,e,n,a,o,u)),!0}return!1}function zv(e){var n=Be(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,qt(e.priority,function(){Lv(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,qt(e.priority,function(){Lv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function lu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=bd(e.nativeEvent);if(a===null){a=e.nativeEvent;var o=new a.constructor(a.type,a);cf=o,a.target.dispatchEvent(o),cf=null}else return n=xe(a),n!==null&&Uv(n),e.blockedOn=a,!1;n.shift()}return!0}function Iv(e,n,a){lu(e)&&a.delete(n)}function WM(){Rd=!1,rs!==null&&lu(rs)&&(rs=null),os!==null&&lu(os)&&(os=null),ls!==null&&lu(ls)&&(ls=null),gl.forEach(Iv),_l.forEach(Iv)}function cu(e,n){e.blockedOn===n&&(e.blockedOn=null,Rd||(Rd=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,WM)))}var uu=null;function Bv(e){uu!==e&&(uu=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){uu===e&&(uu=null);for(var n=0;n<e.length;n+=3){var a=e[n],o=e[n+1],u=e[n+2];if(typeof o!="function"){if(Ad(o||a)===null)continue;break}var f=xe(a);f!==null&&(e.splice(n,3),n-=3,lh(f,{pending:!0,data:u,method:a.method,action:o},o,u))}}))}function Qr(e){function n(z){return cu(z,e)}rs!==null&&cu(rs,e),os!==null&&cu(os,e),ls!==null&&cu(ls,e),gl.forEach(n),_l.forEach(n);for(var a=0;a<cs.length;a++){var o=cs[a];o.blockedOn===e&&(o.blockedOn=null)}for(;0<cs.length&&(a=cs[0],a.blockedOn===null);)zv(a),a.blockedOn===null&&cs.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(o=0;o<a.length;o+=3){var u=a[o],f=a[o+1],v=u[ee]||null;if(typeof f=="function")v||Bv(a);else if(v){var b=null;if(f&&f.hasAttribute("formAction")){if(u=f,v=f[ee]||null)b=v.formAction;else if(Ad(u)!==null)continue}else b=v.action;typeof b=="function"?a[o+1]=b:(a.splice(o,3),o-=3),Bv(a)}}}function Fv(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),o||setTimeout(a,20)}function a(){if(!o&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var o=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){o=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Cd(e){this._internalRoot=e}fu.prototype.render=Cd.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,o=ui();Dv(a,o,e,n,null,null)},fu.prototype.unmount=Cd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Dv(e.current,2,null,e,null,null),Zc(),n[ce]=null}};function fu(e){this._internalRoot=e}fu.prototype.unstable_scheduleHydration=function(e){if(e){var n=Pt();e={blockedOn:null,target:e,priority:n};for(var a=0;a<cs.length&&n!==0&&n<cs[a].priority;a++);cs.splice(a,0,e),a===0&&zv(e)}};var Hv=t.version;if(Hv!=="19.3.1")throw Error(s(527,Hv,"19.3.1"));Vt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var ZM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Rt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var hu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!hu.isDisabled&&hu.supportsFiber)try{Re=hu.inject(ZM),nn=hu}catch{}}return xl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,o="",u=wg,f=Dg,v=Ng;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=Cv(e,1,!1,null,null,a,o,null,u,f,v,Fv),e[ce]=n.current,ad(e),new Cd(n)},xl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var o=!1,u="",f=wg,v=Dg,b=Ng,z=null;return a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=Cv(e,1,!0,n,a??null,o,u,z,f,v,b,Fv),n.context=wv(null),a=n.current,o=ui(),o=vt(o),u=Ya(o),u.callback=null,Wa(a,u,o),a=o,n.current.lanes=a,ws(n,a),na(n),e[ce]=n.current,ad(e),new fu(n)},xl.version="19.3.1",xl}var Qv;function oE(){if(Qv)return Nd.exports;Qv=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Nd.exports=rE(),Nd.exports}var lE=oE();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cE=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Mx=(...r)=>r.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var uE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fE=Ue.forwardRef(({color:r="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:h,...d},p)=>Ue.createElement("svg",{ref:p,...uE,width:t,height:t,stroke:r,strokeWidth:s?Number(i)*24/Number(t):i,className:Mx("lucide",l),...d},[...h.map(([m,_])=>Ue.createElement(m,_)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ae=(r,t)=>{const i=Ue.forwardRef(({className:s,...l},c)=>Ue.createElement(fE,{ref:c,iconNode:t,className:Mx(`lucide-${cE(r)}`,s),...l}));return i.displayName=`${r}`,i};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jv=Ae("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hE=Ae("BriefcaseBusiness",[["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2",key:"1ksdt3"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0",key:"12hx5q"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pd=Ae("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $v=Ae("ChartNoAxesCombined",[["path",{d:"M12 16v5",key:"zza2cw"}],["path",{d:"M16 14v7",key:"1g90b9"}],["path",{d:"M20 10v11",key:"1iqoj0"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15",key:"1fw8x9"}],["path",{d:"M4 18v3",key:"1yp0dc"}],["path",{d:"M8 14v7",key:"n3cwzv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zd=Ae("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dE=Ae("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=Ae("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pE=Ae("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mE=Ae("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gE=Ae("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _E=Ae("Factory",[["path",{d:"M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",key:"159hny"}],["path",{d:"M17 18h1",key:"uldtlt"}],["path",{d:"M12 18h1",key:"s9uhes"}],["path",{d:"M7 18h1",key:"1neino"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vE=Ae("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yE=Ae("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=Ae("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xE=Ae("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SE=Ae("Leaf",[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=Ae("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ME=Ae("Map",[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EE=Ae("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TE=Ae("MousePointer2",[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bE=Ae("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AE=Ae("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=Ae("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ex=Ae("Route",[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RE=Ae("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=Ae("Share2",[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CE=Ae("Smile",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2",key:"1y1vjs"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9",key:"yxxnd0"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9",key:"1p4y9e"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wE=Ae("Store",[["path",{d:"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7",key:"ztvudi"}],["path",{d:"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",key:"1b2hhj"}],["path",{d:"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4",key:"2ebpfo"}],["path",{d:"M2 7h20",key:"1fcdvo"}],["path",{d:"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7",key:"6c3vgh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DE=Ae("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tx=Ae("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NE=Ae("TreePine",[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z",key:"cpyugq"}],["path",{d:"M12 22v-3",key:"kmzjlo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=Ae("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UE=Ae("Undo2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LE=Ae("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ry=Ae("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sl=Ae("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fu=Ae("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),vn=20,Ai=vn*vn,$u=["empty","road","home","shop","factory","park","power"],ia={empty:{name:"Пусто",cost:0,maintenance:0,demand:0,capacity:0,jobs:0,color:"#8ba66b",description:"Свободная земля"},road:{name:"Дорога",cost:90,maintenance:1,demand:0,capacity:0,jobs:0,color:"#929d9b",description:"Связь районов и передача энергии"},home:{name:"Жильё",cost:850,maintenance:2,demand:4,capacity:24,jobs:0,color:"#81c2a4",description:"До 24 жителей"},shop:{name:"Коммерция",cost:1250,maintenance:3,demand:6,capacity:0,jobs:18,color:"#6bb5dd",description:"18 рабочих мест"},factory:{name:"Промышленность",cost:1800,maintenance:4,demand:10,capacity:0,jobs:36,color:"#e49b69",description:"36 мест, но загрязняет воздух"},park:{name:"Парк",cost:350,maintenance:2,demand:0,capacity:0,jobs:0,color:"#a0c66e",description:"Улучшает экологию и комфорт"},power:{name:"Электростанция",cost:2300,maintenance:8,demand:0,capacity:0,jobs:8,color:"#e6c76a",description:"120 единиц энергии через дороги"}};function go(r){const t=r%vn,i=Math.floor(r/vn);return[t>0?r-1:-1,t<vn-1?r+1:-1,i>0?r-vn:-1,i<vn-1?r+vn:-1].filter(s=>s>=0)}function yp(r){const{tiles:t}=r,i=Array(Ai).fill(-1),s=[],l=[],c=Array(Ai).fill(!1),h=Array(Ai).fill(!1);for(let k=0;k<Ai;k++){if(t[k]!=="road"||i[k]!==-1)continue;const st=s.length;s.push(0),l.push(0);const ft=[k];i[k]=st;for(let nt=0;nt<ft.length;nt++)for(const X of go(ft[nt]))t[X]==="road"&&i[X]===-1&&(i[X]=st,ft.push(X))}const d=t.map((k,st)=>k==="road"?i[st]:go(st).map(ft=>i[ft]).find(ft=>ft>=0)??-1),p=Object.fromEntries($u.map(k=>[k,0]));let m=0,_=0,g=0,y=0,S=0,E=0,R=0,M=0,x=0;for(let k=0;k<Ai;k++){const st=t[k],ft=ia[st],nt=d[k];p[st]++,c[k]=nt>=0,x+=ft.maintenance,m+=ft.demand,st==="power"&&nt>=0&&(s[nt]+=120,_+=120),nt>=0&&(l[nt]+=ft.demand,g+=ft.demand)}const L=[...s];for(let k=0;k<Ai;k++){const st=t[k],ft=ia[st],nt=d[k];st!=="empty"&&(st!=="road"&&nt<0&&R++,h[k]=nt>=0&&(ft.demand===0?st==="power"||s[nt]>0:L[nt]>=ft.demand),ft.demand&&h[k]?(L[nt]-=ft.demand,y+=ft.demand):ft.demand&&nt>=0&&M++,st==="park"&&c[k]&&(h[k]=!0),c[k]&&h[k]&&(S+=ft.capacity,E+=ft.jobs))}const N=t.filter((k,st)=>k==="factory"&&h[st]).length,A=t.filter((k,st)=>k==="park"&&c[st]).length;let F=0,P=0;for(let k=0;k<Ai;k++)if(t[k]==="home"&&h[k]){P++;const st=k%vn,ft=Math.floor(k/vn);t.some((nt,X)=>nt==="park"&&c[X]&&Math.abs(X%vn-st)+Math.abs(Math.floor(X/vn)-ft)<=3)&&F++}const O=Math.max(0,Math.min(100,85+A*2-N*4-p.road*.15)),I=r.population?Math.min(1,E/Math.max(1,r.population*.52)):1,w=Math.round(Math.max(0,Math.min(100,45+O*.32+I*20+(P?F/P*10:0)-(r.tax-8)*2-R*1.5-M*2))),C=t.filter((k,st)=>(k==="shop"||k==="factory")&&h[st]).length,G=Math.round(r.population*r.tax/100*8+Math.min(E,Math.round(r.population*.52))*2+C*9);return{road:c,powered:h,demand:m,generation:_,connectedDemand:g,served:y,capacity:S,jobs:E,ecology:Math.round(O),happiness:w,income:G,expense:x,unconnected:R,unpowered:M,counts:p}}function bx(){return{version:1,tiles:Array(Ai).fill("empty"),budget:4e4,population:0,hour:8,tax:8,history:[]}}function xp(){const r=bx(),t=(i,s,l)=>{r.tiles[s*vn+i]=l};for(let i=2;i<=17;i++)t(i,6,"road"),t(i,12,"road");for(let i=2;i<=16;i++)t(6,i,"road"),t(13,i,"road");for(const i of[3,4,5,7,8,9,10,11,12,14,15,16])t(i,5,i%4===0?"park":"home"),t(i,7,i%3===0?"shop":"home"),t(i,11,i>=14?"factory":"shop"),t(i,13,i>=14?"factory":i%2?"home":"park");for(const i of[3,4,8,9,10,14,15])t(5,i,i%3===0?"park":"home"),t(7,i,i%2?"home":"shop"),t(12,i,i<7?"home":"shop"),t(14,i,i>=8?"factory":"home");return t(3,6,"road"),t(2,5,"power"),t(17,7,"power"),t(17,13,"power"),t(13,16,"road"),t(12,16,"power"),t(6,2,"road"),t(5,2,"power"),r.budget=58200,r.population=312,r.hour=10,r.history=Array.from({length:8},(i,s)=>({hour:s+2,budget:55e3+s*400,population:256+s*8,happiness:74+s%4})),r}function OE(r){const t=yp(r),i=Math.floor(t.capacity*(.45+t.happiness/200)*Math.min(1,.45+t.jobs/Math.max(1,t.capacity*.52))),s=Math.sign(i-r.population)*Math.min(Math.abs(i-r.population),Math.max(1,Math.ceil(Math.abs(i-r.population)*.065))),l=Math.max(0,Math.min(t.capacity,r.population+s)),c=r.hour+1,h=Math.max(-1e9,Math.min(1e9,r.budget+t.income-t.expense)),d={...r,population:l,budget:h,hour:c};return{...d,history:[...r.history,{hour:c,budget:h,population:l,happiness:yp(d).happiness}].slice(-48)}}function PE(r,t,i){if(!Number.isInteger(t)||t<0||t>=Ai||!$u.includes(i))return{city:r,error:"Недопустимая клетка"};const s=r.tiles[t];if(s===i)return{city:r,error:"Здесь уже находится этот объект"};if(i!=="empty"&&s!=="empty")return{city:r,error:"Сначала снесите существующий объект"};const l=i==="empty"?-20:-ia[i].cost;if(r.budget+l<0&&i!=="empty")return{city:r,error:"Недостаточно средств"};const c=[...r.tiles];return c[t]=i,{city:{...r,tiles:c,budget:r.budget+l},undo:{index:t,before:s,after:i,delta:l}}}function zE(r,t){if(r.tiles[t.index]!==t.after)return r;const i=[...r.tiles];return i[t.index]=t.before,{...r,tiles:i,budget:r.budget-t.delta}}const fs=(r,t,i)=>typeof r=="number"&&Number.isFinite(r)&&r>=t&&r<=i&&Number.isInteger(r);function Ax(r){const t={v:1,t:r.tiles.map(i=>$u.indexOf(i)).join(""),b:r.budget,p:r.population,h:r.hour,r:r.tax,s:r.history.map(i=>[i.hour,i.budget,i.population,i.happiness])};return btoa(JSON.stringify(t)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Rx(r){if(typeof r!="string"||r.length>12e3||!/^[A-Za-z0-9_-]+$/.test(r))throw new Error("Некорректное сохранение");const t=JSON.parse(atob(r.replace(/-/g,"+").replace(/_/g,"/")));if(!t||t.v!==1||typeof t.t!="string"||t.t.length!==Ai||!/^[0-6]+$/.test(t.t)||!fs(t.b,-1e9,1e9)||!fs(t.p,0,Ai*24)||!fs(t.h,0,1e9)||!fs(t.r,0,20)||!Array.isArray(t.s)||t.s.length>48)throw new Error("Некорректное сохранение");const i=t.s.map(s=>{if(!Array.isArray(s)||s.length!==4||!fs(s[0],0,1e9)||!fs(s[1],-1e9,1e9)||!fs(s[2],0,Ai*24)||!fs(s[3],0,100))throw new Error("Повреждена история");return{hour:s[0],budget:s[1],population:s[2],happiness:s[3]}});return{version:1,tiles:[...t.t].map(s=>$u[Number(s)]),budget:t.b,population:t.p,hour:t.h,tax:t.r,history:i}}function IE(r,t){const i=new URL(t);return i.hash="city="+Ax(r),i.href}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mm="180",_o={ROTATE:0,DOLLY:1,PAN:2},ho={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},BE=0,oy=1,FE=2,Cx=1,wx=2,Da=3,Es=0,ei=1,pi=2,Ss=0,vo=1,ly=2,cy=3,uy=4,HE=5,ir=100,GE=101,VE=102,kE=103,XE=104,jE=200,qE=201,YE=202,WE=203,Sp=204,Mp=205,ZE=206,KE=207,QE=208,JE=209,$E=210,tT=211,eT=212,nT=213,iT=214,Ep=0,Tp=1,bp=2,xo=3,Ap=4,Rp=5,Cp=6,wp=7,Dx=0,aT=1,sT=2,Ms=0,rT=1,oT=2,lT=3,Nx=4,cT=5,uT=6,fT=7,Ux=300,So=301,Mo=302,Dp=303,Np=304,tf=306,Up=1e3,rr=1001,Lp=1002,Vi=1003,hT=1004,du=1005,sa=1006,Id=1007,or=1008,oa=1009,Lx=1010,Ox=1011,Ul=1012,gm=1013,lr=1014,La=1015,Hl=1016,_m=1017,vm=1018,Ll=1020,Px=35902,zx=35899,Ix=1021,Bx=1022,Gi=1023,Ol=1026,Pl=1027,Fx=1028,ym=1029,Hx=1030,xm=1031,Sm=1033,Hu=33776,Gu=33777,Vu=33778,ku=33779,Op=35840,Pp=35841,zp=35842,Ip=35843,Bp=36196,Fp=37492,Hp=37496,Gp=37808,Vp=37809,kp=37810,Xp=37811,jp=37812,qp=37813,Yp=37814,Wp=37815,Zp=37816,Kp=37817,Qp=37818,Jp=37819,$p=37820,tm=37821,em=36492,nm=36494,im=36495,am=36283,sm=36284,rm=36285,om=36286,dT=3200,pT=3201,Gx=0,mT=1,ys="",Ri="srgb",Eo="srgb-linear",Yu="linear",Ye="srgb",Jr=7680,fy=519,gT=512,_T=513,vT=514,Vx=515,yT=516,xT=517,ST=518,MT=519,hy=35044,dy="300 es",ra=2e3,Wu=2001;class fr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xu=Math.PI/180,lm=180/Math.PI;function Ro(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Hn[r&255]+Hn[r>>8&255]+Hn[r>>16&255]+Hn[r>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[i&63|128]+Hn[i>>8&255]+"-"+Hn[i>>16&255]+Hn[i>>24&255]+Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]).toLowerCase()}function Me(r,t,i){return Math.max(t,Math.min(i,r))}function ET(r,t){return(r%t+t)%t}function Bd(r,t,i){return(1-i)*r+i*t}function Ml(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function $n(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const TT={DEG2RAD:Xu};class It{constructor(t=0,i=0){It.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Me(this.x,t.x,i.x),this.y=Me(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Me(this.x,t,i),this.y=Me(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Me(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*s-h*l+t.x,this.y=c*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ts{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,h,d){let p=s[l+0],m=s[l+1],_=s[l+2],g=s[l+3];const y=c[h+0],S=c[h+1],E=c[h+2],R=c[h+3];if(d===0){t[i+0]=p,t[i+1]=m,t[i+2]=_,t[i+3]=g;return}if(d===1){t[i+0]=y,t[i+1]=S,t[i+2]=E,t[i+3]=R;return}if(g!==R||p!==y||m!==S||_!==E){let M=1-d;const x=p*y+m*S+_*E+g*R,L=x>=0?1:-1,N=1-x*x;if(N>Number.EPSILON){const F=Math.sqrt(N),P=Math.atan2(F,x*L);M=Math.sin(M*P)/F,d=Math.sin(d*P)/F}const A=d*L;if(p=p*M+y*A,m=m*M+S*A,_=_*M+E*A,g=g*M+R*A,M===1-d){const F=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=F,m*=F,_*=F,g*=F}}t[i]=p,t[i+1]=m,t[i+2]=_,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,l,c,h){const d=s[l],p=s[l+1],m=s[l+2],_=s[l+3],g=c[h],y=c[h+1],S=c[h+2],E=c[h+3];return t[i]=d*E+_*g+p*S-m*y,t[i+1]=p*E+_*y+m*g-d*S,t[i+2]=m*E+_*S+d*y-p*g,t[i+3]=_*E-d*g-p*y-m*S,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,p=Math.sin,m=d(s/2),_=d(l/2),g=d(c/2),y=p(s/2),S=p(l/2),E=p(c/2);switch(h){case"XYZ":this._x=y*_*g+m*S*E,this._y=m*S*g-y*_*E,this._z=m*_*E+y*S*g,this._w=m*_*g-y*S*E;break;case"YXZ":this._x=y*_*g+m*S*E,this._y=m*S*g-y*_*E,this._z=m*_*E-y*S*g,this._w=m*_*g+y*S*E;break;case"ZXY":this._x=y*_*g-m*S*E,this._y=m*S*g+y*_*E,this._z=m*_*E+y*S*g,this._w=m*_*g-y*S*E;break;case"ZYX":this._x=y*_*g-m*S*E,this._y=m*S*g+y*_*E,this._z=m*_*E-y*S*g,this._w=m*_*g+y*S*E;break;case"YZX":this._x=y*_*g+m*S*E,this._y=m*S*g+y*_*E,this._z=m*_*E-y*S*g,this._w=m*_*g-y*S*E;break;case"XZY":this._x=y*_*g-m*S*E,this._y=m*S*g-y*_*E,this._z=m*_*E+y*S*g,this._w=m*_*g+y*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],_=i[6],g=i[10],y=s+d+g;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(_-p)*S,this._y=(c-m)*S,this._z=(h-l)*S}else if(s>d&&s>g){const S=2*Math.sqrt(1+s-d-g);this._w=(_-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(c+m)/S}else if(d>g){const S=2*Math.sqrt(1+d-s-g);this._w=(c-m)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+_)/S}else{const S=2*Math.sqrt(1+g-s-d);this._w=(h-l)/S,this._x=(c+m)/S,this._y=(p+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,h=t._w,d=i._x,p=i._y,m=i._z,_=i._w;return this._x=s*_+h*d+l*m-c*p,this._y=l*_+h*p+c*d-s*m,this._z=c*_+h*m+s*p-l*d,this._w=h*_-s*d-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*t._w+s*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),_=Math.atan2(m,d),g=Math.sin((1-i)*_)/m,y=Math.sin(i*_)/m;return this._w=h*g+this._w*y,this._x=s*g+this._x*y,this._y=l*g+this._y*y,this._z=c*g+this._z*y,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,i=0,s=0){Z.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(py.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(py.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,h=t.y,d=t.z,p=t.w,m=2*(h*l-d*s),_=2*(d*i-c*l),g=2*(c*s-h*i);return this.x=i+p*m+h*g-d*_,this.y=s+p*_+d*m-c*g,this.z=l+p*g+c*_-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Me(this.x,t.x,i.x),this.y=Me(this.y,t.y,i.y),this.z=Me(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Me(this.x,t,i),this.y=Me(this.y,t,i),this.z=Me(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-s*p,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Fd.copy(this).projectOnVector(t),this.sub(Fd)}reflect(t){return this.sub(Fd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Me(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fd=new Z,py=new Ts;class ve{constructor(t,i,s,l,c,h,d,p,m){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m)}set(t,i,s,l,c,h,d,p,m){const _=this.elements;return _[0]=t,_[1]=l,_[2]=d,_[3]=i,_[4]=c,_[5]=p,_[6]=s,_[7]=h,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],_=s[4],g=s[7],y=s[2],S=s[5],E=s[8],R=l[0],M=l[3],x=l[6],L=l[1],N=l[4],A=l[7],F=l[2],P=l[5],O=l[8];return c[0]=h*R+d*L+p*F,c[3]=h*M+d*N+p*P,c[6]=h*x+d*A+p*O,c[1]=m*R+_*L+g*F,c[4]=m*M+_*N+g*P,c[7]=m*x+_*A+g*O,c[2]=y*R+S*L+E*F,c[5]=y*M+S*N+E*P,c[8]=y*x+S*A+E*O,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],_=t[8];return i*h*_-i*d*m-s*c*_+s*d*p+l*c*m-l*h*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],_=t[8],g=_*h-d*m,y=d*p-_*c,S=m*c-h*p,E=i*g+s*y+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=g*R,t[1]=(l*m-_*s)*R,t[2]=(d*s-l*h)*R,t[3]=y*R,t[4]=(_*i-l*p)*R,t[5]=(l*c-d*i)*R,t[6]=S*R,t[7]=(s*p-m*i)*R,t[8]=(h*i-s*c)*R,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*h+m*d)+h+t,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(Hd.makeScale(t,i)),this}rotate(t){return this.premultiply(Hd.makeRotation(-t)),this}translate(t,i){return this.premultiply(Hd.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Hd=new ve;function kx(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Zu(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function bT(){const r=Zu("canvas");return r.style.display="block",r}const my={};function zl(r){r in my||(my[r]=!0,console.warn(r))}function AT(r,t,i){return new Promise(function(s,l){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:l();break;case r.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const gy=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_y=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function RT(){const r={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Ye&&(l.r=Oa(l.r),l.g=Oa(l.g),l.b=Oa(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ye&&(l.r=yo(l.r),l.g=yo(l.g),l.b=yo(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ys?Yu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return zl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return zl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(l,c)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[Eo]:{primaries:t,whitePoint:s,transfer:Yu,toXYZ:gy,fromXYZ:_y,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:t,whitePoint:s,transfer:Ye,toXYZ:gy,fromXYZ:_y,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}}),r}const ze=RT();function Oa(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function yo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let $r;class CT{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{$r===void 0&&($r=Zu("canvas")),$r.width=t.width,$r.height=t.height;const l=$r.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=$r}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Zu("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Oa(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Oa(i[s]/255)*255):i[s]=Oa(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wT=0;class Mm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wT++}),this.uuid=Ro(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?t.set(i.displayHeight,i.displayWidth,0):i!==null?t.set(i.width,i.height,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Gd(l[h].image)):c.push(Gd(l[h]))}else c=Gd(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function Gd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?CT.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let DT=0;const Vd=new Z;class ni extends fr{constructor(t=ni.DEFAULT_IMAGE,i=ni.DEFAULT_MAPPING,s=rr,l=rr,c=sa,h=or,d=Gi,p=oa,m=ni.DEFAULT_ANISOTROPY,_=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:DT++}),this.uuid=Ro(),this.name="",this.source=new Mm(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vd).x}get height(){return this.source.getSize(Vd).y}get depth(){return this.source.getSize(Vd).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ux)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Up:t.x=t.x-Math.floor(t.x);break;case rr:t.x=t.x<0?0:1;break;case Lp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Up:t.y=t.y-Math.floor(t.y);break;case rr:t.y=t.y<0?0:1;break;case Lp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Ux;ni.DEFAULT_ANISOTROPY=1;class cn{constructor(t=0,i=0,s=0,l=1){cn.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,m=p[0],_=p[4],g=p[8],y=p[1],S=p[5],E=p[9],R=p[2],M=p[6],x=p[10];if(Math.abs(_-y)<.01&&Math.abs(g-R)<.01&&Math.abs(E-M)<.01){if(Math.abs(_+y)<.1&&Math.abs(g+R)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(m+1)/2,A=(S+1)/2,F=(x+1)/2,P=(_+y)/4,O=(g+R)/4,I=(E+M)/4;return N>A&&N>F?N<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(N),l=P/s,c=O/s):A>F?A<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(A),s=P/l,c=I/l):F<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(F),s=O/c,l=I/c),this.set(s,l,c,i),this}let L=Math.sqrt((M-E)*(M-E)+(g-R)*(g-R)+(y-_)*(y-_));return Math.abs(L)<.001&&(L=1),this.x=(M-E)/L,this.y=(g-R)/L,this.z=(y-_)/L,this.w=Math.acos((m+S+x-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Me(this.x,t.x,i.x),this.y=Me(this.y,t.y,i.y),this.z=Me(this.z,t.z,i.z),this.w=Me(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Me(this.x,t,i),this.y=Me(this.y,t,i),this.z=Me(this.z,t,i),this.w=Me(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class NT extends fr{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sa,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new cn(0,0,t,i),this.scissorTest=!1,this.viewport=new cn(0,0,t,i);const l={width:t,height:i,depth:s.depth},c=new ni(l);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(t={}){const i={minFilter:sa,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new Mm(l)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cr extends NT{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class Xx extends ni{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Vi,this.minFilter=Vi,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class UT extends ni{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Vi,this.minFilter=Vi,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gl{constructor(t=new Z(1/0,1/0,1/0),i=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Ii.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Ii.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Ii.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,Ii):Ii.fromBufferAttribute(c,h),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pu.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),pu.copy(s.boundingBox)),pu.applyMatrix4(t.matrixWorld),this.union(pu)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(El),mu.subVectors(this.max,El),to.subVectors(t.a,El),eo.subVectors(t.b,El),no.subVectors(t.c,El),hs.subVectors(eo,to),ds.subVectors(no,eo),Ks.subVectors(to,no);let i=[0,-hs.z,hs.y,0,-ds.z,ds.y,0,-Ks.z,Ks.y,hs.z,0,-hs.x,ds.z,0,-ds.x,Ks.z,0,-Ks.x,-hs.y,hs.x,0,-ds.y,ds.x,0,-Ks.y,Ks.x,0];return!kd(i,to,eo,no,mu)||(i=[1,0,0,0,1,0,0,0,1],!kd(i,to,eo,no,mu))?!1:(gu.crossVectors(hs,ds),i=[gu.x,gu.y,gu.z],kd(i,to,eo,no,mu))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ba[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ba[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ba[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ba[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ba[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ba[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ba[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ba[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ba),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ba=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ii=new Z,pu=new Gl,to=new Z,eo=new Z,no=new Z,hs=new Z,ds=new Z,Ks=new Z,El=new Z,mu=new Z,gu=new Z,Qs=new Z;function kd(r,t,i,s,l){for(let c=0,h=r.length-3;c<=h;c+=3){Qs.fromArray(r,c);const d=l.x*Math.abs(Qs.x)+l.y*Math.abs(Qs.y)+l.z*Math.abs(Qs.z),p=t.dot(Qs),m=i.dot(Qs),_=s.dot(Qs);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>d)return!1}return!0}const LT=new Gl,Tl=new Z,Xd=new Z;class Em{constructor(t=new Z,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):LT.setFromPoints(t).getCenter(s);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tl.subVectors(t,this.center);const i=Tl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Tl,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tl.copy(t.center).add(Xd)),this.expandByPoint(Tl.copy(t.center).sub(Xd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Aa=new Z,jd=new Z,_u=new Z,ps=new Z,qd=new Z,vu=new Z,Yd=new Z;class Tm{constructor(t=new Z,i=new Z(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Aa)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Aa.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Aa.copy(this.origin).addScaledVector(this.direction,i),Aa.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){jd.copy(t).add(i).multiplyScalar(.5),_u.copy(i).sub(t).normalize(),ps.copy(this.origin).sub(jd);const c=t.distanceTo(i)*.5,h=-this.direction.dot(_u),d=ps.dot(this.direction),p=-ps.dot(_u),m=ps.lengthSq(),_=Math.abs(1-h*h);let g,y,S,E;if(_>0)if(g=h*p-d,y=h*d-p,E=c*_,g>=0)if(y>=-E)if(y<=E){const R=1/_;g*=R,y*=R,S=g*(g+h*y+2*d)+y*(h*g+y+2*p)+m}else y=c,g=Math.max(0,-(h*y+d)),S=-g*g+y*(y+2*p)+m;else y=-c,g=Math.max(0,-(h*y+d)),S=-g*g+y*(y+2*p)+m;else y<=-E?(g=Math.max(0,-(-h*c+d)),y=g>0?-c:Math.min(Math.max(-c,-p),c),S=-g*g+y*(y+2*p)+m):y<=E?(g=0,y=Math.min(Math.max(-c,-p),c),S=y*(y+2*p)+m):(g=Math.max(0,-(h*c+d)),y=g>0?c:Math.min(Math.max(-c,-p),c),S=-g*g+y*(y+2*p)+m);else y=h>0?-c:c,g=Math.max(0,-(h*y+d)),S=-g*g+y*(y+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(jd).addScaledVector(_u,y),S}intersectSphere(t,i){Aa.subVectors(t.center,this.origin);const s=Aa.dot(this.direction),l=Aa.dot(Aa)-s*s,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,h,d,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,y=this.origin;return m>=0?(s=(t.min.x-y.x)*m,l=(t.max.x-y.x)*m):(s=(t.max.x-y.x)*m,l=(t.min.x-y.x)*m),_>=0?(c=(t.min.y-y.y)*_,h=(t.max.y-y.y)*_):(c=(t.max.y-y.y)*_,h=(t.min.y-y.y)*_),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(t.min.z-y.z)*g,p=(t.max.z-y.z)*g):(d=(t.max.z-y.z)*g,p=(t.min.z-y.z)*g),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Aa)!==null}intersectTriangle(t,i,s,l,c){qd.subVectors(i,t),vu.subVectors(s,t),Yd.crossVectors(qd,vu);let h=this.direction.dot(Yd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ps.subVectors(this.origin,t);const p=d*this.direction.dot(vu.crossVectors(ps,vu));if(p<0)return null;const m=d*this.direction.dot(qd.cross(ps));if(m<0||p+m>h)return null;const _=-d*ps.dot(Yd);return _<0?null:this.at(_/h,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en{constructor(t,i,s,l,c,h,d,p,m,_,g,y,S,E,R,M){en.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m,_,g,y,S,E,R,M)}set(t,i,s,l,c,h,d,p,m,_,g,y,S,E,R,M){const x=this.elements;return x[0]=t,x[4]=i,x[8]=s,x[12]=l,x[1]=c,x[5]=h,x[9]=d,x[13]=p,x[2]=m,x[6]=_,x[10]=g,x[14]=y,x[3]=S,x[7]=E,x[11]=R,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/io.setFromMatrixColumn(t,0).length(),c=1/io.setFromMatrixColumn(t,1).length(),h=1/io.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),_=Math.cos(c),g=Math.sin(c);if(t.order==="XYZ"){const y=h*_,S=h*g,E=d*_,R=d*g;i[0]=p*_,i[4]=-p*g,i[8]=m,i[1]=S+E*m,i[5]=y-R*m,i[9]=-d*p,i[2]=R-y*m,i[6]=E+S*m,i[10]=h*p}else if(t.order==="YXZ"){const y=p*_,S=p*g,E=m*_,R=m*g;i[0]=y+R*d,i[4]=E*d-S,i[8]=h*m,i[1]=h*g,i[5]=h*_,i[9]=-d,i[2]=S*d-E,i[6]=R+y*d,i[10]=h*p}else if(t.order==="ZXY"){const y=p*_,S=p*g,E=m*_,R=m*g;i[0]=y-R*d,i[4]=-h*g,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*_,i[9]=R-y*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(t.order==="ZYX"){const y=h*_,S=h*g,E=d*_,R=d*g;i[0]=p*_,i[4]=E*m-S,i[8]=y*m+R,i[1]=p*g,i[5]=R*m+y,i[9]=S*m-E,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(t.order==="YZX"){const y=h*p,S=h*m,E=d*p,R=d*m;i[0]=p*_,i[4]=R-y*g,i[8]=E*g+S,i[1]=g,i[5]=h*_,i[9]=-d*_,i[2]=-m*_,i[6]=S*g+E,i[10]=y-R*g}else if(t.order==="XZY"){const y=h*p,S=h*m,E=d*p,R=d*m;i[0]=p*_,i[4]=-g,i[8]=m*_,i[1]=y*g+R,i[5]=h*_,i[9]=S*g-E,i[2]=E*g-S,i[6]=d*_,i[10]=R*g+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(OT,t,PT)}lookAt(t,i,s){const l=this.elements;return hi.subVectors(t,i),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),ms.crossVectors(s,hi),ms.lengthSq()===0&&(Math.abs(s.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),ms.crossVectors(s,hi)),ms.normalize(),yu.crossVectors(hi,ms),l[0]=ms.x,l[4]=yu.x,l[8]=hi.x,l[1]=ms.y,l[5]=yu.y,l[9]=hi.y,l[2]=ms.z,l[6]=yu.z,l[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],_=s[1],g=s[5],y=s[9],S=s[13],E=s[2],R=s[6],M=s[10],x=s[14],L=s[3],N=s[7],A=s[11],F=s[15],P=l[0],O=l[4],I=l[8],w=l[12],C=l[1],G=l[5],k=l[9],st=l[13],ft=l[2],nt=l[6],X=l[10],ot=l[14],Q=l[3],mt=l[7],Tt=l[11],Ht=l[15];return c[0]=h*P+d*C+p*ft+m*Q,c[4]=h*O+d*G+p*nt+m*mt,c[8]=h*I+d*k+p*X+m*Tt,c[12]=h*w+d*st+p*ot+m*Ht,c[1]=_*P+g*C+y*ft+S*Q,c[5]=_*O+g*G+y*nt+S*mt,c[9]=_*I+g*k+y*X+S*Tt,c[13]=_*w+g*st+y*ot+S*Ht,c[2]=E*P+R*C+M*ft+x*Q,c[6]=E*O+R*G+M*nt+x*mt,c[10]=E*I+R*k+M*X+x*Tt,c[14]=E*w+R*st+M*ot+x*Ht,c[3]=L*P+N*C+A*ft+F*Q,c[7]=L*O+N*G+A*nt+F*mt,c[11]=L*I+N*k+A*X+F*Tt,c[15]=L*w+N*st+A*ot+F*Ht,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],h=t[1],d=t[5],p=t[9],m=t[13],_=t[2],g=t[6],y=t[10],S=t[14],E=t[3],R=t[7],M=t[11],x=t[15];return E*(+c*p*g-l*m*g-c*d*y+s*m*y+l*d*S-s*p*S)+R*(+i*p*S-i*m*y+c*h*y-l*h*S+l*m*_-c*p*_)+M*(+i*m*g-i*d*S-c*h*g+s*h*S+c*d*_-s*m*_)+x*(-l*d*_-i*p*g+i*d*y+l*h*g-s*h*y+s*p*_)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],_=t[8],g=t[9],y=t[10],S=t[11],E=t[12],R=t[13],M=t[14],x=t[15],L=g*M*m-R*y*m+R*p*S-d*M*S-g*p*x+d*y*x,N=E*y*m-_*M*m-E*p*S+h*M*S+_*p*x-h*y*x,A=_*R*m-E*g*m+E*d*S-h*R*S-_*d*x+h*g*x,F=E*g*p-_*R*p-E*d*y+h*R*y+_*d*M-h*g*M,P=i*L+s*N+l*A+c*F;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/P;return t[0]=L*O,t[1]=(R*y*c-g*M*c-R*l*S+s*M*S+g*l*x-s*y*x)*O,t[2]=(d*M*c-R*p*c+R*l*m-s*M*m-d*l*x+s*p*x)*O,t[3]=(g*p*c-d*y*c-g*l*m+s*y*m+d*l*S-s*p*S)*O,t[4]=N*O,t[5]=(_*M*c-E*y*c+E*l*S-i*M*S-_*l*x+i*y*x)*O,t[6]=(E*p*c-h*M*c-E*l*m+i*M*m+h*l*x-i*p*x)*O,t[7]=(h*y*c-_*p*c+_*l*m-i*y*m-h*l*S+i*p*S)*O,t[8]=A*O,t[9]=(E*g*c-_*R*c-E*s*S+i*R*S+_*s*x-i*g*x)*O,t[10]=(h*R*c-E*d*c+E*s*m-i*R*m-h*s*x+i*d*x)*O,t[11]=(_*d*c-h*g*c-_*s*m+i*g*m+h*s*S-i*d*S)*O,t[12]=F*O,t[13]=(_*R*l-E*g*l+E*s*y-i*R*y-_*s*M+i*g*M)*O,t[14]=(E*d*l-h*R*l-E*s*p+i*R*p+h*s*M-i*d*M)*O,t[15]=(h*g*l-_*d*l+_*s*p-i*g*p-h*s*y+i*d*y)*O,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=t.x,d=t.y,p=t.z,m=c*h,_=c*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,_*d+s,_*p-l*h,0,m*p-l*d,_*p+l*h,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,h){return this.set(1,s,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,_=h+h,g=d+d,y=c*m,S=c*_,E=c*g,R=h*_,M=h*g,x=d*g,L=p*m,N=p*_,A=p*g,F=s.x,P=s.y,O=s.z;return l[0]=(1-(R+x))*F,l[1]=(S+A)*F,l[2]=(E-N)*F,l[3]=0,l[4]=(S-A)*P,l[5]=(1-(y+x))*P,l[6]=(M+L)*P,l[7]=0,l[8]=(E+N)*O,l[9]=(M-L)*O,l[10]=(1-(y+R))*O,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let c=io.set(l[0],l[1],l[2]).length();const h=io.set(l[4],l[5],l[6]).length(),d=io.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],Bi.copy(this);const m=1/c,_=1/h,g=1/d;return Bi.elements[0]*=m,Bi.elements[1]*=m,Bi.elements[2]*=m,Bi.elements[4]*=_,Bi.elements[5]*=_,Bi.elements[6]*=_,Bi.elements[8]*=g,Bi.elements[9]*=g,Bi.elements[10]*=g,i.setFromRotationMatrix(Bi),s.x=c,s.y=h,s.z=d,this}makePerspective(t,i,s,l,c,h,d=ra,p=!1){const m=this.elements,_=2*c/(i-t),g=2*c/(s-l),y=(i+t)/(i-t),S=(s+l)/(s-l);let E,R;if(p)E=c/(h-c),R=h*c/(h-c);else if(d===ra)E=-(h+c)/(h-c),R=-2*h*c/(h-c);else if(d===Wu)E=-h/(h-c),R=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=g,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,c,h,d=ra,p=!1){const m=this.elements,_=2/(i-t),g=2/(s-l),y=-(i+t)/(i-t),S=-(s+l)/(s-l);let E,R;if(p)E=1/(h-c),R=h/(h-c);else if(d===ra)E=-2/(h-c),R=-(h+c)/(h-c);else if(d===Wu)E=-1/(h-c),R=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=y,m[1]=0,m[5]=g,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=E,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const io=new Z,Bi=new en,OT=new Z(0,0,0),PT=new Z(1,1,1),ms=new Z,yu=new Z,hi=new Z,vy=new en,yy=new Ts;class Xi{constructor(t=0,i=0,s=0,l=Xi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],_=l[9],g=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Me(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Me(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Me(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return vy.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vy,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return yy.setFromEuler(this),this.setFromQuaternion(yy,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xi.DEFAULT_ORDER="XYZ";class bm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zT=0;const xy=new Z,ao=new Ts,Ra=new en,xu=new Z,bl=new Z,IT=new Z,BT=new Ts,Sy=new Z(1,0,0),My=new Z(0,1,0),Ey=new Z(0,0,1),Ty={type:"added"},FT={type:"removed"},so={type:"childadded",child:null},Wd={type:"childremoved",child:null};class zn extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zT++}),this.uuid=Ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zn.DEFAULT_UP.clone();const t=new Z,i=new Xi,s=new Ts,l=new Z(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new en},normalMatrix:{value:new ve}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ao.setFromAxisAngle(t,i),this.quaternion.multiply(ao),this}rotateOnWorldAxis(t,i){return ao.setFromAxisAngle(t,i),this.quaternion.premultiply(ao),this}rotateX(t){return this.rotateOnAxis(Sy,t)}rotateY(t){return this.rotateOnAxis(My,t)}rotateZ(t){return this.rotateOnAxis(Ey,t)}translateOnAxis(t,i){return xy.copy(t).applyQuaternion(this.quaternion),this.position.add(xy.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Sy,t)}translateY(t){return this.translateOnAxis(My,t)}translateZ(t){return this.translateOnAxis(Ey,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ra.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?xu.copy(t):xu.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),bl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ra.lookAt(bl,xu,this.up):Ra.lookAt(xu,bl,this.up),this.quaternion.setFromRotationMatrix(Ra),l&&(Ra.extractRotation(l.matrixWorld),ao.setFromRotationMatrix(Ra),this.quaternion.premultiply(ao.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ty),so.child=t,this.dispatchEvent(so),so.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(FT),Wd.child=t,this.dispatchEvent(Wd),Wd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ra.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ra.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ra),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ty),so.child=t,this.dispatchEvent(so),so.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,t,IT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,BT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];c(t.shapes,g)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(t.materials,this.material[p]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(t.animations,p))}}if(i){const d=h(t.geometries),p=h(t.materials),m=h(t.textures),_=h(t.images),g=h(t.shapes),y=h(t.skeletons),S=h(t.animations),E=h(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),y.length>0&&(s.skeletons=y),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const m in d){const _=d[m];delete _.metadata,p.push(_)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}zn.DEFAULT_UP=new Z(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fi=new Z,Ca=new Z,Zd=new Z,wa=new Z,ro=new Z,oo=new Z,by=new Z,Kd=new Z,Qd=new Z,Jd=new Z,$d=new cn,tp=new cn,ep=new cn;class Hi{constructor(t=new Z,i=new Z,s=new Z){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Fi.subVectors(t,i),l.cross(Fi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){Fi.subVectors(l,i),Ca.subVectors(s,i),Zd.subVectors(t,i);const h=Fi.dot(Fi),d=Fi.dot(Ca),p=Fi.dot(Zd),m=Ca.dot(Ca),_=Ca.dot(Zd),g=h*m-d*d;if(g===0)return c.set(0,0,0),null;const y=1/g,S=(m*p-d*_)*y,E=(h*_-d*p)*y;return c.set(1-S-E,E,S)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(t,i,s,l,c,h,d,p){return this.getBarycoord(t,i,s,l,wa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,wa.x),p.addScaledVector(h,wa.y),p.addScaledVector(d,wa.z),p)}static getInterpolatedAttribute(t,i,s,l,c,h){return $d.setScalar(0),tp.setScalar(0),ep.setScalar(0),$d.fromBufferAttribute(t,i),tp.fromBufferAttribute(t,s),ep.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector($d,c.x),h.addScaledVector(tp,c.y),h.addScaledVector(ep,c.z),h}static isFrontFacing(t,i,s,l){return Fi.subVectors(s,i),Ca.subVectors(t,i),Fi.cross(Ca).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),Ca.subVectors(this.a,this.b),Fi.cross(Ca).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Hi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return Hi.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return Hi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let h,d;ro.subVectors(l,s),oo.subVectors(c,s),Kd.subVectors(t,s);const p=ro.dot(Kd),m=oo.dot(Kd);if(p<=0&&m<=0)return i.copy(s);Qd.subVectors(t,l);const _=ro.dot(Qd),g=oo.dot(Qd);if(_>=0&&g<=_)return i.copy(l);const y=p*g-_*m;if(y<=0&&p>=0&&_<=0)return h=p/(p-_),i.copy(s).addScaledVector(ro,h);Jd.subVectors(t,c);const S=ro.dot(Jd),E=oo.dot(Jd);if(E>=0&&S<=E)return i.copy(c);const R=S*m-p*E;if(R<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(s).addScaledVector(oo,d);const M=_*E-S*g;if(M<=0&&g-_>=0&&S-E>=0)return by.subVectors(c,l),d=(g-_)/(g-_+(S-E)),i.copy(l).addScaledVector(by,d);const x=1/(M+R+y);return h=R*x,d=y*x,i.copy(s).addScaledVector(ro,h).addScaledVector(oo,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const jx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Su={h:0,s:0,l:0};function np(r,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?r+(t-r)*6*i:i<1/2?t:i<2/3?r+(t-r)*6*(2/3-i):r}class Ne{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=ze.workingColorSpace){return this.r=t,this.g=i,this.b=s,ze.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=ze.workingColorSpace){if(t=ET(t,1),i=Me(i,0,1),s=Me(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=np(h,c,t+1/3),this.g=np(h,c,t),this.b=np(h,c,t-1/3)}return ze.colorSpaceToWorking(this,l),this}setStyle(t,i=Ri){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Ri){const s=jx[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oa(t.r),this.g=Oa(t.g),this.b=Oa(t.b),this}copyLinearToSRGB(t){return this.r=yo(t.r),this.g=yo(t.g),this.b=yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ri){return ze.workingToColorSpace(Gn.copy(this),t),Math.round(Me(Gn.r*255,0,255))*65536+Math.round(Me(Gn.g*255,0,255))*256+Math.round(Me(Gn.b*255,0,255))}getHexString(t=Ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=ze.workingColorSpace){ze.workingToColorSpace(Gn.copy(this),i);const s=Gn.r,l=Gn.g,c=Gn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let p,m;const _=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=_<=.5?g/(h+d):g/(2-h-d),h){case s:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-s)/g+2;break;case c:p=(s-l)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=_,t}getRGB(t,i=ze.workingColorSpace){return ze.workingToColorSpace(Gn.copy(this),i),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=Ri){ze.workingToColorSpace(Gn.copy(this),t);const i=Gn.r,s=Gn.g,l=Gn.b;return t!==Ri?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+i,gs.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(gs),t.getHSL(Su);const s=Bd(gs.h,Su.h,i),l=Bd(gs.s,Su.s,i),c=Bd(gs.l,Su.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new Ne;Ne.NAMES=jx;let HT=0;class Vl extends fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:HT++}),this.uuid=Ro(),this.name="",this.type="Material",this.blending=vo,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sp,this.blendDst=Mp,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==vo&&(s.blending=this.blending),this.side!==Es&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Sp&&(s.blendSrc=this.blendSrc),this.blendDst!==Mp&&(s.blendDst=this.blendDst),this.blendEquation!==ir&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==xo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fy&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Jr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Jr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ar extends Vl{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Dx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const gn=new Z,Mu=new It;let GT=0;class ki{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:GT++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=hy,this.updateRanges=[],this.gpuType=La,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Mu.fromBufferAttribute(this,i),Mu.applyMatrix3(t),this.setXY(i,Mu.x,Mu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix3(t),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix4(t),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)gn.fromBufferAttribute(this,i),gn.applyNormalMatrix(t),this.setXYZ(i,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)gn.fromBufferAttribute(this,i),gn.transformDirection(t),this.setXYZ(i,gn.x,gn.y,gn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Ml(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=$n(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Ml(i,this.array)),i}setX(t,i){return this.normalized&&(i=$n(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Ml(i,this.array)),i}setY(t,i){return this.normalized&&(i=$n(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Ml(i,this.array)),i}setZ(t,i){return this.normalized&&(i=$n(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Ml(i,this.array)),i}setW(t,i){return this.normalized&&(i=$n(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array),l=$n(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array),l=$n(l,this.array),c=$n(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hy&&(t.usage=this.usage),t}}class qx extends ki{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class Yx extends ki{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class wn extends ki{constructor(t,i,s){super(new Float32Array(t),i,s)}}let VT=0;const bi=new en,ip=new zn,lo=new Z,di=new Gl,Al=new Gl,Cn=new Z;class Di extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:VT++}),this.uuid=Ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kx(t)?Yx:qx)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new ve().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,i,s){return bi.makeTranslation(t,i,s),this.applyMatrix4(bi),this}scale(t,i,s){return bi.makeScale(t,i,s),this.applyMatrix4(bi),this}lookAt(t){return ip.lookAt(t),ip.updateMatrix(),this.applyMatrix4(ip.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new wn(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gl);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];di.setFromBufferAttribute(c),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Em);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const s=this.boundingSphere.center;if(di.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Al.setFromBufferAttribute(d),this.morphTargetsRelative?(Cn.addVectors(di.min,Al.min),di.expandByPoint(Cn),Cn.addVectors(di.max,Al.max),di.expandByPoint(Cn)):(di.expandByPoint(Al.min),di.expandByPoint(Al.max))}di.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)Cn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(Cn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)Cn.fromBufferAttribute(d,m),p&&(lo.fromBufferAttribute(t,m),Cn.add(lo)),l=Math.max(l,s.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ki(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let I=0;I<s.count;I++)d[I]=new Z,p[I]=new Z;const m=new Z,_=new Z,g=new Z,y=new It,S=new It,E=new It,R=new Z,M=new Z;function x(I,w,C){m.fromBufferAttribute(s,I),_.fromBufferAttribute(s,w),g.fromBufferAttribute(s,C),y.fromBufferAttribute(c,I),S.fromBufferAttribute(c,w),E.fromBufferAttribute(c,C),_.sub(m),g.sub(m),S.sub(y),E.sub(y);const G=1/(S.x*E.y-E.x*S.y);isFinite(G)&&(R.copy(_).multiplyScalar(E.y).addScaledVector(g,-S.y).multiplyScalar(G),M.copy(g).multiplyScalar(S.x).addScaledVector(_,-E.x).multiplyScalar(G),d[I].add(R),d[w].add(R),d[C].add(R),p[I].add(M),p[w].add(M),p[C].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let I=0,w=L.length;I<w;++I){const C=L[I],G=C.start,k=C.count;for(let st=G,ft=G+k;st<ft;st+=3)x(t.getX(st+0),t.getX(st+1),t.getX(st+2))}const N=new Z,A=new Z,F=new Z,P=new Z;function O(I){F.fromBufferAttribute(l,I),P.copy(F);const w=d[I];N.copy(w),N.sub(F.multiplyScalar(F.dot(w))).normalize(),A.crossVectors(P,w);const G=A.dot(p[I])<0?-1:1;h.setXYZW(I,N.x,N.y,N.z,G)}for(let I=0,w=L.length;I<w;++I){const C=L[I],G=C.start,k=C.count;for(let st=G,ft=G+k;st<ft;st+=3)O(t.getX(st+0)),O(t.getX(st+1)),O(t.getX(st+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ki(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,S=s.count;y<S;y++)s.setXYZ(y,0,0,0);const l=new Z,c=new Z,h=new Z,d=new Z,p=new Z,m=new Z,_=new Z,g=new Z;if(t)for(let y=0,S=t.count;y<S;y+=3){const E=t.getX(y+0),R=t.getX(y+1),M=t.getX(y+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),_.subVectors(h,c),g.subVectors(l,c),_.cross(g),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,M),d.add(_),p.add(_),m.add(_),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(R,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),_.subVectors(h,c),g.subVectors(l,c),_.cross(g),s.setXYZ(y+0,_.x,_.y,_.z),s.setXYZ(y+1,_.x,_.y,_.z),s.setXYZ(y+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Cn.fromBufferAttribute(t,i),Cn.normalize(),t.setXYZ(i,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(d,p){const m=d.array,_=d.itemSize,g=d.normalized,y=new m.constructor(p.length*_);let S=0,E=0;for(let R=0,M=p.length;R<M;R++){d.isInterleavedBufferAttribute?S=p[R]*d.data.stride+d.offset:S=p[R]*_;for(let x=0;x<_;x++)y[E++]=m[S++]}return new ki(y,_,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Di,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,s);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let _=0,g=m.length;_<g;_++){const y=m[_],S=t(y,s);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,y=m.length;g<y;g++){const S=m[g];_.push(S.toJSON(t.data))}_.length>0&&(l[p]=_,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const c=t.morphAttributes;for(const m in c){const _=[],g=c[m];for(let y=0,S=g.length;y<S;y++)_.push(g[y].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,_=h.length;m<_;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ay=new en,Js=new Tm,Eu=new Em,Ry=new Z,Tu=new Z,bu=new Z,Au=new Z,ap=new Z,Ru=new Z,Cy=new Z,Cu=new Z;class _n extends zn{constructor(t=new Di,i=new ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){Ru.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const _=d[p],g=c[p];_!==0&&(ap.fromBufferAttribute(g,t),h?Ru.addScaledVector(ap,_):Ru.addScaledVector(ap.sub(i),_))}i.add(Ru)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Eu.copy(s.boundingSphere),Eu.applyMatrix4(c),Js.copy(t.ray).recast(t.near),!(Eu.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Eu,Ry)===null||Js.origin.distanceToSquared(Ry)>(t.far-t.near)**2))&&(Ay.copy(c).invert(),Js.copy(t.ray).applyMatrix4(Ay),!(s.boundingBox!==null&&Js.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,Js)))}_computeIntersections(t,i,s){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,_=c.attributes.uv1,g=c.attributes.normal,y=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,R=y.length;E<R;E++){const M=y[E],x=h[M.materialIndex],L=Math.max(M.start,S.start),N=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let A=L,F=N;A<F;A+=3){const P=d.getX(A),O=d.getX(A+1),I=d.getX(A+2);l=wu(this,x,t,s,m,_,g,P,O,I),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),R=Math.min(d.count,S.start+S.count);for(let M=E,x=R;M<x;M+=3){const L=d.getX(M),N=d.getX(M+1),A=d.getX(M+2);l=wu(this,h,t,s,m,_,g,L,N,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,R=y.length;E<R;E++){const M=y[E],x=h[M.materialIndex],L=Math.max(M.start,S.start),N=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let A=L,F=N;A<F;A+=3){const P=A,O=A+1,I=A+2;l=wu(this,x,t,s,m,_,g,P,O,I),l&&(l.faceIndex=Math.floor(A/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),R=Math.min(p.count,S.start+S.count);for(let M=E,x=R;M<x;M+=3){const L=M,N=M+1,A=M+2;l=wu(this,h,t,s,m,_,g,L,N,A),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function kT(r,t,i,s,l,c,h,d){let p;if(t.side===ei?p=s.intersectTriangle(h,c,l,!0,d):p=s.intersectTriangle(l,c,h,t.side===Es,d),p===null)return null;Cu.copy(d),Cu.applyMatrix4(r.matrixWorld);const m=i.ray.origin.distanceTo(Cu);return m<i.near||m>i.far?null:{distance:m,point:Cu.clone(),object:r}}function wu(r,t,i,s,l,c,h,d,p,m){r.getVertexPosition(d,Tu),r.getVertexPosition(p,bu),r.getVertexPosition(m,Au);const _=kT(r,t,i,s,Tu,bu,Au,Cy);if(_){const g=new Z;Hi.getBarycoord(Cy,Tu,bu,Au,g),l&&(_.uv=Hi.getInterpolatedAttribute(l,d,p,m,g,new It)),c&&(_.uv1=Hi.getInterpolatedAttribute(c,d,p,m,g,new It)),h&&(_.normal=Hi.getInterpolatedAttribute(h,d,p,m,g,new Z),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const y={a:d,b:p,c:m,normal:new Z,materialIndex:0};Hi.getNormal(Tu,bu,Au,y.normal),_.face=y,_.barycoord=g}return _}class Pa extends Di{constructor(t=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],_=[],g=[];let y=0,S=0;E("z","y","x",-1,-1,s,i,t,h,c,0),E("z","y","x",1,-1,s,i,-t,h,c,1),E("x","z","y",1,1,t,s,i,l,h,2),E("x","z","y",1,-1,t,s,-i,l,h,3),E("x","y","z",1,-1,t,i,s,l,c,4),E("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new wn(m,3)),this.setAttribute("normal",new wn(_,3)),this.setAttribute("uv",new wn(g,2));function E(R,M,x,L,N,A,F,P,O,I,w){const C=A/O,G=F/I,k=A/2,st=F/2,ft=P/2,nt=O+1,X=I+1;let ot=0,Q=0;const mt=new Z;for(let Tt=0;Tt<X;Tt++){const Ht=Tt*G-st;for(let Jt=0;Jt<nt;Jt++){const he=Jt*C-k;mt[R]=he*L,mt[M]=Ht*N,mt[x]=ft,m.push(mt.x,mt.y,mt.z),mt[R]=0,mt[M]=0,mt[x]=P>0?1:-1,_.push(mt.x,mt.y,mt.z),g.push(Jt/O),g.push(1-Tt/I),ot+=1}}for(let Tt=0;Tt<I;Tt++)for(let Ht=0;Ht<O;Ht++){const Jt=y+Ht+nt*Tt,he=y+Ht+nt*(Tt+1),V=y+(Ht+1)+nt*(Tt+1),yt=y+(Ht+1)+nt*Tt;p.push(Jt,he,yt),p.push(he,V,yt),Q+=6}d.addGroup(S,Q,w),S+=Q,y+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pa(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function To(r){const t={};for(const i in r){t[i]={};for(const s in r[i]){const l=r[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function Yn(r){const t={};for(let i=0;i<r.length;i++){const s=To(r[i]);for(const l in s)t[l]=s[l]}return t}function XT(r){const t=[];for(let i=0;i<r.length;i++)t.push(r[i].clone());return t}function Wx(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}const jT={clone:To,merge:Yn};var qT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,YT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bs extends Vl{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qT,this.fragmentShader=YT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=To(t.uniforms),this.uniformsGroups=XT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Zx extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=ra,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _s=new Z,wy=new It,Dy=new It;class wi extends Zx{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=lm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lm*2*Math.atan(Math.tan(Xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,i){return this.getViewBounds(t,wy,Dy),i.subVectors(Dy,wy)}setViewOffset(t,i,s,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Xu*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const co=-90,uo=1;class WT extends zn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new wi(co,uo,t,i);l.layers=this.layers,this.add(l);const c=new wi(co,uo,t,i);c.layers=this.layers,this.add(c);const h=new wi(co,uo,t,i);h.layers=this.layers,this.add(h);const d=new wi(co,uo,t,i);d.layers=this.layers,this.add(d);const p=new wi(co,uo,t,i);p.layers=this.layers,this.add(p);const m=new wi(co,uo,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(t===ra)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Wu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,_]=this.children,g=t.getRenderTarget(),y=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,c),t.setRenderTarget(s,1,l),t.render(i,h),t.setRenderTarget(s,2,l),t.render(i,d),t.setRenderTarget(s,3,l),t.render(i,p),t.setRenderTarget(s,4,l),t.render(i,m),s.texture.generateMipmaps=R,t.setRenderTarget(s,5,l),t.render(i,_),t.setRenderTarget(g,y,S),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class Kx extends ni{constructor(t=[],i=So,s,l,c,h,d,p,m,_){super(t,i,s,l,c,h,d,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ZT extends cr{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new Kx(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Pa(5,5,5),c=new bs({name:"CubemapFromEquirect",uniforms:To(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:Ss});c.uniforms.tEquirect.value=i;const h=new _n(l,c),d=i.minFilter;return i.minFilter===or&&(i.minFilter=sa),new WT(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(c)}}class xs extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const KT={type:"move"};class sp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const R of t.hand.values()){const M=i.getJointPose(R,s),x=this._getHandJoint(m,R);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],y=_.position.distanceTo(g.position),S=.02,E=.005;m.inputState.pinching&&y>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&y<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(KT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new xs;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}class Am{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(t),this.density=i}clone(){return new Am(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}let QT=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}};const rp=new Z,JT=new Z,$T=new ve;class Ua{constructor(t=new Z(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=rp.subVectors(s,i).cross(JT.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(rp),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||$T.getNormalMatrix(t),l=this.coplanarPoint(rp).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $s=new Em,tb=new It(.5,.5),Du=new Z;class Rm{constructor(t=new Ua,i=new Ua,s=new Ua,l=new Ua,c=new Ua,h=new Ua){this.planes=[t,i,s,l,c,h]}set(t,i,s,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=ra,s=!1){const l=this.planes,c=t.elements,h=c[0],d=c[1],p=c[2],m=c[3],_=c[4],g=c[5],y=c[6],S=c[7],E=c[8],R=c[9],M=c[10],x=c[11],L=c[12],N=c[13],A=c[14],F=c[15];if(l[0].setComponents(m-h,S-_,x-E,F-L).normalize(),l[1].setComponents(m+h,S+_,x+E,F+L).normalize(),l[2].setComponents(m+d,S+g,x+R,F+N).normalize(),l[3].setComponents(m-d,S-g,x-R,F-N).normalize(),s)l[4].setComponents(p,y,M,A).normalize(),l[5].setComponents(m-p,S-y,x-M,F-A).normalize();else if(l[4].setComponents(m-p,S-y,x-M,F-A).normalize(),i===ra)l[5].setComponents(m+p,S+y,x+M,F+A).normalize();else if(i===Wu)l[5].setComponents(p,y,M,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);const i=tb.distanceTo(t.center);return $s.radius=.7071067811865476+i,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Du.x=l.normal.x>0?t.max.x:t.min.x,Du.y=l.normal.y>0?t.max.y:t.min.y,Du.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Du)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qx extends ni{constructor(t,i,s=lr,l,c,h,d=Vi,p=Vi,m,_=Ol,g=1){if(_!==Ol&&_!==Pl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:t,height:i,depth:g};super(y,l,c,h,d,p,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Jx extends ni{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Cm extends Di{constructor(t=1,i=1,s=1,l=32,c=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const _=[],g=[],y=[],S=[];let E=0;const R=[],M=s/2;let x=0;L(),h===!1&&(t>0&&N(!0),i>0&&N(!1)),this.setIndex(_),this.setAttribute("position",new wn(g,3)),this.setAttribute("normal",new wn(y,3)),this.setAttribute("uv",new wn(S,2));function L(){const A=new Z,F=new Z;let P=0;const O=(i-t)/s;for(let I=0;I<=c;I++){const w=[],C=I/c,G=C*(i-t)+t;for(let k=0;k<=l;k++){const st=k/l,ft=st*p+d,nt=Math.sin(ft),X=Math.cos(ft);F.x=G*nt,F.y=-C*s+M,F.z=G*X,g.push(F.x,F.y,F.z),A.set(nt,O,X).normalize(),y.push(A.x,A.y,A.z),S.push(st,1-C),w.push(E++)}R.push(w)}for(let I=0;I<l;I++)for(let w=0;w<c;w++){const C=R[w][I],G=R[w+1][I],k=R[w+1][I+1],st=R[w][I+1];(t>0||w!==0)&&(_.push(C,G,st),P+=3),(i>0||w!==c-1)&&(_.push(G,k,st),P+=3)}m.addGroup(x,P,0),x+=P}function N(A){const F=E,P=new It,O=new Z;let I=0;const w=A===!0?t:i,C=A===!0?1:-1;for(let k=1;k<=l;k++)g.push(0,M*C,0),y.push(0,C,0),S.push(.5,.5),E++;const G=E;for(let k=0;k<=l;k++){const ft=k/l*p+d,nt=Math.cos(ft),X=Math.sin(ft);O.x=w*X,O.y=M*C,O.z=w*nt,g.push(O.x,O.y,O.z),y.push(0,C,0),P.x=nt*.5+.5,P.y=X*.5*C+.5,S.push(P.x,P.y),E++}for(let k=0;k<l;k++){const st=F+k,ft=G+k;A===!0?_.push(ft,ft+1,st):_.push(ft+1,ft,st),I+=3}m.addGroup(x,I,A===!0?1:2),x+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wm extends Di{constructor(t=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:l};const c=[],h=[];d(l),m(s),_(),this.setAttribute("position",new wn(c,3)),this.setAttribute("normal",new wn(c.slice(),3)),this.setAttribute("uv",new wn(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(L){const N=new Z,A=new Z,F=new Z;for(let P=0;P<i.length;P+=3)S(i[P+0],N),S(i[P+1],A),S(i[P+2],F),p(N,A,F,L)}function p(L,N,A,F){const P=F+1,O=[];for(let I=0;I<=P;I++){O[I]=[];const w=L.clone().lerp(A,I/P),C=N.clone().lerp(A,I/P),G=P-I;for(let k=0;k<=G;k++)k===0&&I===P?O[I][k]=w:O[I][k]=w.clone().lerp(C,k/G)}for(let I=0;I<P;I++)for(let w=0;w<2*(P-I)-1;w++){const C=Math.floor(w/2);w%2===0?(y(O[I][C+1]),y(O[I+1][C]),y(O[I][C])):(y(O[I][C+1]),y(O[I+1][C+1]),y(O[I+1][C]))}}function m(L){const N=new Z;for(let A=0;A<c.length;A+=3)N.x=c[A+0],N.y=c[A+1],N.z=c[A+2],N.normalize().multiplyScalar(L),c[A+0]=N.x,c[A+1]=N.y,c[A+2]=N.z}function _(){const L=new Z;for(let N=0;N<c.length;N+=3){L.x=c[N+0],L.y=c[N+1],L.z=c[N+2];const A=M(L)/2/Math.PI+.5,F=x(L)/Math.PI+.5;h.push(A,1-F)}E(),g()}function g(){for(let L=0;L<h.length;L+=6){const N=h[L+0],A=h[L+2],F=h[L+4],P=Math.max(N,A,F),O=Math.min(N,A,F);P>.9&&O<.1&&(N<.2&&(h[L+0]+=1),A<.2&&(h[L+2]+=1),F<.2&&(h[L+4]+=1))}}function y(L){c.push(L.x,L.y,L.z)}function S(L,N){const A=L*3;N.x=t[A+0],N.y=t[A+1],N.z=t[A+2]}function E(){const L=new Z,N=new Z,A=new Z,F=new Z,P=new It,O=new It,I=new It;for(let w=0,C=0;w<c.length;w+=9,C+=6){L.set(c[w+0],c[w+1],c[w+2]),N.set(c[w+3],c[w+4],c[w+5]),A.set(c[w+6],c[w+7],c[w+8]),P.set(h[C+0],h[C+1]),O.set(h[C+2],h[C+3]),I.set(h[C+4],h[C+5]),F.copy(L).add(N).add(A).divideScalar(3);const G=M(F);R(P,C+0,L,G),R(O,C+2,N,G),R(I,C+4,A,G)}}function R(L,N,A,F){F<0&&L.x===1&&(h[N]=L.x-1),A.x===0&&A.z===0&&(h[N]=F/2/Math.PI+.5)}function M(L){return Math.atan2(L.z,-L.x)}function x(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wm(t.vertices,t.indices,t.radius,t.details)}}class la{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,i){const s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=t;h++)s=this.getPoint(h/t),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i=null){const s=this.getLengths();let l=0;const c=s.length;let h;i?h=i:h=t*s[c-1];let d=0,p=c-1,m;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),m=s[l]-h,m<0)d=l+1;else if(m>0)p=l-1;else{p=l;break}if(l=p,s[l]===h)return l/(c-1);const _=s[l],y=s[l+1]-_,S=(h-_)/y;return(l+S)/(c-1)}getTangent(t,i){let l=t-1e-4,c=t+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),d=this.getPoint(c),p=i||(h.isVector2?new It:new Z);return p.copy(d).sub(h).normalize(),p}getTangentAt(t,i){const s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i=!1){const s=new Z,l=[],c=[],h=[],d=new Z,p=new en;for(let S=0;S<=t;S++){const E=S/t;l[S]=this.getTangentAt(E,new Z)}c[0]=new Z,h[0]=new Z;let m=Number.MAX_VALUE;const _=Math.abs(l[0].x),g=Math.abs(l[0].y),y=Math.abs(l[0].z);_<=m&&(m=_,s.set(1,0,0)),g<=m&&(m=g,s.set(0,1,0)),y<=m&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let S=1;S<=t;S++){if(c[S]=c[S-1].clone(),h[S]=h[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(Me(l[S-1].dot(l[S]),-1,1));c[S].applyMatrix4(p.makeRotationAxis(d,E))}h[S].crossVectors(l[S],c[S])}if(i===!0){let S=Math.acos(Me(c[0].dot(c[t]),-1,1));S/=t,l[0].dot(d.crossVectors(c[0],c[t]))>0&&(S=-S);for(let E=1;E<=t;E++)c[E].applyMatrix4(p.makeRotationAxis(l[E],S*E)),h[E].crossVectors(l[E],c[E])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Dm extends la{constructor(t=0,i=0,s=1,l=1,c=0,h=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=s,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=h,this.aClockwise=d,this.aRotation=p}getPoint(t,i=new It){const s=i,l=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const h=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=l;for(;c>l;)c-=l;c<Number.EPSILON&&(h?c=0:c=l),this.aClockwise===!0&&!h&&(c===l?c=-l:c=c-l);const d=this.aStartAngle+t*c;let p=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const _=Math.cos(this.aRotation),g=Math.sin(this.aRotation),y=p-this.aX,S=m-this.aY;p=y*_-S*g+this.aX,m=y*g+S*_+this.aY}return s.set(p,m)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class eb extends Dm{constructor(t,i,s,l,c,h){super(t,i,s,s,l,c,h),this.isArcCurve=!0,this.type="ArcCurve"}}function Nm(){let r=0,t=0,i=0,s=0;function l(c,h,d,p){r=c,t=d,i=-3*c+3*h-2*d-p,s=2*c-2*h+d+p}return{initCatmullRom:function(c,h,d,p,m){l(h,d,m*(d-c),m*(p-h))},initNonuniformCatmullRom:function(c,h,d,p,m,_,g){let y=(h-c)/m-(d-c)/(m+_)+(d-h)/_,S=(d-h)/_-(p-h)/(_+g)+(p-d)/g;y*=_,S*=_,l(h,d,y,S)},calc:function(c){const h=c*c,d=h*c;return r+t*c+i*h+s*d}}}const Nu=new Z,op=new Nm,lp=new Nm,cp=new Nm;class nb extends la{constructor(t=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=l}getPoint(t,i=new Z){const s=i,l=this.points,c=l.length,h=(c-(this.closed?0:1))*t;let d=Math.floor(h),p=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:p===0&&d===c-1&&(d=c-2,p=1);let m,_;this.closed||d>0?m=l[(d-1)%c]:(Nu.subVectors(l[0],l[1]).add(l[0]),m=Nu);const g=l[d%c],y=l[(d+1)%c];if(this.closed||d+2<c?_=l[(d+2)%c]:(Nu.subVectors(l[c-1],l[c-2]).add(l[c-1]),_=Nu),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(m.distanceToSquared(g),S),R=Math.pow(g.distanceToSquared(y),S),M=Math.pow(y.distanceToSquared(_),S);R<1e-4&&(R=1),E<1e-4&&(E=R),M<1e-4&&(M=R),op.initNonuniformCatmullRom(m.x,g.x,y.x,_.x,E,R,M),lp.initNonuniformCatmullRom(m.y,g.y,y.y,_.y,E,R,M),cp.initNonuniformCatmullRom(m.z,g.z,y.z,_.z,E,R,M)}else this.curveType==="catmullrom"&&(op.initCatmullRom(m.x,g.x,y.x,_.x,this.tension),lp.initCatmullRom(m.y,g.y,y.y,_.y,this.tension),cp.initCatmullRom(m.z,g.z,y.z,_.z,this.tension));return s.set(op.calc(p),lp.calc(p),cp.calc(p)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(l.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];t.points.push(l.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(new Z().fromArray(l))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ny(r,t,i,s,l){const c=(s-t)*.5,h=(l-i)*.5,d=r*r,p=r*d;return(2*i-2*s+c+h)*p+(-3*i+3*s-2*c-h)*d+c*r+i}function ib(r,t){const i=1-r;return i*i*t}function ab(r,t){return 2*(1-r)*r*t}function sb(r,t){return r*r*t}function Dl(r,t,i,s){return ib(r,t)+ab(r,i)+sb(r,s)}function rb(r,t){const i=1-r;return i*i*i*t}function ob(r,t){const i=1-r;return 3*i*i*r*t}function lb(r,t){return 3*(1-r)*r*r*t}function cb(r,t){return r*r*r*t}function Nl(r,t,i,s,l){return rb(r,t)+ob(r,i)+lb(r,s)+cb(r,l)}class $x extends la{constructor(t=new It,i=new It,s=new It,l=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=s,this.v3=l}getPoint(t,i=new It){const s=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return s.set(Nl(t,l.x,c.x,h.x,d.x),Nl(t,l.y,c.y,h.y,d.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ub extends la{constructor(t=new Z,i=new Z,s=new Z,l=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=s,this.v3=l}getPoint(t,i=new Z){const s=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return s.set(Nl(t,l.x,c.x,h.x,d.x),Nl(t,l.y,c.y,h.y,d.y),Nl(t,l.z,c.z,h.z,d.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tS extends la{constructor(t=new It,i=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new It){const s=i;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new It){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fb extends la{constructor(t=new Z,i=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new Z){const s=i;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new Z){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eS extends la{constructor(t=new It,i=new It,s=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new It){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(Dl(t,l.x,c.x,h.x),Dl(t,l.y,c.y,h.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hb extends la{constructor(t=new Z,i=new Z,s=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new Z){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(Dl(t,l.x,c.x,h.x),Dl(t,l.y,c.y,h.y),Dl(t,l.z,c.z,h.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nS extends la{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new It){const s=i,l=this.points,c=(l.length-1)*t,h=Math.floor(c),d=c-h,p=l[h===0?h:h-1],m=l[h],_=l[h>l.length-2?l.length-1:h+1],g=l[h>l.length-3?l.length-1:h+2];return s.set(Ny(d,p.x,m.x,_.x,g.x),Ny(d,p.y,m.y,_.y,g.y)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(l.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];t.points.push(l.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(new It().fromArray(l))}return this}}var cm=Object.freeze({__proto__:null,ArcCurve:eb,CatmullRomCurve3:nb,CubicBezierCurve:$x,CubicBezierCurve3:ub,EllipseCurve:Dm,LineCurve:tS,LineCurve3:fb,QuadraticBezierCurve:eS,QuadraticBezierCurve3:hb,SplineCurve:nS});class db extends la{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(i)){const s=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cm[s](i,t))}return this}getPoint(t,i){const s=t*this.getLength(),l=this.getCurveLengths();let c=0;for(;c<l.length;){if(l[c]>=s){const h=l[c]-s,d=this.curves[c],p=d.getLength(),m=p===0?0:1-h/p;return d.getPointAt(m,i)}c++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let i=0;for(let s=0,l=this.curves.length;s<l;s++)i+=this.curves[s].getLength(),t.push(i);return this.cacheLengths=t,t}getSpacedPoints(t=40){const i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return this.autoClose&&i.push(i[0]),i}getPoints(t=12){const i=[];let s;for(let l=0,c=this.curves;l<c.length;l++){const h=c[l],d=h.isEllipseCurve?t*2:h.isLineCurve||h.isLineCurve3?1:h.isSplineCurve?t*h.points.length:t,p=h.getPoints(d);for(let m=0;m<p.length;m++){const _=p[m];s&&s.equals(_)||(i.push(_),s=_)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(t){super.copy(t),this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){const l=t.curves[i];this.curves.push(l.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let i=0,s=this.curves.length;i<s;i++){const l=this.curves[i];t.curves.push(l.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let i=0,s=t.curves.length;i<s;i++){const l=t.curves[i];this.curves.push(new cm[l.type]().fromJSON(l))}return this}}class Uy extends db{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let i=1,s=t.length;i<s;i++)this.lineTo(t[i].x,t[i].y);return this}moveTo(t,i){return this.currentPoint.set(t,i),this}lineTo(t,i){const s=new tS(this.currentPoint.clone(),new It(t,i));return this.curves.push(s),this.currentPoint.set(t,i),this}quadraticCurveTo(t,i,s,l){const c=new eS(this.currentPoint.clone(),new It(t,i),new It(s,l));return this.curves.push(c),this.currentPoint.set(s,l),this}bezierCurveTo(t,i,s,l,c,h){const d=new $x(this.currentPoint.clone(),new It(t,i),new It(s,l),new It(c,h));return this.curves.push(d),this.currentPoint.set(c,h),this}splineThru(t){const i=[this.currentPoint.clone()].concat(t),s=new nS(i);return this.curves.push(s),this.currentPoint.copy(t[t.length-1]),this}arc(t,i,s,l,c,h){const d=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(t+d,i+p,s,l,c,h),this}absarc(t,i,s,l,c,h){return this.absellipse(t,i,s,s,l,c,h),this}ellipse(t,i,s,l,c,h,d,p){const m=this.currentPoint.x,_=this.currentPoint.y;return this.absellipse(t+m,i+_,s,l,c,h,d,p),this}absellipse(t,i,s,l,c,h,d,p){const m=new Dm(t,i,s,l,c,h,d,p);if(this.curves.length>0){const g=m.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(m);const _=m.getPoint(1);return this.currentPoint.copy(_),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class iS extends Uy{constructor(t){super(t),this.uuid=Ro(),this.type="Shape",this.holes=[]}getPointsHoles(t){const i=[];for(let s=0,l=this.holes.length;s<l;s++)i[s]=this.holes[s].getPoints(t);return i}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){const l=t.holes[i];this.holes.push(l.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let i=0,s=this.holes.length;i<s;i++){const l=this.holes[i];t.holes.push(l.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let i=0,s=t.holes.length;i<s;i++){const l=t.holes[i];this.holes.push(new Uy().fromJSON(l))}return this}}function pb(r,t,i=2){const s=t&&t.length,l=s?t[0]*i:r.length;let c=aS(r,0,l,i,!0);const h=[];if(!c||c.next===c.prev)return h;let d,p,m;if(s&&(c=yb(r,t,c,i)),r.length>80*i){d=1/0,p=1/0;let _=-1/0,g=-1/0;for(let y=i;y<l;y+=i){const S=r[y],E=r[y+1];S<d&&(d=S),E<p&&(p=E),S>_&&(_=S),E>g&&(g=E)}m=Math.max(_-d,g-p),m=m!==0?32767/m:0}return Il(c,h,i,d,p,m,0),h}function aS(r,t,i,s,l){let c;if(l===Db(r,t,i,s)>0)for(let h=t;h<i;h+=s)c=Ly(h/s|0,r[h],r[h+1],c);else for(let h=i-s;h>=t;h-=s)c=Ly(h/s|0,r[h],r[h+1],c);return c&&bo(c,c.next)&&(Fl(c),c=c.next),c}function ur(r,t){if(!r)return r;t||(t=r);let i=r,s;do if(s=!1,!i.steiner&&(bo(i,i.next)||sn(i.prev,i,i.next)===0)){if(Fl(i),i=t=i.prev,i===i.next)break;s=!0}else i=i.next;while(s||i!==t);return t}function Il(r,t,i,s,l,c,h){if(!r)return;!h&&c&&Tb(r,s,l,c);let d=r;for(;r.prev!==r.next;){const p=r.prev,m=r.next;if(c?gb(r,s,l,c):mb(r)){t.push(p.i,r.i,m.i),Fl(r),r=m.next,d=m.next;continue}if(r=m,r===d){h?h===1?(r=_b(ur(r),t),Il(r,t,i,s,l,c,2)):h===2&&vb(r,t,i,s,l,c):Il(ur(r),t,i,s,l,c,1);break}}}function mb(r){const t=r.prev,i=r,s=r.next;if(sn(t,i,s)>=0)return!1;const l=t.x,c=i.x,h=s.x,d=t.y,p=i.y,m=s.y,_=Math.min(l,c,h),g=Math.min(d,p,m),y=Math.max(l,c,h),S=Math.max(d,p,m);let E=s.next;for(;E!==t;){if(E.x>=_&&E.x<=y&&E.y>=g&&E.y<=S&&Cl(l,d,c,p,h,m,E.x,E.y)&&sn(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function gb(r,t,i,s){const l=r.prev,c=r,h=r.next;if(sn(l,c,h)>=0)return!1;const d=l.x,p=c.x,m=h.x,_=l.y,g=c.y,y=h.y,S=Math.min(d,p,m),E=Math.min(_,g,y),R=Math.max(d,p,m),M=Math.max(_,g,y),x=um(S,E,t,i,s),L=um(R,M,t,i,s);let N=r.prevZ,A=r.nextZ;for(;N&&N.z>=x&&A&&A.z<=L;){if(N.x>=S&&N.x<=R&&N.y>=E&&N.y<=M&&N!==l&&N!==h&&Cl(d,_,p,g,m,y,N.x,N.y)&&sn(N.prev,N,N.next)>=0||(N=N.prevZ,A.x>=S&&A.x<=R&&A.y>=E&&A.y<=M&&A!==l&&A!==h&&Cl(d,_,p,g,m,y,A.x,A.y)&&sn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;N&&N.z>=x;){if(N.x>=S&&N.x<=R&&N.y>=E&&N.y<=M&&N!==l&&N!==h&&Cl(d,_,p,g,m,y,N.x,N.y)&&sn(N.prev,N,N.next)>=0)return!1;N=N.prevZ}for(;A&&A.z<=L;){if(A.x>=S&&A.x<=R&&A.y>=E&&A.y<=M&&A!==l&&A!==h&&Cl(d,_,p,g,m,y,A.x,A.y)&&sn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function _b(r,t){let i=r;do{const s=i.prev,l=i.next.next;!bo(s,l)&&rS(s,i,i.next,l)&&Bl(s,l)&&Bl(l,s)&&(t.push(s.i,i.i,l.i),Fl(i),Fl(i.next),i=r=l),i=i.next}while(i!==r);return ur(i)}function vb(r,t,i,s,l,c){let h=r;do{let d=h.next.next;for(;d!==h.prev;){if(h.i!==d.i&&Rb(h,d)){let p=oS(h,d);h=ur(h,h.next),p=ur(p,p.next),Il(h,t,i,s,l,c,0),Il(p,t,i,s,l,c,0);return}d=d.next}h=h.next}while(h!==r)}function yb(r,t,i,s){const l=[];for(let c=0,h=t.length;c<h;c++){const d=t[c]*s,p=c<h-1?t[c+1]*s:r.length,m=aS(r,d,p,s,!1);m===m.next&&(m.steiner=!0),l.push(Ab(m))}l.sort(xb);for(let c=0;c<l.length;c++)i=Sb(l[c],i);return i}function xb(r,t){let i=r.x-t.x;if(i===0&&(i=r.y-t.y,i===0)){const s=(r.next.y-r.y)/(r.next.x-r.x),l=(t.next.y-t.y)/(t.next.x-t.x);i=s-l}return i}function Sb(r,t){const i=Mb(r,t);if(!i)return t;const s=oS(i,r);return ur(s,s.next),ur(i,i.next)}function Mb(r,t){let i=t;const s=r.x,l=r.y;let c=-1/0,h;if(bo(r,i))return i;do{if(bo(r,i.next))return i.next;if(l<=i.y&&l>=i.next.y&&i.next.y!==i.y){const g=i.x+(l-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(g<=s&&g>c&&(c=g,h=i.x<i.next.x?i:i.next,g===s))return h}i=i.next}while(i!==t);if(!h)return null;const d=h,p=h.x,m=h.y;let _=1/0;i=h;do{if(s>=i.x&&i.x>=p&&s!==i.x&&sS(l<m?s:c,l,p,m,l<m?c:s,l,i.x,i.y)){const g=Math.abs(l-i.y)/(s-i.x);Bl(i,r)&&(g<_||g===_&&(i.x>h.x||i.x===h.x&&Eb(h,i)))&&(h=i,_=g)}i=i.next}while(i!==d);return h}function Eb(r,t){return sn(r.prev,r,t.prev)<0&&sn(t.next,r,r.next)<0}function Tb(r,t,i,s){let l=r;do l.z===0&&(l.z=um(l.x,l.y,t,i,s)),l.prevZ=l.prev,l.nextZ=l.next,l=l.next;while(l!==r);l.prevZ.nextZ=null,l.prevZ=null,bb(l)}function bb(r){let t,i=1;do{let s=r,l;r=null;let c=null;for(t=0;s;){t++;let h=s,d=0;for(let m=0;m<i&&(d++,h=h.nextZ,!!h);m++);let p=i;for(;d>0||p>0&&h;)d!==0&&(p===0||!h||s.z<=h.z)?(l=s,s=s.nextZ,d--):(l=h,h=h.nextZ,p--),c?c.nextZ=l:r=l,l.prevZ=c,c=l;s=h}c.nextZ=null,i*=2}while(t>1);return r}function um(r,t,i,s,l){return r=(r-i)*l|0,t=(t-s)*l|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Ab(r){let t=r,i=r;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==r);return i}function sS(r,t,i,s,l,c,h,d){return(l-h)*(t-d)>=(r-h)*(c-d)&&(r-h)*(s-d)>=(i-h)*(t-d)&&(i-h)*(c-d)>=(l-h)*(s-d)}function Cl(r,t,i,s,l,c,h,d){return!(r===h&&t===d)&&sS(r,t,i,s,l,c,h,d)}function Rb(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Cb(r,t)&&(Bl(r,t)&&Bl(t,r)&&wb(r,t)&&(sn(r.prev,r,t.prev)||sn(r,t.prev,t))||bo(r,t)&&sn(r.prev,r,r.next)>0&&sn(t.prev,t,t.next)>0)}function sn(r,t,i){return(t.y-r.y)*(i.x-t.x)-(t.x-r.x)*(i.y-t.y)}function bo(r,t){return r.x===t.x&&r.y===t.y}function rS(r,t,i,s){const l=Lu(sn(r,t,i)),c=Lu(sn(r,t,s)),h=Lu(sn(i,s,r)),d=Lu(sn(i,s,t));return!!(l!==c&&h!==d||l===0&&Uu(r,i,t)||c===0&&Uu(r,s,t)||h===0&&Uu(i,r,s)||d===0&&Uu(i,t,s))}function Uu(r,t,i){return t.x<=Math.max(r.x,i.x)&&t.x>=Math.min(r.x,i.x)&&t.y<=Math.max(r.y,i.y)&&t.y>=Math.min(r.y,i.y)}function Lu(r){return r>0?1:r<0?-1:0}function Cb(r,t){let i=r;do{if(i.i!==r.i&&i.next.i!==r.i&&i.i!==t.i&&i.next.i!==t.i&&rS(i,i.next,r,t))return!0;i=i.next}while(i!==r);return!1}function Bl(r,t){return sn(r.prev,r,r.next)<0?sn(r,t,r.next)>=0&&sn(r,r.prev,t)>=0:sn(r,t,r.prev)<0||sn(r,r.next,t)<0}function wb(r,t){let i=r,s=!1;const l=(r.x+t.x)/2,c=(r.y+t.y)/2;do i.y>c!=i.next.y>c&&i.next.y!==i.y&&l<(i.next.x-i.x)*(c-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==r);return s}function oS(r,t){const i=fm(r.i,r.x,r.y),s=fm(t.i,t.x,t.y),l=r.next,c=t.prev;return r.next=t,t.prev=r,i.next=l,l.prev=i,s.next=i,i.prev=s,c.next=s,s.prev=c,s}function Ly(r,t,i,s){const l=fm(r,t,i);return s?(l.next=s.next,l.prev=s,s.next.prev=l,s.next=l):(l.prev=l,l.next=l),l}function Fl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function fm(r,t,i){return{i:r,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Db(r,t,i,s){let l=0;for(let c=t,h=i-s;c<i;c+=s)l+=(r[h]-r[c])*(r[c+1]+r[h+1]),h=c;return l}class Nb{static triangulate(t,i,s=2){return pb(t,i,s)}}class po{static area(t){const i=t.length;let s=0;for(let l=i-1,c=0;c<i;l=c++)s+=t[l].x*t[c].y-t[c].x*t[l].y;return s*.5}static isClockWise(t){return po.area(t)<0}static triangulateShape(t,i){const s=[],l=[],c=[];Oy(t),Py(s,t);let h=t.length;i.forEach(Oy);for(let p=0;p<i.length;p++)l.push(h),h+=i[p].length,Py(s,i[p]);const d=Nb.triangulate(s,l);for(let p=0;p<d.length;p+=3)c.push(d.slice(p,p+3));return c}}function Oy(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Py(r,t){for(let i=0;i<t.length;i++)r.push(t[i].x),r.push(t[i].y)}class Um extends Di{constructor(t=new iS([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];const s=this,l=[],c=[];for(let d=0,p=t.length;d<p;d++){const m=t[d];h(m)}this.setAttribute("position",new wn(l,3)),this.setAttribute("uv",new wn(c,2)),this.computeVertexNormals();function h(d){const p=[],m=i.curveSegments!==void 0?i.curveSegments:12,_=i.steps!==void 0?i.steps:1,g=i.depth!==void 0?i.depth:1;let y=i.bevelEnabled!==void 0?i.bevelEnabled:!0,S=i.bevelThickness!==void 0?i.bevelThickness:.2,E=i.bevelSize!==void 0?i.bevelSize:S-.1,R=i.bevelOffset!==void 0?i.bevelOffset:0,M=i.bevelSegments!==void 0?i.bevelSegments:3;const x=i.extrudePath,L=i.UVGenerator!==void 0?i.UVGenerator:Ub;let N,A=!1,F,P,O,I;x&&(N=x.getSpacedPoints(_),A=!0,y=!1,F=x.computeFrenetFrames(_,!1),P=new Z,O=new Z,I=new Z),y||(M=0,S=0,E=0,R=0);const w=d.extractPoints(m);let C=w.shape;const G=w.holes;if(!po.isClockWise(C)){C=C.reverse();for(let bt=0,j=G.length;bt<j;bt++){const ht=G[bt];po.isClockWise(ht)&&(G[bt]=ht.reverse())}}function st(bt){const ht=10000000000000001e-36;let ct=bt[0];for(let pt=1;pt<=bt.length;pt++){const Mt=pt%bt.length,W=bt[Mt],Nt=W.x-ct.x,Wt=W.y-ct.y,U=Nt*Nt+Wt*Wt,T=Math.max(Math.abs(W.x),Math.abs(W.y),Math.abs(ct.x),Math.abs(ct.y)),et=ht*T*T;if(U<=et){bt.splice(Mt,1),pt--;continue}ct=W}}st(C),G.forEach(st);const ft=G.length,nt=C;for(let bt=0;bt<ft;bt++){const j=G[bt];C=C.concat(j)}function X(bt,j,ht){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),bt.clone().addScaledVector(j,ht)}const ot=C.length;function Q(bt,j,ht){let ct,pt,Mt;const W=bt.x-j.x,Nt=bt.y-j.y,Wt=ht.x-bt.x,U=ht.y-bt.y,T=W*W+Nt*Nt,et=W*U-Nt*Wt;if(Math.abs(et)>Number.EPSILON){const gt=Math.sqrt(T),Ct=Math.sqrt(Wt*Wt+U*U),xt=j.x-Nt/gt,Kt=j.y+W/gt,Bt=ht.x-U/Ct,te=ht.y+Wt/Ct,ae=((Bt-xt)*U-(te-Kt)*Wt)/(W*U-Nt*Wt);ct=xt+W*ae-bt.x,pt=Kt+Nt*ae-bt.y;const Lt=ct*ct+pt*pt;if(Lt<=2)return new It(ct,pt);Mt=Math.sqrt(Lt/2)}else{let gt=!1;W>Number.EPSILON?Wt>Number.EPSILON&&(gt=!0):W<-Number.EPSILON?Wt<-Number.EPSILON&&(gt=!0):Math.sign(Nt)===Math.sign(U)&&(gt=!0),gt?(ct=-Nt,pt=W,Mt=Math.sqrt(T)):(ct=W,pt=Nt,Mt=Math.sqrt(T/2))}return new It(ct/Mt,pt/Mt)}const mt=[];for(let bt=0,j=nt.length,ht=j-1,ct=bt+1;bt<j;bt++,ht++,ct++)ht===j&&(ht=0),ct===j&&(ct=0),mt[bt]=Q(nt[bt],nt[ht],nt[ct]);const Tt=[];let Ht,Jt=mt.concat();for(let bt=0,j=ft;bt<j;bt++){const ht=G[bt];Ht=[];for(let ct=0,pt=ht.length,Mt=pt-1,W=ct+1;ct<pt;ct++,Mt++,W++)Mt===pt&&(Mt=0),W===pt&&(W=0),Ht[ct]=Q(ht[ct],ht[Mt],ht[W]);Tt.push(Ht),Jt=Jt.concat(Ht)}let he;if(M===0)he=po.triangulateShape(nt,G);else{const bt=[],j=[];for(let ht=0;ht<M;ht++){const ct=ht/M,pt=S*Math.cos(ct*Math.PI/2),Mt=E*Math.sin(ct*Math.PI/2)+R;for(let W=0,Nt=nt.length;W<Nt;W++){const Wt=X(nt[W],mt[W],Mt);Ot(Wt.x,Wt.y,-pt),ct===0&&bt.push(Wt)}for(let W=0,Nt=ft;W<Nt;W++){const Wt=G[W];Ht=Tt[W];const U=[];for(let T=0,et=Wt.length;T<et;T++){const gt=X(Wt[T],Ht[T],Mt);Ot(gt.x,gt.y,-pt),ct===0&&U.push(gt)}ct===0&&j.push(U)}}he=po.triangulateShape(bt,j)}const V=he.length,yt=E+R;for(let bt=0;bt<ot;bt++){const j=y?X(C[bt],Jt[bt],yt):C[bt];A?(O.copy(F.normals[0]).multiplyScalar(j.x),P.copy(F.binormals[0]).multiplyScalar(j.y),I.copy(N[0]).add(O).add(P),Ot(I.x,I.y,I.z)):Ot(j.x,j.y,0)}for(let bt=1;bt<=_;bt++)for(let j=0;j<ot;j++){const ht=y?X(C[j],Jt[j],yt):C[j];A?(O.copy(F.normals[bt]).multiplyScalar(ht.x),P.copy(F.binormals[bt]).multiplyScalar(ht.y),I.copy(N[bt]).add(O).add(P),Ot(I.x,I.y,I.z)):Ot(ht.x,ht.y,g/_*bt)}for(let bt=M-1;bt>=0;bt--){const j=bt/M,ht=S*Math.cos(j*Math.PI/2),ct=E*Math.sin(j*Math.PI/2)+R;for(let pt=0,Mt=nt.length;pt<Mt;pt++){const W=X(nt[pt],mt[pt],ct);Ot(W.x,W.y,g+ht)}for(let pt=0,Mt=G.length;pt<Mt;pt++){const W=G[pt];Ht=Tt[pt];for(let Nt=0,Wt=W.length;Nt<Wt;Nt++){const U=X(W[Nt],Ht[Nt],ct);A?Ot(U.x,U.y+N[_-1].y,N[_-1].x+ht):Ot(U.x,U.y,g+ht)}}}it(),lt();function it(){const bt=l.length/3;if(y){let j=0,ht=ot*j;for(let ct=0;ct<V;ct++){const pt=he[ct];Dt(pt[2]+ht,pt[1]+ht,pt[0]+ht)}j=_+M*2,ht=ot*j;for(let ct=0;ct<V;ct++){const pt=he[ct];Dt(pt[0]+ht,pt[1]+ht,pt[2]+ht)}}else{for(let j=0;j<V;j++){const ht=he[j];Dt(ht[2],ht[1],ht[0])}for(let j=0;j<V;j++){const ht=he[j];Dt(ht[0]+ot*_,ht[1]+ot*_,ht[2]+ot*_)}}s.addGroup(bt,l.length/3-bt,0)}function lt(){const bt=l.length/3;let j=0;wt(nt,j),j+=nt.length;for(let ht=0,ct=G.length;ht<ct;ht++){const pt=G[ht];wt(pt,j),j+=pt.length}s.addGroup(bt,l.length/3-bt,1)}function wt(bt,j){let ht=bt.length;for(;--ht>=0;){const ct=ht;let pt=ht-1;pt<0&&(pt=bt.length-1);for(let Mt=0,W=_+M*2;Mt<W;Mt++){const Nt=ot*Mt,Wt=ot*(Mt+1),U=j+ct+Nt,T=j+pt+Nt,et=j+pt+Wt,gt=j+ct+Wt;Rt(U,T,et,gt)}}}function Ot(bt,j,ht){p.push(bt),p.push(j),p.push(ht)}function Dt(bt,j,ht){Vt(bt),Vt(j),Vt(ht);const ct=l.length/3,pt=L.generateTopUV(s,l,ct-3,ct-2,ct-1);B(pt[0]),B(pt[1]),B(pt[2])}function Rt(bt,j,ht,ct){Vt(bt),Vt(j),Vt(ct),Vt(j),Vt(ht),Vt(ct);const pt=l.length/3,Mt=L.generateSideWallUV(s,l,pt-6,pt-3,pt-2,pt-1);B(Mt[0]),B(Mt[1]),B(Mt[3]),B(Mt[1]),B(Mt[2]),B(Mt[3])}function Vt(bt){l.push(p[bt*3+0]),l.push(p[bt*3+1]),l.push(p[bt*3+2])}function B(bt){c.push(bt.x),c.push(bt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),i=this.parameters.shapes,s=this.parameters.options;return Lb(i,s,t)}static fromJSON(t,i){const s=[];for(let c=0,h=t.shapes.length;c<h;c++){const d=i[t.shapes[c]];s.push(d)}const l=t.options.extrudePath;return l!==void 0&&(t.options.extrudePath=new cm[l.type]().fromJSON(l)),new Um(s,t.options)}}const Ub={generateTopUV:function(r,t,i,s,l){const c=t[i*3],h=t[i*3+1],d=t[s*3],p=t[s*3+1],m=t[l*3],_=t[l*3+1];return[new It(c,h),new It(d,p),new It(m,_)]},generateSideWallUV:function(r,t,i,s,l,c){const h=t[i*3],d=t[i*3+1],p=t[i*3+2],m=t[s*3],_=t[s*3+1],g=t[s*3+2],y=t[l*3],S=t[l*3+1],E=t[l*3+2],R=t[c*3],M=t[c*3+1],x=t[c*3+2];return Math.abs(d-_)<Math.abs(h-m)?[new It(h,1-p),new It(m,1-g),new It(y,1-E),new It(R,1-x)]:[new It(d,1-p),new It(_,1-g),new It(S,1-E),new It(M,1-x)]}};function Lb(r,t,i){if(i.shapes=[],Array.isArray(r))for(let s=0,l=r.length;s<l;s++){const c=r[s];i.shapes.push(c.uuid)}else i.shapes.push(r.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}class Lm extends wm{constructor(t=1,i=0){const s=(1+Math.sqrt(5))/2,l=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],c=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(l,c,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Lm(t.radius,t.detail)}}class Ao extends Di{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,_=p+1,g=t/d,y=i/p,S=[],E=[],R=[],M=[];for(let x=0;x<_;x++){const L=x*y-h;for(let N=0;N<m;N++){const A=N*g-c;E.push(A,-L,0),R.push(0,0,1),M.push(N/d),M.push(1-x/p)}}for(let x=0;x<p;x++)for(let L=0;L<d;L++){const N=L+m*x,A=L+m*(x+1),F=L+1+m*(x+1),P=L+1+m*x;S.push(N,A,P),S.push(A,F,P)}this.setIndex(S),this.setAttribute("position",new wn(E,3)),this.setAttribute("normal",new wn(R,3)),this.setAttribute("uv",new wn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ao(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ku extends Di{constructor(t=.5,i=1,s=32,l=1,c=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:c,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],p=[],m=[],_=[];let g=t;const y=(i-t)/l,S=new Z,E=new It;for(let R=0;R<=l;R++){for(let M=0;M<=s;M++){const x=c+M/s*h;S.x=g*Math.cos(x),S.y=g*Math.sin(x),p.push(S.x,S.y,S.z),m.push(0,0,1),E.x=(S.x/i+1)/2,E.y=(S.y/i+1)/2,_.push(E.x,E.y)}g+=y}for(let R=0;R<l;R++){const M=R*(s+1);for(let x=0;x<s;x++){const L=x+M,N=L,A=L+s+1,F=L+s+2,P=L+1;d.push(N,A,P),d.push(A,F,P)}}this.setIndex(d),this.setAttribute("position",new wn(p,3)),this.setAttribute("normal",new wn(m,3)),this.setAttribute("uv",new wn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ku(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ju extends Vl{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gx,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ob extends Vl{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pb extends Vl{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class lS extends zn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class zb extends lS{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}}const up=new en,zy=new Z,Iy=new Z;class Ib{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=oa,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rm,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;zy.setFromMatrixPosition(t.matrixWorld),i.position.copy(zy),Iy.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(Iy),i.updateMatrixWorld(),up.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(up,i.coordinateSystem,i.reversedDepth),i.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(up)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class cS extends Zx{constructor(t=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,h=s+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class Bb extends Ib{constructor(){super(new cS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fb extends lS{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new Bb}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hb extends wi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const By=new en;class Gb{constructor(t,i,s=0,l=1/0){this.ray=new Tm(t,i),this.near=s,this.far=l,this.camera=null,this.layers=new bm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return By.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(By),this}intersectObject(t,i=!0,s=[]){return hm(t,this,s,i),s.sort(Fy),s}intersectObjects(t,i=!0,s=[]){for(let l=0,c=t.length;l<c;l++)hm(t[l],this,s,i);return s.sort(Fy),s}}function Fy(r,t){return r.distance-t.distance}function hm(r,t,i,s){let l=!0;if(r.layers.test(t.layers)&&r.raycast(t,i)===!1&&(l=!1),l===!0&&s===!0){const c=r.children;for(let h=0,d=c.length;h<d;h++)hm(c[h],t,i,!0)}}class Hy{constructor(t=1,i=0,s=0){this.radius=t,this.phi=i,this.theta=s}set(t,i,s){return this.radius=t,this.phi=i,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,i,s){return this.radius=Math.sqrt(t*t+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(Me(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Vb extends fr{constructor(t,i=null){super(),this.object=t,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Gy(r,t,i,s){const l=kb(s);switch(i){case Ix:return r*t;case Fx:return r*t/l.components*l.byteLength;case ym:return r*t/l.components*l.byteLength;case Hx:return r*t*2/l.components*l.byteLength;case xm:return r*t*2/l.components*l.byteLength;case Bx:return r*t*3/l.components*l.byteLength;case Gi:return r*t*4/l.components*l.byteLength;case Sm:return r*t*4/l.components*l.byteLength;case Hu:case Gu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Vu:case ku:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Pp:case Ip:return Math.max(r,16)*Math.max(t,8)/4;case Op:case zp:return Math.max(r,8)*Math.max(t,8)/2;case Bp:case Fp:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Hp:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Gp:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Vp:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case kp:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Xp:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case jp:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case qp:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Yp:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Wp:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Zp:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Kp:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Qp:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Jp:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case $p:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case tm:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case em:case nm:case im:return Math.ceil(r/4)*Math.ceil(t/4)*16;case am:case sm:return Math.ceil(r/4)*Math.ceil(t/4)*8;case rm:case om:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function kb(r){switch(r){case oa:case Lx:return{byteLength:1,components:1};case Ul:case Ox:case Hl:return{byteLength:2,components:1};case _m:case vm:return{byteLength:2,components:4};case lr:case gm:case La:return{byteLength:4,components:1};case Px:case zx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mm);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uS(){let r=null,t=!1,i=null,s=null;function l(c,h){i(c,h),s=r.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=r.requestAnimationFrame(l),t=!0)},stop:function(){r.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){r=c}}}function Xb(r){const t=new WeakMap;function i(d,p){const m=d.array,_=d.usage,g=m.byteLength,y=r.createBuffer();r.bindBuffer(p,y),r.bufferData(p,m,_),d.onUploadCallback();let S;if(m instanceof Float32Array)S=r.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=r.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=r.HALF_FLOAT:S=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=r.SHORT;else if(m instanceof Uint32Array)S=r.UNSIGNED_INT;else if(m instanceof Int32Array)S=r.INT;else if(m instanceof Int8Array)S=r.BYTE;else if(m instanceof Uint8Array)S=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,m){const _=p.array,g=p.updateRanges;if(r.bindBuffer(m,d),g.length===0)r.bufferSubData(m,0,_);else{g.sort((S,E)=>S.start-E.start);let y=0;for(let S=1;S<g.length;S++){const E=g[y],R=g[S];R.start<=E.start+E.count+1?E.count=Math.max(E.count,R.start+R.count-E.start):(++y,g[y]=R)}g.length=y+1;for(let S=0,E=g.length;S<E;S++){const R=g[S];r.bufferSubData(m,R.start*_.BYTES_PER_ELEMENT,_,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(r.deleteBuffer(p.buffer),t.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=t.get(d);(!_||_.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:h}}var jb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qb=`#ifdef USE_ALPHAHASH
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
#endif`,Yb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Jb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$b=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aA=`#ifdef USE_IRIDESCENCE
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
#endif`,sA=`#ifdef USE_BUMPMAP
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
#endif`,rA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uA=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hA=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dA=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,pA=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,mA=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gA=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_A=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,SA="gl_FragColor = linearToOutputTexel( gl_FragColor );",MA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,EA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,TA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bA=`#ifdef USE_ENVMAP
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
#endif`,AA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,CA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,NA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UA=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,LA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,PA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zA=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,IA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,BA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,FA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VA=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,kA=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,XA=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,WA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,QA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,JA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$A=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t2=`#if defined( USE_POINTS_UV )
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
#endif`,e2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r2=`#ifdef USE_MORPHTARGETS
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
#endif`,o2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,c2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,u2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d2=`#ifdef USE_NORMALMAP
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
#endif`,p2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,x2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,R2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,C2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,w2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,D2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N2=`#ifdef USE_SKINNING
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
#endif`,U2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L2=`#ifdef USE_SKINNING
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
#endif`,O2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B2=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,F2=`#ifdef USE_TRANSMISSION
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
#endif`,H2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const X2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j2=`uniform sampler2D t2D;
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
}`,q2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K2=`#include <common>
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
}`,Q2=`#if DEPTH_PACKING == 3200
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
}`,J2=`#define DISTANCE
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
}`,$2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nR=`uniform float scale;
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
}`,iR=`uniform vec3 diffuse;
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
}`,aR=`#include <common>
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
}`,sR=`uniform vec3 diffuse;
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
}`,rR=`#define LAMBERT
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
}`,oR=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lR=`#define MATCAP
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
}`,cR=`#define MATCAP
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
}`,uR=`#define NORMAL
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
}`,fR=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hR=`#define PHONG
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
}`,dR=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pR=`#define STANDARD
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
}`,mR=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,gR=`#define TOON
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
}`,_R=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,vR=`uniform float size;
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
}`,yR=`uniform vec3 diffuse;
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
}`,xR=`#include <common>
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
}`,SR=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,MR=`uniform float rotation;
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
}`,ER=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:jb,alphahash_pars_fragment:qb,alphamap_fragment:Yb,alphamap_pars_fragment:Wb,alphatest_fragment:Zb,alphatest_pars_fragment:Kb,aomap_fragment:Qb,aomap_pars_fragment:Jb,batching_pars_vertex:$b,batching_vertex:tA,begin_vertex:eA,beginnormal_vertex:nA,bsdfs:iA,iridescence_fragment:aA,bumpmap_pars_fragment:sA,clipping_planes_fragment:rA,clipping_planes_pars_fragment:oA,clipping_planes_pars_vertex:lA,clipping_planes_vertex:cA,color_fragment:uA,color_pars_fragment:fA,color_pars_vertex:hA,color_vertex:dA,common:pA,cube_uv_reflection_fragment:mA,defaultnormal_vertex:gA,displacementmap_pars_vertex:_A,displacementmap_vertex:vA,emissivemap_fragment:yA,emissivemap_pars_fragment:xA,colorspace_fragment:SA,colorspace_pars_fragment:MA,envmap_fragment:EA,envmap_common_pars_fragment:TA,envmap_pars_fragment:bA,envmap_pars_vertex:AA,envmap_physical_pars_fragment:IA,envmap_vertex:RA,fog_vertex:CA,fog_pars_vertex:wA,fog_fragment:DA,fog_pars_fragment:NA,gradientmap_pars_fragment:UA,lightmap_pars_fragment:LA,lights_lambert_fragment:OA,lights_lambert_pars_fragment:PA,lights_pars_begin:zA,lights_toon_fragment:BA,lights_toon_pars_fragment:FA,lights_phong_fragment:HA,lights_phong_pars_fragment:GA,lights_physical_fragment:VA,lights_physical_pars_fragment:kA,lights_fragment_begin:XA,lights_fragment_maps:jA,lights_fragment_end:qA,logdepthbuf_fragment:YA,logdepthbuf_pars_fragment:WA,logdepthbuf_pars_vertex:ZA,logdepthbuf_vertex:KA,map_fragment:QA,map_pars_fragment:JA,map_particle_fragment:$A,map_particle_pars_fragment:t2,metalnessmap_fragment:e2,metalnessmap_pars_fragment:n2,morphinstance_vertex:i2,morphcolor_vertex:a2,morphnormal_vertex:s2,morphtarget_pars_vertex:r2,morphtarget_vertex:o2,normal_fragment_begin:l2,normal_fragment_maps:c2,normal_pars_fragment:u2,normal_pars_vertex:f2,normal_vertex:h2,normalmap_pars_fragment:d2,clearcoat_normal_fragment_begin:p2,clearcoat_normal_fragment_maps:m2,clearcoat_pars_fragment:g2,iridescence_pars_fragment:_2,opaque_fragment:v2,packing:y2,premultiplied_alpha_fragment:x2,project_vertex:S2,dithering_fragment:M2,dithering_pars_fragment:E2,roughnessmap_fragment:T2,roughnessmap_pars_fragment:b2,shadowmap_pars_fragment:A2,shadowmap_pars_vertex:R2,shadowmap_vertex:C2,shadowmask_pars_fragment:w2,skinbase_vertex:D2,skinning_pars_vertex:N2,skinning_vertex:U2,skinnormal_vertex:L2,specularmap_fragment:O2,specularmap_pars_fragment:P2,tonemapping_fragment:z2,tonemapping_pars_fragment:I2,transmission_fragment:B2,transmission_pars_fragment:F2,uv_pars_fragment:H2,uv_pars_vertex:G2,uv_vertex:V2,worldpos_vertex:k2,background_vert:X2,background_frag:j2,backgroundCube_vert:q2,backgroundCube_frag:Y2,cube_vert:W2,cube_frag:Z2,depth_vert:K2,depth_frag:Q2,distanceRGBA_vert:J2,distanceRGBA_frag:$2,equirect_vert:tR,equirect_frag:eR,linedashed_vert:nR,linedashed_frag:iR,meshbasic_vert:aR,meshbasic_frag:sR,meshlambert_vert:rR,meshlambert_frag:oR,meshmatcap_vert:lR,meshmatcap_frag:cR,meshnormal_vert:uR,meshnormal_frag:fR,meshphong_vert:hR,meshphong_frag:dR,meshphysical_vert:pR,meshphysical_frag:mR,meshtoon_vert:gR,meshtoon_frag:_R,points_vert:vR,points_frag:yR,shadow_vert:xR,shadow_frag:SR,sprite_vert:MR,sprite_frag:ER},Yt={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},aa={basic:{uniforms:Yn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Yn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Yn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Yn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Yn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Yn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Yn([Yt.points,Yt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Yn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Yn([Yt.common,Yt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Yn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Yn([Yt.sprite,Yt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:Yn([Yt.common,Yt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:Yn([Yt.lights,Yt.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};aa.physical={uniforms:Yn([aa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const Ou={r:0,b:0,g:0},tr=new Xi,TR=new en;function bR(r,t,i,s,l,c,h){const d=new Ne(0);let p=c===!0?0:1,m,_,g=null,y=0,S=null;function E(N){let A=N.isScene===!0?N.background:null;return A&&A.isTexture&&(A=(N.backgroundBlurriness>0?i:t).get(A)),A}function R(N){let A=!1;const F=E(N);F===null?x(d,p):F&&F.isColor&&(x(F,1),A=!0);const P=r.xr.getEnvironmentBlendMode();P==="additive"?s.buffers.color.setClear(0,0,0,1,h):P==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(r.autoClear||A)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(N,A){const F=E(A);F&&(F.isCubeTexture||F.mapping===tf)?(_===void 0&&(_=new _n(new Pa(1,1,1),new bs({name:"BackgroundCubeMaterial",uniforms:To(aa.backgroundCube.uniforms),vertexShader:aa.backgroundCube.vertexShader,fragmentShader:aa.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(P,O,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),tr.copy(A.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),_.material.uniforms.envMap.value=F,_.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(TR.makeRotationFromEuler(tr)),_.material.toneMapped=ze.getTransfer(F.colorSpace)!==Ye,(g!==F||y!==F.version||S!==r.toneMapping)&&(_.material.needsUpdate=!0,g=F,y=F.version,S=r.toneMapping),_.layers.enableAll(),N.unshift(_,_.geometry,_.material,0,0,null)):F&&F.isTexture&&(m===void 0&&(m=new _n(new Ao(2,2),new bs({name:"BackgroundMaterial",uniforms:To(aa.background.uniforms),vertexShader:aa.background.vertexShader,fragmentShader:aa.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=F,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.toneMapped=ze.getTransfer(F.colorSpace)!==Ye,F.matrixAutoUpdate===!0&&F.updateMatrix(),m.material.uniforms.uvTransform.value.copy(F.matrix),(g!==F||y!==F.version||S!==r.toneMapping)&&(m.material.needsUpdate=!0,g=F,y=F.version,S=r.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function x(N,A){N.getRGB(Ou,Wx(r)),s.buffers.color.setClear(Ou.r,Ou.g,Ou.b,A,h)}function L(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,A=1){d.set(N),p=A,x(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,x(d,p)},render:R,addToRenderList:M,dispose:L}}function AR(r,t){const i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},l=y(null);let c=l,h=!1;function d(C,G,k,st,ft){let nt=!1;const X=g(st,k,G);c!==X&&(c=X,m(c.object)),nt=S(C,st,k,ft),nt&&E(C,st,k,ft),ft!==null&&t.update(ft,r.ELEMENT_ARRAY_BUFFER),(nt||h)&&(h=!1,A(C,G,k,st),ft!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(ft).buffer))}function p(){return r.createVertexArray()}function m(C){return r.bindVertexArray(C)}function _(C){return r.deleteVertexArray(C)}function g(C,G,k){const st=k.wireframe===!0;let ft=s[C.id];ft===void 0&&(ft={},s[C.id]=ft);let nt=ft[G.id];nt===void 0&&(nt={},ft[G.id]=nt);let X=nt[st];return X===void 0&&(X=y(p()),nt[st]=X),X}function y(C){const G=[],k=[],st=[];for(let ft=0;ft<i;ft++)G[ft]=0,k[ft]=0,st[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:k,attributeDivisors:st,object:C,attributes:{},index:null}}function S(C,G,k,st){const ft=c.attributes,nt=G.attributes;let X=0;const ot=k.getAttributes();for(const Q in ot)if(ot[Q].location>=0){const Tt=ft[Q];let Ht=nt[Q];if(Ht===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(Ht=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(Ht=C.instanceColor)),Tt===void 0||Tt.attribute!==Ht||Ht&&Tt.data!==Ht.data)return!0;X++}return c.attributesNum!==X||c.index!==st}function E(C,G,k,st){const ft={},nt=G.attributes;let X=0;const ot=k.getAttributes();for(const Q in ot)if(ot[Q].location>=0){let Tt=nt[Q];Tt===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(Tt=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(Tt=C.instanceColor));const Ht={};Ht.attribute=Tt,Tt&&Tt.data&&(Ht.data=Tt.data),ft[Q]=Ht,X++}c.attributes=ft,c.attributesNum=X,c.index=st}function R(){const C=c.newAttributes;for(let G=0,k=C.length;G<k;G++)C[G]=0}function M(C){x(C,0)}function x(C,G){const k=c.newAttributes,st=c.enabledAttributes,ft=c.attributeDivisors;k[C]=1,st[C]===0&&(r.enableVertexAttribArray(C),st[C]=1),ft[C]!==G&&(r.vertexAttribDivisor(C,G),ft[C]=G)}function L(){const C=c.newAttributes,G=c.enabledAttributes;for(let k=0,st=G.length;k<st;k++)G[k]!==C[k]&&(r.disableVertexAttribArray(k),G[k]=0)}function N(C,G,k,st,ft,nt,X){X===!0?r.vertexAttribIPointer(C,G,k,ft,nt):r.vertexAttribPointer(C,G,k,st,ft,nt)}function A(C,G,k,st){R();const ft=st.attributes,nt=k.getAttributes(),X=G.defaultAttributeValues;for(const ot in nt){const Q=nt[ot];if(Q.location>=0){let mt=ft[ot];if(mt===void 0&&(ot==="instanceMatrix"&&C.instanceMatrix&&(mt=C.instanceMatrix),ot==="instanceColor"&&C.instanceColor&&(mt=C.instanceColor)),mt!==void 0){const Tt=mt.normalized,Ht=mt.itemSize,Jt=t.get(mt);if(Jt===void 0)continue;const he=Jt.buffer,V=Jt.type,yt=Jt.bytesPerElement,it=V===r.INT||V===r.UNSIGNED_INT||mt.gpuType===gm;if(mt.isInterleavedBufferAttribute){const lt=mt.data,wt=lt.stride,Ot=mt.offset;if(lt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<Q.locationSize;Dt++)x(Q.location+Dt,lt.meshPerAttribute);C.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Dt=0;Dt<Q.locationSize;Dt++)M(Q.location+Dt);r.bindBuffer(r.ARRAY_BUFFER,he);for(let Dt=0;Dt<Q.locationSize;Dt++)N(Q.location+Dt,Ht/Q.locationSize,V,Tt,wt*yt,(Ot+Ht/Q.locationSize*Dt)*yt,it)}else{if(mt.isInstancedBufferAttribute){for(let lt=0;lt<Q.locationSize;lt++)x(Q.location+lt,mt.meshPerAttribute);C.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let lt=0;lt<Q.locationSize;lt++)M(Q.location+lt);r.bindBuffer(r.ARRAY_BUFFER,he);for(let lt=0;lt<Q.locationSize;lt++)N(Q.location+lt,Ht/Q.locationSize,V,Tt,Ht*yt,Ht/Q.locationSize*lt*yt,it)}}else if(X!==void 0){const Tt=X[ot];if(Tt!==void 0)switch(Tt.length){case 2:r.vertexAttrib2fv(Q.location,Tt);break;case 3:r.vertexAttrib3fv(Q.location,Tt);break;case 4:r.vertexAttrib4fv(Q.location,Tt);break;default:r.vertexAttrib1fv(Q.location,Tt)}}}}L()}function F(){I();for(const C in s){const G=s[C];for(const k in G){const st=G[k];for(const ft in st)_(st[ft].object),delete st[ft];delete G[k]}delete s[C]}}function P(C){if(s[C.id]===void 0)return;const G=s[C.id];for(const k in G){const st=G[k];for(const ft in st)_(st[ft].object),delete st[ft];delete G[k]}delete s[C.id]}function O(C){for(const G in s){const k=s[G];if(k[C.id]===void 0)continue;const st=k[C.id];for(const ft in st)_(st[ft].object),delete st[ft];delete k[C.id]}}function I(){w(),h=!0,c!==l&&(c=l,m(c.object))}function w(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:I,resetDefaultState:w,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfProgram:O,initAttributes:R,enableAttribute:M,disableUnusedAttributes:L}}function RR(r,t,i){let s;function l(m){s=m}function c(m,_){r.drawArrays(s,m,_),i.update(_,s,1)}function h(m,_,g){g!==0&&(r.drawArraysInstanced(s,m,_,g),i.update(_,s,g))}function d(m,_,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,_,0,g);let S=0;for(let E=0;E<g;E++)S+=_[E];i.update(S,s,1)}function p(m,_,g,y){if(g===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)h(m[E],_[E],y[E]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,_,0,y,0,g);let E=0;for(let R=0;R<g;R++)E+=_[R]*y[R];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function CR(r,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const O=t.get("EXT_texture_filter_anisotropic");l=r.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Gi&&s.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const I=O===Hl&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==oa&&s.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==La&&!I)}function p(O){if(O==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),S=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),L=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),N=r.getParameter(r.MAX_VARYING_VECTORS),A=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),F=E>0,P=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reversedDepthBuffer:y,maxTextures:S,maxVertexTextures:E,maxTextureSize:R,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:A,vertexTextures:F,maxSamples:P}}function wR(r){const t=this;let i=null,s=0,l=!1,c=!1;const h=new Ua,d=new ve,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,y){const S=g.length!==0||y||s!==0||l;return l=y,s=g.length,S},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,y){i=_(g,y,0)},this.setState=function(g,y,S){const E=g.clippingPlanes,R=g.clipIntersection,M=g.clipShadows,x=r.get(g);if(!l||E===null||E.length===0||c&&!M)c?_(null):m();else{const L=c?0:s,N=L*4;let A=x.clippingState||null;p.value=A,A=_(E,y,N,S);for(let F=0;F!==N;++F)A[F]=i[F];x.clippingState=A,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=L}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function _(g,y,S,E){const R=g!==null?g.length:0;let M=null;if(R!==0){if(M=p.value,E!==!0||M===null){const x=S+R*4,L=y.matrixWorldInverse;d.getNormalMatrix(L),(M===null||M.length<x)&&(M=new Float32Array(x));for(let N=0,A=S;N!==R;++N,A+=4)h.copy(g[N]).applyMatrix4(L,d),h.normal.toArray(M,A),M[A+3]=h.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,M}}function DR(r){let t=new WeakMap;function i(h,d){return d===Dp?h.mapping=So:d===Np&&(h.mapping=Mo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Dp||d===Np)if(t.has(h)){const p=t.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new ZT(p.height);return m.fromEquirectangularTexture(r,h),t.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(){t=new WeakMap}return{get:s,dispose:c}}const mo=4,Vy=[.125,.215,.35,.446,.526,.582],sr=20,fp=new cS,ky=new Ne;let hp=null,dp=0,pp=0,mp=!1;const nr=(1+Math.sqrt(5))/2,fo=1/nr,Xy=[new Z(-nr,fo,0),new Z(nr,fo,0),new Z(-fo,0,nr),new Z(fo,0,nr),new Z(0,nr,-fo),new Z(0,nr,fo),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],NR=new Z;class jy{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=NR}=c;hp=this._renderer.getRenderTarget(),dp=this._renderer.getActiveCubeFace(),pp=this._renderer.getActiveMipmapLevel(),mp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(t,s,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hp,dp,pp),this._renderer.xr.enabled=mp,t.scissorTest=!1,Pu(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===So||t.mapping===Mo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hp=this._renderer.getRenderTarget(),dp=this._renderer.getActiveCubeFace(),pp=this._renderer.getActiveMipmapLevel(),mp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:sa,minFilter:sa,generateMipmaps:!1,type:Hl,format:Gi,colorSpace:Eo,depthBuffer:!1},l=qy(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qy(t,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=UR(c)),this._blurMaterial=LR(c,t,i)}return l}_compileMaterial(t){const i=new _n(this._lodPlanes[0],t);this._renderer.compile(i,fp)}_sceneToCubeUV(t,i,s,l,c){const p=new wi(90,1,i,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,y=g.autoClear,S=g.toneMapping;g.getClearColor(ky),g.toneMapping=Ms,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(l),g.clearDepth(),g.setRenderTarget(null));const R=new ar({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),M=new _n(new Pa,R);let x=!1;const L=t.background;L?L.isColor&&(R.color.copy(L),t.background=null,x=!0):(R.color.copy(ky),x=!0);for(let N=0;N<6;N++){const A=N%3;A===0?(p.up.set(0,m[N],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+_[N],c.y,c.z)):A===1?(p.up.set(0,0,m[N]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+_[N],c.z)):(p.up.set(0,m[N],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+_[N]));const F=this._cubeSize;Pu(l,A*F,N>2?F:0,F,F),g.setRenderTarget(l),x&&g.render(M,p),g.render(t,p)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=S,g.autoClear=y,t.background=L}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===So||t.mapping===Mo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wy()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yy());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new _n(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const p=this._cubeSize;Pu(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,fp)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=Xy[(l-c-1)%Xy.length];this._blur(t,c-1,c,h,d)}i.autoClear=s}_blur(t,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,s,l,"latitudinal",c),this._halfBlur(h,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,g=new _n(this._lodPlanes[l],m),y=m.uniforms,S=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*sr-1),R=c/E,M=isFinite(c)?1+Math.floor(_*R):sr;M>sr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${sr}`);const x=[];let L=0;for(let O=0;O<sr;++O){const I=O/R,w=Math.exp(-I*I/2);x.push(w),O===0?L+=w:O<M&&(L+=2*w)}for(let O=0;O<x.length;O++)x[O]=x[O]/L;y.envMap.value=t.texture,y.samples.value=M,y.weights.value=x,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:N}=this;y.dTheta.value=E,y.mipInt.value=N-s;const A=this._sizeLods[l],F=3*A*(l>N-mo?l-N+mo:0),P=4*(this._cubeSize-A);Pu(i,F,P,3*A,2*A),p.setRenderTarget(i),p.render(g,fp)}}function UR(r){const t=[],i=[],s=[];let l=r;const c=r-mo+1+Vy.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>r-mo?p=Vy[h-r+mo-1]:h===0&&(p=0),s.push(p);const m=1/(d-2),_=-m,g=1+m,y=[_,_,g,_,g,g,_,_,g,g,_,g],S=6,E=6,R=3,M=2,x=1,L=new Float32Array(R*E*S),N=new Float32Array(M*E*S),A=new Float32Array(x*E*S);for(let P=0;P<S;P++){const O=P%3*2/3-1,I=P>2?0:-1,w=[O,I,0,O+2/3,I,0,O+2/3,I+1,0,O,I,0,O+2/3,I+1,0,O,I+1,0];L.set(w,R*E*P),N.set(y,M*E*P);const C=[P,P,P,P,P,P];A.set(C,x*E*P)}const F=new Di;F.setAttribute("position",new ki(L,R)),F.setAttribute("uv",new ki(N,M)),F.setAttribute("faceIndex",new ki(A,x)),t.push(F),l>mo&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function qy(r,t,i){const s=new cr(r,t,i);return s.texture.mapping=tf,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Pu(r,t,i,s,l){r.viewport.set(t,i,s,l),r.scissor.set(t,i,s,l)}function LR(r,t,i){const s=new Float32Array(sr),l=new Z(0,1,0);return new bs({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Om(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Yy(){return new bs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Om(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Wy(){return new bs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Om(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Om(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function OR(r){let t=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===Dp||p===Np,_=p===So||p===Mo;if(m||_){let g=t.get(d);const y=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new jy(r)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const S=d.image;return m&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new jy(r)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d){let p=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function PR(r){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=r.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&zl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function zR(r,t,i,s){const l={},c=new WeakMap;function h(g){const y=g.target;y.index!==null&&t.remove(y.index);for(const E in y.attributes)t.remove(y.attributes[E]);y.removeEventListener("dispose",h),delete l[y.id];const S=c.get(y);S&&(t.remove(S),c.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(g,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function p(g){const y=g.attributes;for(const S in y)t.update(y[S],r.ARRAY_BUFFER)}function m(g){const y=[],S=g.index,E=g.attributes.position;let R=0;if(S!==null){const L=S.array;R=S.version;for(let N=0,A=L.length;N<A;N+=3){const F=L[N+0],P=L[N+1],O=L[N+2];y.push(F,P,P,O,O,F)}}else if(E!==void 0){const L=E.array;R=E.version;for(let N=0,A=L.length/3-1;N<A;N+=3){const F=N+0,P=N+1,O=N+2;y.push(F,P,P,O,O,F)}}else return;const M=new(kx(y)?Yx:qx)(y,1);M.version=R;const x=c.get(g);x&&t.remove(x),c.set(g,M)}function _(g){const y=c.get(g);if(y){const S=g.index;S!==null&&y.version<S.version&&m(g)}else m(g);return c.get(g)}return{get:d,update:p,getWireframeAttribute:_}}function IR(r,t,i){let s;function l(y){s=y}let c,h;function d(y){c=y.type,h=y.bytesPerElement}function p(y,S){r.drawElements(s,S,c,y*h),i.update(S,s,1)}function m(y,S,E){E!==0&&(r.drawElementsInstanced(s,S,c,y*h,E),i.update(S,s,E))}function _(y,S,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,c,y,0,E);let M=0;for(let x=0;x<E;x++)M+=S[x];i.update(M,s,1)}function g(y,S,E,R){if(E===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<y.length;x++)m(y[x]/h,S[x],R[x]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,c,y,0,R,0,E);let x=0;for(let L=0;L<E;L++)x+=S[L]*R[L];i.update(x,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function BR(r){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case r.TRIANGLES:i.triangles+=d*(c/3);break;case r.LINES:i.lines+=d*(c/2);break;case r.LINE_STRIP:i.lines+=d*(c-1);break;case r.LINE_LOOP:i.lines+=d*c;break;case r.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function FR(r,t,i){const s=new WeakMap,l=new cn;function c(h,d,p){const m=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let y=s.get(d);if(y===void 0||y.count!==g){let C=function(){I.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var S=C;y!==void 0&&y.texture.dispose();const E=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let A=0;E===!0&&(A=1),R===!0&&(A=2),M===!0&&(A=3);let F=d.attributes.position.count*A,P=1;F>t.maxTextureSize&&(P=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const O=new Float32Array(F*P*4*g),I=new Xx(O,F,P,g);I.type=La,I.needsUpdate=!0;const w=A*4;for(let G=0;G<g;G++){const k=x[G],st=L[G],ft=N[G],nt=F*P*4*G;for(let X=0;X<k.count;X++){const ot=X*w;E===!0&&(l.fromBufferAttribute(k,X),O[nt+ot+0]=l.x,O[nt+ot+1]=l.y,O[nt+ot+2]=l.z,O[nt+ot+3]=0),R===!0&&(l.fromBufferAttribute(st,X),O[nt+ot+4]=l.x,O[nt+ot+5]=l.y,O[nt+ot+6]=l.z,O[nt+ot+7]=0),M===!0&&(l.fromBufferAttribute(ft,X),O[nt+ot+8]=l.x,O[nt+ot+9]=l.y,O[nt+ot+10]=l.z,O[nt+ot+11]=ft.itemSize===4?l.w:1)}}y={count:g,texture:I,size:new It(F,P)},s.set(d,y),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<m.length;M++)E+=m[M];const R=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(r,"morphTargetBaseInfluence",R),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(r,"morphTargetsTextureSize",y.size)}return{update:c}}function HR(r,t,i,s){let l=new WeakMap;function c(p){const m=s.render.frame,_=p.geometry,g=t.get(p,_);if(l.get(g)!==m&&(t.update(g),l.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,r.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return g}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:h}}const fS=new ni,Zy=new Qx(1,1),hS=new Xx,dS=new UT,pS=new Kx,Ky=[],Qy=[],Jy=new Float32Array(16),$y=new Float32Array(9),tx=new Float32Array(4);function Co(r,t,i){const s=r[0];if(s<=0||s>0)return r;const l=t*i;let c=Ky[l];if(c===void 0&&(c=new Float32Array(l),Ky[l]=c),t!==0){s.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,r[h].toArray(c,d)}return c}function En(r,t){if(r.length!==t.length)return!1;for(let i=0,s=r.length;i<s;i++)if(r[i]!==t[i])return!1;return!0}function Tn(r,t){for(let i=0,s=t.length;i<s;i++)r[i]=t[i]}function ef(r,t){let i=Qy[t];i===void 0&&(i=new Int32Array(t),Qy[t]=i);for(let s=0;s!==t;++s)i[s]=r.allocateTextureUnit();return i}function GR(r,t){const i=this.cache;i[0]!==t&&(r.uniform1f(this.addr,t),i[0]=t)}function VR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;r.uniform2fv(this.addr,t),Tn(i,t)}}function kR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(En(i,t))return;r.uniform3fv(this.addr,t),Tn(i,t)}}function XR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;r.uniform4fv(this.addr,t),Tn(i,t)}}function jR(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(En(i,t))return;r.uniformMatrix2fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,s))return;tx.set(s),r.uniformMatrix2fv(this.addr,!1,tx),Tn(i,s)}}function qR(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(En(i,t))return;r.uniformMatrix3fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,s))return;$y.set(s),r.uniformMatrix3fv(this.addr,!1,$y),Tn(i,s)}}function YR(r,t){const i=this.cache,s=t.elements;if(s===void 0){if(En(i,t))return;r.uniformMatrix4fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,s))return;Jy.set(s),r.uniformMatrix4fv(this.addr,!1,Jy),Tn(i,s)}}function WR(r,t){const i=this.cache;i[0]!==t&&(r.uniform1i(this.addr,t),i[0]=t)}function ZR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;r.uniform2iv(this.addr,t),Tn(i,t)}}function KR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(En(i,t))return;r.uniform3iv(this.addr,t),Tn(i,t)}}function QR(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;r.uniform4iv(this.addr,t),Tn(i,t)}}function JR(r,t){const i=this.cache;i[0]!==t&&(r.uniform1ui(this.addr,t),i[0]=t)}function $R(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;r.uniform2uiv(this.addr,t),Tn(i,t)}}function tC(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(En(i,t))return;r.uniform3uiv(this.addr,t),Tn(i,t)}}function eC(r,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;r.uniform4uiv(this.addr,t),Tn(i,t)}}function nC(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l);let c;this.type===r.SAMPLER_2D_SHADOW?(Zy.compareFunction=Vx,c=Zy):c=fS,i.setTexture2D(t||c,l)}function iC(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||dS,l)}function aC(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||pS,l)}function sC(r,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(r.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||hS,l)}function rC(r){switch(r){case 5126:return GR;case 35664:return VR;case 35665:return kR;case 35666:return XR;case 35674:return jR;case 35675:return qR;case 35676:return YR;case 5124:case 35670:return WR;case 35667:case 35671:return ZR;case 35668:case 35672:return KR;case 35669:case 35673:return QR;case 5125:return JR;case 36294:return $R;case 36295:return tC;case 36296:return eC;case 35678:case 36198:case 36298:case 36306:case 35682:return nC;case 35679:case 36299:case 36307:return iC;case 35680:case 36300:case 36308:case 36293:return aC;case 36289:case 36303:case 36311:case 36292:return sC}}function oC(r,t){r.uniform1fv(this.addr,t)}function lC(r,t){const i=Co(t,this.size,2);r.uniform2fv(this.addr,i)}function cC(r,t){const i=Co(t,this.size,3);r.uniform3fv(this.addr,i)}function uC(r,t){const i=Co(t,this.size,4);r.uniform4fv(this.addr,i)}function fC(r,t){const i=Co(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,i)}function hC(r,t){const i=Co(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,i)}function dC(r,t){const i=Co(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,i)}function pC(r,t){r.uniform1iv(this.addr,t)}function mC(r,t){r.uniform2iv(this.addr,t)}function gC(r,t){r.uniform3iv(this.addr,t)}function _C(r,t){r.uniform4iv(this.addr,t)}function vC(r,t){r.uniform1uiv(this.addr,t)}function yC(r,t){r.uniform2uiv(this.addr,t)}function xC(r,t){r.uniform3uiv(this.addr,t)}function SC(r,t){r.uniform4uiv(this.addr,t)}function MC(r,t,i){const s=this.cache,l=t.length,c=ef(i,l);En(s,c)||(r.uniform1iv(this.addr,c),Tn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(t[h]||fS,c[h])}function EC(r,t,i){const s=this.cache,l=t.length,c=ef(i,l);En(s,c)||(r.uniform1iv(this.addr,c),Tn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||dS,c[h])}function TC(r,t,i){const s=this.cache,l=t.length,c=ef(i,l);En(s,c)||(r.uniform1iv(this.addr,c),Tn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||pS,c[h])}function bC(r,t,i){const s=this.cache,l=t.length,c=ef(i,l);En(s,c)||(r.uniform1iv(this.addr,c),Tn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||hS,c[h])}function AC(r){switch(r){case 5126:return oC;case 35664:return lC;case 35665:return cC;case 35666:return uC;case 35674:return fC;case 35675:return hC;case 35676:return dC;case 5124:case 35670:return pC;case 35667:case 35671:return mC;case 35668:case 35672:return gC;case 35669:case 35673:return _C;case 5125:return vC;case 36294:return yC;case 36295:return xC;case 36296:return SC;case 35678:case 36198:case 36298:case 36306:case 35682:return MC;case 35679:case 36299:case 36307:return EC;case 35680:case 36300:case 36308:case 36293:return TC;case 36289:case 36303:case 36311:case 36292:return bC}}class RC{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=rC(i.type)}}class CC{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=AC(i.type)}}class wC{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const gp=/(\w+)(\])?(\[|\.)?/g;function ex(r,t){r.seq.push(t),r.map[t.id]=t}function DC(r,t,i){const s=r.name,l=s.length;for(gp.lastIndex=0;;){const c=gp.exec(s),h=gp.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){ex(i,m===void 0?new RC(d,r,t):new CC(d,r,t));break}else{let g=i.map[d];g===void 0&&(g=new wC(d),ex(i,g)),i=g}}}class qu{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=t.getActiveUniform(i,l),h=t.getUniformLocation(i,c.name);DC(c,h,this)}}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function nx(r,t,i){const s=r.createShader(t);return r.shaderSource(s,i),r.compileShader(s),s}const NC=37297;let UC=0;function LC(r,t){const i=r.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const ix=new ve;function OC(r){ze._getMatrix(ix,ze.workingColorSpace,r);const t=`mat3( ${ix.elements.map(i=>i.toFixed(4))} )`;switch(ze.getTransfer(r)){case Yu:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function ax(r,t,i){const s=r.getShaderParameter(t,r.COMPILE_STATUS),c=(r.getShaderInfoLog(t)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+LC(r.getShaderSource(t),d)}else return c}function PC(r,t){const i=OC(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function zC(r,t){let i;switch(t){case rT:i="Linear";break;case oT:i="Reinhard";break;case lT:i="Cineon";break;case Nx:i="ACESFilmic";break;case uT:i="AgX";break;case fT:i="Neutral";break;case cT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+r+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const zu=new Z;function IC(){ze.getLuminanceCoefficients(zu);const r=zu.x.toFixed(4),t=zu.y.toFixed(4),i=zu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BC(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function FC(r){const t=[];for(const i in r){const s=r[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function HC(r,t){const i={},s=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=r.getActiveAttrib(t,l),h=c.name;let d=1;c.type===r.FLOAT_MAT2&&(d=2),c.type===r.FLOAT_MAT3&&(d=3),c.type===r.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:r.getAttribLocation(t,h),locationSize:d}}return i}function wl(r){return r!==""}function sx(r,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rx(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const GC=/^[ \t]*#include +<([\w\d./]+)>/gm;function dm(r){return r.replace(GC,kC)}const VC=new Map;function kC(r,t){let i=ye[t];if(i===void 0){const s=VC.get(t);if(s!==void 0)i=ye[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return dm(i)}const XC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ox(r){return r.replace(XC,jC)}function jC(r,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function lx(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function qC(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Cx?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===wx?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Da&&(t="SHADOWMAP_TYPE_VSM"),t}function YC(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case So:case Mo:t="ENVMAP_TYPE_CUBE";break;case tf:t="ENVMAP_TYPE_CUBE_UV";break}return t}function WC(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Mo:t="ENVMAP_MODE_REFRACTION";break}return t}function ZC(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Dx:t="ENVMAP_BLENDING_MULTIPLY";break;case aT:t="ENVMAP_BLENDING_MIX";break;case sT:t="ENVMAP_BLENDING_ADD";break}return t}function KC(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function QC(r,t,i,s){const l=r.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=qC(i),m=YC(i),_=WC(i),g=ZC(i),y=KC(i),S=BC(i),E=FC(c),R=l.createProgram();let M,x,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(wl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(wl).join(`
`),x.length>0&&(x+=`
`)):(M=[lx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),x=[lx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ms?"#define TONE_MAPPING":"",i.toneMapping!==Ms?ye.tonemapping_pars_fragment:"",i.toneMapping!==Ms?zC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,PC("linearToOutputTexel",i.outputColorSpace),IC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(wl).join(`
`)),h=dm(h),h=sx(h,i),h=rx(h,i),d=dm(d),d=sx(d,i),d=rx(d,i),h=ox(h),d=ox(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===dy?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===dy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const N=L+M+h,A=L+x+d,F=nx(l,l.VERTEX_SHADER,N),P=nx(l,l.FRAGMENT_SHADER,A);l.attachShader(R,F),l.attachShader(R,P),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function O(G){if(r.debug.checkShaderErrors){const k=l.getProgramInfoLog(R)||"",st=l.getShaderInfoLog(F)||"",ft=l.getShaderInfoLog(P)||"",nt=k.trim(),X=st.trim(),ot=ft.trim();let Q=!0,mt=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(Q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(l,R,F,P);else{const Tt=ax(l,F,"vertex"),Ht=ax(l,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+nt+`
`+Tt+`
`+Ht)}else nt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",nt):(X===""||ot==="")&&(mt=!1);mt&&(G.diagnostics={runnable:Q,programLog:nt,vertexShader:{log:X,prefix:M},fragmentShader:{log:ot,prefix:x}})}l.deleteShader(F),l.deleteShader(P),I=new qu(l,R),w=HC(l,R)}let I;this.getUniforms=function(){return I===void 0&&O(this),I};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(R,NC)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=UC++,this.cacheKey=t,this.usedTimes=1,this.program=R,this.vertexShader=F,this.fragmentShader=P,this}let JC=0;class $C{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new tw(t),i.set(t,s)),s}}class tw{constructor(t){this.id=JC++,this.code=t,this.usedTimes=0}}function ew(r,t,i,s,l,c,h){const d=new bm,p=new $C,m=new Set,_=[],g=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(w){return m.add(w),w===0?"uv":`uv${w}`}function M(w,C,G,k,st){const ft=k.fog,nt=st.geometry,X=w.isMeshStandardMaterial?k.environment:null,ot=(w.isMeshStandardMaterial?i:t).get(w.envMap||X),Q=ot&&ot.mapping===tf?ot.image.height:null,mt=E[w.type];w.precision!==null&&(S=l.getMaxPrecision(w.precision),S!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",S,"instead."));const Tt=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Ht=Tt!==void 0?Tt.length:0;let Jt=0;nt.morphAttributes.position!==void 0&&(Jt=1),nt.morphAttributes.normal!==void 0&&(Jt=2),nt.morphAttributes.color!==void 0&&(Jt=3);let he,V,yt,it;if(mt){const Re=aa[mt];he=Re.vertexShader,V=Re.fragmentShader}else he=w.vertexShader,V=w.fragmentShader,p.update(w),yt=p.getVertexShaderID(w),it=p.getFragmentShaderID(w);const lt=r.getRenderTarget(),wt=r.state.buffers.depth.getReversed(),Ot=st.isInstancedMesh===!0,Dt=st.isBatchedMesh===!0,Rt=!!w.map,Vt=!!w.matcap,B=!!ot,bt=!!w.aoMap,j=!!w.lightMap,ht=!!w.bumpMap,ct=!!w.normalMap,pt=!!w.displacementMap,Mt=!!w.emissiveMap,W=!!w.metalnessMap,Nt=!!w.roughnessMap,Wt=w.anisotropy>0,U=w.clearcoat>0,T=w.dispersion>0,et=w.iridescence>0,gt=w.sheen>0,Ct=w.transmission>0,xt=Wt&&!!w.anisotropyMap,Kt=U&&!!w.clearcoatMap,Bt=U&&!!w.clearcoatNormalMap,te=U&&!!w.clearcoatRoughnessMap,ae=et&&!!w.iridescenceMap,Lt=et&&!!w.iridescenceThicknessMap,Xt=gt&&!!w.sheenColorMap,ue=gt&&!!w.sheenRoughnessMap,se=!!w.specularMap,jt=!!w.specularColorMap,me=!!w.specularIntensityMap,Y=Ct&&!!w.transmissionMap,zt=Ct&&!!w.thicknessMap,Gt=!!w.gradientMap,$t=!!w.alphaMap,Ut=w.alphaTest>0,At=!!w.alphaHash,ie=!!w.extensions;let pe=Ms;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(pe=r.toneMapping);const je={shaderID:mt,shaderType:w.type,shaderName:w.name,vertexShader:he,fragmentShader:V,defines:w.defines,customVertexShaderID:yt,customFragmentShaderID:it,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:S,batching:Dt,batchingColor:Dt&&st._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&st.instanceColor!==null,instancingMorph:Ot&&st.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:lt===null?r.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Eo,alphaToCoverage:!!w.alphaToCoverage,map:Rt,matcap:Vt,envMap:B,envMapMode:B&&ot.mapping,envMapCubeUVHeight:Q,aoMap:bt,lightMap:j,bumpMap:ht,normalMap:ct,displacementMap:y&&pt,emissiveMap:Mt,normalMapObjectSpace:ct&&w.normalMapType===mT,normalMapTangentSpace:ct&&w.normalMapType===Gx,metalnessMap:W,roughnessMap:Nt,anisotropy:Wt,anisotropyMap:xt,clearcoat:U,clearcoatMap:Kt,clearcoatNormalMap:Bt,clearcoatRoughnessMap:te,dispersion:T,iridescence:et,iridescenceMap:ae,iridescenceThicknessMap:Lt,sheen:gt,sheenColorMap:Xt,sheenRoughnessMap:ue,specularMap:se,specularColorMap:jt,specularIntensityMap:me,transmission:Ct,transmissionMap:Y,thicknessMap:zt,gradientMap:Gt,opaque:w.transparent===!1&&w.blending===vo&&w.alphaToCoverage===!1,alphaMap:$t,alphaTest:Ut,alphaHash:At,combine:w.combine,mapUv:Rt&&R(w.map.channel),aoMapUv:bt&&R(w.aoMap.channel),lightMapUv:j&&R(w.lightMap.channel),bumpMapUv:ht&&R(w.bumpMap.channel),normalMapUv:ct&&R(w.normalMap.channel),displacementMapUv:pt&&R(w.displacementMap.channel),emissiveMapUv:Mt&&R(w.emissiveMap.channel),metalnessMapUv:W&&R(w.metalnessMap.channel),roughnessMapUv:Nt&&R(w.roughnessMap.channel),anisotropyMapUv:xt&&R(w.anisotropyMap.channel),clearcoatMapUv:Kt&&R(w.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&R(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&R(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&R(w.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&R(w.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&R(w.sheenColorMap.channel),sheenRoughnessMapUv:ue&&R(w.sheenRoughnessMap.channel),specularMapUv:se&&R(w.specularMap.channel),specularColorMapUv:jt&&R(w.specularColorMap.channel),specularIntensityMapUv:me&&R(w.specularIntensityMap.channel),transmissionMapUv:Y&&R(w.transmissionMap.channel),thicknessMapUv:zt&&R(w.thicknessMap.channel),alphaMapUv:$t&&R(w.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(ct||Wt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!nt.attributes.uv&&(Rt||$t),fog:!!ft,useFog:w.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:wt,skinning:st.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:Jt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&G.length>0,shadowMapType:r.shadowMap.type,toneMapping:pe,decodeVideoTexture:Rt&&w.map.isVideoTexture===!0&&ze.getTransfer(w.map.colorSpace)===Ye,decodeVideoTextureEmissive:Mt&&w.emissiveMap.isVideoTexture===!0&&ze.getTransfer(w.emissiveMap.colorSpace)===Ye,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===pi,flipSided:w.side===ei,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ie&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&w.extensions.multiDraw===!0||Dt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return je.vertexUv1s=m.has(1),je.vertexUv2s=m.has(2),je.vertexUv3s=m.has(3),m.clear(),je}function x(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const G in w.defines)C.push(G),C.push(w.defines[G]);return w.isRawShaderMaterial===!1&&(L(C,w),N(C,w),C.push(r.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function L(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function N(w,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),w.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),w.push(d.mask)}function A(w){const C=E[w.type];let G;if(C){const k=aa[C];G=jT.clone(k.uniforms)}else G=w.uniforms;return G}function F(w,C){let G;for(let k=0,st=_.length;k<st;k++){const ft=_[k];if(ft.cacheKey===C){G=ft,++G.usedTimes;break}}return G===void 0&&(G=new QC(r,C,w,c),_.push(G)),G}function P(w){if(--w.usedTimes===0){const C=_.indexOf(w);_[C]=_[_.length-1],_.pop(),w.destroy()}}function O(w){p.remove(w)}function I(){p.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:A,acquireProgram:F,releaseProgram:P,releaseShaderCache:O,programs:_,dispose:I}}function nw(){let r=new WeakMap;function t(h){return r.has(h)}function i(h){let d=r.get(h);return d===void 0&&(d={},r.set(h,d)),d}function s(h){r.delete(h)}function l(h,d,p){r.get(h)[d]=p}function c(){r=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function iw(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function cx(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function ux(){const r=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function h(g,y,S,E,R,M){let x=r[t];return x===void 0?(x={id:g.id,object:g,geometry:y,material:S,groupOrder:E,renderOrder:g.renderOrder,z:R,group:M},r[t]=x):(x.id=g.id,x.object=g,x.geometry=y,x.material=S,x.groupOrder=E,x.renderOrder=g.renderOrder,x.z=R,x.group=M),t++,x}function d(g,y,S,E,R,M){const x=h(g,y,S,E,R,M);S.transmission>0?s.push(x):S.transparent===!0?l.push(x):i.push(x)}function p(g,y,S,E,R,M){const x=h(g,y,S,E,R,M);S.transmission>0?s.unshift(x):S.transparent===!0?l.unshift(x):i.unshift(x)}function m(g,y){i.length>1&&i.sort(g||iw),s.length>1&&s.sort(y||cx),l.length>1&&l.sort(y||cx)}function _(){for(let g=t,y=r.length;g<y;g++){const S=r[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:p,finish:_,sort:m}}function aw(){let r=new WeakMap;function t(s,l){const c=r.get(s);let h;return c===void 0?(h=new ux,r.set(s,[h])):l>=c.length?(h=new ux,c.push(h)):h=c[l],h}function i(){r=new WeakMap}return{get:t,dispose:i}}function sw(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new Z,color:new Ne};break;case"SpotLight":i={position:new Z,direction:new Z,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Z,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Z,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":i={color:new Ne,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return r[t.id]=i,i}}}function rw(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=i,i}}}let ow=0;function lw(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function cw(r){const t=new sw,i=rw(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new Z);const l=new Z,c=new en,h=new en;function d(m){let _=0,g=0,y=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let S=0,E=0,R=0,M=0,x=0,L=0,N=0,A=0,F=0,P=0,O=0;m.sort(lw);for(let w=0,C=m.length;w<C;w++){const G=m[w],k=G.color,st=G.intensity,ft=G.distance,nt=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)_+=k.r*st,g+=k.g*st,y+=k.b*st;else if(G.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(G.sh.coefficients[X],st);O++}else if(G.isDirectionalLight){const X=t.get(G);if(X.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const ot=G.shadow,Q=i.get(G);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,s.directionalShadow[S]=Q,s.directionalShadowMap[S]=nt,s.directionalShadowMatrix[S]=G.shadow.matrix,L++}s.directional[S]=X,S++}else if(G.isSpotLight){const X=t.get(G);X.position.setFromMatrixPosition(G.matrixWorld),X.color.copy(k).multiplyScalar(st),X.distance=ft,X.coneCos=Math.cos(G.angle),X.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),X.decay=G.decay,s.spot[R]=X;const ot=G.shadow;if(G.map&&(s.spotLightMap[F]=G.map,F++,ot.updateMatrices(G),G.castShadow&&P++),s.spotLightMatrix[R]=ot.matrix,G.castShadow){const Q=i.get(G);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,s.spotShadow[R]=Q,s.spotShadowMap[R]=nt,A++}R++}else if(G.isRectAreaLight){const X=t.get(G);X.color.copy(k).multiplyScalar(st),X.halfWidth.set(G.width*.5,0,0),X.halfHeight.set(0,G.height*.5,0),s.rectArea[M]=X,M++}else if(G.isPointLight){const X=t.get(G);if(X.color.copy(G.color).multiplyScalar(G.intensity),X.distance=G.distance,X.decay=G.decay,G.castShadow){const ot=G.shadow,Q=i.get(G);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,Q.shadowCameraNear=ot.camera.near,Q.shadowCameraFar=ot.camera.far,s.pointShadow[E]=Q,s.pointShadowMap[E]=nt,s.pointShadowMatrix[E]=G.shadow.matrix,N++}s.point[E]=X,E++}else if(G.isHemisphereLight){const X=t.get(G);X.skyColor.copy(G.color).multiplyScalar(st),X.groundColor.copy(G.groundColor).multiplyScalar(st),s.hemi[x]=X,x++}}M>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Yt.LTC_FLOAT_1,s.rectAreaLTC2=Yt.LTC_FLOAT_2):(s.rectAreaLTC1=Yt.LTC_HALF_1,s.rectAreaLTC2=Yt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=y;const I=s.hash;(I.directionalLength!==S||I.pointLength!==E||I.spotLength!==R||I.rectAreaLength!==M||I.hemiLength!==x||I.numDirectionalShadows!==L||I.numPointShadows!==N||I.numSpotShadows!==A||I.numSpotMaps!==F||I.numLightProbes!==O)&&(s.directional.length=S,s.spot.length=R,s.rectArea.length=M,s.point.length=E,s.hemi.length=x,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=A+F-P,s.spotLightMap.length=F,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=O,I.directionalLength=S,I.pointLength=E,I.spotLength=R,I.rectAreaLength=M,I.hemiLength=x,I.numDirectionalShadows=L,I.numPointShadows=N,I.numSpotShadows=A,I.numSpotMaps=F,I.numLightProbes=O,s.version=ow++)}function p(m,_){let g=0,y=0,S=0,E=0,R=0;const M=_.matrixWorldInverse;for(let x=0,L=m.length;x<L;x++){const N=m[x];if(N.isDirectionalLight){const A=s.directional[g];A.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),g++}else if(N.isSpotLight){const A=s.spot[S];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(M),A.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),A.direction.sub(l),A.direction.transformDirection(M),S++}else if(N.isRectAreaLight){const A=s.rectArea[E];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(M),h.identity(),c.copy(N.matrixWorld),c.premultiply(M),h.extractRotation(c),A.halfWidth.set(N.width*.5,0,0),A.halfHeight.set(0,N.height*.5,0),A.halfWidth.applyMatrix4(h),A.halfHeight.applyMatrix4(h),E++}else if(N.isPointLight){const A=s.point[y];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(M),y++}else if(N.isHemisphereLight){const A=s.hemi[R];A.direction.setFromMatrixPosition(N.matrixWorld),A.direction.transformDirection(M),R++}}}return{setup:d,setupView:p,state:s}}function fx(r){const t=new cw(r),i=[],s=[];function l(_){m.camera=_,i.length=0,s.length=0}function c(_){i.push(_)}function h(_){s.push(_)}function d(){t.setup(i)}function p(_){t.setupView(i,_)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function uw(r){let t=new WeakMap;function i(l,c=0){const h=t.get(l);let d;return h===void 0?(d=new fx(r),t.set(l,[d])):c>=h.length?(d=new fx(r),h.push(d)):d=h[c],d}function s(){t=new WeakMap}return{get:i,dispose:s}}const fw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function dw(r,t,i){let s=new Rm;const l=new It,c=new It,h=new cn,d=new Ob({depthPacking:pT}),p=new Pb,m={},_=i.maxTextureSize,g={[Es]:ei,[ei]:Es,[pi]:pi},y=new bs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:fw,fragmentShader:hw}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const E=new Di;E.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new _n(E,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cx;let x=this.type;this.render=function(P,O,I){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||P.length===0)return;const w=r.getRenderTarget(),C=r.getActiveCubeFace(),G=r.getActiveMipmapLevel(),k=r.state;k.setBlending(Ss),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const st=x!==Da&&this.type===Da,ft=x===Da&&this.type!==Da;for(let nt=0,X=P.length;nt<X;nt++){const ot=P[nt],Q=ot.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const mt=Q.getFrameExtents();if(l.multiply(mt),c.copy(Q.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/mt.x),l.x=c.x*mt.x,Q.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/mt.y),l.y=c.y*mt.y,Q.mapSize.y=c.y)),Q.map===null||st===!0||ft===!0){const Ht=this.type!==Da?{minFilter:Vi,magFilter:Vi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new cr(l.x,l.y,Ht),Q.map.texture.name=ot.name+".shadowMap",Q.camera.updateProjectionMatrix()}r.setRenderTarget(Q.map),r.clear();const Tt=Q.getViewportCount();for(let Ht=0;Ht<Tt;Ht++){const Jt=Q.getViewport(Ht);h.set(c.x*Jt.x,c.y*Jt.y,c.x*Jt.z,c.y*Jt.w),k.viewport(h),Q.updateMatrices(ot,Ht),s=Q.getFrustum(),A(O,I,Q.camera,ot,this.type)}Q.isPointLightShadow!==!0&&this.type===Da&&L(Q,I),Q.needsUpdate=!1}x=this.type,M.needsUpdate=!1,r.setRenderTarget(w,C,G)};function L(P,O){const I=t.update(R);y.defines.VSM_SAMPLES!==P.blurSamples&&(y.defines.VSM_SAMPLES=P.blurSamples,S.defines.VSM_SAMPLES=P.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new cr(l.x,l.y)),y.uniforms.shadow_pass.value=P.map.texture,y.uniforms.resolution.value=P.mapSize,y.uniforms.radius.value=P.radius,r.setRenderTarget(P.mapPass),r.clear(),r.renderBufferDirect(O,null,I,y,R,null),S.uniforms.shadow_pass.value=P.mapPass.texture,S.uniforms.resolution.value=P.mapSize,S.uniforms.radius.value=P.radius,r.setRenderTarget(P.map),r.clear(),r.renderBufferDirect(O,null,I,S,R,null)}function N(P,O,I,w){let C=null;const G=I.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)C=G;else if(C=I.isPointLight===!0?p:d,r.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const k=C.uuid,st=O.uuid;let ft=m[k];ft===void 0&&(ft={},m[k]=ft);let nt=ft[st];nt===void 0&&(nt=C.clone(),ft[st]=nt,O.addEventListener("dispose",F)),C=nt}if(C.visible=O.visible,C.wireframe=O.wireframe,w===Da?C.side=O.shadowSide!==null?O.shadowSide:O.side:C.side=O.shadowSide!==null?O.shadowSide:g[O.side],C.alphaMap=O.alphaMap,C.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,C.map=O.map,C.clipShadows=O.clipShadows,C.clippingPlanes=O.clippingPlanes,C.clipIntersection=O.clipIntersection,C.displacementMap=O.displacementMap,C.displacementScale=O.displacementScale,C.displacementBias=O.displacementBias,C.wireframeLinewidth=O.wireframeLinewidth,C.linewidth=O.linewidth,I.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const k=r.properties.get(C);k.light=I}return C}function A(P,O,I,w,C){if(P.visible===!1)return;if(P.layers.test(O.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&C===Da)&&(!P.frustumCulled||s.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,P.matrixWorld);const st=t.update(P),ft=P.material;if(Array.isArray(ft)){const nt=st.groups;for(let X=0,ot=nt.length;X<ot;X++){const Q=nt[X],mt=ft[Q.materialIndex];if(mt&&mt.visible){const Tt=N(P,mt,w,C);P.onBeforeShadow(r,P,O,I,st,Tt,Q),r.renderBufferDirect(I,null,st,Tt,P,Q),P.onAfterShadow(r,P,O,I,st,Tt,Q)}}}else if(ft.visible){const nt=N(P,ft,w,C);P.onBeforeShadow(r,P,O,I,st,nt,null),r.renderBufferDirect(I,null,st,nt,P,null),P.onAfterShadow(r,P,O,I,st,nt,null)}}const k=P.children;for(let st=0,ft=k.length;st<ft;st++)A(k[st],O,I,w,C)}function F(P){P.target.removeEventListener("dispose",F);for(const I in m){const w=m[I],C=P.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}const pw={[Ep]:Tp,[bp]:Cp,[Ap]:wp,[xo]:Rp,[Tp]:Ep,[Cp]:bp,[wp]:Ap,[Rp]:xo};function mw(r,t){function i(){let Y=!1;const zt=new cn;let Gt=null;const $t=new cn(0,0,0,0);return{setMask:function(Ut){Gt!==Ut&&!Y&&(r.colorMask(Ut,Ut,Ut,Ut),Gt=Ut)},setLocked:function(Ut){Y=Ut},setClear:function(Ut,At,ie,pe,je){je===!0&&(Ut*=pe,At*=pe,ie*=pe),zt.set(Ut,At,ie,pe),$t.equals(zt)===!1&&(r.clearColor(Ut,At,ie,pe),$t.copy(zt))},reset:function(){Y=!1,Gt=null,$t.set(-1,0,0,0)}}}function s(){let Y=!1,zt=!1,Gt=null,$t=null,Ut=null;return{setReversed:function(At){if(zt!==At){const ie=t.get("EXT_clip_control");At?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),zt=At;const pe=Ut;Ut=null,this.setClear(pe)}},getReversed:function(){return zt},setTest:function(At){At?lt(r.DEPTH_TEST):wt(r.DEPTH_TEST)},setMask:function(At){Gt!==At&&!Y&&(r.depthMask(At),Gt=At)},setFunc:function(At){if(zt&&(At=pw[At]),$t!==At){switch(At){case Ep:r.depthFunc(r.NEVER);break;case Tp:r.depthFunc(r.ALWAYS);break;case bp:r.depthFunc(r.LESS);break;case xo:r.depthFunc(r.LEQUAL);break;case Ap:r.depthFunc(r.EQUAL);break;case Rp:r.depthFunc(r.GEQUAL);break;case Cp:r.depthFunc(r.GREATER);break;case wp:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}$t=At}},setLocked:function(At){Y=At},setClear:function(At){Ut!==At&&(zt&&(At=1-At),r.clearDepth(At),Ut=At)},reset:function(){Y=!1,Gt=null,$t=null,Ut=null,zt=!1}}}function l(){let Y=!1,zt=null,Gt=null,$t=null,Ut=null,At=null,ie=null,pe=null,je=null;return{setTest:function(Re){Y||(Re?lt(r.STENCIL_TEST):wt(r.STENCIL_TEST))},setMask:function(Re){zt!==Re&&!Y&&(r.stencilMask(Re),zt=Re)},setFunc:function(Re,nn,yn){(Gt!==Re||$t!==nn||Ut!==yn)&&(r.stencilFunc(Re,nn,yn),Gt=Re,$t=nn,Ut=yn)},setOp:function(Re,nn,yn){(At!==Re||ie!==nn||pe!==yn)&&(r.stencilOp(Re,nn,yn),At=Re,ie=nn,pe=yn)},setLocked:function(Re){Y=Re},setClear:function(Re){je!==Re&&(r.clearStencil(Re),je=Re)},reset:function(){Y=!1,zt=null,Gt=null,$t=null,Ut=null,At=null,ie=null,pe=null,je=null}}}const c=new i,h=new s,d=new l,p=new WeakMap,m=new WeakMap;let _={},g={},y=new WeakMap,S=[],E=null,R=!1,M=null,x=null,L=null,N=null,A=null,F=null,P=null,O=new Ne(0,0,0),I=0,w=!1,C=null,G=null,k=null,st=null,ft=null;const nt=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ot=0;const Q=r.getParameter(r.VERSION);Q.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Q)[1]),X=ot>=1):Q.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),X=ot>=2);let mt=null,Tt={};const Ht=r.getParameter(r.SCISSOR_BOX),Jt=r.getParameter(r.VIEWPORT),he=new cn().fromArray(Ht),V=new cn().fromArray(Jt);function yt(Y,zt,Gt,$t){const Ut=new Uint8Array(4),At=r.createTexture();r.bindTexture(Y,At),r.texParameteri(Y,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(Y,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ie=0;ie<Gt;ie++)Y===r.TEXTURE_3D||Y===r.TEXTURE_2D_ARRAY?r.texImage3D(zt,0,r.RGBA,1,1,$t,0,r.RGBA,r.UNSIGNED_BYTE,Ut):r.texImage2D(zt+ie,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ut);return At}const it={};it[r.TEXTURE_2D]=yt(r.TEXTURE_2D,r.TEXTURE_2D,1),it[r.TEXTURE_CUBE_MAP]=yt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[r.TEXTURE_2D_ARRAY]=yt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),it[r.TEXTURE_3D]=yt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),lt(r.DEPTH_TEST),h.setFunc(xo),ht(!1),ct(oy),lt(r.CULL_FACE),bt(Ss);function lt(Y){_[Y]!==!0&&(r.enable(Y),_[Y]=!0)}function wt(Y){_[Y]!==!1&&(r.disable(Y),_[Y]=!1)}function Ot(Y,zt){return g[Y]!==zt?(r.bindFramebuffer(Y,zt),g[Y]=zt,Y===r.DRAW_FRAMEBUFFER&&(g[r.FRAMEBUFFER]=zt),Y===r.FRAMEBUFFER&&(g[r.DRAW_FRAMEBUFFER]=zt),!0):!1}function Dt(Y,zt){let Gt=S,$t=!1;if(Y){Gt=y.get(zt),Gt===void 0&&(Gt=[],y.set(zt,Gt));const Ut=Y.textures;if(Gt.length!==Ut.length||Gt[0]!==r.COLOR_ATTACHMENT0){for(let At=0,ie=Ut.length;At<ie;At++)Gt[At]=r.COLOR_ATTACHMENT0+At;Gt.length=Ut.length,$t=!0}}else Gt[0]!==r.BACK&&(Gt[0]=r.BACK,$t=!0);$t&&r.drawBuffers(Gt)}function Rt(Y){return E!==Y?(r.useProgram(Y),E=Y,!0):!1}const Vt={[ir]:r.FUNC_ADD,[GE]:r.FUNC_SUBTRACT,[VE]:r.FUNC_REVERSE_SUBTRACT};Vt[kE]=r.MIN,Vt[XE]=r.MAX;const B={[jE]:r.ZERO,[qE]:r.ONE,[YE]:r.SRC_COLOR,[Sp]:r.SRC_ALPHA,[$E]:r.SRC_ALPHA_SATURATE,[QE]:r.DST_COLOR,[ZE]:r.DST_ALPHA,[WE]:r.ONE_MINUS_SRC_COLOR,[Mp]:r.ONE_MINUS_SRC_ALPHA,[JE]:r.ONE_MINUS_DST_COLOR,[KE]:r.ONE_MINUS_DST_ALPHA,[tT]:r.CONSTANT_COLOR,[eT]:r.ONE_MINUS_CONSTANT_COLOR,[nT]:r.CONSTANT_ALPHA,[iT]:r.ONE_MINUS_CONSTANT_ALPHA};function bt(Y,zt,Gt,$t,Ut,At,ie,pe,je,Re){if(Y===Ss){R===!0&&(wt(r.BLEND),R=!1);return}if(R===!1&&(lt(r.BLEND),R=!0),Y!==HE){if(Y!==M||Re!==w){if((x!==ir||A!==ir)&&(r.blendEquation(r.FUNC_ADD),x=ir,A=ir),Re)switch(Y){case vo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ly:r.blendFunc(r.ONE,r.ONE);break;case cy:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case uy:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case vo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ly:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case cy:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uy:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}L=null,N=null,F=null,P=null,O.set(0,0,0),I=0,M=Y,w=Re}return}Ut=Ut||zt,At=At||Gt,ie=ie||$t,(zt!==x||Ut!==A)&&(r.blendEquationSeparate(Vt[zt],Vt[Ut]),x=zt,A=Ut),(Gt!==L||$t!==N||At!==F||ie!==P)&&(r.blendFuncSeparate(B[Gt],B[$t],B[At],B[ie]),L=Gt,N=$t,F=At,P=ie),(pe.equals(O)===!1||je!==I)&&(r.blendColor(pe.r,pe.g,pe.b,je),O.copy(pe),I=je),M=Y,w=!1}function j(Y,zt){Y.side===pi?wt(r.CULL_FACE):lt(r.CULL_FACE);let Gt=Y.side===ei;zt&&(Gt=!Gt),ht(Gt),Y.blending===vo&&Y.transparent===!1?bt(Ss):bt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),h.setFunc(Y.depthFunc),h.setTest(Y.depthTest),h.setMask(Y.depthWrite),c.setMask(Y.colorWrite);const $t=Y.stencilWrite;d.setTest($t),$t&&(d.setMask(Y.stencilWriteMask),d.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),d.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Mt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?lt(r.SAMPLE_ALPHA_TO_COVERAGE):wt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ht(Y){C!==Y&&(Y?r.frontFace(r.CW):r.frontFace(r.CCW),C=Y)}function ct(Y){Y!==BE?(lt(r.CULL_FACE),Y!==G&&(Y===oy?r.cullFace(r.BACK):Y===FE?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):wt(r.CULL_FACE),G=Y}function pt(Y){Y!==k&&(X&&r.lineWidth(Y),k=Y)}function Mt(Y,zt,Gt){Y?(lt(r.POLYGON_OFFSET_FILL),(st!==zt||ft!==Gt)&&(r.polygonOffset(zt,Gt),st=zt,ft=Gt)):wt(r.POLYGON_OFFSET_FILL)}function W(Y){Y?lt(r.SCISSOR_TEST):wt(r.SCISSOR_TEST)}function Nt(Y){Y===void 0&&(Y=r.TEXTURE0+nt-1),mt!==Y&&(r.activeTexture(Y),mt=Y)}function Wt(Y,zt,Gt){Gt===void 0&&(mt===null?Gt=r.TEXTURE0+nt-1:Gt=mt);let $t=Tt[Gt];$t===void 0&&($t={type:void 0,texture:void 0},Tt[Gt]=$t),($t.type!==Y||$t.texture!==zt)&&(mt!==Gt&&(r.activeTexture(Gt),mt=Gt),r.bindTexture(Y,zt||it[Y]),$t.type=Y,$t.texture=zt)}function U(){const Y=Tt[mt];Y!==void 0&&Y.type!==void 0&&(r.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function et(){try{r.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function gt(){try{r.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ct(){try{r.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xt(){try{r.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Kt(){try{r.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Bt(){try{r.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function te(){try{r.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ae(){try{r.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Lt(){try{r.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xt(Y){he.equals(Y)===!1&&(r.scissor(Y.x,Y.y,Y.z,Y.w),he.copy(Y))}function ue(Y){V.equals(Y)===!1&&(r.viewport(Y.x,Y.y,Y.z,Y.w),V.copy(Y))}function se(Y,zt){let Gt=m.get(zt);Gt===void 0&&(Gt=new WeakMap,m.set(zt,Gt));let $t=Gt.get(Y);$t===void 0&&($t=r.getUniformBlockIndex(zt,Y.name),Gt.set(Y,$t))}function jt(Y,zt){const $t=m.get(zt).get(Y);p.get(zt)!==$t&&(r.uniformBlockBinding(zt,$t,Y.__bindingPointIndex),p.set(zt,$t))}function me(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),h.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),_={},mt=null,Tt={},g={},y=new WeakMap,S=[],E=null,R=!1,M=null,x=null,L=null,N=null,A=null,F=null,P=null,O=new Ne(0,0,0),I=0,w=!1,C=null,G=null,k=null,st=null,ft=null,he.set(0,0,r.canvas.width,r.canvas.height),V.set(0,0,r.canvas.width,r.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:lt,disable:wt,bindFramebuffer:Ot,drawBuffers:Dt,useProgram:Rt,setBlending:bt,setMaterial:j,setFlipSided:ht,setCullFace:ct,setLineWidth:pt,setPolygonOffset:Mt,setScissorTest:W,activeTexture:Nt,bindTexture:Wt,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:et,texImage2D:ae,texImage3D:Lt,updateUBOMapping:se,uniformBlockBinding:jt,texStorage2D:Bt,texStorage3D:te,texSubImage2D:gt,texSubImage3D:Ct,compressedTexSubImage2D:xt,compressedTexSubImage3D:Kt,scissor:Xt,viewport:ue,reset:me}}function gw(r,t,i,s,l,c,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new It,_=new WeakMap;let g;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(U,T){return S?new OffscreenCanvas(U,T):Zu("canvas")}function R(U,T,et){let gt=1;const Ct=Wt(U);if((Ct.width>et||Ct.height>et)&&(gt=et/Math.max(Ct.width,Ct.height)),gt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const xt=Math.floor(gt*Ct.width),Kt=Math.floor(gt*Ct.height);g===void 0&&(g=E(xt,Kt));const Bt=T?E(xt,Kt):g;return Bt.width=xt,Bt.height=Kt,Bt.getContext("2d").drawImage(U,0,0,xt,Kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+xt+"x"+Kt+")."),Bt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),U;return U}function M(U){return U.generateMipmaps}function x(U){r.generateMipmap(U)}function L(U){return U.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?r.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function N(U,T,et,gt,Ct=!1){if(U!==null){if(r[U]!==void 0)return r[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let xt=T;if(T===r.RED&&(et===r.FLOAT&&(xt=r.R32F),et===r.HALF_FLOAT&&(xt=r.R16F),et===r.UNSIGNED_BYTE&&(xt=r.R8)),T===r.RED_INTEGER&&(et===r.UNSIGNED_BYTE&&(xt=r.R8UI),et===r.UNSIGNED_SHORT&&(xt=r.R16UI),et===r.UNSIGNED_INT&&(xt=r.R32UI),et===r.BYTE&&(xt=r.R8I),et===r.SHORT&&(xt=r.R16I),et===r.INT&&(xt=r.R32I)),T===r.RG&&(et===r.FLOAT&&(xt=r.RG32F),et===r.HALF_FLOAT&&(xt=r.RG16F),et===r.UNSIGNED_BYTE&&(xt=r.RG8)),T===r.RG_INTEGER&&(et===r.UNSIGNED_BYTE&&(xt=r.RG8UI),et===r.UNSIGNED_SHORT&&(xt=r.RG16UI),et===r.UNSIGNED_INT&&(xt=r.RG32UI),et===r.BYTE&&(xt=r.RG8I),et===r.SHORT&&(xt=r.RG16I),et===r.INT&&(xt=r.RG32I)),T===r.RGB_INTEGER&&(et===r.UNSIGNED_BYTE&&(xt=r.RGB8UI),et===r.UNSIGNED_SHORT&&(xt=r.RGB16UI),et===r.UNSIGNED_INT&&(xt=r.RGB32UI),et===r.BYTE&&(xt=r.RGB8I),et===r.SHORT&&(xt=r.RGB16I),et===r.INT&&(xt=r.RGB32I)),T===r.RGBA_INTEGER&&(et===r.UNSIGNED_BYTE&&(xt=r.RGBA8UI),et===r.UNSIGNED_SHORT&&(xt=r.RGBA16UI),et===r.UNSIGNED_INT&&(xt=r.RGBA32UI),et===r.BYTE&&(xt=r.RGBA8I),et===r.SHORT&&(xt=r.RGBA16I),et===r.INT&&(xt=r.RGBA32I)),T===r.RGB&&(et===r.UNSIGNED_INT_5_9_9_9_REV&&(xt=r.RGB9_E5),et===r.UNSIGNED_INT_10F_11F_11F_REV&&(xt=r.R11F_G11F_B10F)),T===r.RGBA){const Kt=Ct?Yu:ze.getTransfer(gt);et===r.FLOAT&&(xt=r.RGBA32F),et===r.HALF_FLOAT&&(xt=r.RGBA16F),et===r.UNSIGNED_BYTE&&(xt=Kt===Ye?r.SRGB8_ALPHA8:r.RGBA8),et===r.UNSIGNED_SHORT_4_4_4_4&&(xt=r.RGBA4),et===r.UNSIGNED_SHORT_5_5_5_1&&(xt=r.RGB5_A1)}return(xt===r.R16F||xt===r.R32F||xt===r.RG16F||xt===r.RG32F||xt===r.RGBA16F||xt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),xt}function A(U,T){let et;return U?T===null||T===lr||T===Ll?et=r.DEPTH24_STENCIL8:T===La?et=r.DEPTH32F_STENCIL8:T===Ul&&(et=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===lr||T===Ll?et=r.DEPTH_COMPONENT24:T===La?et=r.DEPTH_COMPONENT32F:T===Ul&&(et=r.DEPTH_COMPONENT16),et}function F(U,T){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==Vi&&U.minFilter!==sa?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function P(U){const T=U.target;T.removeEventListener("dispose",P),I(T),T.isVideoTexture&&_.delete(T)}function O(U){const T=U.target;T.removeEventListener("dispose",O),C(T)}function I(U){const T=s.get(U);if(T.__webglInit===void 0)return;const et=U.source,gt=y.get(et);if(gt){const Ct=gt[T.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&w(U),Object.keys(gt).length===0&&y.delete(et)}s.remove(U)}function w(U){const T=s.get(U);r.deleteTexture(T.__webglTexture);const et=U.source,gt=y.get(et);delete gt[T.__cacheKey],h.memory.textures--}function C(U){const T=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(T.__webglFramebuffer[gt]))for(let Ct=0;Ct<T.__webglFramebuffer[gt].length;Ct++)r.deleteFramebuffer(T.__webglFramebuffer[gt][Ct]);else r.deleteFramebuffer(T.__webglFramebuffer[gt]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[gt])}else{if(Array.isArray(T.__webglFramebuffer))for(let gt=0;gt<T.__webglFramebuffer.length;gt++)r.deleteFramebuffer(T.__webglFramebuffer[gt]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let gt=0;gt<T.__webglColorRenderbuffer.length;gt++)T.__webglColorRenderbuffer[gt]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[gt]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const et=U.textures;for(let gt=0,Ct=et.length;gt<Ct;gt++){const xt=s.get(et[gt]);xt.__webglTexture&&(r.deleteTexture(xt.__webglTexture),h.memory.textures--),s.remove(et[gt])}s.remove(U)}let G=0;function k(){G=0}function st(){const U=G;return U>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+l.maxTextures),G+=1,U}function ft(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function nt(U,T){const et=s.get(U);if(U.isVideoTexture&&W(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&et.__version!==U.version){const gt=U.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(et,U,T);return}}else U.isExternalTexture&&(et.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(r.TEXTURE_2D,et.__webglTexture,r.TEXTURE0+T)}function X(U,T){const et=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&et.__version!==U.version){it(et,U,T);return}i.bindTexture(r.TEXTURE_2D_ARRAY,et.__webglTexture,r.TEXTURE0+T)}function ot(U,T){const et=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&et.__version!==U.version){it(et,U,T);return}i.bindTexture(r.TEXTURE_3D,et.__webglTexture,r.TEXTURE0+T)}function Q(U,T){const et=s.get(U);if(U.version>0&&et.__version!==U.version){lt(et,U,T);return}i.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture,r.TEXTURE0+T)}const mt={[Up]:r.REPEAT,[rr]:r.CLAMP_TO_EDGE,[Lp]:r.MIRRORED_REPEAT},Tt={[Vi]:r.NEAREST,[hT]:r.NEAREST_MIPMAP_NEAREST,[du]:r.NEAREST_MIPMAP_LINEAR,[sa]:r.LINEAR,[Id]:r.LINEAR_MIPMAP_NEAREST,[or]:r.LINEAR_MIPMAP_LINEAR},Ht={[gT]:r.NEVER,[MT]:r.ALWAYS,[_T]:r.LESS,[Vx]:r.LEQUAL,[vT]:r.EQUAL,[ST]:r.GEQUAL,[yT]:r.GREATER,[xT]:r.NOTEQUAL};function Jt(U,T){if(T.type===La&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===sa||T.magFilter===Id||T.magFilter===du||T.magFilter===or||T.minFilter===sa||T.minFilter===Id||T.minFilter===du||T.minFilter===or)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(U,r.TEXTURE_WRAP_S,mt[T.wrapS]),r.texParameteri(U,r.TEXTURE_WRAP_T,mt[T.wrapT]),(U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY)&&r.texParameteri(U,r.TEXTURE_WRAP_R,mt[T.wrapR]),r.texParameteri(U,r.TEXTURE_MAG_FILTER,Tt[T.magFilter]),r.texParameteri(U,r.TEXTURE_MIN_FILTER,Tt[T.minFilter]),T.compareFunction&&(r.texParameteri(U,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(U,r.TEXTURE_COMPARE_FUNC,Ht[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Vi||T.minFilter!==du&&T.minFilter!==or||T.type===La&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const et=t.get("EXT_texture_filter_anisotropic");r.texParameterf(U,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function he(U,T){let et=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",P));const gt=T.source;let Ct=y.get(gt);Ct===void 0&&(Ct={},y.set(gt,Ct));const xt=ft(T);if(xt!==U.__cacheKey){Ct[xt]===void 0&&(Ct[xt]={texture:r.createTexture(),usedTimes:0},h.memory.textures++,et=!0),Ct[xt].usedTimes++;const Kt=Ct[U.__cacheKey];Kt!==void 0&&(Ct[U.__cacheKey].usedTimes--,Kt.usedTimes===0&&w(T)),U.__cacheKey=xt,U.__webglTexture=Ct[xt].texture}return et}function V(U,T,et){return Math.floor(Math.floor(U/et)/T)}function yt(U,T,et,gt){const xt=U.updateRanges;if(xt.length===0)i.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,et,gt,T.data);else{xt.sort((Lt,Xt)=>Lt.start-Xt.start);let Kt=0;for(let Lt=1;Lt<xt.length;Lt++){const Xt=xt[Kt],ue=xt[Lt],se=Xt.start+Xt.count,jt=V(ue.start,T.width,4),me=V(Xt.start,T.width,4);ue.start<=se+1&&jt===me&&V(ue.start+ue.count-1,T.width,4)===jt?Xt.count=Math.max(Xt.count,ue.start+ue.count-Xt.start):(++Kt,xt[Kt]=ue)}xt.length=Kt+1;const Bt=r.getParameter(r.UNPACK_ROW_LENGTH),te=r.getParameter(r.UNPACK_SKIP_PIXELS),ae=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let Lt=0,Xt=xt.length;Lt<Xt;Lt++){const ue=xt[Lt],se=Math.floor(ue.start/4),jt=Math.ceil(ue.count/4),me=se%T.width,Y=Math.floor(se/T.width),zt=jt,Gt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,me),r.pixelStorei(r.UNPACK_SKIP_ROWS,Y),i.texSubImage2D(r.TEXTURE_2D,0,me,Y,zt,Gt,et,gt,T.data)}U.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Bt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,te),r.pixelStorei(r.UNPACK_SKIP_ROWS,ae)}}function it(U,T,et){let gt=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(gt=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(gt=r.TEXTURE_3D);const Ct=he(U,T),xt=T.source;i.bindTexture(gt,U.__webglTexture,r.TEXTURE0+et);const Kt=s.get(xt);if(xt.version!==Kt.__version||Ct===!0){i.activeTexture(r.TEXTURE0+et);const Bt=ze.getPrimaries(ze.workingColorSpace),te=T.colorSpace===ys?null:ze.getPrimaries(T.colorSpace),ae=T.colorSpace===ys||Bt===te?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Lt=R(T.image,!1,l.maxTextureSize);Lt=Nt(T,Lt);const Xt=c.convert(T.format,T.colorSpace),ue=c.convert(T.type);let se=N(T.internalFormat,Xt,ue,T.colorSpace,T.isVideoTexture);Jt(gt,T);let jt;const me=T.mipmaps,Y=T.isVideoTexture!==!0,zt=Kt.__version===void 0||Ct===!0,Gt=xt.dataReady,$t=F(T,Lt);if(T.isDepthTexture)se=A(T.format===Pl,T.type),zt&&(Y?i.texStorage2D(r.TEXTURE_2D,1,se,Lt.width,Lt.height):i.texImage2D(r.TEXTURE_2D,0,se,Lt.width,Lt.height,0,Xt,ue,null));else if(T.isDataTexture)if(me.length>0){Y&&zt&&i.texStorage2D(r.TEXTURE_2D,$t,se,me[0].width,me[0].height);for(let Ut=0,At=me.length;Ut<At;Ut++)jt=me[Ut],Y?Gt&&i.texSubImage2D(r.TEXTURE_2D,Ut,0,0,jt.width,jt.height,Xt,ue,jt.data):i.texImage2D(r.TEXTURE_2D,Ut,se,jt.width,jt.height,0,Xt,ue,jt.data);T.generateMipmaps=!1}else Y?(zt&&i.texStorage2D(r.TEXTURE_2D,$t,se,Lt.width,Lt.height),Gt&&yt(T,Lt,Xt,ue)):i.texImage2D(r.TEXTURE_2D,0,se,Lt.width,Lt.height,0,Xt,ue,Lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Y&&zt&&i.texStorage3D(r.TEXTURE_2D_ARRAY,$t,se,me[0].width,me[0].height,Lt.depth);for(let Ut=0,At=me.length;Ut<At;Ut++)if(jt=me[Ut],T.format!==Gi)if(Xt!==null)if(Y){if(Gt)if(T.layerUpdates.size>0){const ie=Gy(jt.width,jt.height,T.format,T.type);for(const pe of T.layerUpdates){const je=jt.data.subarray(pe*ie/jt.data.BYTES_PER_ELEMENT,(pe+1)*ie/jt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ut,0,0,pe,jt.width,jt.height,1,Xt,je)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ut,0,0,0,jt.width,jt.height,Lt.depth,Xt,jt.data)}else i.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ut,se,jt.width,jt.height,Lt.depth,0,jt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Gt&&i.texSubImage3D(r.TEXTURE_2D_ARRAY,Ut,0,0,0,jt.width,jt.height,Lt.depth,Xt,ue,jt.data):i.texImage3D(r.TEXTURE_2D_ARRAY,Ut,se,jt.width,jt.height,Lt.depth,0,Xt,ue,jt.data)}else{Y&&zt&&i.texStorage2D(r.TEXTURE_2D,$t,se,me[0].width,me[0].height);for(let Ut=0,At=me.length;Ut<At;Ut++)jt=me[Ut],T.format!==Gi?Xt!==null?Y?Gt&&i.compressedTexSubImage2D(r.TEXTURE_2D,Ut,0,0,jt.width,jt.height,Xt,jt.data):i.compressedTexImage2D(r.TEXTURE_2D,Ut,se,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Gt&&i.texSubImage2D(r.TEXTURE_2D,Ut,0,0,jt.width,jt.height,Xt,ue,jt.data):i.texImage2D(r.TEXTURE_2D,Ut,se,jt.width,jt.height,0,Xt,ue,jt.data)}else if(T.isDataArrayTexture)if(Y){if(zt&&i.texStorage3D(r.TEXTURE_2D_ARRAY,$t,se,Lt.width,Lt.height,Lt.depth),Gt)if(T.layerUpdates.size>0){const Ut=Gy(Lt.width,Lt.height,T.format,T.type);for(const At of T.layerUpdates){const ie=Lt.data.subarray(At*Ut/Lt.data.BYTES_PER_ELEMENT,(At+1)*Ut/Lt.data.BYTES_PER_ELEMENT);i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,At,Lt.width,Lt.height,1,Xt,ue,ie)}T.clearLayerUpdates()}else i.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Lt.width,Lt.height,Lt.depth,Xt,ue,Lt.data)}else i.texImage3D(r.TEXTURE_2D_ARRAY,0,se,Lt.width,Lt.height,Lt.depth,0,Xt,ue,Lt.data);else if(T.isData3DTexture)Y?(zt&&i.texStorage3D(r.TEXTURE_3D,$t,se,Lt.width,Lt.height,Lt.depth),Gt&&i.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Lt.width,Lt.height,Lt.depth,Xt,ue,Lt.data)):i.texImage3D(r.TEXTURE_3D,0,se,Lt.width,Lt.height,Lt.depth,0,Xt,ue,Lt.data);else if(T.isFramebufferTexture){if(zt)if(Y)i.texStorage2D(r.TEXTURE_2D,$t,se,Lt.width,Lt.height);else{let Ut=Lt.width,At=Lt.height;for(let ie=0;ie<$t;ie++)i.texImage2D(r.TEXTURE_2D,ie,se,Ut,At,0,Xt,ue,null),Ut>>=1,At>>=1}}else if(me.length>0){if(Y&&zt){const Ut=Wt(me[0]);i.texStorage2D(r.TEXTURE_2D,$t,se,Ut.width,Ut.height)}for(let Ut=0,At=me.length;Ut<At;Ut++)jt=me[Ut],Y?Gt&&i.texSubImage2D(r.TEXTURE_2D,Ut,0,0,Xt,ue,jt):i.texImage2D(r.TEXTURE_2D,Ut,se,Xt,ue,jt);T.generateMipmaps=!1}else if(Y){if(zt){const Ut=Wt(Lt);i.texStorage2D(r.TEXTURE_2D,$t,se,Ut.width,Ut.height)}Gt&&i.texSubImage2D(r.TEXTURE_2D,0,0,0,Xt,ue,Lt)}else i.texImage2D(r.TEXTURE_2D,0,se,Xt,ue,Lt);M(T)&&x(gt),Kt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function lt(U,T,et){if(T.image.length!==6)return;const gt=he(U,T),Ct=T.source;i.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+et);const xt=s.get(Ct);if(Ct.version!==xt.__version||gt===!0){i.activeTexture(r.TEXTURE0+et);const Kt=ze.getPrimaries(ze.workingColorSpace),Bt=T.colorSpace===ys?null:ze.getPrimaries(T.colorSpace),te=T.colorSpace===ys||Kt===Bt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const ae=T.isCompressedTexture||T.image[0].isCompressedTexture,Lt=T.image[0]&&T.image[0].isDataTexture,Xt=[];for(let At=0;At<6;At++)!ae&&!Lt?Xt[At]=R(T.image[At],!0,l.maxCubemapSize):Xt[At]=Lt?T.image[At].image:T.image[At],Xt[At]=Nt(T,Xt[At]);const ue=Xt[0],se=c.convert(T.format,T.colorSpace),jt=c.convert(T.type),me=N(T.internalFormat,se,jt,T.colorSpace),Y=T.isVideoTexture!==!0,zt=xt.__version===void 0||gt===!0,Gt=Ct.dataReady;let $t=F(T,ue);Jt(r.TEXTURE_CUBE_MAP,T);let Ut;if(ae){Y&&zt&&i.texStorage2D(r.TEXTURE_CUBE_MAP,$t,me,ue.width,ue.height);for(let At=0;At<6;At++){Ut=Xt[At].mipmaps;for(let ie=0;ie<Ut.length;ie++){const pe=Ut[ie];T.format!==Gi?se!==null?Y?Gt&&i.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ie,0,0,pe.width,pe.height,se,pe.data):i.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ie,me,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Gt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ie,0,0,pe.width,pe.height,se,jt,pe.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ie,me,pe.width,pe.height,0,se,jt,pe.data)}}}else{if(Ut=T.mipmaps,Y&&zt){Ut.length>0&&$t++;const At=Wt(Xt[0]);i.texStorage2D(r.TEXTURE_CUBE_MAP,$t,me,At.width,At.height)}for(let At=0;At<6;At++)if(Lt){Y?Gt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Xt[At].width,Xt[At].height,se,jt,Xt[At].data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,me,Xt[At].width,Xt[At].height,0,se,jt,Xt[At].data);for(let ie=0;ie<Ut.length;ie++){const je=Ut[ie].image[At].image;Y?Gt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ie+1,0,0,je.width,je.height,se,jt,je.data):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ie+1,me,je.width,je.height,0,se,jt,je.data)}}else{Y?Gt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,se,jt,Xt[At]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,me,se,jt,Xt[At]);for(let ie=0;ie<Ut.length;ie++){const pe=Ut[ie];Y?Gt&&i.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ie+1,0,0,se,jt,pe.image[At]):i.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,ie+1,me,se,jt,pe.image[At])}}}M(T)&&x(r.TEXTURE_CUBE_MAP),xt.__version=Ct.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function wt(U,T,et,gt,Ct,xt){const Kt=c.convert(et.format,et.colorSpace),Bt=c.convert(et.type),te=N(et.internalFormat,Kt,Bt,et.colorSpace),ae=s.get(T),Lt=s.get(et);if(Lt.__renderTarget=T,!ae.__hasExternalTextures){const Xt=Math.max(1,T.width>>xt),ue=Math.max(1,T.height>>xt);Ct===r.TEXTURE_3D||Ct===r.TEXTURE_2D_ARRAY?i.texImage3D(Ct,xt,te,Xt,ue,T.depth,0,Kt,Bt,null):i.texImage2D(Ct,xt,te,Xt,ue,0,Kt,Bt,null)}i.bindFramebuffer(r.FRAMEBUFFER,U),Mt(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,gt,Ct,Lt.__webglTexture,0,pt(T)):(Ct===r.TEXTURE_2D||Ct>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,gt,Ct,Lt.__webglTexture,xt),i.bindFramebuffer(r.FRAMEBUFFER,null)}function Ot(U,T,et){if(r.bindRenderbuffer(r.RENDERBUFFER,U),T.depthBuffer){const gt=T.depthTexture,Ct=gt&&gt.isDepthTexture?gt.type:null,xt=A(T.stencilBuffer,Ct),Kt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Bt=pt(T);Mt(T)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Bt,xt,T.width,T.height):et?r.renderbufferStorageMultisample(r.RENDERBUFFER,Bt,xt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,xt,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Kt,r.RENDERBUFFER,U)}else{const gt=T.textures;for(let Ct=0;Ct<gt.length;Ct++){const xt=gt[Ct],Kt=c.convert(xt.format,xt.colorSpace),Bt=c.convert(xt.type),te=N(xt.internalFormat,Kt,Bt,xt.colorSpace),ae=pt(T);et&&Mt(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,te,T.width,T.height):Mt(T)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ae,te,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,te,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Dt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(r.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(T.depthTexture);gt.__renderTarget=T,(!gt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),nt(T.depthTexture,0);const Ct=gt.__webglTexture,xt=pt(T);if(T.depthTexture.format===Ol)Mt(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Ct,0,xt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Ct,0);else if(T.depthTexture.format===Pl)Mt(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Ct,0,xt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Ct,0);else throw new Error("Unknown depthTexture format")}function Rt(U){const T=s.get(U),et=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const gt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),gt){const Ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,gt.removeEventListener("dispose",Ct)};gt.addEventListener("dispose",Ct),T.__depthDisposeCallback=Ct}T.__boundDepthTexture=gt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");const gt=U.texture.mipmaps;gt&&gt.length>0?Dt(T.__webglFramebuffer[0],U):Dt(T.__webglFramebuffer,U)}else if(et){T.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[gt]),T.__webglDepthbuffer[gt]===void 0)T.__webglDepthbuffer[gt]=r.createRenderbuffer(),Ot(T.__webglDepthbuffer[gt],U,!1);else{const Ct=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer[gt];r.bindRenderbuffer(r.RENDERBUFFER,xt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ct,r.RENDERBUFFER,xt)}}else{const gt=U.texture.mipmaps;if(gt&&gt.length>0?i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Ot(T.__webglDepthbuffer,U,!1);else{const Ct=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,xt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ct,r.RENDERBUFFER,xt)}}i.bindFramebuffer(r.FRAMEBUFFER,null)}function Vt(U,T,et){const gt=s.get(U);T!==void 0&&wt(gt.__webglFramebuffer,U,U.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),et!==void 0&&Rt(U)}function B(U){const T=U.texture,et=s.get(U),gt=s.get(T);U.addEventListener("dispose",O);const Ct=U.textures,xt=U.isWebGLCubeRenderTarget===!0,Kt=Ct.length>1;if(Kt||(gt.__webglTexture===void 0&&(gt.__webglTexture=r.createTexture()),gt.__version=T.version,h.memory.textures++),xt){et.__webglFramebuffer=[];for(let Bt=0;Bt<6;Bt++)if(T.mipmaps&&T.mipmaps.length>0){et.__webglFramebuffer[Bt]=[];for(let te=0;te<T.mipmaps.length;te++)et.__webglFramebuffer[Bt][te]=r.createFramebuffer()}else et.__webglFramebuffer[Bt]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){et.__webglFramebuffer=[];for(let Bt=0;Bt<T.mipmaps.length;Bt++)et.__webglFramebuffer[Bt]=r.createFramebuffer()}else et.__webglFramebuffer=r.createFramebuffer();if(Kt)for(let Bt=0,te=Ct.length;Bt<te;Bt++){const ae=s.get(Ct[Bt]);ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture(),h.memory.textures++)}if(U.samples>0&&Mt(U)===!1){et.__webglMultisampledFramebuffer=r.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(r.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Bt=0;Bt<Ct.length;Bt++){const te=Ct[Bt];et.__webglColorRenderbuffer[Bt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,et.__webglColorRenderbuffer[Bt]);const ae=c.convert(te.format,te.colorSpace),Lt=c.convert(te.type),Xt=N(te.internalFormat,ae,Lt,te.colorSpace,U.isXRRenderTarget===!0),ue=pt(U);r.renderbufferStorageMultisample(r.RENDERBUFFER,ue,Xt,U.width,U.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Bt,r.RENDERBUFFER,et.__webglColorRenderbuffer[Bt])}r.bindRenderbuffer(r.RENDERBUFFER,null),U.depthBuffer&&(et.__webglDepthRenderbuffer=r.createRenderbuffer(),Ot(et.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(r.FRAMEBUFFER,null)}}if(xt){i.bindTexture(r.TEXTURE_CUBE_MAP,gt.__webglTexture),Jt(r.TEXTURE_CUBE_MAP,T);for(let Bt=0;Bt<6;Bt++)if(T.mipmaps&&T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)wt(et.__webglFramebuffer[Bt][te],U,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,te);else wt(et.__webglFramebuffer[Bt],U,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0);M(T)&&x(r.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Kt){for(let Bt=0,te=Ct.length;Bt<te;Bt++){const ae=Ct[Bt],Lt=s.get(ae);let Xt=r.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Xt=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Xt,Lt.__webglTexture),Jt(Xt,ae),wt(et.__webglFramebuffer,U,ae,r.COLOR_ATTACHMENT0+Bt,Xt,0),M(ae)&&x(Xt)}i.unbindTexture()}else{let Bt=r.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Bt=U.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),i.bindTexture(Bt,gt.__webglTexture),Jt(Bt,T),T.mipmaps&&T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)wt(et.__webglFramebuffer[te],U,T,r.COLOR_ATTACHMENT0,Bt,te);else wt(et.__webglFramebuffer,U,T,r.COLOR_ATTACHMENT0,Bt,0);M(T)&&x(Bt),i.unbindTexture()}U.depthBuffer&&Rt(U)}function bt(U){const T=U.textures;for(let et=0,gt=T.length;et<gt;et++){const Ct=T[et];if(M(Ct)){const xt=L(U),Kt=s.get(Ct).__webglTexture;i.bindTexture(xt,Kt),x(xt),i.unbindTexture()}}}const j=[],ht=[];function ct(U){if(U.samples>0){if(Mt(U)===!1){const T=U.textures,et=U.width,gt=U.height;let Ct=r.COLOR_BUFFER_BIT;const xt=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Kt=s.get(U),Bt=T.length>1;if(Bt)for(let ae=0;ae<T.length;ae++)i.bindFramebuffer(r.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ae,r.RENDERBUFFER,null),i.bindFramebuffer(r.FRAMEBUFFER,Kt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ae,r.TEXTURE_2D,null,0);i.bindFramebuffer(r.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer);const te=U.texture.mipmaps;te&&te.length>0?i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer[0]):i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let ae=0;ae<T.length;ae++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Ct|=r.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Ct|=r.STENCIL_BUFFER_BIT)),Bt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Kt.__webglColorRenderbuffer[ae]);const Lt=s.get(T[ae]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Lt,0)}r.blitFramebuffer(0,0,et,gt,0,0,et,gt,Ct,r.NEAREST),p===!0&&(j.length=0,ht.length=0,j.push(r.COLOR_ATTACHMENT0+ae),U.depthBuffer&&U.resolveDepthBuffer===!1&&(j.push(xt),ht.push(xt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ht)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,j))}if(i.bindFramebuffer(r.READ_FRAMEBUFFER,null),i.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Bt)for(let ae=0;ae<T.length;ae++){i.bindFramebuffer(r.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ae,r.RENDERBUFFER,Kt.__webglColorRenderbuffer[ae]);const Lt=s.get(T[ae]).__webglTexture;i.bindFramebuffer(r.FRAMEBUFFER,Kt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ae,r.TEXTURE_2D,Lt,0)}i.bindFramebuffer(r.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&p){const T=U.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function pt(U){return Math.min(l.maxSamples,U.samples)}function Mt(U){const T=s.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function W(U){const T=h.render.frame;_.get(U)!==T&&(_.set(U,T),U.update())}function Nt(U,T){const et=U.colorSpace,gt=U.format,Ct=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||et!==Eo&&et!==ys&&(ze.getTransfer(et)===Ye?(gt!==Gi||Ct!==oa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),T}function Wt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(m.width=U.naturalWidth||U.width,m.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(m.width=U.displayWidth,m.height=U.displayHeight):(m.width=U.width,m.height=U.height),m}this.allocateTextureUnit=st,this.resetTextureUnits=k,this.setTexture2D=nt,this.setTexture2DArray=X,this.setTexture3D=ot,this.setTextureCube=Q,this.rebindTextures=Vt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Mt}function _w(r,t){function i(s,l=ys){let c;const h=ze.getTransfer(l);if(s===oa)return r.UNSIGNED_BYTE;if(s===_m)return r.UNSIGNED_SHORT_4_4_4_4;if(s===vm)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Px)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===zx)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===Lx)return r.BYTE;if(s===Ox)return r.SHORT;if(s===Ul)return r.UNSIGNED_SHORT;if(s===gm)return r.INT;if(s===lr)return r.UNSIGNED_INT;if(s===La)return r.FLOAT;if(s===Hl)return r.HALF_FLOAT;if(s===Ix)return r.ALPHA;if(s===Bx)return r.RGB;if(s===Gi)return r.RGBA;if(s===Ol)return r.DEPTH_COMPONENT;if(s===Pl)return r.DEPTH_STENCIL;if(s===Fx)return r.RED;if(s===ym)return r.RED_INTEGER;if(s===Hx)return r.RG;if(s===xm)return r.RG_INTEGER;if(s===Sm)return r.RGBA_INTEGER;if(s===Hu||s===Gu||s===Vu||s===ku)if(h===Ye)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Hu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Gu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Vu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ku)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Hu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Gu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Vu)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ku)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Op||s===Pp||s===zp||s===Ip)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Op)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Pp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===zp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ip)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Bp||s===Fp||s===Hp)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Bp||s===Fp)return h===Ye?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Hp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Gp||s===Vp||s===kp||s===Xp||s===jp||s===qp||s===Yp||s===Wp||s===Zp||s===Kp||s===Qp||s===Jp||s===$p||s===tm)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===Gp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Vp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===kp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Xp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===jp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===qp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Yp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Wp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Zp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Kp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Qp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Jp)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===$p)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===tm)return h===Ye?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===em||s===nm||s===im)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===em)return h===Ye?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===nm)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===im)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===am||s===sm||s===rm||s===om)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===am)return c.COMPRESSED_RED_RGTC1_EXT;if(s===sm)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===rm)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===om)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ll?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:i}}const vw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yw=`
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

}`;class xw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new Jx(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new bs({vertexShader:vw,fragmentShader:yw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new _n(new Ao(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sw extends fr{constructor(t,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,_=null,g=null,y=null,S=null,E=null;const R=typeof XRWebGLBinding<"u",M=new xw,x={},L=i.getContextAttributes();let N=null,A=null;const F=[],P=[],O=new It;let I=null;const w=new wi;w.viewport=new cn;const C=new wi;C.viewport=new cn;const G=[w,C],k=new Hb;let st=null,ft=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let lt=F[it];return lt===void 0&&(lt=new sp,F[it]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(it){let lt=F[it];return lt===void 0&&(lt=new sp,F[it]=lt),lt.getGripSpace()},this.getHand=function(it){let lt=F[it];return lt===void 0&&(lt=new sp,F[it]=lt),lt.getHandSpace()};function nt(it){const lt=P.indexOf(it.inputSource);if(lt===-1)return;const wt=F[lt];wt!==void 0&&(wt.update(it.inputSource,it.frame,m||h),wt.dispatchEvent({type:it.type,data:it.inputSource}))}function X(){l.removeEventListener("select",nt),l.removeEventListener("selectstart",nt),l.removeEventListener("selectend",nt),l.removeEventListener("squeeze",nt),l.removeEventListener("squeezestart",nt),l.removeEventListener("squeezeend",nt),l.removeEventListener("end",X),l.removeEventListener("inputsourceschange",ot);for(let it=0;it<F.length;it++){const lt=P[it];lt!==null&&(P[it]=null,F[it].disconnect(lt))}st=null,ft=null,M.reset();for(const it in x)delete x[it];t.setRenderTarget(N),S=null,y=null,g=null,l=null,A=null,yt.stop(),s.isPresenting=!1,t.setPixelRatio(I),t.setSize(O.width,O.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){c=it,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){d=it,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(it){m=it},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return g===null&&R&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(it){if(l=it,l!==null){if(N=t.getRenderTarget(),l.addEventListener("select",nt),l.addEventListener("selectstart",nt),l.addEventListener("selectend",nt),l.addEventListener("squeeze",nt),l.addEventListener("squeezestart",nt),l.addEventListener("squeezeend",nt),l.addEventListener("end",X),l.addEventListener("inputsourceschange",ot),L.xrCompatible!==!0&&await i.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(O),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ot=null,Dt=null;L.depth&&(Dt=L.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,wt=L.stencil?Pl:Ol,Ot=L.stencil?Ll:lr);const Rt={colorFormat:i.RGBA8,depthFormat:Dt,scaleFactor:c};g=this.getBinding(),y=g.createProjectionLayer(Rt),l.updateRenderState({layers:[y]}),t.setPixelRatio(1),t.setSize(y.textureWidth,y.textureHeight,!1),A=new cr(y.textureWidth,y.textureHeight,{format:Gi,type:oa,depthTexture:new Qx(y.textureWidth,y.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:L.stencil,colorSpace:t.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const wt={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,wt),l.updateRenderState({baseLayer:S}),t.setPixelRatio(1),t.setSize(S.framebufferWidth,S.framebufferHeight,!1),A=new cr(S.framebufferWidth,S.framebufferHeight,{format:Gi,type:oa,colorSpace:t.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),yt.setContext(l),yt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ot(it){for(let lt=0;lt<it.removed.length;lt++){const wt=it.removed[lt],Ot=P.indexOf(wt);Ot>=0&&(P[Ot]=null,F[Ot].disconnect(wt))}for(let lt=0;lt<it.added.length;lt++){const wt=it.added[lt];let Ot=P.indexOf(wt);if(Ot===-1){for(let Rt=0;Rt<F.length;Rt++)if(Rt>=P.length){P.push(wt),Ot=Rt;break}else if(P[Rt]===null){P[Rt]=wt,Ot=Rt;break}if(Ot===-1)break}const Dt=F[Ot];Dt&&Dt.connect(wt)}}const Q=new Z,mt=new Z;function Tt(it,lt,wt){Q.setFromMatrixPosition(lt.matrixWorld),mt.setFromMatrixPosition(wt.matrixWorld);const Ot=Q.distanceTo(mt),Dt=lt.projectionMatrix.elements,Rt=wt.projectionMatrix.elements,Vt=Dt[14]/(Dt[10]-1),B=Dt[14]/(Dt[10]+1),bt=(Dt[9]+1)/Dt[5],j=(Dt[9]-1)/Dt[5],ht=(Dt[8]-1)/Dt[0],ct=(Rt[8]+1)/Rt[0],pt=Vt*ht,Mt=Vt*ct,W=Ot/(-ht+ct),Nt=W*-ht;if(lt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(Nt),it.translateZ(W),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Dt[10]===-1)it.projectionMatrix.copy(lt.projectionMatrix),it.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const Wt=Vt+W,U=B+W,T=pt-Nt,et=Mt+(Ot-Nt),gt=bt*B/U*Wt,Ct=j*B/U*Wt;it.projectionMatrix.makePerspective(T,et,gt,Ct,Wt,U),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function Ht(it,lt){lt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(lt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(l===null)return;let lt=it.near,wt=it.far;M.texture!==null&&(M.depthNear>0&&(lt=M.depthNear),M.depthFar>0&&(wt=M.depthFar)),k.near=C.near=w.near=lt,k.far=C.far=w.far=wt,(st!==k.near||ft!==k.far)&&(l.updateRenderState({depthNear:k.near,depthFar:k.far}),st=k.near,ft=k.far),k.layers.mask=it.layers.mask|6,w.layers.mask=k.layers.mask&3,C.layers.mask=k.layers.mask&5;const Ot=it.parent,Dt=k.cameras;Ht(k,Ot);for(let Rt=0;Rt<Dt.length;Rt++)Ht(Dt[Rt],Ot);Dt.length===2?Tt(k,w,C):k.projectionMatrix.copy(w.projectionMatrix),Jt(it,k,Ot)};function Jt(it,lt,wt){wt===null?it.matrix.copy(lt.matrixWorld):(it.matrix.copy(wt.matrixWorld),it.matrix.invert(),it.matrix.multiply(lt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(lt.projectionMatrix),it.projectionMatrixInverse.copy(lt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=lm*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(y===null&&S===null))return p},this.setFoveation=function(it){p=it,y!==null&&(y.fixedFoveation=it),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=it)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(k)},this.getCameraTexture=function(it){return x[it]};let he=null;function V(it,lt){if(_=lt.getViewerPose(m||h),E=lt,_!==null){const wt=_.views;S!==null&&(t.setRenderTargetFramebuffer(A,S.framebuffer),t.setRenderTarget(A));let Ot=!1;wt.length!==k.cameras.length&&(k.cameras.length=0,Ot=!0);for(let B=0;B<wt.length;B++){const bt=wt[B];let j=null;if(S!==null)j=S.getViewport(bt);else{const ct=g.getViewSubImage(y,bt);j=ct.viewport,B===0&&(t.setRenderTargetTextures(A,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(A))}let ht=G[B];ht===void 0&&(ht=new wi,ht.layers.enable(B),ht.viewport=new cn,G[B]=ht),ht.matrix.fromArray(bt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(bt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(j.x,j.y,j.width,j.height),B===0&&(k.matrix.copy(ht.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ot===!0&&k.cameras.push(ht)}const Dt=l.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&R){g=s.getBinding();const B=g.getDepthInformation(wt[0]);B&&B.isValid&&B.texture&&M.init(B,l.renderState)}if(Dt&&Dt.includes("camera-access")&&R){t.state.unbindTexture(),g=s.getBinding();for(let B=0;B<wt.length;B++){const bt=wt[B].camera;if(bt){let j=x[bt];j||(j=new Jx,x[bt]=j);const ht=g.getCameraImage(bt);j.sourceTexture=ht}}}}for(let wt=0;wt<F.length;wt++){const Ot=P[wt],Dt=F[wt];Ot!==null&&Dt!==void 0&&Dt.update(Ot,lt,m||h)}he&&he(it,lt),lt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:lt}),E=null}const yt=new uS;yt.setAnimationLoop(V),this.setAnimationLoop=function(it){he=it},this.dispose=function(){}}}const er=new Xi,Mw=new en;function Ew(r,t){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,Wx(r)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,L,N,A){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(M,x):x.isMeshToonMaterial?(c(M,x),g(M,x)):x.isMeshPhongMaterial?(c(M,x),_(M,x)):x.isMeshStandardMaterial?(c(M,x),y(M,x),x.isMeshPhysicalMaterial&&S(M,x,A)):x.isMeshMatcapMaterial?(c(M,x),E(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),R(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(h(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?p(M,x,L,N):x.isSpriteMaterial?m(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===ei&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===ei&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const L=t.get(x),N=L.envMap,A=L.envMapRotation;N&&(M.envMap.value=N,er.copy(A),er.x*=-1,er.y*=-1,er.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),M.envMapRotation.value.setFromMatrix4(Mw.makeRotationFromEuler(er)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function h(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function p(M,x,L,N){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*L,M.scale.value=N*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function m(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function _(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function g(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function y(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,L){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ei&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,x){x.matcap&&(M.matcap.value=x.matcap)}function R(M,x){const L=t.get(x).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function Tw(r,t,i,s){let l={},c={},h=[];const d=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function p(L,N){const A=N.program;s.uniformBlockBinding(L,A)}function m(L,N){let A=l[L.id];A===void 0&&(E(L),A=_(L),l[L.id]=A,L.addEventListener("dispose",M));const F=N.program;s.updateUBOMapping(L,F);const P=t.render.frame;c[L.id]!==P&&(y(L),c[L.id]=P)}function _(L){const N=g();L.__bindingPointIndex=N;const A=r.createBuffer(),F=L.__size,P=L.usage;return r.bindBuffer(r.UNIFORM_BUFFER,A),r.bufferData(r.UNIFORM_BUFFER,F,P),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,N,A),A}function g(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const N=l[L.id],A=L.uniforms,F=L.__cache;r.bindBuffer(r.UNIFORM_BUFFER,N);for(let P=0,O=A.length;P<O;P++){const I=Array.isArray(A[P])?A[P]:[A[P]];for(let w=0,C=I.length;w<C;w++){const G=I[w];if(S(G,P,w,F)===!0){const k=G.__offset,st=Array.isArray(G.value)?G.value:[G.value];let ft=0;for(let nt=0;nt<st.length;nt++){const X=st[nt],ot=R(X);typeof X=="number"||typeof X=="boolean"?(G.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,k+ft,G.__data)):X.isMatrix3?(G.__data[0]=X.elements[0],G.__data[1]=X.elements[1],G.__data[2]=X.elements[2],G.__data[3]=0,G.__data[4]=X.elements[3],G.__data[5]=X.elements[4],G.__data[6]=X.elements[5],G.__data[7]=0,G.__data[8]=X.elements[6],G.__data[9]=X.elements[7],G.__data[10]=X.elements[8],G.__data[11]=0):(X.toArray(G.__data,ft),ft+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,k,G.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function S(L,N,A,F){const P=L.value,O=N+"_"+A;if(F[O]===void 0)return typeof P=="number"||typeof P=="boolean"?F[O]=P:F[O]=P.clone(),!0;{const I=F[O];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return F[O]=P,!0}else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function E(L){const N=L.uniforms;let A=0;const F=16;for(let O=0,I=N.length;O<I;O++){const w=Array.isArray(N[O])?N[O]:[N[O]];for(let C=0,G=w.length;C<G;C++){const k=w[C],st=Array.isArray(k.value)?k.value:[k.value];for(let ft=0,nt=st.length;ft<nt;ft++){const X=st[ft],ot=R(X),Q=A%F,mt=Q%ot.boundary,Tt=Q+mt;A+=mt,Tt!==0&&F-Tt<ot.storage&&(A+=F-Tt),k.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=A,A+=ot.storage}}}const P=A%F;return P>0&&(A+=F-P),L.__size=A,L.__cache={},this}function R(L){const N={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(N.boundary=4,N.storage=4):L.isVector2?(N.boundary=8,N.storage=8):L.isVector3||L.isColor?(N.boundary=16,N.storage=12):L.isVector4?(N.boundary=16,N.storage=16):L.isMatrix3?(N.boundary=48,N.storage=48):L.isMatrix4?(N.boundary=64,N.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),N}function M(L){const N=L.target;N.removeEventListener("dispose",M);const A=h.indexOf(N.__bindingPointIndex);h.splice(A,1),r.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function x(){for(const L in l)r.deleteBuffer(l[L]);h=[],l={},c={}}return{bind:p,update:m,dispose:x}}class bw{constructor(t={}){const{canvas:i=bT(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:y=!1}=t;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),R=new Int32Array(4);let M=null,x=null;const L=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let F=!1;this._outputColorSpace=Ri;let P=0,O=0,I=null,w=-1,C=null;const G=new cn,k=new cn;let st=null;const ft=new Ne(0);let nt=0,X=i.width,ot=i.height,Q=1,mt=null,Tt=null;const Ht=new cn(0,0,X,ot),Jt=new cn(0,0,X,ot);let he=!1;const V=new Rm;let yt=!1,it=!1;const lt=new en,wt=new Z,Ot=new cn,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function Vt(){return I===null?Q:1}let B=s;function bt(D,tt){return i.getContext(D,tt)}try{const D={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${mm}`),i.addEventListener("webglcontextlost",Gt,!1),i.addEventListener("webglcontextrestored",$t,!1),i.addEventListener("webglcontextcreationerror",Ut,!1),B===null){const tt="webgl2";if(B=bt(tt,D),B===null)throw bt(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let j,ht,ct,pt,Mt,W,Nt,Wt,U,T,et,gt,Ct,xt,Kt,Bt,te,ae,Lt,Xt,ue,se,jt,me;function Y(){j=new PR(B),j.init(),se=new _w(B,j),ht=new CR(B,j,t,se),ct=new mw(B,j),ht.reversedDepthBuffer&&y&&ct.buffers.depth.setReversed(!0),pt=new BR(B),Mt=new nw,W=new gw(B,j,ct,Mt,ht,se,pt),Nt=new DR(A),Wt=new OR(A),U=new Xb(B),jt=new AR(B,U),T=new zR(B,U,pt,jt),et=new HR(B,T,U,pt),Lt=new FR(B,ht,W),Bt=new wR(Mt),gt=new ew(A,Nt,Wt,j,ht,jt,Bt),Ct=new Ew(A,Mt),xt=new aw,Kt=new uw(j),ae=new bR(A,Nt,Wt,ct,et,S,p),te=new dw(A,et,ht),me=new Tw(B,pt,ht,ct),Xt=new RR(B,j,pt),ue=new IR(B,j,pt),pt.programs=gt.programs,A.capabilities=ht,A.extensions=j,A.properties=Mt,A.renderLists=xt,A.shadowMap=te,A.state=ct,A.info=pt}Y();const zt=new Sw(A,B);this.xr=zt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const D=j.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=j.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(D){D!==void 0&&(Q=D,this.setSize(X,ot,!1))},this.getSize=function(D){return D.set(X,ot)},this.setSize=function(D,tt,_t=!0){if(zt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=D,ot=tt,i.width=Math.floor(D*Q),i.height=Math.floor(tt*Q),_t===!0&&(i.style.width=D+"px",i.style.height=tt+"px"),this.setViewport(0,0,D,tt)},this.getDrawingBufferSize=function(D){return D.set(X*Q,ot*Q).floor()},this.setDrawingBufferSize=function(D,tt,_t){X=D,ot=tt,Q=_t,i.width=Math.floor(D*_t),i.height=Math.floor(tt*_t),this.setViewport(0,0,D,tt)},this.getCurrentViewport=function(D){return D.copy(G)},this.getViewport=function(D){return D.copy(Ht)},this.setViewport=function(D,tt,_t,vt){D.isVector4?Ht.set(D.x,D.y,D.z,D.w):Ht.set(D,tt,_t,vt),ct.viewport(G.copy(Ht).multiplyScalar(Q).round())},this.getScissor=function(D){return D.copy(Jt)},this.setScissor=function(D,tt,_t,vt){D.isVector4?Jt.set(D.x,D.y,D.z,D.w):Jt.set(D,tt,_t,vt),ct.scissor(k.copy(Jt).multiplyScalar(Q).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(D){ct.setScissorTest(he=D)},this.setOpaqueSort=function(D){mt=D},this.setTransparentSort=function(D){Tt=D},this.getClearColor=function(D){return D.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(D=!0,tt=!0,_t=!0){let vt=0;if(D){let at=!1;if(I!==null){const Pt=I.texture.format;at=Pt===Sm||Pt===xm||Pt===ym}if(at){const Pt=I.texture.type,qt=Pt===oa||Pt===lr||Pt===Ul||Pt===Ll||Pt===_m||Pt===vm,Zt=ae.getClearColor(),Ft=ae.getClearAlpha(),ee=Zt.r,ce=Zt.g,oe=Zt.b;qt?(E[0]=ee,E[1]=ce,E[2]=oe,E[3]=Ft,B.clearBufferuiv(B.COLOR,0,E)):(R[0]=ee,R[1]=ce,R[2]=oe,R[3]=Ft,B.clearBufferiv(B.COLOR,0,R))}else vt|=B.COLOR_BUFFER_BIT}tt&&(vt|=B.DEPTH_BUFFER_BIT),_t&&(vt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(vt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Gt,!1),i.removeEventListener("webglcontextrestored",$t,!1),i.removeEventListener("webglcontextcreationerror",Ut,!1),ae.dispose(),xt.dispose(),Kt.dispose(),Mt.dispose(),Nt.dispose(),Wt.dispose(),et.dispose(),jt.dispose(),me.dispose(),gt.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",yn),zt.removeEventListener("sessionend",In),ca.stop()};function Gt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function $t(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const D=pt.autoReset,tt=te.enabled,_t=te.autoUpdate,vt=te.needsUpdate,at=te.type;Y(),pt.autoReset=D,te.enabled=tt,te.autoUpdate=_t,te.needsUpdate=vt,te.type=at}function Ut(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function At(D){const tt=D.target;tt.removeEventListener("dispose",At),ie(tt)}function ie(D){pe(D),Mt.remove(D)}function pe(D){const tt=Mt.get(D).programs;tt!==void 0&&(tt.forEach(function(_t){gt.releaseProgram(_t)}),D.isShaderMaterial&&gt.releaseShaderCache(D))}this.renderBufferDirect=function(D,tt,_t,vt,at,Pt){tt===null&&(tt=Dt);const qt=at.isMesh&&at.matrixWorld.determinant()<0,Zt=jl(D,tt,_t,vt,at);ct.setMaterial(vt,qt);let Ft=_t.index,ee=1;if(vt.wireframe===!0){if(Ft=T.getWireframeAttribute(_t),Ft===void 0)return;ee=2}const ce=_t.drawRange,oe=_t.attributes.position;let Ee=ce.start*ee,He=(ce.start+ce.count)*ee;Pt!==null&&(Ee=Math.max(Ee,Pt.start*ee),He=Math.min(He,(Pt.start+Pt.count)*ee)),Ft!==null?(Ee=Math.max(Ee,0),He=Math.min(He,Ft.count)):oe!=null&&(Ee=Math.max(Ee,0),He=Math.min(He,oe.count));const $e=He-Ee;if($e<0||$e===1/0)return;jt.setup(at,vt,Zt,_t,Ft);let Ie,Le=Xt;if(Ft!==null&&(Ie=U.get(Ft),Le=ue,Le.setIndex(Ie)),at.isMesh)vt.wireframe===!0?(ct.setLineWidth(vt.wireframeLinewidth*Vt()),Le.setMode(B.LINES)):Le.setMode(B.TRIANGLES);else if(at.isLine){let le=vt.linewidth;le===void 0&&(le=1),ct.setLineWidth(le*Vt()),at.isLineSegments?Le.setMode(B.LINES):at.isLineLoop?Le.setMode(B.LINE_LOOP):Le.setMode(B.LINE_STRIP)}else at.isPoints?Le.setMode(B.POINTS):at.isSprite&&Le.setMode(B.TRIANGLES);if(at.isBatchedMesh)if(at._multiDrawInstances!==null)zl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Le.renderMultiDrawInstances(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount,at._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))Le.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{const le=at._multiDrawStarts,Be=at._multiDrawCounts,xe=at._multiDrawCount,xn=Ft?U.get(Ft).bytesPerElement:1,ii=Mt.get(vt).currentProgram.getUniforms();for(let Oe=0;Oe<xe;Oe++)ii.setValue(B,"_gl_DrawID",Oe),Le.render(le[Oe]/xn,Be[Oe])}else if(at.isInstancedMesh)Le.renderInstances(Ee,$e,at.count);else if(_t.isInstancedBufferGeometry){const le=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,Be=Math.min(_t.instanceCount,le);Le.renderInstances(Ee,$e,Be)}else Le.render(Ee,$e)};function je(D,tt,_t){D.transparent===!0&&D.side===pi&&D.forceSinglePass===!1?(D.side=ei,D.needsUpdate=!0,mi(D,tt,_t),D.side=Es,D.needsUpdate=!0,mi(D,tt,_t),D.side=pi):mi(D,tt,_t)}this.compile=function(D,tt,_t=null){_t===null&&(_t=D),x=Kt.get(_t),x.init(tt),N.push(x),_t.traverseVisible(function(at){at.isLight&&at.layers.test(tt.layers)&&(x.pushLight(at),at.castShadow&&x.pushShadow(at))}),D!==_t&&D.traverseVisible(function(at){at.isLight&&at.layers.test(tt.layers)&&(x.pushLight(at),at.castShadow&&x.pushShadow(at))}),x.setupLights();const vt=new Set;return D.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;const Pt=at.material;if(Pt)if(Array.isArray(Pt))for(let qt=0;qt<Pt.length;qt++){const Zt=Pt[qt];je(Zt,_t,at),vt.add(Zt)}else je(Pt,_t,at),vt.add(Pt)}),x=N.pop(),vt},this.compileAsync=function(D,tt,_t=null){const vt=this.compile(D,tt,_t);return new Promise(at=>{function Pt(){if(vt.forEach(function(qt){Mt.get(qt).currentProgram.isReady()&&vt.delete(qt)}),vt.size===0){at(D);return}setTimeout(Pt,10)}j.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Re=null;function nn(D){Re&&Re(D)}function yn(){ca.stop()}function In(){ca.start()}const ca=new uS;ca.setAnimationLoop(nn),typeof self<"u"&&ca.setContext(self),this.setAnimationLoop=function(D){Re=D,zt.setAnimationLoop(D),D===null?ca.stop():ca.start()},zt.addEventListener("sessionstart",yn),zt.addEventListener("sessionend",In),this.render=function(D,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(tt),tt=zt.getCamera()),D.isScene===!0&&D.onBeforeRender(A,D,tt,I),x=Kt.get(D,N.length),x.init(tt),N.push(x),lt.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),V.setFromProjectionMatrix(lt,ra,tt.reversedDepth),it=this.localClippingEnabled,yt=Bt.init(this.clippingPlanes,it),M=xt.get(D,L.length),M.init(),L.push(M),zt.enabled===!0&&zt.isPresenting===!0){const Pt=A.xr.getDepthSensingMesh();Pt!==null&&wo(Pt,tt,-1/0,A.sortObjects)}wo(D,tt,0,A.sortObjects),M.finish(),A.sortObjects===!0&&M.sort(mt,Tt),Rt=zt.enabled===!1||zt.isPresenting===!1||zt.hasDepthSensing()===!1,Rt&&ae.addToRenderList(M,D),this.info.render.frame++,yt===!0&&Bt.beginShadows();const _t=x.state.shadowsArray;te.render(_t,D,tt),yt===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const vt=M.opaque,at=M.transmissive;if(x.setupLights(),tt.isArrayCamera){const Pt=tt.cameras;if(at.length>0)for(let qt=0,Zt=Pt.length;qt<Zt;qt++){const Ft=Pt[qt];As(vt,at,D,Ft)}Rt&&ae.render(D);for(let qt=0,Zt=Pt.length;qt<Zt;qt++){const Ft=Pt[qt];Xl(M,D,Ft,Ft.viewport)}}else at.length>0&&As(vt,at,D,tt),Rt&&ae.render(D),Xl(M,D,tt);I!==null&&O===0&&(W.updateMultisampleRenderTarget(I),W.updateRenderTargetMipmap(I)),D.isScene===!0&&D.onAfterRender(A,D,tt),jt.resetDefaultState(),w=-1,C=null,N.pop(),N.length>0?(x=N[N.length-1],yt===!0&&Bt.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,L.pop(),L.length>0?M=L[L.length-1]:M=null};function wo(D,tt,_t,vt){if(D.visible===!1)return;if(D.layers.test(tt.layers)){if(D.isGroup)_t=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(tt);else if(D.isLight)x.pushLight(D),D.castShadow&&x.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||V.intersectsSprite(D)){vt&&Ot.setFromMatrixPosition(D.matrixWorld).applyMatrix4(lt);const qt=et.update(D),Zt=D.material;Zt.visible&&M.push(D,qt,Zt,_t,Ot.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||V.intersectsObject(D))){const qt=et.update(D),Zt=D.material;if(vt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ot.copy(D.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),Ot.copy(qt.boundingSphere.center)),Ot.applyMatrix4(D.matrixWorld).applyMatrix4(lt)),Array.isArray(Zt)){const Ft=qt.groups;for(let ee=0,ce=Ft.length;ee<ce;ee++){const oe=Ft[ee],Ee=Zt[oe.materialIndex];Ee&&Ee.visible&&M.push(D,qt,Ee,_t,Ot.z,oe)}}else Zt.visible&&M.push(D,qt,Zt,_t,Ot.z,null)}}const Pt=D.children;for(let qt=0,Zt=Pt.length;qt<Zt;qt++)wo(Pt[qt],tt,_t,vt)}function Xl(D,tt,_t,vt){const at=D.opaque,Pt=D.transmissive,qt=D.transparent;x.setupLightsView(_t),yt===!0&&Bt.setGlobalState(A.clippingPlanes,_t),vt&&ct.viewport(G.copy(vt)),at.length>0&&ua(at,tt,_t),Pt.length>0&&ua(Pt,tt,_t),qt.length>0&&ua(qt,tt,_t),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function As(D,tt,_t,vt){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[vt.id]===void 0&&(x.state.transmissionRenderTarget[vt.id]=new cr(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Hl:oa,minFilter:or,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const Pt=x.state.transmissionRenderTarget[vt.id],qt=vt.viewport||G;Pt.setSize(qt.z*A.transmissionResolutionScale,qt.w*A.transmissionResolutionScale);const Zt=A.getRenderTarget(),Ft=A.getActiveCubeFace(),ee=A.getActiveMipmapLevel();A.setRenderTarget(Pt),A.getClearColor(ft),nt=A.getClearAlpha(),nt<1&&A.setClearColor(16777215,.5),A.clear(),Rt&&ae.render(_t);const ce=A.toneMapping;A.toneMapping=Ms;const oe=vt.viewport;if(vt.viewport!==void 0&&(vt.viewport=void 0),x.setupLightsView(vt),yt===!0&&Bt.setGlobalState(A.clippingPlanes,vt),ua(D,_t,vt),W.updateMultisampleRenderTarget(Pt),W.updateRenderTargetMipmap(Pt),j.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let He=0,$e=tt.length;He<$e;He++){const Ie=tt[He],Le=Ie.object,le=Ie.geometry,Be=Ie.material,xe=Ie.group;if(Be.side===pi&&Le.layers.test(vt.layers)){const xn=Be.side;Be.side=ei,Be.needsUpdate=!0,Rs(Le,_t,vt,le,Be,xe),Be.side=xn,Be.needsUpdate=!0,Ee=!0}}Ee===!0&&(W.updateMultisampleRenderTarget(Pt),W.updateRenderTargetMipmap(Pt))}A.setRenderTarget(Zt,Ft,ee),A.setClearColor(ft,nt),oe!==void 0&&(vt.viewport=oe),A.toneMapping=ce}function ua(D,tt,_t){const vt=tt.isScene===!0?tt.overrideMaterial:null;for(let at=0,Pt=D.length;at<Pt;at++){const qt=D[at],Zt=qt.object,Ft=qt.geometry,ee=qt.group;let ce=qt.material;ce.allowOverride===!0&&vt!==null&&(ce=vt),Zt.layers.test(_t.layers)&&Rs(Zt,tt,_t,Ft,ce,ee)}}function Rs(D,tt,_t,vt,at,Pt){D.onBeforeRender(A,tt,_t,vt,at,Pt),D.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),at.onBeforeRender(A,tt,_t,vt,D,Pt),at.transparent===!0&&at.side===pi&&at.forceSinglePass===!1?(at.side=ei,at.needsUpdate=!0,A.renderBufferDirect(_t,tt,vt,at,D,Pt),at.side=Es,at.needsUpdate=!0,A.renderBufferDirect(_t,tt,vt,at,D,Pt),at.side=pi):A.renderBufferDirect(_t,tt,vt,at,D,Pt),D.onAfterRender(A,tt,_t,vt,at,Pt)}function mi(D,tt,_t){tt.isScene!==!0&&(tt=Dt);const vt=Mt.get(D),at=x.state.lights,Pt=x.state.shadowsArray,qt=at.state.version,Zt=gt.getParameters(D,at.state,Pt,tt,_t),Ft=gt.getProgramCacheKey(Zt);let ee=vt.programs;vt.environment=D.isMeshStandardMaterial?tt.environment:null,vt.fog=tt.fog,vt.envMap=(D.isMeshStandardMaterial?Wt:Nt).get(D.envMap||vt.environment),vt.envMapRotation=vt.environment!==null&&D.envMap===null?tt.environmentRotation:D.envMapRotation,ee===void 0&&(D.addEventListener("dispose",At),ee=new Map,vt.programs=ee);let ce=ee.get(Ft);if(ce!==void 0){if(vt.currentProgram===ce&&vt.lightsStateVersion===qt)return Ia(D,Zt),ce}else Zt.uniforms=gt.getUniforms(D),D.onBeforeCompile(Zt,A),ce=gt.acquireProgram(Zt,Ft),ee.set(Ft,ce),vt.uniforms=Zt.uniforms;const oe=vt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(oe.clippingPlanes=Bt.uniform),Ia(D,Zt),vt.needsLights=ql(D),vt.lightsStateVersion=qt,vt.needsLights&&(oe.ambientLightColor.value=at.state.ambient,oe.lightProbe.value=at.state.probe,oe.directionalLights.value=at.state.directional,oe.directionalLightShadows.value=at.state.directionalShadow,oe.spotLights.value=at.state.spot,oe.spotLightShadows.value=at.state.spotShadow,oe.rectAreaLights.value=at.state.rectArea,oe.ltc_1.value=at.state.rectAreaLTC1,oe.ltc_2.value=at.state.rectAreaLTC2,oe.pointLights.value=at.state.point,oe.pointLightShadows.value=at.state.pointShadow,oe.hemisphereLights.value=at.state.hemi,oe.directionalShadowMap.value=at.state.directionalShadowMap,oe.directionalShadowMatrix.value=at.state.directionalShadowMatrix,oe.spotShadowMap.value=at.state.spotShadowMap,oe.spotLightMatrix.value=at.state.spotLightMatrix,oe.spotLightMap.value=at.state.spotLightMap,oe.pointShadowMap.value=at.state.pointShadowMap,oe.pointShadowMatrix.value=at.state.pointShadowMatrix),vt.currentProgram=ce,vt.uniformsList=null,ce}function Cs(D){if(D.uniformsList===null){const tt=D.currentProgram.getUniforms();D.uniformsList=qu.seqWithValue(tt.seq,D.uniforms)}return D.uniformsList}function Ia(D,tt){const _t=Mt.get(D);_t.outputColorSpace=tt.outputColorSpace,_t.batching=tt.batching,_t.batchingColor=tt.batchingColor,_t.instancing=tt.instancing,_t.instancingColor=tt.instancingColor,_t.instancingMorph=tt.instancingMorph,_t.skinning=tt.skinning,_t.morphTargets=tt.morphTargets,_t.morphNormals=tt.morphNormals,_t.morphColors=tt.morphColors,_t.morphTargetsCount=tt.morphTargetsCount,_t.numClippingPlanes=tt.numClippingPlanes,_t.numIntersection=tt.numClipIntersection,_t.vertexAlphas=tt.vertexAlphas,_t.vertexTangents=tt.vertexTangents,_t.toneMapping=tt.toneMapping}function jl(D,tt,_t,vt,at){tt.isScene!==!0&&(tt=Dt),W.resetTextureUnits();const Pt=tt.fog,qt=vt.isMeshStandardMaterial?tt.environment:null,Zt=I===null?A.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Eo,Ft=(vt.isMeshStandardMaterial?Wt:Nt).get(vt.envMap||qt),ee=vt.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,ce=!!_t.attributes.tangent&&(!!vt.normalMap||vt.anisotropy>0),oe=!!_t.morphAttributes.position,Ee=!!_t.morphAttributes.normal,He=!!_t.morphAttributes.color;let $e=Ms;vt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&($e=A.toneMapping);const Ie=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,Le=Ie!==void 0?Ie.length:0,le=Mt.get(vt),Be=x.state.lights;if(yt===!0&&(it===!0||D!==C)){const rn=D===C&&vt.id===w;Bt.setState(vt,D,rn)}let xe=!1;vt.version===le.__version?(le.needsLights&&le.lightsStateVersion!==Be.state.version||le.outputColorSpace!==Zt||at.isBatchedMesh&&le.batching===!1||!at.isBatchedMesh&&le.batching===!0||at.isBatchedMesh&&le.batchingColor===!0&&at.colorTexture===null||at.isBatchedMesh&&le.batchingColor===!1&&at.colorTexture!==null||at.isInstancedMesh&&le.instancing===!1||!at.isInstancedMesh&&le.instancing===!0||at.isSkinnedMesh&&le.skinning===!1||!at.isSkinnedMesh&&le.skinning===!0||at.isInstancedMesh&&le.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&le.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&le.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&le.instancingMorph===!1&&at.morphTexture!==null||le.envMap!==Ft||vt.fog===!0&&le.fog!==Pt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==Bt.numPlanes||le.numIntersection!==Bt.numIntersection)||le.vertexAlphas!==ee||le.vertexTangents!==ce||le.morphTargets!==oe||le.morphNormals!==Ee||le.morphColors!==He||le.toneMapping!==$e||le.morphTargetsCount!==Le)&&(xe=!0):(xe=!0,le.__version=vt.version);let xn=le.currentProgram;xe===!0&&(xn=mi(vt,tt,at));let ii=!1,Oe=!1,Ba=!1;const Ke=xn.getUniforms(),Vn=le.uniforms;if(ct.useProgram(xn.program)&&(ii=!0,Oe=!0,Ba=!0),vt.id!==w&&(w=vt.id,Oe=!0),ii||C!==D){ct.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ke.setValue(B,"projectionMatrix",D.projectionMatrix),Ke.setValue(B,"viewMatrix",D.matrixWorldInverse);const Bn=Ke.map.cameraPosition;Bn!==void 0&&Bn.setValue(B,wt.setFromMatrixPosition(D.matrixWorld)),ht.logarithmicDepthBuffer&&Ke.setValue(B,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(vt.isMeshPhongMaterial||vt.isMeshToonMaterial||vt.isMeshLambertMaterial||vt.isMeshBasicMaterial||vt.isMeshStandardMaterial||vt.isShaderMaterial)&&Ke.setValue(B,"isOrthographic",D.isOrthographicCamera===!0),C!==D&&(C=D,Oe=!0,Ba=!0)}if(at.isSkinnedMesh){Ke.setOptional(B,at,"bindMatrix"),Ke.setOptional(B,at,"bindMatrixInverse");const rn=at.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ke.setValue(B,"boneTexture",rn.boneTexture,W))}at.isBatchedMesh&&(Ke.setOptional(B,at,"batchingTexture"),Ke.setValue(B,"batchingTexture",at._matricesTexture,W),Ke.setOptional(B,at,"batchingIdTexture"),Ke.setValue(B,"batchingIdTexture",at._indirectTexture,W),Ke.setOptional(B,at,"batchingColorTexture"),at._colorsTexture!==null&&Ke.setValue(B,"batchingColorTexture",at._colorsTexture,W));const fn=_t.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&Lt.update(at,_t,xn),(Oe||le.receiveShadow!==at.receiveShadow)&&(le.receiveShadow=at.receiveShadow,Ke.setValue(B,"receiveShadow",at.receiveShadow)),vt.isMeshGouraudMaterial&&vt.envMap!==null&&(Vn.envMap.value=Ft,Vn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),vt.isMeshStandardMaterial&&vt.envMap===null&&tt.environment!==null&&(Vn.envMapIntensity.value=tt.environmentIntensity),Oe&&(Ke.setValue(B,"toneMappingExposure",A.toneMappingExposure),le.needsLights&&nf(Vn,Ba),Pt&&vt.fog===!0&&Ct.refreshFogUniforms(Vn,Pt),Ct.refreshMaterialUniforms(Vn,vt,Q,ot,x.state.transmissionRenderTarget[D.id]),qu.upload(B,Cs(le),Vn,W)),vt.isShaderMaterial&&vt.uniformsNeedUpdate===!0&&(qu.upload(B,Cs(le),Vn,W),vt.uniformsNeedUpdate=!1),vt.isSpriteMaterial&&Ke.setValue(B,"center",at.center),Ke.setValue(B,"modelViewMatrix",at.modelViewMatrix),Ke.setValue(B,"normalMatrix",at.normalMatrix),Ke.setValue(B,"modelMatrix",at.matrixWorld),vt.isShaderMaterial||vt.isRawShaderMaterial){const rn=vt.uniformsGroups;for(let Bn=0,hr=rn.length;Bn<hr;Bn++){const ji=rn[Bn];me.update(ji,xn),me.bind(ji,xn)}}return xn}function nf(D,tt){D.ambientLightColor.needsUpdate=tt,D.lightProbe.needsUpdate=tt,D.directionalLights.needsUpdate=tt,D.directionalLightShadows.needsUpdate=tt,D.pointLights.needsUpdate=tt,D.pointLightShadows.needsUpdate=tt,D.spotLights.needsUpdate=tt,D.spotLightShadows.needsUpdate=tt,D.rectAreaLights.needsUpdate=tt,D.hemisphereLights.needsUpdate=tt}function ql(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(D,tt,_t){const vt=Mt.get(D);vt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,vt.__autoAllocateDepthBuffer===!1&&(vt.__useRenderToTexture=!1),Mt.get(D.texture).__webglTexture=tt,Mt.get(D.depthTexture).__webglTexture=vt.__autoAllocateDepthBuffer?void 0:_t,vt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,tt){const _t=Mt.get(D);_t.__webglFramebuffer=tt,_t.__useDefaultFramebuffer=tt===void 0};const Do=B.createFramebuffer();this.setRenderTarget=function(D,tt=0,_t=0){I=D,P=tt,O=_t;let vt=!0,at=null,Pt=!1,qt=!1;if(D){const Ft=Mt.get(D);if(Ft.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(B.FRAMEBUFFER,null),vt=!1;else if(Ft.__webglFramebuffer===void 0)W.setupRenderTarget(D);else if(Ft.__hasExternalTextures)W.rebindTextures(D,Mt.get(D.texture).__webglTexture,Mt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const oe=D.depthTexture;if(Ft.__boundDepthTexture!==oe){if(oe!==null&&Mt.has(oe)&&(D.width!==oe.image.width||D.height!==oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(D)}}const ee=D.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(qt=!0);const ce=Mt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ce[tt])?at=ce[tt][_t]:at=ce[tt],Pt=!0):D.samples>0&&W.useMultisampledRTT(D)===!1?at=Mt.get(D).__webglMultisampledFramebuffer:Array.isArray(ce)?at=ce[_t]:at=ce,G.copy(D.viewport),k.copy(D.scissor),st=D.scissorTest}else G.copy(Ht).multiplyScalar(Q).floor(),k.copy(Jt).multiplyScalar(Q).floor(),st=he;if(_t!==0&&(at=Do),ct.bindFramebuffer(B.FRAMEBUFFER,at)&&vt&&ct.drawBuffers(D,at),ct.viewport(G),ct.scissor(k),ct.setScissorTest(st),Pt){const Ft=Mt.get(D.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ft.__webglTexture,_t)}else if(qt){const Ft=tt;for(let ee=0;ee<D.textures.length;ee++){const ce=Mt.get(D.textures[ee]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ee,ce.__webglTexture,_t,Ft)}}else if(D!==null&&_t!==0){const Ft=Mt.get(D.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ft.__webglTexture,_t)}w=-1},this.readRenderTargetPixels=function(D,tt,_t,vt,at,Pt,qt,Zt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Mt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&qt!==void 0&&(Ft=Ft[qt]),Ft){ct.bindFramebuffer(B.FRAMEBUFFER,Ft);try{const ee=D.textures[Zt],ce=ee.format,oe=ee.type;if(!ht.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=D.width-vt&&_t>=0&&_t<=D.height-at&&(D.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Zt),B.readPixels(tt,_t,vt,at,se.convert(ce),se.convert(oe),Pt))}finally{const ee=I!==null?Mt.get(I).__webglFramebuffer:null;ct.bindFramebuffer(B.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(D,tt,_t,vt,at,Pt,qt,Zt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Mt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&qt!==void 0&&(Ft=Ft[qt]),Ft)if(tt>=0&&tt<=D.width-vt&&_t>=0&&_t<=D.height-at){ct.bindFramebuffer(B.FRAMEBUFFER,Ft);const ee=D.textures[Zt],ce=ee.format,oe=ee.type;if(!ht.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ee),B.bufferData(B.PIXEL_PACK_BUFFER,Pt.byteLength,B.STREAM_READ),D.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Zt),B.readPixels(tt,_t,vt,at,se.convert(ce),se.convert(oe),0);const He=I!==null?Mt.get(I).__webglFramebuffer:null;ct.bindFramebuffer(B.FRAMEBUFFER,He);const $e=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await AT(B,$e,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ee),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Pt),B.deleteBuffer(Ee),B.deleteSync($e),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,tt=null,_t=0){const vt=Math.pow(2,-_t),at=Math.floor(D.image.width*vt),Pt=Math.floor(D.image.height*vt),qt=tt!==null?tt.x:0,Zt=tt!==null?tt.y:0;W.setTexture2D(D,0),B.copyTexSubImage2D(B.TEXTURE_2D,_t,0,0,qt,Zt,at,Pt),ct.unbindTexture()};const ws=B.createFramebuffer(),af=B.createFramebuffer();this.copyTextureToTexture=function(D,tt,_t=null,vt=null,at=0,Pt=null){Pt===null&&(at!==0?(zl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pt=at,at=0):Pt=0);let qt,Zt,Ft,ee,ce,oe,Ee,He,$e;const Ie=D.isCompressedTexture?D.mipmaps[Pt]:D.image;if(_t!==null)qt=_t.max.x-_t.min.x,Zt=_t.max.y-_t.min.y,Ft=_t.isBox3?_t.max.z-_t.min.z:1,ee=_t.min.x,ce=_t.min.y,oe=_t.isBox3?_t.min.z:0;else{const fn=Math.pow(2,-at);qt=Math.floor(Ie.width*fn),Zt=Math.floor(Ie.height*fn),D.isDataArrayTexture?Ft=Ie.depth:D.isData3DTexture?Ft=Math.floor(Ie.depth*fn):Ft=1,ee=0,ce=0,oe=0}vt!==null?(Ee=vt.x,He=vt.y,$e=vt.z):(Ee=0,He=0,$e=0);const Le=se.convert(tt.format),le=se.convert(tt.type);let Be;tt.isData3DTexture?(W.setTexture3D(tt,0),Be=B.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(W.setTexture2DArray(tt,0),Be=B.TEXTURE_2D_ARRAY):(W.setTexture2D(tt,0),Be=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,tt.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,tt.unpackAlignment);const xe=B.getParameter(B.UNPACK_ROW_LENGTH),xn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ii=B.getParameter(B.UNPACK_SKIP_PIXELS),Oe=B.getParameter(B.UNPACK_SKIP_ROWS),Ba=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ie.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ie.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ee),B.pixelStorei(B.UNPACK_SKIP_ROWS,ce),B.pixelStorei(B.UNPACK_SKIP_IMAGES,oe);const Ke=D.isDataArrayTexture||D.isData3DTexture,Vn=tt.isDataArrayTexture||tt.isData3DTexture;if(D.isDepthTexture){const fn=Mt.get(D),rn=Mt.get(tt),Bn=Mt.get(fn.__renderTarget),hr=Mt.get(rn.__renderTarget);ct.bindFramebuffer(B.READ_FRAMEBUFFER,Bn.__webglFramebuffer),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,hr.__webglFramebuffer);for(let ji=0;ji<Ft;ji++)Ke&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mt.get(D).__webglTexture,at,oe+ji),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mt.get(tt).__webglTexture,Pt,$e+ji)),B.blitFramebuffer(ee,ce,qt,Zt,Ee,He,qt,Zt,B.DEPTH_BUFFER_BIT,B.NEAREST);ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(at!==0||D.isRenderTargetTexture||Mt.has(D)){const fn=Mt.get(D),rn=Mt.get(tt);ct.bindFramebuffer(B.READ_FRAMEBUFFER,ws),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,af);for(let Bn=0;Bn<Ft;Bn++)Ke?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fn.__webglTexture,at,oe+Bn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fn.__webglTexture,at),Vn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rn.__webglTexture,Pt,$e+Bn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rn.__webglTexture,Pt),at!==0?B.blitFramebuffer(ee,ce,qt,Zt,Ee,He,qt,Zt,B.COLOR_BUFFER_BIT,B.NEAREST):Vn?B.copyTexSubImage3D(Be,Pt,Ee,He,$e+Bn,ee,ce,qt,Zt):B.copyTexSubImage2D(Be,Pt,Ee,He,ee,ce,qt,Zt);ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Vn?D.isDataTexture||D.isData3DTexture?B.texSubImage3D(Be,Pt,Ee,He,$e,qt,Zt,Ft,Le,le,Ie.data):tt.isCompressedArrayTexture?B.compressedTexSubImage3D(Be,Pt,Ee,He,$e,qt,Zt,Ft,Le,Ie.data):B.texSubImage3D(Be,Pt,Ee,He,$e,qt,Zt,Ft,Le,le,Ie):D.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Pt,Ee,He,qt,Zt,Le,le,Ie.data):D.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Pt,Ee,He,Ie.width,Ie.height,Le,Ie.data):B.texSubImage2D(B.TEXTURE_2D,Pt,Ee,He,qt,Zt,Le,le,Ie);B.pixelStorei(B.UNPACK_ROW_LENGTH,xe),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ii),B.pixelStorei(B.UNPACK_SKIP_ROWS,Oe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ba),Pt===0&&tt.generateMipmaps&&B.generateMipmap(Be),ct.unbindTexture()},this.initRenderTarget=function(D){Mt.get(D).__webglFramebuffer===void 0&&W.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?W.setTextureCube(D,0):D.isData3DTexture?W.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?W.setTexture2DArray(D,0):W.setTexture2D(D,0),ct.unbindTexture()},this.resetState=function(){P=0,O=0,I=null,ct.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),i.unpackColorSpace=ze._getUnpackColorSpace()}}const hx={type:"change"},Pm={type:"start"},mS={type:"end"},Iu=new Tm,dx=new Ua,Aw=Math.cos(70*TT.DEG2RAD),Mn=new Z,ti=2*Math.PI,We={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_p=1e-6;class Rw extends Vb{constructor(t,i=null){super(t,i),this.state=We.NONE,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_o.ROTATE,MIDDLE:_o.DOLLY,RIGHT:_o.PAN},this.touches={ONE:ho.ROTATE,TWO:ho.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new Ts,this._lastTargetPosition=new Z,this._quat=new Ts().setFromUnitVectors(t.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hy,this._sphericalDelta=new Hy,this._scale=1,this._panOffset=new Z,this._rotateStart=new It,this._rotateEnd=new It,this._rotateDelta=new It,this._panStart=new It,this._panEnd=new It,this._panDelta=new It,this._dollyStart=new It,this._dollyEnd=new It,this._dollyDelta=new It,this._dollyDirection=new Z,this._mouse=new It,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ww.bind(this),this._onPointerDown=Cw.bind(this),this._onPointerUp=Dw.bind(this),this._onContextMenu=Iw.bind(this),this._onMouseWheel=Lw.bind(this),this._onKeyDown=Ow.bind(this),this._onTouchStart=Pw.bind(this),this._onTouchMove=zw.bind(this),this._onMouseDown=Nw.bind(this),this._onMouseMove=Uw.bind(this),this._interceptControlDown=Bw.bind(this),this._interceptControlUp=Fw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(hx),this.update(),this.state=We.NONE}update(t=null){const i=this.object.position;Mn.copy(i).sub(this.target),Mn.applyQuaternion(this._quat),this._spherical.setFromVector3(Mn),this.autoRotate&&this.state===We.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ti:s>Math.PI&&(s-=ti),l<-Math.PI?l+=ti:l>Math.PI&&(l-=ti),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=h!=this._spherical.radius}if(Mn.setFromSpherical(this._spherical),Mn.applyQuaternion(this._quatInverse),i.copy(this.target).add(Mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=Mn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const d=new Z(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const m=new Z(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),h=Mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Iu.origin.copy(this.object.position),Iu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Iu.direction))<Aw?this.object.lookAt(this.target):(dx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Iu.intersectPlane(dx,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>_p||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_p||this._lastTargetPosition.distanceToSquared(this.target)>_p?(this.dispatchEvent(hx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ti/60*this.autoRotateSpeed*t:ti/60/60*this.autoRotateSpeed}_getZoomScale(t){const i=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,i){Mn.setFromMatrixColumn(i,0),Mn.multiplyScalar(-t),this._panOffset.add(Mn)}_panUp(t,i){this.screenSpacePanning===!0?Mn.setFromMatrixColumn(i,1):(Mn.setFromMatrixColumn(i,0),Mn.crossVectors(this.object.up,Mn)),Mn.multiplyScalar(t),this._panOffset.add(Mn)}_pan(t,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;Mn.copy(l).sub(this.target);let c=Mn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*c/s.clientHeight,this.object.matrix),this._panUp(2*i*c/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=t-s.left,c=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/i.clientHeight),this._rotateUp(ti*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let i=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),l=.5*(t.pageX+s.x),c=.5*(t.pageY+s.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/i.clientHeight),this._rotateUp(ti*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(t.pageX+i.x)*.5,d=(t.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(t){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId)return!0;return!1}_trackPointer(t){let i=this._pointerPositions[t.pointerId];i===void 0&&(i=new It,this._pointerPositions[t.pointerId]=i),i.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const i=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(t){const i=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function Cw(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function ww(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function Dw(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mS),this.state=We.NONE;break;case 1:const t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y});break}}function Nw(r){let t;switch(r.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _o.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=We.DOLLY;break;case _o.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=We.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=We.ROTATE}break;case _o.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=We.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=We.PAN}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(Pm)}function Uw(r){switch(this.state){case We.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case We.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case We.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function Lw(r){this.enabled===!1||this.enableZoom===!1||this.state!==We.NONE||(r.preventDefault(),this.dispatchEvent(Pm),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(mS))}function Ow(r){this.enabled!==!1&&this._handleKeyDown(r)}function Pw(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case ho.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=We.TOUCH_ROTATE;break;case ho.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=We.TOUCH_PAN;break;default:this.state=We.NONE}break;case 2:switch(this.touches.TWO){case ho.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=We.TOUCH_DOLLY_PAN;break;case ho.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=We.TOUCH_DOLLY_ROTATE;break;default:this.state=We.NONE}break;default:this.state=We.NONE}this.state!==We.NONE&&this.dispatchEvent(Pm)}function zw(r){switch(this._trackPointer(r),this.state){case We.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case We.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case We.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case We.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=We.NONE}}function Iw(r){this.enabled!==!1&&r.preventDefault()}function Bw(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Fw(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Hw(r,t=!1){const i=r[0].index!==null,s=new Set(Object.keys(r[0].attributes)),l=new Set(Object.keys(r[0].morphAttributes)),c={},h={},d=r[0].morphTargetsRelative,p=new Di;let m=0;for(let _=0;_<r.length;++_){const g=r[_];let y=0;if(i!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const S in g.attributes){if(!s.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;c[S]===void 0&&(c[S]=[]),c[S].push(g.attributes[S]),y++}if(y!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". Make sure all geometries have the same number of attributes."),null;if(d!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const S in g.morphAttributes){if(!l.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+".  .morphAttributes must be consistent throughout all geometries."),null;h[S]===void 0&&(h[S]=[]),h[S].push(g.morphAttributes[S])}if(t){let S;if(i)S=g.index.count;else if(g.attributes.position!==void 0)S=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". The geometry must have either an index or a position attribute"),null;p.addGroup(m,S,_),m+=S}}if(i){let _=0;const g=[];for(let y=0;y<r.length;++y){const S=r[y].index;for(let E=0;E<S.count;++E)g.push(S.getX(E)+_);_+=r[y].attributes.position.count}p.setIndex(g)}for(const _ in c){const g=px(c[_]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+_+" attribute."),null;p.setAttribute(_,g)}for(const _ in h){const g=h[_][0].length;if(g===0)break;p.morphAttributes=p.morphAttributes||{},p.morphAttributes[_]=[];for(let y=0;y<g;++y){const S=[];for(let R=0;R<h[_].length;++R)S.push(h[_][R][y]);const E=px(S);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+_+" morphAttribute."),null;p.morphAttributes[_].push(E)}}return p}function px(r){let t,i,s,l=-1,c=0;for(let m=0;m<r.length;++m){const _=r[m];if(t===void 0&&(t=_.array.constructor),t!==_.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=_.itemSize),i!==_.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=_.normalized),s!==_.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(l===-1&&(l=_.gpuType),l!==_.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;c+=_.count*i}const h=new t(c),d=new ki(h,i,s);let p=0;for(let m=0;m<r.length;++m){const _=r[m];if(_.isInterleavedBufferAttribute){const g=p/i;for(let y=0,S=_.count;y<S;y++)for(let E=0;E<i;E++){const R=_.getComponent(y,E);d.setComponent(y+g,E,R)}}else h.set(_.array,p);p+=_.count*i}return l!==void 0&&(d.gpuType=l),d}const za={grass:["#8cae68","#91b06e","#9ab777","#95b274"],road:"#45565d",walk:"#c3c6b4",window:"#497b85",trunk:"#886750",leaves:["#4e7958","#679a65","#87ac6a"]},Ci=r=>{const t=Math.sin(r*127.1+311.7)*43758.5453;return t-Math.floor(t)},Gw=new Pa(1,1,1),Na=new Cm(1,1,1,8),Qu=new Lm(1,0),kl=new iS;kl.moveTo(-.5,0);kl.lineTo(.5,0);kl.lineTo(0,.5);kl.closePath();const Ju=new Um(kl,{depth:1,bevelEnabled:!1});Ju.translate(0,0,-.5);Ju.setIndex(Array.from({length:Ju.attributes.position.count},(r,t)=>t));const mx=new en,Vw=new Ts,kw=new Xi,Xw=new Z,jw=new Z;class gx{constructor(){Gv(this,"items",new Map)}add(t,i,s,l,c,h,d,p,m=0,_=!1,g=0){const y=i+(_?"!":"");let S=this.items.get(y);S||(S={geo:[],color:i,light:_},this.items.set(y,S)),mx.compose(Xw.set(s,l,c),Vw.setFromEuler(kw.set(0,m,g)),jw.set(h,d,p));const E=t.clone();E.applyMatrix4(mx),S.geo.push(E)}cube(t,i,s,l,c,h,d,p=0,m=!1){this.add(Gw,t,i,s,l,c,h,d,p,m)}tree(t,i,s=1,l=0){this.add(Na,za.trunk,t,.2*s,i,.045*s,.4*s,.045*s),this.add(Qu,za.leaves[l%3],t,.48*s,i,.21*s,.29*s,.21*s,l),this.add(Qu,za.leaves[(l+1)%3],t+.11*s,.43*s,i+.02*s,.16*s,.18*s,.16*s,l)}finish(t){const i=new xs;for(const s of this.items.values()){const l=Hw(s.geo);s.geo.forEach(d=>d.dispose());const c=new ju({color:s.color,roughness:.85,emissive:s.light?"#ffbc62":"#000000",emissiveIntensity:s.light&&t?1.5:0}),h=new _n(l,c);h.castShadow=!s.light,h.receiveShadow=!0,h.userData.lit=s.light,i.add(h)}return i}}function vp(r){r.traverse(t=>{t instanceof _n&&(t.geometry.dispose(),t.material.dispose())})}function qw(r,t,i,s,l){r.cube(za.walk,t,.045,i,.99,.09,.99),r.cube(za.road,t,.099,i,.74,.024,.74);const c=[[-1,0],[1,0],[0,-1],[0,1]];for(const[h,d]of c){const p=s%vn+h,m=Math.floor(s/vn)+d;p<0||p>=vn||m<0||m>=vn||l[m*vn+p]!=="road"||(r.cube(za.road,t+h*.4,.099,i+d*.4,h?.2:.74,.024,d?.2:.74),go(s).filter(_=>l[_]==="road").length<=2&&r.cube("#e8dba9",t+h*.33,.115,i+d*.33,h?.23:.025,.008,d?.23:.025))}s%3===0&&(r.add(Na,"#405457",t-.42,.29,i-.42,.018,.38,.018),r.cube("#405457",t-.35,.49,i-.42,.16,.034,.035),r.cube("#ffdc98",t-.3,.465,i-.42,.07,.025,.055,0,!0))}function _x(r,t,i,s,l,c,h,d,p){for(let m=0;m<h;m++)for(let _=-1;_<=1;_++){const g=p&&(d+m*5+_+12)%3!==0,y=g?"#e7c78e":za.window;for(const S of[-1,1])r.cube(y,t+_*l*.28,s+m*.19,i+S*(c/2+.009),l*.15,.095,.018,0,g),r.cube(y,t+S*(l/2+.009),s+m*.19,i+_*c*.28,.018,.095,c*.15,0,g)}}function Yw(r,t,i,s,l,c,h){if(t==="empty"){Ci(l+91)>.82?r.tree(i+.23,s-.23,.65+Ci(l)*.35,l):Ci(l+42)>.84&&r.add(Qu,"#9d9f86",i+.15,.07,s-.13,.09,.06,.12);return}if(t==="road"){qw(r,i,s,l,c);return}if(t==="park"){r.cube("#7da36e",i,.065,s,.94,.09,.94),r.cube("#d7c9a5",i,.12,s,.13,.018,.92),r.cube("#d7c9a5",i,.12,s,.92,.018,.13);for(const[d,p]of[[-.27,-.27],[.27,.27],[-.27,.27],[.27,-.27]])r.tree(i+d,s+p,.82,l+Math.round((d+p)*10)+10);r.add(Na,"#a8c3ba",i,.145,s,.16,.08,.16),r.add(Na,"#54aebc",i,.19,s,.12,.022,.12),r.cube("#e4d4ad",i+.24,.15,s-.11,.25,.06,.07);return}if(r.cube(za.walk,i,.065,s,.9,.09,.9),t==="home"){const d=.43+Ci(l)*.45,p=.6,m=.56,_=["#e7d6b5","#e2b69e","#c9d6bf","#f1e3c8"][l%4],g=["#b36e51","#4d7776","#845e50","#708a80"][l%4];r.cube(_,i,.11+d/2,s,p,d,m),r.add(Ju,g,i,.11+d,s,p+.1,.43,m+.13),r.cube(g,i,.11+d,s,p+.12,.04,m+.14),r.cube("#9b8772",i+.17,d+.3,s-.12,.08,.22,.09),_x(r,i,s,.28,p,m,Math.max(1,Math.floor((d-.15)/.19)),l,h),r.cube("#59665c",i,.22,s+m/2+.017,.13,.22,.025),r.cube("#b49d80",i,.115,s+.42,.15,.03,.2),r.tree(i-.36,s+.32,.56,l),r.cube("#a6a58c",i+.25,.12,s-.36,.2,.04,.11)}else if(t==="shop"){const d=.75+Ci(l)*1.05,p=.69,m=.67,_=["#8fafb4","#c4d4ca","#b7c7d3"][l%3];r.cube(_,i,d/2+.1,s,p,d,m),r.cube("#6c8587",i,d+.13,s,p+.05,.075,m+.05),r.cube("#718b8d",i-.13,d+.23,s-.1,.22,.15,.24),_x(r,i,s,.39,p,m,Math.max(1,Math.floor((d-.25)/.19)),l,h),r.cube("#38666e",i,.24,s+m/2+.012,.52,.22,.025),r.cube("#d6b36d",i,.38,s+m/2+.05,.62,.065,.14),r.cube("#eae1bf",i,.43,s+m/2+.09,.37,.05,.015,0,h)}else if(t==="factory"){r.cube("#b59d83",i-.05,.1+.48/2,s,.73,.48,.69),r.cube("#6d7471",i-.05,.64,s,.78,.11,.75);for(let p=0;p<3;p++)r.cube("#8b9a93",i-.27+p*.22,.72,s,.15,.1,.58);for(let p=0;p<2;p++)r.add(Na,"#a87558",i+.24-p*.22,.82,s-.26,.075,1.25-p*.25,.075),r.add(Na,"#ddd1b7",i+.24-p*.22,1.17-p*.12,s-.26,.08,.08,.08),r.add(Na,"#625d58",i+.24-p*.22,1.45-p*.12,s-.26,.087,.09,.087);r.cube("#656f70",i-.08,.25,s+.357,.34,.24,.035),r.cube("#e4c597",i+.24,.29,s+.357,.12,.09,.025,0,h)}else if(t==="power"){r.cube("#c4c0a7",i,.23,s,.65,.25,.65),r.cube("#546d76",i,.4,s,.73,.1,.73);for(const d of[-.23,.23])r.add(Na,"#d4c8a7",i+d,.53,s-.17,.08,.45,.08),r.add(Na,"#536f78",i+d,.78,s-.17,.11,.08,.11);r.cube("#769eb0",i,.43,s+.16,.52,.055,.28);for(let d=-2;d<=2;d++)r.cube("#c4d8dc",i+d*.095,.465,s+.16,.013,.009,.26);r.cube("#f4c963",i,.23,s+.338,.18,.17,.02,0,h)}}const vs=r=>[r%vn-9.5,Math.floor(r/vn)-9.5];function Ww(r){const t=Ue.useRef(null),i=Ue.useRef(null),s=Ue.useRef(r);return s.current=r,Ue.useEffect(()=>{const l=t.current;let c;try{c=new bw({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{l.textContent="WebGL недоступен. Включите аппаратное ускорение браузера.";return}c.setPixelRatio(Math.min(devicePixelRatio,1.65)),c.shadowMap.enabled=!0,c.shadowMap.type=wx,c.toneMapping=Nx,c.toneMappingExposure=1,l.appendChild(c.domElement),c.domElement.setAttribute("aria-label","Интерактивная карта города"),c.domElement.tabIndex=0;const h=new QT,d=new wi(35,1,.1,150);d.position.set(22,24,26);const p=new Rw(d,c.domElement);p.enableDamping=!0,p.dampingFactor=.09,p.target.set(0,0,0),p.minDistance=13,p.maxDistance=63,p.maxPolarAngle=Math.PI*.47,p.update();const m=new zb("#f7f0d6","#44665e",2);h.add(m);const _=new Fb("#fff1d8",3);_.position.set(-14,25,10),_.castShadow=!0,_.shadow.mapSize.set(2048,2048),Object.assign(_.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:65}),_.shadow.bias=-35e-5,_.shadow.normalBias=.025,h.add(_);const g=new _n(new Ao(160,160),new ju({color:"#638f98",roughness:.65,metalness:.12}));g.rotation.x=-Math.PI/2,g.position.y=-.67,g.receiveShadow=!0,h.add(g);const y=new gx;y.cube("#9c9d83",0,-.45,0,20.4,.43,20.4),y.cube("#d9c4a0",0,-.2,0,20.34,.18,20.34),y.cube("#9bb17a",0,-.06,0,20.05,.16,20.05);for(let j=0;j<400;j++){const[ht,ct]=vs(j);y.cube(za.grass[Math.floor(Ci(j)*4)],ht,.013,ct,.993,.035,.993)}for(let j=0;j<112;j++){const ht=Ci(j+800)*Math.PI*2,ct=15+Ci(j+600)*18,pt=Math.cos(ht)*ct,Mt=Math.sin(ht)*ct;Math.abs(pt)<10.8&&Math.abs(Mt)<10.8||y.cube("#9fc3bd",pt,-.635,Mt,1+Ci(j)*2,.015,.018,ht)}for(let j=0;j<22;j++){const ht=j%4,ct=-9.8+Math.floor(j/4)*3.8,pt=ht===0?-10.2:ht===1?10.2:ct,Mt=ht===2?-10.2:ht===3?10.2:ct;y.add(Qu,"#aaa58e",pt,-.26,Mt,.23,.24,.18,j)}const S=y.finish(!1);h.add(S);let E=null,R=null,M=null,x="",L=!1,N=0;const A=new _n(new Pa(.98,.045,.98),new ar({color:"#ffdc83",transparent:!0,opacity:.35,depthWrite:!1}));A.position.y=.145,h.add(A);const F=new _n(new Ku(.37,.46,4,1,Math.PI/4),new ar({color:"#ffffff",side:pi,transparent:!0,opacity:.7,depthTest:!1}));F.rotation.x=-Math.PI/2,F.position.y=.15,F.visible=!1,h.add(F);const P=new xs;h.add(P);let O=[],I=[];const w=new _n(new Ku(.3,.45,4,1,Math.PI/4),new ar({color:"#ffdb88",side:pi,transparent:!0,opacity:0,depthWrite:!1}));w.rotation.x=-Math.PI/2,h.add(w);function C(j){if(M!==j.city.tiles){if(M)for(let W=0;W<400;W++)M[W]!==j.city.tiles[W]&&j.city.tiles[W]!=="empty"&&I.push({i:W,age:0});E&&(h.remove(E),vp(E));const pt=new gx;j.city.tiles.forEach((W,Nt)=>{const[Wt,U]=vs(Nt);Yw(pt,W,Wt,U,Nt,j.city.tiles,j.metrics.powered[Nt])}),E=pt.finish(j.night),h.add(E);for(const W of[...P.children])P.remove(W),vp(W);O=[];const Mt=j.city.tiles.map((W,Nt)=>W==="road"?Nt:-1).filter(W=>W>=0&&go(W).some(Nt=>j.city.tiles[Nt]==="road"));for(let W=0;W<Math.min(18,Math.ceil(Mt.length/4));W++){const Nt=Mt[Math.floor(Ci(W+51)*Mt.length)],Wt=go(Nt).find(Ct=>j.city.tiles[Ct]==="road"),U=new xs,T=new ju({color:["#e3bd68","#e2e9dc","#bc695e","#5a8ba5"][W%4]}),et=new _n(new Pa(.15,.095,.27),T);et.position.y=.09,et.castShadow=!0,U.add(et);const gt=new _n(new Pa(.12,.07,.14),new ju({color:"#294b58"}));gt.position.set(0,.16,-.025),U.add(gt),P.add(U),O.push({obj:U,from:Nt,to:Wt,progress:Ci(W+8),seed:W})}M=j.city.tiles,x=""}if(x!==j.layer){if(R&&(h.remove(R),vp(R)),R=new xs,j.layer!=="normal"){const pt=new Ao(.94,.94),Mt=new ar({color:j.layer==="power"?"#59d6d0":"#91dc89",transparent:!0,opacity:.32,side:pi,depthWrite:!1}),W=new ar({color:"#ed765a",transparent:!0,opacity:.55,side:pi,depthWrite:!1});j.city.tiles.forEach((Nt,Wt)=>{if(Nt==="empty")return;const U=j.layer==="power"?j.metrics.powered[Wt]:j.metrics.road[Wt],T=new _n(pt.clone(),(U?Mt:W).clone()),[et,gt]=vs(Wt);T.rotation.x=-Math.PI/2,T.position.set(et,.135,gt),R.add(T)}),pt.dispose(),Mt.dispose(),W.dispose()}h.add(R),x=j.layer}(L!==j.night||!h.fog)&&(h.background=new Ne(j.night?"#122e40":"#93bfc0"),h.fog=new Am(j.night?"#122e40":"#93bfc0",.009),m.intensity=j.night?.72:1.35,m.color.set(j.night?"#8eafee":"#f7f0d6"),_.intensity=j.night?.55:2.45,_.color.set(j.night?"#8da9e8":"#fff1d8"),g.material.color.set(j.night?"#254d65":"#4e8391"),E==null||E.traverse(pt=>{pt instanceof _n&&pt.userData.lit&&(pt.material.emissiveIntensity=j.night?1.65:0)}),L=j.night);const[ht,ct]=vs(j.selected);A.position.set(ht,.145,ct),A.visible=j.selected>=0,j.view!==N&&(d.position.set(22,24,26),p.target.set(0,0,0),p.update(),N=j.view)}i.current={update:C},C(s.current);const G=new Ua(new Z(0,1,0),0),k=new Gb,st=new It,ft=new Z;function nt(j){const ht=c.domElement.getBoundingClientRect();if(st.set((j.clientX-ht.left)/ht.width*2-1,-(j.clientY-ht.top)/ht.height*2+1),k.setFromCamera(st,d),!k.ray.intersectPlane(G,ft))return-1;const ct=Math.floor(ft.x+10),pt=Math.floor(ft.z+10);return ct>=0&&ct<20&&pt>=0&&pt<20?pt*20+ct:-1}let X={x:0,y:0},ot=0,Q=!1,mt=210;const Tt=j=>{if(F.visible=j>=0,j>=0){const[ht,ct]=vs(j);F.position.set(ht,.17,ct)}s.current.onHover(j)},Ht=j=>{ot===0?(X={x:j.clientX,y:j.clientY},Q=!1):Q=!0,ot++},Jt=j=>{if(ot===1&&!Q&&j.button===0&&Math.hypot(j.clientX-X.x,j.clientY-X.y)<7){const ht=nt(j);ht>=0&&(mt=ht,s.current.onPick(ht))}ot=Math.max(0,ot-1)},he=j=>{ot>0&&Math.hypot(j.clientX-X.x,j.clientY-X.y)>=7&&(Q=!0),j.pointerType!=="touch"&&Tt(nt(j))},V=()=>{Tt(-1)},yt=()=>{ot=0,Q=!0},it=j=>{const ht=j.key==="ArrowLeft"?-1:j.key==="ArrowRight"?1:0,ct=j.key==="ArrowUp"?-1:j.key==="ArrowDown"?1:0;(ht||ct)&&(j.preventDefault(),mt=Math.max(0,Math.min(19,Math.floor(mt/20)+ct))*20+Math.max(0,Math.min(19,mt%20+ht)),Tt(mt)),j.key==="Enter"&&(j.preventDefault(),s.current.onPick(mt))},lt=c.domElement;lt.addEventListener("pointerdown",Ht),lt.addEventListener("pointerup",Jt),lt.addEventListener("pointermove",he),lt.addEventListener("pointerleave",V),lt.addEventListener("pointercancel",yt),lt.addEventListener("keydown",it);const wt=()=>{const j=l.clientWidth,ht=l.clientHeight;!j||!ht||(c.setSize(j,ht,!1),d.aspect=j/ht,d.fov=Math.max(35,Math.min(72,35*1.05/Math.max(.45,d.aspect))),d.updateProjectionMatrix())},Ot=new ResizeObserver(wt);Ot.observe(l),wt();let Dt=0,Rt=performance.now(),Vt=Rt,B=0;const bt=j=>{const ht=Math.min(.05,(j-Rt)/1e3);Rt=j,p.update();const ct=s.current;for(const pt of O){if(ct.speed>0&&(pt.progress+=ht*.46*Math.min(2,ct.speed)),pt.progress>=1){const T=go(pt.to).filter(gt=>ct.city.tiles[gt]==="road"&&gt!==pt.from),et=T.length?T[Math.floor(Ci(pt.seed++)*T.length)]:pt.from;pt.from=pt.to,pt.to=et,pt.progress%=1}const[Mt,W]=vs(pt.from),[Nt,Wt]=vs(pt.to),U=new It(Nt-Mt,Wt-W);pt.obj.position.set(Mt+(Nt-Mt)*pt.progress-U.y*.15,.13,W+(Wt-W)*pt.progress+U.x*.15),pt.obj.rotation.y=Math.atan2(U.x,U.y)}if(I.length){const pt=I[0];pt.age+=ht;const[Mt,W]=vs(pt.i);w.position.set(Mt,.22,W),w.scale.setScalar(.7+pt.age*1.2),w.material.opacity=Math.max(0,1-pt.age*1.7),pt.age>.62&&I.shift()}else w.material.opacity=0;c.render(h,d),B++,j-Vt>=1e3&&(l.dataset.fps=String(Math.round(B*1e3/(j-Vt))),l.dataset.drawcalls=String(c.info.render.calls),B=0,Vt=j),Dt=requestAnimationFrame(bt)};return Dt=requestAnimationFrame(bt),()=>{cancelAnimationFrame(Dt),Ot.disconnect(),p.dispose(),h.traverse(j=>{j instanceof _n&&(j.geometry.dispose(),j.material.dispose())}),c.dispose(),lt.remove(),i.current=null}},[]),Ue.useEffect(()=>{var l;(l=i.current)==null||l.update(r)},[r]),H.jsx("div",{className:"scene","data-testid":"scene",ref:t})}const vx={home:yE,shop:wE,factory:_E,road:Ex,park:NE,power:Fu,empty:Tx},Zw=["road","home","shop","factory","park","power"],Rl=r=>new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}).format(r)+" ₽",Bu=r=>new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}).format(r),yx="mini-city-v2-slot";function xx(){try{if(location.hash.startsWith("#city="))return{city:Rx(location.hash.slice(6)),error:"",shared:!0}}catch{return{city:xp(),error:"Ссылка повреждена. Открыт демонстрационный город.",shared:!1}}return{city:xp(),error:"",shared:!1}}function Sx({data:r,color:t}){var d,p;const[i,s]=[Math.min(...r),Math.max(...r)],l=r.length>1?r:[r[0]||0,r[0]||0],c=l.map((m,_)=>[_/(l.length-1)*220,39-(m-i)/Math.max(1,s-i)*32]),h=c.map(([m,_],g)=>(g?"L":"M")+m.toFixed(1)+" "+_.toFixed(1)).join(" ");return H.jsxs("svg",{viewBox:"0 0 220 44","aria-hidden":"true",preserveAspectRatio:"none",children:[H.jsx("path",{d:h+" L220 44 L0 44 Z",fill:t,opacity:".11"}),H.jsx("path",{d:h,stroke:t,fill:"none",strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round",vectorEffect:"non-scaling-stroke"}),H.jsx("circle",{cx:(d=c.at(-1))==null?void 0:d[0],cy:(p=c.at(-1))==null?void 0:p[1],r:"2.8",fill:t})]})}function Kw(){const r=Ue.useRef(xx()).current,[t,i]=Ue.useState(r.city),[s,l]=Ue.useState("inspect"),[c,h]=Ue.useState(-1),[d,p]=Ue.useState(-1),[m,_]=Ue.useState(0),[g,y]=Ue.useState(null),[S,E]=Ue.useState(0),[R,M]=Ue.useState("normal"),[x,L]=Ue.useState([]),[N,A]=Ue.useState(r.error||(r.shared?"Открыта независимая копия города":"Добро пожаловать в Северную бухту!")),[F,P]=Ue.useState(!!r.error),[O,I]=Ue.useState(null),[w,C]=Ue.useState(""),[G,k]=Ue.useState(!1),[st,ft]=Ue.useState(null),[nt,X]=Ue.useState(""),[ot,Q]=Ue.useState(!0),mt=Ue.useMemo(()=>yp(t),[t]),Tt=g??(t.hour%24<6||t.hour%24>=19),Ht=Ue.useRef(t);Ht.current=t,Ue.useEffect(()=>{if(!m)return;const W=setInterval(()=>i(Nt=>OE(Nt)),1600/m);return()=>clearInterval(W)},[m]),Ue.useEffect(()=>{if(!N)return;const W=setTimeout(()=>A(""),4200);return()=>clearTimeout(W)},[N]),Ue.useEffect(()=>{const W=()=>{if(!location.hash.startsWith("#city="))return;const Wt=xx();i(Wt.city),L([]),h(-1),_(0),y(null),l("inspect"),I(null),P(!!Wt.error),A(Wt.error||"Открыта независимая копия города")},Nt=Wt=>{Wt.key==="Escape"&&(l("inspect"),I(null),ft(null))};return window.addEventListener("hashchange",W),window.addEventListener("keydown",Nt),()=>{window.removeEventListener("hashchange",W),window.removeEventListener("keydown",Nt)}},[]);const Jt=(W,Nt=!1)=>{P(Nt),A(W)},he=W=>{if(W<0||W>=400||(h(W),X(W%20+1+", "+(Math.floor(W/20)+1)),s==="inspect"))return;const Nt=PE(Ht.current,W,s);if(Nt.error){Jt(Nt.error,!0);return}i(Nt.city),Nt.undo&&L(Wt=>[...Wt.slice(-29),Nt.undo]),Jt(s==="empty"?"Объект снесён":ia[s].name+" — построено")};function V(){const W=x.at(-1);W&&(i(Nt=>zE(Nt,W)),L(Nt=>Nt.slice(0,-1)),Jt("Последнее строительство отменено"))}function yt(){try{localStorage.setItem(yx,Ax(Ht.current)),Jt("Город сохранён на этом устройстве")}catch{Jt("Не удалось сохранить город",!0)}}function it(){try{const W=localStorage.getItem(yx);if(!W){Jt("Сохранённых городов пока нет",!0);return}i(Rx(W)),L([]),h(-1),_(0),y(null),Jt("Город загружен")}catch{Jt("Не удалось прочитать сохранение",!0)}}function lt(W){i(W?xp():bx()),h(-1),L([]),_(0),y(null),l("inspect"),I(null),location.hash&&window.history.replaceState(null,"",location.pathname+location.search),Jt(W?"Демонстрационный город загружен":"Новый город создан")}function wt(){C(IE(Ht.current,location.href)),k(!1),I("share")}async function Ot(){try{await navigator.clipboard.writeText(w),k(!0)}catch{const W=document.querySelector("#share-url");W==null||W.focus(),W==null||W.select(),document.execCommand("copy")?k(!0):Jt("Выделите и скопируйте ссылку вручную",!0)}}const Dt=mt.unconnected+mt.unpowered,Rt=c>=0?t.tiles[c]:null,Vt=Rt?ia[Rt]:null,B=Rt?vx[Rt]:ny,bt=d>=0?d:c,j=Math.floor(t.hour/24)+1,ht=String(t.hour%24).padStart(2,"0")+":00",ct=mt.income-mt.expense,pt=t.history.length?t.history:[{hour:t.hour,budget:t.budget,population:t.population,happiness:mt.happiness}],Mt=[{label:"Казна",value:Rl(t.budget),Icon:ry,sub:(ct>=0?"+":"")+Rl(ct)+"/ч",tone:ct>=0?"good":"bad"},{label:"Население",value:Bu(t.population),Icon:LE,sub:"из "+Bu(mt.capacity),tone:""},{label:"Рабочие места",value:Bu(mt.jobs),Icon:hE,sub:t.population?Math.min(100,Math.round(mt.jobs/(t.population*.52)*100))+"% занятости":"—",tone:""},{label:"Электричество",value:mt.served+" / "+mt.generation,Icon:Fu,sub:"нужно "+mt.demand+" ед.",tone:mt.served>=mt.demand?"good":"bad"},{label:"Счастье",value:mt.happiness+"%",Icon:CE,sub:mt.happiness>=70?"Комфортно":"Требует внимания",tone:mt.happiness>=70?"good":"bad"}];return H.jsxs("div",{className:"app "+(Tt?"night":"day"),children:[H.jsxs("header",{className:"topbar",children:[H.jsxs("div",{className:"brand",children:[H.jsx("span",{className:"brand-mark",children:H.jsx(Pd,{size:22,strokeWidth:2.3})}),H.jsxs("div",{children:[H.jsxs("div",{className:"brand-main",children:["MINI CITY ",H.jsx("span",{children:"SIMULATOR"})]}),H.jsxs("div",{className:"brand-sub",children:["СЕВЕРНАЯ БУХТА ",H.jsx("i",{})," ПЕСОЧНИЦА"]})]})]}),H.jsxs("div",{className:"top-meta",children:[H.jsxs("span",{className:"date",children:[H.jsx(pE,{size:15}),H.jsxs("span",{children:["День ",j," ",H.jsx("b",{children:ht})]})]}),H.jsx("button",{className:"icon-btn sunlight",title:Tt?"Дневной режим":"Ночной режим","aria-label":Tt?"Дневной режим":"Ночной режим",onClick:()=>y(!Tt),children:Tt?H.jsx(EE,{size:19}):H.jsx(DE,{size:19})})]}),H.jsxs("div",{className:"actions",children:[H.jsx("button",{className:"icon-btn",title:"Новый город","aria-label":"Новый город",onClick:()=>I("new"),children:H.jsx(iy,{size:19})}),H.jsx("button",{className:"icon-btn",title:"Сохранить","aria-label":"Сохранить",onClick:yt,children:H.jsx(RE,{size:19})}),H.jsx("button",{className:"icon-btn",title:"Загрузить","aria-label":"Загрузить",onClick:it,children:H.jsx(vE,{size:19})}),H.jsxs("button",{className:"share-btn","aria-label":"Поделиться",onClick:wt,children:[H.jsx(ay,{size:16}),H.jsx("span",{children:"Поделиться"})]})]})]}),H.jsx("section",{className:"metrics","aria-label":"Показатели города",children:Mt.map(({label:W,value:Nt,Icon:Wt,sub:U,tone:T})=>H.jsxs("div",{className:"metric",children:[H.jsx("span",{className:"metric-icon "+(T==="good"?"green":W==="Электричество"?"amber":""),children:H.jsx(Wt,{size:18})}),H.jsxs("div",{className:"metric-text",children:[H.jsx("span",{children:W}),H.jsx("strong",{"data-testid":"metric-"+W,children:Nt}),H.jsx("small",{className:T,children:U})]})]},W))}),H.jsxs("main",{className:"workspace",children:[H.jsx("div",{className:"map-container",children:H.jsx(Ww,{city:t,metrics:mt,night:Tt,selected:c,onPick:he,onHover:p,layer:R,view:S,speed:m})}),H.jsxs("div",{className:"map-top",children:[H.jsxs("div",{className:"map-title",children:[H.jsxs("span",{className:"eyebrow",children:[H.jsx("span",{className:"live-dot"})," ИГРОВАЯ КАРТА"]}),H.jsx("strong",{children:"Северная бухта"}),H.jsxs("span",{children:["20 × 20 · ",400-mt.counts.empty," / 400 клеток освоено"]})]}),H.jsxs("div",{className:"map-tools",children:[H.jsx("button",{className:"map-button",title:"Вернуть камеру","aria-label":"Вернуть камеру",onClick:()=>E(W=>W+1),children:H.jsx(mE,{size:19})}),H.jsx("button",{className:"map-button",title:"Справка","aria-label":"Справка",onClick:()=>I("help"),children:H.jsx(ey,{size:18})})]})]}),H.jsxs("aside",{className:"build-panel glass "+(st==="build"?"mobile-open":""),"aria-label":"Строительство",children:[H.jsxs("div",{className:"panel-heading",children:[H.jsxs("div",{children:[H.jsx("span",{className:"eyebrow",children:"01 / РАЗВИТИЕ"}),H.jsx("h2",{children:"Строительство"})]}),H.jsx("button",{className:"icon-btn close-mobile","aria-label":"Закрыть строительство",onClick:()=>ft(null),children:H.jsx(Sl,{size:17})})]}),H.jsxs("button",{className:"inspect-btn "+(s==="inspect"?"active":""),onClick:()=>{l("inspect"),ft(null)},children:[H.jsx(TE,{size:16}),H.jsx("span",{children:"Осмотр территории"}),H.jsx("kbd",{children:"ESC"})]}),H.jsx("div",{className:"build-grid",children:Zw.map(W=>{const Nt=vx[W];return H.jsxs("button",{"data-testid":"tool-"+W,className:"build-item "+(s===W?"active":""),style:{"--item":ia[W].color},onClick:()=>{l(W),ft(null)},title:ia[W].description,children:[H.jsx("span",{className:"build-icon",children:H.jsx(Nt,{size:22,strokeWidth:1.8})}),H.jsxs("span",{className:"build-info",children:[H.jsx("b",{children:ia[W].name}),H.jsx("small",{children:Rl(ia[W].cost)})]}),s===W&&H.jsx(zd,{size:14,className:"selected-check"})]},W)})}),H.jsxs("div",{className:"build-footer",children:[H.jsxs("button",{className:"tool-small danger "+(s==="empty"?"active":""),onClick:()=>{l("empty"),ft(null)},children:[H.jsx(Tx,{size:16})," Снос"]}),H.jsxs("button",{className:"tool-small",disabled:!x.length,onClick:V,children:[H.jsx(UE,{size:16})," Отмена"]})]}),H.jsxs("div",{className:"hint",children:[H.jsx("span",{className:"hint-dot"}),s==="inspect"?"Выберите клетку на карте, чтобы узнать больше.":s==="empty"?"Нажмите на объект, чтобы снести его.":ia[s].description+" · Нажмите на свободную клетку."]})]}),H.jsxs("aside",{className:"stats-panel glass "+(st==="stats"?"mobile-open":""),"aria-label":"Статистика",children:[H.jsxs("div",{className:"panel-heading",children:[H.jsxs("div",{children:[H.jsx("span",{className:"eyebrow",children:"02 / АНАЛИТИКА"}),H.jsx("h2",{children:"Пульс города"})]}),H.jsx("button",{className:"icon-btn close-mobile","aria-label":"Закрыть статистику",onClick:()=>ft(null),children:H.jsx(Sl,{size:17})}),H.jsxs("span",{className:"status-pill",children:[H.jsx("span",{})," ",Dt?"Внимание":"Стабильно"]})]}),H.jsxs("div",{className:"health",children:[H.jsxs("div",{className:"health-row",children:[H.jsxs("span",{children:[H.jsx(SE,{size:15})," Экология"]}),H.jsxs("b",{children:[mt.ecology,"%"]})]}),H.jsx("div",{className:"meter",children:H.jsx("i",{style:{width:mt.ecology+"%",background:"#8db78d"}})}),H.jsxs("div",{className:"health-row",children:[H.jsxs("span",{children:[H.jsx(Fu,{size:15})," Энергоснабжение"]}),H.jsxs("b",{children:[mt.demand?Math.round(mt.served/mt.demand*100):100,"%"]})]}),H.jsx("div",{className:"meter",children:H.jsx("i",{style:{width:(mt.demand?mt.served/mt.demand*100:100)+"%",background:"#dcb66e"}})})]}),H.jsxs("button",{className:"section-toggle",onClick:()=>Q(W=>!W),children:[H.jsxs("span",{children:[H.jsx($v,{size:15})," Динамика"]}),H.jsx(dE,{size:16,className:ot?"":"collapsed"})]}),ot&&H.jsxs("div",{className:"charts",children:[H.jsxs("div",{className:"chart-top",children:[H.jsx("small",{children:"Казна"}),H.jsxs("b",{className:ct>=0?"good":"bad",children:[ct>=0?"+":"",Rl(ct),"/ч"]})]}),H.jsx(Sx,{data:pt.map(W=>W.budget),color:"#83b8a1"}),H.jsxs("div",{className:"chart-top",children:[H.jsx("small",{children:"Жители"}),H.jsx("b",{children:Bu(t.population)})]}),H.jsx(Sx,{data:pt.map(W=>W.population),color:"#e2b875"})]}),H.jsxs("div",{className:"alerts",children:[H.jsxs("div",{className:"alert-title",children:[H.jsx(sy,{size:15})," События ",H.jsx("span",{children:Dt||"0"})]}),mt.unconnected>0&&H.jsxs("div",{className:"alert warn",children:[H.jsx(Ex,{size:14}),H.jsxs("span",{children:[H.jsx("b",{children:"Нет доступа к дороге"}),H.jsxs("small",{children:[mt.unconnected," объектов"]})]})]}),mt.unpowered>0&&H.jsxs("div",{className:"alert warn",children:[H.jsx(Fu,{size:14}),H.jsxs("span",{children:[H.jsx("b",{children:"Нехватка электричества"}),H.jsxs("small",{children:[mt.unpowered," объектов без питания"]})]})]}),!Dt&&H.jsxs("div",{className:"alert ok",children:[H.jsx(ty,{size:15}),H.jsxs("span",{children:[H.jsx("b",{children:"Инфраструктура в норме"}),H.jsx("small",{children:"Нет критических проблем"})]})]}),ct<0&&H.jsxs("div",{className:"alert warn",children:[H.jsx(ry,{size:14}),H.jsxs("span",{children:[H.jsx("b",{children:"Дефицит бюджета"}),H.jsxs("small",{children:[Rl(ct)," в час"]})]})]})]}),H.jsxs("div",{className:"tax",children:[H.jsxs("label",{htmlFor:"tax",children:["Налоговая ставка ",H.jsxs("b",{children:[t.tax,"%"]})]}),H.jsx("input",{id:"tax","aria-label":"Налоговая ставка",type:"range",min:"0",max:"20",value:t.tax,onChange:W=>i(Nt=>({...Nt,tax:Number(W.target.value)}))}),H.jsxs("div",{className:"tax-scale",children:[H.jsx("span",{children:"0%"}),H.jsx("span",{children:"20%"})]})]})]}),H.jsxs("section",{className:"map-bottom",children:[H.jsxs("div",{className:"coordinates",children:[H.jsx(ny,{size:14}),bt>=0?"X "+(bt%20+1)+" · Y "+(Math.floor(bt/20)+1):"Карта 20 × 20",H.jsx("span",{className:"sep"}),H.jsx("span",{children:Tt?"Ночной режим":"Дневной режим"})]}),H.jsxs("div",{className:"layer-controls",children:[H.jsx(xE,{size:16}),["normal","power","roads"].map((W,Nt)=>H.jsx("button",{className:R===W?"active":"",onClick:()=>M(W),children:["Карта","Энергия","Дороги"][Nt]},W))]})]}),c>=0&&Rt&&Vt&&H.jsxs("div",{className:"inspector glass",children:[H.jsx("span",{className:"inspect-mark",style:{color:Vt.color},children:H.jsx(B,{size:19})}),H.jsxs("div",{children:[H.jsx("b",{children:Vt.name}),H.jsx("small",{children:Rt==="empty"?"Свободная клетка":(mt.road[c]?"Дорога ✓":"Нет дороги")+" · "+(mt.powered[c]?"Питание ✓":"Без питания")})]}),H.jsx("button",{"aria-label":"Закрыть осмотр",className:"icon-btn",onClick:()=>h(-1),children:H.jsx(Sl,{size:15})})]}),N&&H.jsxs("div",{className:"toast "+(F?"error":""),role:"status",children:[F?H.jsx(sy,{size:17}):H.jsx(zd,{size:17}),H.jsx("span",{children:N}),H.jsx("button",{"aria-label":"Закрыть уведомление",onClick:()=>A(""),children:H.jsx(Sl,{size:14})})]})]}),H.jsxs("footer",{className:"bottom-bar",children:[H.jsxs("div",{className:"mobile-actions",children:[H.jsxs("button",{onClick:()=>ft(W=>W==="build"?null:"build"),children:[H.jsx(Pd,{size:19})," Строить"]}),H.jsxs("button",{onClick:()=>ft(W=>W==="stats"?null:"stats"),children:[H.jsx($v,{size:19})," Город"]})]}),H.jsxs("div",{className:"time-controls",children:[H.jsx("button",{className:"speed-play "+(m===0?"active":""),"aria-label":"Пауза",title:"Пауза",onClick:()=>_(0),children:H.jsx(bE,{size:18,fill:m===0?"currentColor":"none"})}),[1,2,4].map(W=>H.jsxs("button",{className:m===W?"active":"",onClick:()=>{_(W),y(null)},"aria-label":"Скорость "+W+"x",children:[W===1?H.jsx(AE,{size:15,fill:"currentColor"}):null,W,"×"]},W)),H.jsx("span",{className:"time-state",children:m===0?"На паузе":"Время идёт"})]}),H.jsxs("div",{className:"footer-label",children:[H.jsx("span",{className:"live-dot"})," ЛОКАЛЬНАЯ СИМУЛЯЦИЯ ",H.jsx("span",{className:"sep"})," v1.0"]})]}),O&&H.jsx("div",{className:"modal-backdrop",onClick:()=>I(null),children:H.jsxs("section",{role:"dialog","aria-modal":"true",className:"modal",onClick:W=>W.stopPropagation(),children:[H.jsx("button",{className:"modal-close icon-btn","aria-label":"Закрыть",onClick:()=>I(null),children:H.jsx(Sl,{size:20})}),O==="share"?H.jsxs(H.Fragment,{children:[H.jsx("span",{className:"modal-icon",children:H.jsx(ay,{size:26})}),H.jsx("h2",{children:"Поделиться городом"}),H.jsx("p",{children:"Ссылка содержит снимок карты, экономики и времени. Друг сможет играть в собственной независимой копии — ваш город не изменится."}),H.jsx("label",{htmlFor:"share-url",children:"Ссылка на город"}),H.jsxs("div",{className:"copy-line",children:[H.jsx("input",{id:"share-url",value:w,readOnly:!0}),H.jsxs("button",{onClick:Ot,children:[G?H.jsx(zd,{size:18}):H.jsx(gE,{size:18})," ",G?"Скопировано":"Копировать"]})]}),H.jsxs("div",{className:"modal-note",children:[H.jsx(ty,{size:15})," Без регистрации и передачи персональных данных"]})]}):O==="new"?H.jsxs(H.Fragment,{children:[H.jsx("span",{className:"modal-icon",children:H.jsx(ME,{size:26})}),H.jsx("h2",{children:"Начать новый город"}),H.jsx("p",{children:"Текущая карта будет заменена. Если хотите сохранить её, сначала используйте кнопку сохранения."}),H.jsxs("button",{className:"modal-option",onClick:()=>lt(!1),children:[H.jsx(iy,{size:21}),H.jsxs("span",{children:[H.jsx("b",{children:"Чистый участок"}),H.jsx("small",{children:"40 000 ₽ на строительство"})]}),H.jsx(Jv,{size:18})]}),H.jsxs("button",{className:"modal-option",onClick:()=>lt(!0),children:[H.jsx(Pd,{size:21}),H.jsxs("span",{children:[H.jsx("b",{children:"Демонстрационная бухта"}),H.jsx("small",{children:"Готовые кварталы и инфраструктура"})]}),H.jsx(Jv,{size:18})]})]}):H.jsxs(H.Fragment,{children:[H.jsx("span",{className:"modal-icon",children:H.jsx(ey,{size:26})}),H.jsx("h2",{children:"Как играть"}),H.jsx("p",{children:"Выберите объект в меню строительства и нажмите на свободную клетку. Жителям нужны дороги, электричество и рабочие места. Парки улучшают экологию и счастье."}),H.jsxs("div",{className:"help-row",children:[H.jsx("b",{children:"Камера"}),H.jsx("span",{children:"Перетаскивание — поворот, правой кнопкой — перемещение, колесо — масштаб. На телефоне — один палец и щипок двумя."})]}),H.jsxs("div",{className:"help-row",children:[H.jsx("b",{children:"Точное строительство"}),H.jsx("span",{children:"Введите координаты от 1 до 20 (X, Y), если клетку трудно выбрать."})]}),H.jsxs("div",{className:"copy-line",children:[H.jsx("input",{"aria-label":"Координаты клетки",placeholder:"X, Y",value:nt,onChange:W=>X(W.target.value)}),H.jsx("button",{onClick:()=>{const[W,Nt]=nt.split(",").map(Number);if(!Number.isInteger(W)||!Number.isInteger(Nt)||W<1||Nt<1||W>20||Nt>20){Jt("Введите координаты от 1 до 20",!0);return}he((Nt-1)*20+W-1),I(null)},children:"Выбрать"})]})]})]})})]})}lE.createRoot(document.getElementById("root")).render(H.jsx(Kw,{}));
