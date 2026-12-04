(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();function Xp(u){return u&&u.__esModule&&Object.prototype.hasOwnProperty.call(u,"default")?u.default:u}var Yu={exports:{}},co={},Zu={exports:{}},Qe={};var mh;function n0(){if(mh)return Qe;mh=1;var u=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),d=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),x=Symbol.iterator;function g(k){return k===null||typeof k!="object"?null:(k=x&&k[x]||k["@@iterator"],typeof k=="function"?k:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,y={};function _(k,D,ne){this.props=k,this.context=D,this.refs=y,this.updater=ne||M}_.prototype.isReactComponent={},_.prototype.setState=function(k,D){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,D,"setState")},_.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function A(){}A.prototype=_.prototype;function R(k,D,ne){this.props=k,this.context=D,this.refs=y,this.updater=ne||M}var b=R.prototype=new A;b.constructor=R,C(b,_.prototype),b.isPureReactComponent=!0;var T=Array.isArray,F=Object.prototype.hasOwnProperty,U={current:null},X={key:!0,ref:!0,__self:!0,__source:!0};function E(k,D,ne){var ce,H={},ve=null,ye=null;if(D!=null)for(ce in D.ref!==void 0&&(ye=D.ref),D.key!==void 0&&(ve=""+D.key),D)F.call(D,ce)&&!X.hasOwnProperty(ce)&&(H[ce]=D[ce]);var xe=arguments.length-2;if(xe===1)H.children=ne;else if(1<xe){for(var Se=Array(xe),Ie=0;Ie<xe;Ie++)Se[Ie]=arguments[Ie+2];H.children=Se}if(k&&k.defaultProps)for(ce in xe=k.defaultProps,xe)H[ce]===void 0&&(H[ce]=xe[ce]);return{$$typeof:u,type:k,key:ve,ref:ye,props:H,_owner:U.current}}function N(k,D){return{$$typeof:u,type:k.type,key:D,ref:k.ref,props:k.props,_owner:k._owner}}function B(k){return typeof k=="object"&&k!==null&&k.$$typeof===u}function se(k){var D={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(ne){return D[ne]})}var ie=/\/+/g;function j(k,D){return typeof k=="object"&&k!==null&&k.key!=null?se(""+k.key):D.toString(36)}function W(k,D,ne,ce,H){var ve=typeof k;(ve==="undefined"||ve==="boolean")&&(k=null);var ye=!1;if(k===null)ye=!0;else switch(ve){case"string":case"number":ye=!0;break;case"object":switch(k.$$typeof){case u:case e:ye=!0}}if(ye)return ye=k,H=H(ye),k=ce===""?"."+j(ye,0):ce,T(H)?(ne="",k!=null&&(ne=k.replace(ie,"$&/")+"/"),W(H,D,ne,"",function(Ie){return Ie})):H!=null&&(B(H)&&(H=N(H,ne+(!H.key||ye&&ye.key===H.key?"":(""+H.key).replace(ie,"$&/")+"/")+k)),D.push(H)),1;if(ye=0,ce=ce===""?".":ce+":",T(k))for(var xe=0;xe<k.length;xe++){ve=k[xe];var Se=ce+j(ve,xe);ye+=W(ve,D,ne,Se,H)}else if(Se=g(k),typeof Se=="function")for(k=Se.call(k),xe=0;!(ve=k.next()).done;)ve=ve.value,Se=ce+j(ve,xe++),ye+=W(ve,D,ne,Se,H);else if(ve==="object")throw D=String(k),Error("Objects are not valid as a React child (found: "+(D==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":D)+"). If you meant to render a collection of children, use an array instead.");return ye}function J(k,D,ne){if(k==null)return k;var ce=[],H=0;return W(k,ce,"","",function(ve){return D.call(ne,ve,H++)}),ce}function ue(k){if(k._status===-1){var D=k._result;D=D(),D.then(function(ne){(k._status===0||k._status===-1)&&(k._status=1,k._result=ne)},function(ne){(k._status===0||k._status===-1)&&(k._status=2,k._result=ne)}),k._status===-1&&(k._status=0,k._result=D)}if(k._status===1)return k._result.default;throw k._result}var de={current:null},G={transition:null},ee={ReactCurrentDispatcher:de,ReactCurrentBatchConfig:G,ReactCurrentOwner:U};function Y(){throw Error("act(...) is not supported in production builds of React.")}return Qe.Children={map:J,forEach:function(k,D,ne){J(k,function(){D.apply(this,arguments)},ne)},count:function(k){var D=0;return J(k,function(){D++}),D},toArray:function(k){return J(k,function(D){return D})||[]},only:function(k){if(!B(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},Qe.Component=_,Qe.Fragment=n,Qe.Profiler=o,Qe.PureComponent=R,Qe.StrictMode=s,Qe.Suspense=p,Qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ee,Qe.act=Y,Qe.cloneElement=function(k,D,ne){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var ce=C({},k.props),H=k.key,ve=k.ref,ye=k._owner;if(D!=null){if(D.ref!==void 0&&(ve=D.ref,ye=U.current),D.key!==void 0&&(H=""+D.key),k.type&&k.type.defaultProps)var xe=k.type.defaultProps;for(Se in D)F.call(D,Se)&&!X.hasOwnProperty(Se)&&(ce[Se]=D[Se]===void 0&&xe!==void 0?xe[Se]:D[Se])}var Se=arguments.length-2;if(Se===1)ce.children=ne;else if(1<Se){xe=Array(Se);for(var Ie=0;Ie<Se;Ie++)xe[Ie]=arguments[Ie+2];ce.children=xe}return{$$typeof:u,type:k.type,key:H,ref:ve,props:ce,_owner:ye}},Qe.createContext=function(k){return k={$$typeof:d,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:l,_context:k},k.Consumer=k},Qe.createElement=E,Qe.createFactory=function(k){var D=E.bind(null,k);return D.type=k,D},Qe.createRef=function(){return{current:null}},Qe.forwardRef=function(k){return{$$typeof:c,render:k}},Qe.isValidElement=B,Qe.lazy=function(k){return{$$typeof:v,_payload:{_status:-1,_result:k},_init:ue}},Qe.memo=function(k,D){return{$$typeof:m,type:k,compare:D===void 0?null:D}},Qe.startTransition=function(k){var D=G.transition;G.transition={};try{k()}finally{G.transition=D}},Qe.unstable_act=Y,Qe.useCallback=function(k,D){return de.current.useCallback(k,D)},Qe.useContext=function(k){return de.current.useContext(k)},Qe.useDebugValue=function(){},Qe.useDeferredValue=function(k){return de.current.useDeferredValue(k)},Qe.useEffect=function(k,D){return de.current.useEffect(k,D)},Qe.useId=function(){return de.current.useId()},Qe.useImperativeHandle=function(k,D,ne){return de.current.useImperativeHandle(k,D,ne)},Qe.useInsertionEffect=function(k,D){return de.current.useInsertionEffect(k,D)},Qe.useLayoutEffect=function(k,D){return de.current.useLayoutEffect(k,D)},Qe.useMemo=function(k,D){return de.current.useMemo(k,D)},Qe.useReducer=function(k,D,ne){return de.current.useReducer(k,D,ne)},Qe.useRef=function(k){return de.current.useRef(k)},Qe.useState=function(k){return de.current.useState(k)},Qe.useSyncExternalStore=function(k,D,ne){return de.current.useSyncExternalStore(k,D,ne)},Qe.useTransition=function(){return de.current.useTransition()},Qe.version="18.3.1",Qe}var gh;function Bc(){return gh||(gh=1,Zu.exports=n0()),Zu.exports}var vh;function i0(){if(vh)return co;vh=1;var u=Bc(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function d(c,p,m){var v,x={},g=null,M=null;m!==void 0&&(g=""+m),p.key!==void 0&&(g=""+p.key),p.ref!==void 0&&(M=p.ref);for(v in p)s.call(p,v)&&!l.hasOwnProperty(v)&&(x[v]=p[v]);if(c&&c.defaultProps)for(v in p=c.defaultProps,p)x[v]===void 0&&(x[v]=p[v]);return{$$typeof:e,type:c,key:g,ref:M,props:x,_owner:o.current}}return co.Fragment=n,co.jsx=d,co.jsxs=d,co}var _h;function r0(){return _h||(_h=1,Yu.exports=i0()),Yu.exports}var Mn=r0(),er=Bc();const s0=Xp(er);var ka={},Ku={exports:{}},Sn={},Qu={exports:{}},Ju={};var xh;function o0(){return xh||(xh=1,function(u){function e(G,ee){var Y=G.length;G.push(ee);e:for(;0<Y;){var k=Y-1>>>1,D=G[k];if(0<o(D,ee))G[k]=ee,G[Y]=D,Y=k;else break e}}function n(G){return G.length===0?null:G[0]}function s(G){if(G.length===0)return null;var ee=G[0],Y=G.pop();if(Y!==ee){G[0]=Y;e:for(var k=0,D=G.length,ne=D>>>1;k<ne;){var ce=2*(k+1)-1,H=G[ce],ve=ce+1,ye=G[ve];if(0>o(H,Y))ve<D&&0>o(ye,H)?(G[k]=ye,G[ve]=Y,k=ve):(G[k]=H,G[ce]=Y,k=ce);else if(ve<D&&0>o(ye,Y))G[k]=ye,G[ve]=Y,k=ve;else break e}}return ee}function o(G,ee){var Y=G.sortIndex-ee.sortIndex;return Y!==0?Y:G.id-ee.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;u.unstable_now=function(){return l.now()}}else{var d=Date,c=d.now();u.unstable_now=function(){return d.now()-c}}var p=[],m=[],v=1,x=null,g=3,M=!1,C=!1,y=!1,_=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function b(G){for(var ee=n(m);ee!==null;){if(ee.callback===null)s(m);else if(ee.startTime<=G)s(m),ee.sortIndex=ee.expirationTime,e(p,ee);else break;ee=n(m)}}function T(G){if(y=!1,b(G),!C)if(n(p)!==null)C=!0,ue(F);else{var ee=n(m);ee!==null&&de(T,ee.startTime-G)}}function F(G,ee){C=!1,y&&(y=!1,A(E),E=-1),M=!0;var Y=g;try{for(b(ee),x=n(p);x!==null&&(!(x.expirationTime>ee)||G&&!se());){var k=x.callback;if(typeof k=="function"){x.callback=null,g=x.priorityLevel;var D=k(x.expirationTime<=ee);ee=u.unstable_now(),typeof D=="function"?x.callback=D:x===n(p)&&s(p),b(ee)}else s(p);x=n(p)}if(x!==null)var ne=!0;else{var ce=n(m);ce!==null&&de(T,ce.startTime-ee),ne=!1}return ne}finally{x=null,g=Y,M=!1}}var U=!1,X=null,E=-1,N=5,B=-1;function se(){return!(u.unstable_now()-B<N)}function ie(){if(X!==null){var G=u.unstable_now();B=G;var ee=!0;try{ee=X(!0,G)}finally{ee?j():(U=!1,X=null)}}else U=!1}var j;if(typeof R=="function")j=function(){R(ie)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,J=W.port2;W.port1.onmessage=ie,j=function(){J.postMessage(null)}}else j=function(){_(ie,0)};function ue(G){X=G,U||(U=!0,j())}function de(G,ee){E=_(function(){G(u.unstable_now())},ee)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function(G){G.callback=null},u.unstable_continueExecution=function(){C||M||(C=!0,ue(F))},u.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<G?Math.floor(1e3/G):5},u.unstable_getCurrentPriorityLevel=function(){return g},u.unstable_getFirstCallbackNode=function(){return n(p)},u.unstable_next=function(G){switch(g){case 1:case 2:case 3:var ee=3;break;default:ee=g}var Y=g;g=ee;try{return G()}finally{g=Y}},u.unstable_pauseExecution=function(){},u.unstable_requestPaint=function(){},u.unstable_runWithPriority=function(G,ee){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var Y=g;g=G;try{return ee()}finally{g=Y}},u.unstable_scheduleCallback=function(G,ee,Y){var k=u.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?k+Y:k):Y=k,G){case 1:var D=-1;break;case 2:D=250;break;case 5:D=1073741823;break;case 4:D=1e4;break;default:D=5e3}return D=Y+D,G={id:v++,callback:ee,priorityLevel:G,startTime:Y,expirationTime:D,sortIndex:-1},Y>k?(G.sortIndex=Y,e(m,G),n(p)===null&&G===n(m)&&(y?(A(E),E=-1):y=!0,de(T,Y-k))):(G.sortIndex=D,e(p,G),C||M||(C=!0,ue(F))),G},u.unstable_shouldYield=se,u.unstable_wrapCallback=function(G){var ee=g;return function(){var Y=g;g=ee;try{return G.apply(this,arguments)}finally{g=Y}}}}(Ju)),Ju}var yh;function a0(){return yh||(yh=1,Qu.exports=o0()),Qu.exports}var Sh;function l0(){if(Sh)return Sn;Sh=1;var u=Bc(),e=a0();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,r=1;r<arguments.length;r++)i+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(t,i){d(t,i),d(t+"Capture",i)}function d(t,i){for(o[t]=i,t=0;t<i.length;t++)s.add(i[t])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},x={};function g(t){return p.call(x,t)?!0:p.call(v,t)?!1:m.test(t)?x[t]=!0:(v[t]=!0,!1)}function M(t,i,r,a){if(r!==null&&r.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return a?!1:r!==null?!r.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function C(t,i,r,a){if(i===null||typeof i>"u"||M(t,i,r,a))return!0;if(a)return!1;if(r!==null)switch(r.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function y(t,i,r,a,f,h,S){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=a,this.attributeNamespace=f,this.mustUseProperty=r,this.propertyName=t,this.type=i,this.sanitizeURL=h,this.removeEmptyString=S}var _={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){_[t]=new y(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];_[i]=new y(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){_[t]=new y(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){_[t]=new y(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){_[t]=new y(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){_[t]=new y(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){_[t]=new y(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){_[t]=new y(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){_[t]=new y(t,5,!1,t.toLowerCase(),null,!1,!1)});var A=/[\-:]([a-z])/g;function R(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(A,R);_[i]=new y(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(A,R);_[i]=new y(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(A,R);_[i]=new y(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){_[t]=new y(t,1,!1,t.toLowerCase(),null,!1,!1)}),_.xlinkHref=new y("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){_[t]=new y(t,1,!1,t.toLowerCase(),null,!0,!0)});function b(t,i,r,a){var f=_.hasOwnProperty(i)?_[i]:null;(f!==null?f.type!==0:a||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(C(i,r,f,a)&&(r=null),a||f===null?g(i)&&(r===null?t.removeAttribute(i):t.setAttribute(i,""+r)):f.mustUseProperty?t[f.propertyName]=r===null?f.type===3?!1:"":r:(i=f.attributeName,a=f.attributeNamespace,r===null?t.removeAttribute(i):(f=f.type,r=f===3||f===4&&r===!0?"":""+r,a?t.setAttributeNS(a,i,r):t.setAttribute(i,r))))}var T=u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,F=Symbol.for("react.element"),U=Symbol.for("react.portal"),X=Symbol.for("react.fragment"),E=Symbol.for("react.strict_mode"),N=Symbol.for("react.profiler"),B=Symbol.for("react.provider"),se=Symbol.for("react.context"),ie=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),W=Symbol.for("react.suspense_list"),J=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),de=Symbol.for("react.offscreen"),G=Symbol.iterator;function ee(t){return t===null||typeof t!="object"?null:(t=G&&t[G]||t["@@iterator"],typeof t=="function"?t:null)}var Y=Object.assign,k;function D(t){if(k===void 0)try{throw Error()}catch(r){var i=r.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+t}var ne=!1;function ce(t,i){if(!t||ne)return"";ne=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(Q){var a=Q}Reflect.construct(t,[],i)}else{try{i.call()}catch(Q){a=Q}t.call(i.prototype)}else{try{throw Error()}catch(Q){a=Q}t()}}catch(Q){if(Q&&a&&typeof Q.stack=="string"){for(var f=Q.stack.split(`
`),h=a.stack.split(`
`),S=f.length-1,I=h.length-1;1<=S&&0<=I&&f[S]!==h[I];)I--;for(;1<=S&&0<=I;S--,I--)if(f[S]!==h[I]){if(S!==1||I!==1)do if(S--,I--,0>I||f[S]!==h[I]){var z=`
`+f[S].replace(" at new "," at ");return t.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",t.displayName)),z}while(1<=S&&0<=I);break}}}finally{ne=!1,Error.prepareStackTrace=r}return(t=t?t.displayName||t.name:"")?D(t):""}function H(t){switch(t.tag){case 5:return D(t.type);case 16:return D("Lazy");case 13:return D("Suspense");case 19:return D("SuspenseList");case 0:case 2:case 15:return t=ce(t.type,!1),t;case 11:return t=ce(t.type.render,!1),t;case 1:return t=ce(t.type,!0),t;default:return""}}function ve(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case X:return"Fragment";case U:return"Portal";case N:return"Profiler";case E:return"StrictMode";case j:return"Suspense";case W:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case se:return(t.displayName||"Context")+".Consumer";case B:return(t._context.displayName||"Context")+".Provider";case ie:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case J:return i=t.displayName||null,i!==null?i:ve(t.type)||"Memo";case ue:i=t._payload,t=t._init;try{return ve(t(i))}catch{}}return null}function ye(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ve(i);case 8:return i===E?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function xe(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Se(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ie(t){var i=Se(t)?"checked":"value",r=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),a=""+t[i];if(!t.hasOwnProperty(i)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var f=r.get,h=r.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return f.call(this)},set:function(S){a=""+S,h.call(this,S)}}),Object.defineProperty(t,i,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function $e(t){t._valueTracker||(t._valueTracker=Ie(t))}function Ze(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var r=i.getValue(),a="";return t&&(a=Se(t)?t.checked?"true":"false":t.value),t=a,t!==r?(i.setValue(t),!0):!1}function et(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Dt(t,i){var r=i.checked;return Y({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??t._wrapperState.initialChecked})}function mn(t,i){var r=i.defaultValue==null?"":i.defaultValue,a=i.checked!=null?i.checked:i.defaultChecked;r=xe(i.value!=null?i.value:r),t._wrapperState={initialChecked:a,initialValue:r,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function jt(t,i){i=i.checked,i!=null&&b(t,"checked",i,!1)}function It(t,i){jt(t,i);var r=xe(i.value),a=i.type;if(r!=null)a==="number"?(r===0&&t.value===""||t.value!=r)&&(t.value=""+r):t.value!==""+r&&(t.value=""+r);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?ut(t,i.type,r):i.hasOwnProperty("defaultValue")&&ut(t,i.type,xe(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function dt(t,i,r){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var a=i.type;if(!(a!=="submit"&&a!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,r||i===t.value||(t.value=i),t.defaultValue=i}r=t.name,r!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,r!==""&&(t.name=r)}function ut(t,i,r){(i!=="number"||et(t.ownerDocument)!==t)&&(r==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+r&&(t.defaultValue=""+r))}var Kt=Array.isArray;function Ot(t,i,r,a){if(t=t.options,i){i={};for(var f=0;f<r.length;f++)i["$"+r[f]]=!0;for(r=0;r<t.length;r++)f=i.hasOwnProperty("$"+t[r].value),t[r].selected!==f&&(t[r].selected=f),f&&a&&(t[r].defaultSelected=!0)}else{for(r=""+xe(r),i=null,f=0;f<t.length;f++){if(t[f].value===r){t[f].selected=!0,a&&(t[f].defaultSelected=!0);return}i!==null||t[f].disabled||(i=t[f])}i!==null&&(i.selected=!0)}}function P(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return Y({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function w(t,i){var r=i.value;if(r==null){if(r=i.children,i=i.defaultValue,r!=null){if(i!=null)throw Error(n(92));if(Kt(r)){if(1<r.length)throw Error(n(93));r=r[0]}i=r}i==null&&(i=""),r=i}t._wrapperState={initialValue:xe(r)}}function ae(t,i){var r=xe(i.value),a=xe(i.defaultValue);r!=null&&(r=""+r,r!==t.value&&(t.value=r),i.defaultValue==null&&t.defaultValue!==r&&(t.defaultValue=r)),a!=null&&(t.defaultValue=""+a)}function Me(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function we(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ce(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?we(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Fe,Ae=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,r,a,f){MSApp.execUnsafeLocalFunction(function(){return t(i,r,a,f)})}:t}(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(Fe=Fe||document.createElement("div"),Fe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Fe.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function fe(t,i){if(i){var r=t.firstChild;if(r&&r===t.lastChild&&r.nodeType===3){r.nodeValue=i;return}}t.textContent=i}var Oe={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ne=["Webkit","ms","Moz","O"];Object.keys(Oe).forEach(function(t){Ne.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),Oe[i]=Oe[t]})});function We(t,i,r){return i==null||typeof i=="boolean"||i===""?"":r||typeof i!="number"||i===0||Oe.hasOwnProperty(t)&&Oe[t]?(""+i).trim():i+"px"}function Ve(t,i){t=t.style;for(var r in i)if(i.hasOwnProperty(r)){var a=r.indexOf("--")===0,f=We(r,i[r],a);r==="float"&&(r="cssFloat"),a?t.setProperty(r,f):t[r]=f}}var Ue=Y({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function tt(t,i){if(i){if(Ue[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function ct(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wt=null;function V(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var oe=null,me=null,Te=null;function Pe(t){if(t=Ys(t)){if(typeof oe!="function")throw Error(n(280));var i=t.stateNode;i&&(i=Zo(i),oe(t.stateNode,t.type,i))}}function lt(t){me?Te?Te.push(t):Te=[t]:me=t}function bt(){if(me){var t=me,i=Te;if(Te=me=null,Pe(t),i)for(t=0;t<i.length;t++)Pe(i[t])}}function Bt(t,i){return t(i)}function En(){}var ht=!1;function ln(t,i,r){if(ht)return t(i,r);ht=!0;try{return Bt(t,i,r)}finally{ht=!1,(me!==null||Te!==null)&&(En(),bt())}}function Qt(t,i){var r=t.stateNode;if(r===null)return null;var a=Zo(r);if(a===null)return null;r=a[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(r&&typeof r!="function")throw Error(n(231,i,typeof r));return r}var bs=!1;if(c)try{var ir={};Object.defineProperty(ir,"passive",{get:function(){bs=!0}}),window.addEventListener("test",ir,ir),window.removeEventListener("test",ir,ir)}catch{bs=!1}function pl(t,i,r,a,f,h,S,I,z){var Q=Array.prototype.slice.call(arguments,3);try{i.apply(r,Q)}catch(pe){this.onError(pe)}}var L=!1,K=null,re=!1,$=null,le={onError:function(t){L=!0,K=t}};function Be(t,i,r,a,f,h,S,I,z){L=!1,K=null,pl.apply(le,arguments)}function qe(t,i,r,a,f,h,S,I,z){if(Be.apply(this,arguments),L){if(L){var Q=K;L=!1,K=null}else throw Error(n(198));re||(re=!0,$=Q)}}function je(t){var i=t,r=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(r=i.return),t=i.return;while(t)}return i.tag===3?r:null}function Ye(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function it(t){if(je(t)!==t)throw Error(n(188))}function nt(t){var i=t.alternate;if(!i){if(i=je(t),i===null)throw Error(n(188));return i!==t?null:t}for(var r=t,a=i;;){var f=r.return;if(f===null)break;var h=f.alternate;if(h===null){if(a=f.return,a!==null){r=a;continue}break}if(f.child===h.child){for(h=f.child;h;){if(h===r)return it(f),t;if(h===a)return it(f),i;h=h.sibling}throw Error(n(188))}if(r.return!==a.return)r=f,a=h;else{for(var S=!1,I=f.child;I;){if(I===r){S=!0,r=f,a=h;break}if(I===a){S=!0,a=f,r=h;break}I=I.sibling}if(!S){for(I=h.child;I;){if(I===r){S=!0,r=h,a=f;break}if(I===a){S=!0,a=h,r=f;break}I=I.sibling}if(!S)throw Error(n(189))}}if(r.alternate!==a)throw Error(n(190))}if(r.tag!==3)throw Error(n(188));return r.stateNode.current===r?t:i}function Je(t){return t=nt(t),t!==null?yt(t):null}function yt(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=yt(t);if(i!==null)return i;t=t.sibling}return null}var Jt=e.unstable_scheduleCallback,kn=e.unstable_cancelCallback,di=e.unstable_shouldYield,Et=e.unstable_requestPaint,ze=e.unstable_now,As=e.unstable_getCurrentPriorityLevel,Tt=e.unstable_ImmediatePriority,ni=e.unstable_UserBlockingPriority,rr=e.unstable_NormalPriority,sr=e.unstable_LowPriority,Nr=e.unstable_IdlePriority,Lt=null,Vt=null;function Ls(t){if(Vt&&typeof Vt.onCommitFiberRoot=="function")try{Vt.onCommitFiberRoot(Lt,t,void 0,(t.current.flags&128)===128)}catch{}}var pt=Math.clz32?Math.clz32:Po,Rs=Math.log,ml=Math.LN2;function Po(t){return t>>>=0,t===0?32:31-(Rs(t)/ml|0)|0}var Do=64,Io=4194304;function Ps(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function No(t,i){var r=t.pendingLanes;if(r===0)return 0;var a=0,f=t.suspendedLanes,h=t.pingedLanes,S=r&268435455;if(S!==0){var I=S&~f;I!==0?a=Ps(I):(h&=S,h!==0&&(a=Ps(h)))}else S=r&~f,S!==0?a=Ps(S):h!==0&&(a=Ps(h));if(a===0)return 0;if(i!==0&&i!==a&&(i&f)===0&&(f=a&-a,h=i&-i,f>=h||f===16&&(h&4194240)!==0))return i;if((a&4)!==0&&(a|=r&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=a;0<i;)r=31-pt(i),f=1<<r,a|=t[r],i&=~f;return a}function Sm(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Mm(t,i){for(var r=t.suspendedLanes,a=t.pingedLanes,f=t.expirationTimes,h=t.pendingLanes;0<h;){var S=31-pt(h),I=1<<S,z=f[S];z===-1?((I&r)===0||(I&a)!==0)&&(f[S]=Sm(I,i)):z<=i&&(t.expiredLanes|=I),h&=~I}}function gl(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Xc(){var t=Do;return Do<<=1,(Do&4194240)===0&&(Do=64),t}function vl(t){for(var i=[],r=0;31>r;r++)i.push(t);return i}function Ds(t,i,r){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-pt(i),t[i]=r}function wm(t,i){var r=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<r;){var f=31-pt(r),h=1<<f;i[f]=0,a[f]=-1,t[f]=-1,r&=~h}}function _l(t,i){var r=t.entangledLanes|=i;for(t=t.entanglements;r;){var a=31-pt(r),f=1<<a;f&i|t[a]&i&&(t[a]|=i),r&=~f}}var at=0;function jc(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var qc,xl,$c,Yc,Zc,yl=!1,ko=[],Li=null,Ri=null,Pi=null,Is=new Map,Ns=new Map,Di=[],Em="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Kc(t,i){switch(t){case"focusin":case"focusout":Li=null;break;case"dragenter":case"dragleave":Ri=null;break;case"mouseover":case"mouseout":Pi=null;break;case"pointerover":case"pointerout":Is.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ns.delete(i.pointerId)}}function ks(t,i,r,a,f,h){return t===null||t.nativeEvent!==h?(t={blockedOn:i,domEventName:r,eventSystemFlags:a,nativeEvent:h,targetContainers:[f]},i!==null&&(i=Ys(i),i!==null&&xl(i)),t):(t.eventSystemFlags|=a,i=t.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),t)}function Tm(t,i,r,a,f){switch(i){case"focusin":return Li=ks(Li,t,i,r,a,f),!0;case"dragenter":return Ri=ks(Ri,t,i,r,a,f),!0;case"mouseover":return Pi=ks(Pi,t,i,r,a,f),!0;case"pointerover":var h=f.pointerId;return Is.set(h,ks(Is.get(h)||null,t,i,r,a,f)),!0;case"gotpointercapture":return h=f.pointerId,Ns.set(h,ks(Ns.get(h)||null,t,i,r,a,f)),!0}return!1}function Qc(t){var i=or(t.target);if(i!==null){var r=je(i);if(r!==null){if(i=r.tag,i===13){if(i=Ye(r),i!==null){t.blockedOn=i,Zc(t.priority,function(){$c(r)});return}}else if(i===3&&r.stateNode.current.memoizedState.isDehydrated){t.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Fo(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var r=Ml(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(r===null){r=t.nativeEvent;var a=new r.constructor(r.type,r);wt=a,r.target.dispatchEvent(a),wt=null}else return i=Ys(r),i!==null&&xl(i),t.blockedOn=r,!1;i.shift()}return!0}function Jc(t,i,r){Fo(t)&&r.delete(i)}function Cm(){yl=!1,Li!==null&&Fo(Li)&&(Li=null),Ri!==null&&Fo(Ri)&&(Ri=null),Pi!==null&&Fo(Pi)&&(Pi=null),Is.forEach(Jc),Ns.forEach(Jc)}function Fs(t,i){t.blockedOn===i&&(t.blockedOn=null,yl||(yl=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Cm)))}function zs(t){function i(f){return Fs(f,t)}if(0<ko.length){Fs(ko[0],t);for(var r=1;r<ko.length;r++){var a=ko[r];a.blockedOn===t&&(a.blockedOn=null)}}for(Li!==null&&Fs(Li,t),Ri!==null&&Fs(Ri,t),Pi!==null&&Fs(Pi,t),Is.forEach(i),Ns.forEach(i),r=0;r<Di.length;r++)a=Di[r],a.blockedOn===t&&(a.blockedOn=null);for(;0<Di.length&&(r=Di[0],r.blockedOn===null);)Qc(r),r.blockedOn===null&&Di.shift()}var kr=T.ReactCurrentBatchConfig,zo=!0;function bm(t,i,r,a){var f=at,h=kr.transition;kr.transition=null;try{at=1,Sl(t,i,r,a)}finally{at=f,kr.transition=h}}function Am(t,i,r,a){var f=at,h=kr.transition;kr.transition=null;try{at=4,Sl(t,i,r,a)}finally{at=f,kr.transition=h}}function Sl(t,i,r,a){if(zo){var f=Ml(t,i,r,a);if(f===null)Ol(t,i,a,Uo,r),Kc(t,a);else if(Tm(f,t,i,r,a))a.stopPropagation();else if(Kc(t,a),i&4&&-1<Em.indexOf(t)){for(;f!==null;){var h=Ys(f);if(h!==null&&qc(h),h=Ml(t,i,r,a),h===null&&Ol(t,i,a,Uo,r),h===f)break;f=h}f!==null&&a.stopPropagation()}else Ol(t,i,a,null,r)}}var Uo=null;function Ml(t,i,r,a){if(Uo=null,t=V(a),t=or(t),t!==null)if(i=je(t),i===null)t=null;else if(r=i.tag,r===13){if(t=Ye(i),t!==null)return t;t=null}else if(r===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return Uo=t,null}function ef(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(As()){case Tt:return 1;case ni:return 4;case rr:case sr:return 16;case Nr:return 536870912;default:return 16}default:return 16}}var Ii=null,wl=null,Oo=null;function tf(){if(Oo)return Oo;var t,i=wl,r=i.length,a,f="value"in Ii?Ii.value:Ii.textContent,h=f.length;for(t=0;t<r&&i[t]===f[t];t++);var S=r-t;for(a=1;a<=S&&i[r-a]===f[h-a];a++);return Oo=f.slice(t,1<a?1-a:void 0)}function Bo(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function Vo(){return!0}function nf(){return!1}function Tn(t){function i(r,a,f,h,S){this._reactName=r,this._targetInst=f,this.type=a,this.nativeEvent=h,this.target=S,this.currentTarget=null;for(var I in t)t.hasOwnProperty(I)&&(r=t[I],this[I]=r?r(h):h[I]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Vo:nf,this.isPropagationStopped=nf,this}return Y(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Vo)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Vo)},persist:function(){},isPersistent:Vo}),i}var Fr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},El=Tn(Fr),Us=Y({},Fr,{view:0,detail:0}),Lm=Tn(Us),Tl,Cl,Os,Go=Y({},Us,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Al,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Os&&(Os&&t.type==="mousemove"?(Tl=t.screenX-Os.screenX,Cl=t.screenY-Os.screenY):Cl=Tl=0,Os=t),Tl)},movementY:function(t){return"movementY"in t?t.movementY:Cl}}),rf=Tn(Go),Rm=Y({},Go,{dataTransfer:0}),Pm=Tn(Rm),Dm=Y({},Us,{relatedTarget:0}),bl=Tn(Dm),Im=Y({},Fr,{animationName:0,elapsedTime:0,pseudoElement:0}),Nm=Tn(Im),km=Y({},Fr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Fm=Tn(km),zm=Y({},Fr,{data:0}),sf=Tn(zm),Um={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Om={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Bm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Vm(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=Bm[t])?!!i[t]:!1}function Al(){return Vm}var Gm=Y({},Us,{key:function(t){if(t.key){var i=Um[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=Bo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Om[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Al,charCode:function(t){return t.type==="keypress"?Bo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Hm=Tn(Gm),Wm=Y({},Go,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),of=Tn(Wm),Xm=Y({},Us,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Al}),jm=Tn(Xm),qm=Y({},Fr,{propertyName:0,elapsedTime:0,pseudoElement:0}),$m=Tn(qm),Ym=Y({},Go,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Zm=Tn(Ym),Km=[9,13,27,32],Ll=c&&"CompositionEvent"in window,Bs=null;c&&"documentMode"in document&&(Bs=document.documentMode);var Qm=c&&"TextEvent"in window&&!Bs,af=c&&(!Ll||Bs&&8<Bs&&11>=Bs),lf=" ",uf=!1;function cf(t,i){switch(t){case"keyup":return Km.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ff(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var zr=!1;function Jm(t,i){switch(t){case"compositionend":return ff(i);case"keypress":return i.which!==32?null:(uf=!0,lf);case"textInput":return t=i.data,t===lf&&uf?null:t;default:return null}}function eg(t,i){if(zr)return t==="compositionend"||!Ll&&cf(t,i)?(t=tf(),Oo=wl=Ii=null,zr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return af&&i.locale!=="ko"?null:i.data;default:return null}}var tg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function df(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!tg[t.type]:i==="textarea"}function hf(t,i,r,a){lt(a),i=qo(i,"onChange"),0<i.length&&(r=new El("onChange","change",null,r,a),t.push({event:r,listeners:i}))}var Vs=null,Gs=null;function ng(t){Pf(t,0)}function Ho(t){var i=Gr(t);if(Ze(i))return t}function ig(t,i){if(t==="change")return i}var pf=!1;if(c){var Rl;if(c){var Pl="oninput"in document;if(!Pl){var mf=document.createElement("div");mf.setAttribute("oninput","return;"),Pl=typeof mf.oninput=="function"}Rl=Pl}else Rl=!1;pf=Rl&&(!document.documentMode||9<document.documentMode)}function gf(){Vs&&(Vs.detachEvent("onpropertychange",vf),Gs=Vs=null)}function vf(t){if(t.propertyName==="value"&&Ho(Gs)){var i=[];hf(i,Gs,t,V(t)),ln(ng,i)}}function rg(t,i,r){t==="focusin"?(gf(),Vs=i,Gs=r,Vs.attachEvent("onpropertychange",vf)):t==="focusout"&&gf()}function sg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ho(Gs)}function og(t,i){if(t==="click")return Ho(i)}function ag(t,i){if(t==="input"||t==="change")return Ho(i)}function lg(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var Hn=typeof Object.is=="function"?Object.is:lg;function Hs(t,i){if(Hn(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var r=Object.keys(t),a=Object.keys(i);if(r.length!==a.length)return!1;for(a=0;a<r.length;a++){var f=r[a];if(!p.call(i,f)||!Hn(t[f],i[f]))return!1}return!0}function _f(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function xf(t,i){var r=_f(t);t=0;for(var a;r;){if(r.nodeType===3){if(a=t+r.textContent.length,t<=i&&a>=i)return{node:r,offset:i-t};t=a}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=_f(r)}}function yf(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?yf(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Sf(){for(var t=window,i=et();i instanceof t.HTMLIFrameElement;){try{var r=typeof i.contentWindow.location.href=="string"}catch{r=!1}if(r)t=i.contentWindow;else break;i=et(t.document)}return i}function Dl(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function ug(t){var i=Sf(),r=t.focusedElem,a=t.selectionRange;if(i!==r&&r&&r.ownerDocument&&yf(r.ownerDocument.documentElement,r)){if(a!==null&&Dl(r)){if(i=a.start,t=a.end,t===void 0&&(t=i),"selectionStart"in r)r.selectionStart=i,r.selectionEnd=Math.min(t,r.value.length);else if(t=(i=r.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var f=r.textContent.length,h=Math.min(a.start,f);a=a.end===void 0?h:Math.min(a.end,f),!t.extend&&h>a&&(f=a,a=h,h=f),f=xf(r,h);var S=xf(r,a);f&&S&&(t.rangeCount!==1||t.anchorNode!==f.node||t.anchorOffset!==f.offset||t.focusNode!==S.node||t.focusOffset!==S.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),t.removeAllRanges(),h>a?(t.addRange(i),t.extend(S.node,S.offset)):(i.setEnd(S.node,S.offset),t.addRange(i)))}}for(i=[],t=r;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<i.length;r++)t=i[r],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var cg=c&&"documentMode"in document&&11>=document.documentMode,Ur=null,Il=null,Ws=null,Nl=!1;function Mf(t,i,r){var a=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Nl||Ur==null||Ur!==et(a)||(a=Ur,"selectionStart"in a&&Dl(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ws&&Hs(Ws,a)||(Ws=a,a=qo(Il,"onSelect"),0<a.length&&(i=new El("onSelect","select",null,i,r),t.push({event:i,listeners:a}),i.target=Ur)))}function Wo(t,i){var r={};return r[t.toLowerCase()]=i.toLowerCase(),r["Webkit"+t]="webkit"+i,r["Moz"+t]="moz"+i,r}var Or={animationend:Wo("Animation","AnimationEnd"),animationiteration:Wo("Animation","AnimationIteration"),animationstart:Wo("Animation","AnimationStart"),transitionend:Wo("Transition","TransitionEnd")},kl={},wf={};c&&(wf=document.createElement("div").style,"AnimationEvent"in window||(delete Or.animationend.animation,delete Or.animationiteration.animation,delete Or.animationstart.animation),"TransitionEvent"in window||delete Or.transitionend.transition);function Xo(t){if(kl[t])return kl[t];if(!Or[t])return t;var i=Or[t],r;for(r in i)if(i.hasOwnProperty(r)&&r in wf)return kl[t]=i[r];return t}var Ef=Xo("animationend"),Tf=Xo("animationiteration"),Cf=Xo("animationstart"),bf=Xo("transitionend"),Af=new Map,Lf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ni(t,i){Af.set(t,i),l(i,[t])}for(var Fl=0;Fl<Lf.length;Fl++){var zl=Lf[Fl],fg=zl.toLowerCase(),dg=zl[0].toUpperCase()+zl.slice(1);Ni(fg,"on"+dg)}Ni(Ef,"onAnimationEnd"),Ni(Tf,"onAnimationIteration"),Ni(Cf,"onAnimationStart"),Ni("dblclick","onDoubleClick"),Ni("focusin","onFocus"),Ni("focusout","onBlur"),Ni(bf,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Xs));function Rf(t,i,r){var a=t.type||"unknown-event";t.currentTarget=r,qe(a,i,void 0,t),t.currentTarget=null}function Pf(t,i){i=(i&4)!==0;for(var r=0;r<t.length;r++){var a=t[r],f=a.event;a=a.listeners;e:{var h=void 0;if(i)for(var S=a.length-1;0<=S;S--){var I=a[S],z=I.instance,Q=I.currentTarget;if(I=I.listener,z!==h&&f.isPropagationStopped())break e;Rf(f,I,Q),h=z}else for(S=0;S<a.length;S++){if(I=a[S],z=I.instance,Q=I.currentTarget,I=I.listener,z!==h&&f.isPropagationStopped())break e;Rf(f,I,Q),h=z}}}if(re)throw t=$,re=!1,$=null,t}function mt(t,i){var r=i[Xl];r===void 0&&(r=i[Xl]=new Set);var a=t+"__bubble";r.has(a)||(Df(i,t,2,!1),r.add(a))}function Ul(t,i,r){var a=0;i&&(a|=4),Df(r,t,a,i)}var jo="_reactListening"+Math.random().toString(36).slice(2);function js(t){if(!t[jo]){t[jo]=!0,s.forEach(function(r){r!=="selectionchange"&&(hg.has(r)||Ul(r,!1,t),Ul(r,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[jo]||(i[jo]=!0,Ul("selectionchange",!1,i))}}function Df(t,i,r,a){switch(ef(i)){case 1:var f=bm;break;case 4:f=Am;break;default:f=Sl}r=f.bind(null,i,r,t),f=void 0,!bs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),a?f!==void 0?t.addEventListener(i,r,{capture:!0,passive:f}):t.addEventListener(i,r,!0):f!==void 0?t.addEventListener(i,r,{passive:f}):t.addEventListener(i,r,!1)}function Ol(t,i,r,a,f){var h=a;if((i&1)===0&&(i&2)===0&&a!==null)e:for(;;){if(a===null)return;var S=a.tag;if(S===3||S===4){var I=a.stateNode.containerInfo;if(I===f||I.nodeType===8&&I.parentNode===f)break;if(S===4)for(S=a.return;S!==null;){var z=S.tag;if((z===3||z===4)&&(z=S.stateNode.containerInfo,z===f||z.nodeType===8&&z.parentNode===f))return;S=S.return}for(;I!==null;){if(S=or(I),S===null)return;if(z=S.tag,z===5||z===6){a=h=S;continue e}I=I.parentNode}}a=a.return}ln(function(){var Q=h,pe=V(r),ge=[];e:{var he=Af.get(t);if(he!==void 0){var be=El,Re=t;switch(t){case"keypress":if(Bo(r)===0)break e;case"keydown":case"keyup":be=Hm;break;case"focusin":Re="focus",be=bl;break;case"focusout":Re="blur",be=bl;break;case"beforeblur":case"afterblur":be=bl;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":be=rf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":be=Pm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":be=jm;break;case Ef:case Tf:case Cf:be=Nm;break;case bf:be=$m;break;case"scroll":be=Lm;break;case"wheel":be=Zm;break;case"copy":case"cut":case"paste":be=Fm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":be=of}var De=(i&4)!==0,At=!De&&t==="scroll",q=De?he!==null?he+"Capture":null:he;De=[];for(var O=Q,Z;O!==null;){Z=O;var _e=Z.stateNode;if(Z.tag===5&&_e!==null&&(Z=_e,q!==null&&(_e=Qt(O,q),_e!=null&&De.push(qs(O,_e,Z)))),At)break;O=O.return}0<De.length&&(he=new be(he,Re,null,r,pe),ge.push({event:he,listeners:De}))}}if((i&7)===0){e:{if(he=t==="mouseover"||t==="pointerover",be=t==="mouseout"||t==="pointerout",he&&r!==wt&&(Re=r.relatedTarget||r.fromElement)&&(or(Re)||Re[hi]))break e;if((be||he)&&(he=pe.window===pe?pe:(he=pe.ownerDocument)?he.defaultView||he.parentWindow:window,be?(Re=r.relatedTarget||r.toElement,be=Q,Re=Re?or(Re):null,Re!==null&&(At=je(Re),Re!==At||Re.tag!==5&&Re.tag!==6)&&(Re=null)):(be=null,Re=Q),be!==Re)){if(De=rf,_e="onMouseLeave",q="onMouseEnter",O="mouse",(t==="pointerout"||t==="pointerover")&&(De=of,_e="onPointerLeave",q="onPointerEnter",O="pointer"),At=be==null?he:Gr(be),Z=Re==null?he:Gr(Re),he=new De(_e,O+"leave",be,r,pe),he.target=At,he.relatedTarget=Z,_e=null,or(pe)===Q&&(De=new De(q,O+"enter",Re,r,pe),De.target=Z,De.relatedTarget=At,_e=De),At=_e,be&&Re)t:{for(De=be,q=Re,O=0,Z=De;Z;Z=Br(Z))O++;for(Z=0,_e=q;_e;_e=Br(_e))Z++;for(;0<O-Z;)De=Br(De),O--;for(;0<Z-O;)q=Br(q),Z--;for(;O--;){if(De===q||q!==null&&De===q.alternate)break t;De=Br(De),q=Br(q)}De=null}else De=null;be!==null&&If(ge,he,be,De,!1),Re!==null&&At!==null&&If(ge,At,Re,De,!0)}}e:{if(he=Q?Gr(Q):window,be=he.nodeName&&he.nodeName.toLowerCase(),be==="select"||be==="input"&&he.type==="file")var ke=ig;else if(df(he))if(pf)ke=ag;else{ke=sg;var Ge=rg}else(be=he.nodeName)&&be.toLowerCase()==="input"&&(he.type==="checkbox"||he.type==="radio")&&(ke=og);if(ke&&(ke=ke(t,Q))){hf(ge,ke,r,pe);break e}Ge&&Ge(t,he,Q),t==="focusout"&&(Ge=he._wrapperState)&&Ge.controlled&&he.type==="number"&&ut(he,"number",he.value)}switch(Ge=Q?Gr(Q):window,t){case"focusin":(df(Ge)||Ge.contentEditable==="true")&&(Ur=Ge,Il=Q,Ws=null);break;case"focusout":Ws=Il=Ur=null;break;case"mousedown":Nl=!0;break;case"contextmenu":case"mouseup":case"dragend":Nl=!1,Mf(ge,r,pe);break;case"selectionchange":if(cg)break;case"keydown":case"keyup":Mf(ge,r,pe)}var He;if(Ll)e:{switch(t){case"compositionstart":var Xe="onCompositionStart";break e;case"compositionend":Xe="onCompositionEnd";break e;case"compositionupdate":Xe="onCompositionUpdate";break e}Xe=void 0}else zr?cf(t,r)&&(Xe="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(Xe="onCompositionStart");Xe&&(af&&r.locale!=="ko"&&(zr||Xe!=="onCompositionStart"?Xe==="onCompositionEnd"&&zr&&(He=tf()):(Ii=pe,wl="value"in Ii?Ii.value:Ii.textContent,zr=!0)),Ge=qo(Q,Xe),0<Ge.length&&(Xe=new sf(Xe,t,null,r,pe),ge.push({event:Xe,listeners:Ge}),He?Xe.data=He:(He=ff(r),He!==null&&(Xe.data=He)))),(He=Qm?Jm(t,r):eg(t,r))&&(Q=qo(Q,"onBeforeInput"),0<Q.length&&(pe=new sf("onBeforeInput","beforeinput",null,r,pe),ge.push({event:pe,listeners:Q}),pe.data=He))}Pf(ge,i)})}function qs(t,i,r){return{instance:t,listener:i,currentTarget:r}}function qo(t,i){for(var r=i+"Capture",a=[];t!==null;){var f=t,h=f.stateNode;f.tag===5&&h!==null&&(f=h,h=Qt(t,r),h!=null&&a.unshift(qs(t,h,f)),h=Qt(t,i),h!=null&&a.push(qs(t,h,f))),t=t.return}return a}function Br(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function If(t,i,r,a,f){for(var h=i._reactName,S=[];r!==null&&r!==a;){var I=r,z=I.alternate,Q=I.stateNode;if(z!==null&&z===a)break;I.tag===5&&Q!==null&&(I=Q,f?(z=Qt(r,h),z!=null&&S.unshift(qs(r,z,I))):f||(z=Qt(r,h),z!=null&&S.push(qs(r,z,I)))),r=r.return}S.length!==0&&t.push({event:i,listeners:S})}var pg=/\r\n?/g,mg=/\u0000|\uFFFD/g;function Nf(t){return(typeof t=="string"?t:""+t).replace(pg,`
`).replace(mg,"")}function $o(t,i,r){if(i=Nf(i),Nf(t)!==i&&r)throw Error(n(425))}function Yo(){}var Bl=null,Vl=null;function Gl(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Hl=typeof setTimeout=="function"?setTimeout:void 0,gg=typeof clearTimeout=="function"?clearTimeout:void 0,kf=typeof Promise=="function"?Promise:void 0,vg=typeof queueMicrotask=="function"?queueMicrotask:typeof kf<"u"?function(t){return kf.resolve(null).then(t).catch(_g)}:Hl;function _g(t){setTimeout(function(){throw t})}function Wl(t,i){var r=i,a=0;do{var f=r.nextSibling;if(t.removeChild(r),f&&f.nodeType===8)if(r=f.data,r==="/$"){if(a===0){t.removeChild(f),zs(i);return}a--}else r!=="$"&&r!=="$?"&&r!=="$!"||a++;r=f}while(r);zs(i)}function ki(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function Ff(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="$"||r==="$!"||r==="$?"){if(i===0)return t;i--}else r==="/$"&&i++}t=t.previousSibling}return null}var Vr=Math.random().toString(36).slice(2),ii="__reactFiber$"+Vr,$s="__reactProps$"+Vr,hi="__reactContainer$"+Vr,Xl="__reactEvents$"+Vr,xg="__reactListeners$"+Vr,yg="__reactHandles$"+Vr;function or(t){var i=t[ii];if(i)return i;for(var r=t.parentNode;r;){if(i=r[hi]||r[ii]){if(r=i.alternate,i.child!==null||r!==null&&r.child!==null)for(t=Ff(t);t!==null;){if(r=t[ii])return r;t=Ff(t)}return i}t=r,r=t.parentNode}return null}function Ys(t){return t=t[ii]||t[hi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Gr(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function Zo(t){return t[$s]||null}var jl=[],Hr=-1;function Fi(t){return{current:t}}function gt(t){0>Hr||(t.current=jl[Hr],jl[Hr]=null,Hr--)}function ft(t,i){Hr++,jl[Hr]=t.current,t.current=i}var zi={},en=Fi(zi),gn=Fi(!1),ar=zi;function Wr(t,i){var r=t.type.contextTypes;if(!r)return zi;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===i)return a.__reactInternalMemoizedMaskedChildContext;var f={},h;for(h in r)f[h]=i[h];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=f),f}function vn(t){return t=t.childContextTypes,t!=null}function Ko(){gt(gn),gt(en)}function zf(t,i,r){if(en.current!==zi)throw Error(n(168));ft(en,i),ft(gn,r)}function Uf(t,i,r){var a=t.stateNode;if(i=i.childContextTypes,typeof a.getChildContext!="function")return r;a=a.getChildContext();for(var f in a)if(!(f in i))throw Error(n(108,ye(t)||"Unknown",f));return Y({},r,a)}function Qo(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||zi,ar=en.current,ft(en,t),ft(gn,gn.current),!0}function Of(t,i,r){var a=t.stateNode;if(!a)throw Error(n(169));r?(t=Uf(t,i,ar),a.__reactInternalMemoizedMergedChildContext=t,gt(gn),gt(en),ft(en,t)):gt(gn),ft(gn,r)}var pi=null,Jo=!1,ql=!1;function Bf(t){pi===null?pi=[t]:pi.push(t)}function Sg(t){Jo=!0,Bf(t)}function Ui(){if(!ql&&pi!==null){ql=!0;var t=0,i=at;try{var r=pi;for(at=1;t<r.length;t++){var a=r[t];do a=a(!0);while(a!==null)}pi=null,Jo=!1}catch(f){throw pi!==null&&(pi=pi.slice(t+1)),Jt(Tt,Ui),f}finally{at=i,ql=!1}}return null}var Xr=[],jr=0,ea=null,ta=0,Fn=[],zn=0,lr=null,mi=1,gi="";function ur(t,i){Xr[jr++]=ta,Xr[jr++]=ea,ea=t,ta=i}function Vf(t,i,r){Fn[zn++]=mi,Fn[zn++]=gi,Fn[zn++]=lr,lr=t;var a=mi;t=gi;var f=32-pt(a)-1;a&=~(1<<f),r+=1;var h=32-pt(i)+f;if(30<h){var S=f-f%5;h=(a&(1<<S)-1).toString(32),a>>=S,f-=S,mi=1<<32-pt(i)+f|r<<f|a,gi=h+t}else mi=1<<h|r<<f|a,gi=t}function $l(t){t.return!==null&&(ur(t,1),Vf(t,1,0))}function Yl(t){for(;t===ea;)ea=Xr[--jr],Xr[jr]=null,ta=Xr[--jr],Xr[jr]=null;for(;t===lr;)lr=Fn[--zn],Fn[zn]=null,gi=Fn[--zn],Fn[zn]=null,mi=Fn[--zn],Fn[zn]=null}var Cn=null,bn=null,_t=!1,Wn=null;function Gf(t,i){var r=Vn(5,null,null,0);r.elementType="DELETED",r.stateNode=i,r.return=t,i=t.deletions,i===null?(t.deletions=[r],t.flags|=16):i.push(r)}function Hf(t,i){switch(t.tag){case 5:var r=t.type;return i=i.nodeType!==1||r.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,Cn=t,bn=ki(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,Cn=t,bn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(r=lr!==null?{id:mi,overflow:gi}:null,t.memoizedState={dehydrated:i,treeContext:r,retryLane:1073741824},r=Vn(18,null,null,0),r.stateNode=i,r.return=t,t.child=r,Cn=t,bn=null,!0):!1;default:return!1}}function Zl(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Kl(t){if(_t){var i=bn;if(i){var r=i;if(!Hf(t,i)){if(Zl(t))throw Error(n(418));i=ki(r.nextSibling);var a=Cn;i&&Hf(t,i)?Gf(a,r):(t.flags=t.flags&-4097|2,_t=!1,Cn=t)}}else{if(Zl(t))throw Error(n(418));t.flags=t.flags&-4097|2,_t=!1,Cn=t}}}function Wf(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Cn=t}function na(t){if(t!==Cn)return!1;if(!_t)return Wf(t),_t=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!Gl(t.type,t.memoizedProps)),i&&(i=bn)){if(Zl(t))throw Xf(),Error(n(418));for(;i;)Gf(t,i),i=ki(i.nextSibling)}if(Wf(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="/$"){if(i===0){bn=ki(t.nextSibling);break e}i--}else r!=="$"&&r!=="$!"&&r!=="$?"||i++}t=t.nextSibling}bn=null}}else bn=Cn?ki(t.stateNode.nextSibling):null;return!0}function Xf(){for(var t=bn;t;)t=ki(t.nextSibling)}function qr(){bn=Cn=null,_t=!1}function Ql(t){Wn===null?Wn=[t]:Wn.push(t)}var Mg=T.ReactCurrentBatchConfig;function Zs(t,i,r){if(t=r.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(n(309));var a=r.stateNode}if(!a)throw Error(n(147,t));var f=a,h=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===h?i.ref:(i=function(S){var I=f.refs;S===null?delete I[h]:I[h]=S},i._stringRef=h,i)}if(typeof t!="string")throw Error(n(284));if(!r._owner)throw Error(n(290,t))}return t}function ia(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function jf(t){var i=t._init;return i(t._payload)}function qf(t){function i(q,O){if(t){var Z=q.deletions;Z===null?(q.deletions=[O],q.flags|=16):Z.push(O)}}function r(q,O){if(!t)return null;for(;O!==null;)i(q,O),O=O.sibling;return null}function a(q,O){for(q=new Map;O!==null;)O.key!==null?q.set(O.key,O):q.set(O.index,O),O=O.sibling;return q}function f(q,O){return q=ji(q,O),q.index=0,q.sibling=null,q}function h(q,O,Z){return q.index=Z,t?(Z=q.alternate,Z!==null?(Z=Z.index,Z<O?(q.flags|=2,O):Z):(q.flags|=2,O)):(q.flags|=1048576,O)}function S(q){return t&&q.alternate===null&&(q.flags|=2),q}function I(q,O,Z,_e){return O===null||O.tag!==6?(O=Hu(Z,q.mode,_e),O.return=q,O):(O=f(O,Z),O.return=q,O)}function z(q,O,Z,_e){var ke=Z.type;return ke===X?pe(q,O,Z.props.children,_e,Z.key):O!==null&&(O.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===ue&&jf(ke)===O.type)?(_e=f(O,Z.props),_e.ref=Zs(q,O,Z),_e.return=q,_e):(_e=ba(Z.type,Z.key,Z.props,null,q.mode,_e),_e.ref=Zs(q,O,Z),_e.return=q,_e)}function Q(q,O,Z,_e){return O===null||O.tag!==4||O.stateNode.containerInfo!==Z.containerInfo||O.stateNode.implementation!==Z.implementation?(O=Wu(Z,q.mode,_e),O.return=q,O):(O=f(O,Z.children||[]),O.return=q,O)}function pe(q,O,Z,_e,ke){return O===null||O.tag!==7?(O=vr(Z,q.mode,_e,ke),O.return=q,O):(O=f(O,Z),O.return=q,O)}function ge(q,O,Z){if(typeof O=="string"&&O!==""||typeof O=="number")return O=Hu(""+O,q.mode,Z),O.return=q,O;if(typeof O=="object"&&O!==null){switch(O.$$typeof){case F:return Z=ba(O.type,O.key,O.props,null,q.mode,Z),Z.ref=Zs(q,null,O),Z.return=q,Z;case U:return O=Wu(O,q.mode,Z),O.return=q,O;case ue:var _e=O._init;return ge(q,_e(O._payload),Z)}if(Kt(O)||ee(O))return O=vr(O,q.mode,Z,null),O.return=q,O;ia(q,O)}return null}function he(q,O,Z,_e){var ke=O!==null?O.key:null;if(typeof Z=="string"&&Z!==""||typeof Z=="number")return ke!==null?null:I(q,O,""+Z,_e);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case F:return Z.key===ke?z(q,O,Z,_e):null;case U:return Z.key===ke?Q(q,O,Z,_e):null;case ue:return ke=Z._init,he(q,O,ke(Z._payload),_e)}if(Kt(Z)||ee(Z))return ke!==null?null:pe(q,O,Z,_e,null);ia(q,Z)}return null}function be(q,O,Z,_e,ke){if(typeof _e=="string"&&_e!==""||typeof _e=="number")return q=q.get(Z)||null,I(O,q,""+_e,ke);if(typeof _e=="object"&&_e!==null){switch(_e.$$typeof){case F:return q=q.get(_e.key===null?Z:_e.key)||null,z(O,q,_e,ke);case U:return q=q.get(_e.key===null?Z:_e.key)||null,Q(O,q,_e,ke);case ue:var Ge=_e._init;return be(q,O,Z,Ge(_e._payload),ke)}if(Kt(_e)||ee(_e))return q=q.get(Z)||null,pe(O,q,_e,ke,null);ia(O,_e)}return null}function Re(q,O,Z,_e){for(var ke=null,Ge=null,He=O,Xe=O=0,Wt=null;He!==null&&Xe<Z.length;Xe++){He.index>Xe?(Wt=He,He=null):Wt=He.sibling;var st=he(q,He,Z[Xe],_e);if(st===null){He===null&&(He=Wt);break}t&&He&&st.alternate===null&&i(q,He),O=h(st,O,Xe),Ge===null?ke=st:Ge.sibling=st,Ge=st,He=Wt}if(Xe===Z.length)return r(q,He),_t&&ur(q,Xe),ke;if(He===null){for(;Xe<Z.length;Xe++)He=ge(q,Z[Xe],_e),He!==null&&(O=h(He,O,Xe),Ge===null?ke=He:Ge.sibling=He,Ge=He);return _t&&ur(q,Xe),ke}for(He=a(q,He);Xe<Z.length;Xe++)Wt=be(He,q,Xe,Z[Xe],_e),Wt!==null&&(t&&Wt.alternate!==null&&He.delete(Wt.key===null?Xe:Wt.key),O=h(Wt,O,Xe),Ge===null?ke=Wt:Ge.sibling=Wt,Ge=Wt);return t&&He.forEach(function(qi){return i(q,qi)}),_t&&ur(q,Xe),ke}function De(q,O,Z,_e){var ke=ee(Z);if(typeof ke!="function")throw Error(n(150));if(Z=ke.call(Z),Z==null)throw Error(n(151));for(var Ge=ke=null,He=O,Xe=O=0,Wt=null,st=Z.next();He!==null&&!st.done;Xe++,st=Z.next()){He.index>Xe?(Wt=He,He=null):Wt=He.sibling;var qi=he(q,He,st.value,_e);if(qi===null){He===null&&(He=Wt);break}t&&He&&qi.alternate===null&&i(q,He),O=h(qi,O,Xe),Ge===null?ke=qi:Ge.sibling=qi,Ge=qi,He=Wt}if(st.done)return r(q,He),_t&&ur(q,Xe),ke;if(He===null){for(;!st.done;Xe++,st=Z.next())st=ge(q,st.value,_e),st!==null&&(O=h(st,O,Xe),Ge===null?ke=st:Ge.sibling=st,Ge=st);return _t&&ur(q,Xe),ke}for(He=a(q,He);!st.done;Xe++,st=Z.next())st=be(He,q,Xe,st.value,_e),st!==null&&(t&&st.alternate!==null&&He.delete(st.key===null?Xe:st.key),O=h(st,O,Xe),Ge===null?ke=st:Ge.sibling=st,Ge=st);return t&&He.forEach(function(t0){return i(q,t0)}),_t&&ur(q,Xe),ke}function At(q,O,Z,_e){if(typeof Z=="object"&&Z!==null&&Z.type===X&&Z.key===null&&(Z=Z.props.children),typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case F:e:{for(var ke=Z.key,Ge=O;Ge!==null;){if(Ge.key===ke){if(ke=Z.type,ke===X){if(Ge.tag===7){r(q,Ge.sibling),O=f(Ge,Z.props.children),O.return=q,q=O;break e}}else if(Ge.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===ue&&jf(ke)===Ge.type){r(q,Ge.sibling),O=f(Ge,Z.props),O.ref=Zs(q,Ge,Z),O.return=q,q=O;break e}r(q,Ge);break}else i(q,Ge);Ge=Ge.sibling}Z.type===X?(O=vr(Z.props.children,q.mode,_e,Z.key),O.return=q,q=O):(_e=ba(Z.type,Z.key,Z.props,null,q.mode,_e),_e.ref=Zs(q,O,Z),_e.return=q,q=_e)}return S(q);case U:e:{for(Ge=Z.key;O!==null;){if(O.key===Ge)if(O.tag===4&&O.stateNode.containerInfo===Z.containerInfo&&O.stateNode.implementation===Z.implementation){r(q,O.sibling),O=f(O,Z.children||[]),O.return=q,q=O;break e}else{r(q,O);break}else i(q,O);O=O.sibling}O=Wu(Z,q.mode,_e),O.return=q,q=O}return S(q);case ue:return Ge=Z._init,At(q,O,Ge(Z._payload),_e)}if(Kt(Z))return Re(q,O,Z,_e);if(ee(Z))return De(q,O,Z,_e);ia(q,Z)}return typeof Z=="string"&&Z!==""||typeof Z=="number"?(Z=""+Z,O!==null&&O.tag===6?(r(q,O.sibling),O=f(O,Z),O.return=q,q=O):(r(q,O),O=Hu(Z,q.mode,_e),O.return=q,q=O),S(q)):r(q,O)}return At}var $r=qf(!0),$f=qf(!1),ra=Fi(null),sa=null,Yr=null,Jl=null;function eu(){Jl=Yr=sa=null}function tu(t){var i=ra.current;gt(ra),t._currentValue=i}function nu(t,i,r){for(;t!==null;){var a=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,a!==null&&(a.childLanes|=i)):a!==null&&(a.childLanes&i)!==i&&(a.childLanes|=i),t===r)break;t=t.return}}function Zr(t,i){sa=t,Jl=Yr=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(_n=!0),t.firstContext=null)}function Un(t){var i=t._currentValue;if(Jl!==t)if(t={context:t,memoizedValue:i,next:null},Yr===null){if(sa===null)throw Error(n(308));Yr=t,sa.dependencies={lanes:0,firstContext:t}}else Yr=Yr.next=t;return i}var cr=null;function iu(t){cr===null?cr=[t]:cr.push(t)}function Yf(t,i,r,a){var f=i.interleaved;return f===null?(r.next=r,iu(i)):(r.next=f.next,f.next=r),i.interleaved=r,vi(t,a)}function vi(t,i){t.lanes|=i;var r=t.alternate;for(r!==null&&(r.lanes|=i),r=t,t=t.return;t!==null;)t.childLanes|=i,r=t.alternate,r!==null&&(r.childLanes|=i),r=t,t=t.return;return r.tag===3?r.stateNode:null}var Oi=!1;function ru(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Zf(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function _i(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function Bi(t,i,r){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(rt&2)!==0){var f=a.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),a.pending=i,vi(t,r)}return f=a.interleaved,f===null?(i.next=i,iu(a)):(i.next=f.next,f.next=i),a.interleaved=i,vi(t,r)}function oa(t,i,r){if(i=i.updateQueue,i!==null&&(i=i.shared,(r&4194240)!==0)){var a=i.lanes;a&=t.pendingLanes,r|=a,i.lanes=r,_l(t,r)}}function Kf(t,i){var r=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,r===a)){var f=null,h=null;if(r=r.firstBaseUpdate,r!==null){do{var S={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};h===null?f=h=S:h=h.next=S,r=r.next}while(r!==null);h===null?f=h=i:h=h.next=i}else f=h=i;r={baseState:a.baseState,firstBaseUpdate:f,lastBaseUpdate:h,shared:a.shared,effects:a.effects},t.updateQueue=r;return}t=r.lastBaseUpdate,t===null?r.firstBaseUpdate=i:t.next=i,r.lastBaseUpdate=i}function aa(t,i,r,a){var f=t.updateQueue;Oi=!1;var h=f.firstBaseUpdate,S=f.lastBaseUpdate,I=f.shared.pending;if(I!==null){f.shared.pending=null;var z=I,Q=z.next;z.next=null,S===null?h=Q:S.next=Q,S=z;var pe=t.alternate;pe!==null&&(pe=pe.updateQueue,I=pe.lastBaseUpdate,I!==S&&(I===null?pe.firstBaseUpdate=Q:I.next=Q,pe.lastBaseUpdate=z))}if(h!==null){var ge=f.baseState;S=0,pe=Q=z=null,I=h;do{var he=I.lane,be=I.eventTime;if((a&he)===he){pe!==null&&(pe=pe.next={eventTime:be,lane:0,tag:I.tag,payload:I.payload,callback:I.callback,next:null});e:{var Re=t,De=I;switch(he=i,be=r,De.tag){case 1:if(Re=De.payload,typeof Re=="function"){ge=Re.call(be,ge,he);break e}ge=Re;break e;case 3:Re.flags=Re.flags&-65537|128;case 0:if(Re=De.payload,he=typeof Re=="function"?Re.call(be,ge,he):Re,he==null)break e;ge=Y({},ge,he);break e;case 2:Oi=!0}}I.callback!==null&&I.lane!==0&&(t.flags|=64,he=f.effects,he===null?f.effects=[I]:he.push(I))}else be={eventTime:be,lane:he,tag:I.tag,payload:I.payload,callback:I.callback,next:null},pe===null?(Q=pe=be,z=ge):pe=pe.next=be,S|=he;if(I=I.next,I===null){if(I=f.shared.pending,I===null)break;he=I,I=he.next,he.next=null,f.lastBaseUpdate=he,f.shared.pending=null}}while(!0);if(pe===null&&(z=ge),f.baseState=z,f.firstBaseUpdate=Q,f.lastBaseUpdate=pe,i=f.shared.interleaved,i!==null){f=i;do S|=f.lane,f=f.next;while(f!==i)}else h===null&&(f.shared.lanes=0);hr|=S,t.lanes=S,t.memoizedState=ge}}function Qf(t,i,r){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var a=t[i],f=a.callback;if(f!==null){if(a.callback=null,a=r,typeof f!="function")throw Error(n(191,f));f.call(a)}}}var Ks={},ri=Fi(Ks),Qs=Fi(Ks),Js=Fi(Ks);function fr(t){if(t===Ks)throw Error(n(174));return t}function su(t,i){switch(ft(Js,i),ft(Qs,t),ft(ri,Ks),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ce(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=Ce(i,t)}gt(ri),ft(ri,i)}function Kr(){gt(ri),gt(Qs),gt(Js)}function Jf(t){fr(Js.current);var i=fr(ri.current),r=Ce(i,t.type);i!==r&&(ft(Qs,t),ft(ri,r))}function ou(t){Qs.current===t&&(gt(ri),gt(Qs))}var St=Fi(0);function la(t){for(var i=t;i!==null;){if(i.tag===13){var r=i.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var au=[];function lu(){for(var t=0;t<au.length;t++)au[t]._workInProgressVersionPrimary=null;au.length=0}var ua=T.ReactCurrentDispatcher,uu=T.ReactCurrentBatchConfig,dr=0,Mt=null,Nt=null,Gt=null,ca=!1,eo=!1,to=0,wg=0;function tn(){throw Error(n(321))}function cu(t,i){if(i===null)return!1;for(var r=0;r<i.length&&r<t.length;r++)if(!Hn(t[r],i[r]))return!1;return!0}function fu(t,i,r,a,f,h){if(dr=h,Mt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,ua.current=t===null||t.memoizedState===null?bg:Ag,t=r(a,f),eo){h=0;do{if(eo=!1,to=0,25<=h)throw Error(n(301));h+=1,Gt=Nt=null,i.updateQueue=null,ua.current=Lg,t=r(a,f)}while(eo)}if(ua.current=ha,i=Nt!==null&&Nt.next!==null,dr=0,Gt=Nt=Mt=null,ca=!1,i)throw Error(n(300));return t}function du(){var t=to!==0;return to=0,t}function si(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Gt===null?Mt.memoizedState=Gt=t:Gt=Gt.next=t,Gt}function On(){if(Nt===null){var t=Mt.alternate;t=t!==null?t.memoizedState:null}else t=Nt.next;var i=Gt===null?Mt.memoizedState:Gt.next;if(i!==null)Gt=i,Nt=t;else{if(t===null)throw Error(n(310));Nt=t,t={memoizedState:Nt.memoizedState,baseState:Nt.baseState,baseQueue:Nt.baseQueue,queue:Nt.queue,next:null},Gt===null?Mt.memoizedState=Gt=t:Gt=Gt.next=t}return Gt}function no(t,i){return typeof i=="function"?i(t):i}function hu(t){var i=On(),r=i.queue;if(r===null)throw Error(n(311));r.lastRenderedReducer=t;var a=Nt,f=a.baseQueue,h=r.pending;if(h!==null){if(f!==null){var S=f.next;f.next=h.next,h.next=S}a.baseQueue=f=h,r.pending=null}if(f!==null){h=f.next,a=a.baseState;var I=S=null,z=null,Q=h;do{var pe=Q.lane;if((dr&pe)===pe)z!==null&&(z=z.next={lane:0,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),a=Q.hasEagerState?Q.eagerState:t(a,Q.action);else{var ge={lane:pe,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null};z===null?(I=z=ge,S=a):z=z.next=ge,Mt.lanes|=pe,hr|=pe}Q=Q.next}while(Q!==null&&Q!==h);z===null?S=a:z.next=I,Hn(a,i.memoizedState)||(_n=!0),i.memoizedState=a,i.baseState=S,i.baseQueue=z,r.lastRenderedState=a}if(t=r.interleaved,t!==null){f=t;do h=f.lane,Mt.lanes|=h,hr|=h,f=f.next;while(f!==t)}else f===null&&(r.lanes=0);return[i.memoizedState,r.dispatch]}function pu(t){var i=On(),r=i.queue;if(r===null)throw Error(n(311));r.lastRenderedReducer=t;var a=r.dispatch,f=r.pending,h=i.memoizedState;if(f!==null){r.pending=null;var S=f=f.next;do h=t(h,S.action),S=S.next;while(S!==f);Hn(h,i.memoizedState)||(_n=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),r.lastRenderedState=h}return[h,a]}function ed(){}function td(t,i){var r=Mt,a=On(),f=i(),h=!Hn(a.memoizedState,f);if(h&&(a.memoizedState=f,_n=!0),a=a.queue,mu(rd.bind(null,r,a,t),[t]),a.getSnapshot!==i||h||Gt!==null&&Gt.memoizedState.tag&1){if(r.flags|=2048,io(9,id.bind(null,r,a,f,i),void 0,null),Ht===null)throw Error(n(349));(dr&30)!==0||nd(r,i,f)}return f}function nd(t,i,r){t.flags|=16384,t={getSnapshot:i,value:r},i=Mt.updateQueue,i===null?(i={lastEffect:null,stores:null},Mt.updateQueue=i,i.stores=[t]):(r=i.stores,r===null?i.stores=[t]:r.push(t))}function id(t,i,r,a){i.value=r,i.getSnapshot=a,sd(i)&&od(t)}function rd(t,i,r){return r(function(){sd(i)&&od(t)})}function sd(t){var i=t.getSnapshot;t=t.value;try{var r=i();return!Hn(t,r)}catch{return!0}}function od(t){var i=vi(t,1);i!==null&&$n(i,t,1,-1)}function ad(t){var i=si();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:no,lastRenderedState:t},i.queue=t,t=t.dispatch=Cg.bind(null,Mt,t),[i.memoizedState,t]}function io(t,i,r,a){return t={tag:t,create:i,destroy:r,deps:a,next:null},i=Mt.updateQueue,i===null?(i={lastEffect:null,stores:null},Mt.updateQueue=i,i.lastEffect=t.next=t):(r=i.lastEffect,r===null?i.lastEffect=t.next=t:(a=r.next,r.next=t,t.next=a,i.lastEffect=t)),t}function ld(){return On().memoizedState}function fa(t,i,r,a){var f=si();Mt.flags|=t,f.memoizedState=io(1|i,r,void 0,a===void 0?null:a)}function da(t,i,r,a){var f=On();a=a===void 0?null:a;var h=void 0;if(Nt!==null){var S=Nt.memoizedState;if(h=S.destroy,a!==null&&cu(a,S.deps)){f.memoizedState=io(i,r,h,a);return}}Mt.flags|=t,f.memoizedState=io(1|i,r,h,a)}function ud(t,i){return fa(8390656,8,t,i)}function mu(t,i){return da(2048,8,t,i)}function cd(t,i){return da(4,2,t,i)}function fd(t,i){return da(4,4,t,i)}function dd(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function hd(t,i,r){return r=r!=null?r.concat([t]):null,da(4,4,dd.bind(null,i,t),r)}function gu(){}function pd(t,i){var r=On();i=i===void 0?null:i;var a=r.memoizedState;return a!==null&&i!==null&&cu(i,a[1])?a[0]:(r.memoizedState=[t,i],t)}function md(t,i){var r=On();i=i===void 0?null:i;var a=r.memoizedState;return a!==null&&i!==null&&cu(i,a[1])?a[0]:(t=t(),r.memoizedState=[t,i],t)}function gd(t,i,r){return(dr&21)===0?(t.baseState&&(t.baseState=!1,_n=!0),t.memoizedState=r):(Hn(r,i)||(r=Xc(),Mt.lanes|=r,hr|=r,t.baseState=!0),i)}function Eg(t,i){var r=at;at=r!==0&&4>r?r:4,t(!0);var a=uu.transition;uu.transition={};try{t(!1),i()}finally{at=r,uu.transition=a}}function vd(){return On().memoizedState}function Tg(t,i,r){var a=Wi(t);if(r={lane:a,action:r,hasEagerState:!1,eagerState:null,next:null},_d(t))xd(i,r);else if(r=Yf(t,i,r,a),r!==null){var f=cn();$n(r,t,a,f),yd(r,i,a)}}function Cg(t,i,r){var a=Wi(t),f={lane:a,action:r,hasEagerState:!1,eagerState:null,next:null};if(_d(t))xd(i,f);else{var h=t.alternate;if(t.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var S=i.lastRenderedState,I=h(S,r);if(f.hasEagerState=!0,f.eagerState=I,Hn(I,S)){var z=i.interleaved;z===null?(f.next=f,iu(i)):(f.next=z.next,z.next=f),i.interleaved=f;return}}catch{}finally{}r=Yf(t,i,f,a),r!==null&&(f=cn(),$n(r,t,a,f),yd(r,i,a))}}function _d(t){var i=t.alternate;return t===Mt||i!==null&&i===Mt}function xd(t,i){eo=ca=!0;var r=t.pending;r===null?i.next=i:(i.next=r.next,r.next=i),t.pending=i}function yd(t,i,r){if((r&4194240)!==0){var a=i.lanes;a&=t.pendingLanes,r|=a,i.lanes=r,_l(t,r)}}var ha={readContext:Un,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useInsertionEffect:tn,useLayoutEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useMutableSource:tn,useSyncExternalStore:tn,useId:tn,unstable_isNewReconciler:!1},bg={readContext:Un,useCallback:function(t,i){return si().memoizedState=[t,i===void 0?null:i],t},useContext:Un,useEffect:ud,useImperativeHandle:function(t,i,r){return r=r!=null?r.concat([t]):null,fa(4194308,4,dd.bind(null,i,t),r)},useLayoutEffect:function(t,i){return fa(4194308,4,t,i)},useInsertionEffect:function(t,i){return fa(4,2,t,i)},useMemo:function(t,i){var r=si();return i=i===void 0?null:i,t=t(),r.memoizedState=[t,i],t},useReducer:function(t,i,r){var a=si();return i=r!==void 0?r(i):i,a.memoizedState=a.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},a.queue=t,t=t.dispatch=Tg.bind(null,Mt,t),[a.memoizedState,t]},useRef:function(t){var i=si();return t={current:t},i.memoizedState=t},useState:ad,useDebugValue:gu,useDeferredValue:function(t){return si().memoizedState=t},useTransition:function(){var t=ad(!1),i=t[0];return t=Eg.bind(null,t[1]),si().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,r){var a=Mt,f=si();if(_t){if(r===void 0)throw Error(n(407));r=r()}else{if(r=i(),Ht===null)throw Error(n(349));(dr&30)!==0||nd(a,i,r)}f.memoizedState=r;var h={value:r,getSnapshot:i};return f.queue=h,ud(rd.bind(null,a,h,t),[t]),a.flags|=2048,io(9,id.bind(null,a,h,r,i),void 0,null),r},useId:function(){var t=si(),i=Ht.identifierPrefix;if(_t){var r=gi,a=mi;r=(a&~(1<<32-pt(a)-1)).toString(32)+r,i=":"+i+"R"+r,r=to++,0<r&&(i+="H"+r.toString(32)),i+=":"}else r=wg++,i=":"+i+"r"+r.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},Ag={readContext:Un,useCallback:pd,useContext:Un,useEffect:mu,useImperativeHandle:hd,useInsertionEffect:cd,useLayoutEffect:fd,useMemo:md,useReducer:hu,useRef:ld,useState:function(){return hu(no)},useDebugValue:gu,useDeferredValue:function(t){var i=On();return gd(i,Nt.memoizedState,t)},useTransition:function(){var t=hu(no)[0],i=On().memoizedState;return[t,i]},useMutableSource:ed,useSyncExternalStore:td,useId:vd,unstable_isNewReconciler:!1},Lg={readContext:Un,useCallback:pd,useContext:Un,useEffect:mu,useImperativeHandle:hd,useInsertionEffect:cd,useLayoutEffect:fd,useMemo:md,useReducer:pu,useRef:ld,useState:function(){return pu(no)},useDebugValue:gu,useDeferredValue:function(t){var i=On();return Nt===null?i.memoizedState=t:gd(i,Nt.memoizedState,t)},useTransition:function(){var t=pu(no)[0],i=On().memoizedState;return[t,i]},useMutableSource:ed,useSyncExternalStore:td,useId:vd,unstable_isNewReconciler:!1};function Xn(t,i){if(t&&t.defaultProps){i=Y({},i),t=t.defaultProps;for(var r in t)i[r]===void 0&&(i[r]=t[r]);return i}return i}function vu(t,i,r,a){i=t.memoizedState,r=r(a,i),r=r==null?i:Y({},i,r),t.memoizedState=r,t.lanes===0&&(t.updateQueue.baseState=r)}var pa={isMounted:function(t){return(t=t._reactInternals)?je(t)===t:!1},enqueueSetState:function(t,i,r){t=t._reactInternals;var a=cn(),f=Wi(t),h=_i(a,f);h.payload=i,r!=null&&(h.callback=r),i=Bi(t,h,f),i!==null&&($n(i,t,f,a),oa(i,t,f))},enqueueReplaceState:function(t,i,r){t=t._reactInternals;var a=cn(),f=Wi(t),h=_i(a,f);h.tag=1,h.payload=i,r!=null&&(h.callback=r),i=Bi(t,h,f),i!==null&&($n(i,t,f,a),oa(i,t,f))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var r=cn(),a=Wi(t),f=_i(r,a);f.tag=2,i!=null&&(f.callback=i),i=Bi(t,f,a),i!==null&&($n(i,t,a,r),oa(i,t,a))}};function Sd(t,i,r,a,f,h,S){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,h,S):i.prototype&&i.prototype.isPureReactComponent?!Hs(r,a)||!Hs(f,h):!0}function Md(t,i,r){var a=!1,f=zi,h=i.contextType;return typeof h=="object"&&h!==null?h=Un(h):(f=vn(i)?ar:en.current,a=i.contextTypes,h=(a=a!=null)?Wr(t,f):zi),i=new i(r,h),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=pa,t.stateNode=i,i._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=f,t.__reactInternalMemoizedMaskedChildContext=h),i}function wd(t,i,r,a){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(r,a),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(r,a),i.state!==t&&pa.enqueueReplaceState(i,i.state,null)}function _u(t,i,r,a){var f=t.stateNode;f.props=r,f.state=t.memoizedState,f.refs={},ru(t);var h=i.contextType;typeof h=="object"&&h!==null?f.context=Un(h):(h=vn(i)?ar:en.current,f.context=Wr(t,h)),f.state=t.memoizedState,h=i.getDerivedStateFromProps,typeof h=="function"&&(vu(t,i,h,r),f.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&pa.enqueueReplaceState(f,f.state,null),aa(t,r,f,a),f.state=t.memoizedState),typeof f.componentDidMount=="function"&&(t.flags|=4194308)}function Qr(t,i){try{var r="",a=i;do r+=H(a),a=a.return;while(a);var f=r}catch(h){f=`
Error generating stack: `+h.message+`
`+h.stack}return{value:t,source:i,stack:f,digest:null}}function xu(t,i,r){return{value:t,source:null,stack:r??null,digest:i??null}}function yu(t,i){try{console.error(i.value)}catch(r){setTimeout(function(){throw r})}}var Rg=typeof WeakMap=="function"?WeakMap:Map;function Ed(t,i,r){r=_i(-1,r),r.tag=3,r.payload={element:null};var a=i.value;return r.callback=function(){Sa||(Sa=!0,ku=a),yu(t,i)},r}function Td(t,i,r){r=_i(-1,r),r.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var f=i.value;r.payload=function(){return a(f)},r.callback=function(){yu(t,i)}}var h=t.stateNode;return h!==null&&typeof h.componentDidCatch=="function"&&(r.callback=function(){yu(t,i),typeof a!="function"&&(Gi===null?Gi=new Set([this]):Gi.add(this));var S=i.stack;this.componentDidCatch(i.value,{componentStack:S!==null?S:""})}),r}function Cd(t,i,r){var a=t.pingCache;if(a===null){a=t.pingCache=new Rg;var f=new Set;a.set(i,f)}else f=a.get(i),f===void 0&&(f=new Set,a.set(i,f));f.has(r)||(f.add(r),t=Wg.bind(null,t,i,r),i.then(t,t))}function bd(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function Ad(t,i,r,a,f){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(i=_i(-1,1),i.tag=2,Bi(r,i,1))),r.lanes|=1),t):(t.flags|=65536,t.lanes=f,t)}var Pg=T.ReactCurrentOwner,_n=!1;function un(t,i,r,a){i.child=t===null?$f(i,null,r,a):$r(i,t.child,r,a)}function Ld(t,i,r,a,f){r=r.render;var h=i.ref;return Zr(i,f),a=fu(t,i,r,a,h,f),r=du(),t!==null&&!_n?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,xi(t,i,f)):(_t&&r&&$l(i),i.flags|=1,un(t,i,a,f),i.child)}function Rd(t,i,r,a,f){if(t===null){var h=r.type;return typeof h=="function"&&!Gu(h)&&h.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(i.tag=15,i.type=h,Pd(t,i,h,a,f)):(t=ba(r.type,null,a,i,i.mode,f),t.ref=i.ref,t.return=i,i.child=t)}if(h=t.child,(t.lanes&f)===0){var S=h.memoizedProps;if(r=r.compare,r=r!==null?r:Hs,r(S,a)&&t.ref===i.ref)return xi(t,i,f)}return i.flags|=1,t=ji(h,a),t.ref=i.ref,t.return=i,i.child=t}function Pd(t,i,r,a,f){if(t!==null){var h=t.memoizedProps;if(Hs(h,a)&&t.ref===i.ref)if(_n=!1,i.pendingProps=a=h,(t.lanes&f)!==0)(t.flags&131072)!==0&&(_n=!0);else return i.lanes=t.lanes,xi(t,i,f)}return Su(t,i,r,a,f)}function Dd(t,i,r){var a=i.pendingProps,f=a.children,h=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},ft(es,An),An|=r;else{if((r&1073741824)===0)return t=h!==null?h.baseLanes|r:r,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,ft(es,An),An|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=h!==null?h.baseLanes:r,ft(es,An),An|=a}else h!==null?(a=h.baseLanes|r,i.memoizedState=null):a=r,ft(es,An),An|=a;return un(t,i,f,r),i.child}function Id(t,i){var r=i.ref;(t===null&&r!==null||t!==null&&t.ref!==r)&&(i.flags|=512,i.flags|=2097152)}function Su(t,i,r,a,f){var h=vn(r)?ar:en.current;return h=Wr(i,h),Zr(i,f),r=fu(t,i,r,a,h,f),a=du(),t!==null&&!_n?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,xi(t,i,f)):(_t&&a&&$l(i),i.flags|=1,un(t,i,r,f),i.child)}function Nd(t,i,r,a,f){if(vn(r)){var h=!0;Qo(i)}else h=!1;if(Zr(i,f),i.stateNode===null)ga(t,i),Md(i,r,a),_u(i,r,a,f),a=!0;else if(t===null){var S=i.stateNode,I=i.memoizedProps;S.props=I;var z=S.context,Q=r.contextType;typeof Q=="object"&&Q!==null?Q=Un(Q):(Q=vn(r)?ar:en.current,Q=Wr(i,Q));var pe=r.getDerivedStateFromProps,ge=typeof pe=="function"||typeof S.getSnapshotBeforeUpdate=="function";ge||typeof S.UNSAFE_componentWillReceiveProps!="function"&&typeof S.componentWillReceiveProps!="function"||(I!==a||z!==Q)&&wd(i,S,a,Q),Oi=!1;var he=i.memoizedState;S.state=he,aa(i,a,S,f),z=i.memoizedState,I!==a||he!==z||gn.current||Oi?(typeof pe=="function"&&(vu(i,r,pe,a),z=i.memoizedState),(I=Oi||Sd(i,r,I,a,he,z,Q))?(ge||typeof S.UNSAFE_componentWillMount!="function"&&typeof S.componentWillMount!="function"||(typeof S.componentWillMount=="function"&&S.componentWillMount(),typeof S.UNSAFE_componentWillMount=="function"&&S.UNSAFE_componentWillMount()),typeof S.componentDidMount=="function"&&(i.flags|=4194308)):(typeof S.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=a,i.memoizedState=z),S.props=a,S.state=z,S.context=Q,a=I):(typeof S.componentDidMount=="function"&&(i.flags|=4194308),a=!1)}else{S=i.stateNode,Zf(t,i),I=i.memoizedProps,Q=i.type===i.elementType?I:Xn(i.type,I),S.props=Q,ge=i.pendingProps,he=S.context,z=r.contextType,typeof z=="object"&&z!==null?z=Un(z):(z=vn(r)?ar:en.current,z=Wr(i,z));var be=r.getDerivedStateFromProps;(pe=typeof be=="function"||typeof S.getSnapshotBeforeUpdate=="function")||typeof S.UNSAFE_componentWillReceiveProps!="function"&&typeof S.componentWillReceiveProps!="function"||(I!==ge||he!==z)&&wd(i,S,a,z),Oi=!1,he=i.memoizedState,S.state=he,aa(i,a,S,f);var Re=i.memoizedState;I!==ge||he!==Re||gn.current||Oi?(typeof be=="function"&&(vu(i,r,be,a),Re=i.memoizedState),(Q=Oi||Sd(i,r,Q,a,he,Re,z)||!1)?(pe||typeof S.UNSAFE_componentWillUpdate!="function"&&typeof S.componentWillUpdate!="function"||(typeof S.componentWillUpdate=="function"&&S.componentWillUpdate(a,Re,z),typeof S.UNSAFE_componentWillUpdate=="function"&&S.UNSAFE_componentWillUpdate(a,Re,z)),typeof S.componentDidUpdate=="function"&&(i.flags|=4),typeof S.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof S.componentDidUpdate!="function"||I===t.memoizedProps&&he===t.memoizedState||(i.flags|=4),typeof S.getSnapshotBeforeUpdate!="function"||I===t.memoizedProps&&he===t.memoizedState||(i.flags|=1024),i.memoizedProps=a,i.memoizedState=Re),S.props=a,S.state=Re,S.context=z,a=Q):(typeof S.componentDidUpdate!="function"||I===t.memoizedProps&&he===t.memoizedState||(i.flags|=4),typeof S.getSnapshotBeforeUpdate!="function"||I===t.memoizedProps&&he===t.memoizedState||(i.flags|=1024),a=!1)}return Mu(t,i,r,a,h,f)}function Mu(t,i,r,a,f,h){Id(t,i);var S=(i.flags&128)!==0;if(!a&&!S)return f&&Of(i,r,!1),xi(t,i,h);a=i.stateNode,Pg.current=i;var I=S&&typeof r.getDerivedStateFromError!="function"?null:a.render();return i.flags|=1,t!==null&&S?(i.child=$r(i,t.child,null,h),i.child=$r(i,null,I,h)):un(t,i,I,h),i.memoizedState=a.state,f&&Of(i,r,!0),i.child}function kd(t){var i=t.stateNode;i.pendingContext?zf(t,i.pendingContext,i.pendingContext!==i.context):i.context&&zf(t,i.context,!1),su(t,i.containerInfo)}function Fd(t,i,r,a,f){return qr(),Ql(f),i.flags|=256,un(t,i,r,a),i.child}var wu={dehydrated:null,treeContext:null,retryLane:0};function Eu(t){return{baseLanes:t,cachePool:null,transitions:null}}function zd(t,i,r){var a=i.pendingProps,f=St.current,h=!1,S=(i.flags&128)!==0,I;if((I=S)||(I=t!==null&&t.memoizedState===null?!1:(f&2)!==0),I?(h=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(f|=1),ft(St,f&1),t===null)return Kl(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(S=a.children,t=a.fallback,h?(a=i.mode,h=i.child,S={mode:"hidden",children:S},(a&1)===0&&h!==null?(h.childLanes=0,h.pendingProps=S):h=Aa(S,a,0,null),t=vr(t,a,r,null),h.return=i,t.return=i,h.sibling=t,i.child=h,i.child.memoizedState=Eu(r),i.memoizedState=wu,t):Tu(i,S));if(f=t.memoizedState,f!==null&&(I=f.dehydrated,I!==null))return Dg(t,i,S,a,I,f,r);if(h){h=a.fallback,S=i.mode,f=t.child,I=f.sibling;var z={mode:"hidden",children:a.children};return(S&1)===0&&i.child!==f?(a=i.child,a.childLanes=0,a.pendingProps=z,i.deletions=null):(a=ji(f,z),a.subtreeFlags=f.subtreeFlags&14680064),I!==null?h=ji(I,h):(h=vr(h,S,r,null),h.flags|=2),h.return=i,a.return=i,a.sibling=h,i.child=a,a=h,h=i.child,S=t.child.memoizedState,S=S===null?Eu(r):{baseLanes:S.baseLanes|r,cachePool:null,transitions:S.transitions},h.memoizedState=S,h.childLanes=t.childLanes&~r,i.memoizedState=wu,a}return h=t.child,t=h.sibling,a=ji(h,{mode:"visible",children:a.children}),(i.mode&1)===0&&(a.lanes=r),a.return=i,a.sibling=null,t!==null&&(r=i.deletions,r===null?(i.deletions=[t],i.flags|=16):r.push(t)),i.child=a,i.memoizedState=null,a}function Tu(t,i){return i=Aa({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function ma(t,i,r,a){return a!==null&&Ql(a),$r(i,t.child,null,r),t=Tu(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function Dg(t,i,r,a,f,h,S){if(r)return i.flags&256?(i.flags&=-257,a=xu(Error(n(422))),ma(t,i,S,a)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(h=a.fallback,f=i.mode,a=Aa({mode:"visible",children:a.children},f,0,null),h=vr(h,f,S,null),h.flags|=2,a.return=i,h.return=i,a.sibling=h,i.child=a,(i.mode&1)!==0&&$r(i,t.child,null,S),i.child.memoizedState=Eu(S),i.memoizedState=wu,h);if((i.mode&1)===0)return ma(t,i,S,null);if(f.data==="$!"){if(a=f.nextSibling&&f.nextSibling.dataset,a)var I=a.dgst;return a=I,h=Error(n(419)),a=xu(h,a,void 0),ma(t,i,S,a)}if(I=(S&t.childLanes)!==0,_n||I){if(a=Ht,a!==null){switch(S&-S){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(a.suspendedLanes|S))!==0?0:f,f!==0&&f!==h.retryLane&&(h.retryLane=f,vi(t,f),$n(a,t,f,-1))}return Vu(),a=xu(Error(n(421))),ma(t,i,S,a)}return f.data==="$?"?(i.flags|=128,i.child=t.child,i=Xg.bind(null,t),f._reactRetry=i,null):(t=h.treeContext,bn=ki(f.nextSibling),Cn=i,_t=!0,Wn=null,t!==null&&(Fn[zn++]=mi,Fn[zn++]=gi,Fn[zn++]=lr,mi=t.id,gi=t.overflow,lr=i),i=Tu(i,a.children),i.flags|=4096,i)}function Ud(t,i,r){t.lanes|=i;var a=t.alternate;a!==null&&(a.lanes|=i),nu(t.return,i,r)}function Cu(t,i,r,a,f){var h=t.memoizedState;h===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:a,tail:r,tailMode:f}:(h.isBackwards=i,h.rendering=null,h.renderingStartTime=0,h.last=a,h.tail=r,h.tailMode=f)}function Od(t,i,r){var a=i.pendingProps,f=a.revealOrder,h=a.tail;if(un(t,i,a.children,r),a=St.current,(a&2)!==0)a=a&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ud(t,r,i);else if(t.tag===19)Ud(t,r,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(ft(St,a),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(r=i.child,f=null;r!==null;)t=r.alternate,t!==null&&la(t)===null&&(f=r),r=r.sibling;r=f,r===null?(f=i.child,i.child=null):(f=r.sibling,r.sibling=null),Cu(i,!1,f,r,h);break;case"backwards":for(r=null,f=i.child,i.child=null;f!==null;){if(t=f.alternate,t!==null&&la(t)===null){i.child=f;break}t=f.sibling,f.sibling=r,r=f,f=t}Cu(i,!0,r,null,h);break;case"together":Cu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ga(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function xi(t,i,r){if(t!==null&&(i.dependencies=t.dependencies),hr|=i.lanes,(r&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,r=ji(t,t.pendingProps),i.child=r,r.return=i;t.sibling!==null;)t=t.sibling,r=r.sibling=ji(t,t.pendingProps),r.return=i;r.sibling=null}return i.child}function Ig(t,i,r){switch(i.tag){case 3:kd(i),qr();break;case 5:Jf(i);break;case 1:vn(i.type)&&Qo(i);break;case 4:su(i,i.stateNode.containerInfo);break;case 10:var a=i.type._context,f=i.memoizedProps.value;ft(ra,a._currentValue),a._currentValue=f;break;case 13:if(a=i.memoizedState,a!==null)return a.dehydrated!==null?(ft(St,St.current&1),i.flags|=128,null):(r&i.child.childLanes)!==0?zd(t,i,r):(ft(St,St.current&1),t=xi(t,i,r),t!==null?t.sibling:null);ft(St,St.current&1);break;case 19:if(a=(r&i.childLanes)!==0,(t.flags&128)!==0){if(a)return Od(t,i,r);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),ft(St,St.current),a)break;return null;case 22:case 23:return i.lanes=0,Dd(t,i,r)}return xi(t,i,r)}var Bd,bu,Vd,Gd;Bd=function(t,i){for(var r=i.child;r!==null;){if(r.tag===5||r.tag===6)t.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break;for(;r.sibling===null;){if(r.return===null||r.return===i)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},bu=function(){},Vd=function(t,i,r,a){var f=t.memoizedProps;if(f!==a){t=i.stateNode,fr(ri.current);var h=null;switch(r){case"input":f=Dt(t,f),a=Dt(t,a),h=[];break;case"select":f=Y({},f,{value:void 0}),a=Y({},a,{value:void 0}),h=[];break;case"textarea":f=P(t,f),a=P(t,a),h=[];break;default:typeof f.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=Yo)}tt(r,a);var S;r=null;for(Q in f)if(!a.hasOwnProperty(Q)&&f.hasOwnProperty(Q)&&f[Q]!=null)if(Q==="style"){var I=f[Q];for(S in I)I.hasOwnProperty(S)&&(r||(r={}),r[S]="")}else Q!=="dangerouslySetInnerHTML"&&Q!=="children"&&Q!=="suppressContentEditableWarning"&&Q!=="suppressHydrationWarning"&&Q!=="autoFocus"&&(o.hasOwnProperty(Q)?h||(h=[]):(h=h||[]).push(Q,null));for(Q in a){var z=a[Q];if(I=f?.[Q],a.hasOwnProperty(Q)&&z!==I&&(z!=null||I!=null))if(Q==="style")if(I){for(S in I)!I.hasOwnProperty(S)||z&&z.hasOwnProperty(S)||(r||(r={}),r[S]="");for(S in z)z.hasOwnProperty(S)&&I[S]!==z[S]&&(r||(r={}),r[S]=z[S])}else r||(h||(h=[]),h.push(Q,r)),r=z;else Q==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,I=I?I.__html:void 0,z!=null&&I!==z&&(h=h||[]).push(Q,z)):Q==="children"?typeof z!="string"&&typeof z!="number"||(h=h||[]).push(Q,""+z):Q!=="suppressContentEditableWarning"&&Q!=="suppressHydrationWarning"&&(o.hasOwnProperty(Q)?(z!=null&&Q==="onScroll"&&mt("scroll",t),h||I===z||(h=[])):(h=h||[]).push(Q,z))}r&&(h=h||[]).push("style",r);var Q=h;(i.updateQueue=Q)&&(i.flags|=4)}},Gd=function(t,i,r,a){r!==a&&(i.flags|=4)};function ro(t,i){if(!_t)switch(t.tailMode){case"hidden":i=t.tail;for(var r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?t.tail=null:r.sibling=null;break;case"collapsed":r=t.tail;for(var a=null;r!==null;)r.alternate!==null&&(a=r),r=r.sibling;a===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function nn(t){var i=t.alternate!==null&&t.alternate.child===t.child,r=0,a=0;if(i)for(var f=t.child;f!==null;)r|=f.lanes|f.childLanes,a|=f.subtreeFlags&14680064,a|=f.flags&14680064,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)r|=f.lanes|f.childLanes,a|=f.subtreeFlags,a|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=a,t.childLanes=r,i}function Ng(t,i,r){var a=i.pendingProps;switch(Yl(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return nn(i),null;case 1:return vn(i.type)&&Ko(),nn(i),null;case 3:return a=i.stateNode,Kr(),gt(gn),gt(en),lu(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(na(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Wn!==null&&(Uu(Wn),Wn=null))),bu(t,i),nn(i),null;case 5:ou(i);var f=fr(Js.current);if(r=i.type,t!==null&&i.stateNode!=null)Vd(t,i,r,a,f),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!a){if(i.stateNode===null)throw Error(n(166));return nn(i),null}if(t=fr(ri.current),na(i)){a=i.stateNode,r=i.type;var h=i.memoizedProps;switch(a[ii]=i,a[$s]=h,t=(i.mode&1)!==0,r){case"dialog":mt("cancel",a),mt("close",a);break;case"iframe":case"object":case"embed":mt("load",a);break;case"video":case"audio":for(f=0;f<Xs.length;f++)mt(Xs[f],a);break;case"source":mt("error",a);break;case"img":case"image":case"link":mt("error",a),mt("load",a);break;case"details":mt("toggle",a);break;case"input":mn(a,h),mt("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!h.multiple},mt("invalid",a);break;case"textarea":w(a,h),mt("invalid",a)}tt(r,h),f=null;for(var S in h)if(h.hasOwnProperty(S)){var I=h[S];S==="children"?typeof I=="string"?a.textContent!==I&&(h.suppressHydrationWarning!==!0&&$o(a.textContent,I,t),f=["children",I]):typeof I=="number"&&a.textContent!==""+I&&(h.suppressHydrationWarning!==!0&&$o(a.textContent,I,t),f=["children",""+I]):o.hasOwnProperty(S)&&I!=null&&S==="onScroll"&&mt("scroll",a)}switch(r){case"input":$e(a),dt(a,h,!0);break;case"textarea":$e(a),Me(a);break;case"select":case"option":break;default:typeof h.onClick=="function"&&(a.onclick=Yo)}a=f,i.updateQueue=a,a!==null&&(i.flags|=4)}else{S=f.nodeType===9?f:f.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=we(r)),t==="http://www.w3.org/1999/xhtml"?r==="script"?(t=S.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=S.createElement(r,{is:a.is}):(t=S.createElement(r),r==="select"&&(S=t,a.multiple?S.multiple=!0:a.size&&(S.size=a.size))):t=S.createElementNS(t,r),t[ii]=i,t[$s]=a,Bd(t,i,!1,!1),i.stateNode=t;e:{switch(S=ct(r,a),r){case"dialog":mt("cancel",t),mt("close",t),f=a;break;case"iframe":case"object":case"embed":mt("load",t),f=a;break;case"video":case"audio":for(f=0;f<Xs.length;f++)mt(Xs[f],t);f=a;break;case"source":mt("error",t),f=a;break;case"img":case"image":case"link":mt("error",t),mt("load",t),f=a;break;case"details":mt("toggle",t),f=a;break;case"input":mn(t,a),f=Dt(t,a),mt("invalid",t);break;case"option":f=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},f=Y({},a,{value:void 0}),mt("invalid",t);break;case"textarea":w(t,a),f=P(t,a),mt("invalid",t);break;default:f=a}tt(r,f),I=f;for(h in I)if(I.hasOwnProperty(h)){var z=I[h];h==="style"?Ve(t,z):h==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&Ae(t,z)):h==="children"?typeof z=="string"?(r!=="textarea"||z!=="")&&fe(t,z):typeof z=="number"&&fe(t,""+z):h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&h!=="autoFocus"&&(o.hasOwnProperty(h)?z!=null&&h==="onScroll"&&mt("scroll",t):z!=null&&b(t,h,z,S))}switch(r){case"input":$e(t),dt(t,a,!1);break;case"textarea":$e(t),Me(t);break;case"option":a.value!=null&&t.setAttribute("value",""+xe(a.value));break;case"select":t.multiple=!!a.multiple,h=a.value,h!=null?Ot(t,!!a.multiple,h,!1):a.defaultValue!=null&&Ot(t,!!a.multiple,a.defaultValue,!0);break;default:typeof f.onClick=="function"&&(t.onclick=Yo)}switch(r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return nn(i),null;case 6:if(t&&i.stateNode!=null)Gd(t,i,t.memoizedProps,a);else{if(typeof a!="string"&&i.stateNode===null)throw Error(n(166));if(r=fr(Js.current),fr(ri.current),na(i)){if(a=i.stateNode,r=i.memoizedProps,a[ii]=i,(h=a.nodeValue!==r)&&(t=Cn,t!==null))switch(t.tag){case 3:$o(a.nodeValue,r,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&$o(a.nodeValue,r,(t.mode&1)!==0)}h&&(i.flags|=4)}else a=(r.nodeType===9?r:r.ownerDocument).createTextNode(a),a[ii]=i,i.stateNode=a}return nn(i),null;case 13:if(gt(St),a=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(_t&&bn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Xf(),qr(),i.flags|=98560,h=!1;else if(h=na(i),a!==null&&a.dehydrated!==null){if(t===null){if(!h)throw Error(n(318));if(h=i.memoizedState,h=h!==null?h.dehydrated:null,!h)throw Error(n(317));h[ii]=i}else qr(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;nn(i),h=!1}else Wn!==null&&(Uu(Wn),Wn=null),h=!0;if(!h)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=r,i):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(St.current&1)!==0?kt===0&&(kt=3):Vu())),i.updateQueue!==null&&(i.flags|=4),nn(i),null);case 4:return Kr(),bu(t,i),t===null&&js(i.stateNode.containerInfo),nn(i),null;case 10:return tu(i.type._context),nn(i),null;case 17:return vn(i.type)&&Ko(),nn(i),null;case 19:if(gt(St),h=i.memoizedState,h===null)return nn(i),null;if(a=(i.flags&128)!==0,S=h.rendering,S===null)if(a)ro(h,!1);else{if(kt!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(S=la(t),S!==null){for(i.flags|=128,ro(h,!1),a=S.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),i.subtreeFlags=0,a=r,r=i.child;r!==null;)h=r,t=a,h.flags&=14680066,S=h.alternate,S===null?(h.childLanes=0,h.lanes=t,h.child=null,h.subtreeFlags=0,h.memoizedProps=null,h.memoizedState=null,h.updateQueue=null,h.dependencies=null,h.stateNode=null):(h.childLanes=S.childLanes,h.lanes=S.lanes,h.child=S.child,h.subtreeFlags=0,h.deletions=null,h.memoizedProps=S.memoizedProps,h.memoizedState=S.memoizedState,h.updateQueue=S.updateQueue,h.type=S.type,t=S.dependencies,h.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),r=r.sibling;return ft(St,St.current&1|2),i.child}t=t.sibling}h.tail!==null&&ze()>ts&&(i.flags|=128,a=!0,ro(h,!1),i.lanes=4194304)}else{if(!a)if(t=la(S),t!==null){if(i.flags|=128,a=!0,r=t.updateQueue,r!==null&&(i.updateQueue=r,i.flags|=4),ro(h,!0),h.tail===null&&h.tailMode==="hidden"&&!S.alternate&&!_t)return nn(i),null}else 2*ze()-h.renderingStartTime>ts&&r!==1073741824&&(i.flags|=128,a=!0,ro(h,!1),i.lanes=4194304);h.isBackwards?(S.sibling=i.child,i.child=S):(r=h.last,r!==null?r.sibling=S:i.child=S,h.last=S)}return h.tail!==null?(i=h.tail,h.rendering=i,h.tail=i.sibling,h.renderingStartTime=ze(),i.sibling=null,r=St.current,ft(St,a?r&1|2:r&1),i):(nn(i),null);case 22:case 23:return Bu(),a=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(i.flags|=8192),a&&(i.mode&1)!==0?(An&1073741824)!==0&&(nn(i),i.subtreeFlags&6&&(i.flags|=8192)):nn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function kg(t,i){switch(Yl(i),i.tag){case 1:return vn(i.type)&&Ko(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return Kr(),gt(gn),gt(en),lu(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return ou(i),null;case 13:if(gt(St),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));qr()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return gt(St),null;case 4:return Kr(),null;case 10:return tu(i.type._context),null;case 22:case 23:return Bu(),null;case 24:return null;default:return null}}var va=!1,rn=!1,Fg=typeof WeakSet=="function"?WeakSet:Set,Le=null;function Jr(t,i){var r=t.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(a){Ct(t,i,a)}else r.current=null}function Au(t,i,r){try{r()}catch(a){Ct(t,i,a)}}var Hd=!1;function zg(t,i){if(Bl=zo,t=Sf(),Dl(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else e:{r=(r=t.ownerDocument)&&r.defaultView||window;var a=r.getSelection&&r.getSelection();if(a&&a.rangeCount!==0){r=a.anchorNode;var f=a.anchorOffset,h=a.focusNode;a=a.focusOffset;try{r.nodeType,h.nodeType}catch{r=null;break e}var S=0,I=-1,z=-1,Q=0,pe=0,ge=t,he=null;t:for(;;){for(var be;ge!==r||f!==0&&ge.nodeType!==3||(I=S+f),ge!==h||a!==0&&ge.nodeType!==3||(z=S+a),ge.nodeType===3&&(S+=ge.nodeValue.length),(be=ge.firstChild)!==null;)he=ge,ge=be;for(;;){if(ge===t)break t;if(he===r&&++Q===f&&(I=S),he===h&&++pe===a&&(z=S),(be=ge.nextSibling)!==null)break;ge=he,he=ge.parentNode}ge=be}r=I===-1||z===-1?null:{start:I,end:z}}else r=null}r=r||{start:0,end:0}}else r=null;for(Vl={focusedElem:t,selectionRange:r},zo=!1,Le=i;Le!==null;)if(i=Le,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,Le=t;else for(;Le!==null;){i=Le;try{var Re=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Re!==null){var De=Re.memoizedProps,At=Re.memoizedState,q=i.stateNode,O=q.getSnapshotBeforeUpdate(i.elementType===i.type?De:Xn(i.type,De),At);q.__reactInternalSnapshotBeforeUpdate=O}break;case 3:var Z=i.stateNode.containerInfo;Z.nodeType===1?Z.textContent="":Z.nodeType===9&&Z.documentElement&&Z.removeChild(Z.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(_e){Ct(i,i.return,_e)}if(t=i.sibling,t!==null){t.return=i.return,Le=t;break}Le=i.return}return Re=Hd,Hd=!1,Re}function so(t,i,r){var a=i.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var f=a=a.next;do{if((f.tag&t)===t){var h=f.destroy;f.destroy=void 0,h!==void 0&&Au(i,r,h)}f=f.next}while(f!==a)}}function _a(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var a=r.create;r.destroy=a()}r=r.next}while(r!==i)}}function Lu(t){var i=t.ref;if(i!==null){var r=t.stateNode;switch(t.tag){case 5:t=r;break;default:t=r}typeof i=="function"?i(t):i.current=t}}function Wd(t){var i=t.alternate;i!==null&&(t.alternate=null,Wd(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[ii],delete i[$s],delete i[Xl],delete i[xg],delete i[yg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Xd(t){return t.tag===5||t.tag===3||t.tag===4}function jd(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Xd(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ru(t,i,r){var a=t.tag;if(a===5||a===6)t=t.stateNode,i?r.nodeType===8?r.parentNode.insertBefore(t,i):r.insertBefore(t,i):(r.nodeType===8?(i=r.parentNode,i.insertBefore(t,r)):(i=r,i.appendChild(t)),r=r._reactRootContainer,r!=null||i.onclick!==null||(i.onclick=Yo));else if(a!==4&&(t=t.child,t!==null))for(Ru(t,i,r),t=t.sibling;t!==null;)Ru(t,i,r),t=t.sibling}function Pu(t,i,r){var a=t.tag;if(a===5||a===6)t=t.stateNode,i?r.insertBefore(t,i):r.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(Pu(t,i,r),t=t.sibling;t!==null;)Pu(t,i,r),t=t.sibling}var qt=null,jn=!1;function Vi(t,i,r){for(r=r.child;r!==null;)qd(t,i,r),r=r.sibling}function qd(t,i,r){if(Vt&&typeof Vt.onCommitFiberUnmount=="function")try{Vt.onCommitFiberUnmount(Lt,r)}catch{}switch(r.tag){case 5:rn||Jr(r,i);case 6:var a=qt,f=jn;qt=null,Vi(t,i,r),qt=a,jn=f,qt!==null&&(jn?(t=qt,r=r.stateNode,t.nodeType===8?t.parentNode.removeChild(r):t.removeChild(r)):qt.removeChild(r.stateNode));break;case 18:qt!==null&&(jn?(t=qt,r=r.stateNode,t.nodeType===8?Wl(t.parentNode,r):t.nodeType===1&&Wl(t,r),zs(t)):Wl(qt,r.stateNode));break;case 4:a=qt,f=jn,qt=r.stateNode.containerInfo,jn=!0,Vi(t,i,r),qt=a,jn=f;break;case 0:case 11:case 14:case 15:if(!rn&&(a=r.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){f=a=a.next;do{var h=f,S=h.destroy;h=h.tag,S!==void 0&&((h&2)!==0||(h&4)!==0)&&Au(r,i,S),f=f.next}while(f!==a)}Vi(t,i,r);break;case 1:if(!rn&&(Jr(r,i),a=r.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=r.memoizedProps,a.state=r.memoizedState,a.componentWillUnmount()}catch(I){Ct(r,i,I)}Vi(t,i,r);break;case 21:Vi(t,i,r);break;case 22:r.mode&1?(rn=(a=rn)||r.memoizedState!==null,Vi(t,i,r),rn=a):Vi(t,i,r);break;default:Vi(t,i,r)}}function $d(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var r=t.stateNode;r===null&&(r=t.stateNode=new Fg),i.forEach(function(a){var f=jg.bind(null,t,a);r.has(a)||(r.add(a),a.then(f,f))})}}function qn(t,i){var r=i.deletions;if(r!==null)for(var a=0;a<r.length;a++){var f=r[a];try{var h=t,S=i,I=S;e:for(;I!==null;){switch(I.tag){case 5:qt=I.stateNode,jn=!1;break e;case 3:qt=I.stateNode.containerInfo,jn=!0;break e;case 4:qt=I.stateNode.containerInfo,jn=!0;break e}I=I.return}if(qt===null)throw Error(n(160));qd(h,S,f),qt=null,jn=!1;var z=f.alternate;z!==null&&(z.return=null),f.return=null}catch(Q){Ct(f,i,Q)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Yd(i,t),i=i.sibling}function Yd(t,i){var r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(qn(i,t),oi(t),a&4){try{so(3,t,t.return),_a(3,t)}catch(De){Ct(t,t.return,De)}try{so(5,t,t.return)}catch(De){Ct(t,t.return,De)}}break;case 1:qn(i,t),oi(t),a&512&&r!==null&&Jr(r,r.return);break;case 5:if(qn(i,t),oi(t),a&512&&r!==null&&Jr(r,r.return),t.flags&32){var f=t.stateNode;try{fe(f,"")}catch(De){Ct(t,t.return,De)}}if(a&4&&(f=t.stateNode,f!=null)){var h=t.memoizedProps,S=r!==null?r.memoizedProps:h,I=t.type,z=t.updateQueue;if(t.updateQueue=null,z!==null)try{I==="input"&&h.type==="radio"&&h.name!=null&&jt(f,h),ct(I,S);var Q=ct(I,h);for(S=0;S<z.length;S+=2){var pe=z[S],ge=z[S+1];pe==="style"?Ve(f,ge):pe==="dangerouslySetInnerHTML"?Ae(f,ge):pe==="children"?fe(f,ge):b(f,pe,ge,Q)}switch(I){case"input":It(f,h);break;case"textarea":ae(f,h);break;case"select":var he=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!h.multiple;var be=h.value;be!=null?Ot(f,!!h.multiple,be,!1):he!==!!h.multiple&&(h.defaultValue!=null?Ot(f,!!h.multiple,h.defaultValue,!0):Ot(f,!!h.multiple,h.multiple?[]:"",!1))}f[$s]=h}catch(De){Ct(t,t.return,De)}}break;case 6:if(qn(i,t),oi(t),a&4){if(t.stateNode===null)throw Error(n(162));f=t.stateNode,h=t.memoizedProps;try{f.nodeValue=h}catch(De){Ct(t,t.return,De)}}break;case 3:if(qn(i,t),oi(t),a&4&&r!==null&&r.memoizedState.isDehydrated)try{zs(i.containerInfo)}catch(De){Ct(t,t.return,De)}break;case 4:qn(i,t),oi(t);break;case 13:qn(i,t),oi(t),f=t.child,f.flags&8192&&(h=f.memoizedState!==null,f.stateNode.isHidden=h,!h||f.alternate!==null&&f.alternate.memoizedState!==null||(Nu=ze())),a&4&&$d(t);break;case 22:if(pe=r!==null&&r.memoizedState!==null,t.mode&1?(rn=(Q=rn)||pe,qn(i,t),rn=Q):qn(i,t),oi(t),a&8192){if(Q=t.memoizedState!==null,(t.stateNode.isHidden=Q)&&!pe&&(t.mode&1)!==0)for(Le=t,pe=t.child;pe!==null;){for(ge=Le=pe;Le!==null;){switch(he=Le,be=he.child,he.tag){case 0:case 11:case 14:case 15:so(4,he,he.return);break;case 1:Jr(he,he.return);var Re=he.stateNode;if(typeof Re.componentWillUnmount=="function"){a=he,r=he.return;try{i=a,Re.props=i.memoizedProps,Re.state=i.memoizedState,Re.componentWillUnmount()}catch(De){Ct(a,r,De)}}break;case 5:Jr(he,he.return);break;case 22:if(he.memoizedState!==null){Qd(ge);continue}}be!==null?(be.return=he,Le=be):Qd(ge)}pe=pe.sibling}e:for(pe=null,ge=t;;){if(ge.tag===5){if(pe===null){pe=ge;try{f=ge.stateNode,Q?(h=f.style,typeof h.setProperty=="function"?h.setProperty("display","none","important"):h.display="none"):(I=ge.stateNode,z=ge.memoizedProps.style,S=z!=null&&z.hasOwnProperty("display")?z.display:null,I.style.display=We("display",S))}catch(De){Ct(t,t.return,De)}}}else if(ge.tag===6){if(pe===null)try{ge.stateNode.nodeValue=Q?"":ge.memoizedProps}catch(De){Ct(t,t.return,De)}}else if((ge.tag!==22&&ge.tag!==23||ge.memoizedState===null||ge===t)&&ge.child!==null){ge.child.return=ge,ge=ge.child;continue}if(ge===t)break e;for(;ge.sibling===null;){if(ge.return===null||ge.return===t)break e;pe===ge&&(pe=null),ge=ge.return}pe===ge&&(pe=null),ge.sibling.return=ge.return,ge=ge.sibling}}break;case 19:qn(i,t),oi(t),a&4&&$d(t);break;case 21:break;default:qn(i,t),oi(t)}}function oi(t){var i=t.flags;if(i&2){try{e:{for(var r=t.return;r!==null;){if(Xd(r)){var a=r;break e}r=r.return}throw Error(n(160))}switch(a.tag){case 5:var f=a.stateNode;a.flags&32&&(fe(f,""),a.flags&=-33);var h=jd(t);Pu(t,h,f);break;case 3:case 4:var S=a.stateNode.containerInfo,I=jd(t);Ru(t,I,S);break;default:throw Error(n(161))}}catch(z){Ct(t,t.return,z)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function Ug(t,i,r){Le=t,Zd(t)}function Zd(t,i,r){for(var a=(t.mode&1)!==0;Le!==null;){var f=Le,h=f.child;if(f.tag===22&&a){var S=f.memoizedState!==null||va;if(!S){var I=f.alternate,z=I!==null&&I.memoizedState!==null||rn;I=va;var Q=rn;if(va=S,(rn=z)&&!Q)for(Le=f;Le!==null;)S=Le,z=S.child,S.tag===22&&S.memoizedState!==null?Jd(f):z!==null?(z.return=S,Le=z):Jd(f);for(;h!==null;)Le=h,Zd(h),h=h.sibling;Le=f,va=I,rn=Q}Kd(t)}else(f.subtreeFlags&8772)!==0&&h!==null?(h.return=f,Le=h):Kd(t)}}function Kd(t){for(;Le!==null;){var i=Le;if((i.flags&8772)!==0){var r=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:rn||_a(5,i);break;case 1:var a=i.stateNode;if(i.flags&4&&!rn)if(r===null)a.componentDidMount();else{var f=i.elementType===i.type?r.memoizedProps:Xn(i.type,r.memoizedProps);a.componentDidUpdate(f,r.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var h=i.updateQueue;h!==null&&Qf(i,h,a);break;case 3:var S=i.updateQueue;if(S!==null){if(r=null,i.child!==null)switch(i.child.tag){case 5:r=i.child.stateNode;break;case 1:r=i.child.stateNode}Qf(i,S,r)}break;case 5:var I=i.stateNode;if(r===null&&i.flags&4){r=I;var z=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&r.focus();break;case"img":z.src&&(r.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var Q=i.alternate;if(Q!==null){var pe=Q.memoizedState;if(pe!==null){var ge=pe.dehydrated;ge!==null&&zs(ge)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}rn||i.flags&512&&Lu(i)}catch(he){Ct(i,i.return,he)}}if(i===t){Le=null;break}if(r=i.sibling,r!==null){r.return=i.return,Le=r;break}Le=i.return}}function Qd(t){for(;Le!==null;){var i=Le;if(i===t){Le=null;break}var r=i.sibling;if(r!==null){r.return=i.return,Le=r;break}Le=i.return}}function Jd(t){for(;Le!==null;){var i=Le;try{switch(i.tag){case 0:case 11:case 15:var r=i.return;try{_a(4,i)}catch(z){Ct(i,r,z)}break;case 1:var a=i.stateNode;if(typeof a.componentDidMount=="function"){var f=i.return;try{a.componentDidMount()}catch(z){Ct(i,f,z)}}var h=i.return;try{Lu(i)}catch(z){Ct(i,h,z)}break;case 5:var S=i.return;try{Lu(i)}catch(z){Ct(i,S,z)}}}catch(z){Ct(i,i.return,z)}if(i===t){Le=null;break}var I=i.sibling;if(I!==null){I.return=i.return,Le=I;break}Le=i.return}}var Og=Math.ceil,xa=T.ReactCurrentDispatcher,Du=T.ReactCurrentOwner,Bn=T.ReactCurrentBatchConfig,rt=0,Ht=null,Rt=null,$t=0,An=0,es=Fi(0),kt=0,oo=null,hr=0,ya=0,Iu=0,ao=null,xn=null,Nu=0,ts=1/0,yi=null,Sa=!1,ku=null,Gi=null,Ma=!1,Hi=null,wa=0,lo=0,Fu=null,Ea=-1,Ta=0;function cn(){return(rt&6)!==0?ze():Ea!==-1?Ea:Ea=ze()}function Wi(t){return(t.mode&1)===0?1:(rt&2)!==0&&$t!==0?$t&-$t:Mg.transition!==null?(Ta===0&&(Ta=Xc()),Ta):(t=at,t!==0||(t=window.event,t=t===void 0?16:ef(t.type)),t)}function $n(t,i,r,a){if(50<lo)throw lo=0,Fu=null,Error(n(185));Ds(t,r,a),((rt&2)===0||t!==Ht)&&(t===Ht&&((rt&2)===0&&(ya|=r),kt===4&&Xi(t,$t)),yn(t,a),r===1&&rt===0&&(i.mode&1)===0&&(ts=ze()+500,Jo&&Ui()))}function yn(t,i){var r=t.callbackNode;Mm(t,i);var a=No(t,t===Ht?$t:0);if(a===0)r!==null&&kn(r),t.callbackNode=null,t.callbackPriority=0;else if(i=a&-a,t.callbackPriority!==i){if(r!=null&&kn(r),i===1)t.tag===0?Sg(th.bind(null,t)):Bf(th.bind(null,t)),vg(function(){(rt&6)===0&&Ui()}),r=null;else{switch(jc(a)){case 1:r=Tt;break;case 4:r=ni;break;case 16:r=rr;break;case 536870912:r=Nr;break;default:r=rr}r=uh(r,eh.bind(null,t))}t.callbackPriority=i,t.callbackNode=r}}function eh(t,i){if(Ea=-1,Ta=0,(rt&6)!==0)throw Error(n(327));var r=t.callbackNode;if(ns()&&t.callbackNode!==r)return null;var a=No(t,t===Ht?$t:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||i)i=Ca(t,a);else{i=a;var f=rt;rt|=2;var h=ih();(Ht!==t||$t!==i)&&(yi=null,ts=ze()+500,mr(t,i));do try{Gg();break}catch(I){nh(t,I)}while(!0);eu(),xa.current=h,rt=f,Rt!==null?i=0:(Ht=null,$t=0,i=kt)}if(i!==0){if(i===2&&(f=gl(t),f!==0&&(a=f,i=zu(t,f))),i===1)throw r=oo,mr(t,0),Xi(t,a),yn(t,ze()),r;if(i===6)Xi(t,a);else{if(f=t.current.alternate,(a&30)===0&&!Bg(f)&&(i=Ca(t,a),i===2&&(h=gl(t),h!==0&&(a=h,i=zu(t,h))),i===1))throw r=oo,mr(t,0),Xi(t,a),yn(t,ze()),r;switch(t.finishedWork=f,t.finishedLanes=a,i){case 0:case 1:throw Error(n(345));case 2:gr(t,xn,yi);break;case 3:if(Xi(t,a),(a&130023424)===a&&(i=Nu+500-ze(),10<i)){if(No(t,0)!==0)break;if(f=t.suspendedLanes,(f&a)!==a){cn(),t.pingedLanes|=t.suspendedLanes&f;break}t.timeoutHandle=Hl(gr.bind(null,t,xn,yi),i);break}gr(t,xn,yi);break;case 4:if(Xi(t,a),(a&4194240)===a)break;for(i=t.eventTimes,f=-1;0<a;){var S=31-pt(a);h=1<<S,S=i[S],S>f&&(f=S),a&=~h}if(a=f,a=ze()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*Og(a/1960))-a,10<a){t.timeoutHandle=Hl(gr.bind(null,t,xn,yi),a);break}gr(t,xn,yi);break;case 5:gr(t,xn,yi);break;default:throw Error(n(329))}}}return yn(t,ze()),t.callbackNode===r?eh.bind(null,t):null}function zu(t,i){var r=ao;return t.current.memoizedState.isDehydrated&&(mr(t,i).flags|=256),t=Ca(t,i),t!==2&&(i=xn,xn=r,i!==null&&Uu(i)),t}function Uu(t){xn===null?xn=t:xn.push.apply(xn,t)}function Bg(t){for(var i=t;;){if(i.flags&16384){var r=i.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var a=0;a<r.length;a++){var f=r[a],h=f.getSnapshot;f=f.value;try{if(!Hn(h(),f))return!1}catch{return!1}}}if(r=i.child,i.subtreeFlags&16384&&r!==null)r.return=i,i=r;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Xi(t,i){for(i&=~Iu,i&=~ya,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var r=31-pt(i),a=1<<r;t[r]=-1,i&=~a}}function th(t){if((rt&6)!==0)throw Error(n(327));ns();var i=No(t,0);if((i&1)===0)return yn(t,ze()),null;var r=Ca(t,i);if(t.tag!==0&&r===2){var a=gl(t);a!==0&&(i=a,r=zu(t,a))}if(r===1)throw r=oo,mr(t,0),Xi(t,i),yn(t,ze()),r;if(r===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,gr(t,xn,yi),yn(t,ze()),null}function Ou(t,i){var r=rt;rt|=1;try{return t(i)}finally{rt=r,rt===0&&(ts=ze()+500,Jo&&Ui())}}function pr(t){Hi!==null&&Hi.tag===0&&(rt&6)===0&&ns();var i=rt;rt|=1;var r=Bn.transition,a=at;try{if(Bn.transition=null,at=1,t)return t()}finally{at=a,Bn.transition=r,rt=i,(rt&6)===0&&Ui()}}function Bu(){An=es.current,gt(es)}function mr(t,i){t.finishedWork=null,t.finishedLanes=0;var r=t.timeoutHandle;if(r!==-1&&(t.timeoutHandle=-1,gg(r)),Rt!==null)for(r=Rt.return;r!==null;){var a=r;switch(Yl(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&Ko();break;case 3:Kr(),gt(gn),gt(en),lu();break;case 5:ou(a);break;case 4:Kr();break;case 13:gt(St);break;case 19:gt(St);break;case 10:tu(a.type._context);break;case 22:case 23:Bu()}r=r.return}if(Ht=t,Rt=t=ji(t.current,null),$t=An=i,kt=0,oo=null,Iu=ya=hr=0,xn=ao=null,cr!==null){for(i=0;i<cr.length;i++)if(r=cr[i],a=r.interleaved,a!==null){r.interleaved=null;var f=a.next,h=r.pending;if(h!==null){var S=h.next;h.next=f,a.next=S}r.pending=a}cr=null}return t}function nh(t,i){do{var r=Rt;try{if(eu(),ua.current=ha,ca){for(var a=Mt.memoizedState;a!==null;){var f=a.queue;f!==null&&(f.pending=null),a=a.next}ca=!1}if(dr=0,Gt=Nt=Mt=null,eo=!1,to=0,Du.current=null,r===null||r.return===null){kt=1,oo=i,Rt=null;break}e:{var h=t,S=r.return,I=r,z=i;if(i=$t,I.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var Q=z,pe=I,ge=pe.tag;if((pe.mode&1)===0&&(ge===0||ge===11||ge===15)){var he=pe.alternate;he?(pe.updateQueue=he.updateQueue,pe.memoizedState=he.memoizedState,pe.lanes=he.lanes):(pe.updateQueue=null,pe.memoizedState=null)}var be=bd(S);if(be!==null){be.flags&=-257,Ad(be,S,I,h,i),be.mode&1&&Cd(h,Q,i),i=be,z=Q;var Re=i.updateQueue;if(Re===null){var De=new Set;De.add(z),i.updateQueue=De}else Re.add(z);break e}else{if((i&1)===0){Cd(h,Q,i),Vu();break e}z=Error(n(426))}}else if(_t&&I.mode&1){var At=bd(S);if(At!==null){(At.flags&65536)===0&&(At.flags|=256),Ad(At,S,I,h,i),Ql(Qr(z,I));break e}}h=z=Qr(z,I),kt!==4&&(kt=2),ao===null?ao=[h]:ao.push(h),h=S;do{switch(h.tag){case 3:h.flags|=65536,i&=-i,h.lanes|=i;var q=Ed(h,z,i);Kf(h,q);break e;case 1:I=z;var O=h.type,Z=h.stateNode;if((h.flags&128)===0&&(typeof O.getDerivedStateFromError=="function"||Z!==null&&typeof Z.componentDidCatch=="function"&&(Gi===null||!Gi.has(Z)))){h.flags|=65536,i&=-i,h.lanes|=i;var _e=Td(h,I,i);Kf(h,_e);break e}}h=h.return}while(h!==null)}sh(r)}catch(ke){i=ke,Rt===r&&r!==null&&(Rt=r=r.return);continue}break}while(!0)}function ih(){var t=xa.current;return xa.current=ha,t===null?ha:t}function Vu(){(kt===0||kt===3||kt===2)&&(kt=4),Ht===null||(hr&268435455)===0&&(ya&268435455)===0||Xi(Ht,$t)}function Ca(t,i){var r=rt;rt|=2;var a=ih();(Ht!==t||$t!==i)&&(yi=null,mr(t,i));do try{Vg();break}catch(f){nh(t,f)}while(!0);if(eu(),rt=r,xa.current=a,Rt!==null)throw Error(n(261));return Ht=null,$t=0,kt}function Vg(){for(;Rt!==null;)rh(Rt)}function Gg(){for(;Rt!==null&&!di();)rh(Rt)}function rh(t){var i=lh(t.alternate,t,An);t.memoizedProps=t.pendingProps,i===null?sh(t):Rt=i,Du.current=null}function sh(t){var i=t;do{var r=i.alternate;if(t=i.return,(i.flags&32768)===0){if(r=Ng(r,i,An),r!==null){Rt=r;return}}else{if(r=kg(r,i),r!==null){r.flags&=32767,Rt=r;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{kt=6,Rt=null;return}}if(i=i.sibling,i!==null){Rt=i;return}Rt=i=t}while(i!==null);kt===0&&(kt=5)}function gr(t,i,r){var a=at,f=Bn.transition;try{Bn.transition=null,at=1,Hg(t,i,r,a)}finally{Bn.transition=f,at=a}return null}function Hg(t,i,r,a){do ns();while(Hi!==null);if((rt&6)!==0)throw Error(n(327));r=t.finishedWork;var f=t.finishedLanes;if(r===null)return null;if(t.finishedWork=null,t.finishedLanes=0,r===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var h=r.lanes|r.childLanes;if(wm(t,h),t===Ht&&(Rt=Ht=null,$t=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||Ma||(Ma=!0,uh(rr,function(){return ns(),null})),h=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||h){h=Bn.transition,Bn.transition=null;var S=at;at=1;var I=rt;rt|=4,Du.current=null,zg(t,r),Yd(r,t),ug(Vl),zo=!!Bl,Vl=Bl=null,t.current=r,Ug(r),Et(),rt=I,at=S,Bn.transition=h}else t.current=r;if(Ma&&(Ma=!1,Hi=t,wa=f),h=t.pendingLanes,h===0&&(Gi=null),Ls(r.stateNode),yn(t,ze()),i!==null)for(a=t.onRecoverableError,r=0;r<i.length;r++)f=i[r],a(f.value,{componentStack:f.stack,digest:f.digest});if(Sa)throw Sa=!1,t=ku,ku=null,t;return(wa&1)!==0&&t.tag!==0&&ns(),h=t.pendingLanes,(h&1)!==0?t===Fu?lo++:(lo=0,Fu=t):lo=0,Ui(),null}function ns(){if(Hi!==null){var t=jc(wa),i=Bn.transition,r=at;try{if(Bn.transition=null,at=16>t?16:t,Hi===null)var a=!1;else{if(t=Hi,Hi=null,wa=0,(rt&6)!==0)throw Error(n(331));var f=rt;for(rt|=4,Le=t.current;Le!==null;){var h=Le,S=h.child;if((Le.flags&16)!==0){var I=h.deletions;if(I!==null){for(var z=0;z<I.length;z++){var Q=I[z];for(Le=Q;Le!==null;){var pe=Le;switch(pe.tag){case 0:case 11:case 15:so(8,pe,h)}var ge=pe.child;if(ge!==null)ge.return=pe,Le=ge;else for(;Le!==null;){pe=Le;var he=pe.sibling,be=pe.return;if(Wd(pe),pe===Q){Le=null;break}if(he!==null){he.return=be,Le=he;break}Le=be}}}var Re=h.alternate;if(Re!==null){var De=Re.child;if(De!==null){Re.child=null;do{var At=De.sibling;De.sibling=null,De=At}while(De!==null)}}Le=h}}if((h.subtreeFlags&2064)!==0&&S!==null)S.return=h,Le=S;else e:for(;Le!==null;){if(h=Le,(h.flags&2048)!==0)switch(h.tag){case 0:case 11:case 15:so(9,h,h.return)}var q=h.sibling;if(q!==null){q.return=h.return,Le=q;break e}Le=h.return}}var O=t.current;for(Le=O;Le!==null;){S=Le;var Z=S.child;if((S.subtreeFlags&2064)!==0&&Z!==null)Z.return=S,Le=Z;else e:for(S=O;Le!==null;){if(I=Le,(I.flags&2048)!==0)try{switch(I.tag){case 0:case 11:case 15:_a(9,I)}}catch(ke){Ct(I,I.return,ke)}if(I===S){Le=null;break e}var _e=I.sibling;if(_e!==null){_e.return=I.return,Le=_e;break e}Le=I.return}}if(rt=f,Ui(),Vt&&typeof Vt.onPostCommitFiberRoot=="function")try{Vt.onPostCommitFiberRoot(Lt,t)}catch{}a=!0}return a}finally{at=r,Bn.transition=i}}return!1}function oh(t,i,r){i=Qr(r,i),i=Ed(t,i,1),t=Bi(t,i,1),i=cn(),t!==null&&(Ds(t,1,i),yn(t,i))}function Ct(t,i,r){if(t.tag===3)oh(t,t,r);else for(;i!==null;){if(i.tag===3){oh(i,t,r);break}else if(i.tag===1){var a=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Gi===null||!Gi.has(a))){t=Qr(r,t),t=Td(i,t,1),i=Bi(i,t,1),t=cn(),i!==null&&(Ds(i,1,t),yn(i,t));break}}i=i.return}}function Wg(t,i,r){var a=t.pingCache;a!==null&&a.delete(i),i=cn(),t.pingedLanes|=t.suspendedLanes&r,Ht===t&&($t&r)===r&&(kt===4||kt===3&&($t&130023424)===$t&&500>ze()-Nu?mr(t,0):Iu|=r),yn(t,i)}function ah(t,i){i===0&&((t.mode&1)===0?i=1:(i=Io,Io<<=1,(Io&130023424)===0&&(Io=4194304)));var r=cn();t=vi(t,i),t!==null&&(Ds(t,i,r),yn(t,r))}function Xg(t){var i=t.memoizedState,r=0;i!==null&&(r=i.retryLane),ah(t,r)}function jg(t,i){var r=0;switch(t.tag){case 13:var a=t.stateNode,f=t.memoizedState;f!==null&&(r=f.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(n(314))}a!==null&&a.delete(i),ah(t,r)}var lh;lh=function(t,i,r){if(t!==null)if(t.memoizedProps!==i.pendingProps||gn.current)_n=!0;else{if((t.lanes&r)===0&&(i.flags&128)===0)return _n=!1,Ig(t,i,r);_n=(t.flags&131072)!==0}else _n=!1,_t&&(i.flags&1048576)!==0&&Vf(i,ta,i.index);switch(i.lanes=0,i.tag){case 2:var a=i.type;ga(t,i),t=i.pendingProps;var f=Wr(i,en.current);Zr(i,r),f=fu(null,i,a,t,f,r);var h=du();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,vn(a)?(h=!0,Qo(i)):h=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,ru(i),f.updater=pa,i.stateNode=f,f._reactInternals=i,_u(i,a,t,r),i=Mu(null,i,a,!0,h,r)):(i.tag=0,_t&&h&&$l(i),un(null,i,f,r),i=i.child),i;case 16:a=i.elementType;e:{switch(ga(t,i),t=i.pendingProps,f=a._init,a=f(a._payload),i.type=a,f=i.tag=$g(a),t=Xn(a,t),f){case 0:i=Su(null,i,a,t,r);break e;case 1:i=Nd(null,i,a,t,r);break e;case 11:i=Ld(null,i,a,t,r);break e;case 14:i=Rd(null,i,a,Xn(a.type,t),r);break e}throw Error(n(306,a,""))}return i;case 0:return a=i.type,f=i.pendingProps,f=i.elementType===a?f:Xn(a,f),Su(t,i,a,f,r);case 1:return a=i.type,f=i.pendingProps,f=i.elementType===a?f:Xn(a,f),Nd(t,i,a,f,r);case 3:e:{if(kd(i),t===null)throw Error(n(387));a=i.pendingProps,h=i.memoizedState,f=h.element,Zf(t,i),aa(i,a,null,r);var S=i.memoizedState;if(a=S.element,h.isDehydrated)if(h={element:a,isDehydrated:!1,cache:S.cache,pendingSuspenseBoundaries:S.pendingSuspenseBoundaries,transitions:S.transitions},i.updateQueue.baseState=h,i.memoizedState=h,i.flags&256){f=Qr(Error(n(423)),i),i=Fd(t,i,a,r,f);break e}else if(a!==f){f=Qr(Error(n(424)),i),i=Fd(t,i,a,r,f);break e}else for(bn=ki(i.stateNode.containerInfo.firstChild),Cn=i,_t=!0,Wn=null,r=$f(i,null,a,r),i.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(qr(),a===f){i=xi(t,i,r);break e}un(t,i,a,r)}i=i.child}return i;case 5:return Jf(i),t===null&&Kl(i),a=i.type,f=i.pendingProps,h=t!==null?t.memoizedProps:null,S=f.children,Gl(a,f)?S=null:h!==null&&Gl(a,h)&&(i.flags|=32),Id(t,i),un(t,i,S,r),i.child;case 6:return t===null&&Kl(i),null;case 13:return zd(t,i,r);case 4:return su(i,i.stateNode.containerInfo),a=i.pendingProps,t===null?i.child=$r(i,null,a,r):un(t,i,a,r),i.child;case 11:return a=i.type,f=i.pendingProps,f=i.elementType===a?f:Xn(a,f),Ld(t,i,a,f,r);case 7:return un(t,i,i.pendingProps,r),i.child;case 8:return un(t,i,i.pendingProps.children,r),i.child;case 12:return un(t,i,i.pendingProps.children,r),i.child;case 10:e:{if(a=i.type._context,f=i.pendingProps,h=i.memoizedProps,S=f.value,ft(ra,a._currentValue),a._currentValue=S,h!==null)if(Hn(h.value,S)){if(h.children===f.children&&!gn.current){i=xi(t,i,r);break e}}else for(h=i.child,h!==null&&(h.return=i);h!==null;){var I=h.dependencies;if(I!==null){S=h.child;for(var z=I.firstContext;z!==null;){if(z.context===a){if(h.tag===1){z=_i(-1,r&-r),z.tag=2;var Q=h.updateQueue;if(Q!==null){Q=Q.shared;var pe=Q.pending;pe===null?z.next=z:(z.next=pe.next,pe.next=z),Q.pending=z}}h.lanes|=r,z=h.alternate,z!==null&&(z.lanes|=r),nu(h.return,r,i),I.lanes|=r;break}z=z.next}}else if(h.tag===10)S=h.type===i.type?null:h.child;else if(h.tag===18){if(S=h.return,S===null)throw Error(n(341));S.lanes|=r,I=S.alternate,I!==null&&(I.lanes|=r),nu(S,r,i),S=h.sibling}else S=h.child;if(S!==null)S.return=h;else for(S=h;S!==null;){if(S===i){S=null;break}if(h=S.sibling,h!==null){h.return=S.return,S=h;break}S=S.return}h=S}un(t,i,f.children,r),i=i.child}return i;case 9:return f=i.type,a=i.pendingProps.children,Zr(i,r),f=Un(f),a=a(f),i.flags|=1,un(t,i,a,r),i.child;case 14:return a=i.type,f=Xn(a,i.pendingProps),f=Xn(a.type,f),Rd(t,i,a,f,r);case 15:return Pd(t,i,i.type,i.pendingProps,r);case 17:return a=i.type,f=i.pendingProps,f=i.elementType===a?f:Xn(a,f),ga(t,i),i.tag=1,vn(a)?(t=!0,Qo(i)):t=!1,Zr(i,r),Md(i,a,f),_u(i,a,f,r),Mu(null,i,a,!0,t,r);case 19:return Od(t,i,r);case 22:return Dd(t,i,r)}throw Error(n(156,i.tag))};function uh(t,i){return Jt(t,i)}function qg(t,i,r,a){this.tag=t,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(t,i,r,a){return new qg(t,i,r,a)}function Gu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function $g(t){if(typeof t=="function")return Gu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ie)return 11;if(t===J)return 14}return 2}function ji(t,i){var r=t.alternate;return r===null?(r=Vn(t.tag,i,t.key,t.mode),r.elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=i,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=t.flags&14680064,r.childLanes=t.childLanes,r.lanes=t.lanes,r.child=t.child,r.memoizedProps=t.memoizedProps,r.memoizedState=t.memoizedState,r.updateQueue=t.updateQueue,i=t.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},r.sibling=t.sibling,r.index=t.index,r.ref=t.ref,r}function ba(t,i,r,a,f,h){var S=2;if(a=t,typeof t=="function")Gu(t)&&(S=1);else if(typeof t=="string")S=5;else e:switch(t){case X:return vr(r.children,f,h,i);case E:S=8,f|=8;break;case N:return t=Vn(12,r,i,f|2),t.elementType=N,t.lanes=h,t;case j:return t=Vn(13,r,i,f),t.elementType=j,t.lanes=h,t;case W:return t=Vn(19,r,i,f),t.elementType=W,t.lanes=h,t;case de:return Aa(r,f,h,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case B:S=10;break e;case se:S=9;break e;case ie:S=11;break e;case J:S=14;break e;case ue:S=16,a=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=Vn(S,r,i,f),i.elementType=t,i.type=a,i.lanes=h,i}function vr(t,i,r,a){return t=Vn(7,t,a,i),t.lanes=r,t}function Aa(t,i,r,a){return t=Vn(22,t,a,i),t.elementType=de,t.lanes=r,t.stateNode={isHidden:!1},t}function Hu(t,i,r){return t=Vn(6,t,null,i),t.lanes=r,t}function Wu(t,i,r){return i=Vn(4,t.children!==null?t.children:[],t.key,i),i.lanes=r,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function Yg(t,i,r,a,f){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=vl(0),this.expirationTimes=vl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vl(0),this.identifierPrefix=a,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Xu(t,i,r,a,f,h,S,I,z){return t=new Yg(t,i,r,I,z),i===1?(i=1,h===!0&&(i|=8)):i=0,h=Vn(3,null,null,i),t.current=h,h.stateNode=t,h.memoizedState={element:a,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},ru(h),t}function Zg(t,i,r){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:a==null?null:""+a,children:t,containerInfo:i,implementation:r}}function ch(t){if(!t)return zi;t=t._reactInternals;e:{if(je(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(vn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var r=t.type;if(vn(r))return Uf(t,r,i)}return i}function fh(t,i,r,a,f,h,S,I,z){return t=Xu(r,a,!0,t,f,h,S,I,z),t.context=ch(null),r=t.current,a=cn(),f=Wi(r),h=_i(a,f),h.callback=i??null,Bi(r,h,f),t.current.lanes=f,Ds(t,f,a),yn(t,a),t}function La(t,i,r,a){var f=i.current,h=cn(),S=Wi(f);return r=ch(r),i.context===null?i.context=r:i.pendingContext=r,i=_i(h,S),i.payload={element:t},a=a===void 0?null:a,a!==null&&(i.callback=a),t=Bi(f,i,S),t!==null&&($n(t,f,S,h),oa(t,f,S)),S}function Ra(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function dh(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var r=t.retryLane;t.retryLane=r!==0&&r<i?r:i}}function ju(t,i){dh(t,i),(t=t.alternate)&&dh(t,i)}function Kg(){return null}var hh=typeof reportError=="function"?reportError:function(t){console.error(t)};function qu(t){this._internalRoot=t}Pa.prototype.render=qu.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));La(t,i,null,null)},Pa.prototype.unmount=qu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;pr(function(){La(null,t,null,null)}),i[hi]=null}};function Pa(t){this._internalRoot=t}Pa.prototype.unstable_scheduleHydration=function(t){if(t){var i=Yc();t={blockedOn:null,target:t,priority:i};for(var r=0;r<Di.length&&i!==0&&i<Di[r].priority;r++);Di.splice(r,0,t),r===0&&Qc(t)}};function $u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Da(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function ph(){}function Qg(t,i,r,a,f){if(f){if(typeof a=="function"){var h=a;a=function(){var Q=Ra(S);h.call(Q)}}var S=fh(i,a,t,0,null,!1,!1,"",ph);return t._reactRootContainer=S,t[hi]=S.current,js(t.nodeType===8?t.parentNode:t),pr(),S}for(;f=t.lastChild;)t.removeChild(f);if(typeof a=="function"){var I=a;a=function(){var Q=Ra(z);I.call(Q)}}var z=Xu(t,0,!1,null,null,!1,!1,"",ph);return t._reactRootContainer=z,t[hi]=z.current,js(t.nodeType===8?t.parentNode:t),pr(function(){La(i,z,r,a)}),z}function Ia(t,i,r,a,f){var h=r._reactRootContainer;if(h){var S=h;if(typeof f=="function"){var I=f;f=function(){var z=Ra(S);I.call(z)}}La(i,S,t,f)}else S=Qg(r,i,t,f,a);return Ra(S)}qc=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var r=Ps(i.pendingLanes);r!==0&&(_l(i,r|1),yn(i,ze()),(rt&6)===0&&(ts=ze()+500,Ui()))}break;case 13:pr(function(){var a=vi(t,1);if(a!==null){var f=cn();$n(a,t,1,f)}}),ju(t,1)}},xl=function(t){if(t.tag===13){var i=vi(t,134217728);if(i!==null){var r=cn();$n(i,t,134217728,r)}ju(t,134217728)}},$c=function(t){if(t.tag===13){var i=Wi(t),r=vi(t,i);if(r!==null){var a=cn();$n(r,t,i,a)}ju(t,i)}},Yc=function(){return at},Zc=function(t,i){var r=at;try{return at=t,i()}finally{at=r}},oe=function(t,i,r){switch(i){case"input":if(It(t,r),i=r.name,r.type==="radio"&&i!=null){for(r=t;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<r.length;i++){var a=r[i];if(a!==t&&a.form===t.form){var f=Zo(a);if(!f)throw Error(n(90));Ze(a),It(a,f)}}}break;case"textarea":ae(t,r);break;case"select":i=r.value,i!=null&&Ot(t,!!r.multiple,i,!1)}},Bt=Ou,En=pr;var Jg={usingClientEntryPoint:!1,Events:[Ys,Gr,Zo,lt,bt,Ou]},uo={findFiberByHostInstance:or,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},e0={bundleType:uo.bundleType,version:uo.version,rendererPackageName:uo.rendererPackageName,rendererConfig:uo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:T.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Je(t),t===null?null:t.stateNode},findFiberByHostInstance:uo.findFiberByHostInstance||Kg,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Na=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Na.isDisabled&&Na.supportsFiber)try{Lt=Na.inject(e0),Vt=Na}catch{}}return Sn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jg,Sn.createPortal=function(t,i){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$u(i))throw Error(n(200));return Zg(t,i,null,r)},Sn.createRoot=function(t,i){if(!$u(t))throw Error(n(299));var r=!1,a="",f=hh;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(a=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Xu(t,1,!1,null,null,r,!1,a,f),t[hi]=i.current,js(t.nodeType===8?t.parentNode:t),new qu(i)},Sn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=Je(i),t=t===null?null:t.stateNode,t},Sn.flushSync=function(t){return pr(t)},Sn.hydrate=function(t,i,r){if(!Da(i))throw Error(n(200));return Ia(null,t,i,!0,r)},Sn.hydrateRoot=function(t,i,r){if(!$u(t))throw Error(n(405));var a=r!=null&&r.hydratedSources||null,f=!1,h="",S=hh;if(r!=null&&(r.unstable_strictMode===!0&&(f=!0),r.identifierPrefix!==void 0&&(h=r.identifierPrefix),r.onRecoverableError!==void 0&&(S=r.onRecoverableError)),i=fh(i,null,t,1,r??null,f,!1,h,S),t[hi]=i.current,js(t),a)for(t=0;t<a.length;t++)r=a[t],f=r._getVersion,f=f(r._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[r,f]:i.mutableSourceEagerHydrationData.push(r,f);return new Pa(i)},Sn.render=function(t,i,r){if(!Da(i))throw Error(n(200));return Ia(null,t,i,!1,r)},Sn.unmountComponentAtNode=function(t){if(!Da(t))throw Error(n(40));return t._reactRootContainer?(pr(function(){Ia(null,null,t,!1,function(){t._reactRootContainer=null,t[hi]=null})}),!0):!1},Sn.unstable_batchedUpdates=Ou,Sn.unstable_renderSubtreeIntoContainer=function(t,i,r,a){if(!Da(r))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return Ia(t,i,r,!1,a)},Sn.version="18.3.1-next-f1338f8080-20240426",Sn}var Mh;function u0(){if(Mh)return Ku.exports;Mh=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(e){console.error(e)}}return u(),Ku.exports=l0(),Ku.exports}var wh;function c0(){if(wh)return ka;wh=1;var u=u0();return ka.createRoot=u.createRoot,ka.hydrateRoot=u.hydrateRoot,ka}var f0=c0();const d0=Xp(f0);const Vc="150",h0=0,Eh=1,p0=2,jp=1,m0=2,yo=3,nr=0,In=1,Qi=2,tr=0,_s=1,Th=2,Ch=3,bh=4,g0=5,gs=100,v0=101,_0=102,Ah=103,Lh=104,x0=200,y0=201,S0=202,M0=203,qp=204,$p=205,w0=206,E0=207,T0=208,C0=209,b0=210,A0=0,L0=1,R0=2,Dc=3,P0=4,D0=5,I0=6,N0=7,Yp=0,k0=1,F0=2,bi=0,z0=1,U0=2,O0=3,B0=4,V0=5,Zp=300,Ss=301,Ms=302,Ic=303,Nc=304,ul=306,kc=1e3,ei=1001,Fc=1002,Ft=1003,Rh=1004,ec=1005,an=1006,G0=1007,wo=1008,Rr=1009,H0=1010,W0=1011,Kp=1012,X0=1013,Cr=1014,br=1015,Eo=1016,j0=1017,q0=1018,xs=1020,$0=1021,ti=1023,Y0=1024,Z0=1025,Ar=1026,ws=1027,K0=1028,Q0=1029,J0=1030,ev=1031,tv=1033,tc=33776,nc=33777,ic=33778,rc=33779,Ph=35840,Dh=35841,Ih=35842,Nh=35843,nv=36196,kh=37492,Fh=37496,zh=37808,Uh=37809,Oh=37810,Bh=37811,Vh=37812,Gh=37813,Hh=37814,Wh=37815,Xh=37816,jh=37817,qh=37818,$h=37819,Yh=37820,Zh=37821,sc=36492,iv=36283,Kh=36284,Qh=36285,Jh=36286,Pr=3e3,vt=3001,rv=3200,sv=3201,ov=0,av=1,li="srgb",To="srgb-linear",Qp="display-p3",oc=7680,lv=519,ep=35044,tp="300 es",zc=1035;class Ts{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(n)===-1&&s[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(n);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let l=0,d=o.length;l<d;l++)o[l].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ac=Math.PI/180,np=180/Math.PI;function Co(){const u=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(sn[u&255]+sn[u>>8&255]+sn[u>>16&255]+sn[u>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[n&63|128]+sn[n>>8&255]+"-"+sn[n>>16&255]+sn[n>>24&255]+sn[s&255]+sn[s>>8&255]+sn[s>>16&255]+sn[s>>24&255]).toLowerCase()}function Dn(u,e,n){return Math.max(e,Math.min(n,u))}function uv(u,e){return(u%e+e)%e}function lc(u,e,n){return(1-n)*u+n*e}function ip(u){return(u&u-1)===0&&u!==0}function cv(u){return Math.pow(2,Math.floor(Math.log(u)/Math.LN2))}function Fa(u,e){switch(e.constructor){case Float32Array:return u;case Uint16Array:return u/65535;case Uint8Array:return u/255;case Int16Array:return Math.max(u/32767,-1);case Int8Array:return Math.max(u/127,-1);default:throw new Error("Invalid component type.")}}function Ln(u,e){switch(e.constructor){case Float32Array:return u;case Uint16Array:return Math.round(u*65535);case Uint8Array:return Math.round(u*255);case Int16Array:return Math.round(u*32767);case Int8Array:return Math.round(u*127);default:throw new Error("Invalid component type.")}}class ot{constructor(e=0,n=0){ot.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,s=this.y,o=e.elements;return this.x=o[0]*n+o[3]*s+o[6],this.y=o[1]*n+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,s=this.y-e.y;return n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const s=Math.cos(n),o=Math.sin(n),l=this.x-e.x,d=this.y-e.y;return this.x=l*s-d*o+e.x,this.y=l*o+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hn{constructor(){hn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,n,s,o,l,d,c,p,m){const v=this.elements;return v[0]=e,v[1]=o,v[2]=c,v[3]=n,v[4]=l,v[5]=p,v[6]=s,v[7]=d,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,s=e.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(e,n,s){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const s=e.elements,o=n.elements,l=this.elements,d=s[0],c=s[3],p=s[6],m=s[1],v=s[4],x=s[7],g=s[2],M=s[5],C=s[8],y=o[0],_=o[3],A=o[6],R=o[1],b=o[4],T=o[7],F=o[2],U=o[5],X=o[8];return l[0]=d*y+c*R+p*F,l[3]=d*_+c*b+p*U,l[6]=d*A+c*T+p*X,l[1]=m*y+v*R+x*F,l[4]=m*_+v*b+x*U,l[7]=m*A+v*T+x*X,l[2]=g*y+M*R+C*F,l[5]=g*_+M*b+C*U,l[8]=g*A+M*T+C*X,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],s=e[1],o=e[2],l=e[3],d=e[4],c=e[5],p=e[6],m=e[7],v=e[8];return n*d*v-n*c*m-s*l*v+s*c*p+o*l*m-o*d*p}invert(){const e=this.elements,n=e[0],s=e[1],o=e[2],l=e[3],d=e[4],c=e[5],p=e[6],m=e[7],v=e[8],x=v*d-c*m,g=c*p-v*l,M=m*l-d*p,C=n*x+s*g+o*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/C;return e[0]=x*y,e[1]=(o*m-v*s)*y,e[2]=(c*s-o*d)*y,e[3]=g*y,e[4]=(v*n-o*p)*y,e[5]=(o*l-c*n)*y,e[6]=M*y,e[7]=(s*p-m*n)*y,e[8]=(d*n-s*l)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,s,o,l,d,c){const p=Math.cos(l),m=Math.sin(l);return this.set(s*p,s*m,-s*(p*d+m*c)+d+e,-o*m,o*p,-o*(-m*d+p*c)+c+n,0,0,1),this}scale(e,n){return this.premultiply(uc.makeScale(e,n)),this}rotate(e){return this.premultiply(uc.makeRotation(-e)),this}translate(e,n){return this.premultiply(uc.makeTranslation(e,n)),this}makeTranslation(e,n){return this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,s=e.elements;for(let o=0;o<9;o++)if(n[o]!==s[o])return!1;return!0}fromArray(e,n=0){for(let s=0;s<9;s++)this.elements[s]=e[s+n];return this}toArray(e=[],n=0){const s=this.elements;return e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2],e[n+3]=s[3],e[n+4]=s[4],e[n+5]=s[5],e[n+6]=s[6],e[n+7]=s[7],e[n+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const uc=new hn;function Jp(u){for(let e=u.length-1;e>=0;--e)if(u[e]>=65535)return!0;return!1}function al(u){return document.createElementNS("http://www.w3.org/1999/xhtml",u)}class bo{constructor(e=0,n=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=s,this._w=o}static slerpFlat(e,n,s,o,l,d,c){let p=s[o+0],m=s[o+1],v=s[o+2],x=s[o+3];const g=l[d+0],M=l[d+1],C=l[d+2],y=l[d+3];if(c===0){e[n+0]=p,e[n+1]=m,e[n+2]=v,e[n+3]=x;return}if(c===1){e[n+0]=g,e[n+1]=M,e[n+2]=C,e[n+3]=y;return}if(x!==y||p!==g||m!==M||v!==C){let _=1-c;const A=p*g+m*M+v*C+x*y,R=A>=0?1:-1,b=1-A*A;if(b>Number.EPSILON){const F=Math.sqrt(b),U=Math.atan2(F,A*R);_=Math.sin(_*U)/F,c=Math.sin(c*U)/F}const T=c*R;if(p=p*_+g*T,m=m*_+M*T,v=v*_+C*T,x=x*_+y*T,_===1-c){const F=1/Math.sqrt(p*p+m*m+v*v+x*x);p*=F,m*=F,v*=F,x*=F}}e[n]=p,e[n+1]=m,e[n+2]=v,e[n+3]=x}static multiplyQuaternionsFlat(e,n,s,o,l,d){const c=s[o],p=s[o+1],m=s[o+2],v=s[o+3],x=l[d],g=l[d+1],M=l[d+2],C=l[d+3];return e[n]=c*C+v*x+p*M-m*g,e[n+1]=p*C+v*g+m*x-c*M,e[n+2]=m*C+v*M+c*g-p*x,e[n+3]=v*C-c*x-p*g-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,s,o){return this._x=e,this._y=n,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n){const s=e._x,o=e._y,l=e._z,d=e._order,c=Math.cos,p=Math.sin,m=c(s/2),v=c(o/2),x=c(l/2),g=p(s/2),M=p(o/2),C=p(l/2);switch(d){case"XYZ":this._x=g*v*x+m*M*C,this._y=m*M*x-g*v*C,this._z=m*v*C+g*M*x,this._w=m*v*x-g*M*C;break;case"YXZ":this._x=g*v*x+m*M*C,this._y=m*M*x-g*v*C,this._z=m*v*C-g*M*x,this._w=m*v*x+g*M*C;break;case"ZXY":this._x=g*v*x-m*M*C,this._y=m*M*x+g*v*C,this._z=m*v*C+g*M*x,this._w=m*v*x-g*M*C;break;case"ZYX":this._x=g*v*x-m*M*C,this._y=m*M*x+g*v*C,this._z=m*v*C-g*M*x,this._w=m*v*x+g*M*C;break;case"YZX":this._x=g*v*x+m*M*C,this._y=m*M*x+g*v*C,this._z=m*v*C-g*M*x,this._w=m*v*x-g*M*C;break;case"XZY":this._x=g*v*x-m*M*C,this._y=m*M*x-g*v*C,this._z=m*v*C+g*M*x,this._w=m*v*x+g*M*C;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return n!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const s=n/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,s=n[0],o=n[4],l=n[8],d=n[1],c=n[5],p=n[9],m=n[2],v=n[6],x=n[10],g=s+c+x;if(g>0){const M=.5/Math.sqrt(g+1);this._w=.25/M,this._x=(v-p)*M,this._y=(l-m)*M,this._z=(d-o)*M}else if(s>c&&s>x){const M=2*Math.sqrt(1+s-c-x);this._w=(v-p)/M,this._x=.25*M,this._y=(o+d)/M,this._z=(l+m)/M}else if(c>x){const M=2*Math.sqrt(1+c-s-x);this._w=(l-m)/M,this._x=(o+d)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+x-s-c);this._w=(d-o)/M,this._x=(l+m)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let s=e.dot(n)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dn(this.dot(e),-1,1)))}rotateTowards(e,n){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,n/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const s=e._x,o=e._y,l=e._z,d=e._w,c=n._x,p=n._y,m=n._z,v=n._w;return this._x=s*v+d*c+o*m-l*p,this._y=o*v+d*p+l*c-s*m,this._z=l*v+d*m+s*p-o*c,this._w=d*v-s*c-o*p-l*m,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const s=this._x,o=this._y,l=this._z,d=this._w;let c=d*e._w+s*e._x+o*e._y+l*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=d,this._x=s,this._y=o,this._z=l,this;const p=1-c*c;if(p<=Number.EPSILON){const M=1-n;return this._w=M*d+n*this._w,this._x=M*s+n*this._x,this._y=M*o+n*this._y,this._z=M*l+n*this._z,this.normalize(),this._onChangeCallback(),this}const m=Math.sqrt(p),v=Math.atan2(m,c),x=Math.sin((1-n)*v)/m,g=Math.sin(n*v)/m;return this._w=d*x+this._w*g,this._x=s*x+this._x*g,this._y=o*x+this._y*g,this._z=l*x+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,n,s){return this.copy(e).slerp(n,s)}random(){const e=Math.random(),n=Math.sqrt(1-e),s=Math.sqrt(e),o=2*Math.PI*Math.random(),l=2*Math.PI*Math.random();return this.set(n*Math.cos(o),s*Math.sin(l),s*Math.cos(l),n*Math.sin(o))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class te{constructor(e=0,n=0,s=0){te.prototype.isVector3=!0,this.x=e,this.y=n,this.z=s}set(e,n,s){return s===void 0&&(s=this.z),this.x=e,this.y=n,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(rp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(rp.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*n+l[3]*s+l[6]*o,this.y=l[1]*n+l[4]*s+l[7]*o,this.z=l[2]*n+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,s=this.y,o=this.z,l=e.elements,d=1/(l[3]*n+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*n+l[4]*s+l[8]*o+l[12])*d,this.y=(l[1]*n+l[5]*s+l[9]*o+l[13])*d,this.z=(l[2]*n+l[6]*s+l[10]*o+l[14])*d,this}applyQuaternion(e){const n=this.x,s=this.y,o=this.z,l=e.x,d=e.y,c=e.z,p=e.w,m=p*n+d*o-c*s,v=p*s+c*n-l*o,x=p*o+l*s-d*n,g=-l*n-d*s-c*o;return this.x=m*p+g*-l+v*-c-x*-d,this.y=v*p+g*-d+x*-l-m*-c,this.z=x*p+g*-c+m*-d-v*-l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*n+l[4]*s+l[8]*o,this.y=l[1]*n+l[5]*s+l[9]*o,this.z=l[2]*n+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this.z=e.z+(n.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const s=e.x,o=e.y,l=e.z,d=n.x,c=n.y,p=n.z;return this.x=o*p-l*c,this.y=l*d-s*p,this.z=s*c-o*d,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const s=e.dot(this)/n;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(e)/n;return Math.acos(Dn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return n*n+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,s){const o=Math.sin(n)*e;return this.x=o*Math.sin(s),this.y=Math.cos(n)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,s){return this.x=e*Math.sin(n),this.y=s,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=s,this.z=o,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,s=Math.sqrt(1-e**2);return this.x=s*Math.cos(n),this.y=s*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cc=new te,rp=new bo;function ys(u){return u<.04045?u*.0773993808:Math.pow(u*.9478672986+.0521327014,2.4)}function fc(u){return u<.0031308?u*12.92:1.055*Math.pow(u,.41666)-.055}const fv=new hn().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),dv=new hn().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]),Ji=new te;function hv(u){return u.convertSRGBToLinear(),Ji.set(u.r,u.g,u.b).applyMatrix3(dv),u.setRGB(Ji.x,Ji.y,Ji.z)}function pv(u){return Ji.set(u.r,u.g,u.b).applyMatrix3(fv),u.setRGB(Ji.x,Ji.y,Ji.z).convertLinearToSRGB()}const mv={[To]:u=>u,[li]:u=>u.convertSRGBToLinear(),[Qp]:hv},gv={[To]:u=>u,[li]:u=>u.convertLinearToSRGB(),[Qp]:pv},fn={enabled:!1,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(u){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!u},get workingColorSpace(){return To},set workingColorSpace(u){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(u,e,n){if(this.enabled===!1||e===n||!e||!n)return u;const s=mv[e],o=gv[n];if(s===void 0||o===void 0)throw new Error(`Unsupported color space conversion, "${e}" to "${n}".`);return o(s(u))},fromWorkingColorSpace:function(u,e){return this.convert(u,this.workingColorSpace,e)},toWorkingColorSpace:function(u,e){return this.convert(u,e,this.workingColorSpace)}};let is;class em{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{is===void 0&&(is=al("canvas")),is.width=e.width,is.height=e.height;const s=is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=is}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=al("canvas");n.width=e.width,n.height=e.height;const s=n.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let d=0;d<l.length;d++)l[d]=ys(l[d]/255)*255;return s.putImageData(o,0,0),n}else if(e.data){const n=e.data.slice(0);for(let s=0;s<n.length;s++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[s]=Math.floor(ys(n[s]/255)*255):n[s]=ys(n[s]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}class tm{constructor(e=null){this.isSource=!0,this.uuid=Co(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let d=0,c=o.length;d<c;d++)o[d].isDataTexture?l.push(dc(o[d].image)):l.push(dc(o[d]))}else l=dc(o);s.url=l}return n||(e.images[this.uuid]=s),s}}function dc(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap?em.getDataURL(u):u.data?{data:Array.from(u.data),width:u.width,height:u.height,type:u.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vv=0;class pn extends Ts{constructor(e=pn.DEFAULT_IMAGE,n=pn.DEFAULT_MAPPING,s=ei,o=ei,l=an,d=wo,c=ti,p=Rr,m=pn.DEFAULT_ANISOTROPY,v=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=Co(),this.name="",this.source=new tm(e),this.mipmaps=[],this.mapping=n,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=d,this.anisotropy=m,this.format=c,this.internalFormat=null,this.type=p,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new hn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),n||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kc:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kc:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Zp;pn.DEFAULT_ANISOTROPY=1;class Yt{constructor(e=0,n=0,s=0,o=1){Yt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,s,o){return this.x=e,this.y=n,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,s=this.y,o=this.z,l=this.w,d=e.elements;return this.x=d[0]*n+d[4]*s+d[8]*o+d[12]*l,this.y=d[1]*n+d[5]*s+d[9]*o+d[13]*l,this.z=d[2]*n+d[6]*s+d[10]*o+d[14]*l,this.w=d[3]*n+d[7]*s+d[11]*o+d[15]*l,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,s,o,l;const p=e.elements,m=p[0],v=p[4],x=p[8],g=p[1],M=p[5],C=p[9],y=p[2],_=p[6],A=p[10];if(Math.abs(v-g)<.01&&Math.abs(x-y)<.01&&Math.abs(C-_)<.01){if(Math.abs(v+g)<.1&&Math.abs(x+y)<.1&&Math.abs(C+_)<.1&&Math.abs(m+M+A-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const b=(m+1)/2,T=(M+1)/2,F=(A+1)/2,U=(v+g)/4,X=(x+y)/4,E=(C+_)/4;return b>T&&b>F?b<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(b),o=U/s,l=X/s):T>F?T<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(T),s=U/o,l=E/o):F<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(F),s=X/l,o=E/l),this.set(s,o,l,n),this}let R=Math.sqrt((_-C)*(_-C)+(x-y)*(x-y)+(g-v)*(g-v));return Math.abs(R)<.001&&(R=1),this.x=(_-C)/R,this.y=(x-y)/R,this.z=(g-v)/R,this.w=Math.acos((m+M+A-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this.z=e.z+(n.z-e.z)*s,this.w=e.w+(n.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dr extends Ts{constructor(e=1,n=1,s={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Yt(0,0,e,n),this.scissorTest=!1,this.viewport=new Yt(0,0,e,n);const o={width:e,height:n,depth:1};this.texture=new pn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=s.generateMipmaps!==void 0?s.generateMipmaps:!1,this.texture.internalFormat=s.internalFormat!==void 0?s.internalFormat:null,this.texture.minFilter=s.minFilter!==void 0?s.minFilter:an,this.depthBuffer=s.depthBuffer!==void 0?s.depthBuffer:!0,this.stencilBuffer=s.stencilBuffer!==void 0?s.stencilBuffer:!1,this.depthTexture=s.depthTexture!==void 0?s.depthTexture:null,this.samples=s.samples!==void 0?s.samples:0}setSize(e,n,s=1){(this.width!==e||this.height!==n||this.depth!==s)&&(this.width=e,this.height=n,this.depth=s,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=s,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new tm(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nm extends pn{constructor(e=null,n=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:s,depth:o},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _v extends pn{constructor(e=null,n=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:s,depth:o},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ao{constructor(e=new te(1/0,1/0,1/0),n=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){let n=1/0,s=1/0,o=1/0,l=-1/0,d=-1/0,c=-1/0;for(let p=0,m=e.length;p<m;p+=3){const v=e[p],x=e[p+1],g=e[p+2];v<n&&(n=v),x<s&&(s=x),g<o&&(o=g),v>l&&(l=v),x>d&&(d=x),g>c&&(c=g)}return this.min.set(n,s,o),this.max.set(l,d,c),this}setFromBufferAttribute(e){let n=1/0,s=1/0,o=1/0,l=-1/0,d=-1/0,c=-1/0;for(let p=0,m=e.count;p<m;p++){const v=e.getX(p),x=e.getY(p),g=e.getZ(p);v<n&&(n=v),x<s&&(s=x),g<o&&(o=g),v>l&&(l=v),x>d&&(d=x),g>c&&(c=g)}return this.min.set(n,s,o),this.max.set(l,d,c),this}setFromPoints(e){this.makeEmpty();for(let n=0,s=e.length;n<s;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const s=_r.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0)if(n&&s.attributes!=null&&s.attributes.position!==void 0){const l=s.attributes.position;for(let d=0,c=l.count;d<c;d++)_r.fromBufferAttribute(l,d).applyMatrix4(e.matrixWorld),this.expandByPoint(_r)}else s.boundingBox===null&&s.computeBoundingBox(),hc.copy(s.boundingBox),hc.applyMatrix4(e.matrixWorld),this.union(hc);const o=e.children;for(let l=0,d=o.length;l<d;l++)this.expandByObject(o[l],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,_r),_r.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,s;return e.normal.x>0?(n=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),n<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),za.subVectors(this.max,fo),rs.subVectors(e.a,fo),ss.subVectors(e.b,fo),os.subVectors(e.c,fo),$i.subVectors(ss,rs),Yi.subVectors(os,ss),xr.subVectors(rs,os);let n=[0,-$i.z,$i.y,0,-Yi.z,Yi.y,0,-xr.z,xr.y,$i.z,0,-$i.x,Yi.z,0,-Yi.x,xr.z,0,-xr.x,-$i.y,$i.x,0,-Yi.y,Yi.x,0,-xr.y,xr.x,0];return!pc(n,rs,ss,os,za)||(n=[1,0,0,0,1,0,0,0,1],!pc(n,rs,ss,os,za))?!1:(Ua.crossVectors($i,Yi),n=[Ua.x,Ua.y,Ua.z],pc(n,rs,ss,os,za))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_r).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_r).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Si=[new te,new te,new te,new te,new te,new te,new te,new te],_r=new te,hc=new Ao,rs=new te,ss=new te,os=new te,$i=new te,Yi=new te,xr=new te,fo=new te,za=new te,Ua=new te,yr=new te;function pc(u,e,n,s,o){for(let l=0,d=u.length-3;l<=d;l+=3){yr.fromArray(u,l);const c=o.x*Math.abs(yr.x)+o.y*Math.abs(yr.y)+o.z*Math.abs(yr.z),p=e.dot(yr),m=n.dot(yr),v=s.dot(yr);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>c)return!1}return!0}const xv=new Ao,ho=new te,mc=new te;class Gc{constructor(e=new te,n=-1){this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const s=this.center;n!==void 0?s.copy(n):xv.setFromPoints(e).getCenter(s);let o=0;for(let l=0,d=e.length;l<d;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const s=this.center.distanceToSquared(e);return n.copy(e),s>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);const n=ho.lengthSq();if(n>this.radius*this.radius){const s=Math.sqrt(n),o=(s-this.radius)*.5;this.center.addScaledVector(ho,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(mc)),this.expandByPoint(ho.copy(e.center).sub(mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mi=new te,gc=new te,Oa=new te,Zi=new te,vc=new te,Ba=new te,_c=new te;class yv{constructor(e=new te,n=new te(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const s=n.dot(this.direction);return s<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Mi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,n),Mi.distanceToSquared(e))}distanceSqToSegment(e,n,s,o){gc.copy(e).add(n).multiplyScalar(.5),Oa.copy(n).sub(e).normalize(),Zi.copy(this.origin).sub(gc);const l=e.distanceTo(n)*.5,d=-this.direction.dot(Oa),c=Zi.dot(this.direction),p=-Zi.dot(Oa),m=Zi.lengthSq(),v=Math.abs(1-d*d);let x,g,M,C;if(v>0)if(x=d*p-c,g=d*c-p,C=l*v,x>=0)if(g>=-C)if(g<=C){const y=1/v;x*=y,g*=y,M=x*(x+d*g+2*c)+g*(d*x+g+2*p)+m}else g=l,x=Math.max(0,-(d*g+c)),M=-x*x+g*(g+2*p)+m;else g=-l,x=Math.max(0,-(d*g+c)),M=-x*x+g*(g+2*p)+m;else g<=-C?(x=Math.max(0,-(-d*l+c)),g=x>0?-l:Math.min(Math.max(-l,-p),l),M=-x*x+g*(g+2*p)+m):g<=C?(x=0,g=Math.min(Math.max(-l,-p),l),M=g*(g+2*p)+m):(x=Math.max(0,-(d*l+c)),g=x>0?l:Math.min(Math.max(-l,-p),l),M=-x*x+g*(g+2*p)+m);else g=d>0?-l:l,x=Math.max(0,-(d*g+c)),M=-x*x+g*(g+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,x),o&&o.copy(gc).addScaledVector(Oa,g),M}intersectSphere(e,n){Mi.subVectors(e.center,this.origin);const s=Mi.dot(this.direction),o=Mi.dot(Mi)-s*s,l=e.radius*e.radius;if(o>l)return null;const d=Math.sqrt(l-o),c=s-d,p=s+d;return p<0?null:c<0?this.at(p,n):this.at(c,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/n;return s>=0?s:null}intersectPlane(e,n){const s=this.distanceToPlane(e);return s===null?null:this.at(s,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let s,o,l,d,c,p;const m=1/this.direction.x,v=1/this.direction.y,x=1/this.direction.z,g=this.origin;return m>=0?(s=(e.min.x-g.x)*m,o=(e.max.x-g.x)*m):(s=(e.max.x-g.x)*m,o=(e.min.x-g.x)*m),v>=0?(l=(e.min.y-g.y)*v,d=(e.max.y-g.y)*v):(l=(e.max.y-g.y)*v,d=(e.min.y-g.y)*v),s>d||l>o||((l>s||isNaN(s))&&(s=l),(d<o||isNaN(o))&&(o=d),x>=0?(c=(e.min.z-g.z)*x,p=(e.max.z-g.z)*x):(c=(e.max.z-g.z)*x,p=(e.min.z-g.z)*x),s>p||c>o)||((c>s||s!==s)&&(s=c),(p<o||o!==o)&&(o=p),o<0)?null:this.at(s>=0?s:o,n)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,n,s,o,l){vc.subVectors(n,e),Ba.subVectors(s,e),_c.crossVectors(vc,Ba);let d=this.direction.dot(_c),c;if(d>0){if(o)return null;c=1}else if(d<0)c=-1,d=-d;else return null;Zi.subVectors(this.origin,e);const p=c*this.direction.dot(Ba.crossVectors(Zi,Ba));if(p<0)return null;const m=c*this.direction.dot(vc.cross(Zi));if(m<0||p+m>d)return null;const v=-c*Zi.dot(_c);return v<0?null:this.at(v/d,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,n,s,o,l,d,c,p,m,v,x,g,M,C,y,_){const A=this.elements;return A[0]=e,A[4]=n,A[8]=s,A[12]=o,A[1]=l,A[5]=d,A[9]=c,A[13]=p,A[2]=m,A[6]=v,A[10]=x,A[14]=g,A[3]=M,A[7]=C,A[11]=y,A[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(e){const n=this.elements,s=e.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(e){const n=this.elements,s=e.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,s){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,n,s){return this.set(e.x,n.x,s.x,0,e.y,n.y,s.y,0,e.z,n.z,s.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,s=e.elements,o=1/as.setFromMatrixColumn(e,0).length(),l=1/as.setFromMatrixColumn(e,1).length(),d=1/as.setFromMatrixColumn(e,2).length();return n[0]=s[0]*o,n[1]=s[1]*o,n[2]=s[2]*o,n[3]=0,n[4]=s[4]*l,n[5]=s[5]*l,n[6]=s[6]*l,n[7]=0,n[8]=s[8]*d,n[9]=s[9]*d,n[10]=s[10]*d,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,s=e.x,o=e.y,l=e.z,d=Math.cos(s),c=Math.sin(s),p=Math.cos(o),m=Math.sin(o),v=Math.cos(l),x=Math.sin(l);if(e.order==="XYZ"){const g=d*v,M=d*x,C=c*v,y=c*x;n[0]=p*v,n[4]=-p*x,n[8]=m,n[1]=M+C*m,n[5]=g-y*m,n[9]=-c*p,n[2]=y-g*m,n[6]=C+M*m,n[10]=d*p}else if(e.order==="YXZ"){const g=p*v,M=p*x,C=m*v,y=m*x;n[0]=g+y*c,n[4]=C*c-M,n[8]=d*m,n[1]=d*x,n[5]=d*v,n[9]=-c,n[2]=M*c-C,n[6]=y+g*c,n[10]=d*p}else if(e.order==="ZXY"){const g=p*v,M=p*x,C=m*v,y=m*x;n[0]=g-y*c,n[4]=-d*x,n[8]=C+M*c,n[1]=M+C*c,n[5]=d*v,n[9]=y-g*c,n[2]=-d*m,n[6]=c,n[10]=d*p}else if(e.order==="ZYX"){const g=d*v,M=d*x,C=c*v,y=c*x;n[0]=p*v,n[4]=C*m-M,n[8]=g*m+y,n[1]=p*x,n[5]=y*m+g,n[9]=M*m-C,n[2]=-m,n[6]=c*p,n[10]=d*p}else if(e.order==="YZX"){const g=d*p,M=d*m,C=c*p,y=c*m;n[0]=p*v,n[4]=y-g*x,n[8]=C*x+M,n[1]=x,n[5]=d*v,n[9]=-c*v,n[2]=-m*v,n[6]=M*x+C,n[10]=g-y*x}else if(e.order==="XZY"){const g=d*p,M=d*m,C=c*p,y=c*m;n[0]=p*v,n[4]=-x,n[8]=m*v,n[1]=g*x+y,n[5]=d*v,n[9]=M*x-C,n[2]=C*x-M,n[6]=c*v,n[10]=y*x+g}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sv,e,Mv)}lookAt(e,n,s){const o=this.elements;return Rn.subVectors(e,n),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ki.crossVectors(s,Rn),Ki.lengthSq()===0&&(Math.abs(s.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ki.crossVectors(s,Rn)),Ki.normalize(),Va.crossVectors(Rn,Ki),o[0]=Ki.x,o[4]=Va.x,o[8]=Rn.x,o[1]=Ki.y,o[5]=Va.y,o[9]=Rn.y,o[2]=Ki.z,o[6]=Va.z,o[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const s=e.elements,o=n.elements,l=this.elements,d=s[0],c=s[4],p=s[8],m=s[12],v=s[1],x=s[5],g=s[9],M=s[13],C=s[2],y=s[6],_=s[10],A=s[14],R=s[3],b=s[7],T=s[11],F=s[15],U=o[0],X=o[4],E=o[8],N=o[12],B=o[1],se=o[5],ie=o[9],j=o[13],W=o[2],J=o[6],ue=o[10],de=o[14],G=o[3],ee=o[7],Y=o[11],k=o[15];return l[0]=d*U+c*B+p*W+m*G,l[4]=d*X+c*se+p*J+m*ee,l[8]=d*E+c*ie+p*ue+m*Y,l[12]=d*N+c*j+p*de+m*k,l[1]=v*U+x*B+g*W+M*G,l[5]=v*X+x*se+g*J+M*ee,l[9]=v*E+x*ie+g*ue+M*Y,l[13]=v*N+x*j+g*de+M*k,l[2]=C*U+y*B+_*W+A*G,l[6]=C*X+y*se+_*J+A*ee,l[10]=C*E+y*ie+_*ue+A*Y,l[14]=C*N+y*j+_*de+A*k,l[3]=R*U+b*B+T*W+F*G,l[7]=R*X+b*se+T*J+F*ee,l[11]=R*E+b*ie+T*ue+F*Y,l[15]=R*N+b*j+T*de+F*k,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],s=e[4],o=e[8],l=e[12],d=e[1],c=e[5],p=e[9],m=e[13],v=e[2],x=e[6],g=e[10],M=e[14],C=e[3],y=e[7],_=e[11],A=e[15];return C*(+l*p*x-o*m*x-l*c*g+s*m*g+o*c*M-s*p*M)+y*(+n*p*M-n*m*g+l*d*g-o*d*M+o*m*v-l*p*v)+_*(+n*m*x-n*c*M-l*d*x+s*d*M+l*c*v-s*m*v)+A*(-o*c*v-n*p*x+n*c*g+o*d*x-s*d*g+s*p*v)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=n,o[14]=s),this}invert(){const e=this.elements,n=e[0],s=e[1],o=e[2],l=e[3],d=e[4],c=e[5],p=e[6],m=e[7],v=e[8],x=e[9],g=e[10],M=e[11],C=e[12],y=e[13],_=e[14],A=e[15],R=x*_*m-y*g*m+y*p*M-c*_*M-x*p*A+c*g*A,b=C*g*m-v*_*m-C*p*M+d*_*M+v*p*A-d*g*A,T=v*y*m-C*x*m+C*c*M-d*y*M-v*c*A+d*x*A,F=C*x*p-v*y*p-C*c*g+d*y*g+v*c*_-d*x*_,U=n*R+s*b+o*T+l*F;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/U;return e[0]=R*X,e[1]=(y*g*l-x*_*l-y*o*M+s*_*M+x*o*A-s*g*A)*X,e[2]=(c*_*l-y*p*l+y*o*m-s*_*m-c*o*A+s*p*A)*X,e[3]=(x*p*l-c*g*l-x*o*m+s*g*m+c*o*M-s*p*M)*X,e[4]=b*X,e[5]=(v*_*l-C*g*l+C*o*M-n*_*M-v*o*A+n*g*A)*X,e[6]=(C*p*l-d*_*l-C*o*m+n*_*m+d*o*A-n*p*A)*X,e[7]=(d*g*l-v*p*l+v*o*m-n*g*m-d*o*M+n*p*M)*X,e[8]=T*X,e[9]=(C*x*l-v*y*l-C*s*M+n*y*M+v*s*A-n*x*A)*X,e[10]=(d*y*l-C*c*l+C*s*m-n*y*m-d*s*A+n*c*A)*X,e[11]=(v*c*l-d*x*l-v*s*m+n*x*m+d*s*M-n*c*M)*X,e[12]=F*X,e[13]=(v*y*o-C*x*o+C*s*g-n*y*g-v*s*_+n*x*_)*X,e[14]=(C*c*o-d*y*o-C*s*p+n*y*p+d*s*_-n*c*_)*X,e[15]=(d*x*o-v*c*o+v*s*p-n*x*p-d*s*g+n*c*g)*X,this}scale(e){const n=this.elements,s=e.x,o=e.y,l=e.z;return n[0]*=s,n[4]*=o,n[8]*=l,n[1]*=s,n[5]*=o,n[9]*=l,n[2]*=s,n[6]*=o,n[10]*=l,n[3]*=s,n[7]*=o,n[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,s,o))}makeTranslation(e,n,s){return this.set(1,0,0,e,0,1,0,n,0,0,1,s,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const s=Math.cos(n),o=Math.sin(n),l=1-s,d=e.x,c=e.y,p=e.z,m=l*d,v=l*c;return this.set(m*d+s,m*c-o*p,m*p+o*c,0,m*c+o*p,v*c+s,v*p-o*d,0,m*p-o*c,v*p+o*d,l*p*p+s,0,0,0,0,1),this}makeScale(e,n,s){return this.set(e,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,n,s,o,l,d){return this.set(1,s,l,0,e,1,d,0,n,o,1,0,0,0,0,1),this}compose(e,n,s){const o=this.elements,l=n._x,d=n._y,c=n._z,p=n._w,m=l+l,v=d+d,x=c+c,g=l*m,M=l*v,C=l*x,y=d*v,_=d*x,A=c*x,R=p*m,b=p*v,T=p*x,F=s.x,U=s.y,X=s.z;return o[0]=(1-(y+A))*F,o[1]=(M+T)*F,o[2]=(C-b)*F,o[3]=0,o[4]=(M-T)*U,o[5]=(1-(g+A))*U,o[6]=(_+R)*U,o[7]=0,o[8]=(C+b)*X,o[9]=(_-R)*X,o[10]=(1-(g+y))*X,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,n,s){const o=this.elements;let l=as.set(o[0],o[1],o[2]).length();const d=as.set(o[4],o[5],o[6]).length(),c=as.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Yn.copy(this);const m=1/l,v=1/d,x=1/c;return Yn.elements[0]*=m,Yn.elements[1]*=m,Yn.elements[2]*=m,Yn.elements[4]*=v,Yn.elements[5]*=v,Yn.elements[6]*=v,Yn.elements[8]*=x,Yn.elements[9]*=x,Yn.elements[10]*=x,n.setFromRotationMatrix(Yn),s.x=l,s.y=d,s.z=c,this}makePerspective(e,n,s,o,l,d){const c=this.elements,p=2*l/(n-e),m=2*l/(s-o),v=(n+e)/(n-e),x=(s+o)/(s-o),g=-(d+l)/(d-l),M=-2*d*l/(d-l);return c[0]=p,c[4]=0,c[8]=v,c[12]=0,c[1]=0,c[5]=m,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,s,o,l,d){const c=this.elements,p=1/(n-e),m=1/(s-o),v=1/(d-l),x=(n+e)*p,g=(s+o)*m,M=(d+l)*v;return c[0]=2*p,c[4]=0,c[8]=0,c[12]=-x,c[1]=0,c[5]=2*m,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=-2*v,c[14]=-M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,s=e.elements;for(let o=0;o<16;o++)if(n[o]!==s[o])return!1;return!0}fromArray(e,n=0){for(let s=0;s<16;s++)this.elements[s]=e[s+n];return this}toArray(e=[],n=0){const s=this.elements;return e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2],e[n+3]=s[3],e[n+4]=s[4],e[n+5]=s[5],e[n+6]=s[6],e[n+7]=s[7],e[n+8]=s[8],e[n+9]=s[9],e[n+10]=s[10],e[n+11]=s[11],e[n+12]=s[12],e[n+13]=s[13],e[n+14]=s[14],e[n+15]=s[15],e}}const as=new te,Yn=new Zt,Sv=new te(0,0,0),Mv=new te(1,1,1),Ki=new te,Va=new te,Rn=new te,sp=new Zt,op=new bo;class cl{constructor(e=0,n=0,s=0,o=cl.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,s,o=this._order){return this._x=e,this._y=n,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,s=!0){const o=e.elements,l=o[0],d=o[4],c=o[8],p=o[1],m=o[5],v=o[9],x=o[2],g=o[6],M=o[10];switch(n){case"XYZ":this._y=Math.asin(Dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,l)):(this._x=Math.atan2(g,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Dn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(c,M),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-x,l),this._z=0);break;case"ZXY":this._x=Math.asin(Dn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-x,M),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-Dn(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(g,M),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Dn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-x,l)):(this._x=0,this._y=Math.atan2(c,M));break;case"XZY":this._z=Math.asin(-Dn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(g,m),this._y=Math.atan2(c,l)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,s){return sp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sp,n,s)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return op.setFromEuler(this),this.setFromQuaternion(op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cl.DEFAULT_ORDER="XYZ";class im{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wv=0;const ap=new te,ls=new bo,wi=new Zt,Ga=new te,po=new te,Ev=new te,Tv=new bo,lp=new te(1,0,0),up=new te(0,1,0),cp=new te(0,0,1),Cv={type:"added"},fp={type:"removed"};class Nn extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nn.DEFAULT_UP.clone();const e=new te,n=new cl,s=new bo,o=new te(1,1,1);function l(){s.setFromEuler(n,!1)}function d(){n.setFromQuaternion(s,void 0,!1)}n._onChange(l),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Zt},normalMatrix:{value:new hn}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new im,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ls.setFromAxisAngle(e,n),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,n){return ls.setFromAxisAngle(e,n),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(lp,e)}rotateY(e){return this.rotateOnAxis(up,e)}rotateZ(e){return this.rotateOnAxis(cp,e)}translateOnAxis(e,n){return ap.copy(e).applyQuaternion(this.quaternion),this.position.add(ap.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(lp,e)}translateY(e){return this.translateOnAxis(up,e)}translateZ(e){return this.translateOnAxis(cp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,n,s){e.isVector3?Ga.copy(e):Ga.set(e,n,s);const o=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(po,Ga,this.up):wi.lookAt(Ga,po,this.up),this.quaternion.setFromRotationMatrix(wi),o&&(wi.extractRotation(o.matrixWorld),ls.setFromRotationMatrix(wi),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Cv)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(fp)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const n=this.children[e];n.parent=null,n.dispatchEvent(fp)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let s=0,o=this.children.length;s<o;s++){const d=this.children[s].getObjectByProperty(e,n);if(d!==void 0)return d}}getObjectsByProperty(e,n){let s=[];this[e]===n&&s.push(this);for(let o=0,l=this.children.length;o<l;o++){const d=this.children[o].getObjectsByProperty(e,n);d.length>0&&(s=s.concat(d))}return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,e,Ev),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,Tv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let s=0,o=n.length;s<o;s++){const l=n[s];(l.matrixWorldAutoUpdate===!0||e===!0)&&l.updateMatrixWorld(e)}}updateWorldMatrix(e,n){const s=this.parent;if(e===!0&&s!==null&&s.matrixWorldAutoUpdate===!0&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){const o=this.children;for(let l=0,d=o.length;l<d;l++){const c=o[l];c.matrixWorldAutoUpdate===!0&&c.updateWorldMatrix(!1,!0)}}}toJSON(e){const n=e===void 0||typeof e=="string",s={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()));function l(c,p){return c[p.uuid]===void 0&&(c[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const p=c.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const x=p[m];l(e.shapes,x)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let p=0,m=this.material.length;p<m;p++)c.push(l(e.materials,this.material[p]));o.material=c}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){const p=this.animations[c];o.animations.push(l(e.animations,p))}}if(n){const c=d(e.geometries),p=d(e.materials),m=d(e.textures),v=d(e.images),x=d(e.shapes),g=d(e.skeletons),M=d(e.animations),C=d(e.nodes);c.length>0&&(s.geometries=c),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),x.length>0&&(s.shapes=x),g.length>0&&(s.skeletons=g),M.length>0&&(s.animations=M),C.length>0&&(s.nodes=C)}return s.object=o,s;function d(c){const p=[];for(const m in c){const v=c[m];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}}Nn.DEFAULT_UP=new te(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new te,Ei=new te,xc=new te,Ti=new te,us=new te,cs=new te,dp=new te,yc=new te,Sc=new te,Mc=new te;class Ci{constructor(e=new te,n=new te,s=new te){this.a=e,this.b=n,this.c=s}static getNormal(e,n,s,o){o.subVectors(s,n),Zn.subVectors(e,n),o.cross(Zn);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,n,s,o,l){Zn.subVectors(o,n),Ei.subVectors(s,n),xc.subVectors(e,n);const d=Zn.dot(Zn),c=Zn.dot(Ei),p=Zn.dot(xc),m=Ei.dot(Ei),v=Ei.dot(xc),x=d*m-c*c;if(x===0)return l.set(-2,-1,-1);const g=1/x,M=(m*p-c*v)*g,C=(d*v-c*p)*g;return l.set(1-M-C,C,M)}static containsPoint(e,n,s,o){return this.getBarycoord(e,n,s,o,Ti),Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getUV(e,n,s,o,l,d,c,p){return this.getBarycoord(e,n,s,o,Ti),p.set(0,0),p.addScaledVector(l,Ti.x),p.addScaledVector(d,Ti.y),p.addScaledVector(c,Ti.z),p}static isFrontFacing(e,n,s,o){return Zn.subVectors(s,n),Ei.subVectors(e,n),Zn.cross(Ei).dot(o)<0}set(e,n,s){return this.a.copy(e),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(e,n,s,o){return this.a.copy(e[n]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,n,s,o){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Zn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ci.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,s,o,l){return Ci.getUV(e,this.a,this.b,this.c,n,s,o,l)}containsPoint(e){return Ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const s=this.a,o=this.b,l=this.c;let d,c;us.subVectors(o,s),cs.subVectors(l,s),yc.subVectors(e,s);const p=us.dot(yc),m=cs.dot(yc);if(p<=0&&m<=0)return n.copy(s);Sc.subVectors(e,o);const v=us.dot(Sc),x=cs.dot(Sc);if(v>=0&&x<=v)return n.copy(o);const g=p*x-v*m;if(g<=0&&p>=0&&v<=0)return d=p/(p-v),n.copy(s).addScaledVector(us,d);Mc.subVectors(e,l);const M=us.dot(Mc),C=cs.dot(Mc);if(C>=0&&M<=C)return n.copy(l);const y=M*m-p*C;if(y<=0&&m>=0&&C<=0)return c=m/(m-C),n.copy(s).addScaledVector(cs,c);const _=v*C-M*x;if(_<=0&&x-v>=0&&M-C>=0)return dp.subVectors(l,o),c=(x-v)/(x-v+(M-C)),n.copy(o).addScaledVector(dp,c);const A=1/(_+y+g);return d=y*A,c=g*A,n.copy(s).addScaledVector(us,d).addScaledVector(cs,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let bv=0;class fl extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=Co(),this.name="",this.type="Material",this.blending=_s,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=qp,this.blendDst=$p,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Dc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oc,this.stencilZFail=oc,this.stencilZPass=oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const s=e[n];if(s===void 0){console.warn("THREE.Material: '"+n+"' parameter is undefined.");continue}const o=this[n];if(o===void 0){console.warn("THREE."+this.type+": '"+n+"' is not a property of this material.");continue}o&&o.isColor?o.set(s):o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[n]=s}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const s={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(s.blending=this.blending),this.side!==nr&&(s.side=this.side),this.vertexColors&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=this.transparent),s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.stencilWrite=this.stencilWrite,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(s.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(s.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(s.wireframe=this.wireframe),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=this.flatShading),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){const d=[];for(const c in l){const p=l[c];delete p.metadata,d.push(p)}return d}if(n){const l=o(e.textures),d=o(e.images);l.length>0&&(s.textures=l),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let s=null;if(n!==null){const o=n.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=n[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function wc(u,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?u+(e-u)*6*n:n<1/2?e:n<2/3?u+(e-u)*6*(2/3-n):u}class xt{constructor(e,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,n===void 0&&s===void 0?this.set(e):this.setRGB(e,n,s)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,fn.toWorkingColorSpace(this,n),this}setRGB(e,n,s,o=fn.workingColorSpace){return this.r=e,this.g=n,this.b=s,fn.toWorkingColorSpace(this,o),this}setHSL(e,n,s,o=fn.workingColorSpace){if(e=uv(e,1),n=Dn(n,0,1),s=Dn(s,0,1),n===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+n):s+n-s*n,d=2*s-l;this.r=wc(d,l,e+1/3),this.g=wc(d,l,e),this.b=wc(d,l,e-1/3)}return fn.toWorkingColorSpace(this,o),this}setStyle(e,n=li){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const d=o[1],c=o[2];switch(d){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return this.r=Math.min(255,parseInt(l[1],10))/255,this.g=Math.min(255,parseInt(l[2],10))/255,this.b=Math.min(255,parseInt(l[3],10))/255,fn.toWorkingColorSpace(this,n),s(l[4]),this;if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return this.r=Math.min(100,parseInt(l[1],10))/100,this.g=Math.min(100,parseInt(l[2],10))/100,this.b=Math.min(100,parseInt(l[3],10))/100,fn.toWorkingColorSpace(this,n),s(l[4]),this;break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c)){const p=parseFloat(l[1])/360,m=parseFloat(l[2])/100,v=parseFloat(l[3])/100;return s(l[4]),this.setHSL(p,m,v,n)}break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],d=l.length;if(d===3)return this.r=parseInt(l.charAt(0)+l.charAt(0),16)/255,this.g=parseInt(l.charAt(1)+l.charAt(1),16)/255,this.b=parseInt(l.charAt(2)+l.charAt(2),16)/255,fn.toWorkingColorSpace(this,n),this;if(d===6)return this.r=parseInt(l.charAt(0)+l.charAt(1),16)/255,this.g=parseInt(l.charAt(2)+l.charAt(3),16)/255,this.b=parseInt(l.charAt(4)+l.charAt(5),16)/255,fn.toWorkingColorSpace(this,n),this;console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=li){const s=rm[e.toLowerCase()];return s!==void 0?this.setHex(s,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=fc(e.r),this.g=fc(e.g),this.b=fc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return fn.fromWorkingColorSpace(on.copy(this),e),Dn(on.r*255,0,255)<<16^Dn(on.g*255,0,255)<<8^Dn(on.b*255,0,255)<<0}getHexString(e=li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=fn.workingColorSpace){fn.fromWorkingColorSpace(on.copy(this),n);const s=on.r,o=on.g,l=on.b,d=Math.max(s,o,l),c=Math.min(s,o,l);let p,m;const v=(c+d)/2;if(c===d)p=0,m=0;else{const x=d-c;switch(m=v<=.5?x/(d+c):x/(2-d-c),d){case s:p=(o-l)/x+(o<l?6:0);break;case o:p=(l-s)/x+2;break;case l:p=(s-o)/x+4;break}p/=6}return e.h=p,e.s=m,e.l=v,e}getRGB(e,n=fn.workingColorSpace){return fn.fromWorkingColorSpace(on.copy(this),n),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=li){fn.fromWorkingColorSpace(on.copy(this),e);const n=on.r,s=on.g,o=on.b;return e!==li?`color(${e} ${n.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${n*255|0},${s*255|0},${o*255|0})`}offsetHSL(e,n,s){return this.getHSL(Kn),Kn.h+=e,Kn.s+=n,Kn.l+=s,this.setHSL(Kn.h,Kn.s,Kn.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,s){return this.r=e.r+(n.r-e.r)*s,this.g=e.g+(n.g-e.g)*s,this.b=e.b+(n.b-e.b)*s,this}lerpHSL(e,n){this.getHSL(Kn),e.getHSL(Ha);const s=lc(Kn.h,Ha.h,n),o=lc(Kn.s,Ha.s,n),l=lc(Kn.l,Ha.l,n);return this.setHSL(s,o,l),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new xt;xt.NAMES=rm;class sm extends fl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Yp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new te,Wa=new ot;class fi{constructor(e,n,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=s,this.usage=ep,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,n,s){e*=this.itemSize,s*=n.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=n.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)Wa.fromBufferAttribute(this,n),Wa.applyMatrix3(e),this.setXY(n,Wa.x,Wa.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)Pt.fromBufferAttribute(this,n),Pt.applyMatrix3(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let n=0,s=this.count;n<s;n++)Pt.fromBufferAttribute(this,n),Pt.applyMatrix4(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let n=0,s=this.count;n<s;n++)Pt.fromBufferAttribute(this,n),Pt.applyNormalMatrix(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let n=0,s=this.count;n<s;n++)Pt.fromBufferAttribute(this,n),Pt.transformDirection(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}set(e,n=0){return this.array.set(e,n),this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Fa(n,this.array)),n}setX(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Fa(n,this.array)),n}setY(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Fa(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Fa(n,this.array)),n}setW(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,s){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),s=Ln(s,this.array)),this.array[e+0]=n,this.array[e+1]=s,this}setXYZ(e,n,s,o){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),s=Ln(s,this.array),o=Ln(o,this.array)),this.array[e+0]=n,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,n,s,o,l){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),s=Ln(s,this.array),o=Ln(o,this.array),l=Ln(l,this.array)),this.array[e+0]=n,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ep&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class om extends fi{constructor(e,n,s){super(new Uint16Array(e),n,s)}}class am extends fi{constructor(e,n,s){super(new Uint32Array(e),n,s)}}class Lr extends fi{constructor(e,n,s){super(new Float32Array(e),n,s)}}let Av=0;const Gn=new Zt,Ec=new Nn,fs=new te,Pn=new Ao,mo=new Ao,Xt=new te;class Ir extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jp(e)?am:om)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,s=0){this.groups.push({start:e,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new hn().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,n,s){return Gn.makeTranslation(e,n,s),this.applyMatrix4(Gn),this}scale(e,n,s){return Gn.makeScale(e,n,s),this.applyMatrix4(Gn),this}lookAt(e){return Ec.lookAt(e),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){const n=[];for(let s=0,o=e.length;s<o;s++){const l=e[s];n.push(l.x,l.y,l.z||0)}return this.setAttribute("position",new Lr(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ao);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const l=n[s];Pn.setFromBufferAttribute(l),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new te,1/0);return}if(e){const s=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),n)for(let l=0,d=n.length;l<d;l++){const c=n[l];mo.setFromBufferAttribute(c),this.morphTargetsRelative?(Xt.addVectors(Pn.min,mo.min),Pn.expandByPoint(Xt),Xt.addVectors(Pn.max,mo.max),Pn.expandByPoint(Xt)):(Pn.expandByPoint(mo.min),Pn.expandByPoint(mo.max))}Pn.getCenter(s);let o=0;for(let l=0,d=e.count;l<d;l++)Xt.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(Xt));if(n)for(let l=0,d=n.length;l<d;l++){const c=n[l],p=this.morphTargetsRelative;for(let m=0,v=c.count;m<v;m++)Xt.fromBufferAttribute(c,m),p&&(fs.fromBufferAttribute(e,m),Xt.add(fs)),o=Math.max(o,s.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=e.array,o=n.position.array,l=n.normal.array,d=n.uv.array,c=o.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fi(new Float32Array(4*c),4));const p=this.getAttribute("tangent").array,m=[],v=[];for(let B=0;B<c;B++)m[B]=new te,v[B]=new te;const x=new te,g=new te,M=new te,C=new ot,y=new ot,_=new ot,A=new te,R=new te;function b(B,se,ie){x.fromArray(o,B*3),g.fromArray(o,se*3),M.fromArray(o,ie*3),C.fromArray(d,B*2),y.fromArray(d,se*2),_.fromArray(d,ie*2),g.sub(x),M.sub(x),y.sub(C),_.sub(C);const j=1/(y.x*_.y-_.x*y.y);isFinite(j)&&(A.copy(g).multiplyScalar(_.y).addScaledVector(M,-y.y).multiplyScalar(j),R.copy(M).multiplyScalar(y.x).addScaledVector(g,-_.x).multiplyScalar(j),m[B].add(A),m[se].add(A),m[ie].add(A),v[B].add(R),v[se].add(R),v[ie].add(R))}let T=this.groups;T.length===0&&(T=[{start:0,count:s.length}]);for(let B=0,se=T.length;B<se;++B){const ie=T[B],j=ie.start,W=ie.count;for(let J=j,ue=j+W;J<ue;J+=3)b(s[J+0],s[J+1],s[J+2])}const F=new te,U=new te,X=new te,E=new te;function N(B){X.fromArray(l,B*3),E.copy(X);const se=m[B];F.copy(se),F.sub(X.multiplyScalar(X.dot(se))).normalize(),U.crossVectors(E,se);const j=U.dot(v[B])<0?-1:1;p[B*4]=F.x,p[B*4+1]=F.y,p[B*4+2]=F.z,p[B*4+3]=j}for(let B=0,se=T.length;B<se;++B){const ie=T[B],j=ie.start,W=ie.count;for(let J=j,ue=j+W;J<ue;J+=3)N(s[J+0]),N(s[J+1]),N(s[J+2])}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new fi(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let g=0,M=s.count;g<M;g++)s.setXYZ(g,0,0,0);const o=new te,l=new te,d=new te,c=new te,p=new te,m=new te,v=new te,x=new te;if(e)for(let g=0,M=e.count;g<M;g+=3){const C=e.getX(g+0),y=e.getX(g+1),_=e.getX(g+2);o.fromBufferAttribute(n,C),l.fromBufferAttribute(n,y),d.fromBufferAttribute(n,_),v.subVectors(d,l),x.subVectors(o,l),v.cross(x),c.fromBufferAttribute(s,C),p.fromBufferAttribute(s,y),m.fromBufferAttribute(s,_),c.add(v),p.add(v),m.add(v),s.setXYZ(C,c.x,c.y,c.z),s.setXYZ(y,p.x,p.y,p.z),s.setXYZ(_,m.x,m.y,m.z)}else for(let g=0,M=n.count;g<M;g+=3)o.fromBufferAttribute(n,g+0),l.fromBufferAttribute(n,g+1),d.fromBufferAttribute(n,g+2),v.subVectors(d,l),x.subVectors(o,l),v.cross(x),s.setXYZ(g+0,v.x,v.y,v.z),s.setXYZ(g+1,v.x,v.y,v.z),s.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const e=this.attributes.normal;for(let n=0,s=e.count;n<s;n++)Xt.fromBufferAttribute(e,n),Xt.normalize(),e.setXYZ(n,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(c,p){const m=c.array,v=c.itemSize,x=c.normalized,g=new m.constructor(p.length*v);let M=0,C=0;for(let y=0,_=p.length;y<_;y++){c.isInterleavedBufferAttribute?M=p[y]*c.data.stride+c.offset:M=p[y]*v;for(let A=0;A<v;A++)g[C++]=m[M++]}return new fi(g,v,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ir,s=this.index.array,o=this.attributes;for(const c in o){const p=o[c],m=e(p,s);n.setAttribute(c,m)}const l=this.morphAttributes;for(const c in l){const p=[],m=l[c];for(let v=0,x=m.length;v<x;v++){const g=m[v],M=e(g,s);p.push(M)}n.morphAttributes[c]=p}n.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let c=0,p=d.length;c<p;c++){const m=d[c];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const o={};let l=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let x=0,g=m.length;x<g;x++){const M=m[x];v.push(M.toJSON(e.data))}v.length>0&&(o[p]=v,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(n));const o=e.attributes;for(const m in o){const v=o[m];this.setAttribute(m,v.clone(n))}const l=e.morphAttributes;for(const m in l){const v=[],x=l[m];for(let g=0,M=x.length;g<M;g++)v.push(x[g].clone(n));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,v=d.length;m<v;m++){const x=d[m];this.addGroup(x.start,x.count,x.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hp=new Zt,ai=new yv,Xa=new Gc,pp=new te,go=new te,vo=new te,_o=new te,Tc=new te,ja=new te,qa=new ot,$a=new ot,Ya=new ot,Cc=new te,Za=new te;class ci extends Nn{constructor(e=new Ir,n=new sm){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,d=o.length;l<d;l++){const c=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=l}}}}getVertexPosition(e,n){const s=this.geometry,o=s.attributes.position,l=s.morphAttributes.position,d=s.morphTargetsRelative;n.fromBufferAttribute(o,e);const c=this.morphTargetInfluences;if(l&&c){ja.set(0,0,0);for(let p=0,m=l.length;p<m;p++){const v=c[p],x=l[p];v!==0&&(Tc.fromBufferAttribute(x,e),d?ja.addScaledVector(Tc,v):ja.addScaledVector(Tc.sub(n),v))}n.add(ja)}return this.isSkinnedMesh&&this.boneTransform(e,n),n}raycast(e,n){const s=this.geometry,o=this.material,l=this.matrixWorld;if(o===void 0||(s.boundingSphere===null&&s.computeBoundingSphere(),Xa.copy(s.boundingSphere),Xa.applyMatrix4(l),ai.copy(e.ray).recast(e.near),Xa.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Xa,pp)===null||ai.origin.distanceToSquared(pp)>(e.far-e.near)**2))||(hp.copy(l).invert(),ai.copy(e.ray).applyMatrix4(hp),s.boundingBox!==null&&ai.intersectsBox(s.boundingBox)===!1))return;let d;const c=s.index,p=s.attributes.position,m=s.attributes.uv,v=s.attributes.uv2,x=s.groups,g=s.drawRange;if(c!==null)if(Array.isArray(o))for(let M=0,C=x.length;M<C;M++){const y=x[M],_=o[y.materialIndex],A=Math.max(y.start,g.start),R=Math.min(c.count,Math.min(y.start+y.count,g.start+g.count));for(let b=A,T=R;b<T;b+=3){const F=c.getX(b),U=c.getX(b+1),X=c.getX(b+2);d=Ka(this,_,e,ai,m,v,F,U,X),d&&(d.faceIndex=Math.floor(b/3),d.face.materialIndex=y.materialIndex,n.push(d))}}else{const M=Math.max(0,g.start),C=Math.min(c.count,g.start+g.count);for(let y=M,_=C;y<_;y+=3){const A=c.getX(y),R=c.getX(y+1),b=c.getX(y+2);d=Ka(this,o,e,ai,m,v,A,R,b),d&&(d.faceIndex=Math.floor(y/3),n.push(d))}}else if(p!==void 0)if(Array.isArray(o))for(let M=0,C=x.length;M<C;M++){const y=x[M],_=o[y.materialIndex],A=Math.max(y.start,g.start),R=Math.min(p.count,Math.min(y.start+y.count,g.start+g.count));for(let b=A,T=R;b<T;b+=3){const F=b,U=b+1,X=b+2;d=Ka(this,_,e,ai,m,v,F,U,X),d&&(d.faceIndex=Math.floor(b/3),d.face.materialIndex=y.materialIndex,n.push(d))}}else{const M=Math.max(0,g.start),C=Math.min(p.count,g.start+g.count);for(let y=M,_=C;y<_;y+=3){const A=y,R=y+1,b=y+2;d=Ka(this,o,e,ai,m,v,A,R,b),d&&(d.faceIndex=Math.floor(y/3),n.push(d))}}}}function Lv(u,e,n,s,o,l,d,c){let p;if(e.side===In?p=s.intersectTriangle(d,l,o,!0,c):p=s.intersectTriangle(o,l,d,e.side===nr,c),p===null)return null;Za.copy(c),Za.applyMatrix4(u.matrixWorld);const m=n.ray.origin.distanceTo(Za);return m<n.near||m>n.far?null:{distance:m,point:Za.clone(),object:u}}function Ka(u,e,n,s,o,l,d,c,p){u.getVertexPosition(d,go),u.getVertexPosition(c,vo),u.getVertexPosition(p,_o);const m=Lv(u,e,n,s,go,vo,_o,Cc);if(m){o&&(qa.fromBufferAttribute(o,d),$a.fromBufferAttribute(o,c),Ya.fromBufferAttribute(o,p),m.uv=Ci.getUV(Cc,go,vo,_o,qa,$a,Ya,new ot)),l&&(qa.fromBufferAttribute(l,d),$a.fromBufferAttribute(l,c),Ya.fromBufferAttribute(l,p),m.uv2=Ci.getUV(Cc,go,vo,_o,qa,$a,Ya,new ot));const v={a:d,b:c,c:p,normal:new te,materialIndex:0};Ci.getNormal(go,vo,_o,v.normal),m.face=v}return m}class Lo extends Ir{constructor(e=1,n=1,s=1,o=1,l=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:s,widthSegments:o,heightSegments:l,depthSegments:d};const c=this;o=Math.floor(o),l=Math.floor(l),d=Math.floor(d);const p=[],m=[],v=[],x=[];let g=0,M=0;C("z","y","x",-1,-1,s,n,e,d,l,0),C("z","y","x",1,-1,s,n,-e,d,l,1),C("x","z","y",1,1,e,s,n,o,d,2),C("x","z","y",1,-1,e,s,-n,o,d,3),C("x","y","z",1,-1,e,n,s,o,l,4),C("x","y","z",-1,-1,e,n,-s,o,l,5),this.setIndex(p),this.setAttribute("position",new Lr(m,3)),this.setAttribute("normal",new Lr(v,3)),this.setAttribute("uv",new Lr(x,2));function C(y,_,A,R,b,T,F,U,X,E,N){const B=T/X,se=F/E,ie=T/2,j=F/2,W=U/2,J=X+1,ue=E+1;let de=0,G=0;const ee=new te;for(let Y=0;Y<ue;Y++){const k=Y*se-j;for(let D=0;D<J;D++){const ne=D*B-ie;ee[y]=ne*R,ee[_]=k*b,ee[A]=W,m.push(ee.x,ee.y,ee.z),ee[y]=0,ee[_]=0,ee[A]=U>0?1:-1,v.push(ee.x,ee.y,ee.z),x.push(D/X),x.push(1-Y/E),de+=1}}for(let Y=0;Y<E;Y++)for(let k=0;k<X;k++){const D=g+k+J*Y,ne=g+k+J*(Y+1),ce=g+(k+1)+J*(Y+1),H=g+(k+1)+J*Y;p.push(D,ne,H),p.push(ne,ce,H),G+=6}c.addGroup(M,G,N),M+=G,g+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Es(u){const e={};for(const n in u){e[n]={};for(const s in u[n]){const o=u[n][s];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?e[n][s]=o.clone():Array.isArray(o)?e[n][s]=o.slice():e[n][s]=o}}return e}function dn(u){const e={};for(let n=0;n<u.length;n++){const s=Es(u[n]);for(const o in s)e[o]=s[o]}return e}function Rv(u){const e=[];for(let n=0;n<u.length;n++)e.push(u[n].clone());return e}function lm(u){return u.getRenderTarget()===null&&u.outputEncoding===vt?li:To}const Pv={clone:Es,merge:dn};var Dv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ai extends fl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dv,this.fragmentShader=Iv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Rv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const d=this.uniforms[o].value;d&&d.isTexture?n.uniforms[o]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?n.uniforms[o]={type:"c",value:d.getHex()}:d&&d.isVector2?n.uniforms[o]={type:"v2",value:d.toArray()}:d&&d.isVector3?n.uniforms[o]={type:"v3",value:d.toArray()}:d&&d.isVector4?n.uniforms[o]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?n.uniforms[o]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?n.uniforms[o]={type:"m4",value:d.toArray()}:n.uniforms[o]={value:d}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(n.extensions=s),n}}class um extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(-n[8],-n[9],-n[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Jn extends um{constructor(e=50,n=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=np*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ac*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return np*2*Math.atan(Math.tan(ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,s,o,l,d){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(ac*.5*this.fov)/this.zoom,s=2*n,o=this.aspect*s,l=-.5*o;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;l+=d.offsetX*o/p,n-=d.offsetY*s/m,o*=d.width/p,s*=d.height/m}const c=this.filmOffset;c!==0&&(l+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,n,n-s,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const ds=-90,hs=1;class Nv extends Nn{constructor(e,n,s){super(),this.type="CubeCamera",this.renderTarget=s;const o=new Jn(ds,hs,e,n);o.layers=this.layers,o.up.set(0,1,0),o.lookAt(1,0,0),this.add(o);const l=new Jn(ds,hs,e,n);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(-1,0,0),this.add(l);const d=new Jn(ds,hs,e,n);d.layers=this.layers,d.up.set(0,0,-1),d.lookAt(0,1,0),this.add(d);const c=new Jn(ds,hs,e,n);c.layers=this.layers,c.up.set(0,0,1),c.lookAt(0,-1,0),this.add(c);const p=new Jn(ds,hs,e,n);p.layers=this.layers,p.up.set(0,1,0),p.lookAt(0,0,1),this.add(p);const m=new Jn(ds,hs,e,n);m.layers=this.layers,m.up.set(0,1,0),m.lookAt(0,0,-1),this.add(m)}update(e,n){this.parent===null&&this.updateMatrixWorld();const s=this.renderTarget,[o,l,d,c,p,m]=this.children,v=e.getRenderTarget(),x=e.toneMapping,g=e.xr.enabled;e.toneMapping=bi,e.xr.enabled=!1;const M=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0),e.render(n,o),e.setRenderTarget(s,1),e.render(n,l),e.setRenderTarget(s,2),e.render(n,d),e.setRenderTarget(s,3),e.render(n,c),e.setRenderTarget(s,4),e.render(n,p),s.texture.generateMipmaps=M,e.setRenderTarget(s,5),e.render(n,m),e.setRenderTarget(v),e.toneMapping=x,e.xr.enabled=g,s.texture.needsPMREMUpdate=!0}}class cm extends pn{constructor(e,n,s,o,l,d,c,p,m,v){e=e!==void 0?e:[],n=n!==void 0?n:Ss,super(e,n,s,o,l,d,c,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kv extends Dr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new cm(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:an}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.encoding=n.encoding,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Lo(5,5,5),l=new Ai({name:"CubemapFromEquirect",uniforms:Es(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:In,blending:tr});l.uniforms.tEquirect.value=n;const d=new ci(o,l),c=n.minFilter;return n.minFilter===wo&&(n.minFilter=an),new Nv(1,10,this).update(e,d),n.minFilter=c,d.geometry.dispose(),d.material.dispose(),this}clear(e,n,s,o){const l=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(n,s,o);e.setRenderTarget(l)}}const bc=new te,Fv=new te,zv=new hn;class wr{constructor(e=new te(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,s,o){return this.normal.set(e,n,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,s){const o=bc.subVectors(s,n).cross(Fv.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const s=e.delta(bc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:n.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const n=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return n<0&&s>0||s<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const s=n||zv.getNormalMatrix(e),o=this.coplanarPoint(bc).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ps=new Gc,Qa=new te;class fm{constructor(e=new wr,n=new wr,s=new wr,o=new wr,l=new wr,d=new wr){this.planes=[e,n,s,o,l,d]}set(e,n,s,o,l,d){const c=this.planes;return c[0].copy(e),c[1].copy(n),c[2].copy(s),c[3].copy(o),c[4].copy(l),c[5].copy(d),this}copy(e){const n=this.planes;for(let s=0;s<6;s++)n[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e){const n=this.planes,s=e.elements,o=s[0],l=s[1],d=s[2],c=s[3],p=s[4],m=s[5],v=s[6],x=s[7],g=s[8],M=s[9],C=s[10],y=s[11],_=s[12],A=s[13],R=s[14],b=s[15];return n[0].setComponents(c-o,x-p,y-g,b-_).normalize(),n[1].setComponents(c+o,x+p,y+g,b+_).normalize(),n[2].setComponents(c+l,x+m,y+M,b+A).normalize(),n[3].setComponents(c-l,x-m,y-M,b-A).normalize(),n[4].setComponents(c-d,x-v,y-C,b-R).normalize(),n[5].setComponents(c+d,x+v,y+C,b+R).normalize(),this}intersectsObject(e){const n=e.geometry;return n.boundingSphere===null&&n.computeBoundingSphere(),ps.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSprite(e){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){const n=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(n[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const n=this.planes;for(let s=0;s<6;s++){const o=n[s];if(Qa.x=o.normal.x>0?e.max.x:e.min.x,Qa.y=o.normal.y>0?e.max.y:e.min.y,Qa.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function dm(){let u=null,e=!1,n=null,s=null;function o(l,d){n(l,d),s=u.requestAnimationFrame(o)}return{start:function(){e!==!0&&n!==null&&(s=u.requestAnimationFrame(o),e=!0)},stop:function(){u.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){n=l},setContext:function(l){u=l}}}function Uv(u,e){const n=e.isWebGL2,s=new WeakMap;function o(m,v){const x=m.array,g=m.usage,M=u.createBuffer();u.bindBuffer(v,M),u.bufferData(v,x,g),m.onUploadCallback();let C;if(x instanceof Float32Array)C=5126;else if(x instanceof Uint16Array)if(m.isFloat16BufferAttribute)if(n)C=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else C=5123;else if(x instanceof Int16Array)C=5122;else if(x instanceof Uint32Array)C=5125;else if(x instanceof Int32Array)C=5124;else if(x instanceof Int8Array)C=5120;else if(x instanceof Uint8Array)C=5121;else if(x instanceof Uint8ClampedArray)C=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:M,type:C,bytesPerElement:x.BYTES_PER_ELEMENT,version:m.version}}function l(m,v,x){const g=v.array,M=v.updateRange;u.bindBuffer(x,m),M.count===-1?u.bufferSubData(x,0,g):(n?u.bufferSubData(x,M.offset*g.BYTES_PER_ELEMENT,g,M.offset,M.count):u.bufferSubData(x,M.offset*g.BYTES_PER_ELEMENT,g.subarray(M.offset,M.offset+M.count)),M.count=-1),v.onUploadCallback()}function d(m){return m.isInterleavedBufferAttribute&&(m=m.data),s.get(m)}function c(m){m.isInterleavedBufferAttribute&&(m=m.data);const v=s.get(m);v&&(u.deleteBuffer(v.buffer),s.delete(m))}function p(m,v){if(m.isGLBufferAttribute){const g=s.get(m);(!g||g.version<m.version)&&s.set(m,{buffer:m.buffer,type:m.type,bytesPerElement:m.elementSize,version:m.version});return}m.isInterleavedBufferAttribute&&(m=m.data);const x=s.get(m);x===void 0?s.set(m,o(m,v)):x.version<m.version&&(l(x.buffer,m,v),x.version=m.version)}return{get:d,remove:c,update:p}}class Ro extends Ir{constructor(e=1,n=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:s,heightSegments:o};const l=e/2,d=n/2,c=Math.floor(s),p=Math.floor(o),m=c+1,v=p+1,x=e/c,g=n/p,M=[],C=[],y=[],_=[];for(let A=0;A<v;A++){const R=A*g-d;for(let b=0;b<m;b++){const T=b*x-l;C.push(T,-R,0),y.push(0,0,1),_.push(b/c),_.push(1-A/p)}}for(let A=0;A<p;A++)for(let R=0;R<c;R++){const b=R+m*A,T=R+m*(A+1),F=R+1+m*(A+1),U=R+1+m*A;M.push(b,T,U),M.push(T,F,U)}this.setIndex(M),this.setAttribute("position",new Lr(C,3)),this.setAttribute("normal",new Lr(y,3)),this.setAttribute("uv",new Lr(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.width,e.height,e.widthSegments,e.heightSegments)}}var Ov=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Bv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vv=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Gv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xv="vec3 transformed = vec3( position );",jv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qv=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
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
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float roughness ) {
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
#ifdef USE_IRIDESCENCE
	vec3 BRDF_GGX_Iridescence( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float iridescence, const in vec3 iridescenceFresnel, const in float roughness ) {
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = mix( F_Schlick( f0, f90, dotVH ), iridescenceFresnel, iridescence );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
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
float G_BlinnPhong_Implicit( ) {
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
#endif`,$v=`#ifdef USE_IRIDESCENCE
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
		float R21 = R12;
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
#endif`,Yv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,r_=`#define PI 3.141592653589793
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,s_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,o_=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,u_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f_="gl_FragColor = linearToOutputTexel( gl_FragColor );",d_=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h_=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,p_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M_=`#ifdef USE_GRADIENTMAP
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
}`,w_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,E_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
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
#endif`,A_=`#if defined( USE_ENVMAP )
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
#endif`,L_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULARINTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vUv ).a;
		#endif
		#ifdef USE_SPECULARCOLORMAP
			specularColorFactor *= texture2D( specularColorMap, vUv ).rgb;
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
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEENCOLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEENROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vUv ).a;
	#endif
#endif`,N_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
};
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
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
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	#ifdef USE_IRIDESCENCE
		reflectedLight.directSpecular += irradiance * BRDF_GGX_Iridescence( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness );
	#else
		reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.roughness );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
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
}`,k_=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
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
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getSpotLightInfo( spotLight, geometry, directLight );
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,F_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,U_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,V_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,G_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,X_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Z_=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,K_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Q_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,J_=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( - vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,Mx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmission = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmission.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmission.rgb, material.transmission );
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, vec2 fullSize, float lod ) {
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
		
		vec2 lodFudge = pow( 1.95, lod ) / fullSize;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec2 fullSize = vec2( textureSize( sampler, 0 ) );
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), fullSize, floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), fullSize, ceil( lod ) );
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
	vec3 applyVolumeAttenuation( const in vec3 radiance, const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return radiance;
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance * radiance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
	}
#endif`,Rx=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,Px=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,Dx=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,Ix=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,Nx=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,kx=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,Fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
	#include <encodings_fragment>
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Hx=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,Wx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Xx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,jx=`#define DISTANCE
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
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Yx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kx=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Qx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,ey=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ty=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,ny=`#define MATCAP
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
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ry=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,oy=`#define PHONG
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
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ay=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,ly=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULARINTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
	#ifdef USE_SPECULARCOLORMAP
		uniform sampler2D specularColorMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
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
	#ifdef USE_SHEENCOLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEENROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <bsdfs>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,cy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}`,dy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hy=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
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
}`,py=`uniform vec3 color;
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
	#include <encodings_fragment>
	#include <fog_fragment>
}`,my=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,gy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Ke={alphamap_fragment:Ov,alphamap_pars_fragment:Bv,alphatest_fragment:Vv,alphatest_pars_fragment:Gv,aomap_fragment:Hv,aomap_pars_fragment:Wv,begin_vertex:Xv,beginnormal_vertex:jv,bsdfs:qv,iridescence_fragment:$v,bumpmap_pars_fragment:Yv,clipping_planes_fragment:Zv,clipping_planes_pars_fragment:Kv,clipping_planes_pars_vertex:Qv,clipping_planes_vertex:Jv,color_fragment:e_,color_pars_fragment:t_,color_pars_vertex:n_,color_vertex:i_,common:r_,cube_uv_reflection_fragment:s_,defaultnormal_vertex:o_,displacementmap_pars_vertex:a_,displacementmap_vertex:l_,emissivemap_fragment:u_,emissivemap_pars_fragment:c_,encodings_fragment:f_,encodings_pars_fragment:d_,envmap_fragment:h_,envmap_common_pars_fragment:p_,envmap_pars_fragment:m_,envmap_pars_vertex:g_,envmap_physical_pars_fragment:A_,envmap_vertex:v_,fog_vertex:__,fog_pars_vertex:x_,fog_fragment:y_,fog_pars_fragment:S_,gradientmap_pars_fragment:M_,lightmap_fragment:w_,lightmap_pars_fragment:E_,lights_lambert_fragment:T_,lights_lambert_pars_fragment:C_,lights_pars_begin:b_,lights_toon_fragment:L_,lights_toon_pars_fragment:R_,lights_phong_fragment:P_,lights_phong_pars_fragment:D_,lights_physical_fragment:I_,lights_physical_pars_fragment:N_,lights_fragment_begin:k_,lights_fragment_maps:F_,lights_fragment_end:z_,logdepthbuf_fragment:U_,logdepthbuf_pars_fragment:O_,logdepthbuf_pars_vertex:B_,logdepthbuf_vertex:V_,map_fragment:G_,map_pars_fragment:H_,map_particle_fragment:W_,map_particle_pars_fragment:X_,metalnessmap_fragment:j_,metalnessmap_pars_fragment:q_,morphcolor_vertex:$_,morphnormal_vertex:Y_,morphtarget_pars_vertex:Z_,morphtarget_vertex:K_,normal_fragment_begin:Q_,normal_fragment_maps:J_,normal_pars_fragment:ex,normal_pars_vertex:tx,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:rx,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:ox,iridescence_pars_fragment:ax,output_fragment:lx,packing:ux,premultiplied_alpha_fragment:cx,project_vertex:fx,dithering_fragment:dx,dithering_pars_fragment:hx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:vx,shadowmap_vertex:_x,shadowmask_pars_fragment:xx,skinbase_vertex:yx,skinning_pars_vertex:Sx,skinning_vertex:Mx,skinnormal_vertex:wx,specularmap_fragment:Ex,specularmap_pars_fragment:Tx,tonemapping_fragment:Cx,tonemapping_pars_fragment:bx,transmission_fragment:Ax,transmission_pars_fragment:Lx,uv_pars_fragment:Rx,uv_pars_vertex:Px,uv_vertex:Dx,uv2_pars_fragment:Ix,uv2_pars_vertex:Nx,uv2_vertex:kx,worldpos_vertex:Fx,background_vert:zx,background_frag:Ux,backgroundCube_vert:Ox,backgroundCube_frag:Bx,cube_vert:Vx,cube_frag:Gx,depth_vert:Hx,depth_frag:Wx,distanceRGBA_vert:Xx,distanceRGBA_frag:jx,equirect_vert:qx,equirect_frag:$x,linedashed_vert:Yx,linedashed_frag:Zx,meshbasic_vert:Kx,meshbasic_frag:Qx,meshlambert_vert:Jx,meshlambert_frag:ey,meshmatcap_vert:ty,meshmatcap_frag:ny,meshnormal_vert:iy,meshnormal_frag:ry,meshphong_vert:sy,meshphong_frag:oy,meshphysical_vert:ay,meshphysical_frag:ly,meshtoon_vert:uy,meshtoon_frag:cy,points_vert:fy,points_frag:dy,shadow_vert:hy,shadow_frag:py,sprite_vert:my,sprite_frag:gy},Ee={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new hn},uv2Transform:{value:new hn},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new hn}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new hn}}},ui={basic:{uniforms:dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new xt(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:dn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:dn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new xt(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:dn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:dn([Ee.points,Ee.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:dn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:dn([Ee.common,Ee.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:dn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:dn([Ee.sprite,Ee.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new hn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:dn([Ee.common,Ee.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:dn([Ee.lights,Ee.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ui.physical={uniforms:dn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new ot(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Ja={r:0,b:0,g:0};function vy(u,e,n,s,o,l,d){const c=new xt(0);let p=l===!0?0:1,m,v,x=null,g=0,M=null;function C(_,A){let R=!1,b=A.isScene===!0?A.background:null;b&&b.isTexture&&(b=(A.backgroundBlurriness>0?n:e).get(b));const T=u.xr,F=T.getSession&&T.getSession();F&&F.environmentBlendMode==="additive"&&(b=null),b===null?y(c,p):b&&b.isColor&&(y(b,1),R=!0),(u.autoClear||R)&&u.clear(u.autoClearColor,u.autoClearDepth,u.autoClearStencil),b&&(b.isCubeTexture||b.mapping===ul)?(v===void 0&&(v=new ci(new Lo(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Es(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(U,X,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(v)),v.material.uniforms.envMap.value=b,v.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,v.material.toneMapped=b.encoding!==vt,(x!==b||g!==b.version||M!==u.toneMapping)&&(v.material.needsUpdate=!0,x=b,g=b.version,M=u.toneMapping),v.layers.enableAll(),_.unshift(v,v.geometry,v.material,0,0,null)):b&&b.isTexture&&(m===void 0&&(m=new ci(new Ro(2,2),new Ai({name:"BackgroundMaterial",uniforms:Es(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(m)),m.material.uniforms.t2D.value=b,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.toneMapped=b.encoding!==vt,b.matrixAutoUpdate===!0&&b.updateMatrix(),m.material.uniforms.uvTransform.value.copy(b.matrix),(x!==b||g!==b.version||M!==u.toneMapping)&&(m.material.needsUpdate=!0,x=b,g=b.version,M=u.toneMapping),m.layers.enableAll(),_.unshift(m,m.geometry,m.material,0,0,null))}function y(_,A){_.getRGB(Ja,lm(u)),s.buffers.color.setClear(Ja.r,Ja.g,Ja.b,A,d)}return{getClearColor:function(){return c},setClearColor:function(_,A=1){c.set(_),p=A,y(c,p)},getClearAlpha:function(){return p},setClearAlpha:function(_){p=_,y(c,p)},render:C}}function _y(u,e,n,s){const o=u.getParameter(34921),l=s.isWebGL2?null:e.get("OES_vertex_array_object"),d=s.isWebGL2||l!==null,c={},p=_(null);let m=p,v=!1;function x(W,J,ue,de,G){let ee=!1;if(d){const Y=y(de,ue,J);m!==Y&&(m=Y,M(m.object)),ee=A(W,de,ue,G),ee&&R(W,de,ue,G)}else{const Y=J.wireframe===!0;(m.geometry!==de.id||m.program!==ue.id||m.wireframe!==Y)&&(m.geometry=de.id,m.program=ue.id,m.wireframe=Y,ee=!0)}G!==null&&n.update(G,34963),(ee||v)&&(v=!1,E(W,J,ue,de),G!==null&&u.bindBuffer(34963,n.get(G).buffer))}function g(){return s.isWebGL2?u.createVertexArray():l.createVertexArrayOES()}function M(W){return s.isWebGL2?u.bindVertexArray(W):l.bindVertexArrayOES(W)}function C(W){return s.isWebGL2?u.deleteVertexArray(W):l.deleteVertexArrayOES(W)}function y(W,J,ue){const de=ue.wireframe===!0;let G=c[W.id];G===void 0&&(G={},c[W.id]=G);let ee=G[J.id];ee===void 0&&(ee={},G[J.id]=ee);let Y=ee[de];return Y===void 0&&(Y=_(g()),ee[de]=Y),Y}function _(W){const J=[],ue=[],de=[];for(let G=0;G<o;G++)J[G]=0,ue[G]=0,de[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:ue,attributeDivisors:de,object:W,attributes:{},index:null}}function A(W,J,ue,de){const G=m.attributes,ee=J.attributes;let Y=0;const k=ue.getAttributes();for(const D in k)if(k[D].location>=0){const ce=G[D];let H=ee[D];if(H===void 0&&(D==="instanceMatrix"&&W.instanceMatrix&&(H=W.instanceMatrix),D==="instanceColor"&&W.instanceColor&&(H=W.instanceColor)),ce===void 0||ce.attribute!==H||H&&ce.data!==H.data)return!0;Y++}return m.attributesNum!==Y||m.index!==de}function R(W,J,ue,de){const G={},ee=J.attributes;let Y=0;const k=ue.getAttributes();for(const D in k)if(k[D].location>=0){let ce=ee[D];ce===void 0&&(D==="instanceMatrix"&&W.instanceMatrix&&(ce=W.instanceMatrix),D==="instanceColor"&&W.instanceColor&&(ce=W.instanceColor));const H={};H.attribute=ce,ce&&ce.data&&(H.data=ce.data),G[D]=H,Y++}m.attributes=G,m.attributesNum=Y,m.index=de}function b(){const W=m.newAttributes;for(let J=0,ue=W.length;J<ue;J++)W[J]=0}function T(W){F(W,0)}function F(W,J){const ue=m.newAttributes,de=m.enabledAttributes,G=m.attributeDivisors;ue[W]=1,de[W]===0&&(u.enableVertexAttribArray(W),de[W]=1),G[W]!==J&&((s.isWebGL2?u:e.get("ANGLE_instanced_arrays"))[s.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](W,J),G[W]=J)}function U(){const W=m.newAttributes,J=m.enabledAttributes;for(let ue=0,de=J.length;ue<de;ue++)J[ue]!==W[ue]&&(u.disableVertexAttribArray(ue),J[ue]=0)}function X(W,J,ue,de,G,ee){s.isWebGL2===!0&&(ue===5124||ue===5125)?u.vertexAttribIPointer(W,J,ue,G,ee):u.vertexAttribPointer(W,J,ue,de,G,ee)}function E(W,J,ue,de){if(s.isWebGL2===!1&&(W.isInstancedMesh||de.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;b();const G=de.attributes,ee=ue.getAttributes(),Y=J.defaultAttributeValues;for(const k in ee){const D=ee[k];if(D.location>=0){let ne=G[k];if(ne===void 0&&(k==="instanceMatrix"&&W.instanceMatrix&&(ne=W.instanceMatrix),k==="instanceColor"&&W.instanceColor&&(ne=W.instanceColor)),ne!==void 0){const ce=ne.normalized,H=ne.itemSize,ve=n.get(ne);if(ve===void 0)continue;const ye=ve.buffer,xe=ve.type,Se=ve.bytesPerElement;if(ne.isInterleavedBufferAttribute){const Ie=ne.data,$e=Ie.stride,Ze=ne.offset;if(Ie.isInstancedInterleavedBuffer){for(let et=0;et<D.locationSize;et++)F(D.location+et,Ie.meshPerAttribute);W.isInstancedMesh!==!0&&de._maxInstanceCount===void 0&&(de._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let et=0;et<D.locationSize;et++)T(D.location+et);u.bindBuffer(34962,ye);for(let et=0;et<D.locationSize;et++)X(D.location+et,H/D.locationSize,xe,ce,$e*Se,(Ze+H/D.locationSize*et)*Se)}else{if(ne.isInstancedBufferAttribute){for(let Ie=0;Ie<D.locationSize;Ie++)F(D.location+Ie,ne.meshPerAttribute);W.isInstancedMesh!==!0&&de._maxInstanceCount===void 0&&(de._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Ie=0;Ie<D.locationSize;Ie++)T(D.location+Ie);u.bindBuffer(34962,ye);for(let Ie=0;Ie<D.locationSize;Ie++)X(D.location+Ie,H/D.locationSize,xe,ce,H*Se,H/D.locationSize*Ie*Se)}}else if(Y!==void 0){const ce=Y[k];if(ce!==void 0)switch(ce.length){case 2:u.vertexAttrib2fv(D.location,ce);break;case 3:u.vertexAttrib3fv(D.location,ce);break;case 4:u.vertexAttrib4fv(D.location,ce);break;default:u.vertexAttrib1fv(D.location,ce)}}}}U()}function N(){ie();for(const W in c){const J=c[W];for(const ue in J){const de=J[ue];for(const G in de)C(de[G].object),delete de[G];delete J[ue]}delete c[W]}}function B(W){if(c[W.id]===void 0)return;const J=c[W.id];for(const ue in J){const de=J[ue];for(const G in de)C(de[G].object),delete de[G];delete J[ue]}delete c[W.id]}function se(W){for(const J in c){const ue=c[J];if(ue[W.id]===void 0)continue;const de=ue[W.id];for(const G in de)C(de[G].object),delete de[G];delete ue[W.id]}}function ie(){j(),v=!0,m!==p&&(m=p,M(m.object))}function j(){p.geometry=null,p.program=null,p.wireframe=!1}return{setup:x,reset:ie,resetDefaultState:j,dispose:N,releaseStatesOfGeometry:B,releaseStatesOfProgram:se,initAttributes:b,enableAttribute:T,disableUnusedAttributes:U}}function xy(u,e,n,s){const o=s.isWebGL2;let l;function d(m){l=m}function c(m,v){u.drawArrays(l,m,v),n.update(v,l,1)}function p(m,v,x){if(x===0)return;let g,M;if(o)g=u,M="drawArraysInstanced";else if(g=e.get("ANGLE_instanced_arrays"),M="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[M](l,m,v,x),n.update(v,l,x)}this.setMode=d,this.render=c,this.renderInstances=p}function yy(u,e,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const X=e.get("EXT_texture_filter_anisotropic");s=u.getParameter(X.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(X){if(X==="highp"){if(u.getShaderPrecisionFormat(35633,36338).precision>0&&u.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";X="mediump"}return X==="mediump"&&u.getShaderPrecisionFormat(35633,36337).precision>0&&u.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const d=typeof WebGL2RenderingContext<"u"&&u instanceof WebGL2RenderingContext;let c=n.precision!==void 0?n.precision:"highp";const p=l(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);const m=d||e.has("WEBGL_draw_buffers"),v=n.logarithmicDepthBuffer===!0,x=u.getParameter(34930),g=u.getParameter(35660),M=u.getParameter(3379),C=u.getParameter(34076),y=u.getParameter(34921),_=u.getParameter(36347),A=u.getParameter(36348),R=u.getParameter(36349),b=g>0,T=d||e.has("OES_texture_float"),F=b&&T,U=d?u.getParameter(36183):0;return{isWebGL2:d,drawBuffers:m,getMaxAnisotropy:o,getMaxPrecision:l,precision:c,logarithmicDepthBuffer:v,maxTextures:x,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:C,maxAttributes:y,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:R,vertexTextures:b,floatFragmentTextures:T,floatVertexTextures:F,maxSamples:U}}function Sy(u){const e=this;let n=null,s=0,o=!1,l=!1;const d=new wr,c=new hn,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(x,g){const M=x.length!==0||g||s!==0||o;return o=g,s=x.length,M},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,g){n=v(x,g,0)},this.setState=function(x,g,M){const C=x.clippingPlanes,y=x.clipIntersection,_=x.clipShadows,A=u.get(x);if(!o||C===null||C.length===0||l&&!_)l?v(null):m();else{const R=l?0:s,b=R*4;let T=A.clippingState||null;p.value=T,T=v(C,g,b,M);for(let F=0;F!==b;++F)T[F]=n[F];A.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=R}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(x,g,M,C){const y=x!==null?x.length:0;let _=null;if(y!==0){if(_=p.value,C!==!0||_===null){const A=M+y*4,R=g.matrixWorldInverse;c.getNormalMatrix(R),(_===null||_.length<A)&&(_=new Float32Array(A));for(let b=0,T=M;b!==y;++b,T+=4)d.copy(x[b]).applyMatrix4(R,c),d.normal.toArray(_,T),_[T+3]=d.constant}p.value=_,p.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,_}}function My(u){let e=new WeakMap;function n(d,c){return c===Ic?d.mapping=Ss:c===Nc&&(d.mapping=Ms),d}function s(d){if(d&&d.isTexture&&d.isRenderTargetTexture===!1){const c=d.mapping;if(c===Ic||c===Nc)if(e.has(d)){const p=e.get(d).texture;return n(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const m=new kv(p.height/2);return m.fromEquirectangularTexture(u,d),e.set(d,m),d.addEventListener("dispose",o),n(m.texture,d.mapping)}else return null}}return d}function o(d){const c=d.target;c.removeEventListener("dispose",o);const p=e.get(c);p!==void 0&&(e.delete(c),p.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}class Hc extends um{constructor(e=-1,n=1,s=1,o=-1,l=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=s,this.bottom=o,this.near=l,this.far=d,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,s,o,l,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=s-e,d=s+e,c=o+n,p=o-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,d=l+m*this.view.width,c-=v*this.view.offsetY,p=c-v*this.view.height}this.projectionMatrix.makeOrthographic(l,d,c,p,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const vs=4,mp=[.125,.215,.35,.446,.526,.582],Tr=20,Ac=new Hc,gp=new xt;let Lc=null;const Er=(1+Math.sqrt(5))/2,ms=1/Er,vp=[new te(1,1,1),new te(-1,1,1),new te(1,1,-1),new te(-1,1,-1),new te(0,Er,ms),new te(0,Er,-ms),new te(ms,0,Er),new te(-ms,0,Er),new te(Er,ms,0),new te(-Er,ms,0)];class _p{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,s=.1,o=100){Lc=this._renderer.getRenderTarget(),this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,o,l),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lc),e.scissorTest=!1,el(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ss||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lc=this._renderer.getRenderTarget();const s=n||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,s={magFilter:an,minFilter:an,generateMipmaps:!1,type:Eo,format:ti,encoding:Pr,depthBuffer:!1},o=xp(e,n,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xp(e,n,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wy(l)),this._blurMaterial=Ey(l,e,n)}return o}_compileMaterial(e){const n=new ci(this._lodPlanes[0],e);this._renderer.compile(n,Ac)}_sceneToCubeUV(e,n,s,o){const c=new Jn(90,1,n,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],v=this._renderer,x=v.autoClear,g=v.toneMapping;v.getClearColor(gp),v.toneMapping=bi,v.autoClear=!1;const M=new sm({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),C=new ci(new Lo,M);let y=!1;const _=e.background;_?_.isColor&&(M.color.copy(_),e.background=null,y=!0):(M.color.copy(gp),y=!0);for(let A=0;A<6;A++){const R=A%3;R===0?(c.up.set(0,p[A],0),c.lookAt(m[A],0,0)):R===1?(c.up.set(0,0,p[A]),c.lookAt(0,m[A],0)):(c.up.set(0,p[A],0),c.lookAt(0,0,m[A]));const b=this._cubeSize;el(o,R*b,A>2?b:0,b,b),v.setRenderTarget(o),y&&v.render(C,c),v.render(e,c)}C.geometry.dispose(),C.material.dispose(),v.toneMapping=g,v.autoClear=x,e.background=_}_textureToCubeUV(e,n){const s=this._renderer,o=e.mapping===Ss||e.mapping===Ms;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yp());const l=o?this._cubemapMaterial:this._equirectMaterial,d=new ci(this._lodPlanes[0],l),c=l.uniforms;c.envMap.value=e;const p=this._cubeSize;el(n,0,0,3*p,2*p),s.setRenderTarget(n),s.render(d,Ac)}_applyPMREM(e){const n=this._renderer,s=n.autoClear;n.autoClear=!1;for(let o=1;o<this._lodPlanes.length;o++){const l=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),d=vp[(o-1)%vp.length];this._blur(e,o-1,o,l,d)}n.autoClear=s}_blur(e,n,s,o,l){const d=this._pingPongRenderTarget;this._halfBlur(e,d,n,s,o,"latitudinal",l),this._halfBlur(d,e,s,s,o,"longitudinal",l)}_halfBlur(e,n,s,o,l,d,c){const p=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,x=new ci(this._lodPlanes[o],m),g=m.uniforms,M=this._sizeLods[s]-1,C=isFinite(l)?Math.PI/(2*M):2*Math.PI/(2*Tr-1),y=l/C,_=isFinite(l)?1+Math.floor(v*y):Tr;_>Tr&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Tr}`);const A=[];let R=0;for(let X=0;X<Tr;++X){const E=X/y,N=Math.exp(-E*E/2);A.push(N),X===0?R+=N:X<_&&(R+=2*N)}for(let X=0;X<A.length;X++)A[X]=A[X]/R;g.envMap.value=e.texture,g.samples.value=_,g.weights.value=A,g.latitudinal.value=d==="latitudinal",c&&(g.poleAxis.value=c);const{_lodMax:b}=this;g.dTheta.value=C,g.mipInt.value=b-s;const T=this._sizeLods[o],F=3*T*(o>b-vs?o-b+vs:0),U=4*(this._cubeSize-T);el(n,F,U,3*T,2*T),p.setRenderTarget(n),p.render(x,Ac)}}function wy(u){const e=[],n=[],s=[];let o=u;const l=u-vs+1+mp.length;for(let d=0;d<l;d++){const c=Math.pow(2,o);n.push(c);let p=1/c;d>u-vs?p=mp[d-u+vs-1]:d===0&&(p=0),s.push(p);const m=1/(c-2),v=-m,x=1+m,g=[v,v,x,v,x,x,v,v,x,x,v,x],M=6,C=6,y=3,_=2,A=1,R=new Float32Array(y*C*M),b=new Float32Array(_*C*M),T=new Float32Array(A*C*M);for(let U=0;U<M;U++){const X=U%3*2/3-1,E=U>2?0:-1,N=[X,E,0,X+2/3,E,0,X+2/3,E+1,0,X,E,0,X+2/3,E+1,0,X,E+1,0];R.set(N,y*C*U),b.set(g,_*C*U);const B=[U,U,U,U,U,U];T.set(B,A*C*U)}const F=new Ir;F.setAttribute("position",new fi(R,y)),F.setAttribute("uv",new fi(b,_)),F.setAttribute("faceIndex",new fi(T,A)),e.push(F),o>vs&&o--}return{lodPlanes:e,sizeLods:n,sigmas:s}}function xp(u,e,n){const s=new Dr(u,e,n);return s.texture.mapping=ul,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function el(u,e,n,s,o){u.viewport.set(e,n,s,o),u.scissor.set(e,n,s,o)}function Ey(u,e,n){const s=new Float32Array(Tr),o=new te(0,1,0);return new Ai({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${u}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:tr,depthTest:!1,depthWrite:!1})}function yp(){return new Ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:tr,depthTest:!1,depthWrite:!1})}function Sp(){return new Ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:tr,depthTest:!1,depthWrite:!1})}function Wc(){return`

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
	`}function Ty(u){let e=new WeakMap,n=null;function s(c){if(c&&c.isTexture){const p=c.mapping,m=p===Ic||p===Nc,v=p===Ss||p===Ms;if(m||v)if(c.isRenderTargetTexture&&c.needsPMREMUpdate===!0){c.needsPMREMUpdate=!1;let x=e.get(c);return n===null&&(n=new _p(u)),x=m?n.fromEquirectangular(c,x):n.fromCubemap(c,x),e.set(c,x),x.texture}else{if(e.has(c))return e.get(c).texture;{const x=c.image;if(m&&x&&x.height>0||v&&x&&o(x)){n===null&&(n=new _p(u));const g=m?n.fromEquirectangular(c):n.fromCubemap(c);return e.set(c,g),c.addEventListener("dispose",l),g.texture}else return null}}}return c}function o(c){let p=0;const m=6;for(let v=0;v<m;v++)c[v]!==void 0&&p++;return p===m}function l(c){const p=c.target;p.removeEventListener("dispose",l);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Cy(u){const e={};function n(s){if(e[s]!==void 0)return e[s];let o;switch(s){case"WEBGL_depth_texture":o=u.getExtension("WEBGL_depth_texture")||u.getExtension("MOZ_WEBGL_depth_texture")||u.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=u.getExtension("EXT_texture_filter_anisotropic")||u.getExtension("MOZ_EXT_texture_filter_anisotropic")||u.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=u.getExtension("WEBGL_compressed_texture_s3tc")||u.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||u.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=u.getExtension("WEBGL_compressed_texture_pvrtc")||u.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=u.getExtension(s)}return e[s]=o,o}return{has:function(s){return n(s)!==null},init:function(s){s.isWebGL2?n("EXT_color_buffer_float"):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(s){const o=n(s);return o===null&&console.warn("THREE.WebGLRenderer: "+s+" extension not supported."),o}}}function by(u,e,n,s){const o={},l=new WeakMap;function d(x){const g=x.target;g.index!==null&&e.remove(g.index);for(const C in g.attributes)e.remove(g.attributes[C]);g.removeEventListener("dispose",d),delete o[g.id];const M=l.get(g);M&&(e.remove(M),l.delete(g)),s.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function c(x,g){return o[g.id]===!0||(g.addEventListener("dispose",d),o[g.id]=!0,n.memory.geometries++),g}function p(x){const g=x.attributes;for(const C in g)e.update(g[C],34962);const M=x.morphAttributes;for(const C in M){const y=M[C];for(let _=0,A=y.length;_<A;_++)e.update(y[_],34962)}}function m(x){const g=[],M=x.index,C=x.attributes.position;let y=0;if(M!==null){const R=M.array;y=M.version;for(let b=0,T=R.length;b<T;b+=3){const F=R[b+0],U=R[b+1],X=R[b+2];g.push(F,U,U,X,X,F)}}else{const R=C.array;y=C.version;for(let b=0,T=R.length/3-1;b<T;b+=3){const F=b+0,U=b+1,X=b+2;g.push(F,U,U,X,X,F)}}const _=new(Jp(g)?am:om)(g,1);_.version=y;const A=l.get(x);A&&e.remove(A),l.set(x,_)}function v(x){const g=l.get(x);if(g){const M=x.index;M!==null&&g.version<M.version&&m(x)}else m(x);return l.get(x)}return{get:c,update:p,getWireframeAttribute:v}}function Ay(u,e,n,s){const o=s.isWebGL2;let l;function d(g){l=g}let c,p;function m(g){c=g.type,p=g.bytesPerElement}function v(g,M){u.drawElements(l,M,c,g*p),n.update(M,l,1)}function x(g,M,C){if(C===0)return;let y,_;if(o)y=u,_="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),_="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[_](l,M,c,g*p,C),n.update(M,l,C)}this.setMode=d,this.setIndex=m,this.render=v,this.renderInstances=x}function Ly(u){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,d,c){switch(n.calls++,d){case 4:n.triangles+=c*(l/3);break;case 1:n.lines+=c*(l/2);break;case 3:n.lines+=c*(l-1);break;case 2:n.lines+=c*l;break;case 0:n.points+=c*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function o(){n.frame++,n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:o,update:s}}function Ry(u,e){return u[0]-e[0]}function Py(u,e){return Math.abs(e[1])-Math.abs(u[1])}function Dy(u,e,n){const s={},o=new Float32Array(8),l=new WeakMap,d=new Yt,c=[];for(let m=0;m<8;m++)c[m]=[m,0];function p(m,v,x){const g=m.morphTargetInfluences;if(e.isWebGL2===!0){const C=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,y=C!==void 0?C.length:0;let _=l.get(v);if(_===void 0||_.count!==y){let J=function(){j.dispose(),l.delete(v),v.removeEventListener("dispose",J)};var M=J;_!==void 0&&_.texture.dispose();const b=v.morphAttributes.position!==void 0,T=v.morphAttributes.normal!==void 0,F=v.morphAttributes.color!==void 0,U=v.morphAttributes.position||[],X=v.morphAttributes.normal||[],E=v.morphAttributes.color||[];let N=0;b===!0&&(N=1),T===!0&&(N=2),F===!0&&(N=3);let B=v.attributes.position.count*N,se=1;B>e.maxTextureSize&&(se=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const ie=new Float32Array(B*se*4*y),j=new nm(ie,B,se,y);j.type=br,j.needsUpdate=!0;const W=N*4;for(let ue=0;ue<y;ue++){const de=U[ue],G=X[ue],ee=E[ue],Y=B*se*4*ue;for(let k=0;k<de.count;k++){const D=k*W;b===!0&&(d.fromBufferAttribute(de,k),ie[Y+D+0]=d.x,ie[Y+D+1]=d.y,ie[Y+D+2]=d.z,ie[Y+D+3]=0),T===!0&&(d.fromBufferAttribute(G,k),ie[Y+D+4]=d.x,ie[Y+D+5]=d.y,ie[Y+D+6]=d.z,ie[Y+D+7]=0),F===!0&&(d.fromBufferAttribute(ee,k),ie[Y+D+8]=d.x,ie[Y+D+9]=d.y,ie[Y+D+10]=d.z,ie[Y+D+11]=ee.itemSize===4?d.w:1)}}_={count:y,texture:j,size:new ot(B,se)},l.set(v,_),v.addEventListener("dispose",J)}let A=0;for(let b=0;b<g.length;b++)A+=g[b];const R=v.morphTargetsRelative?1:1-A;x.getUniforms().setValue(u,"morphTargetBaseInfluence",R),x.getUniforms().setValue(u,"morphTargetInfluences",g),x.getUniforms().setValue(u,"morphTargetsTexture",_.texture,n),x.getUniforms().setValue(u,"morphTargetsTextureSize",_.size)}else{const C=g===void 0?0:g.length;let y=s[v.id];if(y===void 0||y.length!==C){y=[];for(let T=0;T<C;T++)y[T]=[T,0];s[v.id]=y}for(let T=0;T<C;T++){const F=y[T];F[0]=T,F[1]=g[T]}y.sort(Py);for(let T=0;T<8;T++)T<C&&y[T][1]?(c[T][0]=y[T][0],c[T][1]=y[T][1]):(c[T][0]=Number.MAX_SAFE_INTEGER,c[T][1]=0);c.sort(Ry);const _=v.morphAttributes.position,A=v.morphAttributes.normal;let R=0;for(let T=0;T<8;T++){const F=c[T],U=F[0],X=F[1];U!==Number.MAX_SAFE_INTEGER&&X?(_&&v.getAttribute("morphTarget"+T)!==_[U]&&v.setAttribute("morphTarget"+T,_[U]),A&&v.getAttribute("morphNormal"+T)!==A[U]&&v.setAttribute("morphNormal"+T,A[U]),o[T]=X,R+=X):(_&&v.hasAttribute("morphTarget"+T)===!0&&v.deleteAttribute("morphTarget"+T),A&&v.hasAttribute("morphNormal"+T)===!0&&v.deleteAttribute("morphNormal"+T),o[T]=0)}const b=v.morphTargetsRelative?1:1-R;x.getUniforms().setValue(u,"morphTargetBaseInfluence",b),x.getUniforms().setValue(u,"morphTargetInfluences",o)}}return{update:p}}function Iy(u,e,n,s){let o=new WeakMap;function l(p){const m=s.render.frame,v=p.geometry,x=e.get(p,v);return o.get(x)!==m&&(e.update(x),o.set(x,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",c)===!1&&p.addEventListener("dispose",c),n.update(p.instanceMatrix,34962),p.instanceColor!==null&&n.update(p.instanceColor,34962)),x}function d(){o=new WeakMap}function c(p){const m=p.target;m.removeEventListener("dispose",c),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:l,dispose:d}}const hm=new pn,pm=new nm,mm=new _v,gm=new cm,Mp=[],wp=[],Ep=new Float32Array(16),Tp=new Float32Array(9),Cp=new Float32Array(4);function Cs(u,e,n){const s=u[0];if(s<=0||s>0)return u;const o=e*n;let l=Mp[o];if(l===void 0&&(l=new Float32Array(o),Mp[o]=l),e!==0){s.toArray(l,0);for(let d=1,c=0;d!==e;++d)c+=n,u[d].toArray(l,c)}return l}function zt(u,e){if(u.length!==e.length)return!1;for(let n=0,s=u.length;n<s;n++)if(u[n]!==e[n])return!1;return!0}function Ut(u,e){for(let n=0,s=e.length;n<s;n++)u[n]=e[n]}function dl(u,e){let n=wp[e];n===void 0&&(n=new Int32Array(e),wp[e]=n);for(let s=0;s!==e;++s)n[s]=u.allocateTextureUnit();return n}function Ny(u,e){const n=this.cache;n[0]!==e&&(u.uniform1f(this.addr,e),n[0]=e)}function ky(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(u.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;u.uniform2fv(this.addr,e),Ut(n,e)}}function Fy(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(u.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(u.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(zt(n,e))return;u.uniform3fv(this.addr,e),Ut(n,e)}}function zy(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(u.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;u.uniform4fv(this.addr,e),Ut(n,e)}}function Uy(u,e){const n=this.cache,s=e.elements;if(s===void 0){if(zt(n,e))return;u.uniformMatrix2fv(this.addr,!1,e),Ut(n,e)}else{if(zt(n,s))return;Cp.set(s),u.uniformMatrix2fv(this.addr,!1,Cp),Ut(n,s)}}function Oy(u,e){const n=this.cache,s=e.elements;if(s===void 0){if(zt(n,e))return;u.uniformMatrix3fv(this.addr,!1,e),Ut(n,e)}else{if(zt(n,s))return;Tp.set(s),u.uniformMatrix3fv(this.addr,!1,Tp),Ut(n,s)}}function By(u,e){const n=this.cache,s=e.elements;if(s===void 0){if(zt(n,e))return;u.uniformMatrix4fv(this.addr,!1,e),Ut(n,e)}else{if(zt(n,s))return;Ep.set(s),u.uniformMatrix4fv(this.addr,!1,Ep),Ut(n,s)}}function Vy(u,e){const n=this.cache;n[0]!==e&&(u.uniform1i(this.addr,e),n[0]=e)}function Gy(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(u.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;u.uniform2iv(this.addr,e),Ut(n,e)}}function Hy(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(u.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(zt(n,e))return;u.uniform3iv(this.addr,e),Ut(n,e)}}function Wy(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(u.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;u.uniform4iv(this.addr,e),Ut(n,e)}}function Xy(u,e){const n=this.cache;n[0]!==e&&(u.uniform1ui(this.addr,e),n[0]=e)}function jy(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(u.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;u.uniform2uiv(this.addr,e),Ut(n,e)}}function qy(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(u.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(zt(n,e))return;u.uniform3uiv(this.addr,e),Ut(n,e)}}function $y(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(u.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;u.uniform4uiv(this.addr,e),Ut(n,e)}}function Yy(u,e,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(u.uniform1i(this.addr,o),s[0]=o),n.setTexture2D(e||hm,o)}function Zy(u,e,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(u.uniform1i(this.addr,o),s[0]=o),n.setTexture3D(e||mm,o)}function Ky(u,e,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(u.uniform1i(this.addr,o),s[0]=o),n.setTextureCube(e||gm,o)}function Qy(u,e,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(u.uniform1i(this.addr,o),s[0]=o),n.setTexture2DArray(e||pm,o)}function Jy(u){switch(u){case 5126:return Ny;case 35664:return ky;case 35665:return Fy;case 35666:return zy;case 35674:return Uy;case 35675:return Oy;case 35676:return By;case 5124:case 35670:return Vy;case 35667:case 35671:return Gy;case 35668:case 35672:return Hy;case 35669:case 35673:return Wy;case 5125:return Xy;case 36294:return jy;case 36295:return qy;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Ky;case 36289:case 36303:case 36311:case 36292:return Qy}}function eS(u,e){u.uniform1fv(this.addr,e)}function tS(u,e){const n=Cs(e,this.size,2);u.uniform2fv(this.addr,n)}function nS(u,e){const n=Cs(e,this.size,3);u.uniform3fv(this.addr,n)}function iS(u,e){const n=Cs(e,this.size,4);u.uniform4fv(this.addr,n)}function rS(u,e){const n=Cs(e,this.size,4);u.uniformMatrix2fv(this.addr,!1,n)}function sS(u,e){const n=Cs(e,this.size,9);u.uniformMatrix3fv(this.addr,!1,n)}function oS(u,e){const n=Cs(e,this.size,16);u.uniformMatrix4fv(this.addr,!1,n)}function aS(u,e){u.uniform1iv(this.addr,e)}function lS(u,e){u.uniform2iv(this.addr,e)}function uS(u,e){u.uniform3iv(this.addr,e)}function cS(u,e){u.uniform4iv(this.addr,e)}function fS(u,e){u.uniform1uiv(this.addr,e)}function dS(u,e){u.uniform2uiv(this.addr,e)}function hS(u,e){u.uniform3uiv(this.addr,e)}function pS(u,e){u.uniform4uiv(this.addr,e)}function mS(u,e,n){const s=this.cache,o=e.length,l=dl(n,o);zt(s,l)||(u.uniform1iv(this.addr,l),Ut(s,l));for(let d=0;d!==o;++d)n.setTexture2D(e[d]||hm,l[d])}function gS(u,e,n){const s=this.cache,o=e.length,l=dl(n,o);zt(s,l)||(u.uniform1iv(this.addr,l),Ut(s,l));for(let d=0;d!==o;++d)n.setTexture3D(e[d]||mm,l[d])}function vS(u,e,n){const s=this.cache,o=e.length,l=dl(n,o);zt(s,l)||(u.uniform1iv(this.addr,l),Ut(s,l));for(let d=0;d!==o;++d)n.setTextureCube(e[d]||gm,l[d])}function _S(u,e,n){const s=this.cache,o=e.length,l=dl(n,o);zt(s,l)||(u.uniform1iv(this.addr,l),Ut(s,l));for(let d=0;d!==o;++d)n.setTexture2DArray(e[d]||pm,l[d])}function xS(u){switch(u){case 5126:return eS;case 35664:return tS;case 35665:return nS;case 35666:return iS;case 35674:return rS;case 35675:return sS;case 35676:return oS;case 5124:case 35670:return aS;case 35667:case 35671:return lS;case 35668:case 35672:return uS;case 35669:case 35673:return cS;case 5125:return fS;case 36294:return dS;case 36295:return hS;case 36296:return pS;case 35678:case 36198:case 36298:case 36306:case 35682:return mS;case 35679:case 36299:case 36307:return gS;case 35680:case 36300:case 36308:case 36293:return vS;case 36289:case 36303:case 36311:case 36292:return _S}}class yS{constructor(e,n,s){this.id=e,this.addr=s,this.cache=[],this.setValue=Jy(n.type)}}class SS{constructor(e,n,s){this.id=e,this.addr=s,this.cache=[],this.size=n.size,this.setValue=xS(n.type)}}class MS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,s){const o=this.seq;for(let l=0,d=o.length;l!==d;++l){const c=o[l];c.setValue(e,n[c.id],s)}}}const Rc=/(\w+)(\])?(\[|\.)?/g;function bp(u,e){u.seq.push(e),u.map[e.id]=e}function wS(u,e,n){const s=u.name,o=s.length;for(Rc.lastIndex=0;;){const l=Rc.exec(s),d=Rc.lastIndex;let c=l[1];const p=l[2]==="]",m=l[3];if(p&&(c=c|0),m===void 0||m==="["&&d+2===o){bp(n,m===void 0?new yS(c,u,e):new SS(c,u,e));break}else{let x=n.map[c];x===void 0&&(x=new MS(c),bp(n,x)),n=x}}}class rl{constructor(e,n){this.seq=[],this.map={};const s=e.getProgramParameter(n,35718);for(let o=0;o<s;++o){const l=e.getActiveUniform(n,o),d=e.getUniformLocation(n,l.name);wS(l,d,this)}}setValue(e,n,s,o){const l=this.map[n];l!==void 0&&l.setValue(e,s,o)}setOptional(e,n,s){const o=n[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,n,s,o){for(let l=0,d=n.length;l!==d;++l){const c=n[l],p=s[c.id];p.needsUpdate!==!1&&c.setValue(e,p.value,o)}}static seqWithValue(e,n){const s=[];for(let o=0,l=e.length;o!==l;++o){const d=e[o];d.id in n&&s.push(d)}return s}}function Ap(u,e,n){const s=u.createShader(e);return u.shaderSource(s,n),u.compileShader(s),s}let ES=0;function TS(u,e){const n=u.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,n.length);for(let d=o;d<l;d++){const c=d+1;s.push(`${c===e?">":" "} ${c}: ${n[d]}`)}return s.join(`
`)}function CS(u){switch(u){case Pr:return["Linear","( value )"];case vt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",u),["Linear","( value )"]}}function Lp(u,e,n){const s=u.getShaderParameter(e,35713),o=u.getShaderInfoLog(e).trim();if(s&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const d=parseInt(l[1]);return n.toUpperCase()+`

`+o+`

`+TS(u.getShaderSource(e),d)}else return o}function bS(u,e){const n=CS(e);return"vec4 "+u+"( vec4 value ) { return LinearTo"+n[0]+n[1]+"; }"}function AS(u,e){let n;switch(e){case z0:n="Linear";break;case U0:n="Reinhard";break;case O0:n="OptimizedCineon";break;case B0:n="ACESFilmic";break;case V0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+u+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function LS(u){return[u.extensionDerivatives||u.envMapCubeUVHeight||u.bumpMap||u.tangentSpaceNormalMap||u.clearcoatNormalMap||u.flatShading||u.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(u.extensionFragDepth||u.logarithmicDepthBuffer)&&u.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",u.extensionDrawBuffers&&u.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(u.extensionShaderTextureLOD||u.envMap||u.transmission)&&u.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(So).join(`
`)}function RS(u){const e=[];for(const n in u){const s=u[n];s!==!1&&e.push("#define "+n+" "+s)}return e.join(`
`)}function PS(u,e){const n={},s=u.getProgramParameter(e,35721);for(let o=0;o<s;o++){const l=u.getActiveAttrib(e,o),d=l.name;let c=1;l.type===35674&&(c=2),l.type===35675&&(c=3),l.type===35676&&(c=4),n[d]={type:l.type,location:u.getAttribLocation(e,d),locationSize:c}}return n}function So(u){return u!==""}function Rp(u,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return u.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pp(u,e){return u.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const DS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(u){return u.replace(DS,IS)}function IS(u,e){const n=Ke[e];if(n===void 0)throw new Error("Can not resolve #include <"+e+">");return Uc(n)}const NS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(u){return u.replace(NS,kS)}function kS(u,e,n,s){let o="";for(let l=parseInt(e);l<parseInt(n);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Ip(u){let e="precision "+u.precision+` float;
precision `+u.precision+" int;";return u.precision==="highp"?e+=`
#define HIGH_PRECISION`:u.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:u.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function FS(u){let e="SHADOWMAP_TYPE_BASIC";return u.shadowMapType===jp?e="SHADOWMAP_TYPE_PCF":u.shadowMapType===m0?e="SHADOWMAP_TYPE_PCF_SOFT":u.shadowMapType===yo&&(e="SHADOWMAP_TYPE_VSM"),e}function zS(u){let e="ENVMAP_TYPE_CUBE";if(u.envMap)switch(u.envMapMode){case Ss:case Ms:e="ENVMAP_TYPE_CUBE";break;case ul:e="ENVMAP_TYPE_CUBE_UV";break}return e}function US(u){let e="ENVMAP_MODE_REFLECTION";if(u.envMap)switch(u.envMapMode){case Ms:e="ENVMAP_MODE_REFRACTION";break}return e}function OS(u){let e="ENVMAP_BLENDING_NONE";if(u.envMap)switch(u.combine){case Yp:e="ENVMAP_BLENDING_MULTIPLY";break;case k0:e="ENVMAP_BLENDING_MIX";break;case F0:e="ENVMAP_BLENDING_ADD";break}return e}function BS(u){const e=u.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:s,maxMip:n}}function VS(u,e,n,s){const o=u.getContext(),l=n.defines;let d=n.vertexShader,c=n.fragmentShader;const p=FS(n),m=zS(n),v=US(n),x=OS(n),g=BS(n),M=n.isWebGL2?"":LS(n),C=RS(l),y=o.createProgram();let _,A,R=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=[C].filter(So).join(`
`),_.length>0&&(_+=`
`),A=[M,C].filter(So).join(`
`),A.length>0&&(A+=`
`)):(_=[Ip(n),"#define SHADER_NAME "+n.shaderName,C,n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.supportsVertexTextures?"#define VERTEX_TEXTURES":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+v:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMap&&n.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",n.normalMap&&n.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.displacementMap&&n.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",n.specularColorMap?"#define USE_SPECULARCOLORMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEENCOLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",n.vertexTangents?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUvs?"#define USE_UV":"",n.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),A=[M,Ip(n),"#define SHADER_NAME "+n.shaderName,C,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+v:"",n.envMap?"#define "+x:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMap&&n.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",n.normalMap&&n.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",n.specularColorMap?"#define USE_SPECULARCOLORMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEENCOLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.vertexTangents?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUvs?"#define USE_UV":"",n.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==bi?"#define TONE_MAPPING":"",n.toneMapping!==bi?Ke.tonemapping_pars_fragment:"",n.toneMapping!==bi?AS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ke.encodings_pars_fragment,bS("linearToOutputTexel",n.outputEncoding),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(So).join(`
`)),d=Uc(d),d=Rp(d,n),d=Pp(d,n),c=Uc(c),c=Rp(c,n),c=Pp(c,n),d=Dp(d),c=Dp(c),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,_=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,A=["#define varying in",n.glslVersion===tp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===tp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);const b=R+_+d,T=R+A+c,F=Ap(o,35633,b),U=Ap(o,35632,T);if(o.attachShader(y,F),o.attachShader(y,U),n.index0AttributeName!==void 0?o.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(y,0,"position"),o.linkProgram(y),u.debug.checkShaderErrors){const N=o.getProgramInfoLog(y).trim(),B=o.getShaderInfoLog(F).trim(),se=o.getShaderInfoLog(U).trim();let ie=!0,j=!0;if(o.getProgramParameter(y,35714)===!1){ie=!1;const W=Lp(o,F,"vertex"),J=Lp(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(y,35715)+`

Program Info Log: `+N+`
`+W+`
`+J)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(B===""||se==="")&&(j=!1);j&&(this.diagnostics={runnable:ie,programLog:N,vertexShader:{log:B,prefix:_},fragmentShader:{log:se,prefix:A}})}o.deleteShader(F),o.deleteShader(U);let X;this.getUniforms=function(){return X===void 0&&(X=new rl(o,y)),X};let E;return this.getAttributes=function(){return E===void 0&&(E=PS(o,y)),E},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(y),this.program=void 0},this.name=n.shaderName,this.id=ES++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=F,this.fragmentShader=U,this}let GS=0;class HS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,s=e.fragmentShader,o=this._getShaderStage(n),l=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(o)===!1&&(d.add(o),o.usedTimes++),d.has(l)===!1&&(d.add(l),l.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const s of n)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let s=n.get(e);return s===void 0&&(s=new Set,n.set(e,s)),s}_getShaderStage(e){const n=this.shaderCache;let s=n.get(e);return s===void 0&&(s=new WS(e),n.set(e,s)),s}}class WS{constructor(e){this.id=GS++,this.code=e,this.usedTimes=0}}function XS(u,e,n,s,o,l,d){const c=new im,p=new HS,m=[],v=o.isWebGL2,x=o.logarithmicDepthBuffer,g=o.vertexTextures;let M=o.precision;const C={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E,N,B,se,ie){const j=se.fog,W=ie.geometry,J=E.isMeshStandardMaterial?se.environment:null,ue=(E.isMeshStandardMaterial?n:e).get(E.envMap||J),de=ue&&ue.mapping===ul?ue.image.height:null,G=C[E.type];E.precision!==null&&(M=o.getMaxPrecision(E.precision),M!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",M,"instead."));const ee=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Y=ee!==void 0?ee.length:0;let k=0;W.morphAttributes.position!==void 0&&(k=1),W.morphAttributes.normal!==void 0&&(k=2),W.morphAttributes.color!==void 0&&(k=3);let D,ne,ce,H;if(G){const $e=ui[G];D=$e.vertexShader,ne=$e.fragmentShader}else D=E.vertexShader,ne=E.fragmentShader,p.update(E),ce=p.getVertexShaderID(E),H=p.getFragmentShaderID(E);const ve=u.getRenderTarget(),ye=E.alphaTest>0,xe=E.clearcoat>0,Se=E.iridescence>0;return{isWebGL2:v,shaderID:G,shaderName:E.type,vertexShader:D,fragmentShader:ne,defines:E.defines,customVertexShaderID:ce,customFragmentShaderID:H,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:M,instancing:ie.isInstancedMesh===!0,instancingColor:ie.isInstancedMesh===!0&&ie.instanceColor!==null,supportsVertexTextures:g,outputEncoding:ve===null?u.outputEncoding:ve.isXRRenderTarget===!0?ve.texture.encoding:Pr,map:!!E.map,matcap:!!E.matcap,envMap:!!ue,envMapMode:ue&&ue.mapping,envMapCubeUVHeight:de,lightMap:!!E.lightMap,aoMap:!!E.aoMap,emissiveMap:!!E.emissiveMap,bumpMap:!!E.bumpMap,normalMap:!!E.normalMap,objectSpaceNormalMap:E.normalMapType===av,tangentSpaceNormalMap:E.normalMapType===ov,decodeVideoTexture:!!E.map&&E.map.isVideoTexture===!0&&E.map.encoding===vt,clearcoat:xe,clearcoatMap:xe&&!!E.clearcoatMap,clearcoatRoughnessMap:xe&&!!E.clearcoatRoughnessMap,clearcoatNormalMap:xe&&!!E.clearcoatNormalMap,iridescence:Se,iridescenceMap:Se&&!!E.iridescenceMap,iridescenceThicknessMap:Se&&!!E.iridescenceThicknessMap,displacementMap:!!E.displacementMap,roughnessMap:!!E.roughnessMap,metalnessMap:!!E.metalnessMap,specularMap:!!E.specularMap,specularIntensityMap:!!E.specularIntensityMap,specularColorMap:!!E.specularColorMap,opaque:E.transparent===!1&&E.blending===_s,alphaMap:!!E.alphaMap,alphaTest:ye,gradientMap:!!E.gradientMap,sheen:E.sheen>0,sheenColorMap:!!E.sheenColorMap,sheenRoughnessMap:!!E.sheenRoughnessMap,transmission:E.transmission>0,transmissionMap:!!E.transmissionMap,thicknessMap:!!E.thicknessMap,combine:E.combine,vertexTangents:!!E.normalMap&&!!W.attributes.tangent,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,vertexUvs:!!E.map||!!E.bumpMap||!!E.normalMap||!!E.specularMap||!!E.alphaMap||!!E.emissiveMap||!!E.roughnessMap||!!E.metalnessMap||!!E.clearcoatMap||!!E.clearcoatRoughnessMap||!!E.clearcoatNormalMap||!!E.iridescenceMap||!!E.iridescenceThicknessMap||!!E.displacementMap||!!E.transmissionMap||!!E.thicknessMap||!!E.specularIntensityMap||!!E.specularColorMap||!!E.sheenColorMap||!!E.sheenRoughnessMap,uvsVertexOnly:!(E.map||E.bumpMap||E.normalMap||E.specularMap||E.alphaMap||E.emissiveMap||E.roughnessMap||E.metalnessMap||E.clearcoatNormalMap||E.iridescenceMap||E.iridescenceThicknessMap||E.transmission>0||E.transmissionMap||E.thicknessMap||E.specularIntensityMap||E.specularColorMap||E.sheen>0||E.sheenColorMap||E.sheenRoughnessMap)&&!!E.displacementMap,fog:!!j,useFog:E.fog===!0,fogExp2:j&&j.isFogExp2,flatShading:!!E.flatShading,sizeAttenuation:E.sizeAttenuation,logarithmicDepthBuffer:x,skinning:ie.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:k,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:E.dithering,shadowMapEnabled:u.shadowMap.enabled&&B.length>0,shadowMapType:u.shadowMap.type,toneMapping:E.toneMapped?u.toneMapping:bi,useLegacyLights:u.useLegacyLights,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Qi,flipSided:E.side===In,useDepthPacking:!!E.depthPacking,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:E.extensions&&E.extensions.derivatives,extensionFragDepth:E.extensions&&E.extensions.fragDepth,extensionDrawBuffers:E.extensions&&E.extensions.drawBuffers,extensionShaderTextureLOD:E.extensions&&E.extensions.shaderTextureLOD,rendererExtensionFragDepth:v||s.has("EXT_frag_depth"),rendererExtensionDrawBuffers:v||s.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:v||s.has("EXT_shader_texture_lod"),customProgramCacheKey:E.customProgramCacheKey()}}function _(E){const N=[];if(E.shaderID?N.push(E.shaderID):(N.push(E.customVertexShaderID),N.push(E.customFragmentShaderID)),E.defines!==void 0)for(const B in E.defines)N.push(B),N.push(E.defines[B]);return E.isRawShaderMaterial===!1&&(A(N,E),R(N,E),N.push(u.outputEncoding)),N.push(E.customProgramCacheKey),N.join()}function A(E,N){E.push(N.precision),E.push(N.outputEncoding),E.push(N.envMapMode),E.push(N.envMapCubeUVHeight),E.push(N.combine),E.push(N.vertexUvs),E.push(N.fogExp2),E.push(N.sizeAttenuation),E.push(N.morphTargetsCount),E.push(N.morphAttributeCount),E.push(N.numDirLights),E.push(N.numPointLights),E.push(N.numSpotLights),E.push(N.numSpotLightMaps),E.push(N.numHemiLights),E.push(N.numRectAreaLights),E.push(N.numDirLightShadows),E.push(N.numPointLightShadows),E.push(N.numSpotLightShadows),E.push(N.numSpotLightShadowsWithMaps),E.push(N.shadowMapType),E.push(N.toneMapping),E.push(N.numClippingPlanes),E.push(N.numClipIntersection),E.push(N.depthPacking)}function R(E,N){c.disableAll(),N.isWebGL2&&c.enable(0),N.supportsVertexTextures&&c.enable(1),N.instancing&&c.enable(2),N.instancingColor&&c.enable(3),N.map&&c.enable(4),N.matcap&&c.enable(5),N.envMap&&c.enable(6),N.lightMap&&c.enable(7),N.aoMap&&c.enable(8),N.emissiveMap&&c.enable(9),N.bumpMap&&c.enable(10),N.normalMap&&c.enable(11),N.objectSpaceNormalMap&&c.enable(12),N.tangentSpaceNormalMap&&c.enable(13),N.clearcoat&&c.enable(14),N.clearcoatMap&&c.enable(15),N.clearcoatRoughnessMap&&c.enable(16),N.clearcoatNormalMap&&c.enable(17),N.iridescence&&c.enable(18),N.iridescenceMap&&c.enable(19),N.iridescenceThicknessMap&&c.enable(20),N.displacementMap&&c.enable(21),N.specularMap&&c.enable(22),N.roughnessMap&&c.enable(23),N.metalnessMap&&c.enable(24),N.gradientMap&&c.enable(25),N.alphaMap&&c.enable(26),N.alphaTest&&c.enable(27),N.vertexColors&&c.enable(28),N.vertexAlphas&&c.enable(29),N.vertexUvs&&c.enable(30),N.vertexTangents&&c.enable(31),N.uvsVertexOnly&&c.enable(32),E.push(c.mask),c.disableAll(),N.fog&&c.enable(0),N.useFog&&c.enable(1),N.flatShading&&c.enable(2),N.logarithmicDepthBuffer&&c.enable(3),N.skinning&&c.enable(4),N.morphTargets&&c.enable(5),N.morphNormals&&c.enable(6),N.morphColors&&c.enable(7),N.premultipliedAlpha&&c.enable(8),N.shadowMapEnabled&&c.enable(9),N.useLegacyLights&&c.enable(10),N.doubleSided&&c.enable(11),N.flipSided&&c.enable(12),N.useDepthPacking&&c.enable(13),N.dithering&&c.enable(14),N.specularIntensityMap&&c.enable(15),N.specularColorMap&&c.enable(16),N.transmission&&c.enable(17),N.transmissionMap&&c.enable(18),N.thicknessMap&&c.enable(19),N.sheen&&c.enable(20),N.sheenColorMap&&c.enable(21),N.sheenRoughnessMap&&c.enable(22),N.decodeVideoTexture&&c.enable(23),N.opaque&&c.enable(24),E.push(c.mask)}function b(E){const N=C[E.type];let B;if(N){const se=ui[N];B=Pv.clone(se.uniforms)}else B=E.uniforms;return B}function T(E,N){let B;for(let se=0,ie=m.length;se<ie;se++){const j=m[se];if(j.cacheKey===N){B=j,++B.usedTimes;break}}return B===void 0&&(B=new VS(u,N,E,l),m.push(B)),B}function F(E){if(--E.usedTimes===0){const N=m.indexOf(E);m[N]=m[m.length-1],m.pop(),E.destroy()}}function U(E){p.remove(E)}function X(){p.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:b,acquireProgram:T,releaseProgram:F,releaseShaderCache:U,programs:m,dispose:X}}function jS(){let u=new WeakMap;function e(l){let d=u.get(l);return d===void 0&&(d={},u.set(l,d)),d}function n(l){u.delete(l)}function s(l,d,c){u.get(l)[d]=c}function o(){u=new WeakMap}return{get:e,remove:n,update:s,dispose:o}}function qS(u,e){return u.groupOrder!==e.groupOrder?u.groupOrder-e.groupOrder:u.renderOrder!==e.renderOrder?u.renderOrder-e.renderOrder:u.material.id!==e.material.id?u.material.id-e.material.id:u.z!==e.z?u.z-e.z:u.id-e.id}function Np(u,e){return u.groupOrder!==e.groupOrder?u.groupOrder-e.groupOrder:u.renderOrder!==e.renderOrder?u.renderOrder-e.renderOrder:u.z!==e.z?e.z-u.z:u.id-e.id}function kp(){const u=[];let e=0;const n=[],s=[],o=[];function l(){e=0,n.length=0,s.length=0,o.length=0}function d(x,g,M,C,y,_){let A=u[e];return A===void 0?(A={id:x.id,object:x,geometry:g,material:M,groupOrder:C,renderOrder:x.renderOrder,z:y,group:_},u[e]=A):(A.id=x.id,A.object=x,A.geometry=g,A.material=M,A.groupOrder=C,A.renderOrder=x.renderOrder,A.z=y,A.group=_),e++,A}function c(x,g,M,C,y,_){const A=d(x,g,M,C,y,_);M.transmission>0?s.push(A):M.transparent===!0?o.push(A):n.push(A)}function p(x,g,M,C,y,_){const A=d(x,g,M,C,y,_);M.transmission>0?s.unshift(A):M.transparent===!0?o.unshift(A):n.unshift(A)}function m(x,g){n.length>1&&n.sort(x||qS),s.length>1&&s.sort(g||Np),o.length>1&&o.sort(g||Np)}function v(){for(let x=e,g=u.length;x<g;x++){const M=u[x];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:n,transmissive:s,transparent:o,init:l,push:c,unshift:p,finish:v,sort:m}}function $S(){let u=new WeakMap;function e(s,o){const l=u.get(s);let d;return l===void 0?(d=new kp,u.set(s,[d])):o>=l.length?(d=new kp,l.push(d)):d=l[o],d}function n(){u=new WeakMap}return{get:e,dispose:n}}function YS(){const u={};return{get:function(e){if(u[e.id]!==void 0)return u[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new te,color:new xt};break;case"SpotLight":n={position:new te,direction:new te,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new te,color:new xt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new te,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":n={color:new xt,position:new te,halfWidth:new te,halfHeight:new te};break}return u[e.id]=n,n}}}function ZS(){const u={};return{get:function(e){if(u[e.id]!==void 0)return u[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return u[e.id]=n,n}}}let KS=0;function QS(u,e){return(e.castShadow?2:0)-(u.castShadow?2:0)+(e.map?1:0)-(u.map?1:0)}function JS(u,e){const n=new YS,s=ZS(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let v=0;v<9;v++)o.probe.push(new te);const l=new te,d=new Zt,c=new Zt;function p(v,x){let g=0,M=0,C=0;for(let se=0;se<9;se++)o.probe[se].set(0,0,0);let y=0,_=0,A=0,R=0,b=0,T=0,F=0,U=0,X=0,E=0;v.sort(QS);const N=x===!0?Math.PI:1;for(let se=0,ie=v.length;se<ie;se++){const j=v[se],W=j.color,J=j.intensity,ue=j.distance,de=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)g+=W.r*J*N,M+=W.g*J*N,C+=W.b*J*N;else if(j.isLightProbe)for(let G=0;G<9;G++)o.probe[G].addScaledVector(j.sh.coefficients[G],J);else if(j.isDirectionalLight){const G=n.get(j);if(G.color.copy(j.color).multiplyScalar(j.intensity*N),j.castShadow){const ee=j.shadow,Y=s.get(j);Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,o.directionalShadow[y]=Y,o.directionalShadowMap[y]=de,o.directionalShadowMatrix[y]=j.shadow.matrix,T++}o.directional[y]=G,y++}else if(j.isSpotLight){const G=n.get(j);G.position.setFromMatrixPosition(j.matrixWorld),G.color.copy(W).multiplyScalar(J*N),G.distance=ue,G.coneCos=Math.cos(j.angle),G.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),G.decay=j.decay,o.spot[A]=G;const ee=j.shadow;if(j.map&&(o.spotLightMap[X]=j.map,X++,ee.updateMatrices(j),j.castShadow&&E++),o.spotLightMatrix[A]=ee.matrix,j.castShadow){const Y=s.get(j);Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,o.spotShadow[A]=Y,o.spotShadowMap[A]=de,U++}A++}else if(j.isRectAreaLight){const G=n.get(j);G.color.copy(W).multiplyScalar(J),G.halfWidth.set(j.width*.5,0,0),G.halfHeight.set(0,j.height*.5,0),o.rectArea[R]=G,R++}else if(j.isPointLight){const G=n.get(j);if(G.color.copy(j.color).multiplyScalar(j.intensity*N),G.distance=j.distance,G.decay=j.decay,j.castShadow){const ee=j.shadow,Y=s.get(j);Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,Y.shadowCameraNear=ee.camera.near,Y.shadowCameraFar=ee.camera.far,o.pointShadow[_]=Y,o.pointShadowMap[_]=de,o.pointShadowMatrix[_]=j.shadow.matrix,F++}o.point[_]=G,_++}else if(j.isHemisphereLight){const G=n.get(j);G.skyColor.copy(j.color).multiplyScalar(J*N),G.groundColor.copy(j.groundColor).multiplyScalar(J*N),o.hemi[b]=G,b++}}R>0&&(e.isWebGL2||u.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ee.LTC_FLOAT_1,o.rectAreaLTC2=Ee.LTC_FLOAT_2):u.has("OES_texture_half_float_linear")===!0?(o.rectAreaLTC1=Ee.LTC_HALF_1,o.rectAreaLTC2=Ee.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),o.ambient[0]=g,o.ambient[1]=M,o.ambient[2]=C;const B=o.hash;(B.directionalLength!==y||B.pointLength!==_||B.spotLength!==A||B.rectAreaLength!==R||B.hemiLength!==b||B.numDirectionalShadows!==T||B.numPointShadows!==F||B.numSpotShadows!==U||B.numSpotMaps!==X)&&(o.directional.length=y,o.spot.length=A,o.rectArea.length=R,o.point.length=_,o.hemi.length=b,o.directionalShadow.length=T,o.directionalShadowMap.length=T,o.pointShadow.length=F,o.pointShadowMap.length=F,o.spotShadow.length=U,o.spotShadowMap.length=U,o.directionalShadowMatrix.length=T,o.pointShadowMatrix.length=F,o.spotLightMatrix.length=U+X-E,o.spotLightMap.length=X,o.numSpotLightShadowsWithMaps=E,B.directionalLength=y,B.pointLength=_,B.spotLength=A,B.rectAreaLength=R,B.hemiLength=b,B.numDirectionalShadows=T,B.numPointShadows=F,B.numSpotShadows=U,B.numSpotMaps=X,o.version=KS++)}function m(v,x){let g=0,M=0,C=0,y=0,_=0;const A=x.matrixWorldInverse;for(let R=0,b=v.length;R<b;R++){const T=v[R];if(T.isDirectionalLight){const F=o.directional[g];F.direction.setFromMatrixPosition(T.matrixWorld),l.setFromMatrixPosition(T.target.matrixWorld),F.direction.sub(l),F.direction.transformDirection(A),g++}else if(T.isSpotLight){const F=o.spot[C];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(A),F.direction.setFromMatrixPosition(T.matrixWorld),l.setFromMatrixPosition(T.target.matrixWorld),F.direction.sub(l),F.direction.transformDirection(A),C++}else if(T.isRectAreaLight){const F=o.rectArea[y];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(A),c.identity(),d.copy(T.matrixWorld),d.premultiply(A),c.extractRotation(d),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),F.halfWidth.applyMatrix4(c),F.halfHeight.applyMatrix4(c),y++}else if(T.isPointLight){const F=o.point[M];F.position.setFromMatrixPosition(T.matrixWorld),F.position.applyMatrix4(A),M++}else if(T.isHemisphereLight){const F=o.hemi[_];F.direction.setFromMatrixPosition(T.matrixWorld),F.direction.transformDirection(A),_++}}}return{setup:p,setupView:m,state:o}}function Fp(u,e){const n=new JS(u,e),s=[],o=[];function l(){s.length=0,o.length=0}function d(x){s.push(x)}function c(x){o.push(x)}function p(x){n.setup(s,x)}function m(x){n.setupView(s,x)}return{init:l,state:{lightsArray:s,shadowsArray:o,lights:n},setupLights:p,setupLightsView:m,pushLight:d,pushShadow:c}}function eM(u,e){let n=new WeakMap;function s(l,d=0){const c=n.get(l);let p;return c===void 0?(p=new Fp(u,e),n.set(l,[p])):d>=c.length?(p=new Fp(u,e),c.push(p)):p=c[d],p}function o(){n=new WeakMap}return{get:s,dispose:o}}class tM extends fl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nM extends fl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new te,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const iM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rM=`uniform sampler2D shadow_pass;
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
}`;function sM(u,e,n){let s=new fm;const o=new ot,l=new ot,d=new Yt,c=new tM({depthPacking:sv}),p=new nM,m={},v=n.maxTextureSize,x={[nr]:In,[In]:nr,[Qi]:Qi},g=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:iM,fragmentShader:rM}),M=g.clone();M.defines.HORIZONTAL_PASS=1;const C=new Ir;C.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new ci(C,g),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jp,this.render=function(T,F,U){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;const X=u.getRenderTarget(),E=u.getActiveCubeFace(),N=u.getActiveMipmapLevel(),B=u.state;B.setBlending(tr),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);for(let se=0,ie=T.length;se<ie;se++){const j=T[se],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const J=W.getFrameExtents();if(o.multiply(J),l.copy(W.mapSize),(o.x>v||o.y>v)&&(o.x>v&&(l.x=Math.floor(v/J.x),o.x=l.x*J.x,W.mapSize.x=l.x),o.y>v&&(l.y=Math.floor(v/J.y),o.y=l.y*J.y,W.mapSize.y=l.y)),W.map===null){const de=this.type!==yo?{minFilter:Ft,magFilter:Ft}:{};W.map=new Dr(o.x,o.y,de),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}u.setRenderTarget(W.map),u.clear();const ue=W.getViewportCount();for(let de=0;de<ue;de++){const G=W.getViewport(de);d.set(l.x*G.x,l.y*G.y,l.x*G.z,l.y*G.w),B.viewport(d),W.updateMatrices(j,de),s=W.getFrustum(),b(F,U,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===yo&&A(W,U),W.needsUpdate=!1}_.needsUpdate=!1,u.setRenderTarget(X,E,N)};function A(T,F){const U=e.update(y);g.defines.VSM_SAMPLES!==T.blurSamples&&(g.defines.VSM_SAMPLES=T.blurSamples,M.defines.VSM_SAMPLES=T.blurSamples,g.needsUpdate=!0,M.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Dr(o.x,o.y)),g.uniforms.shadow_pass.value=T.map.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,u.setRenderTarget(T.mapPass),u.clear(),u.renderBufferDirect(F,null,U,g,y,null),M.uniforms.shadow_pass.value=T.mapPass.texture,M.uniforms.resolution.value=T.mapSize,M.uniforms.radius.value=T.radius,u.setRenderTarget(T.map),u.clear(),u.renderBufferDirect(F,null,U,M,y,null)}function R(T,F,U,X,E,N){let B=null;const se=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(se!==void 0)B=se;else if(B=U.isPointLight===!0?p:c,u.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){const ie=B.uuid,j=F.uuid;let W=m[ie];W===void 0&&(W={},m[ie]=W);let J=W[j];J===void 0&&(J=B.clone(),W[j]=J),B=J}return B.visible=F.visible,B.wireframe=F.wireframe,N===yo?B.side=F.shadowSide!==null?F.shadowSide:F.side:B.side=F.shadowSide!==null?F.shadowSide:x[F.side],B.alphaMap=F.alphaMap,B.alphaTest=F.alphaTest,B.map=F.map,B.clipShadows=F.clipShadows,B.clippingPlanes=F.clippingPlanes,B.clipIntersection=F.clipIntersection,B.displacementMap=F.displacementMap,B.displacementScale=F.displacementScale,B.displacementBias=F.displacementBias,B.wireframeLinewidth=F.wireframeLinewidth,B.linewidth=F.linewidth,U.isPointLight===!0&&B.isMeshDistanceMaterial===!0&&(B.referencePosition.setFromMatrixPosition(U.matrixWorld),B.nearDistance=X,B.farDistance=E),B}function b(T,F,U,X,E){if(T.visible===!1)return;if(T.layers.test(F.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===yo)&&(!T.frustumCulled||s.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);const se=e.update(T),ie=T.material;if(Array.isArray(ie)){const j=se.groups;for(let W=0,J=j.length;W<J;W++){const ue=j[W],de=ie[ue.materialIndex];if(de&&de.visible){const G=R(T,de,X,U.near,U.far,E);u.renderBufferDirect(U,null,se,G,T,ue)}}}else if(ie.visible){const j=R(T,ie,X,U.near,U.far,E);u.renderBufferDirect(U,null,se,j,T,null)}}const B=T.children;for(let se=0,ie=B.length;se<ie;se++)b(B[se],F,U,X,E)}}function oM(u,e,n){const s=n.isWebGL2;function o(){let V=!1;const oe=new Yt;let me=null;const Te=new Yt(0,0,0,0);return{setMask:function(Pe){me!==Pe&&!V&&(u.colorMask(Pe,Pe,Pe,Pe),me=Pe)},setLocked:function(Pe){V=Pe},setClear:function(Pe,lt,bt,Bt,En){En===!0&&(Pe*=Bt,lt*=Bt,bt*=Bt),oe.set(Pe,lt,bt,Bt),Te.equals(oe)===!1&&(u.clearColor(Pe,lt,bt,Bt),Te.copy(oe))},reset:function(){V=!1,me=null,Te.set(-1,0,0,0)}}}function l(){let V=!1,oe=null,me=null,Te=null;return{setTest:function(Pe){Pe?ye(2929):xe(2929)},setMask:function(Pe){oe!==Pe&&!V&&(u.depthMask(Pe),oe=Pe)},setFunc:function(Pe){if(me!==Pe){switch(Pe){case A0:u.depthFunc(512);break;case L0:u.depthFunc(519);break;case R0:u.depthFunc(513);break;case Dc:u.depthFunc(515);break;case P0:u.depthFunc(514);break;case D0:u.depthFunc(518);break;case I0:u.depthFunc(516);break;case N0:u.depthFunc(517);break;default:u.depthFunc(515)}me=Pe}},setLocked:function(Pe){V=Pe},setClear:function(Pe){Te!==Pe&&(u.clearDepth(Pe),Te=Pe)},reset:function(){V=!1,oe=null,me=null,Te=null}}}function d(){let V=!1,oe=null,me=null,Te=null,Pe=null,lt=null,bt=null,Bt=null,En=null;return{setTest:function(ht){V||(ht?ye(2960):xe(2960))},setMask:function(ht){oe!==ht&&!V&&(u.stencilMask(ht),oe=ht)},setFunc:function(ht,ln,Qt){(me!==ht||Te!==ln||Pe!==Qt)&&(u.stencilFunc(ht,ln,Qt),me=ht,Te=ln,Pe=Qt)},setOp:function(ht,ln,Qt){(lt!==ht||bt!==ln||Bt!==Qt)&&(u.stencilOp(ht,ln,Qt),lt=ht,bt=ln,Bt=Qt)},setLocked:function(ht){V=ht},setClear:function(ht){En!==ht&&(u.clearStencil(ht),En=ht)},reset:function(){V=!1,oe=null,me=null,Te=null,Pe=null,lt=null,bt=null,Bt=null,En=null}}}const c=new o,p=new l,m=new d,v=new WeakMap,x=new WeakMap;let g={},M={},C=new WeakMap,y=[],_=null,A=!1,R=null,b=null,T=null,F=null,U=null,X=null,E=null,N=!1,B=null,se=null,ie=null,j=null,W=null;const J=u.getParameter(35661);let ue=!1,de=0;const G=u.getParameter(7938);G.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(G)[1]),ue=de>=1):G.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),ue=de>=2);let ee=null,Y={};const k=u.getParameter(3088),D=u.getParameter(2978),ne=new Yt().fromArray(k),ce=new Yt().fromArray(D);function H(V,oe,me){const Te=new Uint8Array(4),Pe=u.createTexture();u.bindTexture(V,Pe),u.texParameteri(V,10241,9728),u.texParameteri(V,10240,9728);for(let lt=0;lt<me;lt++)u.texImage2D(oe+lt,0,6408,1,1,0,6408,5121,Te);return Pe}const ve={};ve[3553]=H(3553,3553,1),ve[34067]=H(34067,34069,6),c.setClear(0,0,0,1),p.setClear(1),m.setClear(0),ye(2929),p.setFunc(Dc),jt(!1),It(Eh),ye(2884),Dt(tr);function ye(V){g[V]!==!0&&(u.enable(V),g[V]=!0)}function xe(V){g[V]!==!1&&(u.disable(V),g[V]=!1)}function Se(V,oe){return M[V]!==oe?(u.bindFramebuffer(V,oe),M[V]=oe,s&&(V===36009&&(M[36160]=oe),V===36160&&(M[36009]=oe)),!0):!1}function Ie(V,oe){let me=y,Te=!1;if(V)if(me=C.get(oe),me===void 0&&(me=[],C.set(oe,me)),V.isWebGLMultipleRenderTargets){const Pe=V.texture;if(me.length!==Pe.length||me[0]!==36064){for(let lt=0,bt=Pe.length;lt<bt;lt++)me[lt]=36064+lt;me.length=Pe.length,Te=!0}}else me[0]!==36064&&(me[0]=36064,Te=!0);else me[0]!==1029&&(me[0]=1029,Te=!0);Te&&(n.isWebGL2?u.drawBuffers(me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(me))}function $e(V){return _!==V?(u.useProgram(V),_=V,!0):!1}const Ze={[gs]:32774,[v0]:32778,[_0]:32779};if(s)Ze[Ah]=32775,Ze[Lh]=32776;else{const V=e.get("EXT_blend_minmax");V!==null&&(Ze[Ah]=V.MIN_EXT,Ze[Lh]=V.MAX_EXT)}const et={[x0]:0,[y0]:1,[S0]:768,[qp]:770,[b0]:776,[T0]:774,[w0]:772,[M0]:769,[$p]:771,[C0]:775,[E0]:773};function Dt(V,oe,me,Te,Pe,lt,bt,Bt){if(V===tr){A===!0&&(xe(3042),A=!1);return}if(A===!1&&(ye(3042),A=!0),V!==g0){if(V!==R||Bt!==N){if((b!==gs||U!==gs)&&(u.blendEquation(32774),b=gs,U=gs),Bt)switch(V){case _s:u.blendFuncSeparate(1,771,1,771);break;case Th:u.blendFunc(1,1);break;case Ch:u.blendFuncSeparate(0,769,0,1);break;case bh:u.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case _s:u.blendFuncSeparate(770,771,1,771);break;case Th:u.blendFunc(770,1);break;case Ch:u.blendFuncSeparate(0,769,0,1);break;case bh:u.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}T=null,F=null,X=null,E=null,R=V,N=Bt}return}Pe=Pe||oe,lt=lt||me,bt=bt||Te,(oe!==b||Pe!==U)&&(u.blendEquationSeparate(Ze[oe],Ze[Pe]),b=oe,U=Pe),(me!==T||Te!==F||lt!==X||bt!==E)&&(u.blendFuncSeparate(et[me],et[Te],et[lt],et[bt]),T=me,F=Te,X=lt,E=bt),R=V,N=!1}function mn(V,oe){V.side===Qi?xe(2884):ye(2884);let me=V.side===In;oe&&(me=!me),jt(me),V.blending===_s&&V.transparent===!1?Dt(tr):Dt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.premultipliedAlpha),p.setFunc(V.depthFunc),p.setTest(V.depthTest),p.setMask(V.depthWrite),c.setMask(V.colorWrite);const Te=V.stencilWrite;m.setTest(Te),Te&&(m.setMask(V.stencilWriteMask),m.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),m.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ut(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ye(32926):xe(32926)}function jt(V){B!==V&&(V?u.frontFace(2304):u.frontFace(2305),B=V)}function It(V){V!==h0?(ye(2884),V!==se&&(V===Eh?u.cullFace(1029):V===p0?u.cullFace(1028):u.cullFace(1032))):xe(2884),se=V}function dt(V){V!==ie&&(ue&&u.lineWidth(V),ie=V)}function ut(V,oe,me){V?(ye(32823),(j!==oe||W!==me)&&(u.polygonOffset(oe,me),j=oe,W=me)):xe(32823)}function Kt(V){V?ye(3089):xe(3089)}function Ot(V){V===void 0&&(V=33984+J-1),ee!==V&&(u.activeTexture(V),ee=V)}function P(V,oe,me){me===void 0&&(ee===null?me=33984+J-1:me=ee);let Te=Y[me];Te===void 0&&(Te={type:void 0,texture:void 0},Y[me]=Te),(Te.type!==V||Te.texture!==oe)&&(ee!==me&&(u.activeTexture(me),ee=me),u.bindTexture(V,oe||ve[V]),Te.type=V,Te.texture=oe)}function w(){const V=Y[ee];V!==void 0&&V.type!==void 0&&(u.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ae(){try{u.compressedTexImage2D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(){try{u.compressedTexImage3D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{u.texSubImage2D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{u.texSubImage3D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Fe(){try{u.compressedTexSubImage2D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{u.compressedTexSubImage3D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(){try{u.texStorage2D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Oe(){try{u.texStorage3D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ne(){try{u.texImage2D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function We(){try{u.texImage3D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ve(V){ne.equals(V)===!1&&(u.scissor(V.x,V.y,V.z,V.w),ne.copy(V))}function Ue(V){ce.equals(V)===!1&&(u.viewport(V.x,V.y,V.z,V.w),ce.copy(V))}function tt(V,oe){let me=x.get(oe);me===void 0&&(me=new WeakMap,x.set(oe,me));let Te=me.get(V);Te===void 0&&(Te=u.getUniformBlockIndex(oe,V.name),me.set(V,Te))}function ct(V,oe){const Te=x.get(oe).get(V);v.get(oe)!==Te&&(u.uniformBlockBinding(oe,Te,V.__bindingPointIndex),v.set(oe,Te))}function wt(){u.disable(3042),u.disable(2884),u.disable(2929),u.disable(32823),u.disable(3089),u.disable(2960),u.disable(32926),u.blendEquation(32774),u.blendFunc(1,0),u.blendFuncSeparate(1,0,1,0),u.colorMask(!0,!0,!0,!0),u.clearColor(0,0,0,0),u.depthMask(!0),u.depthFunc(513),u.clearDepth(1),u.stencilMask(4294967295),u.stencilFunc(519,0,4294967295),u.stencilOp(7680,7680,7680),u.clearStencil(0),u.cullFace(1029),u.frontFace(2305),u.polygonOffset(0,0),u.activeTexture(33984),u.bindFramebuffer(36160,null),s===!0&&(u.bindFramebuffer(36009,null),u.bindFramebuffer(36008,null)),u.useProgram(null),u.lineWidth(1),u.scissor(0,0,u.canvas.width,u.canvas.height),u.viewport(0,0,u.canvas.width,u.canvas.height),g={},ee=null,Y={},M={},C=new WeakMap,y=[],_=null,A=!1,R=null,b=null,T=null,F=null,U=null,X=null,E=null,N=!1,B=null,se=null,ie=null,j=null,W=null,ne.set(0,0,u.canvas.width,u.canvas.height),ce.set(0,0,u.canvas.width,u.canvas.height),c.reset(),p.reset(),m.reset()}return{buffers:{color:c,depth:p,stencil:m},enable:ye,disable:xe,bindFramebuffer:Se,drawBuffers:Ie,useProgram:$e,setBlending:Dt,setMaterial:mn,setFlipSided:jt,setCullFace:It,setLineWidth:dt,setPolygonOffset:ut,setScissorTest:Kt,activeTexture:Ot,bindTexture:P,unbindTexture:w,compressedTexImage2D:ae,compressedTexImage3D:Me,texImage2D:Ne,texImage3D:We,updateUBOMapping:tt,uniformBlockBinding:ct,texStorage2D:fe,texStorage3D:Oe,texSubImage2D:we,texSubImage3D:Ce,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ae,scissor:Ve,viewport:Ue,reset:wt}}function aM(u,e,n,s,o,l,d){const c=o.isWebGL2,p=o.maxTextures,m=o.maxCubemapSize,v=o.maxTextureSize,x=o.maxSamples,g=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,M=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),C=new WeakMap;let y;const _=new WeakMap;let A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function R(P,w){return A?new OffscreenCanvas(P,w):al("canvas")}function b(P,w,ae,Me){let we=1;if((P.width>Me||P.height>Me)&&(we=Me/Math.max(P.width,P.height)),we<1||w===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){const Ce=w?cv:Math.floor,Fe=Ce(we*P.width),Ae=Ce(we*P.height);y===void 0&&(y=R(Fe,Ae));const fe=ae?R(Fe,Ae):y;return fe.width=Fe,fe.height=Ae,fe.getContext("2d").drawImage(P,0,0,Fe,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Fe+"x"+Ae+")."),fe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function T(P){return ip(P.width)&&ip(P.height)}function F(P){return c?!1:P.wrapS!==ei||P.wrapT!==ei||P.minFilter!==Ft&&P.minFilter!==an}function U(P,w){return P.generateMipmaps&&w&&P.minFilter!==Ft&&P.minFilter!==an}function X(P){u.generateMipmap(P)}function E(P,w,ae,Me,we=!1){if(c===!1)return w;if(P!==null){if(u[P]!==void 0)return u[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ce=w;return w===6403&&(ae===5126&&(Ce=33326),ae===5131&&(Ce=33325),ae===5121&&(Ce=33321)),w===33319&&(ae===5126&&(Ce=33328),ae===5131&&(Ce=33327),ae===5121&&(Ce=33323)),w===6408&&(ae===5126&&(Ce=34836),ae===5131&&(Ce=34842),ae===5121&&(Ce=Me===vt&&we===!1?35907:32856),ae===32819&&(Ce=32854),ae===32820&&(Ce=32855)),(Ce===33325||Ce===33326||Ce===33327||Ce===33328||Ce===34842||Ce===34836)&&e.get("EXT_color_buffer_float"),Ce}function N(P,w,ae){return U(P,ae)===!0||P.isFramebufferTexture&&P.minFilter!==Ft&&P.minFilter!==an?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function B(P){return P===Ft||P===Rh||P===ec?9728:9729}function se(P){const w=P.target;w.removeEventListener("dispose",se),j(w),w.isVideoTexture&&C.delete(w)}function ie(P){const w=P.target;w.removeEventListener("dispose",ie),J(w)}function j(P){const w=s.get(P);if(w.__webglInit===void 0)return;const ae=P.source,Me=_.get(ae);if(Me){const we=Me[w.__cacheKey];we.usedTimes--,we.usedTimes===0&&W(P),Object.keys(Me).length===0&&_.delete(ae)}s.remove(P)}function W(P){const w=s.get(P);u.deleteTexture(w.__webglTexture);const ae=P.source,Me=_.get(ae);delete Me[w.__cacheKey],d.memory.textures--}function J(P){const w=P.texture,ae=s.get(P),Me=s.get(w);if(Me.__webglTexture!==void 0&&(u.deleteTexture(Me.__webglTexture),d.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let we=0;we<6;we++)u.deleteFramebuffer(ae.__webglFramebuffer[we]),ae.__webglDepthbuffer&&u.deleteRenderbuffer(ae.__webglDepthbuffer[we]);else{if(u.deleteFramebuffer(ae.__webglFramebuffer),ae.__webglDepthbuffer&&u.deleteRenderbuffer(ae.__webglDepthbuffer),ae.__webglMultisampledFramebuffer&&u.deleteFramebuffer(ae.__webglMultisampledFramebuffer),ae.__webglColorRenderbuffer)for(let we=0;we<ae.__webglColorRenderbuffer.length;we++)ae.__webglColorRenderbuffer[we]&&u.deleteRenderbuffer(ae.__webglColorRenderbuffer[we]);ae.__webglDepthRenderbuffer&&u.deleteRenderbuffer(ae.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let we=0,Ce=w.length;we<Ce;we++){const Fe=s.get(w[we]);Fe.__webglTexture&&(u.deleteTexture(Fe.__webglTexture),d.memory.textures--),s.remove(w[we])}s.remove(w),s.remove(P)}let ue=0;function de(){ue=0}function G(){const P=ue;return P>=p&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+p),ue+=1,P}function ee(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.encoding),w.join()}function Y(P,w){const ae=s.get(P);if(P.isVideoTexture&&Kt(P),P.isRenderTargetTexture===!1&&P.version>0&&ae.__version!==P.version){const Me=P.image;if(Me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xe(ae,P,w);return}}n.bindTexture(3553,ae.__webglTexture,33984+w)}function k(P,w){const ae=s.get(P);if(P.version>0&&ae.__version!==P.version){xe(ae,P,w);return}n.bindTexture(35866,ae.__webglTexture,33984+w)}function D(P,w){const ae=s.get(P);if(P.version>0&&ae.__version!==P.version){xe(ae,P,w);return}n.bindTexture(32879,ae.__webglTexture,33984+w)}function ne(P,w){const ae=s.get(P);if(P.version>0&&ae.__version!==P.version){Se(ae,P,w);return}n.bindTexture(34067,ae.__webglTexture,33984+w)}const ce={[kc]:10497,[ei]:33071,[Fc]:33648},H={[Ft]:9728,[Rh]:9984,[ec]:9986,[an]:9729,[G0]:9985,[wo]:9987};function ve(P,w,ae){if(ae?(u.texParameteri(P,10242,ce[w.wrapS]),u.texParameteri(P,10243,ce[w.wrapT]),(P===32879||P===35866)&&u.texParameteri(P,32882,ce[w.wrapR]),u.texParameteri(P,10240,H[w.magFilter]),u.texParameteri(P,10241,H[w.minFilter])):(u.texParameteri(P,10242,33071),u.texParameteri(P,10243,33071),(P===32879||P===35866)&&u.texParameteri(P,32882,33071),(w.wrapS!==ei||w.wrapT!==ei)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),u.texParameteri(P,10240,B(w.magFilter)),u.texParameteri(P,10241,B(w.minFilter)),w.minFilter!==Ft&&w.minFilter!==an&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const Me=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===Ft||w.minFilter!==ec&&w.minFilter!==wo||w.type===br&&e.has("OES_texture_float_linear")===!1||c===!1&&w.type===Eo&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||s.get(w).__currentAnisotropy)&&(u.texParameterf(P,Me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy)}}function ye(P,w){let ae=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",se));const Me=w.source;let we=_.get(Me);we===void 0&&(we={},_.set(Me,we));const Ce=ee(w);if(Ce!==P.__cacheKey){we[Ce]===void 0&&(we[Ce]={texture:u.createTexture(),usedTimes:0},d.memory.textures++,ae=!0),we[Ce].usedTimes++;const Fe=we[P.__cacheKey];Fe!==void 0&&(we[P.__cacheKey].usedTimes--,Fe.usedTimes===0&&W(w)),P.__cacheKey=Ce,P.__webglTexture=we[Ce].texture}return ae}function xe(P,w,ae){let Me=3553;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Me=35866),w.isData3DTexture&&(Me=32879);const we=ye(P,w),Ce=w.source;n.bindTexture(Me,P.__webglTexture,33984+ae);const Fe=s.get(Ce);if(Ce.version!==Fe.__version||we===!0){n.activeTexture(33984+ae),u.pixelStorei(37440,w.flipY),u.pixelStorei(37441,w.premultiplyAlpha),u.pixelStorei(3317,w.unpackAlignment),u.pixelStorei(37443,0);const Ae=F(w)&&T(w.image)===!1;let fe=b(w.image,Ae,!1,v);fe=Ot(w,fe);const Oe=T(fe)||c,Ne=l.convert(w.format,w.encoding);let We=l.convert(w.type),Ve=E(w.internalFormat,Ne,We,w.encoding,w.isVideoTexture);ve(Me,w,Oe);let Ue;const tt=w.mipmaps,ct=c&&w.isVideoTexture!==!0,wt=Fe.__version===void 0||we===!0,V=N(w,fe,Oe);if(w.isDepthTexture)Ve=6402,c?w.type===br?Ve=36012:w.type===Cr?Ve=33190:w.type===xs?Ve=35056:Ve=33189:w.type===br&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===Ar&&Ve===6402&&w.type!==Kp&&w.type!==Cr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Cr,We=l.convert(w.type)),w.format===ws&&Ve===6402&&(Ve=34041,w.type!==xs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=xs,We=l.convert(w.type))),wt&&(ct?n.texStorage2D(3553,1,Ve,fe.width,fe.height):n.texImage2D(3553,0,Ve,fe.width,fe.height,0,Ne,We,null));else if(w.isDataTexture)if(tt.length>0&&Oe){ct&&wt&&n.texStorage2D(3553,V,Ve,tt[0].width,tt[0].height);for(let oe=0,me=tt.length;oe<me;oe++)Ue=tt[oe],ct?n.texSubImage2D(3553,oe,0,0,Ue.width,Ue.height,Ne,We,Ue.data):n.texImage2D(3553,oe,Ve,Ue.width,Ue.height,0,Ne,We,Ue.data);w.generateMipmaps=!1}else ct?(wt&&n.texStorage2D(3553,V,Ve,fe.width,fe.height),n.texSubImage2D(3553,0,0,0,fe.width,fe.height,Ne,We,fe.data)):n.texImage2D(3553,0,Ve,fe.width,fe.height,0,Ne,We,fe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ct&&wt&&n.texStorage3D(35866,V,Ve,tt[0].width,tt[0].height,fe.depth);for(let oe=0,me=tt.length;oe<me;oe++)Ue=tt[oe],w.format!==ti?Ne!==null?ct?n.compressedTexSubImage3D(35866,oe,0,0,0,Ue.width,Ue.height,fe.depth,Ne,Ue.data,0,0):n.compressedTexImage3D(35866,oe,Ve,Ue.width,Ue.height,fe.depth,0,Ue.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?n.texSubImage3D(35866,oe,0,0,0,Ue.width,Ue.height,fe.depth,Ne,We,Ue.data):n.texImage3D(35866,oe,Ve,Ue.width,Ue.height,fe.depth,0,Ne,We,Ue.data)}else{ct&&wt&&n.texStorage2D(3553,V,Ve,tt[0].width,tt[0].height);for(let oe=0,me=tt.length;oe<me;oe++)Ue=tt[oe],w.format!==ti?Ne!==null?ct?n.compressedTexSubImage2D(3553,oe,0,0,Ue.width,Ue.height,Ne,Ue.data):n.compressedTexImage2D(3553,oe,Ve,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?n.texSubImage2D(3553,oe,0,0,Ue.width,Ue.height,Ne,We,Ue.data):n.texImage2D(3553,oe,Ve,Ue.width,Ue.height,0,Ne,We,Ue.data)}else if(w.isDataArrayTexture)ct?(wt&&n.texStorage3D(35866,V,Ve,fe.width,fe.height,fe.depth),n.texSubImage3D(35866,0,0,0,0,fe.width,fe.height,fe.depth,Ne,We,fe.data)):n.texImage3D(35866,0,Ve,fe.width,fe.height,fe.depth,0,Ne,We,fe.data);else if(w.isData3DTexture)ct?(wt&&n.texStorage3D(32879,V,Ve,fe.width,fe.height,fe.depth),n.texSubImage3D(32879,0,0,0,0,fe.width,fe.height,fe.depth,Ne,We,fe.data)):n.texImage3D(32879,0,Ve,fe.width,fe.height,fe.depth,0,Ne,We,fe.data);else if(w.isFramebufferTexture){if(wt)if(ct)n.texStorage2D(3553,V,Ve,fe.width,fe.height);else{let oe=fe.width,me=fe.height;for(let Te=0;Te<V;Te++)n.texImage2D(3553,Te,Ve,oe,me,0,Ne,We,null),oe>>=1,me>>=1}}else if(tt.length>0&&Oe){ct&&wt&&n.texStorage2D(3553,V,Ve,tt[0].width,tt[0].height);for(let oe=0,me=tt.length;oe<me;oe++)Ue=tt[oe],ct?n.texSubImage2D(3553,oe,0,0,Ne,We,Ue):n.texImage2D(3553,oe,Ve,Ne,We,Ue);w.generateMipmaps=!1}else ct?(wt&&n.texStorage2D(3553,V,Ve,fe.width,fe.height),n.texSubImage2D(3553,0,0,0,Ne,We,fe)):n.texImage2D(3553,0,Ve,Ne,We,fe);U(w,Oe)&&X(Me),Fe.__version=Ce.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Se(P,w,ae){if(w.image.length!==6)return;const Me=ye(P,w),we=w.source;n.bindTexture(34067,P.__webglTexture,33984+ae);const Ce=s.get(we);if(we.version!==Ce.__version||Me===!0){n.activeTexture(33984+ae),u.pixelStorei(37440,w.flipY),u.pixelStorei(37441,w.premultiplyAlpha),u.pixelStorei(3317,w.unpackAlignment),u.pixelStorei(37443,0);const Fe=w.isCompressedTexture||w.image[0].isCompressedTexture,Ae=w.image[0]&&w.image[0].isDataTexture,fe=[];for(let oe=0;oe<6;oe++)!Fe&&!Ae?fe[oe]=b(w.image[oe],!1,!0,m):fe[oe]=Ae?w.image[oe].image:w.image[oe],fe[oe]=Ot(w,fe[oe]);const Oe=fe[0],Ne=T(Oe)||c,We=l.convert(w.format,w.encoding),Ve=l.convert(w.type),Ue=E(w.internalFormat,We,Ve,w.encoding),tt=c&&w.isVideoTexture!==!0,ct=Ce.__version===void 0||Me===!0;let wt=N(w,Oe,Ne);ve(34067,w,Ne);let V;if(Fe){tt&&ct&&n.texStorage2D(34067,wt,Ue,Oe.width,Oe.height);for(let oe=0;oe<6;oe++){V=fe[oe].mipmaps;for(let me=0;me<V.length;me++){const Te=V[me];w.format!==ti?We!==null?tt?n.compressedTexSubImage2D(34069+oe,me,0,0,Te.width,Te.height,We,Te.data):n.compressedTexImage2D(34069+oe,me,Ue,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?n.texSubImage2D(34069+oe,me,0,0,Te.width,Te.height,We,Ve,Te.data):n.texImage2D(34069+oe,me,Ue,Te.width,Te.height,0,We,Ve,Te.data)}}}else{V=w.mipmaps,tt&&ct&&(V.length>0&&wt++,n.texStorage2D(34067,wt,Ue,fe[0].width,fe[0].height));for(let oe=0;oe<6;oe++)if(Ae){tt?n.texSubImage2D(34069+oe,0,0,0,fe[oe].width,fe[oe].height,We,Ve,fe[oe].data):n.texImage2D(34069+oe,0,Ue,fe[oe].width,fe[oe].height,0,We,Ve,fe[oe].data);for(let me=0;me<V.length;me++){const Pe=V[me].image[oe].image;tt?n.texSubImage2D(34069+oe,me+1,0,0,Pe.width,Pe.height,We,Ve,Pe.data):n.texImage2D(34069+oe,me+1,Ue,Pe.width,Pe.height,0,We,Ve,Pe.data)}}else{tt?n.texSubImage2D(34069+oe,0,0,0,We,Ve,fe[oe]):n.texImage2D(34069+oe,0,Ue,We,Ve,fe[oe]);for(let me=0;me<V.length;me++){const Te=V[me];tt?n.texSubImage2D(34069+oe,me+1,0,0,We,Ve,Te.image[oe]):n.texImage2D(34069+oe,me+1,Ue,We,Ve,Te.image[oe])}}}U(w,Ne)&&X(34067),Ce.__version=we.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ie(P,w,ae,Me,we){const Ce=l.convert(ae.format,ae.encoding),Fe=l.convert(ae.type),Ae=E(ae.internalFormat,Ce,Fe,ae.encoding);s.get(w).__hasExternalTextures||(we===32879||we===35866?n.texImage3D(we,0,Ae,w.width,w.height,w.depth,0,Ce,Fe,null):n.texImage2D(we,0,Ae,w.width,w.height,0,Ce,Fe,null)),n.bindFramebuffer(36160,P),ut(w)?g.framebufferTexture2DMultisampleEXT(36160,Me,we,s.get(ae).__webglTexture,0,dt(w)):(we===3553||we>=34069&&we<=34074)&&u.framebufferTexture2D(36160,Me,we,s.get(ae).__webglTexture,0),n.bindFramebuffer(36160,null)}function $e(P,w,ae){if(u.bindRenderbuffer(36161,P),w.depthBuffer&&!w.stencilBuffer){let Me=33189;if(ae||ut(w)){const we=w.depthTexture;we&&we.isDepthTexture&&(we.type===br?Me=36012:we.type===Cr&&(Me=33190));const Ce=dt(w);ut(w)?g.renderbufferStorageMultisampleEXT(36161,Ce,Me,w.width,w.height):u.renderbufferStorageMultisample(36161,Ce,Me,w.width,w.height)}else u.renderbufferStorage(36161,Me,w.width,w.height);u.framebufferRenderbuffer(36160,36096,36161,P)}else if(w.depthBuffer&&w.stencilBuffer){const Me=dt(w);ae&&ut(w)===!1?u.renderbufferStorageMultisample(36161,Me,35056,w.width,w.height):ut(w)?g.renderbufferStorageMultisampleEXT(36161,Me,35056,w.width,w.height):u.renderbufferStorage(36161,34041,w.width,w.height),u.framebufferRenderbuffer(36160,33306,36161,P)}else{const Me=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let we=0;we<Me.length;we++){const Ce=Me[we],Fe=l.convert(Ce.format,Ce.encoding),Ae=l.convert(Ce.type),fe=E(Ce.internalFormat,Fe,Ae,Ce.encoding),Oe=dt(w);ae&&ut(w)===!1?u.renderbufferStorageMultisample(36161,Oe,fe,w.width,w.height):ut(w)?g.renderbufferStorageMultisampleEXT(36161,Oe,fe,w.width,w.height):u.renderbufferStorage(36161,fe,w.width,w.height)}}u.bindRenderbuffer(36161,null)}function Ze(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(36160,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!s.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Y(w.depthTexture,0);const Me=s.get(w.depthTexture).__webglTexture,we=dt(w);if(w.depthTexture.format===Ar)ut(w)?g.framebufferTexture2DMultisampleEXT(36160,36096,3553,Me,0,we):u.framebufferTexture2D(36160,36096,3553,Me,0);else if(w.depthTexture.format===ws)ut(w)?g.framebufferTexture2DMultisampleEXT(36160,33306,3553,Me,0,we):u.framebufferTexture2D(36160,33306,3553,Me,0);else throw new Error("Unknown depthTexture format")}function et(P){const w=s.get(P),ae=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(ae)throw new Error("target.depthTexture not supported in Cube render targets");Ze(w.__webglFramebuffer,P)}else if(ae){w.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)n.bindFramebuffer(36160,w.__webglFramebuffer[Me]),w.__webglDepthbuffer[Me]=u.createRenderbuffer(),$e(w.__webglDepthbuffer[Me],P,!1)}else n.bindFramebuffer(36160,w.__webglFramebuffer),w.__webglDepthbuffer=u.createRenderbuffer(),$e(w.__webglDepthbuffer,P,!1);n.bindFramebuffer(36160,null)}function Dt(P,w,ae){const Me=s.get(P);w!==void 0&&Ie(Me.__webglFramebuffer,P,P.texture,36064,3553),ae!==void 0&&et(P)}function mn(P){const w=P.texture,ae=s.get(P),Me=s.get(w);P.addEventListener("dispose",ie),P.isWebGLMultipleRenderTargets!==!0&&(Me.__webglTexture===void 0&&(Me.__webglTexture=u.createTexture()),Me.__version=w.version,d.memory.textures++);const we=P.isWebGLCubeRenderTarget===!0,Ce=P.isWebGLMultipleRenderTargets===!0,Fe=T(P)||c;if(we){ae.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)ae.__webglFramebuffer[Ae]=u.createFramebuffer()}else{if(ae.__webglFramebuffer=u.createFramebuffer(),Ce)if(o.drawBuffers){const Ae=P.texture;for(let fe=0,Oe=Ae.length;fe<Oe;fe++){const Ne=s.get(Ae[fe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=u.createTexture(),d.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(c&&P.samples>0&&ut(P)===!1){const Ae=Ce?w:[w];ae.__webglMultisampledFramebuffer=u.createFramebuffer(),ae.__webglColorRenderbuffer=[],n.bindFramebuffer(36160,ae.__webglMultisampledFramebuffer);for(let fe=0;fe<Ae.length;fe++){const Oe=Ae[fe];ae.__webglColorRenderbuffer[fe]=u.createRenderbuffer(),u.bindRenderbuffer(36161,ae.__webglColorRenderbuffer[fe]);const Ne=l.convert(Oe.format,Oe.encoding),We=l.convert(Oe.type),Ve=E(Oe.internalFormat,Ne,We,Oe.encoding,P.isXRRenderTarget===!0),Ue=dt(P);u.renderbufferStorageMultisample(36161,Ue,Ve,P.width,P.height),u.framebufferRenderbuffer(36160,36064+fe,36161,ae.__webglColorRenderbuffer[fe])}u.bindRenderbuffer(36161,null),P.depthBuffer&&(ae.__webglDepthRenderbuffer=u.createRenderbuffer(),$e(ae.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(36160,null)}}if(we){n.bindTexture(34067,Me.__webglTexture),ve(34067,w,Fe);for(let Ae=0;Ae<6;Ae++)Ie(ae.__webglFramebuffer[Ae],P,w,36064,34069+Ae);U(w,Fe)&&X(34067),n.unbindTexture()}else if(Ce){const Ae=P.texture;for(let fe=0,Oe=Ae.length;fe<Oe;fe++){const Ne=Ae[fe],We=s.get(Ne);n.bindTexture(3553,We.__webglTexture),ve(3553,Ne,Fe),Ie(ae.__webglFramebuffer,P,Ne,36064+fe,3553),U(Ne,Fe)&&X(3553)}n.unbindTexture()}else{let Ae=3553;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(c?Ae=P.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(Ae,Me.__webglTexture),ve(Ae,w,Fe),Ie(ae.__webglFramebuffer,P,w,36064,Ae),U(w,Fe)&&X(Ae),n.unbindTexture()}P.depthBuffer&&et(P)}function jt(P){const w=T(P)||c,ae=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let Me=0,we=ae.length;Me<we;Me++){const Ce=ae[Me];if(U(Ce,w)){const Fe=P.isWebGLCubeRenderTarget?34067:3553,Ae=s.get(Ce).__webglTexture;n.bindTexture(Fe,Ae),X(Fe),n.unbindTexture()}}}function It(P){if(c&&P.samples>0&&ut(P)===!1){const w=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],ae=P.width,Me=P.height;let we=16384;const Ce=[],Fe=P.stencilBuffer?33306:36096,Ae=s.get(P),fe=P.isWebGLMultipleRenderTargets===!0;if(fe)for(let Oe=0;Oe<w.length;Oe++)n.bindFramebuffer(36160,Ae.__webglMultisampledFramebuffer),u.framebufferRenderbuffer(36160,36064+Oe,36161,null),n.bindFramebuffer(36160,Ae.__webglFramebuffer),u.framebufferTexture2D(36009,36064+Oe,3553,null,0);n.bindFramebuffer(36008,Ae.__webglMultisampledFramebuffer),n.bindFramebuffer(36009,Ae.__webglFramebuffer);for(let Oe=0;Oe<w.length;Oe++){Ce.push(36064+Oe),P.depthBuffer&&Ce.push(Fe);const Ne=Ae.__ignoreDepthValues!==void 0?Ae.__ignoreDepthValues:!1;if(Ne===!1&&(P.depthBuffer&&(we|=256),P.stencilBuffer&&(we|=1024)),fe&&u.framebufferRenderbuffer(36008,36064,36161,Ae.__webglColorRenderbuffer[Oe]),Ne===!0&&(u.invalidateFramebuffer(36008,[Fe]),u.invalidateFramebuffer(36009,[Fe])),fe){const We=s.get(w[Oe]).__webglTexture;u.framebufferTexture2D(36009,36064,3553,We,0)}u.blitFramebuffer(0,0,ae,Me,0,0,ae,Me,we,9728),M&&u.invalidateFramebuffer(36008,Ce)}if(n.bindFramebuffer(36008,null),n.bindFramebuffer(36009,null),fe)for(let Oe=0;Oe<w.length;Oe++){n.bindFramebuffer(36160,Ae.__webglMultisampledFramebuffer),u.framebufferRenderbuffer(36160,36064+Oe,36161,Ae.__webglColorRenderbuffer[Oe]);const Ne=s.get(w[Oe]).__webglTexture;n.bindFramebuffer(36160,Ae.__webglFramebuffer),u.framebufferTexture2D(36009,36064+Oe,3553,Ne,0)}n.bindFramebuffer(36009,Ae.__webglMultisampledFramebuffer)}}function dt(P){return Math.min(x,P.samples)}function ut(P){const w=s.get(P);return c&&P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Kt(P){const w=d.render.frame;C.get(P)!==w&&(C.set(P,w),P.update())}function Ot(P,w){const ae=P.encoding,Me=P.format,we=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===zc||ae!==Pr&&(ae===vt?c===!1?e.has("EXT_sRGB")===!0&&Me===ti?(P.format=zc,P.minFilter=an,P.generateMipmaps=!1):w=em.sRGBToLinear(w):(Me!==ti||we!==Rr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",ae)),w}this.allocateTextureUnit=G,this.resetTextureUnits=de,this.setTexture2D=Y,this.setTexture2DArray=k,this.setTexture3D=D,this.setTextureCube=ne,this.rebindTextures=Dt,this.setupRenderTarget=mn,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=ut}function lM(u,e,n){const s=n.isWebGL2;function o(l,d=null){let c;if(l===Rr)return 5121;if(l===j0)return 32819;if(l===q0)return 32820;if(l===H0)return 5120;if(l===W0)return 5122;if(l===Kp)return 5123;if(l===X0)return 5124;if(l===Cr)return 5125;if(l===br)return 5126;if(l===Eo)return s?5131:(c=e.get("OES_texture_half_float"),c!==null?c.HALF_FLOAT_OES:null);if(l===$0)return 6406;if(l===ti)return 6408;if(l===Y0)return 6409;if(l===Z0)return 6410;if(l===Ar)return 6402;if(l===ws)return 34041;if(l===zc)return c=e.get("EXT_sRGB"),c!==null?c.SRGB_ALPHA_EXT:null;if(l===K0)return 6403;if(l===Q0)return 36244;if(l===J0)return 33319;if(l===ev)return 33320;if(l===tv)return 36249;if(l===tc||l===nc||l===ic||l===rc)if(d===vt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(l===tc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(l===nc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(l===ic)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(l===rc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(l===tc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(l===nc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(l===ic)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(l===rc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(l===Ph||l===Dh||l===Ih||l===Nh)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(l===Ph)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(l===Dh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(l===Ih)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(l===Nh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(l===nv)return c=e.get("WEBGL_compressed_texture_etc1"),c!==null?c.COMPRESSED_RGB_ETC1_WEBGL:null;if(l===kh||l===Fh)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(l===kh)return d===vt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(l===Fh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(l===zh||l===Uh||l===Oh||l===Bh||l===Vh||l===Gh||l===Hh||l===Wh||l===Xh||l===jh||l===qh||l===$h||l===Yh||l===Zh)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(l===zh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(l===Uh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(l===Oh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(l===Bh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(l===Vh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(l===Gh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(l===Hh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(l===Wh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(l===Xh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(l===jh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(l===qh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(l===$h)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(l===Yh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(l===Zh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(l===sc)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(l===sc)return d===vt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(l===iv||l===Kh||l===Qh||l===Jh)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(l===sc)return c.COMPRESSED_RED_RGTC1_EXT;if(l===Kh)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(l===Qh)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(l===Jh)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return l===xs?s?34042:(c=e.get("WEBGL_depth_texture"),c!==null?c.UNSIGNED_INT_24_8_WEBGL:null):u[l]!==void 0?u[l]:null}return{convert:o}}class uM extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class tl extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cM={type:"move"};class Pc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const s of e.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,s){let o=null,l=null,d=null;const c=this._targetRay,p=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const y of e.hand.values()){const _=n.getJointPose(y,s),A=this._getHandJoint(m,y);_!==null&&(A.matrix.fromArray(_.transform.matrix),A.matrix.decompose(A.position,A.rotation,A.scale),A.jointRadius=_.radius),A.visible=_!==null}const v=m.joints["index-finger-tip"],x=m.joints["thumb-tip"],g=v.position.distanceTo(x.position),M=.02,C=.005;m.inputState.pinching&&g>M+C?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&g<=M-C&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=n.getPose(e.gripSpace,s),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1));c!==null&&(o=n.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(cM)))}return c!==null&&(c.visible=o!==null),p!==null&&(p.visible=l!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const s=new tl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[n.jointName]=s,e.add(s)}return e.joints[n.jointName]}}class fM extends pn{constructor(e,n,s,o,l,d,c,p,m,v){if(v=v!==void 0?v:Ar,v!==Ar&&v!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===Ar&&(s=Cr),s===void 0&&v===ws&&(s=xs),super(null,o,l,d,c,p,v,s,m),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=c!==void 0?c:Ft,this.minFilter=p!==void 0?p:Ft,this.flipY=!1,this.generateMipmaps=!1}}class dM extends Ts{constructor(e,n){super();const s=this;let o=null,l=1,d=null,c="local-floor",p=1,m=null,v=null,x=null,g=null,M=null,C=null;const y=n.getContextAttributes();let _=null,A=null;const R=[],b=[],T=new Set,F=new Map,U=new Jn;U.layers.enable(1),U.viewport=new Yt;const X=new Jn;X.layers.enable(2),X.viewport=new Yt;const E=[U,X],N=new uM;N.layers.enable(1),N.layers.enable(2);let B=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let ne=R[D];return ne===void 0&&(ne=new Pc,R[D]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(D){let ne=R[D];return ne===void 0&&(ne=new Pc,R[D]=ne),ne.getGripSpace()},this.getHand=function(D){let ne=R[D];return ne===void 0&&(ne=new Pc,R[D]=ne),ne.getHandSpace()};function ie(D){const ne=b.indexOf(D.inputSource);if(ne===-1)return;const ce=R[ne];ce!==void 0&&ce.dispatchEvent({type:D.type,data:D.inputSource})}function j(){o.removeEventListener("select",ie),o.removeEventListener("selectstart",ie),o.removeEventListener("selectend",ie),o.removeEventListener("squeeze",ie),o.removeEventListener("squeezestart",ie),o.removeEventListener("squeezeend",ie),o.removeEventListener("end",j),o.removeEventListener("inputsourceschange",W);for(let D=0;D<R.length;D++){const ne=b[D];ne!==null&&(b[D]=null,R[D].disconnect(ne))}B=null,se=null,e.setRenderTarget(_),M=null,g=null,x=null,o=null,A=null,k.stop(),s.isPresenting=!1,s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){l=D,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){c=D,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(D){m=D},this.getBaseLayer=function(){return g!==null?g:M},this.getBinding=function(){return x},this.getFrame=function(){return C},this.getSession=function(){return o},this.setSession=async function(D){if(o=D,o!==null){if(_=e.getRenderTarget(),o.addEventListener("select",ie),o.addEventListener("selectstart",ie),o.addEventListener("selectend",ie),o.addEventListener("squeeze",ie),o.addEventListener("squeezestart",ie),o.addEventListener("squeezeend",ie),o.addEventListener("end",j),o.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await n.makeXRCompatible(),o.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const ne={antialias:o.renderState.layers===void 0?y.antialias:!0,alpha:y.alpha,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,n,ne),o.updateRenderState({baseLayer:M}),A=new Dr(M.framebufferWidth,M.framebufferHeight,{format:ti,type:Rr,encoding:e.outputEncoding,stencilBuffer:y.stencil})}else{let ne=null,ce=null,H=null;y.depth&&(H=y.stencil?35056:33190,ne=y.stencil?ws:Ar,ce=y.stencil?xs:Cr);const ve={colorFormat:32856,depthFormat:H,scaleFactor:l};x=new XRWebGLBinding(o,n),g=x.createProjectionLayer(ve),o.updateRenderState({layers:[g]}),A=new Dr(g.textureWidth,g.textureHeight,{format:ti,type:Rr,depthTexture:new fM(g.textureWidth,g.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,encoding:e.outputEncoding,samples:y.antialias?4:0});const ye=e.properties.get(A);ye.__ignoreDepthValues=g.ignoreDepthValues}A.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await o.requestReferenceSpace(c),k.setContext(o),k.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}};function W(D){for(let ne=0;ne<D.removed.length;ne++){const ce=D.removed[ne],H=b.indexOf(ce);H>=0&&(b[H]=null,R[H].disconnect(ce))}for(let ne=0;ne<D.added.length;ne++){const ce=D.added[ne];let H=b.indexOf(ce);if(H===-1){for(let ye=0;ye<R.length;ye++)if(ye>=b.length){b.push(ce),H=ye;break}else if(b[ye]===null){b[ye]=ce,H=ye;break}if(H===-1)break}const ve=R[H];ve&&ve.connect(ce)}}const J=new te,ue=new te;function de(D,ne,ce){J.setFromMatrixPosition(ne.matrixWorld),ue.setFromMatrixPosition(ce.matrixWorld);const H=J.distanceTo(ue),ve=ne.projectionMatrix.elements,ye=ce.projectionMatrix.elements,xe=ve[14]/(ve[10]-1),Se=ve[14]/(ve[10]+1),Ie=(ve[9]+1)/ve[5],$e=(ve[9]-1)/ve[5],Ze=(ve[8]-1)/ve[0],et=(ye[8]+1)/ye[0],Dt=xe*Ze,mn=xe*et,jt=H/(-Ze+et),It=jt*-Ze;ne.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(It),D.translateZ(jt),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert();const dt=xe+jt,ut=Se+jt,Kt=Dt-It,Ot=mn+(H-It),P=Ie*Se/ut*dt,w=$e*Se/ut*dt;D.projectionMatrix.makePerspective(Kt,Ot,P,w,dt,ut)}function G(D,ne){ne===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(ne.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(o===null)return;N.near=X.near=U.near=D.near,N.far=X.far=U.far=D.far,(B!==N.near||se!==N.far)&&(o.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,se=N.far);const ne=D.parent,ce=N.cameras;G(N,ne);for(let ve=0;ve<ce.length;ve++)G(ce[ve],ne);N.matrixWorld.decompose(N.position,N.quaternion,N.scale),D.matrix.copy(N.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale);const H=D.children;for(let ve=0,ye=H.length;ve<ye;ve++)H[ve].updateMatrixWorld(!0);ce.length===2?de(N,U,X):N.projectionMatrix.copy(U.projectionMatrix)},this.getCamera=function(){return N},this.getFoveation=function(){if(!(g===null&&M===null))return p},this.setFoveation=function(D){p=D,g!==null&&(g.fixedFoveation=D),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=D)},this.getPlanes=function(){return T};let ee=null;function Y(D,ne){if(v=ne.getViewerPose(m||d),C=ne,v!==null){const ce=v.views;M!==null&&(e.setRenderTargetFramebuffer(A,M.framebuffer),e.setRenderTarget(A));let H=!1;ce.length!==N.cameras.length&&(N.cameras.length=0,H=!0);for(let ve=0;ve<ce.length;ve++){const ye=ce[ve];let xe=null;if(M!==null)xe=M.getViewport(ye);else{const Ie=x.getViewSubImage(g,ye);xe=Ie.viewport,ve===0&&(e.setRenderTargetTextures(A,Ie.colorTexture,g.ignoreDepthValues?void 0:Ie.depthStencilTexture),e.setRenderTarget(A))}let Se=E[ve];Se===void 0&&(Se=new Jn,Se.layers.enable(ve),Se.viewport=new Yt,E[ve]=Se),Se.matrix.fromArray(ye.transform.matrix),Se.projectionMatrix.fromArray(ye.projectionMatrix),Se.viewport.set(xe.x,xe.y,xe.width,xe.height),ve===0&&N.matrix.copy(Se.matrix),H===!0&&N.cameras.push(Se)}}for(let ce=0;ce<R.length;ce++){const H=b[ce],ve=R[ce];H!==null&&ve!==void 0&&ve.update(H,ne,m||d)}if(ee&&ee(D,ne),ne.detectedPlanes){s.dispatchEvent({type:"planesdetected",data:ne.detectedPlanes});let ce=null;for(const H of T)ne.detectedPlanes.has(H)||(ce===null&&(ce=[]),ce.push(H));if(ce!==null)for(const H of ce)T.delete(H),F.delete(H),s.dispatchEvent({type:"planeremoved",data:H});for(const H of ne.detectedPlanes)if(!T.has(H))T.add(H),F.set(H,ne.lastChangedTime),s.dispatchEvent({type:"planeadded",data:H});else{const ve=F.get(H);H.lastChangedTime>ve&&(F.set(H,H.lastChangedTime),s.dispatchEvent({type:"planechanged",data:H}))}}C=null}const k=new dm;k.setAnimationLoop(Y),this.setAnimationLoop=function(D){ee=D},this.dispose=function(){}}}function hM(u,e){function n(y,_){_.color.getRGB(y.fogColor.value,lm(u)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function s(y,_,A,R,b){_.isMeshBasicMaterial||_.isMeshLambertMaterial?o(y,_):_.isMeshToonMaterial?(o(y,_),v(y,_)):_.isMeshPhongMaterial?(o(y,_),m(y,_)):_.isMeshStandardMaterial?(o(y,_),x(y,_),_.isMeshPhysicalMaterial&&g(y,_,b)):_.isMeshMatcapMaterial?(o(y,_),M(y,_)):_.isMeshDepthMaterial?o(y,_):_.isMeshDistanceMaterial?(o(y,_),C(y,_)):_.isMeshNormalMaterial?o(y,_):_.isLineBasicMaterial?(l(y,_),_.isLineDashedMaterial&&d(y,_)):_.isPointsMaterial?c(y,_,A,R):_.isSpriteMaterial?p(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function o(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map),_.alphaMap&&(y.alphaMap.value=_.alphaMap),_.bumpMap&&(y.bumpMap.value=_.bumpMap,y.bumpScale.value=_.bumpScale,_.side===In&&(y.bumpScale.value*=-1)),_.displacementMap&&(y.displacementMap.value=_.displacementMap,y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap),_.normalMap&&(y.normalMap.value=_.normalMap,y.normalScale.value.copy(_.normalScale),_.side===In&&y.normalScale.value.negate()),_.specularMap&&(y.specularMap.value=_.specularMap),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const A=e.get(_).envMap;if(A&&(y.envMap.value=A,y.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap){y.lightMap.value=_.lightMap;const T=u.useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=_.lightMapIntensity*T}_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity);let R;_.map?R=_.map:_.specularMap?R=_.specularMap:_.displacementMap?R=_.displacementMap:_.normalMap?R=_.normalMap:_.bumpMap?R=_.bumpMap:_.roughnessMap?R=_.roughnessMap:_.metalnessMap?R=_.metalnessMap:_.alphaMap?R=_.alphaMap:_.emissiveMap?R=_.emissiveMap:_.clearcoatMap?R=_.clearcoatMap:_.clearcoatNormalMap?R=_.clearcoatNormalMap:_.clearcoatRoughnessMap?R=_.clearcoatRoughnessMap:_.iridescenceMap?R=_.iridescenceMap:_.iridescenceThicknessMap?R=_.iridescenceThicknessMap:_.specularIntensityMap?R=_.specularIntensityMap:_.specularColorMap?R=_.specularColorMap:_.transmissionMap?R=_.transmissionMap:_.thicknessMap?R=_.thicknessMap:_.sheenColorMap?R=_.sheenColorMap:_.sheenRoughnessMap&&(R=_.sheenRoughnessMap),R!==void 0&&(R.isWebGLRenderTarget&&(R=R.texture),R.matrixAutoUpdate===!0&&R.updateMatrix(),y.uvTransform.value.copy(R.matrix));let b;_.aoMap?b=_.aoMap:_.lightMap&&(b=_.lightMap),b!==void 0&&(b.isWebGLRenderTarget&&(b=b.texture),b.matrixAutoUpdate===!0&&b.updateMatrix(),y.uv2Transform.value.copy(b.matrix))}function l(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity}function d(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function c(y,_,A,R){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*A,y.scale.value=R*.5,_.map&&(y.map.value=_.map),_.alphaMap&&(y.alphaMap.value=_.alphaMap),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);let b;_.map?b=_.map:_.alphaMap&&(b=_.alphaMap),b!==void 0&&(b.matrixAutoUpdate===!0&&b.updateMatrix(),y.uvTransform.value.copy(b.matrix))}function p(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map),_.alphaMap&&(y.alphaMap.value=_.alphaMap),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);let A;_.map?A=_.map:_.alphaMap&&(A=_.alphaMap),A!==void 0&&(A.matrixAutoUpdate===!0&&A.updateMatrix(),y.uvTransform.value.copy(A.matrix))}function m(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function v(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function x(y,_){y.roughness.value=_.roughness,y.metalness.value=_.metalness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap),_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap),e.get(_).envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function g(y,_,A){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap)),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap),_.clearcoatNormalMap&&(y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),y.clearcoatNormalMap.value=_.clearcoatNormalMap,_.side===In&&y.clearcoatNormalScale.value.negate())),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap)),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=A.texture,y.transmissionSamplerSize.value.set(A.width,A.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap)}function M(y,_){_.matcap&&(y.matcap.value=_.matcap)}function C(y,_){y.referencePosition.value.copy(_.referencePosition),y.nearDistance.value=_.nearDistance,y.farDistance.value=_.farDistance}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pM(u,e,n,s){let o={},l={},d=[];const c=n.isWebGL2?u.getParameter(35375):0;function p(R,b){const T=b.program;s.uniformBlockBinding(R,T)}function m(R,b){let T=o[R.id];T===void 0&&(C(R),T=v(R),o[R.id]=T,R.addEventListener("dispose",_));const F=b.program;s.updateUBOMapping(R,F);const U=e.render.frame;l[R.id]!==U&&(g(R),l[R.id]=U)}function v(R){const b=x();R.__bindingPointIndex=b;const T=u.createBuffer(),F=R.__size,U=R.usage;return u.bindBuffer(35345,T),u.bufferData(35345,F,U),u.bindBuffer(35345,null),u.bindBufferBase(35345,b,T),T}function x(){for(let R=0;R<c;R++)if(d.indexOf(R)===-1)return d.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(R){const b=o[R.id],T=R.uniforms,F=R.__cache;u.bindBuffer(35345,b);for(let U=0,X=T.length;U<X;U++){const E=T[U];if(M(E,U,F)===!0){const N=E.__offset,B=Array.isArray(E.value)?E.value:[E.value];let se=0;for(let ie=0;ie<B.length;ie++){const j=B[ie],W=y(j);typeof j=="number"?(E.__data[0]=j,u.bufferSubData(35345,N+se,E.__data)):j.isMatrix3?(E.__data[0]=j.elements[0],E.__data[1]=j.elements[1],E.__data[2]=j.elements[2],E.__data[3]=j.elements[0],E.__data[4]=j.elements[3],E.__data[5]=j.elements[4],E.__data[6]=j.elements[5],E.__data[7]=j.elements[0],E.__data[8]=j.elements[6],E.__data[9]=j.elements[7],E.__data[10]=j.elements[8],E.__data[11]=j.elements[0]):(j.toArray(E.__data,se),se+=W.storage/Float32Array.BYTES_PER_ELEMENT)}u.bufferSubData(35345,N,E.__data)}}u.bindBuffer(35345,null)}function M(R,b,T){const F=R.value;if(T[b]===void 0){if(typeof F=="number")T[b]=F;else{const U=Array.isArray(F)?F:[F],X=[];for(let E=0;E<U.length;E++)X.push(U[E].clone());T[b]=X}return!0}else if(typeof F=="number"){if(T[b]!==F)return T[b]=F,!0}else{const U=Array.isArray(T[b])?T[b]:[T[b]],X=Array.isArray(F)?F:[F];for(let E=0;E<U.length;E++){const N=U[E];if(N.equals(X[E])===!1)return N.copy(X[E]),!0}}return!1}function C(R){const b=R.uniforms;let T=0;const F=16;let U=0;for(let X=0,E=b.length;X<E;X++){const N=b[X],B={boundary:0,storage:0},se=Array.isArray(N.value)?N.value:[N.value];for(let ie=0,j=se.length;ie<j;ie++){const W=se[ie],J=y(W);B.boundary+=J.boundary,B.storage+=J.storage}if(N.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=T,X>0){U=T%F;const ie=F-U;U!==0&&ie-B.boundary<0&&(T+=F-U,N.__offset=T)}T+=B.storage}return U=T%F,U>0&&(T+=F-U),R.__size=T,R.__cache={},this}function y(R){const b={boundary:0,storage:0};return typeof R=="number"?(b.boundary=4,b.storage=4):R.isVector2?(b.boundary=8,b.storage=8):R.isVector3||R.isColor?(b.boundary=16,b.storage=12):R.isVector4?(b.boundary=16,b.storage=16):R.isMatrix3?(b.boundary=48,b.storage=48):R.isMatrix4?(b.boundary=64,b.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),b}function _(R){const b=R.target;b.removeEventListener("dispose",_);const T=d.indexOf(b.__bindingPointIndex);d.splice(T,1),u.deleteBuffer(o[b.id]),delete o[b.id],delete l[b.id]}function A(){for(const R in o)u.deleteBuffer(o[R]);d=[],o={},l={}}return{bind:p,update:m,dispose:A}}function mM(){const u=al("canvas");return u.style.display="block",u}function hl(u={}){this.isWebGLRenderer=!0;const e=u.canvas!==void 0?u.canvas:mM(),n=u.context!==void 0?u.context:null,s=u.depth!==void 0?u.depth:!0,o=u.stencil!==void 0?u.stencil:!0,l=u.antialias!==void 0?u.antialias:!1,d=u.premultipliedAlpha!==void 0?u.premultipliedAlpha:!0,c=u.preserveDrawingBuffer!==void 0?u.preserveDrawingBuffer:!1,p=u.powerPreference!==void 0?u.powerPreference:"default",m=u.failIfMajorPerformanceCaveat!==void 0?u.failIfMajorPerformanceCaveat:!1;let v;n!==null?v=n.getContextAttributes().alpha:v=u.alpha!==void 0?u.alpha:!1;let x=null,g=null;const M=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=Pr,this.useLegacyLights=!0,this.toneMapping=bi,this.toneMappingExposure=1;const y=this;let _=!1,A=0,R=0,b=null,T=-1,F=null;const U=new Yt,X=new Yt;let E=null,N=e.width,B=e.height,se=1,ie=null,j=null;const W=new Yt(0,0,N,B),J=new Yt(0,0,N,B);let ue=!1;const de=new fm;let G=!1,ee=!1,Y=null;const k=new Zt,D=new te,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ce(){return b===null?se:1}let H=n;function ve(L,K){for(let re=0;re<L.length;re++){const $=L[re],le=e.getContext($,K);if(le!==null)return le}return null}try{const L={alpha:!0,depth:s,stencil:o,antialias:l,premultipliedAlpha:d,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Vc}`),e.addEventListener("webglcontextlost",We,!1),e.addEventListener("webglcontextrestored",Ve,!1),e.addEventListener("webglcontextcreationerror",Ue,!1),H===null){const K=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&K.shift(),H=ve(K,L),H===null)throw ve(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ye,xe,Se,Ie,$e,Ze,et,Dt,mn,jt,It,dt,ut,Kt,Ot,P,w,ae,Me,we,Ce,Fe,Ae,fe;function Oe(){ye=new Cy(H),xe=new yy(H,ye,u),ye.init(xe),Fe=new lM(H,ye,xe),Se=new oM(H,ye,xe),Ie=new Ly,$e=new jS,Ze=new aM(H,ye,Se,$e,xe,Fe,Ie),et=new My(y),Dt=new Ty(y),mn=new Uv(H,xe),Ae=new _y(H,ye,mn,xe),jt=new by(H,mn,Ie,Ae),It=new Iy(H,jt,mn,Ie),Me=new Dy(H,xe,Ze),P=new Sy($e),dt=new XS(y,et,Dt,ye,xe,Ae,P),ut=new hM(y,$e),Kt=new $S,Ot=new eM(ye,xe),ae=new vy(y,et,Dt,Se,It,v,d),w=new sM(y,It,xe),fe=new pM(H,Ie,xe,Se),we=new xy(H,ye,Ie,xe),Ce=new Ay(H,ye,Ie,xe),Ie.programs=dt.programs,y.capabilities=xe,y.extensions=ye,y.properties=$e,y.renderLists=Kt,y.shadowMap=w,y.state=Se,y.info=Ie}Oe();const Ne=new dM(y,H);this.xr=Ne,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const L=ye.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ye.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(L){L!==void 0&&(se=L,this.setSize(N,B,!1))},this.getSize=function(L){return L.set(N,B)},this.setSize=function(L,K,re=!0){if(Ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=L,B=K,e.width=Math.floor(L*se),e.height=Math.floor(K*se),re===!0&&(e.style.width=L+"px",e.style.height=K+"px"),this.setViewport(0,0,L,K)},this.getDrawingBufferSize=function(L){return L.set(N*se,B*se).floor()},this.setDrawingBufferSize=function(L,K,re){N=L,B=K,se=re,e.width=Math.floor(L*re),e.height=Math.floor(K*re),this.setViewport(0,0,L,K)},this.getCurrentViewport=function(L){return L.copy(U)},this.getViewport=function(L){return L.copy(W)},this.setViewport=function(L,K,re,$){L.isVector4?W.set(L.x,L.y,L.z,L.w):W.set(L,K,re,$),Se.viewport(U.copy(W).multiplyScalar(se).floor())},this.getScissor=function(L){return L.copy(J)},this.setScissor=function(L,K,re,$){L.isVector4?J.set(L.x,L.y,L.z,L.w):J.set(L,K,re,$),Se.scissor(X.copy(J).multiplyScalar(se).floor())},this.getScissorTest=function(){return ue},this.setScissorTest=function(L){Se.setScissorTest(ue=L)},this.setOpaqueSort=function(L){ie=L},this.setTransparentSort=function(L){j=L},this.getClearColor=function(L){return L.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(L=!0,K=!0,re=!0){let $=0;L&&($|=16384),K&&($|=256),re&&($|=1024),H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",We,!1),e.removeEventListener("webglcontextrestored",Ve,!1),e.removeEventListener("webglcontextcreationerror",Ue,!1),Kt.dispose(),Ot.dispose(),$e.dispose(),et.dispose(),Dt.dispose(),It.dispose(),Ae.dispose(),fe.dispose(),dt.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",me),Ne.removeEventListener("sessionend",Te),Y&&(Y.dispose(),Y=null),Pe.stop()};function We(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const L=Ie.autoReset,K=w.enabled,re=w.autoUpdate,$=w.needsUpdate,le=w.type;Oe(),Ie.autoReset=L,w.enabled=K,w.autoUpdate=re,w.needsUpdate=$,w.type=le}function Ue(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function tt(L){const K=L.target;K.removeEventListener("dispose",tt),ct(K)}function ct(L){wt(L),$e.remove(L)}function wt(L){const K=$e.get(L).programs;K!==void 0&&(K.forEach(function(re){dt.releaseProgram(re)}),L.isShaderMaterial&&dt.releaseShaderCache(L))}this.renderBufferDirect=function(L,K,re,$,le,Be){K===null&&(K=ne);const qe=le.isMesh&&le.matrixWorld.determinant()<0,je=bs(L,K,re,$,le);Se.setMaterial($,qe);let Ye=re.index,it=1;$.wireframe===!0&&(Ye=jt.getWireframeAttribute(re),it=2);const nt=re.drawRange,Je=re.attributes.position;let yt=nt.start*it,Jt=(nt.start+nt.count)*it;Be!==null&&(yt=Math.max(yt,Be.start*it),Jt=Math.min(Jt,(Be.start+Be.count)*it)),Ye!==null?(yt=Math.max(yt,0),Jt=Math.min(Jt,Ye.count)):Je!=null&&(yt=Math.max(yt,0),Jt=Math.min(Jt,Je.count));const kn=Jt-yt;if(kn<0||kn===1/0)return;Ae.setup(le,$,je,re,Ye);let di,Et=we;if(Ye!==null&&(di=mn.get(Ye),Et=Ce,Et.setIndex(di)),le.isMesh)$.wireframe===!0?(Se.setLineWidth($.wireframeLinewidth*ce()),Et.setMode(1)):Et.setMode(4);else if(le.isLine){let ze=$.linewidth;ze===void 0&&(ze=1),Se.setLineWidth(ze*ce()),le.isLineSegments?Et.setMode(1):le.isLineLoop?Et.setMode(2):Et.setMode(3)}else le.isPoints?Et.setMode(0):le.isSprite&&Et.setMode(4);if(le.isInstancedMesh)Et.renderInstances(yt,kn,le.count);else if(re.isInstancedBufferGeometry){const ze=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,As=Math.min(re.instanceCount,ze);Et.renderInstances(yt,kn,As)}else Et.render(yt,kn)},this.compile=function(L,K){function re($,le,Be){$.transparent===!0&&$.side===Qi&&$.forceSinglePass===!1?($.side=In,$.needsUpdate=!0,ln($,le,Be),$.side=nr,$.needsUpdate=!0,ln($,le,Be),$.side=Qi):ln($,le,Be)}g=Ot.get(L),g.init(),C.push(g),L.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights(y.useLegacyLights),L.traverse(function($){const le=$.material;if(le)if(Array.isArray(le))for(let Be=0;Be<le.length;Be++){const qe=le[Be];re(qe,L,$)}else re(le,L,$)}),C.pop(),g=null};let V=null;function oe(L){V&&V(L)}function me(){Pe.stop()}function Te(){Pe.start()}const Pe=new dm;Pe.setAnimationLoop(oe),typeof self<"u"&&Pe.setContext(self),this.setAnimationLoop=function(L){V=L,Ne.setAnimationLoop(L),L===null?Pe.stop():Pe.start()},Ne.addEventListener("sessionstart",me),Ne.addEventListener("sessionend",Te),this.render=function(L,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(K),K=Ne.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,K,b),g=Ot.get(L,C.length),g.init(),C.push(g),k.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),de.setFromProjectionMatrix(k),ee=this.localClippingEnabled,G=P.init(this.clippingPlanes,ee),x=Kt.get(L,M.length),x.init(),M.push(x),lt(L,K,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(ie,j),G===!0&&P.beginShadows();const re=g.state.shadowsArray;if(w.render(re,L,K),G===!0&&P.endShadows(),this.info.autoReset===!0&&this.info.reset(),ae.render(x,L),g.setupLights(y.useLegacyLights),K.isArrayCamera){const $=K.cameras;for(let le=0,Be=$.length;le<Be;le++){const qe=$[le];bt(x,L,qe,qe.viewport)}}else bt(x,L,K);b!==null&&(Ze.updateMultisampleRenderTarget(b),Ze.updateRenderTargetMipmap(b)),L.isScene===!0&&L.onAfterRender(y,L,K),Ae.resetDefaultState(),T=-1,F=null,C.pop(),C.length>0?g=C[C.length-1]:g=null,M.pop(),M.length>0?x=M[M.length-1]:x=null};function lt(L,K,re,$){if(L.visible===!1)return;if(L.layers.test(K.layers)){if(L.isGroup)re=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(K);else if(L.isLight)g.pushLight(L),L.castShadow&&g.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||de.intersectsSprite(L)){$&&D.setFromMatrixPosition(L.matrixWorld).applyMatrix4(k);const qe=It.update(L),je=L.material;je.visible&&x.push(L,qe,je,re,D.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(L.isSkinnedMesh&&L.skeleton.frame!==Ie.render.frame&&(L.skeleton.update(),L.skeleton.frame=Ie.render.frame),!L.frustumCulled||de.intersectsObject(L))){$&&D.setFromMatrixPosition(L.matrixWorld).applyMatrix4(k);const qe=It.update(L),je=L.material;if(Array.isArray(je)){const Ye=qe.groups;for(let it=0,nt=Ye.length;it<nt;it++){const Je=Ye[it],yt=je[Je.materialIndex];yt&&yt.visible&&x.push(L,qe,yt,re,D.z,Je)}}else je.visible&&x.push(L,qe,je,re,D.z,null)}}const Be=L.children;for(let qe=0,je=Be.length;qe<je;qe++)lt(Be[qe],K,re,$)}function bt(L,K,re,$){const le=L.opaque,Be=L.transmissive,qe=L.transparent;g.setupLightsView(re),G===!0&&P.setGlobalState(y.clippingPlanes,re),Be.length>0&&Bt(le,K,re),$&&Se.viewport(U.copy($)),le.length>0&&En(le,K,re),Be.length>0&&En(Be,K,re),qe.length>0&&En(qe,K,re),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Bt(L,K,re){const $=xe.isWebGL2;Y===null&&(Y=new Dr(1024,1024,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")?Eo:Rr,minFilter:wo,samples:$&&l===!0?4:0}));const le=y.getRenderTarget();y.setRenderTarget(Y),y.clear();const Be=y.toneMapping;y.toneMapping=bi,En(L,K,re),y.toneMapping=Be,Ze.updateMultisampleRenderTarget(Y),Ze.updateRenderTargetMipmap(Y),y.setRenderTarget(le)}function En(L,K,re){const $=K.isScene===!0?K.overrideMaterial:null;for(let le=0,Be=L.length;le<Be;le++){const qe=L[le],je=qe.object,Ye=qe.geometry,it=$===null?qe.material:$,nt=qe.group;je.layers.test(re.layers)&&ht(je,K,re,Ye,it,nt)}}function ht(L,K,re,$,le,Be){L.onBeforeRender(y,K,re,$,le,Be),L.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),le.onBeforeRender(y,K,re,$,L,Be),le.transparent===!0&&le.side===Qi&&le.forceSinglePass===!1?(le.side=In,le.needsUpdate=!0,y.renderBufferDirect(re,K,$,le,L,Be),le.side=nr,le.needsUpdate=!0,y.renderBufferDirect(re,K,$,le,L,Be),le.side=Qi):y.renderBufferDirect(re,K,$,le,L,Be),L.onAfterRender(y,K,re,$,le,Be)}function ln(L,K,re){K.isScene!==!0&&(K=ne);const $=$e.get(L),le=g.state.lights,Be=g.state.shadowsArray,qe=le.state.version,je=dt.getParameters(L,le.state,Be,K,re),Ye=dt.getProgramCacheKey(je);let it=$.programs;$.environment=L.isMeshStandardMaterial?K.environment:null,$.fog=K.fog,$.envMap=(L.isMeshStandardMaterial?Dt:et).get(L.envMap||$.environment),it===void 0&&(L.addEventListener("dispose",tt),it=new Map,$.programs=it);let nt=it.get(Ye);if(nt!==void 0){if($.currentProgram===nt&&$.lightsStateVersion===qe)return Qt(L,je),nt}else je.uniforms=dt.getUniforms(L),L.onBuild(re,je,y),L.onBeforeCompile(je,y),nt=dt.acquireProgram(je,Ye),it.set(Ye,nt),$.uniforms=je.uniforms;const Je=$.uniforms;(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Je.clippingPlanes=P.uniform),Qt(L,je),$.needsLights=pl(L),$.lightsStateVersion=qe,$.needsLights&&(Je.ambientLightColor.value=le.state.ambient,Je.lightProbe.value=le.state.probe,Je.directionalLights.value=le.state.directional,Je.directionalLightShadows.value=le.state.directionalShadow,Je.spotLights.value=le.state.spot,Je.spotLightShadows.value=le.state.spotShadow,Je.rectAreaLights.value=le.state.rectArea,Je.ltc_1.value=le.state.rectAreaLTC1,Je.ltc_2.value=le.state.rectAreaLTC2,Je.pointLights.value=le.state.point,Je.pointLightShadows.value=le.state.pointShadow,Je.hemisphereLights.value=le.state.hemi,Je.directionalShadowMap.value=le.state.directionalShadowMap,Je.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Je.spotShadowMap.value=le.state.spotShadowMap,Je.spotLightMatrix.value=le.state.spotLightMatrix,Je.spotLightMap.value=le.state.spotLightMap,Je.pointShadowMap.value=le.state.pointShadowMap,Je.pointShadowMatrix.value=le.state.pointShadowMatrix);const yt=nt.getUniforms(),Jt=rl.seqWithValue(yt.seq,Je);return $.currentProgram=nt,$.uniformsList=Jt,nt}function Qt(L,K){const re=$e.get(L);re.outputEncoding=K.outputEncoding,re.instancing=K.instancing,re.skinning=K.skinning,re.morphTargets=K.morphTargets,re.morphNormals=K.morphNormals,re.morphColors=K.morphColors,re.morphTargetsCount=K.morphTargetsCount,re.numClippingPlanes=K.numClippingPlanes,re.numIntersection=K.numClipIntersection,re.vertexAlphas=K.vertexAlphas,re.vertexTangents=K.vertexTangents,re.toneMapping=K.toneMapping}function bs(L,K,re,$,le){K.isScene!==!0&&(K=ne),Ze.resetTextureUnits();const Be=K.fog,qe=$.isMeshStandardMaterial?K.environment:null,je=b===null?y.outputEncoding:b.isXRRenderTarget===!0?b.texture.encoding:Pr,Ye=($.isMeshStandardMaterial?Dt:et).get($.envMap||qe),it=$.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,nt=!!$.normalMap&&!!re.attributes.tangent,Je=!!re.morphAttributes.position,yt=!!re.morphAttributes.normal,Jt=!!re.morphAttributes.color,kn=$.toneMapped?y.toneMapping:bi,di=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Et=di!==void 0?di.length:0,ze=$e.get($),As=g.state.lights;if(G===!0&&(ee===!0||L!==F)){const pt=L===F&&$.id===T;P.setState($,L,pt)}let Tt=!1;$.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==As.state.version||ze.outputEncoding!==je||le.isInstancedMesh&&ze.instancing===!1||!le.isInstancedMesh&&ze.instancing===!0||le.isSkinnedMesh&&ze.skinning===!1||!le.isSkinnedMesh&&ze.skinning===!0||ze.envMap!==Ye||$.fog===!0&&ze.fog!==Be||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==P.numPlanes||ze.numIntersection!==P.numIntersection)||ze.vertexAlphas!==it||ze.vertexTangents!==nt||ze.morphTargets!==Je||ze.morphNormals!==yt||ze.morphColors!==Jt||ze.toneMapping!==kn||xe.isWebGL2===!0&&ze.morphTargetsCount!==Et)&&(Tt=!0):(Tt=!0,ze.__version=$.version);let ni=ze.currentProgram;Tt===!0&&(ni=ln($,K,le));let rr=!1,sr=!1,Nr=!1;const Lt=ni.getUniforms(),Vt=ze.uniforms;if(Se.useProgram(ni.program)&&(rr=!0,sr=!0,Nr=!0),$.id!==T&&(T=$.id,sr=!0),rr||F!==L){if(Lt.setValue(H,"projectionMatrix",L.projectionMatrix),xe.logarithmicDepthBuffer&&Lt.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),F!==L&&(F=L,sr=!0,Nr=!0),$.isShaderMaterial||$.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshStandardMaterial||$.envMap){const pt=Lt.map.cameraPosition;pt!==void 0&&pt.setValue(H,D.setFromMatrixPosition(L.matrixWorld))}($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Lt.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial||$.isShadowMaterial||le.isSkinnedMesh)&&Lt.setValue(H,"viewMatrix",L.matrixWorldInverse)}if(le.isSkinnedMesh){Lt.setOptional(H,le,"bindMatrix"),Lt.setOptional(H,le,"bindMatrixInverse");const pt=le.skeleton;pt&&(xe.floatVertexTextures?(pt.boneTexture===null&&pt.computeBoneTexture(),Lt.setValue(H,"boneTexture",pt.boneTexture,Ze),Lt.setValue(H,"boneTextureSize",pt.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const Ls=re.morphAttributes;if((Ls.position!==void 0||Ls.normal!==void 0||Ls.color!==void 0&&xe.isWebGL2===!0)&&Me.update(le,re,ni),(sr||ze.receiveShadow!==le.receiveShadow)&&(ze.receiveShadow=le.receiveShadow,Lt.setValue(H,"receiveShadow",le.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Vt.envMap.value=Ye,Vt.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),sr&&(Lt.setValue(H,"toneMappingExposure",y.toneMappingExposure),ze.needsLights&&ir(Vt,Nr),Be&&$.fog===!0&&ut.refreshFogUniforms(Vt,Be),ut.refreshMaterialUniforms(Vt,$,se,B,Y),rl.upload(H,ze.uniformsList,Vt,Ze)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(rl.upload(H,ze.uniformsList,Vt,Ze),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Lt.setValue(H,"center",le.center),Lt.setValue(H,"modelViewMatrix",le.modelViewMatrix),Lt.setValue(H,"normalMatrix",le.normalMatrix),Lt.setValue(H,"modelMatrix",le.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const pt=$.uniformsGroups;for(let Rs=0,ml=pt.length;Rs<ml;Rs++)if(xe.isWebGL2){const Po=pt[Rs];fe.update(Po,ni),fe.bind(Po,ni)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ni}function ir(L,K){L.ambientLightColor.needsUpdate=K,L.lightProbe.needsUpdate=K,L.directionalLights.needsUpdate=K,L.directionalLightShadows.needsUpdate=K,L.pointLights.needsUpdate=K,L.pointLightShadows.needsUpdate=K,L.spotLights.needsUpdate=K,L.spotLightShadows.needsUpdate=K,L.rectAreaLights.needsUpdate=K,L.hemisphereLights.needsUpdate=K}function pl(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(L,K,re){$e.get(L.texture).__webglTexture=K,$e.get(L.depthTexture).__webglTexture=re;const $=$e.get(L);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=re===void 0,$.__autoAllocateDepthBuffer||ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,K){const re=$e.get(L);re.__webglFramebuffer=K,re.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(L,K=0,re=0){b=L,A=K,R=re;let $=!0,le=null,Be=!1,qe=!1;if(L){const Ye=$e.get(L);Ye.__useDefaultFramebuffer!==void 0?(Se.bindFramebuffer(36160,null),$=!1):Ye.__webglFramebuffer===void 0?Ze.setupRenderTarget(L):Ye.__hasExternalTextures&&Ze.rebindTextures(L,$e.get(L.texture).__webglTexture,$e.get(L.depthTexture).__webglTexture);const it=L.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(qe=!0);const nt=$e.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(le=nt[K],Be=!0):xe.isWebGL2&&L.samples>0&&Ze.useMultisampledRTT(L)===!1?le=$e.get(L).__webglMultisampledFramebuffer:le=nt,U.copy(L.viewport),X.copy(L.scissor),E=L.scissorTest}else U.copy(W).multiplyScalar(se).floor(),X.copy(J).multiplyScalar(se).floor(),E=ue;if(Se.bindFramebuffer(36160,le)&&xe.drawBuffers&&$&&Se.drawBuffers(L,le),Se.viewport(U),Se.scissor(X),Se.setScissorTest(E),Be){const Ye=$e.get(L.texture);H.framebufferTexture2D(36160,36064,34069+K,Ye.__webglTexture,re)}else if(qe){const Ye=$e.get(L.texture),it=K||0;H.framebufferTextureLayer(36160,36064,Ye.__webglTexture,re||0,it)}T=-1},this.readRenderTargetPixels=function(L,K,re,$,le,Be,qe){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=$e.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&qe!==void 0&&(je=je[qe]),je){Se.bindFramebuffer(36160,je);try{const Ye=L.texture,it=Ye.format,nt=Ye.type;if(it!==ti&&Fe.convert(it)!==H.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Je=nt===Eo&&(ye.has("EXT_color_buffer_half_float")||xe.isWebGL2&&ye.has("EXT_color_buffer_float"));if(nt!==Rr&&Fe.convert(nt)!==H.getParameter(35738)&&!(nt===br&&(xe.isWebGL2||ye.has("OES_texture_float")||ye.has("WEBGL_color_buffer_float")))&&!Je){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=L.width-$&&re>=0&&re<=L.height-le&&H.readPixels(K,re,$,le,Fe.convert(it),Fe.convert(nt),Be)}finally{const Ye=b!==null?$e.get(b).__webglFramebuffer:null;Se.bindFramebuffer(36160,Ye)}}},this.copyFramebufferToTexture=function(L,K,re=0){const $=Math.pow(2,-re),le=Math.floor(K.image.width*$),Be=Math.floor(K.image.height*$);Ze.setTexture2D(K,0),H.copyTexSubImage2D(3553,re,0,0,L.x,L.y,le,Be),Se.unbindTexture()},this.copyTextureToTexture=function(L,K,re,$=0){const le=K.image.width,Be=K.image.height,qe=Fe.convert(re.format),je=Fe.convert(re.type);Ze.setTexture2D(re,0),H.pixelStorei(37440,re.flipY),H.pixelStorei(37441,re.premultiplyAlpha),H.pixelStorei(3317,re.unpackAlignment),K.isDataTexture?H.texSubImage2D(3553,$,L.x,L.y,le,Be,qe,je,K.image.data):K.isCompressedTexture?H.compressedTexSubImage2D(3553,$,L.x,L.y,K.mipmaps[0].width,K.mipmaps[0].height,qe,K.mipmaps[0].data):H.texSubImage2D(3553,$,L.x,L.y,qe,je,K.image),$===0&&re.generateMipmaps&&H.generateMipmap(3553),Se.unbindTexture()},this.copyTextureToTexture3D=function(L,K,re,$,le=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Be=L.max.x-L.min.x+1,qe=L.max.y-L.min.y+1,je=L.max.z-L.min.z+1,Ye=Fe.convert($.format),it=Fe.convert($.type);let nt;if($.isData3DTexture)Ze.setTexture3D($,0),nt=32879;else if($.isDataArrayTexture)Ze.setTexture2DArray($,0),nt=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(37440,$.flipY),H.pixelStorei(37441,$.premultiplyAlpha),H.pixelStorei(3317,$.unpackAlignment);const Je=H.getParameter(3314),yt=H.getParameter(32878),Jt=H.getParameter(3316),kn=H.getParameter(3315),di=H.getParameter(32877),Et=re.isCompressedTexture?re.mipmaps[0]:re.image;H.pixelStorei(3314,Et.width),H.pixelStorei(32878,Et.height),H.pixelStorei(3316,L.min.x),H.pixelStorei(3315,L.min.y),H.pixelStorei(32877,L.min.z),re.isDataTexture||re.isData3DTexture?H.texSubImage3D(nt,le,K.x,K.y,K.z,Be,qe,je,Ye,it,Et.data):re.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(nt,le,K.x,K.y,K.z,Be,qe,je,Ye,Et.data)):H.texSubImage3D(nt,le,K.x,K.y,K.z,Be,qe,je,Ye,it,Et),H.pixelStorei(3314,Je),H.pixelStorei(32878,yt),H.pixelStorei(3316,Jt),H.pixelStorei(3315,kn),H.pixelStorei(32877,di),le===0&&$.generateMipmaps&&H.generateMipmap(nt),Se.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?Ze.setTextureCube(L,0):L.isData3DTexture?Ze.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ze.setTexture2DArray(L,0):Ze.setTexture2D(L,0),Se.unbindTexture()},this.resetState=function(){A=0,R=0,b=null,Se.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}Object.defineProperties(hl.prototype,{physicallyCorrectLights:{get:function(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights},set:function(u){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!u}}});class gM extends hl{}gM.prototype.isWebGL1Renderer=!0;let vm=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}};class vM extends pn{constructor(e,n,s,o,l,d,c,p,m){super(e,n,s,o,l,d,c,p,m),this.isVideoTexture=!0,this.minFilter=d!==void 0?d:an,this.magFilter=l!==void 0?l:an,this.generateMipmaps=!1;const v=this;function x(){v.needsUpdate=!0,e.requestVideoFrameCallback(x)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(x)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class _m extends pn{constructor(e,n,s,o,l,d,c,p,m){super(e,n,s,o,l,d,c,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=zp();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function zp(){return(typeof performance>"u"?Date:performance).now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vc);const ym=`
  float crtHash(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  vec3 crtPost(vec3 col, vec2 uv, vec2 res, float time, float power) {
    // Rolling VHS tracking bar drifting down the screen
    float barY = 1.0 - fract(time * 0.08);
    float bar = exp(-pow((uv.y - barY) * 30.0, 2.0));
    col += bar * 0.05;
    col *= 1.0 - bar * 0.15 * step(0.5, crtHash(vec2(floor(uv.y * 200.0), floor(time * 30.0))));

    // Scanlines follow the curved screen (3px period avoids pixel-grid moire)
    col *= 0.88 + 0.12 * sin(uv.y * res.y * 2.0944);

    // RGB phosphor mask, aligned to render pixels
    float m = mod(gl_FragCoord.x, 3.0);
    vec3 mask = m < 1.0 ? vec3(1.0, 0.8, 0.8) : m < 2.0 ? vec3(0.8, 1.0, 0.8) : vec3(0.8, 0.8, 1.0);
    col *= mix(vec3(1.0), mask, 0.3) * 1.15; // boost offsets mask + scanline darkening

    // Vignette
    float v = 16.0 * uv.x * uv.y * (1.0 - uv.x) * (1.0 - uv.y);
    col *= mix(0.55, 1.0, pow(clamp(v, 0.0, 1.0), 0.3));

    // Film grain
    col += (crtHash(uv * res + fract(time) * 100.0) - 0.5) * 0.05;

    // Power-on: a bright line opens horizontally, then vertically
    vec2 c = abs(uv - 0.5) * 2.0;
    float sx = smoothstep(0.0, 0.35, power);
    float sy = max(smoothstep(0.35, 1.0, power), 0.006);
    float inside = step(c.x, sx) * step(c.y, sy);
    float opening = 1.0 - smoothstep(0.35, 1.0, power);
    col = col * inside + inside * opening * vec3(2.2, 2.4, 2.6);
    // Soft phosphor halo around the opening line
    float halo = exp(-pow(max(c.y - sy, 0.0) * 18.0, 2.0)) * smoothstep(sx + 0.05, sx - 0.05, c.x);
    col += (1.0 - inside) * halo * opening * vec3(0.35, 0.45, 0.6) * step(0.001, power);

    return col;
  }
`;function _M(u,e){const n=new Ai({uniforms:{u_texture:{value:u},u_combinedTexture:{value:e.texture},u_aspect:{value:1.7777777777777777},u_resolution:{value:new ot(1920,1080)},u_distortionAmount:{value:.06},u_bloom:{value:.8},u_time:{value:0},u_mouse:{value:new ot(0,0)},u_cursor:{value:new ot(.5,.5)},u_presence:{value:0},u_speed:{value:0},u_tiltAmount:{value:.05},u_textShift:{value:.004},u_glitch:{value:0},u_power:{value:0},u_videoFade:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec2 vUv;

      // Uniform inputs from JavaScript
      uniform sampler2D u_texture;
      uniform sampler2D u_combinedTexture;
      uniform float u_aspect;
      uniform float u_distortionAmount;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform float u_bloom;
      uniform vec2 u_mouse;
      uniform vec2 u_cursor;
      uniform float u_presence;
      uniform float u_speed;
      uniform float u_tiltAmount;
      uniform float u_textShift;
      uniform float u_glitch;
      uniform float u_power;
      uniform float u_videoFade;

      ${ym}

      // Calculate distance to a rounded rectangle
      float roundedRectDistance(vec2 pt, vec2 size, float radius) {
        vec2 halfSize = size * 0.5;
        vec2 d = abs(pt) - halfSize + vec2(radius);
        return length(max(d, 0.0)) - radius;
      }

      // Generate pseudo-random noise for glitch effects
      float noise2d(vec2 uv) {
        return fract(sin(dot(uv.xy, vec2(12.9898,78.233))) * 43758.5453);
      }

      //Apply chromatic aberration effect
      vec3 chromaticAberration(sampler2D tex, vec2 uv, float amount) {
        vec2 center = vec2(0.5);
        vec2 dir = uv - center;
        float dist = length(dir);
        vec2 offset = normalize(dir) * amount * dist;

        // Sample each color channel with slight offset
        float r = texture2D(tex, uv + offset).r;
        float g = texture2D(tex, uv).g;
        float b = texture2D(tex, uv - offset).b;
        return vec3(r, g, b);
      }

      void main() {
        // CRT "magnet": pinch the picture around the cursor (zero displacement at the cursor itself)
        vec2 toCursor = (vUv - u_cursor) * vec2(u_aspect, 1.0);
        float magnet = u_presence * (0.35 + u_speed) * exp(-dot(toCursor, toCursor) * 30.0);
        vec2 screenUV = vUv - (vUv - u_cursor) * magnet * 0.12;

        // Convert UV coordinates to centered coordinate system
        vec2 uv = screenUV * 2.0 - 1.0;
        uv.x *= u_aspect;

        // 3D tilt: the side nearest the mouse leans toward the viewer
        // (events.ts mirrors tilt + barrel + text shift for hit-testing; keep them in sync)
        uv /= 1.0 + dot(uv, u_mouse * u_tiltAmount);

        // Apply barrel distortion for CRT effect
        float r = length(uv);
        float distortedR = r + u_distortionAmount * pow(r, 3.0);
        vec2 distortedUV = uv * (distortedR / r);

        // Create rounded rectangle mask for screen edges
        float dist = roundedRectDistance(distortedUV, vec2(u_aspect * 2.0, 2.0), 0.12);
        if (dist > 0.0) discard;

        // Convert back to texture coordinates
        vec2 finalUV = distortedUV;
        finalUV.x /= u_aspect;
        finalUV = finalUV * 0.5 + 0.5;

        // Discard pixels outside valid texture range
        if (finalUV.x < 0.0 || finalUV.x > 1.0 || finalUV.y < 0.0 || finalUV.y > 1.0) discard;

        // Glitch tear: random horizontal bands slip sideways while u_glitch is high
        float band = step(1.0 - u_glitch * 0.25, noise2d(vec2(floor(finalUV.y * 40.0), floor(u_time * 20.0))));
        float tear = band * (noise2d(vec2(floor(finalUV.y * 40.0), u_time)) - 0.5) * 0.04 * u_glitch;

        // Video background: deepest layer, moves against the mouse
        vec2 videoUV = (finalUV - 0.5) * 0.97 + 0.5 + u_mouse * 0.012 + vec2(tear, 0.0);

        // Apply chromatic aberration to the video texture (more when moving fast)
        float caAmount = 0.007 + u_glitch * 0.02 + u_speed * 0.012;
        vec3 videoColor = chromaticAberration(u_texture, videoUV, caAmount);

        // Generate bloom effect by sampling surrounding pixels
        vec3 bloom = vec3(0.0);
        float bloomRadius = 0.005;
        for(int i = 0; i < 8; i++) {
          float angle = float(i) * 0.785398; // 45 degree increments
          vec2 offset = vec2(cos(angle), sin(angle)) * bloomRadius;
          bloom += chromaticAberration(u_texture, videoUV + offset, caAmount) * 0.125;
        }

        // Mix original video with bloom effect
        videoColor = mix(videoColor, bloom, u_bloom * 0.3);

        // Dim the video to make UI overlay more visible; fade in after boot
        videoColor *= 0.5 * u_videoFade;

        // UI layer floats above the video: moves with the mouse
        vec2 textUV = finalUV - u_mouse * u_textShift;

        // Generate glitch offsets using noise (stronger while glitching or moving fast)
        float glitchScale = 1.0 + u_glitch * 6.0 + u_speed * 1.5;
        float glitchXOffset = (noise2d(vec2(textUV.y * 100.0, u_time * 35.0)) - 0.5) * 0.002 * glitchScale;
        float glitchYOffset = (noise2d(vec2(textUV.x * 100.0 + 1000.0, u_time * 25.0)) - 0.5) * 0.002 * glitchScale;
        vec2 glitchOffset = vec2(glitchXOffset + tear, glitchYOffset);
        vec2 glitchUV = (textUV + glitchOffset);

        // Sample the UI texture with glitch offset
        vec4 textSample = texture2D(u_combinedTexture, glitchUV);

        // Calculate luminance for alpha blending
        float lum = dot(textSample.rgb, vec3(0.299, 0.587, 0.114));
        float alpha = smoothstep(0.15, 0.65, lum);

        // Create glow effect around UI elements
        float glow = 0.0;
        float glowRadius = 0.02;
        glow += dot(texture2D(u_combinedTexture, glitchUV + vec2(glowRadius, 0.0)).rgb, vec3(0.299, 0.587, 0.114)) * 0.25;
        glow += dot(texture2D(u_combinedTexture, glitchUV - vec2(glowRadius, 0.0)).rgb, vec3(0.299, 0.587, 0.114)) * 0.25;
        glow += dot(texture2D(u_combinedTexture, glitchUV + vec2(0.0, glowRadius)).rgb, vec3(0.299, 0.587, 0.114)) * 0.25;
        glow += dot(texture2D(u_combinedTexture, glitchUV - vec2(0.0, glowRadius)).rgb, vec3(0.299, 0.587, 0.114)) * 0.25;

        // Color the text with glow effect
        vec3 textColor = mix(vec3(1.0), vec3(0.6, 0.8, 1.0), glow);

        // Blend video background with UI overlay
        vec3 finalColor = mix(videoColor, textColor, alpha);

        // Magnet color spectrum, swirling around the cursor
        float angle = atan(toCursor.y, toCursor.x) / 6.2831;
        vec3 rainbow = 0.5 + 0.5 * cos(6.2831 * (angle + u_time * 0.3 + vec3(0.0, 0.33, 0.67)));
        finalColor = mix(finalColor, finalColor * rainbow * 1.6 + rainbow * 0.03, clamp(magnet * 2.5, 0.0, 1.0) * 0.55);

        // Apply flickering effect for retro feel
        float flicker = 0.95 + 0.1 * sin(u_time * 20.0 + textUV.y * 50.0);
        finalColor *= flicker;

        finalColor = crtPost(finalColor, finalUV, u_resolution, u_time, u_power);

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `,transparent:!0}),s=new Ro(2,2);return new ci(s,n)}const Mo=["hi, i'm Sylvixor.","projects below"],wn=[{text:"coming soon!",url:"https://www.youtube.com/watch?v=dQw4w9WgXcQ"}],Up=35,xM=.6,yM=38,xo=60,SM=30,MM=58,sl=[{label:"syl.os booting",waitForSignal:!1},{label:"tuning signal",waitForSignal:!0},{label:"starting session",waitForSignal:!1}],Op=26,Bp=.15,wM=.2,EM=.9,Vp=.35,TM=u=>(.55+.9*(Math.sin(u*12.9898)*43758.5453-Math.floor(Math.sin(u*12.9898)*43758.5453)))/yM,CM=u=>{const e=[];let n=0;for(let s=0;s<u.length;s++)e.push(n+=TM(s));return e},bM=sl.map(u=>CM(u.label)),ol=Mo.join(" "),AM=[ol,...wn.map(u=>u.text)],nl=AM.join("").length;class LM{texture;buttonRects=wn.map(()=>null);canvas;ctx;lockedAt=null;bootDoneAt=null;phase="boot";lastKey="";textLevel=1;constructor(){this.canvas=document.createElement("canvas"),this.ctx=this.canvas.getContext("2d"),this.canvas.width=1920,this.canvas.height=1080,this.texture=new _m(this.canvas),this.texture.minFilter=Ft,this.texture.magFilter=Ft,this.texture.generateMipmaps=!1}update(e,n,s,o,l){l&&this.bootDoneAt===null&&(this.lockedAt=this.bootDoneAt=-1/0);const d=this.bootDoneAt===null?1/0:this.bootDoneAt+Vp;if(this.phase=e>=d?"main":"boot",this.phase==="boot")return this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.drawBoot(e,n,s),this.texture.needsUpdate=!0,!0;const c=l?nl:il(Math.floor((e-d)*Up),0,nl),p=c<nl||Math.floor(e*2.5)%2===0,m=l?1:il((e-d-nl/Up)/EM,0,1),v=`${c}|${p}|${m.toFixed(2)}|${o.map(x=>x.toFixed(2))}`;return v===this.lastKey?!1:(this.lastKey=v,this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this.drawMain(c,p,o,m),this.texture.needsUpdate=!0,!0)}setOutlinedText(e){this.ctx.font=e,this.ctx.textBaseline="top";const n=Math.round(255*this.textLevel);this.ctx.fillStyle=`rgb(${n}, ${n}, ${n})`,this.ctx.shadowColor="rgba(0,0,0,0.85)",this.ctx.shadowBlur=6,this.ctx.lineWidth=3,this.ctx.strokeStyle="black"}drawCursor(e,n){const s=this.ctx.measureText("M"),o=parseFloat(this.ctx.font.match(/(\d+)px/)[1]),l=Math.max(3,Math.round(o*.1));this.ctx.fillRect(e+s.width*.1,n+s.actualBoundingBoxDescent-l,s.width*.8,l)}drawOutlined(e,n,s,o=10){this.ctx.strokeText(e,n,s+o),this.ctx.fillText(e,n,s)}drawBoot(e,n,s){if(this.ctx.save(),this.bootDoneAt!==null){const p=il((e-this.bootDoneAt)/Vp,0,1);this.textLevel=1-p,this.ctx.translate(0,-40*p*p)}this.setOutlinedText("bold 40px 'Courier New', Courier, monospace");const o=this.ctx.measureText("M").width,l=Math.floor(e*2.5)%2===0;let d=null,c=xM;for(let p=0;p<sl.length&&e>=c;p++){const m=sl[p],v=bM[p],x=SM+p*MM,g=v.filter(F=>F<=e-c).length,M="> "+m.label.slice(0,g);this.drawOutlined(M,xo,x),d={x:xo+this.ctx.measureText(M).width,y:x,solid:!0};const C=c+v[v.length-1];if(e<C)break;const y=2+m.label.length+1,_=Op-y-1,A=Math.floor(il((e-C)/Bp,0,1)*_);this.drawOutlined(".".repeat(A),xo+y*o,x),d={x:xo+(y+A)*o,y:x,solid:!0};const R=C+Bp;if(e<R)break;const b=xo+Op*o;let T=R+.08;if(m.waitForSignal&&(this.lockedAt===null&&s&&e>=R+wM&&(this.lockedAt=e),T=this.lockedAt??1/0),e<T){this.drawOutlined(`[ ${"|/-\\"[Math.floor(e*12)%4]}  ]`,b,x),d=null;break}this.drawOutlined("[ OK ]",b,x),d={x:b+6*o,y:x,solid:!1},p===sl.length-1&&this.bootDoneAt===null&&e>=T+.35&&(this.bootDoneAt=e),c=T+.12}d&&(d.solid||l)&&this.drawCursor(d.x,d.y),this.ctx.restore(),this.textLevel=1}drawMain(e,n,s,o){this.buttonRects=wn.map(()=>null);let l=e,d=null;const c=30,p=120,m=6,v="bold 45px 'Courier New', Courier, monospace";this.setOutlinedText(v);const x=60,g=ol.slice(0,l);l-=ol.length,this.drawOutlined(g,x,c);const M=this.ctx.measureText(g).width,C={x:x+M,y:c,font:v};l<0&&(d=C);const y=this.ctx.measureText("M").width,_=c+this.ctx.measureText(ol).actualBoundingBoxDescent,A=Math.round((_+p-m/2)/2);this.ctx.save(),this.ctx.shadowColor="transparent",this.ctx.fillStyle="rgba(255, 255, 255, 0.6)",this.ctx.fillRect(x,A-1,M+y,2),this.ctx.restore();const R="bold 40px 'Courier New', Courier, monospace";this.ctx.font=R;const b=75,T=50;for(let X=0;X<wn.length&&l>0;X++){const E=wn[X].text.slice(0,l),N=l<wn[X].text.length;l-=wn[X].text.length;const B=s[X],se=16,ie=this.ctx.measureText(E).width+se*2,j=p+X*(T+20),W=b-se,J=j-m/2;this.buttonRects[X]={x:W,y:J,w:ie,h:T},this.ctx.save(),this.ctx.fillStyle=`rgba(100, 100, 120, ${.2+.8*B})`,this.ctx.beginPath(),this.ctx.roundRect(W,J,ie,T,6),this.ctx.fill(),this.ctx.strokeStyle="rgba(255, 255, 255, 0.6)",this.ctx.lineWidth=1,this.ctx.stroke(),B<.1?(this.ctx.shadowColor="rgba(0,0,0,0.85)",this.ctx.shadowBlur=6,this.ctx.lineWidth=3,this.ctx.strokeStyle="black"):(this.ctx.shadowColor="transparent",this.ctx.shadowBlur=0,this.ctx.lineWidth=0);const ue=255-255*B;this.ctx.fillStyle=`rgb(${ue}, ${ue}, ${ue})`,B<.1&&this.ctx.strokeText(E,b,j),this.ctx.fillText(E,b,j),this.ctx.restore(),N&&(d={x:b+this.ctx.measureText(E).width,y:j,font:R})}d||(d=C),n&&(this.setOutlinedText(d.font),this.drawCursor(d.x,d.y)),this.textLevel=o*o*(3-2*o),this.setOutlinedText("bold 45px 'Courier New', Courier, monospace");const F="syl.os v1.0",U=this.canvas.width-this.ctx.measureText(F).width-60;this.drawOutlined(F,U,this.canvas.height-85,0),this.textLevel=1}}const il=(u,e,n)=>Math.min(Math.max(u,e),n);let Qn=null,Sr=null,Mr=!1;const RM=(u,e)=>{const n=u.createOscillator();n.type="sawtooth",n.frequency.value=60;const s=u.createBiquadFilter();s.type="lowpass",s.frequency.value=180;const o=u.createGain();o.gain.value=.02,n.connect(s).connect(o).connect(e),n.start()},ll={get enabled(){return Mr},toggle(){return Qn||(Qn=new AudioContext,Sr=Qn.createGain(),Sr.gain.value=0,Sr.connect(Qn.destination),RM(Qn,Sr)),Mr=!Mr,Mr&&Qn.resume(),Sr.gain.setTargetAtTime(Mr?1:0,Qn.currentTime,.05),Mr},blip(u=880,e=.05,n=.04){if(!Mr||!Qn||!Sr)return;const s=Qn.currentTime,o=Qn.createOscillator();o.type="square",o.frequency.setValueAtTime(u,s),o.frequency.exponentialRampToValueAtTime(u/2,s+e);const l=Qn.createGain();l.gain.setValueAtTime(n,s),l.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(l).connect(Sr),o.start(s),o.stop(s+e)}};function PM(u,e,n,s){let o=-1;const l=new Array(wn.length).fill(0),d=new Array(wn.length).fill(0),c=new ot(0,0),p=c.clone();let m=0;const v=u.domElement,x=(R,b)=>{const T=v.getBoundingClientRect(),F=n.uniforms,U=F.u_aspect.value,X=F.u_distortionAmount.value,E=F.u_tiltAmount.value,N=F.u_textShift.value,B=F.u_mouse.value;let se=((R-T.left)/T.width*2-1)*U,ie=(1-(b-T.top)/T.height)*2-1;const j=1+(se*B.x+ie*B.y)*E;se/=j,ie/=j;const W=1+X*(se*se+ie*ie),J=se*W/U*.5+.5-B.x*N,ue=ie*W*.5+.5-B.y*N;return{x:J*1920,y:(1-ue)*1080}},g=(R,b)=>{const{x:T,y:F}=x(R,b);return e.buttonRects.findIndex(U=>U!==null&&T>=U.x&&T<=U.x+U.w&&F>=U.y&&F<=U.y+U.h)},M=R=>{s||(n.uniforms.u_glitch.value=Math.max(n.uniforms.u_glitch.value,R))},C=R=>{const b=g(R.clientX,R.clientY);b<0||(R.preventDefault(),M(1),ll.blip(440,.12,.06),window.open(wn[b].url,"_blank","noopener,noreferrer"))},y=R=>{c.set(R.clientX/window.innerWidth*2-1,1-R.clientY/window.innerHeight*2);const b=v.getBoundingClientRect();n.uniforms.u_cursor.value.set((R.clientX-b.left)/b.width,1-(R.clientY-b.top)/b.height),m=s?0:1;const T=g(R.clientX,R.clientY);T!==o&&(o=T,d.forEach((F,U)=>d[U]=U===T?1:0),v.style.cursor=T>=0?"pointer":"default",T>=0&&(M(.5),ll.blip()))},_=()=>{m=0,c.set(0,0)};return v.addEventListener("click",C),window.addEventListener("mousemove",y),document.addEventListener("mouseleave",_),window.addEventListener("blur",_),{cleanup:()=>{v.removeEventListener("click",C),window.removeEventListener("mousemove",y),document.removeEventListener("mouseleave",_),window.removeEventListener("blur",_)},update:()=>{for(let T=0;T<wn.length;T++)l[T]+=(d[T]-l[T])*.1,Math.abs(l[T]-d[T])<.01&&(l[T]=d[T]);const R=n.uniforms;s||R.u_mouse.value.lerp(c,.05),R.u_glitch.value*=.9,R.u_presence.value+=(m-R.u_presence.value)*.08;const b=s?0:Math.min(c.distanceTo(p)*12,1);return R.u_speed.value+=(b-R.u_speed.value)*(b>R.u_speed.value?.3:.05),p.copy(c),l}}}const Oc=()=>{const u=window.innerWidth/window.innerHeight,e=16/9;let n,s;return u>e?(s=window.innerHeight,n=s*e):(n=window.innerWidth,s=n/e),{width:n,height:s}},Gp=u=>{const{width:e,height:n}=Oc();u.style.position="absolute",u.style.left="50%",u.style.top="50%",u.style.transform="translate(-50%, -50%)",u.style.width=`${e}px`,u.style.height=`${n}px`},DM=900,Hp=u=>{const e=window.devicePixelRatio||1,n=Math.max(1,Math.round(u*e/DM));return e/n},IM=6,NM=()=>{const u=er.useRef(null),[e,n]=er.useState(!1);return er.useEffect(()=>{if(!u.current)return;const s=u.current,o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=new hl({antialias:!0,alpha:!0}),{width:d,height:c}=Oc();l.setPixelRatio(Hp(c)),l.setSize(d,c),s.appendChild(l.domElement);const p=document.createElement("video");p.src="/BG.mp4",p.autoplay=!0,p.loop=!0,p.muted=!0,p.playsInline=!0,p.crossOrigin="anonymous",p.preload="auto";const m=()=>{p.play().catch(N=>console.warn("Video playback failed:",N))};let v=!1;p.oncanplaythrough=()=>{v=!0,m()},p.onerror=()=>console.warn("Background video failed to load");const x=()=>v?1:!p.duration||!p.buffered.length?0:p.buffered.end(p.buffered.length-1)/p.duration,g=new vM(p);g.minFilter=an,g.magFilter=an,g.generateMipmaps=!1;const M=new vm,C=new Hc(-1,1,1,-1,0,1),y=new LM,_=_M(g,y),A=_.material,R=()=>l.getDrawingBufferSize(A.uniforms.u_resolution.value);R(),M.add(_);const b=PM(l,y,A,o);Gp(l.domElement);const T=()=>{const{width:N,height:B}=Oc();l.setPixelRatio(Hp(B)),l.setSize(N,B),R(),Gp(l.domElement)};window.addEventListener("resize",T);const F=new xm;let U=0,X=y.phase;const E=()=>{const N=F.getElapsedTime(),B=A.uniforms;B.u_time.value=N,B.u_power.value=o?1:Math.min(N/.5,1),B.u_videoFade.value=y.lockedAt===null?0:o?1:Math.min((N-y.lockedAt)/.6,1),v&&p.paused&&m();const se=b.update(),ie=N>IM;y.update(N,ie?1:x(),v||ie,se,o),y.phase!==X&&(X=y.phase,o||(B.u_glitch.value=.4),ll.blip(220,.25,.06)),l.render(M,C),U=requestAnimationFrame(E)};return E(),()=>{cancelAnimationFrame(U),window.removeEventListener("resize",T),s.removeChild(l.domElement),p.pause(),p.removeAttribute("src"),p.load(),g.dispose(),y.texture.dispose(),A.dispose(),_.geometry.dispose(),l.dispose(),b.cleanup()}},[]),Mn.jsxs(Mn.Fragment,{children:[Mn.jsx("div",{ref:u}),Mn.jsxs("button",{className:"sound-toggle",onClick:()=>n(ll.toggle()),"aria-pressed":e,children:["[ sound: ",e?"on":"off"," ]"]})]})},kM=()=>{const u=er.useRef(null);return er.useEffect(()=>{if(!u.current)return;const e=window.innerWidth/window.innerHeight,n=16/9;let s,o;e>n?(o=window.innerHeight,s=o*n):(s=window.innerWidth,o=s/n);const l=s*2.5,d=o*2.5,c=new hl({antialias:!0,alpha:!0});c.setSize(l,d),u.current.appendChild(c.domElement);const p=c.domElement;p.style.cssText=`
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      width: ${l}px;
      height: ${d}px;
    `;const m=new vm,v=new Hc(-1,1,1,-1,0,1),x=document.createElement("canvas"),g=x.getContext("2d");x.width=1920,x.height=1080;const M=new _m(x);M.minFilter=Ft,M.magFilter=Ft,M.generateMipmaps=!1;const C=()=>{g.clearRect(0,0,x.width,x.height),g.font="bold 80px 'Courier New', monospace";const N=Math.max(...Mo.map(k=>g.measureText(k).width)),B=Math.min(80,Math.floor(80*680/N));g.font=`bold ${B}px 'Courier New', monospace`,g.fillStyle="white",g.textAlign="center",g.textBaseline="middle";const se=30,ie=x.width/2,j=Mo;let W=x.height/2-200;j.forEach((k,D)=>{g.fillText(k,ie,W+D*B*1.25)}),W+=150+se,g.beginPath();const J=Math.max(...Mo.map(k=>g.measureText(k).width))/2;g.moveTo(ie-J,W),g.lineTo(ie+J,W),g.strokeStyle="rgba(255, 255, 255, 0.6)",g.lineWidth=4,g.stroke(),W+=se+20,g.font="bold 70px 'Courier New', monospace",g.strokeStyle="rgba(255, 255, 255, 0.6)",g.lineWidth=3;const ue=30,de=110,G=10,ee=(k,D)=>{const ce=g.measureText(k).width+ue*2,H=ie-ce/2;return g.save(),g.fillStyle="rgba(100, 100, 120, 0.8)",g.beginPath(),g.roundRect(H,D,ce,de,G),g.stroke(),g.restore(),g.fillText(k,ie,D+de/2),{x:H,y:D,width:ce,height:de}},Y=wn.map((k,D)=>ee(k.text,W+D*(de+se)));return M.needsUpdate=!0,Y},y=C(),_=N=>{const B=p.getBoundingClientRect(),se=x.width/B.width,ie=x.height/B.height,j=(N.clientX-B.left)*se,W=(N.clientY-B.top)*ie;y.forEach((J,ue)=>{j>=J.x&&j<=J.x+J.width&&W>=J.y&&W<=J.y+J.height&&(window.location.href=wn[ue].url)})};p.addEventListener("click",_);const A=new Ai({uniforms:{u_texture:{value:null},u_combinedTexture:{value:M},u_aspect:{value:l/d},u_distortionAmount:{value:.5},u_time:{value:0},u_resolution:{value:new ot(l,d)},u_bloom:{value:.8},u_brightnessFlicker:{value:.04},u_power:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,fragmentShader:`
        precision highp float;
        varying vec2 vUv;

        uniform sampler2D u_texture;
        uniform sampler2D u_combinedTexture;
        uniform float u_aspect;
        uniform float u_distortionAmount;
        uniform float u_time;
        uniform vec2 u_resolution;
        uniform float u_bloom;
        uniform float u_brightnessFlicker;
        uniform float u_power;

        ${ym}

        // Calculate distance to rounded rectangle
        float roundedRectDistance(vec2 pt, vec2 size, float radius) {
          vec2 halfSize = size * 0.5;
          vec2 d = abs(pt) - halfSize + vec2(radius);
          return length(max(d, 0.0)) - radius;
        }

        // Simple 2D noise function for glitch effects
        float noise2d(vec2 uv) {
          return fract(sin(dot(uv.xy, vec2(12.9898,78.233))) * 43758.5453);
        }

        // Chromatic aberration effect (color channel separation)
        vec3 chromaticAberration(sampler2D tex, vec2 uv, float amount) {
          vec2 center = vec2(0.5);
          vec2 dir = uv - center;
          float dist = length(dir);
          vec2 offset = normalize(dir) * amount * dist;

          // Sample red, green, blue channels with slight offsets
          float r = texture2D(tex, uv + offset).r;
          float g = texture2D(tex, uv).g;
          float b = texture2D(tex, uv - offset).b;
          return vec3(r, g, b);
        }

        void main() {
          // Convert UV coordinates to screen space centered at origin
          vec2 uv = vUv * 2.0 - 1.0;
          uv.x *= u_aspect;

          // Apply barrel distortion for CRT effect
          float r = length(uv);
          float distortedR = r + u_distortionAmount * pow(r, 3.0);
          vec2 distortedUV = uv * (distortedR / r);

          // Clip to rounded rectangle screen shape
          float dist = roundedRectDistance(distortedUV, vec2(u_aspect * 2.0, 2.0), 0.12);
          if (dist > 0.0) discard;

          // Convert back to texture coordinates
          vec2 finalUV = distortedUV;
          finalUV.x /= u_aspect;
          finalUV = finalUV * 0.5 + 0.5;

          // Discard pixels outside texture bounds
          if (finalUV.x < 0.0 || finalUV.x > 1.0 || finalUV.y < 0.0 || finalUV.y > 1.0) discard;

          // Add subtle glitch offset using noise
          float glitchXOffset = (noise2d(vec2(finalUV.y * 100.0, u_time * 35.0)) - 0.5) * 0.002;
          float glitchYOffset = (noise2d(vec2(finalUV.x * 100.0 + 1000.0, u_time * 25.0)) - 0.5) * 0.002;
          vec2 glitchUV = finalUV + vec2(glitchXOffset, glitchYOffset);

          // Sample the UI texture
          vec4 textSample = texture2D(u_combinedTexture, glitchUV);

          // Apply chromatic aberration
          float caAmount = 0.003;
          vec3 processedColor = chromaticAberration(u_combinedTexture, glitchUV, caAmount);

          // Add bloom effect by sampling surrounding pixels
          vec3 bloom = vec3(0.0);
          float bloomRadius = 0.005;
          for(int i = 0; i < 8; i++) {
            float angle = float(i) * 0.785398; // 45 degree increments
            vec2 offset = vec2(cos(angle), sin(angle)) * bloomRadius;
            bloom += chromaticAberration(u_combinedTexture, glitchUV + offset, caAmount) * 0.125;
          }
          processedColor = mix(processedColor, bloom, u_bloom * 0.3);

          // Calculate alpha based on luminance for text rendering
          float lum = dot(textSample.rgb, vec3(0.299, 0.587, 0.114));
          float alpha = smoothstep(0.15, 0.65, lum);

          // Add glow effect around text
          float glow = 0.0;
          float glowRadius = 0.02;
          glow += dot(texture2D(u_combinedTexture, glitchUV + vec2(glowRadius, 0.0)).rgb, vec3(0.299, 0.587, 0.114)) * 0.25;
          glow += dot(texture2D(u_combinedTexture, glitchUV - vec2(glowRadius, 0.0)).rgb, vec3(0.299, 0.587, 0.114)) * 0.25;
          glow += dot(texture2D(u_combinedTexture, glitchUV + vec2(0.0, glowRadius)).rgb, vec3(0.299, 0.587, 0.114)) * 0.25;
          glow += dot(texture2D(u_combinedTexture, glitchUV - vec2(0.0, glowRadius)).rgb, vec3(0.299, 0.587, 0.114)) * 0.25;

          // Mix text color with glow effect
          vec3 textColor = mix(vec3(1.0), vec3(0.6, 0.8, 1.0), glow);
          vec3 finalColor = mix(processedColor, textColor, alpha);

          // Add scanline flicker effect
          float flicker = 0.95 + 0.1 * sin(u_time * 20.0 + finalUV.y * 50.0);
          finalColor *= flicker;

          // Add overall brightness flickering
          finalColor *= (1.0 - u_brightnessFlicker + u_brightnessFlicker * sin(u_time * 100.0));

          finalColor = crtPost(finalColor, finalUV, u_resolution, u_time, u_power);

          gl_FragColor = vec4(finalColor, 1.0);
        }
      `,transparent:!0}),R=new Ro(2,2),b=new ci(R,A);m.add(b);const T=()=>{const N=window.innerWidth/window.innerHeight,B=16/9;let se,ie;N>B?(ie=window.innerHeight,se=ie*B):(se=window.innerWidth,ie=se/B);const j=se*2.5,W=ie*2.5;c.setSize(j,W),A.uniforms.u_aspect.value=j/W,A.uniforms.u_resolution.value.set(j,W),C(),p.style.width=`${j}px`,p.style.height=`${W}px`};window.addEventListener("resize",T);const F=new xm,U=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let X=0;const E=()=>{X=requestAnimationFrame(E);const N=F.getElapsedTime();A.uniforms.u_time.value=N,A.uniforms.u_power.value=U?1:Math.min(N/.7,1),c.render(m,v)};return E(),()=>{cancelAnimationFrame(X),p.removeEventListener("click",_),window.removeEventListener("resize",T),u.current&&u.current.removeChild(c.domElement),c.dispose()}},[]),Mn.jsx("div",{ref:u})},FM=()=>{const[u,e]=er.useState(!1);return er.useEffect(()=>{const n=()=>{e(window.innerWidth<768)};return n(),window.addEventListener("resize",n),()=>{window.removeEventListener("resize",n)}},[]),Mn.jsxs(Mn.Fragment,{children:[Mn.jsx("h1",{className:"sr-only",children:Mo.join(" ")}),Mn.jsx("nav",{className:"sr-links","aria-label":"Projects",children:wn.map(n=>Mn.jsx("a",{href:n.url,target:"_blank",rel:"noopener noreferrer",children:n.text},n.url))}),u?Mn.jsx(kM,{}):Mn.jsx(NM,{})]})},Wp=document.getElementById("root");Wp&&d0.createRoot(Wp).render(Mn.jsx(s0.StrictMode,{children:Mn.jsx(FM,{})}));
