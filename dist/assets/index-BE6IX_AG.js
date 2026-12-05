(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();function qp(u){return u&&u.__esModule&&Object.prototype.hasOwnProperty.call(u,"default")?u.default:u}var Yu={exports:{}},co={},$u={exports:{}},Qe={};var gh;function t0(){if(gh)return Qe;gh=1;var u=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),d=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),x=Symbol.iterator;function _(F){return F===null||typeof F!="object"?null:(F=x&&F[x]||F["@@iterator"],typeof F=="function"?F:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,y={};function v(F,D,te){this.props=F,this.context=D,this.refs=y,this.updater=te||M}v.prototype.isReactComponent={},v.prototype.setState=function(F,D){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,D,"setState")},v.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function b(){}b.prototype=v.prototype;function N(F,D,te){this.props=F,this.context=D,this.refs=y,this.updater=te||M}var E=N.prototype=new b;E.constructor=N,C(E,v.prototype),E.isPureReactComponent=!0;var A=Array.isArray,I=Object.prototype.hasOwnProperty,U={current:null},G={key:!0,ref:!0,__self:!0,__source:!0};function T(F,D,te){var ce,W={},ve=null,xe=null;if(D!=null)for(ce in D.ref!==void 0&&(xe=D.ref),D.key!==void 0&&(ve=""+D.key),D)I.call(D,ce)&&!G.hasOwnProperty(ce)&&(W[ce]=D[ce]);var _e=arguments.length-2;if(_e===1)W.children=te;else if(1<_e){for(var Se=Array(_e),Re=0;Re<_e;Re++)Se[Re]=arguments[Re+2];W.children=Se}if(F&&F.defaultProps)for(ce in _e=F.defaultProps,_e)W[ce]===void 0&&(W[ce]=_e[ce]);return{$$typeof:u,type:F,key:ve,ref:xe,props:W,_owner:U.current}}function k(F,D){return{$$typeof:u,type:F.type,key:D,ref:F.ref,props:F.props,_owner:F._owner}}function H(F){return typeof F=="object"&&F!==null&&F.$$typeof===u}function oe(F){var D={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(te){return D[te]})}var le=/\/+/g;function $(F,D){return typeof F=="object"&&F!==null&&F.key!=null?oe(""+F.key):D.toString(36)}function X(F,D,te,ce,W){var ve=typeof F;(ve==="undefined"||ve==="boolean")&&(F=null);var xe=!1;if(F===null)xe=!0;else switch(ve){case"string":case"number":xe=!0;break;case"object":switch(F.$$typeof){case u:case e:xe=!0}}if(xe)return xe=F,W=W(xe),F=ce===""?"."+$(xe,0):ce,A(W)?(te="",F!=null&&(te=F.replace(le,"$&/")+"/"),X(W,D,te,"",function(Re){return Re})):W!=null&&(H(W)&&(W=k(W,te+(!W.key||xe&&xe.key===W.key?"":(""+W.key).replace(le,"$&/")+"/")+F)),D.push(W)),1;if(xe=0,ce=ce===""?".":ce+":",A(F))for(var _e=0;_e<F.length;_e++){ve=F[_e];var Se=ce+$(ve,_e);xe+=X(ve,D,te,Se,W)}else if(Se=_(F),typeof Se=="function")for(F=Se.call(F),_e=0;!(ve=F.next()).done;)ve=ve.value,Se=ce+$(ve,_e++),xe+=X(ve,D,te,Se,W);else if(ve==="object")throw D=String(F),Error("Objects are not valid as a React child (found: "+(D==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":D)+"). If you meant to render a collection of children, use an array instead.");return xe}function ne(F,D,te){if(F==null)return F;var ce=[],W=0;return X(F,ce,"","",function(ve){return D.call(te,ve,W++)}),ce}function de(F){if(F._status===-1){var D=F._result;D=D(),D.then(function(te){(F._status===0||F._status===-1)&&(F._status=1,F._result=te)},function(te){(F._status===0||F._status===-1)&&(F._status=2,F._result=te)}),F._status===-1&&(F._status=0,F._result=D)}if(F._status===1)return F._result.default;throw F._result}var ie={current:null},B={transition:null},J={ReactCurrentDispatcher:ie,ReactCurrentBatchConfig:B,ReactCurrentOwner:U};function j(){throw Error("act(...) is not supported in production builds of React.")}return Qe.Children={map:ne,forEach:function(F,D,te){ne(F,function(){D.apply(this,arguments)},te)},count:function(F){var D=0;return ne(F,function(){D++}),D},toArray:function(F){return ne(F,function(D){return D})||[]},only:function(F){if(!H(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},Qe.Component=v,Qe.Fragment=n,Qe.Profiler=o,Qe.PureComponent=N,Qe.StrictMode=s,Qe.Suspense=p,Qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=J,Qe.act=j,Qe.cloneElement=function(F,D,te){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var ce=C({},F.props),W=F.key,ve=F.ref,xe=F._owner;if(D!=null){if(D.ref!==void 0&&(ve=D.ref,xe=U.current),D.key!==void 0&&(W=""+D.key),F.type&&F.type.defaultProps)var _e=F.type.defaultProps;for(Se in D)I.call(D,Se)&&!G.hasOwnProperty(Se)&&(ce[Se]=D[Se]===void 0&&_e!==void 0?_e[Se]:D[Se])}var Se=arguments.length-2;if(Se===1)ce.children=te;else if(1<Se){_e=Array(Se);for(var Re=0;Re<Se;Re++)_e[Re]=arguments[Re+2];ce.children=_e}return{$$typeof:u,type:F.type,key:W,ref:ve,props:ce,_owner:xe}},Qe.createContext=function(F){return F={$$typeof:d,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:l,_context:F},F.Consumer=F},Qe.createElement=T,Qe.createFactory=function(F){var D=T.bind(null,F);return D.type=F,D},Qe.createRef=function(){return{current:null}},Qe.forwardRef=function(F){return{$$typeof:c,render:F}},Qe.isValidElement=H,Qe.lazy=function(F){return{$$typeof:g,_payload:{_status:-1,_result:F},_init:de}},Qe.memo=function(F,D){return{$$typeof:m,type:F,compare:D===void 0?null:D}},Qe.startTransition=function(F){var D=B.transition;B.transition={};try{F()}finally{B.transition=D}},Qe.unstable_act=j,Qe.useCallback=function(F,D){return ie.current.useCallback(F,D)},Qe.useContext=function(F){return ie.current.useContext(F)},Qe.useDebugValue=function(){},Qe.useDeferredValue=function(F){return ie.current.useDeferredValue(F)},Qe.useEffect=function(F,D){return ie.current.useEffect(F,D)},Qe.useId=function(){return ie.current.useId()},Qe.useImperativeHandle=function(F,D,te){return ie.current.useImperativeHandle(F,D,te)},Qe.useInsertionEffect=function(F,D){return ie.current.useInsertionEffect(F,D)},Qe.useLayoutEffect=function(F,D){return ie.current.useLayoutEffect(F,D)},Qe.useMemo=function(F,D){return ie.current.useMemo(F,D)},Qe.useReducer=function(F,D,te){return ie.current.useReducer(F,D,te)},Qe.useRef=function(F){return ie.current.useRef(F)},Qe.useState=function(F){return ie.current.useState(F)},Qe.useSyncExternalStore=function(F,D,te){return ie.current.useSyncExternalStore(F,D,te)},Qe.useTransition=function(){return ie.current.useTransition()},Qe.version="18.3.1",Qe}var vh;function Vc(){return vh||(vh=1,$u.exports=t0()),$u.exports}var _h;function n0(){if(_h)return co;_h=1;var u=Vc(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function d(c,p,m){var g,x={},_=null,M=null;m!==void 0&&(_=""+m),p.key!==void 0&&(_=""+p.key),p.ref!==void 0&&(M=p.ref);for(g in p)s.call(p,g)&&!l.hasOwnProperty(g)&&(x[g]=p[g]);if(c&&c.defaultProps)for(g in p=c.defaultProps,p)x[g]===void 0&&(x[g]=p[g]);return{$$typeof:e,type:c,key:_,ref:M,props:x,_owner:o.current}}return co.Fragment=n,co.jsx=d,co.jsxs=d,co}var xh;function i0(){return xh||(xh=1,Yu.exports=n0()),Yu.exports}var Gn=i0(),nl=Vc();const r0=qp(nl);var Fa={},Zu={exports:{}},Mn={},Ku={exports:{}},Qu={};var yh;function s0(){return yh||(yh=1,function(u){function e(B,J){var j=B.length;B.push(J);e:for(;0<j;){var F=j-1>>>1,D=B[F];if(0<o(D,J))B[F]=J,B[j]=D,j=F;else break e}}function n(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var J=B[0],j=B.pop();if(j!==J){B[0]=j;e:for(var F=0,D=B.length,te=D>>>1;F<te;){var ce=2*(F+1)-1,W=B[ce],ve=ce+1,xe=B[ve];if(0>o(W,j))ve<D&&0>o(xe,W)?(B[F]=xe,B[ve]=j,F=ve):(B[F]=W,B[ce]=j,F=ce);else if(ve<D&&0>o(xe,j))B[F]=xe,B[ve]=j,F=ve;else break e}}return J}function o(B,J){var j=B.sortIndex-J.sortIndex;return j!==0?j:B.id-J.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;u.unstable_now=function(){return l.now()}}else{var d=Date,c=d.now();u.unstable_now=function(){return d.now()-c}}var p=[],m=[],g=1,x=null,_=3,M=!1,C=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,b=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function E(B){for(var J=n(m);J!==null;){if(J.callback===null)s(m);else if(J.startTime<=B)s(m),J.sortIndex=J.expirationTime,e(p,J);else break;J=n(m)}}function A(B){if(y=!1,E(B),!C)if(n(p)!==null)C=!0,de(I);else{var J=n(m);J!==null&&ie(A,J.startTime-B)}}function I(B,J){C=!1,y&&(y=!1,b(T),T=-1),M=!0;var j=_;try{for(E(J),x=n(p);x!==null&&(!(x.expirationTime>J)||B&&!oe());){var F=x.callback;if(typeof F=="function"){x.callback=null,_=x.priorityLevel;var D=F(x.expirationTime<=J);J=u.unstable_now(),typeof D=="function"?x.callback=D:x===n(p)&&s(p),E(J)}else s(p);x=n(p)}if(x!==null)var te=!0;else{var ce=n(m);ce!==null&&ie(A,ce.startTime-J),te=!1}return te}finally{x=null,_=j,M=!1}}var U=!1,G=null,T=-1,k=5,H=-1;function oe(){return!(u.unstable_now()-H<k)}function le(){if(G!==null){var B=u.unstable_now();H=B;var J=!0;try{J=G(!0,B)}finally{J?$():(U=!1,G=null)}}else U=!1}var $;if(typeof N=="function")$=function(){N(le)};else if(typeof MessageChannel<"u"){var X=new MessageChannel,ne=X.port2;X.port1.onmessage=le,$=function(){ne.postMessage(null)}}else $=function(){v(le,0)};function de(B){G=B,U||(U=!0,$())}function ie(B,J){T=v(function(){B(u.unstable_now())},J)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function(B){B.callback=null},u.unstable_continueExecution=function(){C||M||(C=!0,de(I))},u.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):k=0<B?Math.floor(1e3/B):5},u.unstable_getCurrentPriorityLevel=function(){return _},u.unstable_getFirstCallbackNode=function(){return n(p)},u.unstable_next=function(B){switch(_){case 1:case 2:case 3:var J=3;break;default:J=_}var j=_;_=J;try{return B()}finally{_=j}},u.unstable_pauseExecution=function(){},u.unstable_requestPaint=function(){},u.unstable_runWithPriority=function(B,J){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var j=_;_=B;try{return J()}finally{_=j}},u.unstable_scheduleCallback=function(B,J,j){var F=u.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?F+j:F):j=F,B){case 1:var D=-1;break;case 2:D=250;break;case 5:D=1073741823;break;case 4:D=1e4;break;default:D=5e3}return D=j+D,B={id:g++,callback:J,priorityLevel:B,startTime:j,expirationTime:D,sortIndex:-1},j>F?(B.sortIndex=j,e(m,B),n(p)===null&&B===n(m)&&(y?(b(T),T=-1):y=!0,ie(A,j-F))):(B.sortIndex=D,e(p,B),C||M||(C=!0,de(I))),B},u.unstable_shouldYield=oe,u.unstable_wrapCallback=function(B){var J=_;return function(){var j=_;_=J;try{return B.apply(this,arguments)}finally{_=j}}}}(Qu)),Qu}var Sh;function o0(){return Sh||(Sh=1,Ku.exports=s0()),Ku.exports}var Mh;function a0(){if(Mh)return Mn;Mh=1;var u=Vc(),e=o0();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,r=1;r<arguments.length;r++)i+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(t,i){d(t,i),d(t+"Capture",i)}function d(t,i){for(o[t]=i,t=0;t<i.length;t++)s.add(i[t])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},x={};function _(t){return p.call(x,t)?!0:p.call(g,t)?!1:m.test(t)?x[t]=!0:(g[t]=!0,!1)}function M(t,i,r,a){if(r!==null&&r.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return a?!1:r!==null?!r.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function C(t,i,r,a){if(i===null||typeof i>"u"||M(t,i,r,a))return!0;if(a)return!1;if(r!==null)switch(r.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function y(t,i,r,a,f,h,S){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=a,this.attributeNamespace=f,this.mustUseProperty=r,this.propertyName=t,this.type=i,this.sanitizeURL=h,this.removeEmptyString=S}var v={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){v[t]=new y(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];v[i]=new y(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){v[t]=new y(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){v[t]=new y(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){v[t]=new y(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){v[t]=new y(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){v[t]=new y(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){v[t]=new y(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){v[t]=new y(t,5,!1,t.toLowerCase(),null,!1,!1)});var b=/[\-:]([a-z])/g;function N(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(b,N);v[i]=new y(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(b,N);v[i]=new y(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(b,N);v[i]=new y(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){v[t]=new y(t,1,!1,t.toLowerCase(),null,!1,!1)}),v.xlinkHref=new y("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){v[t]=new y(t,1,!1,t.toLowerCase(),null,!0,!0)});function E(t,i,r,a){var f=v.hasOwnProperty(i)?v[i]:null;(f!==null?f.type!==0:a||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(C(i,r,f,a)&&(r=null),a||f===null?_(i)&&(r===null?t.removeAttribute(i):t.setAttribute(i,""+r)):f.mustUseProperty?t[f.propertyName]=r===null?f.type===3?!1:"":r:(i=f.attributeName,a=f.attributeNamespace,r===null?t.removeAttribute(i):(f=f.type,r=f===3||f===4&&r===!0?"":""+r,a?t.setAttributeNS(a,i,r):t.setAttribute(i,r))))}var A=u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,I=Symbol.for("react.element"),U=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),T=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler"),H=Symbol.for("react.provider"),oe=Symbol.for("react.context"),le=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),X=Symbol.for("react.suspense_list"),ne=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),ie=Symbol.for("react.offscreen"),B=Symbol.iterator;function J(t){return t===null||typeof t!="object"?null:(t=B&&t[B]||t["@@iterator"],typeof t=="function"?t:null)}var j=Object.assign,F;function D(t){if(F===void 0)try{throw Error()}catch(r){var i=r.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+t}var te=!1;function ce(t,i){if(!t||te)return"";te=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(Q){var a=Q}Reflect.construct(t,[],i)}else{try{i.call()}catch(Q){a=Q}t.call(i.prototype)}else{try{throw Error()}catch(Q){a=Q}t()}}catch(Q){if(Q&&a&&typeof Q.stack=="string"){for(var f=Q.stack.split(`
`),h=a.stack.split(`
`),S=f.length-1,P=h.length-1;1<=S&&0<=P&&f[S]!==h[P];)P--;for(;1<=S&&0<=P;S--,P--)if(f[S]!==h[P]){if(S!==1||P!==1)do if(S--,P--,0>P||f[S]!==h[P]){var z=`
`+f[S].replace(" at new "," at ");return t.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",t.displayName)),z}while(1<=S&&0<=P);break}}}finally{te=!1,Error.prepareStackTrace=r}return(t=t?t.displayName||t.name:"")?D(t):""}function W(t){switch(t.tag){case 5:return D(t.type);case 16:return D("Lazy");case 13:return D("Suspense");case 19:return D("SuspenseList");case 0:case 2:case 15:return t=ce(t.type,!1),t;case 11:return t=ce(t.type.render,!1),t;case 1:return t=ce(t.type,!0),t;default:return""}}function ve(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case U:return"Portal";case k:return"Profiler";case T:return"StrictMode";case $:return"Suspense";case X:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case oe:return(t.displayName||"Context")+".Consumer";case H:return(t._context.displayName||"Context")+".Provider";case le:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ne:return i=t.displayName||null,i!==null?i:ve(t.type)||"Memo";case de:i=t._payload,t=t._init;try{return ve(t(i))}catch{}}return null}function xe(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ve(i);case 8:return i===T?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function _e(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Se(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Re(t){var i=Se(t)?"checked":"value",r=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),a=""+t[i];if(!t.hasOwnProperty(i)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var f=r.get,h=r.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return f.call(this)},set:function(S){a=""+S,h.call(this,S)}}),Object.defineProperty(t,i,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function Ye(t){t._valueTracker||(t._valueTracker=Re(t))}function Ze(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var r=i.getValue(),a="";return t&&(a=Se(t)?t.checked?"true":"false":t.value),t=a,t!==r?(i.setValue(t),!0):!1}function et(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Dt(t,i){var r=i.checked;return j({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??t._wrapperState.initialChecked})}function gn(t,i){var r=i.defaultValue==null?"":i.defaultValue,a=i.checked!=null?i.checked:i.defaultChecked;r=_e(i.value!=null?i.value:r),t._wrapperState={initialChecked:a,initialValue:r,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Xt(t,i){i=i.checked,i!=null&&E(t,"checked",i,!1)}function It(t,i){Xt(t,i);var r=_e(i.value),a=i.type;if(r!=null)a==="number"?(r===0&&t.value===""||t.value!=r)&&(t.value=""+r):t.value!==""+r&&(t.value=""+r);else if(a==="submit"||a==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?ut(t,i.type,r):i.hasOwnProperty("defaultValue")&&ut(t,i.type,_e(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function dt(t,i,r){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var a=i.type;if(!(a!=="submit"&&a!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,r||i===t.value||(t.value=i),t.defaultValue=i}r=t.name,r!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,r!==""&&(t.name=r)}function ut(t,i,r){(i!=="number"||et(t.ownerDocument)!==t)&&(r==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+r&&(t.defaultValue=""+r))}var Kt=Array.isArray;function Ut(t,i,r,a){if(t=t.options,i){i={};for(var f=0;f<r.length;f++)i["$"+r[f]]=!0;for(r=0;r<t.length;r++)f=i.hasOwnProperty("$"+t[r].value),t[r].selected!==f&&(t[r].selected=f),f&&a&&(t[r].defaultSelected=!0)}else{for(r=""+_e(r),i=null,f=0;f<t.length;f++){if(t[f].value===r){t[f].selected=!0,a&&(t[f].defaultSelected=!0);return}i!==null||t[f].disabled||(i=t[f])}i!==null&&(i.selected=!0)}}function R(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return j({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function w(t,i){var r=i.value;if(r==null){if(r=i.children,i=i.defaultValue,r!=null){if(i!=null)throw Error(n(92));if(Kt(r)){if(1<r.length)throw Error(n(93));r=r[0]}i=r}i==null&&(i=""),r=i}t._wrapperState={initialValue:_e(r)}}function ae(t,i){var r=_e(i.value),a=_e(i.defaultValue);r!=null&&(r=""+r,r!==t.value&&(t.value=r),i.defaultValue==null&&t.defaultValue!==r&&(t.defaultValue=r)),a!=null&&(t.defaultValue=""+a)}function Me(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function we(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ce(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?we(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var ke,Ae=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,r,a,f){MSApp.execUnsafeLocalFunction(function(){return t(i,r,a,f)})}:t}(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(ke=ke||document.createElement("div"),ke.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=ke.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function fe(t,i){if(i){var r=t.firstChild;if(r&&r===t.lastChild&&r.nodeType===3){r.nodeValue=i;return}}t.textContent=i}var Oe={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ne=["Webkit","ms","Moz","O"];Object.keys(Oe).forEach(function(t){Ne.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),Oe[i]=Oe[t]})});function He(t,i,r){return i==null||typeof i=="boolean"||i===""?"":r||typeof i!="number"||i===0||Oe.hasOwnProperty(t)&&Oe[t]?(""+i).trim():i+"px"}function Ve(t,i){t=t.style;for(var r in i)if(i.hasOwnProperty(r)){var a=r.indexOf("--")===0,f=He(r,i[r],a);r==="float"&&(r="cssFloat"),a?t.setProperty(r,f):t[r]=f}}var Ue=j({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function tt(t,i){if(i){if(Ue[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function ct(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wt=null;function V(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var se=null,me=null,Te=null;function De(t){if(t=$s(t)){if(typeof se!="function")throw Error(n(280));var i=t.stateNode;i&&(i=Zo(i),se(t.stateNode,t.type,i))}}function lt(t){me?Te?Te.push(t):Te=[t]:me=t}function bt(){if(me){var t=me,i=Te;if(Te=me=null,De(t),i)for(t=0;t<i.length;t++)De(i[t])}}function Ot(t,i){return t(i)}function wn(){}var ht=!1;function ln(t,i,r){if(ht)return t(i,r);ht=!0;try{return Ot(t,i,r)}finally{ht=!1,(me!==null||Te!==null)&&(wn(),bt())}}function Qt(t,i){var r=t.stateNode;if(r===null)return null;var a=Zo(r);if(a===null)return null;r=a[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(r&&typeof r!="function")throw Error(n(231,i,typeof r));return r}var bs=!1;if(c)try{var nr={};Object.defineProperty(nr,"passive",{get:function(){bs=!0}}),window.addEventListener("test",nr,nr),window.removeEventListener("test",nr,nr)}catch{bs=!1}function hl(t,i,r,a,f,h,S,P,z){var Q=Array.prototype.slice.call(arguments,3);try{i.apply(r,Q)}catch(pe){this.onError(pe)}}var L=!1,K=null,re=!1,Y=null,ue={onError:function(t){L=!0,K=t}};function Be(t,i,r,a,f,h,S,P,z){L=!1,K=null,hl.apply(ue,arguments)}function qe(t,i,r,a,f,h,S,P,z){if(Be.apply(this,arguments),L){if(L){var Q=K;L=!1,K=null}else throw Error(n(198));re||(re=!0,Y=Q)}}function je(t){var i=t,r=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(r=i.return),t=i.return;while(t)}return i.tag===3?r:null}function $e(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function it(t){if(je(t)!==t)throw Error(n(188))}function nt(t){var i=t.alternate;if(!i){if(i=je(t),i===null)throw Error(n(188));return i!==t?null:t}for(var r=t,a=i;;){var f=r.return;if(f===null)break;var h=f.alternate;if(h===null){if(a=f.return,a!==null){r=a;continue}break}if(f.child===h.child){for(h=f.child;h;){if(h===r)return it(f),t;if(h===a)return it(f),i;h=h.sibling}throw Error(n(188))}if(r.return!==a.return)r=f,a=h;else{for(var S=!1,P=f.child;P;){if(P===r){S=!0,r=f,a=h;break}if(P===a){S=!0,a=f,r=h;break}P=P.sibling}if(!S){for(P=h.child;P;){if(P===r){S=!0,r=h,a=f;break}if(P===a){S=!0,a=h,r=f;break}P=P.sibling}if(!S)throw Error(n(189))}}if(r.alternate!==a)throw Error(n(190))}if(r.tag!==3)throw Error(n(188));return r.stateNode.current===r?t:i}function Je(t){return t=nt(t),t!==null?yt(t):null}function yt(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=yt(t);if(i!==null)return i;t=t.sibling}return null}var Jt=e.unstable_scheduleCallback,Nn=e.unstable_cancelCallback,fi=e.unstable_shouldYield,Et=e.unstable_requestPaint,ze=e.unstable_now,As=e.unstable_getCurrentPriorityLevel,Tt=e.unstable_ImmediatePriority,ni=e.unstable_UserBlockingPriority,ir=e.unstable_NormalPriority,rr=e.unstable_LowPriority,Ir=e.unstable_IdlePriority,Lt=null,Bt=null;function Ls(t){if(Bt&&typeof Bt.onCommitFiberRoot=="function")try{Bt.onCommitFiberRoot(Lt,t,void 0,(t.current.flags&128)===128)}catch{}}var pt=Math.clz32?Math.clz32:Po,Rs=Math.log,pl=Math.LN2;function Po(t){return t>>>=0,t===0?32:31-(Rs(t)/pl|0)|0}var Do=64,Io=4194304;function Ps(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function No(t,i){var r=t.pendingLanes;if(r===0)return 0;var a=0,f=t.suspendedLanes,h=t.pingedLanes,S=r&268435455;if(S!==0){var P=S&~f;P!==0?a=Ps(P):(h&=S,h!==0&&(a=Ps(h)))}else S=r&~f,S!==0?a=Ps(S):h!==0&&(a=Ps(h));if(a===0)return 0;if(i!==0&&i!==a&&(i&f)===0&&(f=a&-a,h=i&-i,f>=h||f===16&&(h&4194240)!==0))return i;if((a&4)!==0&&(a|=r&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=a;0<i;)r=31-pt(i),f=1<<r,a|=t[r],i&=~f;return a}function ym(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sm(t,i){for(var r=t.suspendedLanes,a=t.pingedLanes,f=t.expirationTimes,h=t.pendingLanes;0<h;){var S=31-pt(h),P=1<<S,z=f[S];z===-1?((P&r)===0||(P&a)!==0)&&(f[S]=ym(P,i)):z<=i&&(t.expiredLanes|=P),h&=~P}}function ml(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function jc(){var t=Do;return Do<<=1,(Do&4194240)===0&&(Do=64),t}function gl(t){for(var i=[],r=0;31>r;r++)i.push(t);return i}function Ds(t,i,r){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-pt(i),t[i]=r}function Mm(t,i){var r=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var a=t.eventTimes;for(t=t.expirationTimes;0<r;){var f=31-pt(r),h=1<<f;i[f]=0,a[f]=-1,t[f]=-1,r&=~h}}function vl(t,i){var r=t.entangledLanes|=i;for(t=t.entanglements;r;){var a=31-pt(r),f=1<<a;f&i|t[a]&i&&(t[a]|=i),r&=~f}}var ot=0;function qc(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Yc,_l,$c,Zc,Kc,xl=!1,Fo=[],Ai=null,Li=null,Ri=null,Is=new Map,Ns=new Map,Pi=[],wm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Qc(t,i){switch(t){case"focusin":case"focusout":Ai=null;break;case"dragenter":case"dragleave":Li=null;break;case"mouseover":case"mouseout":Ri=null;break;case"pointerover":case"pointerout":Is.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ns.delete(i.pointerId)}}function Fs(t,i,r,a,f,h){return t===null||t.nativeEvent!==h?(t={blockedOn:i,domEventName:r,eventSystemFlags:a,nativeEvent:h,targetContainers:[f]},i!==null&&(i=$s(i),i!==null&&_l(i)),t):(t.eventSystemFlags|=a,i=t.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),t)}function Em(t,i,r,a,f){switch(i){case"focusin":return Ai=Fs(Ai,t,i,r,a,f),!0;case"dragenter":return Li=Fs(Li,t,i,r,a,f),!0;case"mouseover":return Ri=Fs(Ri,t,i,r,a,f),!0;case"pointerover":var h=f.pointerId;return Is.set(h,Fs(Is.get(h)||null,t,i,r,a,f)),!0;case"gotpointercapture":return h=f.pointerId,Ns.set(h,Fs(Ns.get(h)||null,t,i,r,a,f)),!0}return!1}function Jc(t){var i=sr(t.target);if(i!==null){var r=je(i);if(r!==null){if(i=r.tag,i===13){if(i=$e(r),i!==null){t.blockedOn=i,Kc(t.priority,function(){$c(r)});return}}else if(i===3&&r.stateNode.current.memoizedState.isDehydrated){t.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ko(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var r=Sl(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(r===null){r=t.nativeEvent;var a=new r.constructor(r.type,r);wt=a,r.target.dispatchEvent(a),wt=null}else return i=$s(r),i!==null&&_l(i),t.blockedOn=r,!1;i.shift()}return!0}function ef(t,i,r){ko(t)&&r.delete(i)}function Tm(){xl=!1,Ai!==null&&ko(Ai)&&(Ai=null),Li!==null&&ko(Li)&&(Li=null),Ri!==null&&ko(Ri)&&(Ri=null),Is.forEach(ef),Ns.forEach(ef)}function ks(t,i){t.blockedOn===i&&(t.blockedOn=null,xl||(xl=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Tm)))}function zs(t){function i(f){return ks(f,t)}if(0<Fo.length){ks(Fo[0],t);for(var r=1;r<Fo.length;r++){var a=Fo[r];a.blockedOn===t&&(a.blockedOn=null)}}for(Ai!==null&&ks(Ai,t),Li!==null&&ks(Li,t),Ri!==null&&ks(Ri,t),Is.forEach(i),Ns.forEach(i),r=0;r<Pi.length;r++)a=Pi[r],a.blockedOn===t&&(a.blockedOn=null);for(;0<Pi.length&&(r=Pi[0],r.blockedOn===null);)Jc(r),r.blockedOn===null&&Pi.shift()}var Nr=A.ReactCurrentBatchConfig,zo=!0;function Cm(t,i,r,a){var f=ot,h=Nr.transition;Nr.transition=null;try{ot=1,yl(t,i,r,a)}finally{ot=f,Nr.transition=h}}function bm(t,i,r,a){var f=ot,h=Nr.transition;Nr.transition=null;try{ot=4,yl(t,i,r,a)}finally{ot=f,Nr.transition=h}}function yl(t,i,r,a){if(zo){var f=Sl(t,i,r,a);if(f===null)Ul(t,i,a,Uo,r),Qc(t,a);else if(Em(f,t,i,r,a))a.stopPropagation();else if(Qc(t,a),i&4&&-1<wm.indexOf(t)){for(;f!==null;){var h=$s(f);if(h!==null&&Yc(h),h=Sl(t,i,r,a),h===null&&Ul(t,i,a,Uo,r),h===f)break;f=h}f!==null&&a.stopPropagation()}else Ul(t,i,a,null,r)}}var Uo=null;function Sl(t,i,r,a){if(Uo=null,t=V(a),t=sr(t),t!==null)if(i=je(t),i===null)t=null;else if(r=i.tag,r===13){if(t=$e(i),t!==null)return t;t=null}else if(r===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return Uo=t,null}function tf(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(As()){case Tt:return 1;case ni:return 4;case ir:case rr:return 16;case Ir:return 536870912;default:return 16}default:return 16}}var Di=null,Ml=null,Oo=null;function nf(){if(Oo)return Oo;var t,i=Ml,r=i.length,a,f="value"in Di?Di.value:Di.textContent,h=f.length;for(t=0;t<r&&i[t]===f[t];t++);var S=r-t;for(a=1;a<=S&&i[r-a]===f[h-a];a++);return Oo=f.slice(t,1<a?1-a:void 0)}function Bo(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function Vo(){return!0}function rf(){return!1}function En(t){function i(r,a,f,h,S){this._reactName=r,this._targetInst=f,this.type=a,this.nativeEvent=h,this.target=S,this.currentTarget=null;for(var P in t)t.hasOwnProperty(P)&&(r=t[P],this[P]=r?r(h):h[P]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Vo:rf,this.isPropagationStopped=rf,this}return j(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Vo)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Vo)},persist:function(){},isPersistent:Vo}),i}var Fr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wl=En(Fr),Us=j({},Fr,{view:0,detail:0}),Am=En(Us),El,Tl,Os,Go=j({},Us,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bl,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Os&&(Os&&t.type==="mousemove"?(El=t.screenX-Os.screenX,Tl=t.screenY-Os.screenY):Tl=El=0,Os=t),El)},movementY:function(t){return"movementY"in t?t.movementY:Tl}}),sf=En(Go),Lm=j({},Go,{dataTransfer:0}),Rm=En(Lm),Pm=j({},Us,{relatedTarget:0}),Cl=En(Pm),Dm=j({},Fr,{animationName:0,elapsedTime:0,pseudoElement:0}),Im=En(Dm),Nm=j({},Fr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Fm=En(Nm),km=j({},Fr,{data:0}),of=En(km),zm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Um={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Om={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bm(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=Om[t])?!!i[t]:!1}function bl(){return Bm}var Vm=j({},Us,{key:function(t){if(t.key){var i=zm[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=Bo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Um[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bl,charCode:function(t){return t.type==="keypress"?Bo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Bo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Gm=En(Vm),Wm=j({},Go,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),af=En(Wm),Hm=j({},Us,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bl}),Xm=En(Hm),jm=j({},Fr,{propertyName:0,elapsedTime:0,pseudoElement:0}),qm=En(jm),Ym=j({},Go,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),$m=En(Ym),Zm=[9,13,27,32],Al=c&&"CompositionEvent"in window,Bs=null;c&&"documentMode"in document&&(Bs=document.documentMode);var Km=c&&"TextEvent"in window&&!Bs,lf=c&&(!Al||Bs&&8<Bs&&11>=Bs),uf=" ",cf=!1;function ff(t,i){switch(t){case"keyup":return Zm.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function df(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var kr=!1;function Qm(t,i){switch(t){case"compositionend":return df(i);case"keypress":return i.which!==32?null:(cf=!0,uf);case"textInput":return t=i.data,t===uf&&cf?null:t;default:return null}}function Jm(t,i){if(kr)return t==="compositionend"||!Al&&ff(t,i)?(t=nf(),Oo=Ml=Di=null,kr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return lf&&i.locale!=="ko"?null:i.data;default:return null}}var eg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hf(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!eg[t.type]:i==="textarea"}function pf(t,i,r,a){lt(a),i=qo(i,"onChange"),0<i.length&&(r=new wl("onChange","change",null,r,a),t.push({event:r,listeners:i}))}var Vs=null,Gs=null;function tg(t){Df(t,0)}function Wo(t){var i=Vr(t);if(Ze(i))return t}function ng(t,i){if(t==="change")return i}var mf=!1;if(c){var Ll;if(c){var Rl="oninput"in document;if(!Rl){var gf=document.createElement("div");gf.setAttribute("oninput","return;"),Rl=typeof gf.oninput=="function"}Ll=Rl}else Ll=!1;mf=Ll&&(!document.documentMode||9<document.documentMode)}function vf(){Vs&&(Vs.detachEvent("onpropertychange",_f),Gs=Vs=null)}function _f(t){if(t.propertyName==="value"&&Wo(Gs)){var i=[];pf(i,Gs,t,V(t)),ln(tg,i)}}function ig(t,i,r){t==="focusin"?(vf(),Vs=i,Gs=r,Vs.attachEvent("onpropertychange",_f)):t==="focusout"&&vf()}function rg(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Wo(Gs)}function sg(t,i){if(t==="click")return Wo(i)}function og(t,i){if(t==="input"||t==="change")return Wo(i)}function ag(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var Wn=typeof Object.is=="function"?Object.is:ag;function Ws(t,i){if(Wn(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var r=Object.keys(t),a=Object.keys(i);if(r.length!==a.length)return!1;for(a=0;a<r.length;a++){var f=r[a];if(!p.call(i,f)||!Wn(t[f],i[f]))return!1}return!0}function xf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function yf(t,i){var r=xf(t);t=0;for(var a;r;){if(r.nodeType===3){if(a=t+r.textContent.length,t<=i&&a>=i)return{node:r,offset:i-t};t=a}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=xf(r)}}function Sf(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?Sf(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Mf(){for(var t=window,i=et();i instanceof t.HTMLIFrameElement;){try{var r=typeof i.contentWindow.location.href=="string"}catch{r=!1}if(r)t=i.contentWindow;else break;i=et(t.document)}return i}function Pl(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function lg(t){var i=Mf(),r=t.focusedElem,a=t.selectionRange;if(i!==r&&r&&r.ownerDocument&&Sf(r.ownerDocument.documentElement,r)){if(a!==null&&Pl(r)){if(i=a.start,t=a.end,t===void 0&&(t=i),"selectionStart"in r)r.selectionStart=i,r.selectionEnd=Math.min(t,r.value.length);else if(t=(i=r.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var f=r.textContent.length,h=Math.min(a.start,f);a=a.end===void 0?h:Math.min(a.end,f),!t.extend&&h>a&&(f=a,a=h,h=f),f=yf(r,h);var S=yf(r,a);f&&S&&(t.rangeCount!==1||t.anchorNode!==f.node||t.anchorOffset!==f.offset||t.focusNode!==S.node||t.focusOffset!==S.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),t.removeAllRanges(),h>a?(t.addRange(i),t.extend(S.node,S.offset)):(i.setEnd(S.node,S.offset),t.addRange(i)))}}for(i=[],t=r;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<i.length;r++)t=i[r],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var ug=c&&"documentMode"in document&&11>=document.documentMode,zr=null,Dl=null,Hs=null,Il=!1;function wf(t,i,r){var a=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Il||zr==null||zr!==et(a)||(a=zr,"selectionStart"in a&&Pl(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Hs&&Ws(Hs,a)||(Hs=a,a=qo(Dl,"onSelect"),0<a.length&&(i=new wl("onSelect","select",null,i,r),t.push({event:i,listeners:a}),i.target=zr)))}function Ho(t,i){var r={};return r[t.toLowerCase()]=i.toLowerCase(),r["Webkit"+t]="webkit"+i,r["Moz"+t]="moz"+i,r}var Ur={animationend:Ho("Animation","AnimationEnd"),animationiteration:Ho("Animation","AnimationIteration"),animationstart:Ho("Animation","AnimationStart"),transitionend:Ho("Transition","TransitionEnd")},Nl={},Ef={};c&&(Ef=document.createElement("div").style,"AnimationEvent"in window||(delete Ur.animationend.animation,delete Ur.animationiteration.animation,delete Ur.animationstart.animation),"TransitionEvent"in window||delete Ur.transitionend.transition);function Xo(t){if(Nl[t])return Nl[t];if(!Ur[t])return t;var i=Ur[t],r;for(r in i)if(i.hasOwnProperty(r)&&r in Ef)return Nl[t]=i[r];return t}var Tf=Xo("animationend"),Cf=Xo("animationiteration"),bf=Xo("animationstart"),Af=Xo("transitionend"),Lf=new Map,Rf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ii(t,i){Lf.set(t,i),l(i,[t])}for(var Fl=0;Fl<Rf.length;Fl++){var kl=Rf[Fl],cg=kl.toLowerCase(),fg=kl[0].toUpperCase()+kl.slice(1);Ii(cg,"on"+fg)}Ii(Tf,"onAnimationEnd"),Ii(Cf,"onAnimationIteration"),Ii(bf,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(Af,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Xs));function Pf(t,i,r){var a=t.type||"unknown-event";t.currentTarget=r,qe(a,i,void 0,t),t.currentTarget=null}function Df(t,i){i=(i&4)!==0;for(var r=0;r<t.length;r++){var a=t[r],f=a.event;a=a.listeners;e:{var h=void 0;if(i)for(var S=a.length-1;0<=S;S--){var P=a[S],z=P.instance,Q=P.currentTarget;if(P=P.listener,z!==h&&f.isPropagationStopped())break e;Pf(f,P,Q),h=z}else for(S=0;S<a.length;S++){if(P=a[S],z=P.instance,Q=P.currentTarget,P=P.listener,z!==h&&f.isPropagationStopped())break e;Pf(f,P,Q),h=z}}}if(re)throw t=Y,re=!1,Y=null,t}function mt(t,i){var r=i[Hl];r===void 0&&(r=i[Hl]=new Set);var a=t+"__bubble";r.has(a)||(If(i,t,2,!1),r.add(a))}function zl(t,i,r){var a=0;i&&(a|=4),If(r,t,a,i)}var jo="_reactListening"+Math.random().toString(36).slice(2);function js(t){if(!t[jo]){t[jo]=!0,s.forEach(function(r){r!=="selectionchange"&&(dg.has(r)||zl(r,!1,t),zl(r,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[jo]||(i[jo]=!0,zl("selectionchange",!1,i))}}function If(t,i,r,a){switch(tf(i)){case 1:var f=Cm;break;case 4:f=bm;break;default:f=yl}r=f.bind(null,i,r,t),f=void 0,!bs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),a?f!==void 0?t.addEventListener(i,r,{capture:!0,passive:f}):t.addEventListener(i,r,!0):f!==void 0?t.addEventListener(i,r,{passive:f}):t.addEventListener(i,r,!1)}function Ul(t,i,r,a,f){var h=a;if((i&1)===0&&(i&2)===0&&a!==null)e:for(;;){if(a===null)return;var S=a.tag;if(S===3||S===4){var P=a.stateNode.containerInfo;if(P===f||P.nodeType===8&&P.parentNode===f)break;if(S===4)for(S=a.return;S!==null;){var z=S.tag;if((z===3||z===4)&&(z=S.stateNode.containerInfo,z===f||z.nodeType===8&&z.parentNode===f))return;S=S.return}for(;P!==null;){if(S=sr(P),S===null)return;if(z=S.tag,z===5||z===6){a=h=S;continue e}P=P.parentNode}}a=a.return}ln(function(){var Q=h,pe=V(r),ge=[];e:{var he=Lf.get(t);if(he!==void 0){var be=wl,Pe=t;switch(t){case"keypress":if(Bo(r)===0)break e;case"keydown":case"keyup":be=Gm;break;case"focusin":Pe="focus",be=Cl;break;case"focusout":Pe="blur",be=Cl;break;case"beforeblur":case"afterblur":be=Cl;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":be=sf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":be=Rm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":be=Xm;break;case Tf:case Cf:case bf:be=Im;break;case Af:be=qm;break;case"scroll":be=Am;break;case"wheel":be=$m;break;case"copy":case"cut":case"paste":be=Fm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":be=af}var Ie=(i&4)!==0,At=!Ie&&t==="scroll",q=Ie?he!==null?he+"Capture":null:he;Ie=[];for(var O=Q,Z;O!==null;){Z=O;var ye=Z.stateNode;if(Z.tag===5&&ye!==null&&(Z=ye,q!==null&&(ye=Qt(O,q),ye!=null&&Ie.push(qs(O,ye,Z)))),At)break;O=O.return}0<Ie.length&&(he=new be(he,Pe,null,r,pe),ge.push({event:he,listeners:Ie}))}}if((i&7)===0){e:{if(he=t==="mouseover"||t==="pointerover",be=t==="mouseout"||t==="pointerout",he&&r!==wt&&(Pe=r.relatedTarget||r.fromElement)&&(sr(Pe)||Pe[di]))break e;if((be||he)&&(he=pe.window===pe?pe:(he=pe.ownerDocument)?he.defaultView||he.parentWindow:window,be?(Pe=r.relatedTarget||r.toElement,be=Q,Pe=Pe?sr(Pe):null,Pe!==null&&(At=je(Pe),Pe!==At||Pe.tag!==5&&Pe.tag!==6)&&(Pe=null)):(be=null,Pe=Q),be!==Pe)){if(Ie=sf,ye="onMouseLeave",q="onMouseEnter",O="mouse",(t==="pointerout"||t==="pointerover")&&(Ie=af,ye="onPointerLeave",q="onPointerEnter",O="pointer"),At=be==null?he:Vr(be),Z=Pe==null?he:Vr(Pe),he=new Ie(ye,O+"leave",be,r,pe),he.target=At,he.relatedTarget=Z,ye=null,sr(pe)===Q&&(Ie=new Ie(q,O+"enter",Pe,r,pe),Ie.target=Z,Ie.relatedTarget=At,ye=Ie),At=ye,be&&Pe)t:{for(Ie=be,q=Pe,O=0,Z=Ie;Z;Z=Or(Z))O++;for(Z=0,ye=q;ye;ye=Or(ye))Z++;for(;0<O-Z;)Ie=Or(Ie),O--;for(;0<Z-O;)q=Or(q),Z--;for(;O--;){if(Ie===q||q!==null&&Ie===q.alternate)break t;Ie=Or(Ie),q=Or(q)}Ie=null}else Ie=null;be!==null&&Nf(ge,he,be,Ie,!1),Pe!==null&&At!==null&&Nf(ge,At,Pe,Ie,!0)}}e:{if(he=Q?Vr(Q):window,be=he.nodeName&&he.nodeName.toLowerCase(),be==="select"||be==="input"&&he.type==="file")var Fe=ng;else if(hf(he))if(mf)Fe=og;else{Fe=rg;var Ge=ig}else(be=he.nodeName)&&be.toLowerCase()==="input"&&(he.type==="checkbox"||he.type==="radio")&&(Fe=sg);if(Fe&&(Fe=Fe(t,Q))){pf(ge,Fe,r,pe);break e}Ge&&Ge(t,he,Q),t==="focusout"&&(Ge=he._wrapperState)&&Ge.controlled&&he.type==="number"&&ut(he,"number",he.value)}switch(Ge=Q?Vr(Q):window,t){case"focusin":(hf(Ge)||Ge.contentEditable==="true")&&(zr=Ge,Dl=Q,Hs=null);break;case"focusout":Hs=Dl=zr=null;break;case"mousedown":Il=!0;break;case"contextmenu":case"mouseup":case"dragend":Il=!1,wf(ge,r,pe);break;case"selectionchange":if(ug)break;case"keydown":case"keyup":wf(ge,r,pe)}var We;if(Al)e:{switch(t){case"compositionstart":var Xe="onCompositionStart";break e;case"compositionend":Xe="onCompositionEnd";break e;case"compositionupdate":Xe="onCompositionUpdate";break e}Xe=void 0}else kr?ff(t,r)&&(Xe="onCompositionEnd"):t==="keydown"&&r.keyCode===229&&(Xe="onCompositionStart");Xe&&(lf&&r.locale!=="ko"&&(kr||Xe!=="onCompositionStart"?Xe==="onCompositionEnd"&&kr&&(We=nf()):(Di=pe,Ml="value"in Di?Di.value:Di.textContent,kr=!0)),Ge=qo(Q,Xe),0<Ge.length&&(Xe=new of(Xe,t,null,r,pe),ge.push({event:Xe,listeners:Ge}),We?Xe.data=We:(We=df(r),We!==null&&(Xe.data=We)))),(We=Km?Qm(t,r):Jm(t,r))&&(Q=qo(Q,"onBeforeInput"),0<Q.length&&(pe=new of("onBeforeInput","beforeinput",null,r,pe),ge.push({event:pe,listeners:Q}),pe.data=We))}Df(ge,i)})}function qs(t,i,r){return{instance:t,listener:i,currentTarget:r}}function qo(t,i){for(var r=i+"Capture",a=[];t!==null;){var f=t,h=f.stateNode;f.tag===5&&h!==null&&(f=h,h=Qt(t,r),h!=null&&a.unshift(qs(t,h,f)),h=Qt(t,i),h!=null&&a.push(qs(t,h,f))),t=t.return}return a}function Or(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Nf(t,i,r,a,f){for(var h=i._reactName,S=[];r!==null&&r!==a;){var P=r,z=P.alternate,Q=P.stateNode;if(z!==null&&z===a)break;P.tag===5&&Q!==null&&(P=Q,f?(z=Qt(r,h),z!=null&&S.unshift(qs(r,z,P))):f||(z=Qt(r,h),z!=null&&S.push(qs(r,z,P)))),r=r.return}S.length!==0&&t.push({event:i,listeners:S})}var hg=/\r\n?/g,pg=/\u0000|\uFFFD/g;function Ff(t){return(typeof t=="string"?t:""+t).replace(hg,`
`).replace(pg,"")}function Yo(t,i,r){if(i=Ff(i),Ff(t)!==i&&r)throw Error(n(425))}function $o(){}var Ol=null,Bl=null;function Vl(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Gl=typeof setTimeout=="function"?setTimeout:void 0,mg=typeof clearTimeout=="function"?clearTimeout:void 0,kf=typeof Promise=="function"?Promise:void 0,gg=typeof queueMicrotask=="function"?queueMicrotask:typeof kf<"u"?function(t){return kf.resolve(null).then(t).catch(vg)}:Gl;function vg(t){setTimeout(function(){throw t})}function Wl(t,i){var r=i,a=0;do{var f=r.nextSibling;if(t.removeChild(r),f&&f.nodeType===8)if(r=f.data,r==="/$"){if(a===0){t.removeChild(f),zs(i);return}a--}else r!=="$"&&r!=="$?"&&r!=="$!"||a++;r=f}while(r);zs(i)}function Ni(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function zf(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="$"||r==="$!"||r==="$?"){if(i===0)return t;i--}else r==="/$"&&i++}t=t.previousSibling}return null}var Br=Math.random().toString(36).slice(2),ii="__reactFiber$"+Br,Ys="__reactProps$"+Br,di="__reactContainer$"+Br,Hl="__reactEvents$"+Br,_g="__reactListeners$"+Br,xg="__reactHandles$"+Br;function sr(t){var i=t[ii];if(i)return i;for(var r=t.parentNode;r;){if(i=r[di]||r[ii]){if(r=i.alternate,i.child!==null||r!==null&&r.child!==null)for(t=zf(t);t!==null;){if(r=t[ii])return r;t=zf(t)}return i}t=r,r=t.parentNode}return null}function $s(t){return t=t[ii]||t[di],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Vr(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function Zo(t){return t[Ys]||null}var Xl=[],Gr=-1;function Fi(t){return{current:t}}function gt(t){0>Gr||(t.current=Xl[Gr],Xl[Gr]=null,Gr--)}function ft(t,i){Gr++,Xl[Gr]=t.current,t.current=i}var ki={},en=Fi(ki),vn=Fi(!1),or=ki;function Wr(t,i){var r=t.type.contextTypes;if(!r)return ki;var a=t.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===i)return a.__reactInternalMemoizedMaskedChildContext;var f={},h;for(h in r)f[h]=i[h];return a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=f),f}function _n(t){return t=t.childContextTypes,t!=null}function Ko(){gt(vn),gt(en)}function Uf(t,i,r){if(en.current!==ki)throw Error(n(168));ft(en,i),ft(vn,r)}function Of(t,i,r){var a=t.stateNode;if(i=i.childContextTypes,typeof a.getChildContext!="function")return r;a=a.getChildContext();for(var f in a)if(!(f in i))throw Error(n(108,xe(t)||"Unknown",f));return j({},r,a)}function Qo(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ki,or=en.current,ft(en,t),ft(vn,vn.current),!0}function Bf(t,i,r){var a=t.stateNode;if(!a)throw Error(n(169));r?(t=Of(t,i,or),a.__reactInternalMemoizedMergedChildContext=t,gt(vn),gt(en),ft(en,t)):gt(vn),ft(vn,r)}var hi=null,Jo=!1,jl=!1;function Vf(t){hi===null?hi=[t]:hi.push(t)}function yg(t){Jo=!0,Vf(t)}function zi(){if(!jl&&hi!==null){jl=!0;var t=0,i=ot;try{var r=hi;for(ot=1;t<r.length;t++){var a=r[t];do a=a(!0);while(a!==null)}hi=null,Jo=!1}catch(f){throw hi!==null&&(hi=hi.slice(t+1)),Jt(Tt,zi),f}finally{ot=i,jl=!1}}return null}var Hr=[],Xr=0,ea=null,ta=0,Fn=[],kn=0,ar=null,pi=1,mi="";function lr(t,i){Hr[Xr++]=ta,Hr[Xr++]=ea,ea=t,ta=i}function Gf(t,i,r){Fn[kn++]=pi,Fn[kn++]=mi,Fn[kn++]=ar,ar=t;var a=pi;t=mi;var f=32-pt(a)-1;a&=~(1<<f),r+=1;var h=32-pt(i)+f;if(30<h){var S=f-f%5;h=(a&(1<<S)-1).toString(32),a>>=S,f-=S,pi=1<<32-pt(i)+f|r<<f|a,mi=h+t}else pi=1<<h|r<<f|a,mi=t}function ql(t){t.return!==null&&(lr(t,1),Gf(t,1,0))}function Yl(t){for(;t===ea;)ea=Hr[--Xr],Hr[Xr]=null,ta=Hr[--Xr],Hr[Xr]=null;for(;t===ar;)ar=Fn[--kn],Fn[kn]=null,mi=Fn[--kn],Fn[kn]=null,pi=Fn[--kn],Fn[kn]=null}var Tn=null,Cn=null,_t=!1,Hn=null;function Wf(t,i){var r=Bn(5,null,null,0);r.elementType="DELETED",r.stateNode=i,r.return=t,i=t.deletions,i===null?(t.deletions=[r],t.flags|=16):i.push(r)}function Hf(t,i){switch(t.tag){case 5:var r=t.type;return i=i.nodeType!==1||r.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,Tn=t,Cn=Ni(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,Tn=t,Cn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(r=ar!==null?{id:pi,overflow:mi}:null,t.memoizedState={dehydrated:i,treeContext:r,retryLane:1073741824},r=Bn(18,null,null,0),r.stateNode=i,r.return=t,t.child=r,Tn=t,Cn=null,!0):!1;default:return!1}}function $l(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Zl(t){if(_t){var i=Cn;if(i){var r=i;if(!Hf(t,i)){if($l(t))throw Error(n(418));i=Ni(r.nextSibling);var a=Tn;i&&Hf(t,i)?Wf(a,r):(t.flags=t.flags&-4097|2,_t=!1,Tn=t)}}else{if($l(t))throw Error(n(418));t.flags=t.flags&-4097|2,_t=!1,Tn=t}}}function Xf(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Tn=t}function na(t){if(t!==Tn)return!1;if(!_t)return Xf(t),_t=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!Vl(t.type,t.memoizedProps)),i&&(i=Cn)){if($l(t))throw jf(),Error(n(418));for(;i;)Wf(t,i),i=Ni(i.nextSibling)}if(Xf(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var r=t.data;if(r==="/$"){if(i===0){Cn=Ni(t.nextSibling);break e}i--}else r!=="$"&&r!=="$!"&&r!=="$?"||i++}t=t.nextSibling}Cn=null}}else Cn=Tn?Ni(t.stateNode.nextSibling):null;return!0}function jf(){for(var t=Cn;t;)t=Ni(t.nextSibling)}function jr(){Cn=Tn=null,_t=!1}function Kl(t){Hn===null?Hn=[t]:Hn.push(t)}var Sg=A.ReactCurrentBatchConfig;function Zs(t,i,r){if(t=r.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(n(309));var a=r.stateNode}if(!a)throw Error(n(147,t));var f=a,h=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===h?i.ref:(i=function(S){var P=f.refs;S===null?delete P[h]:P[h]=S},i._stringRef=h,i)}if(typeof t!="string")throw Error(n(284));if(!r._owner)throw Error(n(290,t))}return t}function ia(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function qf(t){var i=t._init;return i(t._payload)}function Yf(t){function i(q,O){if(t){var Z=q.deletions;Z===null?(q.deletions=[O],q.flags|=16):Z.push(O)}}function r(q,O){if(!t)return null;for(;O!==null;)i(q,O),O=O.sibling;return null}function a(q,O){for(q=new Map;O!==null;)O.key!==null?q.set(O.key,O):q.set(O.index,O),O=O.sibling;return q}function f(q,O){return q=Xi(q,O),q.index=0,q.sibling=null,q}function h(q,O,Z){return q.index=Z,t?(Z=q.alternate,Z!==null?(Z=Z.index,Z<O?(q.flags|=2,O):Z):(q.flags|=2,O)):(q.flags|=1048576,O)}function S(q){return t&&q.alternate===null&&(q.flags|=2),q}function P(q,O,Z,ye){return O===null||O.tag!==6?(O=Gu(Z,q.mode,ye),O.return=q,O):(O=f(O,Z),O.return=q,O)}function z(q,O,Z,ye){var Fe=Z.type;return Fe===G?pe(q,O,Z.props.children,ye,Z.key):O!==null&&(O.elementType===Fe||typeof Fe=="object"&&Fe!==null&&Fe.$$typeof===de&&qf(Fe)===O.type)?(ye=f(O,Z.props),ye.ref=Zs(q,O,Z),ye.return=q,ye):(ye=ba(Z.type,Z.key,Z.props,null,q.mode,ye),ye.ref=Zs(q,O,Z),ye.return=q,ye)}function Q(q,O,Z,ye){return O===null||O.tag!==4||O.stateNode.containerInfo!==Z.containerInfo||O.stateNode.implementation!==Z.implementation?(O=Wu(Z,q.mode,ye),O.return=q,O):(O=f(O,Z.children||[]),O.return=q,O)}function pe(q,O,Z,ye,Fe){return O===null||O.tag!==7?(O=gr(Z,q.mode,ye,Fe),O.return=q,O):(O=f(O,Z),O.return=q,O)}function ge(q,O,Z){if(typeof O=="string"&&O!==""||typeof O=="number")return O=Gu(""+O,q.mode,Z),O.return=q,O;if(typeof O=="object"&&O!==null){switch(O.$$typeof){case I:return Z=ba(O.type,O.key,O.props,null,q.mode,Z),Z.ref=Zs(q,null,O),Z.return=q,Z;case U:return O=Wu(O,q.mode,Z),O.return=q,O;case de:var ye=O._init;return ge(q,ye(O._payload),Z)}if(Kt(O)||J(O))return O=gr(O,q.mode,Z,null),O.return=q,O;ia(q,O)}return null}function he(q,O,Z,ye){var Fe=O!==null?O.key:null;if(typeof Z=="string"&&Z!==""||typeof Z=="number")return Fe!==null?null:P(q,O,""+Z,ye);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case I:return Z.key===Fe?z(q,O,Z,ye):null;case U:return Z.key===Fe?Q(q,O,Z,ye):null;case de:return Fe=Z._init,he(q,O,Fe(Z._payload),ye)}if(Kt(Z)||J(Z))return Fe!==null?null:pe(q,O,Z,ye,null);ia(q,Z)}return null}function be(q,O,Z,ye,Fe){if(typeof ye=="string"&&ye!==""||typeof ye=="number")return q=q.get(Z)||null,P(O,q,""+ye,Fe);if(typeof ye=="object"&&ye!==null){switch(ye.$$typeof){case I:return q=q.get(ye.key===null?Z:ye.key)||null,z(O,q,ye,Fe);case U:return q=q.get(ye.key===null?Z:ye.key)||null,Q(O,q,ye,Fe);case de:var Ge=ye._init;return be(q,O,Z,Ge(ye._payload),Fe)}if(Kt(ye)||J(ye))return q=q.get(Z)||null,pe(O,q,ye,Fe,null);ia(O,ye)}return null}function Pe(q,O,Z,ye){for(var Fe=null,Ge=null,We=O,Xe=O=0,Wt=null;We!==null&&Xe<Z.length;Xe++){We.index>Xe?(Wt=We,We=null):Wt=We.sibling;var st=he(q,We,Z[Xe],ye);if(st===null){We===null&&(We=Wt);break}t&&We&&st.alternate===null&&i(q,We),O=h(st,O,Xe),Ge===null?Fe=st:Ge.sibling=st,Ge=st,We=Wt}if(Xe===Z.length)return r(q,We),_t&&lr(q,Xe),Fe;if(We===null){for(;Xe<Z.length;Xe++)We=ge(q,Z[Xe],ye),We!==null&&(O=h(We,O,Xe),Ge===null?Fe=We:Ge.sibling=We,Ge=We);return _t&&lr(q,Xe),Fe}for(We=a(q,We);Xe<Z.length;Xe++)Wt=be(We,q,Xe,Z[Xe],ye),Wt!==null&&(t&&Wt.alternate!==null&&We.delete(Wt.key===null?Xe:Wt.key),O=h(Wt,O,Xe),Ge===null?Fe=Wt:Ge.sibling=Wt,Ge=Wt);return t&&We.forEach(function(ji){return i(q,ji)}),_t&&lr(q,Xe),Fe}function Ie(q,O,Z,ye){var Fe=J(Z);if(typeof Fe!="function")throw Error(n(150));if(Z=Fe.call(Z),Z==null)throw Error(n(151));for(var Ge=Fe=null,We=O,Xe=O=0,Wt=null,st=Z.next();We!==null&&!st.done;Xe++,st=Z.next()){We.index>Xe?(Wt=We,We=null):Wt=We.sibling;var ji=he(q,We,st.value,ye);if(ji===null){We===null&&(We=Wt);break}t&&We&&ji.alternate===null&&i(q,We),O=h(ji,O,Xe),Ge===null?Fe=ji:Ge.sibling=ji,Ge=ji,We=Wt}if(st.done)return r(q,We),_t&&lr(q,Xe),Fe;if(We===null){for(;!st.done;Xe++,st=Z.next())st=ge(q,st.value,ye),st!==null&&(O=h(st,O,Xe),Ge===null?Fe=st:Ge.sibling=st,Ge=st);return _t&&lr(q,Xe),Fe}for(We=a(q,We);!st.done;Xe++,st=Z.next())st=be(We,q,Xe,st.value,ye),st!==null&&(t&&st.alternate!==null&&We.delete(st.key===null?Xe:st.key),O=h(st,O,Xe),Ge===null?Fe=st:Ge.sibling=st,Ge=st);return t&&We.forEach(function(e0){return i(q,e0)}),_t&&lr(q,Xe),Fe}function At(q,O,Z,ye){if(typeof Z=="object"&&Z!==null&&Z.type===G&&Z.key===null&&(Z=Z.props.children),typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case I:e:{for(var Fe=Z.key,Ge=O;Ge!==null;){if(Ge.key===Fe){if(Fe=Z.type,Fe===G){if(Ge.tag===7){r(q,Ge.sibling),O=f(Ge,Z.props.children),O.return=q,q=O;break e}}else if(Ge.elementType===Fe||typeof Fe=="object"&&Fe!==null&&Fe.$$typeof===de&&qf(Fe)===Ge.type){r(q,Ge.sibling),O=f(Ge,Z.props),O.ref=Zs(q,Ge,Z),O.return=q,q=O;break e}r(q,Ge);break}else i(q,Ge);Ge=Ge.sibling}Z.type===G?(O=gr(Z.props.children,q.mode,ye,Z.key),O.return=q,q=O):(ye=ba(Z.type,Z.key,Z.props,null,q.mode,ye),ye.ref=Zs(q,O,Z),ye.return=q,q=ye)}return S(q);case U:e:{for(Ge=Z.key;O!==null;){if(O.key===Ge)if(O.tag===4&&O.stateNode.containerInfo===Z.containerInfo&&O.stateNode.implementation===Z.implementation){r(q,O.sibling),O=f(O,Z.children||[]),O.return=q,q=O;break e}else{r(q,O);break}else i(q,O);O=O.sibling}O=Wu(Z,q.mode,ye),O.return=q,q=O}return S(q);case de:return Ge=Z._init,At(q,O,Ge(Z._payload),ye)}if(Kt(Z))return Pe(q,O,Z,ye);if(J(Z))return Ie(q,O,Z,ye);ia(q,Z)}return typeof Z=="string"&&Z!==""||typeof Z=="number"?(Z=""+Z,O!==null&&O.tag===6?(r(q,O.sibling),O=f(O,Z),O.return=q,q=O):(r(q,O),O=Gu(Z,q.mode,ye),O.return=q,q=O),S(q)):r(q,O)}return At}var qr=Yf(!0),$f=Yf(!1),ra=Fi(null),sa=null,Yr=null,Ql=null;function Jl(){Ql=Yr=sa=null}function eu(t){var i=ra.current;gt(ra),t._currentValue=i}function tu(t,i,r){for(;t!==null;){var a=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,a!==null&&(a.childLanes|=i)):a!==null&&(a.childLanes&i)!==i&&(a.childLanes|=i),t===r)break;t=t.return}}function $r(t,i){sa=t,Ql=Yr=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(xn=!0),t.firstContext=null)}function zn(t){var i=t._currentValue;if(Ql!==t)if(t={context:t,memoizedValue:i,next:null},Yr===null){if(sa===null)throw Error(n(308));Yr=t,sa.dependencies={lanes:0,firstContext:t}}else Yr=Yr.next=t;return i}var ur=null;function nu(t){ur===null?ur=[t]:ur.push(t)}function Zf(t,i,r,a){var f=i.interleaved;return f===null?(r.next=r,nu(i)):(r.next=f.next,f.next=r),i.interleaved=r,gi(t,a)}function gi(t,i){t.lanes|=i;var r=t.alternate;for(r!==null&&(r.lanes|=i),r=t,t=t.return;t!==null;)t.childLanes|=i,r=t.alternate,r!==null&&(r.childLanes|=i),r=t,t=t.return;return r.tag===3?r.stateNode:null}var Ui=!1;function iu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Kf(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function vi(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function Oi(t,i,r){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(rt&2)!==0){var f=a.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),a.pending=i,gi(t,r)}return f=a.interleaved,f===null?(i.next=i,nu(a)):(i.next=f.next,f.next=i),a.interleaved=i,gi(t,r)}function oa(t,i,r){if(i=i.updateQueue,i!==null&&(i=i.shared,(r&4194240)!==0)){var a=i.lanes;a&=t.pendingLanes,r|=a,i.lanes=r,vl(t,r)}}function Qf(t,i){var r=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,r===a)){var f=null,h=null;if(r=r.firstBaseUpdate,r!==null){do{var S={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};h===null?f=h=S:h=h.next=S,r=r.next}while(r!==null);h===null?f=h=i:h=h.next=i}else f=h=i;r={baseState:a.baseState,firstBaseUpdate:f,lastBaseUpdate:h,shared:a.shared,effects:a.effects},t.updateQueue=r;return}t=r.lastBaseUpdate,t===null?r.firstBaseUpdate=i:t.next=i,r.lastBaseUpdate=i}function aa(t,i,r,a){var f=t.updateQueue;Ui=!1;var h=f.firstBaseUpdate,S=f.lastBaseUpdate,P=f.shared.pending;if(P!==null){f.shared.pending=null;var z=P,Q=z.next;z.next=null,S===null?h=Q:S.next=Q,S=z;var pe=t.alternate;pe!==null&&(pe=pe.updateQueue,P=pe.lastBaseUpdate,P!==S&&(P===null?pe.firstBaseUpdate=Q:P.next=Q,pe.lastBaseUpdate=z))}if(h!==null){var ge=f.baseState;S=0,pe=Q=z=null,P=h;do{var he=P.lane,be=P.eventTime;if((a&he)===he){pe!==null&&(pe=pe.next={eventTime:be,lane:0,tag:P.tag,payload:P.payload,callback:P.callback,next:null});e:{var Pe=t,Ie=P;switch(he=i,be=r,Ie.tag){case 1:if(Pe=Ie.payload,typeof Pe=="function"){ge=Pe.call(be,ge,he);break e}ge=Pe;break e;case 3:Pe.flags=Pe.flags&-65537|128;case 0:if(Pe=Ie.payload,he=typeof Pe=="function"?Pe.call(be,ge,he):Pe,he==null)break e;ge=j({},ge,he);break e;case 2:Ui=!0}}P.callback!==null&&P.lane!==0&&(t.flags|=64,he=f.effects,he===null?f.effects=[P]:he.push(P))}else be={eventTime:be,lane:he,tag:P.tag,payload:P.payload,callback:P.callback,next:null},pe===null?(Q=pe=be,z=ge):pe=pe.next=be,S|=he;if(P=P.next,P===null){if(P=f.shared.pending,P===null)break;he=P,P=he.next,he.next=null,f.lastBaseUpdate=he,f.shared.pending=null}}while(!0);if(pe===null&&(z=ge),f.baseState=z,f.firstBaseUpdate=Q,f.lastBaseUpdate=pe,i=f.shared.interleaved,i!==null){f=i;do S|=f.lane,f=f.next;while(f!==i)}else h===null&&(f.shared.lanes=0);dr|=S,t.lanes=S,t.memoizedState=ge}}function Jf(t,i,r){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var a=t[i],f=a.callback;if(f!==null){if(a.callback=null,a=r,typeof f!="function")throw Error(n(191,f));f.call(a)}}}var Ks={},ri=Fi(Ks),Qs=Fi(Ks),Js=Fi(Ks);function cr(t){if(t===Ks)throw Error(n(174));return t}function ru(t,i){switch(ft(Js,i),ft(Qs,t),ft(ri,Ks),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ce(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=Ce(i,t)}gt(ri),ft(ri,i)}function Zr(){gt(ri),gt(Qs),gt(Js)}function ed(t){cr(Js.current);var i=cr(ri.current),r=Ce(i,t.type);i!==r&&(ft(Qs,t),ft(ri,r))}function su(t){Qs.current===t&&(gt(ri),gt(Qs))}var St=Fi(0);function la(t){for(var i=t;i!==null;){if(i.tag===13){var r=i.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var ou=[];function au(){for(var t=0;t<ou.length;t++)ou[t]._workInProgressVersionPrimary=null;ou.length=0}var ua=A.ReactCurrentDispatcher,lu=A.ReactCurrentBatchConfig,fr=0,Mt=null,Nt=null,Vt=null,ca=!1,eo=!1,to=0,Mg=0;function tn(){throw Error(n(321))}function uu(t,i){if(i===null)return!1;for(var r=0;r<i.length&&r<t.length;r++)if(!Wn(t[r],i[r]))return!1;return!0}function cu(t,i,r,a,f,h){if(fr=h,Mt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,ua.current=t===null||t.memoizedState===null?Cg:bg,t=r(a,f),eo){h=0;do{if(eo=!1,to=0,25<=h)throw Error(n(301));h+=1,Vt=Nt=null,i.updateQueue=null,ua.current=Ag,t=r(a,f)}while(eo)}if(ua.current=ha,i=Nt!==null&&Nt.next!==null,fr=0,Vt=Nt=Mt=null,ca=!1,i)throw Error(n(300));return t}function fu(){var t=to!==0;return to=0,t}function si(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Vt===null?Mt.memoizedState=Vt=t:Vt=Vt.next=t,Vt}function Un(){if(Nt===null){var t=Mt.alternate;t=t!==null?t.memoizedState:null}else t=Nt.next;var i=Vt===null?Mt.memoizedState:Vt.next;if(i!==null)Vt=i,Nt=t;else{if(t===null)throw Error(n(310));Nt=t,t={memoizedState:Nt.memoizedState,baseState:Nt.baseState,baseQueue:Nt.baseQueue,queue:Nt.queue,next:null},Vt===null?Mt.memoizedState=Vt=t:Vt=Vt.next=t}return Vt}function no(t,i){return typeof i=="function"?i(t):i}function du(t){var i=Un(),r=i.queue;if(r===null)throw Error(n(311));r.lastRenderedReducer=t;var a=Nt,f=a.baseQueue,h=r.pending;if(h!==null){if(f!==null){var S=f.next;f.next=h.next,h.next=S}a.baseQueue=f=h,r.pending=null}if(f!==null){h=f.next,a=a.baseState;var P=S=null,z=null,Q=h;do{var pe=Q.lane;if((fr&pe)===pe)z!==null&&(z=z.next={lane:0,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),a=Q.hasEagerState?Q.eagerState:t(a,Q.action);else{var ge={lane:pe,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null};z===null?(P=z=ge,S=a):z=z.next=ge,Mt.lanes|=pe,dr|=pe}Q=Q.next}while(Q!==null&&Q!==h);z===null?S=a:z.next=P,Wn(a,i.memoizedState)||(xn=!0),i.memoizedState=a,i.baseState=S,i.baseQueue=z,r.lastRenderedState=a}if(t=r.interleaved,t!==null){f=t;do h=f.lane,Mt.lanes|=h,dr|=h,f=f.next;while(f!==t)}else f===null&&(r.lanes=0);return[i.memoizedState,r.dispatch]}function hu(t){var i=Un(),r=i.queue;if(r===null)throw Error(n(311));r.lastRenderedReducer=t;var a=r.dispatch,f=r.pending,h=i.memoizedState;if(f!==null){r.pending=null;var S=f=f.next;do h=t(h,S.action),S=S.next;while(S!==f);Wn(h,i.memoizedState)||(xn=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),r.lastRenderedState=h}return[h,a]}function td(){}function nd(t,i){var r=Mt,a=Un(),f=i(),h=!Wn(a.memoizedState,f);if(h&&(a.memoizedState=f,xn=!0),a=a.queue,pu(sd.bind(null,r,a,t),[t]),a.getSnapshot!==i||h||Vt!==null&&Vt.memoizedState.tag&1){if(r.flags|=2048,io(9,rd.bind(null,r,a,f,i),void 0,null),Gt===null)throw Error(n(349));(fr&30)!==0||id(r,i,f)}return f}function id(t,i,r){t.flags|=16384,t={getSnapshot:i,value:r},i=Mt.updateQueue,i===null?(i={lastEffect:null,stores:null},Mt.updateQueue=i,i.stores=[t]):(r=i.stores,r===null?i.stores=[t]:r.push(t))}function rd(t,i,r,a){i.value=r,i.getSnapshot=a,od(i)&&ad(t)}function sd(t,i,r){return r(function(){od(i)&&ad(t)})}function od(t){var i=t.getSnapshot;t=t.value;try{var r=i();return!Wn(t,r)}catch{return!0}}function ad(t){var i=gi(t,1);i!==null&&Yn(i,t,1,-1)}function ld(t){var i=si();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:no,lastRenderedState:t},i.queue=t,t=t.dispatch=Tg.bind(null,Mt,t),[i.memoizedState,t]}function io(t,i,r,a){return t={tag:t,create:i,destroy:r,deps:a,next:null},i=Mt.updateQueue,i===null?(i={lastEffect:null,stores:null},Mt.updateQueue=i,i.lastEffect=t.next=t):(r=i.lastEffect,r===null?i.lastEffect=t.next=t:(a=r.next,r.next=t,t.next=a,i.lastEffect=t)),t}function ud(){return Un().memoizedState}function fa(t,i,r,a){var f=si();Mt.flags|=t,f.memoizedState=io(1|i,r,void 0,a===void 0?null:a)}function da(t,i,r,a){var f=Un();a=a===void 0?null:a;var h=void 0;if(Nt!==null){var S=Nt.memoizedState;if(h=S.destroy,a!==null&&uu(a,S.deps)){f.memoizedState=io(i,r,h,a);return}}Mt.flags|=t,f.memoizedState=io(1|i,r,h,a)}function cd(t,i){return fa(8390656,8,t,i)}function pu(t,i){return da(2048,8,t,i)}function fd(t,i){return da(4,2,t,i)}function dd(t,i){return da(4,4,t,i)}function hd(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function pd(t,i,r){return r=r!=null?r.concat([t]):null,da(4,4,hd.bind(null,i,t),r)}function mu(){}function md(t,i){var r=Un();i=i===void 0?null:i;var a=r.memoizedState;return a!==null&&i!==null&&uu(i,a[1])?a[0]:(r.memoizedState=[t,i],t)}function gd(t,i){var r=Un();i=i===void 0?null:i;var a=r.memoizedState;return a!==null&&i!==null&&uu(i,a[1])?a[0]:(t=t(),r.memoizedState=[t,i],t)}function vd(t,i,r){return(fr&21)===0?(t.baseState&&(t.baseState=!1,xn=!0),t.memoizedState=r):(Wn(r,i)||(r=jc(),Mt.lanes|=r,dr|=r,t.baseState=!0),i)}function wg(t,i){var r=ot;ot=r!==0&&4>r?r:4,t(!0);var a=lu.transition;lu.transition={};try{t(!1),i()}finally{ot=r,lu.transition=a}}function _d(){return Un().memoizedState}function Eg(t,i,r){var a=Wi(t);if(r={lane:a,action:r,hasEagerState:!1,eagerState:null,next:null},xd(t))yd(i,r);else if(r=Zf(t,i,r,a),r!==null){var f=cn();Yn(r,t,a,f),Sd(r,i,a)}}function Tg(t,i,r){var a=Wi(t),f={lane:a,action:r,hasEagerState:!1,eagerState:null,next:null};if(xd(t))yd(i,f);else{var h=t.alternate;if(t.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var S=i.lastRenderedState,P=h(S,r);if(f.hasEagerState=!0,f.eagerState=P,Wn(P,S)){var z=i.interleaved;z===null?(f.next=f,nu(i)):(f.next=z.next,z.next=f),i.interleaved=f;return}}catch{}finally{}r=Zf(t,i,f,a),r!==null&&(f=cn(),Yn(r,t,a,f),Sd(r,i,a))}}function xd(t){var i=t.alternate;return t===Mt||i!==null&&i===Mt}function yd(t,i){eo=ca=!0;var r=t.pending;r===null?i.next=i:(i.next=r.next,r.next=i),t.pending=i}function Sd(t,i,r){if((r&4194240)!==0){var a=i.lanes;a&=t.pendingLanes,r|=a,i.lanes=r,vl(t,r)}}var ha={readContext:zn,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useInsertionEffect:tn,useLayoutEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useMutableSource:tn,useSyncExternalStore:tn,useId:tn,unstable_isNewReconciler:!1},Cg={readContext:zn,useCallback:function(t,i){return si().memoizedState=[t,i===void 0?null:i],t},useContext:zn,useEffect:cd,useImperativeHandle:function(t,i,r){return r=r!=null?r.concat([t]):null,fa(4194308,4,hd.bind(null,i,t),r)},useLayoutEffect:function(t,i){return fa(4194308,4,t,i)},useInsertionEffect:function(t,i){return fa(4,2,t,i)},useMemo:function(t,i){var r=si();return i=i===void 0?null:i,t=t(),r.memoizedState=[t,i],t},useReducer:function(t,i,r){var a=si();return i=r!==void 0?r(i):i,a.memoizedState=a.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},a.queue=t,t=t.dispatch=Eg.bind(null,Mt,t),[a.memoizedState,t]},useRef:function(t){var i=si();return t={current:t},i.memoizedState=t},useState:ld,useDebugValue:mu,useDeferredValue:function(t){return si().memoizedState=t},useTransition:function(){var t=ld(!1),i=t[0];return t=wg.bind(null,t[1]),si().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,r){var a=Mt,f=si();if(_t){if(r===void 0)throw Error(n(407));r=r()}else{if(r=i(),Gt===null)throw Error(n(349));(fr&30)!==0||id(a,i,r)}f.memoizedState=r;var h={value:r,getSnapshot:i};return f.queue=h,cd(sd.bind(null,a,h,t),[t]),a.flags|=2048,io(9,rd.bind(null,a,h,r,i),void 0,null),r},useId:function(){var t=si(),i=Gt.identifierPrefix;if(_t){var r=mi,a=pi;r=(a&~(1<<32-pt(a)-1)).toString(32)+r,i=":"+i+"R"+r,r=to++,0<r&&(i+="H"+r.toString(32)),i+=":"}else r=Mg++,i=":"+i+"r"+r.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},bg={readContext:zn,useCallback:md,useContext:zn,useEffect:pu,useImperativeHandle:pd,useInsertionEffect:fd,useLayoutEffect:dd,useMemo:gd,useReducer:du,useRef:ud,useState:function(){return du(no)},useDebugValue:mu,useDeferredValue:function(t){var i=Un();return vd(i,Nt.memoizedState,t)},useTransition:function(){var t=du(no)[0],i=Un().memoizedState;return[t,i]},useMutableSource:td,useSyncExternalStore:nd,useId:_d,unstable_isNewReconciler:!1},Ag={readContext:zn,useCallback:md,useContext:zn,useEffect:pu,useImperativeHandle:pd,useInsertionEffect:fd,useLayoutEffect:dd,useMemo:gd,useReducer:hu,useRef:ud,useState:function(){return hu(no)},useDebugValue:mu,useDeferredValue:function(t){var i=Un();return Nt===null?i.memoizedState=t:vd(i,Nt.memoizedState,t)},useTransition:function(){var t=hu(no)[0],i=Un().memoizedState;return[t,i]},useMutableSource:td,useSyncExternalStore:nd,useId:_d,unstable_isNewReconciler:!1};function Xn(t,i){if(t&&t.defaultProps){i=j({},i),t=t.defaultProps;for(var r in t)i[r]===void 0&&(i[r]=t[r]);return i}return i}function gu(t,i,r,a){i=t.memoizedState,r=r(a,i),r=r==null?i:j({},i,r),t.memoizedState=r,t.lanes===0&&(t.updateQueue.baseState=r)}var pa={isMounted:function(t){return(t=t._reactInternals)?je(t)===t:!1},enqueueSetState:function(t,i,r){t=t._reactInternals;var a=cn(),f=Wi(t),h=vi(a,f);h.payload=i,r!=null&&(h.callback=r),i=Oi(t,h,f),i!==null&&(Yn(i,t,f,a),oa(i,t,f))},enqueueReplaceState:function(t,i,r){t=t._reactInternals;var a=cn(),f=Wi(t),h=vi(a,f);h.tag=1,h.payload=i,r!=null&&(h.callback=r),i=Oi(t,h,f),i!==null&&(Yn(i,t,f,a),oa(i,t,f))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var r=cn(),a=Wi(t),f=vi(r,a);f.tag=2,i!=null&&(f.callback=i),i=Oi(t,f,a),i!==null&&(Yn(i,t,a,r),oa(i,t,a))}};function Md(t,i,r,a,f,h,S){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,h,S):i.prototype&&i.prototype.isPureReactComponent?!Ws(r,a)||!Ws(f,h):!0}function wd(t,i,r){var a=!1,f=ki,h=i.contextType;return typeof h=="object"&&h!==null?h=zn(h):(f=_n(i)?or:en.current,a=i.contextTypes,h=(a=a!=null)?Wr(t,f):ki),i=new i(r,h),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=pa,t.stateNode=i,i._reactInternals=t,a&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=f,t.__reactInternalMemoizedMaskedChildContext=h),i}function Ed(t,i,r,a){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(r,a),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(r,a),i.state!==t&&pa.enqueueReplaceState(i,i.state,null)}function vu(t,i,r,a){var f=t.stateNode;f.props=r,f.state=t.memoizedState,f.refs={},iu(t);var h=i.contextType;typeof h=="object"&&h!==null?f.context=zn(h):(h=_n(i)?or:en.current,f.context=Wr(t,h)),f.state=t.memoizedState,h=i.getDerivedStateFromProps,typeof h=="function"&&(gu(t,i,h,r),f.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&pa.enqueueReplaceState(f,f.state,null),aa(t,r,f,a),f.state=t.memoizedState),typeof f.componentDidMount=="function"&&(t.flags|=4194308)}function Kr(t,i){try{var r="",a=i;do r+=W(a),a=a.return;while(a);var f=r}catch(h){f=`
Error generating stack: `+h.message+`
`+h.stack}return{value:t,source:i,stack:f,digest:null}}function _u(t,i,r){return{value:t,source:null,stack:r??null,digest:i??null}}function xu(t,i){try{console.error(i.value)}catch(r){setTimeout(function(){throw r})}}var Lg=typeof WeakMap=="function"?WeakMap:Map;function Td(t,i,r){r=vi(-1,r),r.tag=3,r.payload={element:null};var a=i.value;return r.callback=function(){Sa||(Sa=!0,Nu=a),xu(t,i)},r}function Cd(t,i,r){r=vi(-1,r),r.tag=3;var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var f=i.value;r.payload=function(){return a(f)},r.callback=function(){xu(t,i)}}var h=t.stateNode;return h!==null&&typeof h.componentDidCatch=="function"&&(r.callback=function(){xu(t,i),typeof a!="function"&&(Vi===null?Vi=new Set([this]):Vi.add(this));var S=i.stack;this.componentDidCatch(i.value,{componentStack:S!==null?S:""})}),r}function bd(t,i,r){var a=t.pingCache;if(a===null){a=t.pingCache=new Lg;var f=new Set;a.set(i,f)}else f=a.get(i),f===void 0&&(f=new Set,a.set(i,f));f.has(r)||(f.add(r),t=Wg.bind(null,t,i,r),i.then(t,t))}function Ad(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function Ld(t,i,r,a,f){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(i=vi(-1,1),i.tag=2,Oi(r,i,1))),r.lanes|=1),t):(t.flags|=65536,t.lanes=f,t)}var Rg=A.ReactCurrentOwner,xn=!1;function un(t,i,r,a){i.child=t===null?$f(i,null,r,a):qr(i,t.child,r,a)}function Rd(t,i,r,a,f){r=r.render;var h=i.ref;return $r(i,f),a=cu(t,i,r,a,h,f),r=fu(),t!==null&&!xn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,_i(t,i,f)):(_t&&r&&ql(i),i.flags|=1,un(t,i,a,f),i.child)}function Pd(t,i,r,a,f){if(t===null){var h=r.type;return typeof h=="function"&&!Vu(h)&&h.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(i.tag=15,i.type=h,Dd(t,i,h,a,f)):(t=ba(r.type,null,a,i,i.mode,f),t.ref=i.ref,t.return=i,i.child=t)}if(h=t.child,(t.lanes&f)===0){var S=h.memoizedProps;if(r=r.compare,r=r!==null?r:Ws,r(S,a)&&t.ref===i.ref)return _i(t,i,f)}return i.flags|=1,t=Xi(h,a),t.ref=i.ref,t.return=i,i.child=t}function Dd(t,i,r,a,f){if(t!==null){var h=t.memoizedProps;if(Ws(h,a)&&t.ref===i.ref)if(xn=!1,i.pendingProps=a=h,(t.lanes&f)!==0)(t.flags&131072)!==0&&(xn=!0);else return i.lanes=t.lanes,_i(t,i,f)}return yu(t,i,r,a,f)}function Id(t,i,r){var a=i.pendingProps,f=a.children,h=t!==null?t.memoizedState:null;if(a.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},ft(Jr,bn),bn|=r;else{if((r&1073741824)===0)return t=h!==null?h.baseLanes|r:r,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,ft(Jr,bn),bn|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=h!==null?h.baseLanes:r,ft(Jr,bn),bn|=a}else h!==null?(a=h.baseLanes|r,i.memoizedState=null):a=r,ft(Jr,bn),bn|=a;return un(t,i,f,r),i.child}function Nd(t,i){var r=i.ref;(t===null&&r!==null||t!==null&&t.ref!==r)&&(i.flags|=512,i.flags|=2097152)}function yu(t,i,r,a,f){var h=_n(r)?or:en.current;return h=Wr(i,h),$r(i,f),r=cu(t,i,r,a,h,f),a=fu(),t!==null&&!xn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~f,_i(t,i,f)):(_t&&a&&ql(i),i.flags|=1,un(t,i,r,f),i.child)}function Fd(t,i,r,a,f){if(_n(r)){var h=!0;Qo(i)}else h=!1;if($r(i,f),i.stateNode===null)ga(t,i),wd(i,r,a),vu(i,r,a,f),a=!0;else if(t===null){var S=i.stateNode,P=i.memoizedProps;S.props=P;var z=S.context,Q=r.contextType;typeof Q=="object"&&Q!==null?Q=zn(Q):(Q=_n(r)?or:en.current,Q=Wr(i,Q));var pe=r.getDerivedStateFromProps,ge=typeof pe=="function"||typeof S.getSnapshotBeforeUpdate=="function";ge||typeof S.UNSAFE_componentWillReceiveProps!="function"&&typeof S.componentWillReceiveProps!="function"||(P!==a||z!==Q)&&Ed(i,S,a,Q),Ui=!1;var he=i.memoizedState;S.state=he,aa(i,a,S,f),z=i.memoizedState,P!==a||he!==z||vn.current||Ui?(typeof pe=="function"&&(gu(i,r,pe,a),z=i.memoizedState),(P=Ui||Md(i,r,P,a,he,z,Q))?(ge||typeof S.UNSAFE_componentWillMount!="function"&&typeof S.componentWillMount!="function"||(typeof S.componentWillMount=="function"&&S.componentWillMount(),typeof S.UNSAFE_componentWillMount=="function"&&S.UNSAFE_componentWillMount()),typeof S.componentDidMount=="function"&&(i.flags|=4194308)):(typeof S.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=a,i.memoizedState=z),S.props=a,S.state=z,S.context=Q,a=P):(typeof S.componentDidMount=="function"&&(i.flags|=4194308),a=!1)}else{S=i.stateNode,Kf(t,i),P=i.memoizedProps,Q=i.type===i.elementType?P:Xn(i.type,P),S.props=Q,ge=i.pendingProps,he=S.context,z=r.contextType,typeof z=="object"&&z!==null?z=zn(z):(z=_n(r)?or:en.current,z=Wr(i,z));var be=r.getDerivedStateFromProps;(pe=typeof be=="function"||typeof S.getSnapshotBeforeUpdate=="function")||typeof S.UNSAFE_componentWillReceiveProps!="function"&&typeof S.componentWillReceiveProps!="function"||(P!==ge||he!==z)&&Ed(i,S,a,z),Ui=!1,he=i.memoizedState,S.state=he,aa(i,a,S,f);var Pe=i.memoizedState;P!==ge||he!==Pe||vn.current||Ui?(typeof be=="function"&&(gu(i,r,be,a),Pe=i.memoizedState),(Q=Ui||Md(i,r,Q,a,he,Pe,z)||!1)?(pe||typeof S.UNSAFE_componentWillUpdate!="function"&&typeof S.componentWillUpdate!="function"||(typeof S.componentWillUpdate=="function"&&S.componentWillUpdate(a,Pe,z),typeof S.UNSAFE_componentWillUpdate=="function"&&S.UNSAFE_componentWillUpdate(a,Pe,z)),typeof S.componentDidUpdate=="function"&&(i.flags|=4),typeof S.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof S.componentDidUpdate!="function"||P===t.memoizedProps&&he===t.memoizedState||(i.flags|=4),typeof S.getSnapshotBeforeUpdate!="function"||P===t.memoizedProps&&he===t.memoizedState||(i.flags|=1024),i.memoizedProps=a,i.memoizedState=Pe),S.props=a,S.state=Pe,S.context=z,a=Q):(typeof S.componentDidUpdate!="function"||P===t.memoizedProps&&he===t.memoizedState||(i.flags|=4),typeof S.getSnapshotBeforeUpdate!="function"||P===t.memoizedProps&&he===t.memoizedState||(i.flags|=1024),a=!1)}return Su(t,i,r,a,h,f)}function Su(t,i,r,a,f,h){Nd(t,i);var S=(i.flags&128)!==0;if(!a&&!S)return f&&Bf(i,r,!1),_i(t,i,h);a=i.stateNode,Rg.current=i;var P=S&&typeof r.getDerivedStateFromError!="function"?null:a.render();return i.flags|=1,t!==null&&S?(i.child=qr(i,t.child,null,h),i.child=qr(i,null,P,h)):un(t,i,P,h),i.memoizedState=a.state,f&&Bf(i,r,!0),i.child}function kd(t){var i=t.stateNode;i.pendingContext?Uf(t,i.pendingContext,i.pendingContext!==i.context):i.context&&Uf(t,i.context,!1),ru(t,i.containerInfo)}function zd(t,i,r,a,f){return jr(),Kl(f),i.flags|=256,un(t,i,r,a),i.child}var Mu={dehydrated:null,treeContext:null,retryLane:0};function wu(t){return{baseLanes:t,cachePool:null,transitions:null}}function Ud(t,i,r){var a=i.pendingProps,f=St.current,h=!1,S=(i.flags&128)!==0,P;if((P=S)||(P=t!==null&&t.memoizedState===null?!1:(f&2)!==0),P?(h=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(f|=1),ft(St,f&1),t===null)return Zl(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(S=a.children,t=a.fallback,h?(a=i.mode,h=i.child,S={mode:"hidden",children:S},(a&1)===0&&h!==null?(h.childLanes=0,h.pendingProps=S):h=Aa(S,a,0,null),t=gr(t,a,r,null),h.return=i,t.return=i,h.sibling=t,i.child=h,i.child.memoizedState=wu(r),i.memoizedState=Mu,t):Eu(i,S));if(f=t.memoizedState,f!==null&&(P=f.dehydrated,P!==null))return Pg(t,i,S,a,P,f,r);if(h){h=a.fallback,S=i.mode,f=t.child,P=f.sibling;var z={mode:"hidden",children:a.children};return(S&1)===0&&i.child!==f?(a=i.child,a.childLanes=0,a.pendingProps=z,i.deletions=null):(a=Xi(f,z),a.subtreeFlags=f.subtreeFlags&14680064),P!==null?h=Xi(P,h):(h=gr(h,S,r,null),h.flags|=2),h.return=i,a.return=i,a.sibling=h,i.child=a,a=h,h=i.child,S=t.child.memoizedState,S=S===null?wu(r):{baseLanes:S.baseLanes|r,cachePool:null,transitions:S.transitions},h.memoizedState=S,h.childLanes=t.childLanes&~r,i.memoizedState=Mu,a}return h=t.child,t=h.sibling,a=Xi(h,{mode:"visible",children:a.children}),(i.mode&1)===0&&(a.lanes=r),a.return=i,a.sibling=null,t!==null&&(r=i.deletions,r===null?(i.deletions=[t],i.flags|=16):r.push(t)),i.child=a,i.memoizedState=null,a}function Eu(t,i){return i=Aa({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function ma(t,i,r,a){return a!==null&&Kl(a),qr(i,t.child,null,r),t=Eu(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function Pg(t,i,r,a,f,h,S){if(r)return i.flags&256?(i.flags&=-257,a=_u(Error(n(422))),ma(t,i,S,a)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(h=a.fallback,f=i.mode,a=Aa({mode:"visible",children:a.children},f,0,null),h=gr(h,f,S,null),h.flags|=2,a.return=i,h.return=i,a.sibling=h,i.child=a,(i.mode&1)!==0&&qr(i,t.child,null,S),i.child.memoizedState=wu(S),i.memoizedState=Mu,h);if((i.mode&1)===0)return ma(t,i,S,null);if(f.data==="$!"){if(a=f.nextSibling&&f.nextSibling.dataset,a)var P=a.dgst;return a=P,h=Error(n(419)),a=_u(h,a,void 0),ma(t,i,S,a)}if(P=(S&t.childLanes)!==0,xn||P){if(a=Gt,a!==null){switch(S&-S){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(a.suspendedLanes|S))!==0?0:f,f!==0&&f!==h.retryLane&&(h.retryLane=f,gi(t,f),Yn(a,t,f,-1))}return Bu(),a=_u(Error(n(421))),ma(t,i,S,a)}return f.data==="$?"?(i.flags|=128,i.child=t.child,i=Hg.bind(null,t),f._reactRetry=i,null):(t=h.treeContext,Cn=Ni(f.nextSibling),Tn=i,_t=!0,Hn=null,t!==null&&(Fn[kn++]=pi,Fn[kn++]=mi,Fn[kn++]=ar,pi=t.id,mi=t.overflow,ar=i),i=Eu(i,a.children),i.flags|=4096,i)}function Od(t,i,r){t.lanes|=i;var a=t.alternate;a!==null&&(a.lanes|=i),tu(t.return,i,r)}function Tu(t,i,r,a,f){var h=t.memoizedState;h===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:a,tail:r,tailMode:f}:(h.isBackwards=i,h.rendering=null,h.renderingStartTime=0,h.last=a,h.tail=r,h.tailMode=f)}function Bd(t,i,r){var a=i.pendingProps,f=a.revealOrder,h=a.tail;if(un(t,i,a.children,r),a=St.current,(a&2)!==0)a=a&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Od(t,r,i);else if(t.tag===19)Od(t,r,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}a&=1}if(ft(St,a),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(r=i.child,f=null;r!==null;)t=r.alternate,t!==null&&la(t)===null&&(f=r),r=r.sibling;r=f,r===null?(f=i.child,i.child=null):(f=r.sibling,r.sibling=null),Tu(i,!1,f,r,h);break;case"backwards":for(r=null,f=i.child,i.child=null;f!==null;){if(t=f.alternate,t!==null&&la(t)===null){i.child=f;break}t=f.sibling,f.sibling=r,r=f,f=t}Tu(i,!0,r,null,h);break;case"together":Tu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ga(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function _i(t,i,r){if(t!==null&&(i.dependencies=t.dependencies),dr|=i.lanes,(r&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,r=Xi(t,t.pendingProps),i.child=r,r.return=i;t.sibling!==null;)t=t.sibling,r=r.sibling=Xi(t,t.pendingProps),r.return=i;r.sibling=null}return i.child}function Dg(t,i,r){switch(i.tag){case 3:kd(i),jr();break;case 5:ed(i);break;case 1:_n(i.type)&&Qo(i);break;case 4:ru(i,i.stateNode.containerInfo);break;case 10:var a=i.type._context,f=i.memoizedProps.value;ft(ra,a._currentValue),a._currentValue=f;break;case 13:if(a=i.memoizedState,a!==null)return a.dehydrated!==null?(ft(St,St.current&1),i.flags|=128,null):(r&i.child.childLanes)!==0?Ud(t,i,r):(ft(St,St.current&1),t=_i(t,i,r),t!==null?t.sibling:null);ft(St,St.current&1);break;case 19:if(a=(r&i.childLanes)!==0,(t.flags&128)!==0){if(a)return Bd(t,i,r);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),ft(St,St.current),a)break;return null;case 22:case 23:return i.lanes=0,Id(t,i,r)}return _i(t,i,r)}var Vd,Cu,Gd,Wd;Vd=function(t,i){for(var r=i.child;r!==null;){if(r.tag===5||r.tag===6)t.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===i)break;for(;r.sibling===null;){if(r.return===null||r.return===i)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},Cu=function(){},Gd=function(t,i,r,a){var f=t.memoizedProps;if(f!==a){t=i.stateNode,cr(ri.current);var h=null;switch(r){case"input":f=Dt(t,f),a=Dt(t,a),h=[];break;case"select":f=j({},f,{value:void 0}),a=j({},a,{value:void 0}),h=[];break;case"textarea":f=R(t,f),a=R(t,a),h=[];break;default:typeof f.onClick!="function"&&typeof a.onClick=="function"&&(t.onclick=$o)}tt(r,a);var S;r=null;for(Q in f)if(!a.hasOwnProperty(Q)&&f.hasOwnProperty(Q)&&f[Q]!=null)if(Q==="style"){var P=f[Q];for(S in P)P.hasOwnProperty(S)&&(r||(r={}),r[S]="")}else Q!=="dangerouslySetInnerHTML"&&Q!=="children"&&Q!=="suppressContentEditableWarning"&&Q!=="suppressHydrationWarning"&&Q!=="autoFocus"&&(o.hasOwnProperty(Q)?h||(h=[]):(h=h||[]).push(Q,null));for(Q in a){var z=a[Q];if(P=f?.[Q],a.hasOwnProperty(Q)&&z!==P&&(z!=null||P!=null))if(Q==="style")if(P){for(S in P)!P.hasOwnProperty(S)||z&&z.hasOwnProperty(S)||(r||(r={}),r[S]="");for(S in z)z.hasOwnProperty(S)&&P[S]!==z[S]&&(r||(r={}),r[S]=z[S])}else r||(h||(h=[]),h.push(Q,r)),r=z;else Q==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,P=P?P.__html:void 0,z!=null&&P!==z&&(h=h||[]).push(Q,z)):Q==="children"?typeof z!="string"&&typeof z!="number"||(h=h||[]).push(Q,""+z):Q!=="suppressContentEditableWarning"&&Q!=="suppressHydrationWarning"&&(o.hasOwnProperty(Q)?(z!=null&&Q==="onScroll"&&mt("scroll",t),h||P===z||(h=[])):(h=h||[]).push(Q,z))}r&&(h=h||[]).push("style",r);var Q=h;(i.updateQueue=Q)&&(i.flags|=4)}},Wd=function(t,i,r,a){r!==a&&(i.flags|=4)};function ro(t,i){if(!_t)switch(t.tailMode){case"hidden":i=t.tail;for(var r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?t.tail=null:r.sibling=null;break;case"collapsed":r=t.tail;for(var a=null;r!==null;)r.alternate!==null&&(a=r),r=r.sibling;a===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function nn(t){var i=t.alternate!==null&&t.alternate.child===t.child,r=0,a=0;if(i)for(var f=t.child;f!==null;)r|=f.lanes|f.childLanes,a|=f.subtreeFlags&14680064,a|=f.flags&14680064,f.return=t,f=f.sibling;else for(f=t.child;f!==null;)r|=f.lanes|f.childLanes,a|=f.subtreeFlags,a|=f.flags,f.return=t,f=f.sibling;return t.subtreeFlags|=a,t.childLanes=r,i}function Ig(t,i,r){var a=i.pendingProps;switch(Yl(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return nn(i),null;case 1:return _n(i.type)&&Ko(),nn(i),null;case 3:return a=i.stateNode,Zr(),gt(vn),gt(en),au(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(na(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Hn!==null&&(zu(Hn),Hn=null))),Cu(t,i),nn(i),null;case 5:su(i);var f=cr(Js.current);if(r=i.type,t!==null&&i.stateNode!=null)Gd(t,i,r,a,f),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!a){if(i.stateNode===null)throw Error(n(166));return nn(i),null}if(t=cr(ri.current),na(i)){a=i.stateNode,r=i.type;var h=i.memoizedProps;switch(a[ii]=i,a[Ys]=h,t=(i.mode&1)!==0,r){case"dialog":mt("cancel",a),mt("close",a);break;case"iframe":case"object":case"embed":mt("load",a);break;case"video":case"audio":for(f=0;f<Xs.length;f++)mt(Xs[f],a);break;case"source":mt("error",a);break;case"img":case"image":case"link":mt("error",a),mt("load",a);break;case"details":mt("toggle",a);break;case"input":gn(a,h),mt("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!h.multiple},mt("invalid",a);break;case"textarea":w(a,h),mt("invalid",a)}tt(r,h),f=null;for(var S in h)if(h.hasOwnProperty(S)){var P=h[S];S==="children"?typeof P=="string"?a.textContent!==P&&(h.suppressHydrationWarning!==!0&&Yo(a.textContent,P,t),f=["children",P]):typeof P=="number"&&a.textContent!==""+P&&(h.suppressHydrationWarning!==!0&&Yo(a.textContent,P,t),f=["children",""+P]):o.hasOwnProperty(S)&&P!=null&&S==="onScroll"&&mt("scroll",a)}switch(r){case"input":Ye(a),dt(a,h,!0);break;case"textarea":Ye(a),Me(a);break;case"select":case"option":break;default:typeof h.onClick=="function"&&(a.onclick=$o)}a=f,i.updateQueue=a,a!==null&&(i.flags|=4)}else{S=f.nodeType===9?f:f.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=we(r)),t==="http://www.w3.org/1999/xhtml"?r==="script"?(t=S.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof a.is=="string"?t=S.createElement(r,{is:a.is}):(t=S.createElement(r),r==="select"&&(S=t,a.multiple?S.multiple=!0:a.size&&(S.size=a.size))):t=S.createElementNS(t,r),t[ii]=i,t[Ys]=a,Vd(t,i,!1,!1),i.stateNode=t;e:{switch(S=ct(r,a),r){case"dialog":mt("cancel",t),mt("close",t),f=a;break;case"iframe":case"object":case"embed":mt("load",t),f=a;break;case"video":case"audio":for(f=0;f<Xs.length;f++)mt(Xs[f],t);f=a;break;case"source":mt("error",t),f=a;break;case"img":case"image":case"link":mt("error",t),mt("load",t),f=a;break;case"details":mt("toggle",t),f=a;break;case"input":gn(t,a),f=Dt(t,a),mt("invalid",t);break;case"option":f=a;break;case"select":t._wrapperState={wasMultiple:!!a.multiple},f=j({},a,{value:void 0}),mt("invalid",t);break;case"textarea":w(t,a),f=R(t,a),mt("invalid",t);break;default:f=a}tt(r,f),P=f;for(h in P)if(P.hasOwnProperty(h)){var z=P[h];h==="style"?Ve(t,z):h==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&Ae(t,z)):h==="children"?typeof z=="string"?(r!=="textarea"||z!=="")&&fe(t,z):typeof z=="number"&&fe(t,""+z):h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&h!=="autoFocus"&&(o.hasOwnProperty(h)?z!=null&&h==="onScroll"&&mt("scroll",t):z!=null&&E(t,h,z,S))}switch(r){case"input":Ye(t),dt(t,a,!1);break;case"textarea":Ye(t),Me(t);break;case"option":a.value!=null&&t.setAttribute("value",""+_e(a.value));break;case"select":t.multiple=!!a.multiple,h=a.value,h!=null?Ut(t,!!a.multiple,h,!1):a.defaultValue!=null&&Ut(t,!!a.multiple,a.defaultValue,!0);break;default:typeof f.onClick=="function"&&(t.onclick=$o)}switch(r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return nn(i),null;case 6:if(t&&i.stateNode!=null)Wd(t,i,t.memoizedProps,a);else{if(typeof a!="string"&&i.stateNode===null)throw Error(n(166));if(r=cr(Js.current),cr(ri.current),na(i)){if(a=i.stateNode,r=i.memoizedProps,a[ii]=i,(h=a.nodeValue!==r)&&(t=Tn,t!==null))switch(t.tag){case 3:Yo(a.nodeValue,r,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Yo(a.nodeValue,r,(t.mode&1)!==0)}h&&(i.flags|=4)}else a=(r.nodeType===9?r:r.ownerDocument).createTextNode(a),a[ii]=i,i.stateNode=a}return nn(i),null;case 13:if(gt(St),a=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(_t&&Cn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)jf(),jr(),i.flags|=98560,h=!1;else if(h=na(i),a!==null&&a.dehydrated!==null){if(t===null){if(!h)throw Error(n(318));if(h=i.memoizedState,h=h!==null?h.dehydrated:null,!h)throw Error(n(317));h[ii]=i}else jr(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;nn(i),h=!1}else Hn!==null&&(zu(Hn),Hn=null),h=!0;if(!h)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=r,i):(a=a!==null,a!==(t!==null&&t.memoizedState!==null)&&a&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(St.current&1)!==0?Ft===0&&(Ft=3):Bu())),i.updateQueue!==null&&(i.flags|=4),nn(i),null);case 4:return Zr(),Cu(t,i),t===null&&js(i.stateNode.containerInfo),nn(i),null;case 10:return eu(i.type._context),nn(i),null;case 17:return _n(i.type)&&Ko(),nn(i),null;case 19:if(gt(St),h=i.memoizedState,h===null)return nn(i),null;if(a=(i.flags&128)!==0,S=h.rendering,S===null)if(a)ro(h,!1);else{if(Ft!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(S=la(t),S!==null){for(i.flags|=128,ro(h,!1),a=S.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),i.subtreeFlags=0,a=r,r=i.child;r!==null;)h=r,t=a,h.flags&=14680066,S=h.alternate,S===null?(h.childLanes=0,h.lanes=t,h.child=null,h.subtreeFlags=0,h.memoizedProps=null,h.memoizedState=null,h.updateQueue=null,h.dependencies=null,h.stateNode=null):(h.childLanes=S.childLanes,h.lanes=S.lanes,h.child=S.child,h.subtreeFlags=0,h.deletions=null,h.memoizedProps=S.memoizedProps,h.memoizedState=S.memoizedState,h.updateQueue=S.updateQueue,h.type=S.type,t=S.dependencies,h.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),r=r.sibling;return ft(St,St.current&1|2),i.child}t=t.sibling}h.tail!==null&&ze()>es&&(i.flags|=128,a=!0,ro(h,!1),i.lanes=4194304)}else{if(!a)if(t=la(S),t!==null){if(i.flags|=128,a=!0,r=t.updateQueue,r!==null&&(i.updateQueue=r,i.flags|=4),ro(h,!0),h.tail===null&&h.tailMode==="hidden"&&!S.alternate&&!_t)return nn(i),null}else 2*ze()-h.renderingStartTime>es&&r!==1073741824&&(i.flags|=128,a=!0,ro(h,!1),i.lanes=4194304);h.isBackwards?(S.sibling=i.child,i.child=S):(r=h.last,r!==null?r.sibling=S:i.child=S,h.last=S)}return h.tail!==null?(i=h.tail,h.rendering=i,h.tail=i.sibling,h.renderingStartTime=ze(),i.sibling=null,r=St.current,ft(St,a?r&1|2:r&1),i):(nn(i),null);case 22:case 23:return Ou(),a=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==a&&(i.flags|=8192),a&&(i.mode&1)!==0?(bn&1073741824)!==0&&(nn(i),i.subtreeFlags&6&&(i.flags|=8192)):nn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function Ng(t,i){switch(Yl(i),i.tag){case 1:return _n(i.type)&&Ko(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return Zr(),gt(vn),gt(en),au(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return su(i),null;case 13:if(gt(St),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));jr()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return gt(St),null;case 4:return Zr(),null;case 10:return eu(i.type._context),null;case 22:case 23:return Ou(),null;case 24:return null;default:return null}}var va=!1,rn=!1,Fg=typeof WeakSet=="function"?WeakSet:Set,Le=null;function Qr(t,i){var r=t.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(a){Ct(t,i,a)}else r.current=null}function bu(t,i,r){try{r()}catch(a){Ct(t,i,a)}}var Hd=!1;function kg(t,i){if(Ol=zo,t=Mf(),Pl(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else e:{r=(r=t.ownerDocument)&&r.defaultView||window;var a=r.getSelection&&r.getSelection();if(a&&a.rangeCount!==0){r=a.anchorNode;var f=a.anchorOffset,h=a.focusNode;a=a.focusOffset;try{r.nodeType,h.nodeType}catch{r=null;break e}var S=0,P=-1,z=-1,Q=0,pe=0,ge=t,he=null;t:for(;;){for(var be;ge!==r||f!==0&&ge.nodeType!==3||(P=S+f),ge!==h||a!==0&&ge.nodeType!==3||(z=S+a),ge.nodeType===3&&(S+=ge.nodeValue.length),(be=ge.firstChild)!==null;)he=ge,ge=be;for(;;){if(ge===t)break t;if(he===r&&++Q===f&&(P=S),he===h&&++pe===a&&(z=S),(be=ge.nextSibling)!==null)break;ge=he,he=ge.parentNode}ge=be}r=P===-1||z===-1?null:{start:P,end:z}}else r=null}r=r||{start:0,end:0}}else r=null;for(Bl={focusedElem:t,selectionRange:r},zo=!1,Le=i;Le!==null;)if(i=Le,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,Le=t;else for(;Le!==null;){i=Le;try{var Pe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Pe!==null){var Ie=Pe.memoizedProps,At=Pe.memoizedState,q=i.stateNode,O=q.getSnapshotBeforeUpdate(i.elementType===i.type?Ie:Xn(i.type,Ie),At);q.__reactInternalSnapshotBeforeUpdate=O}break;case 3:var Z=i.stateNode.containerInfo;Z.nodeType===1?Z.textContent="":Z.nodeType===9&&Z.documentElement&&Z.removeChild(Z.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(ye){Ct(i,i.return,ye)}if(t=i.sibling,t!==null){t.return=i.return,Le=t;break}Le=i.return}return Pe=Hd,Hd=!1,Pe}function so(t,i,r){var a=i.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var f=a=a.next;do{if((f.tag&t)===t){var h=f.destroy;f.destroy=void 0,h!==void 0&&bu(i,r,h)}f=f.next}while(f!==a)}}function _a(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var a=r.create;r.destroy=a()}r=r.next}while(r!==i)}}function Au(t){var i=t.ref;if(i!==null){var r=t.stateNode;switch(t.tag){case 5:t=r;break;default:t=r}typeof i=="function"?i(t):i.current=t}}function Xd(t){var i=t.alternate;i!==null&&(t.alternate=null,Xd(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[ii],delete i[Ys],delete i[Hl],delete i[_g],delete i[xg])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function jd(t){return t.tag===5||t.tag===3||t.tag===4}function qd(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||jd(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Lu(t,i,r){var a=t.tag;if(a===5||a===6)t=t.stateNode,i?r.nodeType===8?r.parentNode.insertBefore(t,i):r.insertBefore(t,i):(r.nodeType===8?(i=r.parentNode,i.insertBefore(t,r)):(i=r,i.appendChild(t)),r=r._reactRootContainer,r!=null||i.onclick!==null||(i.onclick=$o));else if(a!==4&&(t=t.child,t!==null))for(Lu(t,i,r),t=t.sibling;t!==null;)Lu(t,i,r),t=t.sibling}function Ru(t,i,r){var a=t.tag;if(a===5||a===6)t=t.stateNode,i?r.insertBefore(t,i):r.appendChild(t);else if(a!==4&&(t=t.child,t!==null))for(Ru(t,i,r),t=t.sibling;t!==null;)Ru(t,i,r),t=t.sibling}var jt=null,jn=!1;function Bi(t,i,r){for(r=r.child;r!==null;)Yd(t,i,r),r=r.sibling}function Yd(t,i,r){if(Bt&&typeof Bt.onCommitFiberUnmount=="function")try{Bt.onCommitFiberUnmount(Lt,r)}catch{}switch(r.tag){case 5:rn||Qr(r,i);case 6:var a=jt,f=jn;jt=null,Bi(t,i,r),jt=a,jn=f,jt!==null&&(jn?(t=jt,r=r.stateNode,t.nodeType===8?t.parentNode.removeChild(r):t.removeChild(r)):jt.removeChild(r.stateNode));break;case 18:jt!==null&&(jn?(t=jt,r=r.stateNode,t.nodeType===8?Wl(t.parentNode,r):t.nodeType===1&&Wl(t,r),zs(t)):Wl(jt,r.stateNode));break;case 4:a=jt,f=jn,jt=r.stateNode.containerInfo,jn=!0,Bi(t,i,r),jt=a,jn=f;break;case 0:case 11:case 14:case 15:if(!rn&&(a=r.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){f=a=a.next;do{var h=f,S=h.destroy;h=h.tag,S!==void 0&&((h&2)!==0||(h&4)!==0)&&bu(r,i,S),f=f.next}while(f!==a)}Bi(t,i,r);break;case 1:if(!rn&&(Qr(r,i),a=r.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=r.memoizedProps,a.state=r.memoizedState,a.componentWillUnmount()}catch(P){Ct(r,i,P)}Bi(t,i,r);break;case 21:Bi(t,i,r);break;case 22:r.mode&1?(rn=(a=rn)||r.memoizedState!==null,Bi(t,i,r),rn=a):Bi(t,i,r);break;default:Bi(t,i,r)}}function $d(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var r=t.stateNode;r===null&&(r=t.stateNode=new Fg),i.forEach(function(a){var f=Xg.bind(null,t,a);r.has(a)||(r.add(a),a.then(f,f))})}}function qn(t,i){var r=i.deletions;if(r!==null)for(var a=0;a<r.length;a++){var f=r[a];try{var h=t,S=i,P=S;e:for(;P!==null;){switch(P.tag){case 5:jt=P.stateNode,jn=!1;break e;case 3:jt=P.stateNode.containerInfo,jn=!0;break e;case 4:jt=P.stateNode.containerInfo,jn=!0;break e}P=P.return}if(jt===null)throw Error(n(160));Yd(h,S,f),jt=null,jn=!1;var z=f.alternate;z!==null&&(z.return=null),f.return=null}catch(Q){Ct(f,i,Q)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Zd(i,t),i=i.sibling}function Zd(t,i){var r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(qn(i,t),oi(t),a&4){try{so(3,t,t.return),_a(3,t)}catch(Ie){Ct(t,t.return,Ie)}try{so(5,t,t.return)}catch(Ie){Ct(t,t.return,Ie)}}break;case 1:qn(i,t),oi(t),a&512&&r!==null&&Qr(r,r.return);break;case 5:if(qn(i,t),oi(t),a&512&&r!==null&&Qr(r,r.return),t.flags&32){var f=t.stateNode;try{fe(f,"")}catch(Ie){Ct(t,t.return,Ie)}}if(a&4&&(f=t.stateNode,f!=null)){var h=t.memoizedProps,S=r!==null?r.memoizedProps:h,P=t.type,z=t.updateQueue;if(t.updateQueue=null,z!==null)try{P==="input"&&h.type==="radio"&&h.name!=null&&Xt(f,h),ct(P,S);var Q=ct(P,h);for(S=0;S<z.length;S+=2){var pe=z[S],ge=z[S+1];pe==="style"?Ve(f,ge):pe==="dangerouslySetInnerHTML"?Ae(f,ge):pe==="children"?fe(f,ge):E(f,pe,ge,Q)}switch(P){case"input":It(f,h);break;case"textarea":ae(f,h);break;case"select":var he=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!h.multiple;var be=h.value;be!=null?Ut(f,!!h.multiple,be,!1):he!==!!h.multiple&&(h.defaultValue!=null?Ut(f,!!h.multiple,h.defaultValue,!0):Ut(f,!!h.multiple,h.multiple?[]:"",!1))}f[Ys]=h}catch(Ie){Ct(t,t.return,Ie)}}break;case 6:if(qn(i,t),oi(t),a&4){if(t.stateNode===null)throw Error(n(162));f=t.stateNode,h=t.memoizedProps;try{f.nodeValue=h}catch(Ie){Ct(t,t.return,Ie)}}break;case 3:if(qn(i,t),oi(t),a&4&&r!==null&&r.memoizedState.isDehydrated)try{zs(i.containerInfo)}catch(Ie){Ct(t,t.return,Ie)}break;case 4:qn(i,t),oi(t);break;case 13:qn(i,t),oi(t),f=t.child,f.flags&8192&&(h=f.memoizedState!==null,f.stateNode.isHidden=h,!h||f.alternate!==null&&f.alternate.memoizedState!==null||(Iu=ze())),a&4&&$d(t);break;case 22:if(pe=r!==null&&r.memoizedState!==null,t.mode&1?(rn=(Q=rn)||pe,qn(i,t),rn=Q):qn(i,t),oi(t),a&8192){if(Q=t.memoizedState!==null,(t.stateNode.isHidden=Q)&&!pe&&(t.mode&1)!==0)for(Le=t,pe=t.child;pe!==null;){for(ge=Le=pe;Le!==null;){switch(he=Le,be=he.child,he.tag){case 0:case 11:case 14:case 15:so(4,he,he.return);break;case 1:Qr(he,he.return);var Pe=he.stateNode;if(typeof Pe.componentWillUnmount=="function"){a=he,r=he.return;try{i=a,Pe.props=i.memoizedProps,Pe.state=i.memoizedState,Pe.componentWillUnmount()}catch(Ie){Ct(a,r,Ie)}}break;case 5:Qr(he,he.return);break;case 22:if(he.memoizedState!==null){Jd(ge);continue}}be!==null?(be.return=he,Le=be):Jd(ge)}pe=pe.sibling}e:for(pe=null,ge=t;;){if(ge.tag===5){if(pe===null){pe=ge;try{f=ge.stateNode,Q?(h=f.style,typeof h.setProperty=="function"?h.setProperty("display","none","important"):h.display="none"):(P=ge.stateNode,z=ge.memoizedProps.style,S=z!=null&&z.hasOwnProperty("display")?z.display:null,P.style.display=He("display",S))}catch(Ie){Ct(t,t.return,Ie)}}}else if(ge.tag===6){if(pe===null)try{ge.stateNode.nodeValue=Q?"":ge.memoizedProps}catch(Ie){Ct(t,t.return,Ie)}}else if((ge.tag!==22&&ge.tag!==23||ge.memoizedState===null||ge===t)&&ge.child!==null){ge.child.return=ge,ge=ge.child;continue}if(ge===t)break e;for(;ge.sibling===null;){if(ge.return===null||ge.return===t)break e;pe===ge&&(pe=null),ge=ge.return}pe===ge&&(pe=null),ge.sibling.return=ge.return,ge=ge.sibling}}break;case 19:qn(i,t),oi(t),a&4&&$d(t);break;case 21:break;default:qn(i,t),oi(t)}}function oi(t){var i=t.flags;if(i&2){try{e:{for(var r=t.return;r!==null;){if(jd(r)){var a=r;break e}r=r.return}throw Error(n(160))}switch(a.tag){case 5:var f=a.stateNode;a.flags&32&&(fe(f,""),a.flags&=-33);var h=qd(t);Ru(t,h,f);break;case 3:case 4:var S=a.stateNode.containerInfo,P=qd(t);Lu(t,P,S);break;default:throw Error(n(161))}}catch(z){Ct(t,t.return,z)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function zg(t,i,r){Le=t,Kd(t)}function Kd(t,i,r){for(var a=(t.mode&1)!==0;Le!==null;){var f=Le,h=f.child;if(f.tag===22&&a){var S=f.memoizedState!==null||va;if(!S){var P=f.alternate,z=P!==null&&P.memoizedState!==null||rn;P=va;var Q=rn;if(va=S,(rn=z)&&!Q)for(Le=f;Le!==null;)S=Le,z=S.child,S.tag===22&&S.memoizedState!==null?eh(f):z!==null?(z.return=S,Le=z):eh(f);for(;h!==null;)Le=h,Kd(h),h=h.sibling;Le=f,va=P,rn=Q}Qd(t)}else(f.subtreeFlags&8772)!==0&&h!==null?(h.return=f,Le=h):Qd(t)}}function Qd(t){for(;Le!==null;){var i=Le;if((i.flags&8772)!==0){var r=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:rn||_a(5,i);break;case 1:var a=i.stateNode;if(i.flags&4&&!rn)if(r===null)a.componentDidMount();else{var f=i.elementType===i.type?r.memoizedProps:Xn(i.type,r.memoizedProps);a.componentDidUpdate(f,r.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var h=i.updateQueue;h!==null&&Jf(i,h,a);break;case 3:var S=i.updateQueue;if(S!==null){if(r=null,i.child!==null)switch(i.child.tag){case 5:r=i.child.stateNode;break;case 1:r=i.child.stateNode}Jf(i,S,r)}break;case 5:var P=i.stateNode;if(r===null&&i.flags&4){r=P;var z=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&r.focus();break;case"img":z.src&&(r.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var Q=i.alternate;if(Q!==null){var pe=Q.memoizedState;if(pe!==null){var ge=pe.dehydrated;ge!==null&&zs(ge)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}rn||i.flags&512&&Au(i)}catch(he){Ct(i,i.return,he)}}if(i===t){Le=null;break}if(r=i.sibling,r!==null){r.return=i.return,Le=r;break}Le=i.return}}function Jd(t){for(;Le!==null;){var i=Le;if(i===t){Le=null;break}var r=i.sibling;if(r!==null){r.return=i.return,Le=r;break}Le=i.return}}function eh(t){for(;Le!==null;){var i=Le;try{switch(i.tag){case 0:case 11:case 15:var r=i.return;try{_a(4,i)}catch(z){Ct(i,r,z)}break;case 1:var a=i.stateNode;if(typeof a.componentDidMount=="function"){var f=i.return;try{a.componentDidMount()}catch(z){Ct(i,f,z)}}var h=i.return;try{Au(i)}catch(z){Ct(i,h,z)}break;case 5:var S=i.return;try{Au(i)}catch(z){Ct(i,S,z)}}}catch(z){Ct(i,i.return,z)}if(i===t){Le=null;break}var P=i.sibling;if(P!==null){P.return=i.return,Le=P;break}Le=i.return}}var Ug=Math.ceil,xa=A.ReactCurrentDispatcher,Pu=A.ReactCurrentOwner,On=A.ReactCurrentBatchConfig,rt=0,Gt=null,Rt=null,qt=0,bn=0,Jr=Fi(0),Ft=0,oo=null,dr=0,ya=0,Du=0,ao=null,yn=null,Iu=0,es=1/0,xi=null,Sa=!1,Nu=null,Vi=null,Ma=!1,Gi=null,wa=0,lo=0,Fu=null,Ea=-1,Ta=0;function cn(){return(rt&6)!==0?ze():Ea!==-1?Ea:Ea=ze()}function Wi(t){return(t.mode&1)===0?1:(rt&2)!==0&&qt!==0?qt&-qt:Sg.transition!==null?(Ta===0&&(Ta=jc()),Ta):(t=ot,t!==0||(t=window.event,t=t===void 0?16:tf(t.type)),t)}function Yn(t,i,r,a){if(50<lo)throw lo=0,Fu=null,Error(n(185));Ds(t,r,a),((rt&2)===0||t!==Gt)&&(t===Gt&&((rt&2)===0&&(ya|=r),Ft===4&&Hi(t,qt)),Sn(t,a),r===1&&rt===0&&(i.mode&1)===0&&(es=ze()+500,Jo&&zi()))}function Sn(t,i){var r=t.callbackNode;Sm(t,i);var a=No(t,t===Gt?qt:0);if(a===0)r!==null&&Nn(r),t.callbackNode=null,t.callbackPriority=0;else if(i=a&-a,t.callbackPriority!==i){if(r!=null&&Nn(r),i===1)t.tag===0?yg(nh.bind(null,t)):Vf(nh.bind(null,t)),gg(function(){(rt&6)===0&&zi()}),r=null;else{switch(qc(a)){case 1:r=Tt;break;case 4:r=ni;break;case 16:r=ir;break;case 536870912:r=Ir;break;default:r=ir}r=ch(r,th.bind(null,t))}t.callbackPriority=i,t.callbackNode=r}}function th(t,i){if(Ea=-1,Ta=0,(rt&6)!==0)throw Error(n(327));var r=t.callbackNode;if(ts()&&t.callbackNode!==r)return null;var a=No(t,t===Gt?qt:0);if(a===0)return null;if((a&30)!==0||(a&t.expiredLanes)!==0||i)i=Ca(t,a);else{i=a;var f=rt;rt|=2;var h=rh();(Gt!==t||qt!==i)&&(xi=null,es=ze()+500,pr(t,i));do try{Vg();break}catch(P){ih(t,P)}while(!0);Jl(),xa.current=h,rt=f,Rt!==null?i=0:(Gt=null,qt=0,i=Ft)}if(i!==0){if(i===2&&(f=ml(t),f!==0&&(a=f,i=ku(t,f))),i===1)throw r=oo,pr(t,0),Hi(t,a),Sn(t,ze()),r;if(i===6)Hi(t,a);else{if(f=t.current.alternate,(a&30)===0&&!Og(f)&&(i=Ca(t,a),i===2&&(h=ml(t),h!==0&&(a=h,i=ku(t,h))),i===1))throw r=oo,pr(t,0),Hi(t,a),Sn(t,ze()),r;switch(t.finishedWork=f,t.finishedLanes=a,i){case 0:case 1:throw Error(n(345));case 2:mr(t,yn,xi);break;case 3:if(Hi(t,a),(a&130023424)===a&&(i=Iu+500-ze(),10<i)){if(No(t,0)!==0)break;if(f=t.suspendedLanes,(f&a)!==a){cn(),t.pingedLanes|=t.suspendedLanes&f;break}t.timeoutHandle=Gl(mr.bind(null,t,yn,xi),i);break}mr(t,yn,xi);break;case 4:if(Hi(t,a),(a&4194240)===a)break;for(i=t.eventTimes,f=-1;0<a;){var S=31-pt(a);h=1<<S,S=i[S],S>f&&(f=S),a&=~h}if(a=f,a=ze()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*Ug(a/1960))-a,10<a){t.timeoutHandle=Gl(mr.bind(null,t,yn,xi),a);break}mr(t,yn,xi);break;case 5:mr(t,yn,xi);break;default:throw Error(n(329))}}}return Sn(t,ze()),t.callbackNode===r?th.bind(null,t):null}function ku(t,i){var r=ao;return t.current.memoizedState.isDehydrated&&(pr(t,i).flags|=256),t=Ca(t,i),t!==2&&(i=yn,yn=r,i!==null&&zu(i)),t}function zu(t){yn===null?yn=t:yn.push.apply(yn,t)}function Og(t){for(var i=t;;){if(i.flags&16384){var r=i.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var a=0;a<r.length;a++){var f=r[a],h=f.getSnapshot;f=f.value;try{if(!Wn(h(),f))return!1}catch{return!1}}}if(r=i.child,i.subtreeFlags&16384&&r!==null)r.return=i,i=r;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Hi(t,i){for(i&=~Du,i&=~ya,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var r=31-pt(i),a=1<<r;t[r]=-1,i&=~a}}function nh(t){if((rt&6)!==0)throw Error(n(327));ts();var i=No(t,0);if((i&1)===0)return Sn(t,ze()),null;var r=Ca(t,i);if(t.tag!==0&&r===2){var a=ml(t);a!==0&&(i=a,r=ku(t,a))}if(r===1)throw r=oo,pr(t,0),Hi(t,i),Sn(t,ze()),r;if(r===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,mr(t,yn,xi),Sn(t,ze()),null}function Uu(t,i){var r=rt;rt|=1;try{return t(i)}finally{rt=r,rt===0&&(es=ze()+500,Jo&&zi())}}function hr(t){Gi!==null&&Gi.tag===0&&(rt&6)===0&&ts();var i=rt;rt|=1;var r=On.transition,a=ot;try{if(On.transition=null,ot=1,t)return t()}finally{ot=a,On.transition=r,rt=i,(rt&6)===0&&zi()}}function Ou(){bn=Jr.current,gt(Jr)}function pr(t,i){t.finishedWork=null,t.finishedLanes=0;var r=t.timeoutHandle;if(r!==-1&&(t.timeoutHandle=-1,mg(r)),Rt!==null)for(r=Rt.return;r!==null;){var a=r;switch(Yl(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&Ko();break;case 3:Zr(),gt(vn),gt(en),au();break;case 5:su(a);break;case 4:Zr();break;case 13:gt(St);break;case 19:gt(St);break;case 10:eu(a.type._context);break;case 22:case 23:Ou()}r=r.return}if(Gt=t,Rt=t=Xi(t.current,null),qt=bn=i,Ft=0,oo=null,Du=ya=dr=0,yn=ao=null,ur!==null){for(i=0;i<ur.length;i++)if(r=ur[i],a=r.interleaved,a!==null){r.interleaved=null;var f=a.next,h=r.pending;if(h!==null){var S=h.next;h.next=f,a.next=S}r.pending=a}ur=null}return t}function ih(t,i){do{var r=Rt;try{if(Jl(),ua.current=ha,ca){for(var a=Mt.memoizedState;a!==null;){var f=a.queue;f!==null&&(f.pending=null),a=a.next}ca=!1}if(fr=0,Vt=Nt=Mt=null,eo=!1,to=0,Pu.current=null,r===null||r.return===null){Ft=1,oo=i,Rt=null;break}e:{var h=t,S=r.return,P=r,z=i;if(i=qt,P.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var Q=z,pe=P,ge=pe.tag;if((pe.mode&1)===0&&(ge===0||ge===11||ge===15)){var he=pe.alternate;he?(pe.updateQueue=he.updateQueue,pe.memoizedState=he.memoizedState,pe.lanes=he.lanes):(pe.updateQueue=null,pe.memoizedState=null)}var be=Ad(S);if(be!==null){be.flags&=-257,Ld(be,S,P,h,i),be.mode&1&&bd(h,Q,i),i=be,z=Q;var Pe=i.updateQueue;if(Pe===null){var Ie=new Set;Ie.add(z),i.updateQueue=Ie}else Pe.add(z);break e}else{if((i&1)===0){bd(h,Q,i),Bu();break e}z=Error(n(426))}}else if(_t&&P.mode&1){var At=Ad(S);if(At!==null){(At.flags&65536)===0&&(At.flags|=256),Ld(At,S,P,h,i),Kl(Kr(z,P));break e}}h=z=Kr(z,P),Ft!==4&&(Ft=2),ao===null?ao=[h]:ao.push(h),h=S;do{switch(h.tag){case 3:h.flags|=65536,i&=-i,h.lanes|=i;var q=Td(h,z,i);Qf(h,q);break e;case 1:P=z;var O=h.type,Z=h.stateNode;if((h.flags&128)===0&&(typeof O.getDerivedStateFromError=="function"||Z!==null&&typeof Z.componentDidCatch=="function"&&(Vi===null||!Vi.has(Z)))){h.flags|=65536,i&=-i,h.lanes|=i;var ye=Cd(h,P,i);Qf(h,ye);break e}}h=h.return}while(h!==null)}oh(r)}catch(Fe){i=Fe,Rt===r&&r!==null&&(Rt=r=r.return);continue}break}while(!0)}function rh(){var t=xa.current;return xa.current=ha,t===null?ha:t}function Bu(){(Ft===0||Ft===3||Ft===2)&&(Ft=4),Gt===null||(dr&268435455)===0&&(ya&268435455)===0||Hi(Gt,qt)}function Ca(t,i){var r=rt;rt|=2;var a=rh();(Gt!==t||qt!==i)&&(xi=null,pr(t,i));do try{Bg();break}catch(f){ih(t,f)}while(!0);if(Jl(),rt=r,xa.current=a,Rt!==null)throw Error(n(261));return Gt=null,qt=0,Ft}function Bg(){for(;Rt!==null;)sh(Rt)}function Vg(){for(;Rt!==null&&!fi();)sh(Rt)}function sh(t){var i=uh(t.alternate,t,bn);t.memoizedProps=t.pendingProps,i===null?oh(t):Rt=i,Pu.current=null}function oh(t){var i=t;do{var r=i.alternate;if(t=i.return,(i.flags&32768)===0){if(r=Ig(r,i,bn),r!==null){Rt=r;return}}else{if(r=Ng(r,i),r!==null){r.flags&=32767,Rt=r;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ft=6,Rt=null;return}}if(i=i.sibling,i!==null){Rt=i;return}Rt=i=t}while(i!==null);Ft===0&&(Ft=5)}function mr(t,i,r){var a=ot,f=On.transition;try{On.transition=null,ot=1,Gg(t,i,r,a)}finally{On.transition=f,ot=a}return null}function Gg(t,i,r,a){do ts();while(Gi!==null);if((rt&6)!==0)throw Error(n(327));r=t.finishedWork;var f=t.finishedLanes;if(r===null)return null;if(t.finishedWork=null,t.finishedLanes=0,r===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var h=r.lanes|r.childLanes;if(Mm(t,h),t===Gt&&(Rt=Gt=null,qt=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||Ma||(Ma=!0,ch(ir,function(){return ts(),null})),h=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||h){h=On.transition,On.transition=null;var S=ot;ot=1;var P=rt;rt|=4,Pu.current=null,kg(t,r),Zd(r,t),lg(Bl),zo=!!Ol,Bl=Ol=null,t.current=r,zg(r),Et(),rt=P,ot=S,On.transition=h}else t.current=r;if(Ma&&(Ma=!1,Gi=t,wa=f),h=t.pendingLanes,h===0&&(Vi=null),Ls(r.stateNode),Sn(t,ze()),i!==null)for(a=t.onRecoverableError,r=0;r<i.length;r++)f=i[r],a(f.value,{componentStack:f.stack,digest:f.digest});if(Sa)throw Sa=!1,t=Nu,Nu=null,t;return(wa&1)!==0&&t.tag!==0&&ts(),h=t.pendingLanes,(h&1)!==0?t===Fu?lo++:(lo=0,Fu=t):lo=0,zi(),null}function ts(){if(Gi!==null){var t=qc(wa),i=On.transition,r=ot;try{if(On.transition=null,ot=16>t?16:t,Gi===null)var a=!1;else{if(t=Gi,Gi=null,wa=0,(rt&6)!==0)throw Error(n(331));var f=rt;for(rt|=4,Le=t.current;Le!==null;){var h=Le,S=h.child;if((Le.flags&16)!==0){var P=h.deletions;if(P!==null){for(var z=0;z<P.length;z++){var Q=P[z];for(Le=Q;Le!==null;){var pe=Le;switch(pe.tag){case 0:case 11:case 15:so(8,pe,h)}var ge=pe.child;if(ge!==null)ge.return=pe,Le=ge;else for(;Le!==null;){pe=Le;var he=pe.sibling,be=pe.return;if(Xd(pe),pe===Q){Le=null;break}if(he!==null){he.return=be,Le=he;break}Le=be}}}var Pe=h.alternate;if(Pe!==null){var Ie=Pe.child;if(Ie!==null){Pe.child=null;do{var At=Ie.sibling;Ie.sibling=null,Ie=At}while(Ie!==null)}}Le=h}}if((h.subtreeFlags&2064)!==0&&S!==null)S.return=h,Le=S;else e:for(;Le!==null;){if(h=Le,(h.flags&2048)!==0)switch(h.tag){case 0:case 11:case 15:so(9,h,h.return)}var q=h.sibling;if(q!==null){q.return=h.return,Le=q;break e}Le=h.return}}var O=t.current;for(Le=O;Le!==null;){S=Le;var Z=S.child;if((S.subtreeFlags&2064)!==0&&Z!==null)Z.return=S,Le=Z;else e:for(S=O;Le!==null;){if(P=Le,(P.flags&2048)!==0)try{switch(P.tag){case 0:case 11:case 15:_a(9,P)}}catch(Fe){Ct(P,P.return,Fe)}if(P===S){Le=null;break e}var ye=P.sibling;if(ye!==null){ye.return=P.return,Le=ye;break e}Le=P.return}}if(rt=f,zi(),Bt&&typeof Bt.onPostCommitFiberRoot=="function")try{Bt.onPostCommitFiberRoot(Lt,t)}catch{}a=!0}return a}finally{ot=r,On.transition=i}}return!1}function ah(t,i,r){i=Kr(r,i),i=Td(t,i,1),t=Oi(t,i,1),i=cn(),t!==null&&(Ds(t,1,i),Sn(t,i))}function Ct(t,i,r){if(t.tag===3)ah(t,t,r);else for(;i!==null;){if(i.tag===3){ah(i,t,r);break}else if(i.tag===1){var a=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Vi===null||!Vi.has(a))){t=Kr(r,t),t=Cd(i,t,1),i=Oi(i,t,1),t=cn(),i!==null&&(Ds(i,1,t),Sn(i,t));break}}i=i.return}}function Wg(t,i,r){var a=t.pingCache;a!==null&&a.delete(i),i=cn(),t.pingedLanes|=t.suspendedLanes&r,Gt===t&&(qt&r)===r&&(Ft===4||Ft===3&&(qt&130023424)===qt&&500>ze()-Iu?pr(t,0):Du|=r),Sn(t,i)}function lh(t,i){i===0&&((t.mode&1)===0?i=1:(i=Io,Io<<=1,(Io&130023424)===0&&(Io=4194304)));var r=cn();t=gi(t,i),t!==null&&(Ds(t,i,r),Sn(t,r))}function Hg(t){var i=t.memoizedState,r=0;i!==null&&(r=i.retryLane),lh(t,r)}function Xg(t,i){var r=0;switch(t.tag){case 13:var a=t.stateNode,f=t.memoizedState;f!==null&&(r=f.retryLane);break;case 19:a=t.stateNode;break;default:throw Error(n(314))}a!==null&&a.delete(i),lh(t,r)}var uh;uh=function(t,i,r){if(t!==null)if(t.memoizedProps!==i.pendingProps||vn.current)xn=!0;else{if((t.lanes&r)===0&&(i.flags&128)===0)return xn=!1,Dg(t,i,r);xn=(t.flags&131072)!==0}else xn=!1,_t&&(i.flags&1048576)!==0&&Gf(i,ta,i.index);switch(i.lanes=0,i.tag){case 2:var a=i.type;ga(t,i),t=i.pendingProps;var f=Wr(i,en.current);$r(i,r),f=cu(null,i,a,t,f,r);var h=fu();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,_n(a)?(h=!0,Qo(i)):h=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,iu(i),f.updater=pa,i.stateNode=f,f._reactInternals=i,vu(i,a,t,r),i=Su(null,i,a,!0,h,r)):(i.tag=0,_t&&h&&ql(i),un(null,i,f,r),i=i.child),i;case 16:a=i.elementType;e:{switch(ga(t,i),t=i.pendingProps,f=a._init,a=f(a._payload),i.type=a,f=i.tag=qg(a),t=Xn(a,t),f){case 0:i=yu(null,i,a,t,r);break e;case 1:i=Fd(null,i,a,t,r);break e;case 11:i=Rd(null,i,a,t,r);break e;case 14:i=Pd(null,i,a,Xn(a.type,t),r);break e}throw Error(n(306,a,""))}return i;case 0:return a=i.type,f=i.pendingProps,f=i.elementType===a?f:Xn(a,f),yu(t,i,a,f,r);case 1:return a=i.type,f=i.pendingProps,f=i.elementType===a?f:Xn(a,f),Fd(t,i,a,f,r);case 3:e:{if(kd(i),t===null)throw Error(n(387));a=i.pendingProps,h=i.memoizedState,f=h.element,Kf(t,i),aa(i,a,null,r);var S=i.memoizedState;if(a=S.element,h.isDehydrated)if(h={element:a,isDehydrated:!1,cache:S.cache,pendingSuspenseBoundaries:S.pendingSuspenseBoundaries,transitions:S.transitions},i.updateQueue.baseState=h,i.memoizedState=h,i.flags&256){f=Kr(Error(n(423)),i),i=zd(t,i,a,r,f);break e}else if(a!==f){f=Kr(Error(n(424)),i),i=zd(t,i,a,r,f);break e}else for(Cn=Ni(i.stateNode.containerInfo.firstChild),Tn=i,_t=!0,Hn=null,r=$f(i,null,a,r),i.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(jr(),a===f){i=_i(t,i,r);break e}un(t,i,a,r)}i=i.child}return i;case 5:return ed(i),t===null&&Zl(i),a=i.type,f=i.pendingProps,h=t!==null?t.memoizedProps:null,S=f.children,Vl(a,f)?S=null:h!==null&&Vl(a,h)&&(i.flags|=32),Nd(t,i),un(t,i,S,r),i.child;case 6:return t===null&&Zl(i),null;case 13:return Ud(t,i,r);case 4:return ru(i,i.stateNode.containerInfo),a=i.pendingProps,t===null?i.child=qr(i,null,a,r):un(t,i,a,r),i.child;case 11:return a=i.type,f=i.pendingProps,f=i.elementType===a?f:Xn(a,f),Rd(t,i,a,f,r);case 7:return un(t,i,i.pendingProps,r),i.child;case 8:return un(t,i,i.pendingProps.children,r),i.child;case 12:return un(t,i,i.pendingProps.children,r),i.child;case 10:e:{if(a=i.type._context,f=i.pendingProps,h=i.memoizedProps,S=f.value,ft(ra,a._currentValue),a._currentValue=S,h!==null)if(Wn(h.value,S)){if(h.children===f.children&&!vn.current){i=_i(t,i,r);break e}}else for(h=i.child,h!==null&&(h.return=i);h!==null;){var P=h.dependencies;if(P!==null){S=h.child;for(var z=P.firstContext;z!==null;){if(z.context===a){if(h.tag===1){z=vi(-1,r&-r),z.tag=2;var Q=h.updateQueue;if(Q!==null){Q=Q.shared;var pe=Q.pending;pe===null?z.next=z:(z.next=pe.next,pe.next=z),Q.pending=z}}h.lanes|=r,z=h.alternate,z!==null&&(z.lanes|=r),tu(h.return,r,i),P.lanes|=r;break}z=z.next}}else if(h.tag===10)S=h.type===i.type?null:h.child;else if(h.tag===18){if(S=h.return,S===null)throw Error(n(341));S.lanes|=r,P=S.alternate,P!==null&&(P.lanes|=r),tu(S,r,i),S=h.sibling}else S=h.child;if(S!==null)S.return=h;else for(S=h;S!==null;){if(S===i){S=null;break}if(h=S.sibling,h!==null){h.return=S.return,S=h;break}S=S.return}h=S}un(t,i,f.children,r),i=i.child}return i;case 9:return f=i.type,a=i.pendingProps.children,$r(i,r),f=zn(f),a=a(f),i.flags|=1,un(t,i,a,r),i.child;case 14:return a=i.type,f=Xn(a,i.pendingProps),f=Xn(a.type,f),Pd(t,i,a,f,r);case 15:return Dd(t,i,i.type,i.pendingProps,r);case 17:return a=i.type,f=i.pendingProps,f=i.elementType===a?f:Xn(a,f),ga(t,i),i.tag=1,_n(a)?(t=!0,Qo(i)):t=!1,$r(i,r),wd(i,a,f),vu(i,a,f,r),Su(null,i,a,!0,t,r);case 19:return Bd(t,i,r);case 22:return Id(t,i,r)}throw Error(n(156,i.tag))};function ch(t,i){return Jt(t,i)}function jg(t,i,r,a){this.tag=t,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Bn(t,i,r,a){return new jg(t,i,r,a)}function Vu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function qg(t){if(typeof t=="function")return Vu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===le)return 11;if(t===ne)return 14}return 2}function Xi(t,i){var r=t.alternate;return r===null?(r=Bn(t.tag,i,t.key,t.mode),r.elementType=t.elementType,r.type=t.type,r.stateNode=t.stateNode,r.alternate=t,t.alternate=r):(r.pendingProps=i,r.type=t.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=t.flags&14680064,r.childLanes=t.childLanes,r.lanes=t.lanes,r.child=t.child,r.memoizedProps=t.memoizedProps,r.memoizedState=t.memoizedState,r.updateQueue=t.updateQueue,i=t.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},r.sibling=t.sibling,r.index=t.index,r.ref=t.ref,r}function ba(t,i,r,a,f,h){var S=2;if(a=t,typeof t=="function")Vu(t)&&(S=1);else if(typeof t=="string")S=5;else e:switch(t){case G:return gr(r.children,f,h,i);case T:S=8,f|=8;break;case k:return t=Bn(12,r,i,f|2),t.elementType=k,t.lanes=h,t;case $:return t=Bn(13,r,i,f),t.elementType=$,t.lanes=h,t;case X:return t=Bn(19,r,i,f),t.elementType=X,t.lanes=h,t;case ie:return Aa(r,f,h,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case H:S=10;break e;case oe:S=9;break e;case le:S=11;break e;case ne:S=14;break e;case de:S=16,a=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=Bn(S,r,i,f),i.elementType=t,i.type=a,i.lanes=h,i}function gr(t,i,r,a){return t=Bn(7,t,a,i),t.lanes=r,t}function Aa(t,i,r,a){return t=Bn(22,t,a,i),t.elementType=ie,t.lanes=r,t.stateNode={isHidden:!1},t}function Gu(t,i,r){return t=Bn(6,t,null,i),t.lanes=r,t}function Wu(t,i,r){return i=Bn(4,t.children!==null?t.children:[],t.key,i),i.lanes=r,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function Yg(t,i,r,a,f){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=gl(0),this.expirationTimes=gl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gl(0),this.identifierPrefix=a,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function Hu(t,i,r,a,f,h,S,P,z){return t=new Yg(t,i,r,P,z),i===1?(i=1,h===!0&&(i|=8)):i=0,h=Bn(3,null,null,i),t.current=h,h.stateNode=t,h.memoizedState={element:a,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},iu(h),t}function $g(t,i,r){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:a==null?null:""+a,children:t,containerInfo:i,implementation:r}}function fh(t){if(!t)return ki;t=t._reactInternals;e:{if(je(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(_n(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var r=t.type;if(_n(r))return Of(t,r,i)}return i}function dh(t,i,r,a,f,h,S,P,z){return t=Hu(r,a,!0,t,f,h,S,P,z),t.context=fh(null),r=t.current,a=cn(),f=Wi(r),h=vi(a,f),h.callback=i??null,Oi(r,h,f),t.current.lanes=f,Ds(t,f,a),Sn(t,a),t}function La(t,i,r,a){var f=i.current,h=cn(),S=Wi(f);return r=fh(r),i.context===null?i.context=r:i.pendingContext=r,i=vi(h,S),i.payload={element:t},a=a===void 0?null:a,a!==null&&(i.callback=a),t=Oi(f,i,S),t!==null&&(Yn(t,f,S,h),oa(t,f,S)),S}function Ra(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function hh(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var r=t.retryLane;t.retryLane=r!==0&&r<i?r:i}}function Xu(t,i){hh(t,i),(t=t.alternate)&&hh(t,i)}function Zg(){return null}var ph=typeof reportError=="function"?reportError:function(t){console.error(t)};function ju(t){this._internalRoot=t}Pa.prototype.render=ju.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));La(t,i,null,null)},Pa.prototype.unmount=ju.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;hr(function(){La(null,t,null,null)}),i[di]=null}};function Pa(t){this._internalRoot=t}Pa.prototype.unstable_scheduleHydration=function(t){if(t){var i=Zc();t={blockedOn:null,target:t,priority:i};for(var r=0;r<Pi.length&&i!==0&&i<Pi[r].priority;r++);Pi.splice(r,0,t),r===0&&Jc(t)}};function qu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Da(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function mh(){}function Kg(t,i,r,a,f){if(f){if(typeof a=="function"){var h=a;a=function(){var Q=Ra(S);h.call(Q)}}var S=dh(i,a,t,0,null,!1,!1,"",mh);return t._reactRootContainer=S,t[di]=S.current,js(t.nodeType===8?t.parentNode:t),hr(),S}for(;f=t.lastChild;)t.removeChild(f);if(typeof a=="function"){var P=a;a=function(){var Q=Ra(z);P.call(Q)}}var z=Hu(t,0,!1,null,null,!1,!1,"",mh);return t._reactRootContainer=z,t[di]=z.current,js(t.nodeType===8?t.parentNode:t),hr(function(){La(i,z,r,a)}),z}function Ia(t,i,r,a,f){var h=r._reactRootContainer;if(h){var S=h;if(typeof f=="function"){var P=f;f=function(){var z=Ra(S);P.call(z)}}La(i,S,t,f)}else S=Kg(r,i,t,f,a);return Ra(S)}Yc=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var r=Ps(i.pendingLanes);r!==0&&(vl(i,r|1),Sn(i,ze()),(rt&6)===0&&(es=ze()+500,zi()))}break;case 13:hr(function(){var a=gi(t,1);if(a!==null){var f=cn();Yn(a,t,1,f)}}),Xu(t,1)}},_l=function(t){if(t.tag===13){var i=gi(t,134217728);if(i!==null){var r=cn();Yn(i,t,134217728,r)}Xu(t,134217728)}},$c=function(t){if(t.tag===13){var i=Wi(t),r=gi(t,i);if(r!==null){var a=cn();Yn(r,t,i,a)}Xu(t,i)}},Zc=function(){return ot},Kc=function(t,i){var r=ot;try{return ot=t,i()}finally{ot=r}},se=function(t,i,r){switch(i){case"input":if(It(t,r),i=r.name,r.type==="radio"&&i!=null){for(r=t;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<r.length;i++){var a=r[i];if(a!==t&&a.form===t.form){var f=Zo(a);if(!f)throw Error(n(90));Ze(a),It(a,f)}}}break;case"textarea":ae(t,r);break;case"select":i=r.value,i!=null&&Ut(t,!!r.multiple,i,!1)}},Ot=Uu,wn=hr;var Qg={usingClientEntryPoint:!1,Events:[$s,Vr,Zo,lt,bt,Uu]},uo={findFiberByHostInstance:sr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Jg={bundleType:uo.bundleType,version:uo.version,rendererPackageName:uo.rendererPackageName,rendererConfig:uo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:A.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Je(t),t===null?null:t.stateNode},findFiberByHostInstance:uo.findFiberByHostInstance||Zg,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Na=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Na.isDisabled&&Na.supportsFiber)try{Lt=Na.inject(Jg),Bt=Na}catch{}}return Mn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Qg,Mn.createPortal=function(t,i){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!qu(i))throw Error(n(200));return $g(t,i,null,r)},Mn.createRoot=function(t,i){if(!qu(t))throw Error(n(299));var r=!1,a="",f=ph;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(a=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=Hu(t,1,!1,null,null,r,!1,a,f),t[di]=i.current,js(t.nodeType===8?t.parentNode:t),new ju(i)},Mn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=Je(i),t=t===null?null:t.stateNode,t},Mn.flushSync=function(t){return hr(t)},Mn.hydrate=function(t,i,r){if(!Da(i))throw Error(n(200));return Ia(null,t,i,!0,r)},Mn.hydrateRoot=function(t,i,r){if(!qu(t))throw Error(n(405));var a=r!=null&&r.hydratedSources||null,f=!1,h="",S=ph;if(r!=null&&(r.unstable_strictMode===!0&&(f=!0),r.identifierPrefix!==void 0&&(h=r.identifierPrefix),r.onRecoverableError!==void 0&&(S=r.onRecoverableError)),i=dh(i,null,t,1,r??null,f,!1,h,S),t[di]=i.current,js(t),a)for(t=0;t<a.length;t++)r=a[t],f=r._getVersion,f=f(r._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[r,f]:i.mutableSourceEagerHydrationData.push(r,f);return new Pa(i)},Mn.render=function(t,i,r){if(!Da(i))throw Error(n(200));return Ia(null,t,i,!1,r)},Mn.unmountComponentAtNode=function(t){if(!Da(t))throw Error(n(40));return t._reactRootContainer?(hr(function(){Ia(null,null,t,!1,function(){t._reactRootContainer=null,t[di]=null})}),!0):!1},Mn.unstable_batchedUpdates=Uu,Mn.unstable_renderSubtreeIntoContainer=function(t,i,r,a){if(!Da(r))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return Ia(t,i,r,!1,a)},Mn.version="18.3.1-next-f1338f8080-20240426",Mn}var wh;function l0(){if(wh)return Zu.exports;wh=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(e){console.error(e)}}return u(),Zu.exports=a0(),Zu.exports}var Eh;function u0(){if(Eh)return Fa;Eh=1;var u=l0();return Fa.createRoot=u.createRoot,Fa.hydrateRoot=u.hydrateRoot,Fa}var c0=u0();const f0=qp(c0);const Gc="150",d0=0,Th=1,h0=2,Yp=1,p0=2,Mo=3,er=0,Dn=1,Ki=2,Ji=0,_s=1,Ch=2,bh=3,Ah=4,m0=5,gs=100,g0=101,v0=102,Lh=103,Rh=104,_0=200,x0=201,y0=202,S0=203,$p=204,Zp=205,M0=206,w0=207,E0=208,T0=209,C0=210,b0=0,A0=1,L0=2,Dc=3,R0=4,P0=5,D0=6,I0=7,Kp=0,N0=1,F0=2,bi=0,k0=1,z0=2,U0=3,O0=4,B0=5,Qp=300,Ss=301,Ms=302,Ic=303,Nc=304,ll=306,Fc=1e3,ei=1001,kc=1002,Yt=1003,Ph=1004,Ju=1005,an=1006,V0=1007,Eo=1008,Lr=1009,G0=1010,W0=1011,Jp=1012,H0=1013,Tr=1014,Cr=1015,To=1016,X0=1017,j0=1018,xs=1020,q0=1021,ti=1023,Y0=1024,$0=1025,br=1026,ws=1027,Z0=1028,K0=1029,Q0=1030,J0=1031,ev=1033,ec=33776,tc=33777,nc=33778,ic=33779,Dh=35840,Ih=35841,Nh=35842,Fh=35843,tv=36196,kh=37492,zh=37496,Uh=37808,Oh=37809,Bh=37810,Vh=37811,Gh=37812,Wh=37813,Hh=37814,Xh=37815,jh=37816,qh=37817,Yh=37818,$h=37819,Zh=37820,Kh=37821,rc=36492,nv=36283,Qh=36284,Jh=36285,ep=36286,Rr=3e3,vt=3001,iv=3200,rv=3201,sv=0,ov=1,li="srgb",Co="srgb-linear",em="display-p3",sc=7680,av=519,tp=35044,np="300 es",zc=1035;class Ts{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(n)===-1&&s[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(n);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let l=0,d=o.length;l<d;l++)o[l].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oc=Math.PI/180,ip=180/Math.PI;function bo(){const u=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(sn[u&255]+sn[u>>8&255]+sn[u>>16&255]+sn[u>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[n&63|128]+sn[n>>8&255]+"-"+sn[n>>16&255]+sn[n>>24&255]+sn[s&255]+sn[s>>8&255]+sn[s>>16&255]+sn[s>>24&255]).toLowerCase()}function Pn(u,e,n){return Math.max(e,Math.min(n,u))}function lv(u,e){return(u%e+e)%e}function ac(u,e,n){return(1-n)*u+n*e}function rp(u){return(u&u-1)===0&&u!==0}function uv(u){return Math.pow(2,Math.floor(Math.log(u)/Math.LN2))}function ka(u,e){switch(e.constructor){case Float32Array:return u;case Uint16Array:return u/65535;case Uint8Array:return u/255;case Int16Array:return Math.max(u/32767,-1);case Int8Array:return Math.max(u/127,-1);default:throw new Error("Invalid component type.")}}function An(u,e){switch(e.constructor){case Float32Array:return u;case Uint16Array:return Math.round(u*65535);case Uint8Array:return Math.round(u*255);case Int16Array:return Math.round(u*32767);case Int8Array:return Math.round(u*127);default:throw new Error("Invalid component type.")}}class at{constructor(e=0,n=0){at.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,s=this.y,o=e.elements;return this.x=o[0]*n+o[3]*s+o[6],this.y=o[1]*n+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,s=this.y-e.y;return n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const s=Math.cos(n),o=Math.sin(n),l=this.x-e.x,d=this.y-e.y;return this.x=l*s-d*o+e.x,this.y=l*o+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pn{constructor(){pn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,n,s,o,l,d,c,p,m){const g=this.elements;return g[0]=e,g[1]=o,g[2]=c,g[3]=n,g[4]=l,g[5]=p,g[6]=s,g[7]=d,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,s=e.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(e,n,s){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const s=e.elements,o=n.elements,l=this.elements,d=s[0],c=s[3],p=s[6],m=s[1],g=s[4],x=s[7],_=s[2],M=s[5],C=s[8],y=o[0],v=o[3],b=o[6],N=o[1],E=o[4],A=o[7],I=o[2],U=o[5],G=o[8];return l[0]=d*y+c*N+p*I,l[3]=d*v+c*E+p*U,l[6]=d*b+c*A+p*G,l[1]=m*y+g*N+x*I,l[4]=m*v+g*E+x*U,l[7]=m*b+g*A+x*G,l[2]=_*y+M*N+C*I,l[5]=_*v+M*E+C*U,l[8]=_*b+M*A+C*G,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],s=e[1],o=e[2],l=e[3],d=e[4],c=e[5],p=e[6],m=e[7],g=e[8];return n*d*g-n*c*m-s*l*g+s*c*p+o*l*m-o*d*p}invert(){const e=this.elements,n=e[0],s=e[1],o=e[2],l=e[3],d=e[4],c=e[5],p=e[6],m=e[7],g=e[8],x=g*d-c*m,_=c*p-g*l,M=m*l-d*p,C=n*x+s*_+o*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/C;return e[0]=x*y,e[1]=(o*m-g*s)*y,e[2]=(c*s-o*d)*y,e[3]=_*y,e[4]=(g*n-o*p)*y,e[5]=(o*l-c*n)*y,e[6]=M*y,e[7]=(s*p-m*n)*y,e[8]=(d*n-s*l)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,s,o,l,d,c){const p=Math.cos(l),m=Math.sin(l);return this.set(s*p,s*m,-s*(p*d+m*c)+d+e,-o*m,o*p,-o*(-m*d+p*c)+c+n,0,0,1),this}scale(e,n){return this.premultiply(lc.makeScale(e,n)),this}rotate(e){return this.premultiply(lc.makeRotation(-e)),this}translate(e,n){return this.premultiply(lc.makeTranslation(e,n)),this}makeTranslation(e,n){return this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,s=e.elements;for(let o=0;o<9;o++)if(n[o]!==s[o])return!1;return!0}fromArray(e,n=0){for(let s=0;s<9;s++)this.elements[s]=e[s+n];return this}toArray(e=[],n=0){const s=this.elements;return e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2],e[n+3]=s[3],e[n+4]=s[4],e[n+5]=s[5],e[n+6]=s[6],e[n+7]=s[7],e[n+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const lc=new pn;function tm(u){for(let e=u.length-1;e>=0;--e)if(u[e]>=65535)return!0;return!1}function sl(u){return document.createElementNS("http://www.w3.org/1999/xhtml",u)}class Ao{constructor(e=0,n=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=s,this._w=o}static slerpFlat(e,n,s,o,l,d,c){let p=s[o+0],m=s[o+1],g=s[o+2],x=s[o+3];const _=l[d+0],M=l[d+1],C=l[d+2],y=l[d+3];if(c===0){e[n+0]=p,e[n+1]=m,e[n+2]=g,e[n+3]=x;return}if(c===1){e[n+0]=_,e[n+1]=M,e[n+2]=C,e[n+3]=y;return}if(x!==y||p!==_||m!==M||g!==C){let v=1-c;const b=p*_+m*M+g*C+x*y,N=b>=0?1:-1,E=1-b*b;if(E>Number.EPSILON){const I=Math.sqrt(E),U=Math.atan2(I,b*N);v=Math.sin(v*U)/I,c=Math.sin(c*U)/I}const A=c*N;if(p=p*v+_*A,m=m*v+M*A,g=g*v+C*A,x=x*v+y*A,v===1-c){const I=1/Math.sqrt(p*p+m*m+g*g+x*x);p*=I,m*=I,g*=I,x*=I}}e[n]=p,e[n+1]=m,e[n+2]=g,e[n+3]=x}static multiplyQuaternionsFlat(e,n,s,o,l,d){const c=s[o],p=s[o+1],m=s[o+2],g=s[o+3],x=l[d],_=l[d+1],M=l[d+2],C=l[d+3];return e[n]=c*C+g*x+p*M-m*_,e[n+1]=p*C+g*_+m*x-c*M,e[n+2]=m*C+g*M+c*_-p*x,e[n+3]=g*C-c*x-p*_-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,s,o){return this._x=e,this._y=n,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n){const s=e._x,o=e._y,l=e._z,d=e._order,c=Math.cos,p=Math.sin,m=c(s/2),g=c(o/2),x=c(l/2),_=p(s/2),M=p(o/2),C=p(l/2);switch(d){case"XYZ":this._x=_*g*x+m*M*C,this._y=m*M*x-_*g*C,this._z=m*g*C+_*M*x,this._w=m*g*x-_*M*C;break;case"YXZ":this._x=_*g*x+m*M*C,this._y=m*M*x-_*g*C,this._z=m*g*C-_*M*x,this._w=m*g*x+_*M*C;break;case"ZXY":this._x=_*g*x-m*M*C,this._y=m*M*x+_*g*C,this._z=m*g*C+_*M*x,this._w=m*g*x-_*M*C;break;case"ZYX":this._x=_*g*x-m*M*C,this._y=m*M*x+_*g*C,this._z=m*g*C-_*M*x,this._w=m*g*x+_*M*C;break;case"YZX":this._x=_*g*x+m*M*C,this._y=m*M*x+_*g*C,this._z=m*g*C-_*M*x,this._w=m*g*x-_*M*C;break;case"XZY":this._x=_*g*x-m*M*C,this._y=m*M*x-_*g*C,this._z=m*g*C+_*M*x,this._w=m*g*x+_*M*C;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return n!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const s=n/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,s=n[0],o=n[4],l=n[8],d=n[1],c=n[5],p=n[9],m=n[2],g=n[6],x=n[10],_=s+c+x;if(_>0){const M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(g-p)*M,this._y=(l-m)*M,this._z=(d-o)*M}else if(s>c&&s>x){const M=2*Math.sqrt(1+s-c-x);this._w=(g-p)/M,this._x=.25*M,this._y=(o+d)/M,this._z=(l+m)/M}else if(c>x){const M=2*Math.sqrt(1+c-s-x);this._w=(l-m)/M,this._x=(o+d)/M,this._y=.25*M,this._z=(p+g)/M}else{const M=2*Math.sqrt(1+x-s-c);this._w=(d-o)/M,this._x=(l+m)/M,this._y=(p+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let s=e.dot(n)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pn(this.dot(e),-1,1)))}rotateTowards(e,n){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,n/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const s=e._x,o=e._y,l=e._z,d=e._w,c=n._x,p=n._y,m=n._z,g=n._w;return this._x=s*g+d*c+o*m-l*p,this._y=o*g+d*p+l*c-s*m,this._z=l*g+d*m+s*p-o*c,this._w=d*g-s*c-o*p-l*m,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const s=this._x,o=this._y,l=this._z,d=this._w;let c=d*e._w+s*e._x+o*e._y+l*e._z;if(c<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,c=-c):this.copy(e),c>=1)return this._w=d,this._x=s,this._y=o,this._z=l,this;const p=1-c*c;if(p<=Number.EPSILON){const M=1-n;return this._w=M*d+n*this._w,this._x=M*s+n*this._x,this._y=M*o+n*this._y,this._z=M*l+n*this._z,this.normalize(),this._onChangeCallback(),this}const m=Math.sqrt(p),g=Math.atan2(m,c),x=Math.sin((1-n)*g)/m,_=Math.sin(n*g)/m;return this._w=d*x+this._w*_,this._x=s*x+this._x*_,this._y=o*x+this._y*_,this._z=l*x+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,n,s){return this.copy(e).slerp(n,s)}random(){const e=Math.random(),n=Math.sqrt(1-e),s=Math.sqrt(e),o=2*Math.PI*Math.random(),l=2*Math.PI*Math.random();return this.set(n*Math.cos(o),s*Math.sin(l),s*Math.cos(l),n*Math.sin(o))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ee{constructor(e=0,n=0,s=0){ee.prototype.isVector3=!0,this.x=e,this.y=n,this.z=s}set(e,n,s){return s===void 0&&(s=this.z),this.x=e,this.y=n,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(sp.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(sp.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*n+l[3]*s+l[6]*o,this.y=l[1]*n+l[4]*s+l[7]*o,this.z=l[2]*n+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,s=this.y,o=this.z,l=e.elements,d=1/(l[3]*n+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*n+l[4]*s+l[8]*o+l[12])*d,this.y=(l[1]*n+l[5]*s+l[9]*o+l[13])*d,this.z=(l[2]*n+l[6]*s+l[10]*o+l[14])*d,this}applyQuaternion(e){const n=this.x,s=this.y,o=this.z,l=e.x,d=e.y,c=e.z,p=e.w,m=p*n+d*o-c*s,g=p*s+c*n-l*o,x=p*o+l*s-d*n,_=-l*n-d*s-c*o;return this.x=m*p+_*-l+g*-c-x*-d,this.y=g*p+_*-d+x*-l-m*-c,this.z=x*p+_*-c+m*-d-g*-l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*n+l[4]*s+l[8]*o,this.y=l[1]*n+l[5]*s+l[9]*o,this.z=l[2]*n+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this.z=e.z+(n.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const s=e.x,o=e.y,l=e.z,d=n.x,c=n.y,p=n.z;return this.x=o*p-l*c,this.y=l*d-s*p,this.z=s*c-o*d,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const s=e.dot(this)/n;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return uc.copy(this).projectOnVector(e),this.sub(uc)}reflect(e){return this.sub(uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(e)/n;return Math.acos(Pn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return n*n+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,s){const o=Math.sin(n)*e;return this.x=o*Math.sin(s),this.y=Math.cos(n)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,s){return this.x=e*Math.sin(n),this.y=s,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=s,this.z=o,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,s=Math.sqrt(1-e**2);return this.x=s*Math.cos(n),this.y=s*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const uc=new ee,sp=new Ao;function ys(u){return u<.04045?u*.0773993808:Math.pow(u*.9478672986+.0521327014,2.4)}function cc(u){return u<.0031308?u*12.92:1.055*Math.pow(u,.41666)-.055}const cv=new pn().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),fv=new pn().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]),Qi=new ee;function dv(u){return u.convertSRGBToLinear(),Qi.set(u.r,u.g,u.b).applyMatrix3(fv),u.setRGB(Qi.x,Qi.y,Qi.z)}function hv(u){return Qi.set(u.r,u.g,u.b).applyMatrix3(cv),u.setRGB(Qi.x,Qi.y,Qi.z).convertLinearToSRGB()}const pv={[Co]:u=>u,[li]:u=>u.convertSRGBToLinear(),[em]:dv},mv={[Co]:u=>u,[li]:u=>u.convertLinearToSRGB(),[em]:hv},fn={enabled:!1,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(u){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!u},get workingColorSpace(){return Co},set workingColorSpace(u){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(u,e,n){if(this.enabled===!1||e===n||!e||!n)return u;const s=pv[e],o=mv[n];if(s===void 0||o===void 0)throw new Error(`Unsupported color space conversion, "${e}" to "${n}".`);return o(s(u))},fromWorkingColorSpace:function(u,e){return this.convert(u,this.workingColorSpace,e)},toWorkingColorSpace:function(u,e){return this.convert(u,e,this.workingColorSpace)}};let ns;class nm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=sl("canvas")),ns.width=e.width,ns.height=e.height;const s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=sl("canvas");n.width=e.width,n.height=e.height;const s=n.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let d=0;d<l.length;d++)l[d]=ys(l[d]/255)*255;return s.putImageData(o,0,0),n}else if(e.data){const n=e.data.slice(0);for(let s=0;s<n.length;s++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[s]=Math.floor(ys(n[s]/255)*255):n[s]=ys(n[s]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}class im{constructor(e=null){this.isSource=!0,this.uuid=bo(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let d=0,c=o.length;d<c;d++)o[d].isDataTexture?l.push(fc(o[d].image)):l.push(fc(o[d]))}else l=fc(o);s.url=l}return n||(e.images[this.uuid]=s),s}}function fc(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap?nm.getDataURL(u):u.data?{data:Array.from(u.data),width:u.width,height:u.height,type:u.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gv=0;class mn extends Ts{constructor(e=mn.DEFAULT_IMAGE,n=mn.DEFAULT_MAPPING,s=ei,o=ei,l=an,d=Eo,c=ti,p=Lr,m=mn.DEFAULT_ANISOTROPY,g=Rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=bo(),this.name="",this.source=new im(e),this.mipmaps=[],this.mapping=n,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=d,this.anisotropy=m,this.format=c,this.internalFormat=null,this.type=p,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),n||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fc:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fc:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Qp;mn.DEFAULT_ANISOTROPY=1;class $t{constructor(e=0,n=0,s=0,o=1){$t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,s,o){return this.x=e,this.y=n,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,s=this.y,o=this.z,l=this.w,d=e.elements;return this.x=d[0]*n+d[4]*s+d[8]*o+d[12]*l,this.y=d[1]*n+d[5]*s+d[9]*o+d[13]*l,this.z=d[2]*n+d[6]*s+d[10]*o+d[14]*l,this.w=d[3]*n+d[7]*s+d[11]*o+d[15]*l,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,s,o,l;const p=e.elements,m=p[0],g=p[4],x=p[8],_=p[1],M=p[5],C=p[9],y=p[2],v=p[6],b=p[10];if(Math.abs(g-_)<.01&&Math.abs(x-y)<.01&&Math.abs(C-v)<.01){if(Math.abs(g+_)<.1&&Math.abs(x+y)<.1&&Math.abs(C+v)<.1&&Math.abs(m+M+b-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const E=(m+1)/2,A=(M+1)/2,I=(b+1)/2,U=(g+_)/4,G=(x+y)/4,T=(C+v)/4;return E>A&&E>I?E<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(E),o=U/s,l=G/s):A>I?A<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(A),s=U/o,l=T/o):I<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(I),s=G/l,o=T/l),this.set(s,o,l,n),this}let N=Math.sqrt((v-C)*(v-C)+(x-y)*(x-y)+(_-g)*(_-g));return Math.abs(N)<.001&&(N=1),this.x=(v-C)/N,this.y=(x-y)/N,this.z=(_-g)/N,this.w=Math.acos((m+M+b-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(n,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this.z=e.z+(n.z-e.z)*s,this.w=e.w+(n.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pr extends Ts{constructor(e=1,n=1,s={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new $t(0,0,e,n),this.scissorTest=!1,this.viewport=new $t(0,0,e,n);const o={width:e,height:n,depth:1};this.texture=new mn(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=s.generateMipmaps!==void 0?s.generateMipmaps:!1,this.texture.internalFormat=s.internalFormat!==void 0?s.internalFormat:null,this.texture.minFilter=s.minFilter!==void 0?s.minFilter:an,this.depthBuffer=s.depthBuffer!==void 0?s.depthBuffer:!0,this.stencilBuffer=s.stencilBuffer!==void 0?s.stencilBuffer:!1,this.depthTexture=s.depthTexture!==void 0?s.depthTexture:null,this.samples=s.samples!==void 0?s.samples:0}setSize(e,n,s=1){(this.width!==e||this.height!==n||this.depth!==s)&&(this.width=e,this.height=n,this.depth=s,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=s,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new im(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rm extends mn{constructor(e=null,n=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:s,depth:o},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vv extends mn{constructor(e=null,n=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:s,depth:o},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lo{constructor(e=new ee(1/0,1/0,1/0),n=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){let n=1/0,s=1/0,o=1/0,l=-1/0,d=-1/0,c=-1/0;for(let p=0,m=e.length;p<m;p+=3){const g=e[p],x=e[p+1],_=e[p+2];g<n&&(n=g),x<s&&(s=x),_<o&&(o=_),g>l&&(l=g),x>d&&(d=x),_>c&&(c=_)}return this.min.set(n,s,o),this.max.set(l,d,c),this}setFromBufferAttribute(e){let n=1/0,s=1/0,o=1/0,l=-1/0,d=-1/0,c=-1/0;for(let p=0,m=e.count;p<m;p++){const g=e.getX(p),x=e.getY(p),_=e.getZ(p);g<n&&(n=g),x<s&&(s=x),_<o&&(o=_),g>l&&(l=g),x>d&&(d=x),_>c&&(c=_)}return this.min.set(n,s,o),this.max.set(l,d,c),this}setFromPoints(e){this.makeEmpty();for(let n=0,s=e.length;n<s;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const s=vr.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0)if(n&&s.attributes!=null&&s.attributes.position!==void 0){const l=s.attributes.position;for(let d=0,c=l.count;d<c;d++)vr.fromBufferAttribute(l,d).applyMatrix4(e.matrixWorld),this.expandByPoint(vr)}else s.boundingBox===null&&s.computeBoundingBox(),dc.copy(s.boundingBox),dc.applyMatrix4(e.matrixWorld),this.union(dc);const o=e.children;for(let l=0,d=o.length;l<d;l++)this.expandByObject(o[l],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,vr),vr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,s;return e.normal.x>0?(n=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),n<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),za.subVectors(this.max,fo),is.subVectors(e.a,fo),rs.subVectors(e.b,fo),ss.subVectors(e.c,fo),qi.subVectors(rs,is),Yi.subVectors(ss,rs),_r.subVectors(is,ss);let n=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-_r.z,_r.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,_r.z,0,-_r.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-_r.y,_r.x,0];return!hc(n,is,rs,ss,za)||(n=[1,0,0,0,1,0,0,0,1],!hc(n,is,rs,ss,za))?!1:(Ua.crossVectors(qi,Yi),n=[Ua.x,Ua.y,Ua.z],hc(n,is,rs,ss,za))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const yi=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],vr=new ee,dc=new Lo,is=new ee,rs=new ee,ss=new ee,qi=new ee,Yi=new ee,_r=new ee,fo=new ee,za=new ee,Ua=new ee,xr=new ee;function hc(u,e,n,s,o){for(let l=0,d=u.length-3;l<=d;l+=3){xr.fromArray(u,l);const c=o.x*Math.abs(xr.x)+o.y*Math.abs(xr.y)+o.z*Math.abs(xr.z),p=e.dot(xr),m=n.dot(xr),g=s.dot(xr);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>c)return!1}return!0}const _v=new Lo,ho=new ee,pc=new ee;class Wc{constructor(e=new ee,n=-1){this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const s=this.center;n!==void 0?s.copy(n):_v.setFromPoints(e).getCenter(s);let o=0;for(let l=0,d=e.length;l<d;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const s=this.center.distanceToSquared(e);return n.copy(e),s>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);const n=ho.lengthSq();if(n>this.radius*this.radius){const s=Math.sqrt(n),o=(s-this.radius)*.5;this.center.addScaledVector(ho,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(pc)),this.expandByPoint(ho.copy(e.center).sub(pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Si=new ee,mc=new ee,Oa=new ee,$i=new ee,gc=new ee,Ba=new ee,vc=new ee;class xv{constructor(e=new ee,n=new ee(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const s=n.dot(this.direction);return s<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Si.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,n),Si.distanceToSquared(e))}distanceSqToSegment(e,n,s,o){mc.copy(e).add(n).multiplyScalar(.5),Oa.copy(n).sub(e).normalize(),$i.copy(this.origin).sub(mc);const l=e.distanceTo(n)*.5,d=-this.direction.dot(Oa),c=$i.dot(this.direction),p=-$i.dot(Oa),m=$i.lengthSq(),g=Math.abs(1-d*d);let x,_,M,C;if(g>0)if(x=d*p-c,_=d*c-p,C=l*g,x>=0)if(_>=-C)if(_<=C){const y=1/g;x*=y,_*=y,M=x*(x+d*_+2*c)+_*(d*x+_+2*p)+m}else _=l,x=Math.max(0,-(d*_+c)),M=-x*x+_*(_+2*p)+m;else _=-l,x=Math.max(0,-(d*_+c)),M=-x*x+_*(_+2*p)+m;else _<=-C?(x=Math.max(0,-(-d*l+c)),_=x>0?-l:Math.min(Math.max(-l,-p),l),M=-x*x+_*(_+2*p)+m):_<=C?(x=0,_=Math.min(Math.max(-l,-p),l),M=_*(_+2*p)+m):(x=Math.max(0,-(d*l+c)),_=x>0?l:Math.min(Math.max(-l,-p),l),M=-x*x+_*(_+2*p)+m);else _=d>0?-l:l,x=Math.max(0,-(d*_+c)),M=-x*x+_*(_+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,x),o&&o.copy(mc).addScaledVector(Oa,_),M}intersectSphere(e,n){Si.subVectors(e.center,this.origin);const s=Si.dot(this.direction),o=Si.dot(Si)-s*s,l=e.radius*e.radius;if(o>l)return null;const d=Math.sqrt(l-o),c=s-d,p=s+d;return p<0?null:c<0?this.at(p,n):this.at(c,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/n;return s>=0?s:null}intersectPlane(e,n){const s=this.distanceToPlane(e);return s===null?null:this.at(s,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let s,o,l,d,c,p;const m=1/this.direction.x,g=1/this.direction.y,x=1/this.direction.z,_=this.origin;return m>=0?(s=(e.min.x-_.x)*m,o=(e.max.x-_.x)*m):(s=(e.max.x-_.x)*m,o=(e.min.x-_.x)*m),g>=0?(l=(e.min.y-_.y)*g,d=(e.max.y-_.y)*g):(l=(e.max.y-_.y)*g,d=(e.min.y-_.y)*g),s>d||l>o||((l>s||isNaN(s))&&(s=l),(d<o||isNaN(o))&&(o=d),x>=0?(c=(e.min.z-_.z)*x,p=(e.max.z-_.z)*x):(c=(e.max.z-_.z)*x,p=(e.min.z-_.z)*x),s>p||c>o)||((c>s||s!==s)&&(s=c),(p<o||o!==o)&&(o=p),o<0)?null:this.at(s>=0?s:o,n)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,n,s,o,l){gc.subVectors(n,e),Ba.subVectors(s,e),vc.crossVectors(gc,Ba);let d=this.direction.dot(vc),c;if(d>0){if(o)return null;c=1}else if(d<0)c=-1,d=-d;else return null;$i.subVectors(this.origin,e);const p=c*this.direction.dot(Ba.crossVectors($i,Ba));if(p<0)return null;const m=c*this.direction.dot(gc.cross($i));if(m<0||p+m>d)return null;const g=-c*$i.dot(vc);return g<0?null:this.at(g/d,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,n,s,o,l,d,c,p,m,g,x,_,M,C,y,v){const b=this.elements;return b[0]=e,b[4]=n,b[8]=s,b[12]=o,b[1]=l,b[5]=d,b[9]=c,b[13]=p,b[2]=m,b[6]=g,b[10]=x,b[14]=_,b[3]=M,b[7]=C,b[11]=y,b[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(e){const n=this.elements,s=e.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(e){const n=this.elements,s=e.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,s){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,n,s){return this.set(e.x,n.x,s.x,0,e.y,n.y,s.y,0,e.z,n.z,s.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,s=e.elements,o=1/os.setFromMatrixColumn(e,0).length(),l=1/os.setFromMatrixColumn(e,1).length(),d=1/os.setFromMatrixColumn(e,2).length();return n[0]=s[0]*o,n[1]=s[1]*o,n[2]=s[2]*o,n[3]=0,n[4]=s[4]*l,n[5]=s[5]*l,n[6]=s[6]*l,n[7]=0,n[8]=s[8]*d,n[9]=s[9]*d,n[10]=s[10]*d,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,s=e.x,o=e.y,l=e.z,d=Math.cos(s),c=Math.sin(s),p=Math.cos(o),m=Math.sin(o),g=Math.cos(l),x=Math.sin(l);if(e.order==="XYZ"){const _=d*g,M=d*x,C=c*g,y=c*x;n[0]=p*g,n[4]=-p*x,n[8]=m,n[1]=M+C*m,n[5]=_-y*m,n[9]=-c*p,n[2]=y-_*m,n[6]=C+M*m,n[10]=d*p}else if(e.order==="YXZ"){const _=p*g,M=p*x,C=m*g,y=m*x;n[0]=_+y*c,n[4]=C*c-M,n[8]=d*m,n[1]=d*x,n[5]=d*g,n[9]=-c,n[2]=M*c-C,n[6]=y+_*c,n[10]=d*p}else if(e.order==="ZXY"){const _=p*g,M=p*x,C=m*g,y=m*x;n[0]=_-y*c,n[4]=-d*x,n[8]=C+M*c,n[1]=M+C*c,n[5]=d*g,n[9]=y-_*c,n[2]=-d*m,n[6]=c,n[10]=d*p}else if(e.order==="ZYX"){const _=d*g,M=d*x,C=c*g,y=c*x;n[0]=p*g,n[4]=C*m-M,n[8]=_*m+y,n[1]=p*x,n[5]=y*m+_,n[9]=M*m-C,n[2]=-m,n[6]=c*p,n[10]=d*p}else if(e.order==="YZX"){const _=d*p,M=d*m,C=c*p,y=c*m;n[0]=p*g,n[4]=y-_*x,n[8]=C*x+M,n[1]=x,n[5]=d*g,n[9]=-c*g,n[2]=-m*g,n[6]=M*x+C,n[10]=_-y*x}else if(e.order==="XZY"){const _=d*p,M=d*m,C=c*p,y=c*m;n[0]=p*g,n[4]=-x,n[8]=m*g,n[1]=_*x+y,n[5]=d*g,n[9]=M*x-C,n[2]=C*x-M,n[6]=c*g,n[10]=y*x+_}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yv,e,Sv)}lookAt(e,n,s){const o=this.elements;return Ln.subVectors(e,n),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Zi.crossVectors(s,Ln),Zi.lengthSq()===0&&(Math.abs(s.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Zi.crossVectors(s,Ln)),Zi.normalize(),Va.crossVectors(Ln,Zi),o[0]=Zi.x,o[4]=Va.x,o[8]=Ln.x,o[1]=Zi.y,o[5]=Va.y,o[9]=Ln.y,o[2]=Zi.z,o[6]=Va.z,o[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const s=e.elements,o=n.elements,l=this.elements,d=s[0],c=s[4],p=s[8],m=s[12],g=s[1],x=s[5],_=s[9],M=s[13],C=s[2],y=s[6],v=s[10],b=s[14],N=s[3],E=s[7],A=s[11],I=s[15],U=o[0],G=o[4],T=o[8],k=o[12],H=o[1],oe=o[5],le=o[9],$=o[13],X=o[2],ne=o[6],de=o[10],ie=o[14],B=o[3],J=o[7],j=o[11],F=o[15];return l[0]=d*U+c*H+p*X+m*B,l[4]=d*G+c*oe+p*ne+m*J,l[8]=d*T+c*le+p*de+m*j,l[12]=d*k+c*$+p*ie+m*F,l[1]=g*U+x*H+_*X+M*B,l[5]=g*G+x*oe+_*ne+M*J,l[9]=g*T+x*le+_*de+M*j,l[13]=g*k+x*$+_*ie+M*F,l[2]=C*U+y*H+v*X+b*B,l[6]=C*G+y*oe+v*ne+b*J,l[10]=C*T+y*le+v*de+b*j,l[14]=C*k+y*$+v*ie+b*F,l[3]=N*U+E*H+A*X+I*B,l[7]=N*G+E*oe+A*ne+I*J,l[11]=N*T+E*le+A*de+I*j,l[15]=N*k+E*$+A*ie+I*F,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],s=e[4],o=e[8],l=e[12],d=e[1],c=e[5],p=e[9],m=e[13],g=e[2],x=e[6],_=e[10],M=e[14],C=e[3],y=e[7],v=e[11],b=e[15];return C*(+l*p*x-o*m*x-l*c*_+s*m*_+o*c*M-s*p*M)+y*(+n*p*M-n*m*_+l*d*_-o*d*M+o*m*g-l*p*g)+v*(+n*m*x-n*c*M-l*d*x+s*d*M+l*c*g-s*m*g)+b*(-o*c*g-n*p*x+n*c*_+o*d*x-s*d*_+s*p*g)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=n,o[14]=s),this}invert(){const e=this.elements,n=e[0],s=e[1],o=e[2],l=e[3],d=e[4],c=e[5],p=e[6],m=e[7],g=e[8],x=e[9],_=e[10],M=e[11],C=e[12],y=e[13],v=e[14],b=e[15],N=x*v*m-y*_*m+y*p*M-c*v*M-x*p*b+c*_*b,E=C*_*m-g*v*m-C*p*M+d*v*M+g*p*b-d*_*b,A=g*y*m-C*x*m+C*c*M-d*y*M-g*c*b+d*x*b,I=C*x*p-g*y*p-C*c*_+d*y*_+g*c*v-d*x*v,U=n*N+s*E+o*A+l*I;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/U;return e[0]=N*G,e[1]=(y*_*l-x*v*l-y*o*M+s*v*M+x*o*b-s*_*b)*G,e[2]=(c*v*l-y*p*l+y*o*m-s*v*m-c*o*b+s*p*b)*G,e[3]=(x*p*l-c*_*l-x*o*m+s*_*m+c*o*M-s*p*M)*G,e[4]=E*G,e[5]=(g*v*l-C*_*l+C*o*M-n*v*M-g*o*b+n*_*b)*G,e[6]=(C*p*l-d*v*l-C*o*m+n*v*m+d*o*b-n*p*b)*G,e[7]=(d*_*l-g*p*l+g*o*m-n*_*m-d*o*M+n*p*M)*G,e[8]=A*G,e[9]=(C*x*l-g*y*l-C*s*M+n*y*M+g*s*b-n*x*b)*G,e[10]=(d*y*l-C*c*l+C*s*m-n*y*m-d*s*b+n*c*b)*G,e[11]=(g*c*l-d*x*l-g*s*m+n*x*m+d*s*M-n*c*M)*G,e[12]=I*G,e[13]=(g*y*o-C*x*o+C*s*_-n*y*_-g*s*v+n*x*v)*G,e[14]=(C*c*o-d*y*o-C*s*p+n*y*p+d*s*v-n*c*v)*G,e[15]=(d*x*o-g*c*o+g*s*p-n*x*p-d*s*_+n*c*_)*G,this}scale(e){const n=this.elements,s=e.x,o=e.y,l=e.z;return n[0]*=s,n[4]*=o,n[8]*=l,n[1]*=s,n[5]*=o,n[9]*=l,n[2]*=s,n[6]*=o,n[10]*=l,n[3]*=s,n[7]*=o,n[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,s,o))}makeTranslation(e,n,s){return this.set(1,0,0,e,0,1,0,n,0,0,1,s,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const s=Math.cos(n),o=Math.sin(n),l=1-s,d=e.x,c=e.y,p=e.z,m=l*d,g=l*c;return this.set(m*d+s,m*c-o*p,m*p+o*c,0,m*c+o*p,g*c+s,g*p-o*d,0,m*p-o*c,g*p+o*d,l*p*p+s,0,0,0,0,1),this}makeScale(e,n,s){return this.set(e,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,n,s,o,l,d){return this.set(1,s,l,0,e,1,d,0,n,o,1,0,0,0,0,1),this}compose(e,n,s){const o=this.elements,l=n._x,d=n._y,c=n._z,p=n._w,m=l+l,g=d+d,x=c+c,_=l*m,M=l*g,C=l*x,y=d*g,v=d*x,b=c*x,N=p*m,E=p*g,A=p*x,I=s.x,U=s.y,G=s.z;return o[0]=(1-(y+b))*I,o[1]=(M+A)*I,o[2]=(C-E)*I,o[3]=0,o[4]=(M-A)*U,o[5]=(1-(_+b))*U,o[6]=(v+N)*U,o[7]=0,o[8]=(C+E)*G,o[9]=(v-N)*G,o[10]=(1-(_+y))*G,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,n,s){const o=this.elements;let l=os.set(o[0],o[1],o[2]).length();const d=os.set(o[4],o[5],o[6]).length(),c=os.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],$n.copy(this);const m=1/l,g=1/d,x=1/c;return $n.elements[0]*=m,$n.elements[1]*=m,$n.elements[2]*=m,$n.elements[4]*=g,$n.elements[5]*=g,$n.elements[6]*=g,$n.elements[8]*=x,$n.elements[9]*=x,$n.elements[10]*=x,n.setFromRotationMatrix($n),s.x=l,s.y=d,s.z=c,this}makePerspective(e,n,s,o,l,d){const c=this.elements,p=2*l/(n-e),m=2*l/(s-o),g=(n+e)/(n-e),x=(s+o)/(s-o),_=-(d+l)/(d-l),M=-2*d*l/(d-l);return c[0]=p,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=m,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,s,o,l,d){const c=this.elements,p=1/(n-e),m=1/(s-o),g=1/(d-l),x=(n+e)*p,_=(s+o)*m,M=(d+l)*g;return c[0]=2*p,c[4]=0,c[8]=0,c[12]=-x,c[1]=0,c[5]=2*m,c[9]=0,c[13]=-_,c[2]=0,c[6]=0,c[10]=-2*g,c[14]=-M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,s=e.elements;for(let o=0;o<16;o++)if(n[o]!==s[o])return!1;return!0}fromArray(e,n=0){for(let s=0;s<16;s++)this.elements[s]=e[s+n];return this}toArray(e=[],n=0){const s=this.elements;return e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2],e[n+3]=s[3],e[n+4]=s[4],e[n+5]=s[5],e[n+6]=s[6],e[n+7]=s[7],e[n+8]=s[8],e[n+9]=s[9],e[n+10]=s[10],e[n+11]=s[11],e[n+12]=s[12],e[n+13]=s[13],e[n+14]=s[14],e[n+15]=s[15],e}}const os=new ee,$n=new Zt,yv=new ee(0,0,0),Sv=new ee(1,1,1),Zi=new ee,Va=new ee,Ln=new ee,op=new Zt,ap=new Ao;class ul{constructor(e=0,n=0,s=0,o=ul.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,s,o=this._order){return this._x=e,this._y=n,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,s=!0){const o=e.elements,l=o[0],d=o[4],c=o[8],p=o[1],m=o[5],g=o[9],x=o[2],_=o[6],M=o[10];switch(n){case"XYZ":this._y=Math.asin(Pn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-d,l)):(this._x=Math.atan2(_,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Pn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(c,M),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-x,l),this._z=0);break;case"ZXY":this._x=Math.asin(Pn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-x,M),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-Pn(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Pn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-x,l)):(this._x=0,this._y=Math.atan2(c,M));break;case"XZY":this._z=Math.asin(-Pn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,m),this._y=Math.atan2(c,l)):(this._x=Math.atan2(-g,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,s){return op.makeRotationFromQuaternion(e),this.setFromRotationMatrix(op,n,s)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return ap.setFromEuler(this),this.setFromQuaternion(ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ul.DEFAULT_ORDER="XYZ";class sm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Mv=0;const lp=new ee,as=new Ao,Mi=new Zt,Ga=new ee,po=new ee,wv=new ee,Ev=new Ao,up=new ee(1,0,0),cp=new ee(0,1,0),fp=new ee(0,0,1),Tv={type:"added"},dp={type:"removed"};class In extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new ee,n=new ul,s=new Ao,o=new ee(1,1,1);function l(){s.setFromEuler(n,!1)}function d(){n.setFromQuaternion(s,void 0,!1)}n._onChange(l),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Zt},normalMatrix:{value:new pn}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new sm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return as.setFromAxisAngle(e,n),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,n){return as.setFromAxisAngle(e,n),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(up,e)}rotateY(e){return this.rotateOnAxis(cp,e)}rotateZ(e){return this.rotateOnAxis(fp,e)}translateOnAxis(e,n){return lp.copy(e).applyQuaternion(this.quaternion),this.position.add(lp.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(up,e)}translateY(e){return this.translateOnAxis(cp,e)}translateZ(e){return this.translateOnAxis(fp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,n,s){e.isVector3?Ga.copy(e):Ga.set(e,n,s);const o=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(po,Ga,this.up):Mi.lookAt(Ga,po,this.up),this.quaternion.setFromRotationMatrix(Mi),o&&(Mi.extractRotation(o.matrixWorld),as.setFromRotationMatrix(Mi),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Tv)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(dp)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){const n=this.children[e];n.parent=null,n.dispatchEvent(dp)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let s=0,o=this.children.length;s<o;s++){const d=this.children[s].getObjectByProperty(e,n);if(d!==void 0)return d}}getObjectsByProperty(e,n){let s=[];this[e]===n&&s.push(this);for(let o=0,l=this.children.length;o<l;o++){const d=this.children[o].getObjectsByProperty(e,n);d.length>0&&(s=s.concat(d))}return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,e,wv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,Ev,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let s=0,o=n.length;s<o;s++){const l=n[s];(l.matrixWorldAutoUpdate===!0||e===!0)&&l.updateMatrixWorld(e)}}updateWorldMatrix(e,n){const s=this.parent;if(e===!0&&s!==null&&s.matrixWorldAutoUpdate===!0&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){const o=this.children;for(let l=0,d=o.length;l<d;l++){const c=o[l];c.matrixWorldAutoUpdate===!0&&c.updateWorldMatrix(!1,!0)}}}toJSON(e){const n=e===void 0||typeof e=="string",s={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()));function l(c,p){return c[p.uuid]===void 0&&(c[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const p=c.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const x=p[m];l(e.shapes,x)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let p=0,m=this.material.length;p<m;p++)c.push(l(e.materials,this.material[p]));o.material=c}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let c=0;c<this.children.length;c++)o.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let c=0;c<this.animations.length;c++){const p=this.animations[c];o.animations.push(l(e.animations,p))}}if(n){const c=d(e.geometries),p=d(e.materials),m=d(e.textures),g=d(e.images),x=d(e.shapes),_=d(e.skeletons),M=d(e.animations),C=d(e.nodes);c.length>0&&(s.geometries=c),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),g.length>0&&(s.images=g),x.length>0&&(s.shapes=x),_.length>0&&(s.skeletons=_),M.length>0&&(s.animations=M),C.length>0&&(s.nodes=C)}return s.object=o,s;function d(c){const p=[];for(const m in c){const g=c[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}}In.DEFAULT_UP=new ee(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new ee,wi=new ee,_c=new ee,Ei=new ee,ls=new ee,us=new ee,hp=new ee,xc=new ee,yc=new ee,Sc=new ee;class Ti{constructor(e=new ee,n=new ee,s=new ee){this.a=e,this.b=n,this.c=s}static getNormal(e,n,s,o){o.subVectors(s,n),Zn.subVectors(e,n),o.cross(Zn);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,n,s,o,l){Zn.subVectors(o,n),wi.subVectors(s,n),_c.subVectors(e,n);const d=Zn.dot(Zn),c=Zn.dot(wi),p=Zn.dot(_c),m=wi.dot(wi),g=wi.dot(_c),x=d*m-c*c;if(x===0)return l.set(-2,-1,-1);const _=1/x,M=(m*p-c*g)*_,C=(d*g-c*p)*_;return l.set(1-M-C,C,M)}static containsPoint(e,n,s,o){return this.getBarycoord(e,n,s,o,Ei),Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getUV(e,n,s,o,l,d,c,p){return this.getBarycoord(e,n,s,o,Ei),p.set(0,0),p.addScaledVector(l,Ei.x),p.addScaledVector(d,Ei.y),p.addScaledVector(c,Ei.z),p}static isFrontFacing(e,n,s,o){return Zn.subVectors(s,n),wi.subVectors(e,n),Zn.cross(wi).dot(o)<0}set(e,n,s){return this.a.copy(e),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(e,n,s,o){return this.a.copy(e[n]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,n,s,o){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Zn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ti.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,s,o,l){return Ti.getUV(e,this.a,this.b,this.c,n,s,o,l)}containsPoint(e){return Ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const s=this.a,o=this.b,l=this.c;let d,c;ls.subVectors(o,s),us.subVectors(l,s),xc.subVectors(e,s);const p=ls.dot(xc),m=us.dot(xc);if(p<=0&&m<=0)return n.copy(s);yc.subVectors(e,o);const g=ls.dot(yc),x=us.dot(yc);if(g>=0&&x<=g)return n.copy(o);const _=p*x-g*m;if(_<=0&&p>=0&&g<=0)return d=p/(p-g),n.copy(s).addScaledVector(ls,d);Sc.subVectors(e,l);const M=ls.dot(Sc),C=us.dot(Sc);if(C>=0&&M<=C)return n.copy(l);const y=M*m-p*C;if(y<=0&&m>=0&&C<=0)return c=m/(m-C),n.copy(s).addScaledVector(us,c);const v=g*C-M*x;if(v<=0&&x-g>=0&&M-C>=0)return hp.subVectors(l,o),c=(x-g)/(x-g+(M-C)),n.copy(o).addScaledVector(hp,c);const b=1/(v+y+_);return d=y*b,c=_*b,n.copy(s).addScaledVector(ls,d).addScaledVector(us,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let Cv=0;class cl extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=bo(),this.name="",this.type="Material",this.blending=_s,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=$p,this.blendDst=Zp,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Dc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=av,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sc,this.stencilZFail=sc,this.stencilZPass=sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const s=e[n];if(s===void 0){console.warn("THREE.Material: '"+n+"' parameter is undefined.");continue}const o=this[n];if(o===void 0){console.warn("THREE."+this.type+": '"+n+"' is not a property of this material.");continue}o&&o.isColor?o.set(s):o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[n]=s}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const s={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(s.blending=this.blending),this.side!==er&&(s.side=this.side),this.vertexColors&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=this.transparent),s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.stencilWrite=this.stencilWrite,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(s.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(s.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(s.wireframe=this.wireframe),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=this.flatShading),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){const d=[];for(const c in l){const p=l[c];delete p.metadata,d.push(p)}return d}if(n){const l=o(e.textures),d=o(e.images);l.length>0&&(s.textures=l),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let s=null;if(n!==null){const o=n.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=n[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function Mc(u,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?u+(e-u)*6*n:n<1/2?e:n<2/3?u+(e-u)*6*(2/3-n):u}class xt{constructor(e,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,n===void 0&&s===void 0?this.set(e):this.setRGB(e,n,s)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,fn.toWorkingColorSpace(this,n),this}setRGB(e,n,s,o=fn.workingColorSpace){return this.r=e,this.g=n,this.b=s,fn.toWorkingColorSpace(this,o),this}setHSL(e,n,s,o=fn.workingColorSpace){if(e=lv(e,1),n=Pn(n,0,1),s=Pn(s,0,1),n===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+n):s+n-s*n,d=2*s-l;this.r=Mc(d,l,e+1/3),this.g=Mc(d,l,e),this.b=Mc(d,l,e-1/3)}return fn.toWorkingColorSpace(this,o),this}setStyle(e,n=li){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const d=o[1],c=o[2];switch(d){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return this.r=Math.min(255,parseInt(l[1],10))/255,this.g=Math.min(255,parseInt(l[2],10))/255,this.b=Math.min(255,parseInt(l[3],10))/255,fn.toWorkingColorSpace(this,n),s(l[4]),this;if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return this.r=Math.min(100,parseInt(l[1],10))/100,this.g=Math.min(100,parseInt(l[2],10))/100,this.b=Math.min(100,parseInt(l[3],10))/100,fn.toWorkingColorSpace(this,n),s(l[4]),this;break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c)){const p=parseFloat(l[1])/360,m=parseFloat(l[2])/100,g=parseFloat(l[3])/100;return s(l[4]),this.setHSL(p,m,g,n)}break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],d=l.length;if(d===3)return this.r=parseInt(l.charAt(0)+l.charAt(0),16)/255,this.g=parseInt(l.charAt(1)+l.charAt(1),16)/255,this.b=parseInt(l.charAt(2)+l.charAt(2),16)/255,fn.toWorkingColorSpace(this,n),this;if(d===6)return this.r=parseInt(l.charAt(0)+l.charAt(1),16)/255,this.g=parseInt(l.charAt(2)+l.charAt(3),16)/255,this.b=parseInt(l.charAt(4)+l.charAt(5),16)/255,fn.toWorkingColorSpace(this,n),this;console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=li){const s=om[e.toLowerCase()];return s!==void 0?this.setHex(s,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=cc(e.r),this.g=cc(e.g),this.b=cc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return fn.fromWorkingColorSpace(on.copy(this),e),Pn(on.r*255,0,255)<<16^Pn(on.g*255,0,255)<<8^Pn(on.b*255,0,255)<<0}getHexString(e=li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=fn.workingColorSpace){fn.fromWorkingColorSpace(on.copy(this),n);const s=on.r,o=on.g,l=on.b,d=Math.max(s,o,l),c=Math.min(s,o,l);let p,m;const g=(c+d)/2;if(c===d)p=0,m=0;else{const x=d-c;switch(m=g<=.5?x/(d+c):x/(2-d-c),d){case s:p=(o-l)/x+(o<l?6:0);break;case o:p=(l-s)/x+2;break;case l:p=(s-o)/x+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,n=fn.workingColorSpace){return fn.fromWorkingColorSpace(on.copy(this),n),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=li){fn.fromWorkingColorSpace(on.copy(this),e);const n=on.r,s=on.g,o=on.b;return e!==li?`color(${e} ${n.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${n*255|0},${s*255|0},${o*255|0})`}offsetHSL(e,n,s){return this.getHSL(Kn),Kn.h+=e,Kn.s+=n,Kn.l+=s,this.setHSL(Kn.h,Kn.s,Kn.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,s){return this.r=e.r+(n.r-e.r)*s,this.g=e.g+(n.g-e.g)*s,this.b=e.b+(n.b-e.b)*s,this}lerpHSL(e,n){this.getHSL(Kn),e.getHSL(Wa);const s=ac(Kn.h,Wa.h,n),o=ac(Kn.s,Wa.s,n),l=ac(Kn.l,Wa.l,n);return this.setHSL(s,o,l),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new xt;xt.NAMES=om;class am extends cl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Kp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new ee,Ha=new at;class ci{constructor(e,n,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=s,this.usage=tp,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,n,s){e*=this.itemSize,s*=n.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=n.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)Ha.fromBufferAttribute(this,n),Ha.applyMatrix3(e),this.setXY(n,Ha.x,Ha.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)Pt.fromBufferAttribute(this,n),Pt.applyMatrix3(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let n=0,s=this.count;n<s;n++)Pt.fromBufferAttribute(this,n),Pt.applyMatrix4(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let n=0,s=this.count;n<s;n++)Pt.fromBufferAttribute(this,n),Pt.applyNormalMatrix(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let n=0,s=this.count;n<s;n++)Pt.fromBufferAttribute(this,n),Pt.transformDirection(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}set(e,n=0){return this.array.set(e,n),this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ka(n,this.array)),n}setX(e,n){return this.normalized&&(n=An(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ka(n,this.array)),n}setY(e,n){return this.normalized&&(n=An(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ka(n,this.array)),n}setZ(e,n){return this.normalized&&(n=An(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ka(n,this.array)),n}setW(e,n){return this.normalized&&(n=An(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,s){return e*=this.itemSize,this.normalized&&(n=An(n,this.array),s=An(s,this.array)),this.array[e+0]=n,this.array[e+1]=s,this}setXYZ(e,n,s,o){return e*=this.itemSize,this.normalized&&(n=An(n,this.array),s=An(s,this.array),o=An(o,this.array)),this.array[e+0]=n,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,n,s,o,l){return e*=this.itemSize,this.normalized&&(n=An(n,this.array),s=An(s,this.array),o=An(o,this.array),l=An(l,this.array)),this.array[e+0]=n,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tp&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class lm extends ci{constructor(e,n,s){super(new Uint16Array(e),n,s)}}class um extends ci{constructor(e,n,s){super(new Uint32Array(e),n,s)}}class Ar extends ci{constructor(e,n,s){super(new Float32Array(e),n,s)}}let bv=0;const Vn=new Zt,wc=new In,cs=new ee,Rn=new Lo,mo=new Lo,Ht=new ee;class Dr extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=bo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tm(e)?um:lm)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,s=0){this.groups.push({start:e,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new pn().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,n,s){return Vn.makeTranslation(e,n,s),this.applyMatrix4(Vn),this}scale(e,n,s){return Vn.makeScale(e,n,s),this.applyMatrix4(Vn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(e){const n=[];for(let s=0,o=e.length;s<o;s++){const l=e[s];n.push(l.x,l.y,l.z||0)}return this.setAttribute("position",new Ar(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const l=n[s];Rn.setFromBufferAttribute(l),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new ee,1/0);return}if(e){const s=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),n)for(let l=0,d=n.length;l<d;l++){const c=n[l];mo.setFromBufferAttribute(c),this.morphTargetsRelative?(Ht.addVectors(Rn.min,mo.min),Rn.expandByPoint(Ht),Ht.addVectors(Rn.max,mo.max),Rn.expandByPoint(Ht)):(Rn.expandByPoint(mo.min),Rn.expandByPoint(mo.max))}Rn.getCenter(s);let o=0;for(let l=0,d=e.count;l<d;l++)Ht.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(Ht));if(n)for(let l=0,d=n.length;l<d;l++){const c=n[l],p=this.morphTargetsRelative;for(let m=0,g=c.count;m<g;m++)Ht.fromBufferAttribute(c,m),p&&(cs.fromBufferAttribute(e,m),Ht.add(cs)),o=Math.max(o,s.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=e.array,o=n.position.array,l=n.normal.array,d=n.uv.array,c=o.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ci(new Float32Array(4*c),4));const p=this.getAttribute("tangent").array,m=[],g=[];for(let H=0;H<c;H++)m[H]=new ee,g[H]=new ee;const x=new ee,_=new ee,M=new ee,C=new at,y=new at,v=new at,b=new ee,N=new ee;function E(H,oe,le){x.fromArray(o,H*3),_.fromArray(o,oe*3),M.fromArray(o,le*3),C.fromArray(d,H*2),y.fromArray(d,oe*2),v.fromArray(d,le*2),_.sub(x),M.sub(x),y.sub(C),v.sub(C);const $=1/(y.x*v.y-v.x*y.y);isFinite($)&&(b.copy(_).multiplyScalar(v.y).addScaledVector(M,-y.y).multiplyScalar($),N.copy(M).multiplyScalar(y.x).addScaledVector(_,-v.x).multiplyScalar($),m[H].add(b),m[oe].add(b),m[le].add(b),g[H].add(N),g[oe].add(N),g[le].add(N))}let A=this.groups;A.length===0&&(A=[{start:0,count:s.length}]);for(let H=0,oe=A.length;H<oe;++H){const le=A[H],$=le.start,X=le.count;for(let ne=$,de=$+X;ne<de;ne+=3)E(s[ne+0],s[ne+1],s[ne+2])}const I=new ee,U=new ee,G=new ee,T=new ee;function k(H){G.fromArray(l,H*3),T.copy(G);const oe=m[H];I.copy(oe),I.sub(G.multiplyScalar(G.dot(oe))).normalize(),U.crossVectors(T,oe);const $=U.dot(g[H])<0?-1:1;p[H*4]=I.x,p[H*4+1]=I.y,p[H*4+2]=I.z,p[H*4+3]=$}for(let H=0,oe=A.length;H<oe;++H){const le=A[H],$=le.start,X=le.count;for(let ne=$,de=$+X;ne<de;ne+=3)k(s[ne+0]),k(s[ne+1]),k(s[ne+2])}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ci(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let _=0,M=s.count;_<M;_++)s.setXYZ(_,0,0,0);const o=new ee,l=new ee,d=new ee,c=new ee,p=new ee,m=new ee,g=new ee,x=new ee;if(e)for(let _=0,M=e.count;_<M;_+=3){const C=e.getX(_+0),y=e.getX(_+1),v=e.getX(_+2);o.fromBufferAttribute(n,C),l.fromBufferAttribute(n,y),d.fromBufferAttribute(n,v),g.subVectors(d,l),x.subVectors(o,l),g.cross(x),c.fromBufferAttribute(s,C),p.fromBufferAttribute(s,y),m.fromBufferAttribute(s,v),c.add(g),p.add(g),m.add(g),s.setXYZ(C,c.x,c.y,c.z),s.setXYZ(y,p.x,p.y,p.z),s.setXYZ(v,m.x,m.y,m.z)}else for(let _=0,M=n.count;_<M;_+=3)o.fromBufferAttribute(n,_+0),l.fromBufferAttribute(n,_+1),d.fromBufferAttribute(n,_+2),g.subVectors(d,l),x.subVectors(o,l),g.cross(x),s.setXYZ(_+0,g.x,g.y,g.z),s.setXYZ(_+1,g.x,g.y,g.z),s.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const e=this.attributes.normal;for(let n=0,s=e.count;n<s;n++)Ht.fromBufferAttribute(e,n),Ht.normalize(),e.setXYZ(n,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(c,p){const m=c.array,g=c.itemSize,x=c.normalized,_=new m.constructor(p.length*g);let M=0,C=0;for(let y=0,v=p.length;y<v;y++){c.isInterleavedBufferAttribute?M=p[y]*c.data.stride+c.offset:M=p[y]*g;for(let b=0;b<g;b++)_[C++]=m[M++]}return new ci(_,g,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Dr,s=this.index.array,o=this.attributes;for(const c in o){const p=o[c],m=e(p,s);n.setAttribute(c,m)}const l=this.morphAttributes;for(const c in l){const p=[],m=l[c];for(let g=0,x=m.length;g<x;g++){const _=m[g],M=e(_,s);p.push(M)}n.morphAttributes[c]=p}n.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let c=0,p=d.length;c<p;c++){const m=d[c];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const o={};let l=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let x=0,_=m.length;x<_;x++){const M=m[x];g.push(M.toJSON(e.data))}g.length>0&&(o[p]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(n));const o=e.attributes;for(const m in o){const g=o[m];this.setAttribute(m,g.clone(n))}const l=e.morphAttributes;for(const m in l){const g=[],x=l[m];for(let _=0,M=x.length;_<M;_++)g.push(x[_].clone(n));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,g=d.length;m<g;m++){const x=d[m];this.addGroup(x.start,x.count,x.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pp=new Zt,ai=new xv,Xa=new Wc,mp=new ee,go=new ee,vo=new ee,_o=new ee,Ec=new ee,ja=new ee,qa=new at,Ya=new at,$a=new at,Tc=new ee,Za=new ee;class Ci extends In{constructor(e=new Dr,n=new am){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,d=o.length;l<d;l++){const c=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=l}}}}getVertexPosition(e,n){const s=this.geometry,o=s.attributes.position,l=s.morphAttributes.position,d=s.morphTargetsRelative;n.fromBufferAttribute(o,e);const c=this.morphTargetInfluences;if(l&&c){ja.set(0,0,0);for(let p=0,m=l.length;p<m;p++){const g=c[p],x=l[p];g!==0&&(Ec.fromBufferAttribute(x,e),d?ja.addScaledVector(Ec,g):ja.addScaledVector(Ec.sub(n),g))}n.add(ja)}return this.isSkinnedMesh&&this.boneTransform(e,n),n}raycast(e,n){const s=this.geometry,o=this.material,l=this.matrixWorld;if(o===void 0||(s.boundingSphere===null&&s.computeBoundingSphere(),Xa.copy(s.boundingSphere),Xa.applyMatrix4(l),ai.copy(e.ray).recast(e.near),Xa.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Xa,mp)===null||ai.origin.distanceToSquared(mp)>(e.far-e.near)**2))||(pp.copy(l).invert(),ai.copy(e.ray).applyMatrix4(pp),s.boundingBox!==null&&ai.intersectsBox(s.boundingBox)===!1))return;let d;const c=s.index,p=s.attributes.position,m=s.attributes.uv,g=s.attributes.uv2,x=s.groups,_=s.drawRange;if(c!==null)if(Array.isArray(o))for(let M=0,C=x.length;M<C;M++){const y=x[M],v=o[y.materialIndex],b=Math.max(y.start,_.start),N=Math.min(c.count,Math.min(y.start+y.count,_.start+_.count));for(let E=b,A=N;E<A;E+=3){const I=c.getX(E),U=c.getX(E+1),G=c.getX(E+2);d=Ka(this,v,e,ai,m,g,I,U,G),d&&(d.faceIndex=Math.floor(E/3),d.face.materialIndex=y.materialIndex,n.push(d))}}else{const M=Math.max(0,_.start),C=Math.min(c.count,_.start+_.count);for(let y=M,v=C;y<v;y+=3){const b=c.getX(y),N=c.getX(y+1),E=c.getX(y+2);d=Ka(this,o,e,ai,m,g,b,N,E),d&&(d.faceIndex=Math.floor(y/3),n.push(d))}}else if(p!==void 0)if(Array.isArray(o))for(let M=0,C=x.length;M<C;M++){const y=x[M],v=o[y.materialIndex],b=Math.max(y.start,_.start),N=Math.min(p.count,Math.min(y.start+y.count,_.start+_.count));for(let E=b,A=N;E<A;E+=3){const I=E,U=E+1,G=E+2;d=Ka(this,v,e,ai,m,g,I,U,G),d&&(d.faceIndex=Math.floor(E/3),d.face.materialIndex=y.materialIndex,n.push(d))}}else{const M=Math.max(0,_.start),C=Math.min(p.count,_.start+_.count);for(let y=M,v=C;y<v;y+=3){const b=y,N=y+1,E=y+2;d=Ka(this,o,e,ai,m,g,b,N,E),d&&(d.faceIndex=Math.floor(y/3),n.push(d))}}}}function Av(u,e,n,s,o,l,d,c){let p;if(e.side===Dn?p=s.intersectTriangle(d,l,o,!0,c):p=s.intersectTriangle(o,l,d,e.side===er,c),p===null)return null;Za.copy(c),Za.applyMatrix4(u.matrixWorld);const m=n.ray.origin.distanceTo(Za);return m<n.near||m>n.far?null:{distance:m,point:Za.clone(),object:u}}function Ka(u,e,n,s,o,l,d,c,p){u.getVertexPosition(d,go),u.getVertexPosition(c,vo),u.getVertexPosition(p,_o);const m=Av(u,e,n,s,go,vo,_o,Tc);if(m){o&&(qa.fromBufferAttribute(o,d),Ya.fromBufferAttribute(o,c),$a.fromBufferAttribute(o,p),m.uv=Ti.getUV(Tc,go,vo,_o,qa,Ya,$a,new at)),l&&(qa.fromBufferAttribute(l,d),Ya.fromBufferAttribute(l,c),$a.fromBufferAttribute(l,p),m.uv2=Ti.getUV(Tc,go,vo,_o,qa,Ya,$a,new at));const g={a:d,b:c,c:p,normal:new ee,materialIndex:0};Ti.getNormal(go,vo,_o,g.normal),m.face=g}return m}class Ro extends Dr{constructor(e=1,n=1,s=1,o=1,l=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:s,widthSegments:o,heightSegments:l,depthSegments:d};const c=this;o=Math.floor(o),l=Math.floor(l),d=Math.floor(d);const p=[],m=[],g=[],x=[];let _=0,M=0;C("z","y","x",-1,-1,s,n,e,d,l,0),C("z","y","x",1,-1,s,n,-e,d,l,1),C("x","z","y",1,1,e,s,n,o,d,2),C("x","z","y",1,-1,e,s,-n,o,d,3),C("x","y","z",1,-1,e,n,s,o,l,4),C("x","y","z",-1,-1,e,n,-s,o,l,5),this.setIndex(p),this.setAttribute("position",new Ar(m,3)),this.setAttribute("normal",new Ar(g,3)),this.setAttribute("uv",new Ar(x,2));function C(y,v,b,N,E,A,I,U,G,T,k){const H=A/G,oe=I/T,le=A/2,$=I/2,X=U/2,ne=G+1,de=T+1;let ie=0,B=0;const J=new ee;for(let j=0;j<de;j++){const F=j*oe-$;for(let D=0;D<ne;D++){const te=D*H-le;J[y]=te*N,J[v]=F*E,J[b]=X,m.push(J.x,J.y,J.z),J[y]=0,J[v]=0,J[b]=U>0?1:-1,g.push(J.x,J.y,J.z),x.push(D/G),x.push(1-j/T),ie+=1}}for(let j=0;j<T;j++)for(let F=0;F<G;F++){const D=_+F+ne*j,te=_+F+ne*(j+1),ce=_+(F+1)+ne*(j+1),W=_+(F+1)+ne*j;p.push(D,te,W),p.push(te,ce,W),B+=6}c.addGroup(M,B,k),M+=B,_+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Es(u){const e={};for(const n in u){e[n]={};for(const s in u[n]){const o=u[n][s];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?e[n][s]=o.clone():Array.isArray(o)?e[n][s]=o.slice():e[n][s]=o}}return e}function dn(u){const e={};for(let n=0;n<u.length;n++){const s=Es(u[n]);for(const o in s)e[o]=s[o]}return e}function Lv(u){const e=[];for(let n=0;n<u.length;n++)e.push(u[n].clone());return e}function cm(u){return u.getRenderTarget()===null&&u.outputEncoding===vt?li:Co}const Rv={clone:Es,merge:dn};var Pv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tr extends cl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pv,this.fragmentShader=Dv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Lv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const d=this.uniforms[o].value;d&&d.isTexture?n.uniforms[o]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?n.uniforms[o]={type:"c",value:d.getHex()}:d&&d.isVector2?n.uniforms[o]={type:"v2",value:d.toArray()}:d&&d.isVector3?n.uniforms[o]={type:"v3",value:d.toArray()}:d&&d.isVector4?n.uniforms[o]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?n.uniforms[o]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?n.uniforms[o]={type:"m4",value:d.toArray()}:n.uniforms[o]={value:d}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(n.extensions=s),n}}class fm extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(-n[8],-n[9],-n[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Jn extends fm{constructor(e=50,n=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ip*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ip*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,s,o,l,d){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(oc*.5*this.fov)/this.zoom,s=2*n,o=this.aspect*s,l=-.5*o;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;l+=d.offsetX*o/p,n-=d.offsetY*s/m,o*=d.width/p,s*=d.height/m}const c=this.filmOffset;c!==0&&(l+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,n,n-s,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const fs=-90,ds=1;class Iv extends In{constructor(e,n,s){super(),this.type="CubeCamera",this.renderTarget=s;const o=new Jn(fs,ds,e,n);o.layers=this.layers,o.up.set(0,1,0),o.lookAt(1,0,0),this.add(o);const l=new Jn(fs,ds,e,n);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(-1,0,0),this.add(l);const d=new Jn(fs,ds,e,n);d.layers=this.layers,d.up.set(0,0,-1),d.lookAt(0,1,0),this.add(d);const c=new Jn(fs,ds,e,n);c.layers=this.layers,c.up.set(0,0,1),c.lookAt(0,-1,0),this.add(c);const p=new Jn(fs,ds,e,n);p.layers=this.layers,p.up.set(0,1,0),p.lookAt(0,0,1),this.add(p);const m=new Jn(fs,ds,e,n);m.layers=this.layers,m.up.set(0,1,0),m.lookAt(0,0,-1),this.add(m)}update(e,n){this.parent===null&&this.updateMatrixWorld();const s=this.renderTarget,[o,l,d,c,p,m]=this.children,g=e.getRenderTarget(),x=e.toneMapping,_=e.xr.enabled;e.toneMapping=bi,e.xr.enabled=!1;const M=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0),e.render(n,o),e.setRenderTarget(s,1),e.render(n,l),e.setRenderTarget(s,2),e.render(n,d),e.setRenderTarget(s,3),e.render(n,c),e.setRenderTarget(s,4),e.render(n,p),s.texture.generateMipmaps=M,e.setRenderTarget(s,5),e.render(n,m),e.setRenderTarget(g),e.toneMapping=x,e.xr.enabled=_,s.texture.needsPMREMUpdate=!0}}class dm extends mn{constructor(e,n,s,o,l,d,c,p,m,g){e=e!==void 0?e:[],n=n!==void 0?n:Ss,super(e,n,s,o,l,d,c,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Nv extends Pr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new dm(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:an}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.encoding=n.encoding,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ro(5,5,5),l=new tr({name:"CubemapFromEquirect",uniforms:Es(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Dn,blending:Ji});l.uniforms.tEquirect.value=n;const d=new Ci(o,l),c=n.minFilter;return n.minFilter===Eo&&(n.minFilter=an),new Iv(1,10,this).update(e,d),n.minFilter=c,d.geometry.dispose(),d.material.dispose(),this}clear(e,n,s,o){const l=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(n,s,o);e.setRenderTarget(l)}}const Cc=new ee,Fv=new ee,kv=new pn;class Mr{constructor(e=new ee(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,s,o){return this.normal.set(e,n,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,s){const o=Cc.subVectors(s,n).cross(Fv.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const s=e.delta(Cc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:n.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const n=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return n<0&&s>0||s<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const s=n||kv.getNormalMatrix(e),o=this.coplanarPoint(Cc).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hs=new Wc,Qa=new ee;class hm{constructor(e=new Mr,n=new Mr,s=new Mr,o=new Mr,l=new Mr,d=new Mr){this.planes=[e,n,s,o,l,d]}set(e,n,s,o,l,d){const c=this.planes;return c[0].copy(e),c[1].copy(n),c[2].copy(s),c[3].copy(o),c[4].copy(l),c[5].copy(d),this}copy(e){const n=this.planes;for(let s=0;s<6;s++)n[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e){const n=this.planes,s=e.elements,o=s[0],l=s[1],d=s[2],c=s[3],p=s[4],m=s[5],g=s[6],x=s[7],_=s[8],M=s[9],C=s[10],y=s[11],v=s[12],b=s[13],N=s[14],E=s[15];return n[0].setComponents(c-o,x-p,y-_,E-v).normalize(),n[1].setComponents(c+o,x+p,y+_,E+v).normalize(),n[2].setComponents(c+l,x+m,y+M,E+b).normalize(),n[3].setComponents(c-l,x-m,y-M,E-b).normalize(),n[4].setComponents(c-d,x-g,y-C,E-N).normalize(),n[5].setComponents(c+d,x+g,y+C,E+N).normalize(),this}intersectsObject(e){const n=e.geometry;return n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSprite(e){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){const n=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(n[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const n=this.planes;for(let s=0;s<6;s++){const o=n[s];if(Qa.x=o.normal.x>0?e.max.x:e.min.x,Qa.y=o.normal.y>0?e.max.y:e.min.y,Qa.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function pm(){let u=null,e=!1,n=null,s=null;function o(l,d){n(l,d),s=u.requestAnimationFrame(o)}return{start:function(){e!==!0&&n!==null&&(s=u.requestAnimationFrame(o),e=!0)},stop:function(){u.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){n=l},setContext:function(l){u=l}}}function zv(u,e){const n=e.isWebGL2,s=new WeakMap;function o(m,g){const x=m.array,_=m.usage,M=u.createBuffer();u.bindBuffer(g,M),u.bufferData(g,x,_),m.onUploadCallback();let C;if(x instanceof Float32Array)C=5126;else if(x instanceof Uint16Array)if(m.isFloat16BufferAttribute)if(n)C=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else C=5123;else if(x instanceof Int16Array)C=5122;else if(x instanceof Uint32Array)C=5125;else if(x instanceof Int32Array)C=5124;else if(x instanceof Int8Array)C=5120;else if(x instanceof Uint8Array)C=5121;else if(x instanceof Uint8ClampedArray)C=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:M,type:C,bytesPerElement:x.BYTES_PER_ELEMENT,version:m.version}}function l(m,g,x){const _=g.array,M=g.updateRange;u.bindBuffer(x,m),M.count===-1?u.bufferSubData(x,0,_):(n?u.bufferSubData(x,M.offset*_.BYTES_PER_ELEMENT,_,M.offset,M.count):u.bufferSubData(x,M.offset*_.BYTES_PER_ELEMENT,_.subarray(M.offset,M.offset+M.count)),M.count=-1),g.onUploadCallback()}function d(m){return m.isInterleavedBufferAttribute&&(m=m.data),s.get(m)}function c(m){m.isInterleavedBufferAttribute&&(m=m.data);const g=s.get(m);g&&(u.deleteBuffer(g.buffer),s.delete(m))}function p(m,g){if(m.isGLBufferAttribute){const _=s.get(m);(!_||_.version<m.version)&&s.set(m,{buffer:m.buffer,type:m.type,bytesPerElement:m.elementSize,version:m.version});return}m.isInterleavedBufferAttribute&&(m=m.data);const x=s.get(m);x===void 0?s.set(m,o(m,g)):x.version<m.version&&(l(x.buffer,m,g),x.version=m.version)}return{get:d,remove:c,update:p}}class fl extends Dr{constructor(e=1,n=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:s,heightSegments:o};const l=e/2,d=n/2,c=Math.floor(s),p=Math.floor(o),m=c+1,g=p+1,x=e/c,_=n/p,M=[],C=[],y=[],v=[];for(let b=0;b<g;b++){const N=b*_-d;for(let E=0;E<m;E++){const A=E*x-l;C.push(A,-N,0),y.push(0,0,1),v.push(E/c),v.push(1-b/p)}}for(let b=0;b<p;b++)for(let N=0;N<c;N++){const E=N+m*b,A=N+m*(b+1),I=N+1+m*(b+1),U=N+1+m*b;M.push(E,A,U),M.push(A,I,U)}this.setIndex(M),this.setAttribute("position",new Ar(C,3)),this.setAttribute("normal",new Ar(y,3)),this.setAttribute("uv",new Ar(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fl(e.width,e.height,e.widthSegments,e.heightSegments)}}var Uv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Ov=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bv=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Vv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hv="vec3 transformed = vec3( position );",Xv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jv=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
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
#endif`,qv=`#ifdef USE_IRIDESCENCE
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
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,i_=`#define PI 3.141592653589793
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
}`,r_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s_=`vec3 transformedNormal = objectNormal;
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
#endif`,o_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c_="gl_FragColor = linearToOutputTexel( gl_FragColor );",f_=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g_=`#ifdef USE_ENVMAP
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
#endif`,v_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,__=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S_=`#ifdef USE_GRADIENTMAP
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
}`,M_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,w_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C_=`uniform bool receiveShadow;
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
#endif`,b_=`#if defined( USE_ENVMAP )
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
#endif`,A_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D_=`PhysicalMaterial material;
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
#endif`,I_=`struct PhysicalMaterial {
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
}`,N_=`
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
#endif`,k_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,z_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,B_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,V_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,H_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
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
#endif`,$_=`#ifdef USE_MORPHTARGETS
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
#endif`,Z_=`#ifdef USE_MORPHTARGETS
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
#endif`,K_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,Q_=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,J_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_x=`float getShadowMask() {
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
}`,xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,Rx=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,Px=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,Dx=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,Ix=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,Nx=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,Fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Gx=`#include <common>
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
}`,Hx=`#define DISTANCE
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
}`,Xx=`#define DISTANCE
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qx=`uniform sampler2D tEquirect;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Qx=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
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
}`,ey=`#define MATCAP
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
}`,ty=`#define MATCAP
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
}`,ny=`#define NORMAL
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
}`,iy=`#define NORMAL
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
}`,ry=`#define PHONG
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
}`,sy=`#define PHONG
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
}`,oy=`#define STANDARD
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
}`,ay=`#define STANDARD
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
}`,ly=`#define TOON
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
}`,uy=`#define TOON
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
}`,cy=`uniform float size;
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,hy=`uniform vec3 color;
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
}`,py=`uniform float rotation;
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
}`,my=`uniform vec3 diffuse;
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
}`,Ke={alphamap_fragment:Uv,alphamap_pars_fragment:Ov,alphatest_fragment:Bv,alphatest_pars_fragment:Vv,aomap_fragment:Gv,aomap_pars_fragment:Wv,begin_vertex:Hv,beginnormal_vertex:Xv,bsdfs:jv,iridescence_fragment:qv,bumpmap_pars_fragment:Yv,clipping_planes_fragment:$v,clipping_planes_pars_fragment:Zv,clipping_planes_pars_vertex:Kv,clipping_planes_vertex:Qv,color_fragment:Jv,color_pars_fragment:e_,color_pars_vertex:t_,color_vertex:n_,common:i_,cube_uv_reflection_fragment:r_,defaultnormal_vertex:s_,displacementmap_pars_vertex:o_,displacementmap_vertex:a_,emissivemap_fragment:l_,emissivemap_pars_fragment:u_,encodings_fragment:c_,encodings_pars_fragment:f_,envmap_fragment:d_,envmap_common_pars_fragment:h_,envmap_pars_fragment:p_,envmap_pars_vertex:m_,envmap_physical_pars_fragment:b_,envmap_vertex:g_,fog_vertex:v_,fog_pars_vertex:__,fog_fragment:x_,fog_pars_fragment:y_,gradientmap_pars_fragment:S_,lightmap_fragment:M_,lightmap_pars_fragment:w_,lights_lambert_fragment:E_,lights_lambert_pars_fragment:T_,lights_pars_begin:C_,lights_toon_fragment:A_,lights_toon_pars_fragment:L_,lights_phong_fragment:R_,lights_phong_pars_fragment:P_,lights_physical_fragment:D_,lights_physical_pars_fragment:I_,lights_fragment_begin:N_,lights_fragment_maps:F_,lights_fragment_end:k_,logdepthbuf_fragment:z_,logdepthbuf_pars_fragment:U_,logdepthbuf_pars_vertex:O_,logdepthbuf_vertex:B_,map_fragment:V_,map_pars_fragment:G_,map_particle_fragment:W_,map_particle_pars_fragment:H_,metalnessmap_fragment:X_,metalnessmap_pars_fragment:j_,morphcolor_vertex:q_,morphnormal_vertex:Y_,morphtarget_pars_vertex:$_,morphtarget_vertex:Z_,normal_fragment_begin:K_,normal_fragment_maps:Q_,normal_pars_fragment:J_,normal_pars_vertex:ex,normal_vertex:tx,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:sx,iridescence_pars_fragment:ox,output_fragment:ax,packing:lx,premultiplied_alpha_fragment:ux,project_vertex:cx,dithering_fragment:fx,dithering_pars_fragment:dx,roughnessmap_fragment:hx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:vx,shadowmask_pars_fragment:_x,skinbase_vertex:xx,skinning_pars_vertex:yx,skinning_vertex:Sx,skinnormal_vertex:Mx,specularmap_fragment:wx,specularmap_pars_fragment:Ex,tonemapping_fragment:Tx,tonemapping_pars_fragment:Cx,transmission_fragment:bx,transmission_pars_fragment:Ax,uv_pars_fragment:Lx,uv_pars_vertex:Rx,uv_vertex:Px,uv2_pars_fragment:Dx,uv2_pars_vertex:Ix,uv2_vertex:Nx,worldpos_vertex:Fx,background_vert:kx,background_frag:zx,backgroundCube_vert:Ux,backgroundCube_frag:Ox,cube_vert:Bx,cube_frag:Vx,depth_vert:Gx,depth_frag:Wx,distanceRGBA_vert:Hx,distanceRGBA_frag:Xx,equirect_vert:jx,equirect_frag:qx,linedashed_vert:Yx,linedashed_frag:$x,meshbasic_vert:Zx,meshbasic_frag:Kx,meshlambert_vert:Qx,meshlambert_frag:Jx,meshmatcap_vert:ey,meshmatcap_frag:ty,meshnormal_vert:ny,meshnormal_frag:iy,meshphong_vert:ry,meshphong_frag:sy,meshphysical_vert:oy,meshphysical_frag:ay,meshtoon_vert:ly,meshtoon_frag:uy,points_vert:cy,points_frag:fy,shadow_vert:dy,shadow_frag:hy,sprite_vert:py,sprite_frag:my},Ee={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new pn},uv2Transform:{value:new pn},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new pn}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new pn}}},ui={basic:{uniforms:dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new xt(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:dn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:dn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:dn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new xt(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:dn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:dn([Ee.points,Ee.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:dn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:dn([Ee.common,Ee.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:dn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:dn([Ee.sprite,Ee.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new pn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:dn([Ee.common,Ee.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:dn([Ee.lights,Ee.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ui.physical={uniforms:dn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new at(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Ja={r:0,b:0,g:0};function gy(u,e,n,s,o,l,d){const c=new xt(0);let p=l===!0?0:1,m,g,x=null,_=0,M=null;function C(v,b){let N=!1,E=b.isScene===!0?b.background:null;E&&E.isTexture&&(E=(b.backgroundBlurriness>0?n:e).get(E));const A=u.xr,I=A.getSession&&A.getSession();I&&I.environmentBlendMode==="additive"&&(E=null),E===null?y(c,p):E&&E.isColor&&(y(E,1),N=!0),(u.autoClear||N)&&u.clear(u.autoClearColor,u.autoClearDepth,u.autoClearStencil),E&&(E.isCubeTexture||E.mapping===ll)?(g===void 0&&(g=new Ci(new Ro(1,1,1),new tr({name:"BackgroundCubeMaterial",uniforms:Es(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(U,G,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),g.material.uniforms.envMap.value=E,g.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,g.material.toneMapped=E.encoding!==vt,(x!==E||_!==E.version||M!==u.toneMapping)&&(g.material.needsUpdate=!0,x=E,_=E.version,M=u.toneMapping),g.layers.enableAll(),v.unshift(g,g.geometry,g.material,0,0,null)):E&&E.isTexture&&(m===void 0&&(m=new Ci(new fl(2,2),new tr({name:"BackgroundMaterial",uniforms:Es(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(m)),m.material.uniforms.t2D.value=E,m.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,m.material.toneMapped=E.encoding!==vt,E.matrixAutoUpdate===!0&&E.updateMatrix(),m.material.uniforms.uvTransform.value.copy(E.matrix),(x!==E||_!==E.version||M!==u.toneMapping)&&(m.material.needsUpdate=!0,x=E,_=E.version,M=u.toneMapping),m.layers.enableAll(),v.unshift(m,m.geometry,m.material,0,0,null))}function y(v,b){v.getRGB(Ja,cm(u)),s.buffers.color.setClear(Ja.r,Ja.g,Ja.b,b,d)}return{getClearColor:function(){return c},setClearColor:function(v,b=1){c.set(v),p=b,y(c,p)},getClearAlpha:function(){return p},setClearAlpha:function(v){p=v,y(c,p)},render:C}}function vy(u,e,n,s){const o=u.getParameter(34921),l=s.isWebGL2?null:e.get("OES_vertex_array_object"),d=s.isWebGL2||l!==null,c={},p=v(null);let m=p,g=!1;function x(X,ne,de,ie,B){let J=!1;if(d){const j=y(ie,de,ne);m!==j&&(m=j,M(m.object)),J=b(X,ie,de,B),J&&N(X,ie,de,B)}else{const j=ne.wireframe===!0;(m.geometry!==ie.id||m.program!==de.id||m.wireframe!==j)&&(m.geometry=ie.id,m.program=de.id,m.wireframe=j,J=!0)}B!==null&&n.update(B,34963),(J||g)&&(g=!1,T(X,ne,de,ie),B!==null&&u.bindBuffer(34963,n.get(B).buffer))}function _(){return s.isWebGL2?u.createVertexArray():l.createVertexArrayOES()}function M(X){return s.isWebGL2?u.bindVertexArray(X):l.bindVertexArrayOES(X)}function C(X){return s.isWebGL2?u.deleteVertexArray(X):l.deleteVertexArrayOES(X)}function y(X,ne,de){const ie=de.wireframe===!0;let B=c[X.id];B===void 0&&(B={},c[X.id]=B);let J=B[ne.id];J===void 0&&(J={},B[ne.id]=J);let j=J[ie];return j===void 0&&(j=v(_()),J[ie]=j),j}function v(X){const ne=[],de=[],ie=[];for(let B=0;B<o;B++)ne[B]=0,de[B]=0,ie[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ne,enabledAttributes:de,attributeDivisors:ie,object:X,attributes:{},index:null}}function b(X,ne,de,ie){const B=m.attributes,J=ne.attributes;let j=0;const F=de.getAttributes();for(const D in F)if(F[D].location>=0){const ce=B[D];let W=J[D];if(W===void 0&&(D==="instanceMatrix"&&X.instanceMatrix&&(W=X.instanceMatrix),D==="instanceColor"&&X.instanceColor&&(W=X.instanceColor)),ce===void 0||ce.attribute!==W||W&&ce.data!==W.data)return!0;j++}return m.attributesNum!==j||m.index!==ie}function N(X,ne,de,ie){const B={},J=ne.attributes;let j=0;const F=de.getAttributes();for(const D in F)if(F[D].location>=0){let ce=J[D];ce===void 0&&(D==="instanceMatrix"&&X.instanceMatrix&&(ce=X.instanceMatrix),D==="instanceColor"&&X.instanceColor&&(ce=X.instanceColor));const W={};W.attribute=ce,ce&&ce.data&&(W.data=ce.data),B[D]=W,j++}m.attributes=B,m.attributesNum=j,m.index=ie}function E(){const X=m.newAttributes;for(let ne=0,de=X.length;ne<de;ne++)X[ne]=0}function A(X){I(X,0)}function I(X,ne){const de=m.newAttributes,ie=m.enabledAttributes,B=m.attributeDivisors;de[X]=1,ie[X]===0&&(u.enableVertexAttribArray(X),ie[X]=1),B[X]!==ne&&((s.isWebGL2?u:e.get("ANGLE_instanced_arrays"))[s.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](X,ne),B[X]=ne)}function U(){const X=m.newAttributes,ne=m.enabledAttributes;for(let de=0,ie=ne.length;de<ie;de++)ne[de]!==X[de]&&(u.disableVertexAttribArray(de),ne[de]=0)}function G(X,ne,de,ie,B,J){s.isWebGL2===!0&&(de===5124||de===5125)?u.vertexAttribIPointer(X,ne,de,B,J):u.vertexAttribPointer(X,ne,de,ie,B,J)}function T(X,ne,de,ie){if(s.isWebGL2===!1&&(X.isInstancedMesh||ie.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;E();const B=ie.attributes,J=de.getAttributes(),j=ne.defaultAttributeValues;for(const F in J){const D=J[F];if(D.location>=0){let te=B[F];if(te===void 0&&(F==="instanceMatrix"&&X.instanceMatrix&&(te=X.instanceMatrix),F==="instanceColor"&&X.instanceColor&&(te=X.instanceColor)),te!==void 0){const ce=te.normalized,W=te.itemSize,ve=n.get(te);if(ve===void 0)continue;const xe=ve.buffer,_e=ve.type,Se=ve.bytesPerElement;if(te.isInterleavedBufferAttribute){const Re=te.data,Ye=Re.stride,Ze=te.offset;if(Re.isInstancedInterleavedBuffer){for(let et=0;et<D.locationSize;et++)I(D.location+et,Re.meshPerAttribute);X.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let et=0;et<D.locationSize;et++)A(D.location+et);u.bindBuffer(34962,xe);for(let et=0;et<D.locationSize;et++)G(D.location+et,W/D.locationSize,_e,ce,Ye*Se,(Ze+W/D.locationSize*et)*Se)}else{if(te.isInstancedBufferAttribute){for(let Re=0;Re<D.locationSize;Re++)I(D.location+Re,te.meshPerAttribute);X.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Re=0;Re<D.locationSize;Re++)A(D.location+Re);u.bindBuffer(34962,xe);for(let Re=0;Re<D.locationSize;Re++)G(D.location+Re,W/D.locationSize,_e,ce,W*Se,W/D.locationSize*Re*Se)}}else if(j!==void 0){const ce=j[F];if(ce!==void 0)switch(ce.length){case 2:u.vertexAttrib2fv(D.location,ce);break;case 3:u.vertexAttrib3fv(D.location,ce);break;case 4:u.vertexAttrib4fv(D.location,ce);break;default:u.vertexAttrib1fv(D.location,ce)}}}}U()}function k(){le();for(const X in c){const ne=c[X];for(const de in ne){const ie=ne[de];for(const B in ie)C(ie[B].object),delete ie[B];delete ne[de]}delete c[X]}}function H(X){if(c[X.id]===void 0)return;const ne=c[X.id];for(const de in ne){const ie=ne[de];for(const B in ie)C(ie[B].object),delete ie[B];delete ne[de]}delete c[X.id]}function oe(X){for(const ne in c){const de=c[ne];if(de[X.id]===void 0)continue;const ie=de[X.id];for(const B in ie)C(ie[B].object),delete ie[B];delete de[X.id]}}function le(){$(),g=!0,m!==p&&(m=p,M(m.object))}function $(){p.geometry=null,p.program=null,p.wireframe=!1}return{setup:x,reset:le,resetDefaultState:$,dispose:k,releaseStatesOfGeometry:H,releaseStatesOfProgram:oe,initAttributes:E,enableAttribute:A,disableUnusedAttributes:U}}function _y(u,e,n,s){const o=s.isWebGL2;let l;function d(m){l=m}function c(m,g){u.drawArrays(l,m,g),n.update(g,l,1)}function p(m,g,x){if(x===0)return;let _,M;if(o)_=u,M="drawArraysInstanced";else if(_=e.get("ANGLE_instanced_arrays"),M="drawArraysInstancedANGLE",_===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}_[M](l,m,g,x),n.update(g,l,x)}this.setMode=d,this.render=c,this.renderInstances=p}function xy(u,e,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const G=e.get("EXT_texture_filter_anisotropic");s=u.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(G){if(G==="highp"){if(u.getShaderPrecisionFormat(35633,36338).precision>0&&u.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";G="mediump"}return G==="mediump"&&u.getShaderPrecisionFormat(35633,36337).precision>0&&u.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const d=typeof WebGL2RenderingContext<"u"&&u instanceof WebGL2RenderingContext;let c=n.precision!==void 0?n.precision:"highp";const p=l(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);const m=d||e.has("WEBGL_draw_buffers"),g=n.logarithmicDepthBuffer===!0,x=u.getParameter(34930),_=u.getParameter(35660),M=u.getParameter(3379),C=u.getParameter(34076),y=u.getParameter(34921),v=u.getParameter(36347),b=u.getParameter(36348),N=u.getParameter(36349),E=_>0,A=d||e.has("OES_texture_float"),I=E&&A,U=d?u.getParameter(36183):0;return{isWebGL2:d,drawBuffers:m,getMaxAnisotropy:o,getMaxPrecision:l,precision:c,logarithmicDepthBuffer:g,maxTextures:x,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:C,maxAttributes:y,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:N,vertexTextures:E,floatFragmentTextures:A,floatVertexTextures:I,maxSamples:U}}function yy(u){const e=this;let n=null,s=0,o=!1,l=!1;const d=new Mr,c=new pn,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(x,_){const M=x.length!==0||_||s!==0||o;return o=_,s=x.length,M},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,_){n=g(x,_,0)},this.setState=function(x,_,M){const C=x.clippingPlanes,y=x.clipIntersection,v=x.clipShadows,b=u.get(x);if(!o||C===null||C.length===0||l&&!v)l?g(null):m();else{const N=l?0:s,E=N*4;let A=b.clippingState||null;p.value=A,A=g(C,_,E,M);for(let I=0;I!==E;++I)A[I]=n[I];b.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=N}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(x,_,M,C){const y=x!==null?x.length:0;let v=null;if(y!==0){if(v=p.value,C!==!0||v===null){const b=M+y*4,N=_.matrixWorldInverse;c.getNormalMatrix(N),(v===null||v.length<b)&&(v=new Float32Array(b));for(let E=0,A=M;E!==y;++E,A+=4)d.copy(x[E]).applyMatrix4(N,c),d.normal.toArray(v,A),v[A+3]=d.constant}p.value=v,p.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}function Sy(u){let e=new WeakMap;function n(d,c){return c===Ic?d.mapping=Ss:c===Nc&&(d.mapping=Ms),d}function s(d){if(d&&d.isTexture&&d.isRenderTargetTexture===!1){const c=d.mapping;if(c===Ic||c===Nc)if(e.has(d)){const p=e.get(d).texture;return n(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const m=new Nv(p.height/2);return m.fromEquirectangularTexture(u,d),e.set(d,m),d.addEventListener("dispose",o),n(m.texture,d.mapping)}else return null}}return d}function o(d){const c=d.target;c.removeEventListener("dispose",o);const p=e.get(c);p!==void 0&&(e.delete(c),p.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}class mm extends fm{constructor(e=-1,n=1,s=1,o=-1,l=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=s,this.bottom=o,this.near=l,this.far=d,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,s,o,l,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=s-e,d=s+e,c=o+n,p=o-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,d=l+m*this.view.width,c-=g*this.view.offsetY,p=c-g*this.view.height}this.projectionMatrix.makeOrthographic(l,d,c,p,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const vs=4,gp=[.125,.215,.35,.446,.526,.582],Er=20,bc=new mm,vp=new xt;let Ac=null;const wr=(1+Math.sqrt(5))/2,ps=1/wr,_p=[new ee(1,1,1),new ee(-1,1,1),new ee(1,1,-1),new ee(-1,1,-1),new ee(0,wr,ps),new ee(0,wr,-ps),new ee(ps,0,wr),new ee(-ps,0,wr),new ee(wr,ps,0),new ee(-wr,ps,0)];class xp{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,s=.1,o=100){Ac=this._renderer.getRenderTarget(),this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,o,l),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ac),e.scissorTest=!1,el(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ss||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ac=this._renderer.getRenderTarget();const s=n||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,s={magFilter:an,minFilter:an,generateMipmaps:!1,type:To,format:ti,encoding:Rr,depthBuffer:!1},o=yp(e,n,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yp(e,n,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=My(l)),this._blurMaterial=wy(l,e,n)}return o}_compileMaterial(e){const n=new Ci(this._lodPlanes[0],e);this._renderer.compile(n,bc)}_sceneToCubeUV(e,n,s,o){const c=new Jn(90,1,n,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,_=g.toneMapping;g.getClearColor(vp),g.toneMapping=bi,g.autoClear=!1;const M=new am({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),C=new Ci(new Ro,M);let y=!1;const v=e.background;v?v.isColor&&(M.color.copy(v),e.background=null,y=!0):(M.color.copy(vp),y=!0);for(let b=0;b<6;b++){const N=b%3;N===0?(c.up.set(0,p[b],0),c.lookAt(m[b],0,0)):N===1?(c.up.set(0,0,p[b]),c.lookAt(0,m[b],0)):(c.up.set(0,p[b],0),c.lookAt(0,0,m[b]));const E=this._cubeSize;el(o,N*E,b>2?E:0,E,E),g.setRenderTarget(o),y&&g.render(C,c),g.render(e,c)}C.geometry.dispose(),C.material.dispose(),g.toneMapping=_,g.autoClear=x,e.background=v}_textureToCubeUV(e,n){const s=this._renderer,o=e.mapping===Ss||e.mapping===Ms;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sp());const l=o?this._cubemapMaterial:this._equirectMaterial,d=new Ci(this._lodPlanes[0],l),c=l.uniforms;c.envMap.value=e;const p=this._cubeSize;el(n,0,0,3*p,2*p),s.setRenderTarget(n),s.render(d,bc)}_applyPMREM(e){const n=this._renderer,s=n.autoClear;n.autoClear=!1;for(let o=1;o<this._lodPlanes.length;o++){const l=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),d=_p[(o-1)%_p.length];this._blur(e,o-1,o,l,d)}n.autoClear=s}_blur(e,n,s,o,l){const d=this._pingPongRenderTarget;this._halfBlur(e,d,n,s,o,"latitudinal",l),this._halfBlur(d,e,s,s,o,"longitudinal",l)}_halfBlur(e,n,s,o,l,d,c){const p=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,x=new Ci(this._lodPlanes[o],m),_=m.uniforms,M=this._sizeLods[s]-1,C=isFinite(l)?Math.PI/(2*M):2*Math.PI/(2*Er-1),y=l/C,v=isFinite(l)?1+Math.floor(g*y):Er;v>Er&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Er}`);const b=[];let N=0;for(let G=0;G<Er;++G){const T=G/y,k=Math.exp(-T*T/2);b.push(k),G===0?N+=k:G<v&&(N+=2*k)}for(let G=0;G<b.length;G++)b[G]=b[G]/N;_.envMap.value=e.texture,_.samples.value=v,_.weights.value=b,_.latitudinal.value=d==="latitudinal",c&&(_.poleAxis.value=c);const{_lodMax:E}=this;_.dTheta.value=C,_.mipInt.value=E-s;const A=this._sizeLods[o],I=3*A*(o>E-vs?o-E+vs:0),U=4*(this._cubeSize-A);el(n,I,U,3*A,2*A),p.setRenderTarget(n),p.render(x,bc)}}function My(u){const e=[],n=[],s=[];let o=u;const l=u-vs+1+gp.length;for(let d=0;d<l;d++){const c=Math.pow(2,o);n.push(c);let p=1/c;d>u-vs?p=gp[d-u+vs-1]:d===0&&(p=0),s.push(p);const m=1/(c-2),g=-m,x=1+m,_=[g,g,x,g,x,x,g,g,x,x,g,x],M=6,C=6,y=3,v=2,b=1,N=new Float32Array(y*C*M),E=new Float32Array(v*C*M),A=new Float32Array(b*C*M);for(let U=0;U<M;U++){const G=U%3*2/3-1,T=U>2?0:-1,k=[G,T,0,G+2/3,T,0,G+2/3,T+1,0,G,T,0,G+2/3,T+1,0,G,T+1,0];N.set(k,y*C*U),E.set(_,v*C*U);const H=[U,U,U,U,U,U];A.set(H,b*C*U)}const I=new Dr;I.setAttribute("position",new ci(N,y)),I.setAttribute("uv",new ci(E,v)),I.setAttribute("faceIndex",new ci(A,b)),e.push(I),o>vs&&o--}return{lodPlanes:e,sizeLods:n,sigmas:s}}function yp(u,e,n){const s=new Pr(u,e,n);return s.texture.mapping=ll,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function el(u,e,n,s,o){u.viewport.set(e,n,s,o),u.scissor.set(e,n,s,o)}function wy(u,e,n){const s=new Float32Array(Er),o=new ee(0,1,0);return new tr({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${u}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Sp(){return new tr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Mp(){return new tr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}function Ey(u){let e=new WeakMap,n=null;function s(c){if(c&&c.isTexture){const p=c.mapping,m=p===Ic||p===Nc,g=p===Ss||p===Ms;if(m||g)if(c.isRenderTargetTexture&&c.needsPMREMUpdate===!0){c.needsPMREMUpdate=!1;let x=e.get(c);return n===null&&(n=new xp(u)),x=m?n.fromEquirectangular(c,x):n.fromCubemap(c,x),e.set(c,x),x.texture}else{if(e.has(c))return e.get(c).texture;{const x=c.image;if(m&&x&&x.height>0||g&&x&&o(x)){n===null&&(n=new xp(u));const _=m?n.fromEquirectangular(c):n.fromCubemap(c);return e.set(c,_),c.addEventListener("dispose",l),_.texture}else return null}}}return c}function o(c){let p=0;const m=6;for(let g=0;g<m;g++)c[g]!==void 0&&p++;return p===m}function l(c){const p=c.target;p.removeEventListener("dispose",l);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Ty(u){const e={};function n(s){if(e[s]!==void 0)return e[s];let o;switch(s){case"WEBGL_depth_texture":o=u.getExtension("WEBGL_depth_texture")||u.getExtension("MOZ_WEBGL_depth_texture")||u.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=u.getExtension("EXT_texture_filter_anisotropic")||u.getExtension("MOZ_EXT_texture_filter_anisotropic")||u.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=u.getExtension("WEBGL_compressed_texture_s3tc")||u.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||u.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=u.getExtension("WEBGL_compressed_texture_pvrtc")||u.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=u.getExtension(s)}return e[s]=o,o}return{has:function(s){return n(s)!==null},init:function(s){s.isWebGL2?n("EXT_color_buffer_float"):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(s){const o=n(s);return o===null&&console.warn("THREE.WebGLRenderer: "+s+" extension not supported."),o}}}function Cy(u,e,n,s){const o={},l=new WeakMap;function d(x){const _=x.target;_.index!==null&&e.remove(_.index);for(const C in _.attributes)e.remove(_.attributes[C]);_.removeEventListener("dispose",d),delete o[_.id];const M=l.get(_);M&&(e.remove(M),l.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function c(x,_){return o[_.id]===!0||(_.addEventListener("dispose",d),o[_.id]=!0,n.memory.geometries++),_}function p(x){const _=x.attributes;for(const C in _)e.update(_[C],34962);const M=x.morphAttributes;for(const C in M){const y=M[C];for(let v=0,b=y.length;v<b;v++)e.update(y[v],34962)}}function m(x){const _=[],M=x.index,C=x.attributes.position;let y=0;if(M!==null){const N=M.array;y=M.version;for(let E=0,A=N.length;E<A;E+=3){const I=N[E+0],U=N[E+1],G=N[E+2];_.push(I,U,U,G,G,I)}}else{const N=C.array;y=C.version;for(let E=0,A=N.length/3-1;E<A;E+=3){const I=E+0,U=E+1,G=E+2;_.push(I,U,U,G,G,I)}}const v=new(tm(_)?um:lm)(_,1);v.version=y;const b=l.get(x);b&&e.remove(b),l.set(x,v)}function g(x){const _=l.get(x);if(_){const M=x.index;M!==null&&_.version<M.version&&m(x)}else m(x);return l.get(x)}return{get:c,update:p,getWireframeAttribute:g}}function by(u,e,n,s){const o=s.isWebGL2;let l;function d(_){l=_}let c,p;function m(_){c=_.type,p=_.bytesPerElement}function g(_,M){u.drawElements(l,M,c,_*p),n.update(M,l,1)}function x(_,M,C){if(C===0)return;let y,v;if(o)y=u,v="drawElementsInstanced";else if(y=e.get("ANGLE_instanced_arrays"),v="drawElementsInstancedANGLE",y===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}y[v](l,M,c,_*p,C),n.update(M,l,C)}this.setMode=d,this.setIndex=m,this.render=g,this.renderInstances=x}function Ay(u){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,d,c){switch(n.calls++,d){case 4:n.triangles+=c*(l/3);break;case 1:n.lines+=c*(l/2);break;case 3:n.lines+=c*(l-1);break;case 2:n.lines+=c*l;break;case 0:n.points+=c*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function o(){n.frame++,n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:o,update:s}}function Ly(u,e){return u[0]-e[0]}function Ry(u,e){return Math.abs(e[1])-Math.abs(u[1])}function Py(u,e,n){const s={},o=new Float32Array(8),l=new WeakMap,d=new $t,c=[];for(let m=0;m<8;m++)c[m]=[m,0];function p(m,g,x){const _=m.morphTargetInfluences;if(e.isWebGL2===!0){const C=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,y=C!==void 0?C.length:0;let v=l.get(g);if(v===void 0||v.count!==y){let ne=function(){$.dispose(),l.delete(g),g.removeEventListener("dispose",ne)};var M=ne;v!==void 0&&v.texture.dispose();const E=g.morphAttributes.position!==void 0,A=g.morphAttributes.normal!==void 0,I=g.morphAttributes.color!==void 0,U=g.morphAttributes.position||[],G=g.morphAttributes.normal||[],T=g.morphAttributes.color||[];let k=0;E===!0&&(k=1),A===!0&&(k=2),I===!0&&(k=3);let H=g.attributes.position.count*k,oe=1;H>e.maxTextureSize&&(oe=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const le=new Float32Array(H*oe*4*y),$=new rm(le,H,oe,y);$.type=Cr,$.needsUpdate=!0;const X=k*4;for(let de=0;de<y;de++){const ie=U[de],B=G[de],J=T[de],j=H*oe*4*de;for(let F=0;F<ie.count;F++){const D=F*X;E===!0&&(d.fromBufferAttribute(ie,F),le[j+D+0]=d.x,le[j+D+1]=d.y,le[j+D+2]=d.z,le[j+D+3]=0),A===!0&&(d.fromBufferAttribute(B,F),le[j+D+4]=d.x,le[j+D+5]=d.y,le[j+D+6]=d.z,le[j+D+7]=0),I===!0&&(d.fromBufferAttribute(J,F),le[j+D+8]=d.x,le[j+D+9]=d.y,le[j+D+10]=d.z,le[j+D+11]=J.itemSize===4?d.w:1)}}v={count:y,texture:$,size:new at(H,oe)},l.set(g,v),g.addEventListener("dispose",ne)}let b=0;for(let E=0;E<_.length;E++)b+=_[E];const N=g.morphTargetsRelative?1:1-b;x.getUniforms().setValue(u,"morphTargetBaseInfluence",N),x.getUniforms().setValue(u,"morphTargetInfluences",_),x.getUniforms().setValue(u,"morphTargetsTexture",v.texture,n),x.getUniforms().setValue(u,"morphTargetsTextureSize",v.size)}else{const C=_===void 0?0:_.length;let y=s[g.id];if(y===void 0||y.length!==C){y=[];for(let A=0;A<C;A++)y[A]=[A,0];s[g.id]=y}for(let A=0;A<C;A++){const I=y[A];I[0]=A,I[1]=_[A]}y.sort(Ry);for(let A=0;A<8;A++)A<C&&y[A][1]?(c[A][0]=y[A][0],c[A][1]=y[A][1]):(c[A][0]=Number.MAX_SAFE_INTEGER,c[A][1]=0);c.sort(Ly);const v=g.morphAttributes.position,b=g.morphAttributes.normal;let N=0;for(let A=0;A<8;A++){const I=c[A],U=I[0],G=I[1];U!==Number.MAX_SAFE_INTEGER&&G?(v&&g.getAttribute("morphTarget"+A)!==v[U]&&g.setAttribute("morphTarget"+A,v[U]),b&&g.getAttribute("morphNormal"+A)!==b[U]&&g.setAttribute("morphNormal"+A,b[U]),o[A]=G,N+=G):(v&&g.hasAttribute("morphTarget"+A)===!0&&g.deleteAttribute("morphTarget"+A),b&&g.hasAttribute("morphNormal"+A)===!0&&g.deleteAttribute("morphNormal"+A),o[A]=0)}const E=g.morphTargetsRelative?1:1-N;x.getUniforms().setValue(u,"morphTargetBaseInfluence",E),x.getUniforms().setValue(u,"morphTargetInfluences",o)}}return{update:p}}function Dy(u,e,n,s){let o=new WeakMap;function l(p){const m=s.render.frame,g=p.geometry,x=e.get(p,g);return o.get(x)!==m&&(e.update(x),o.set(x,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",c)===!1&&p.addEventListener("dispose",c),n.update(p.instanceMatrix,34962),p.instanceColor!==null&&n.update(p.instanceColor,34962)),x}function d(){o=new WeakMap}function c(p){const m=p.target;m.removeEventListener("dispose",c),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:l,dispose:d}}const gm=new mn,vm=new rm,_m=new vv,xm=new dm,wp=[],Ep=[],Tp=new Float32Array(16),Cp=new Float32Array(9),bp=new Float32Array(4);function Cs(u,e,n){const s=u[0];if(s<=0||s>0)return u;const o=e*n;let l=wp[o];if(l===void 0&&(l=new Float32Array(o),wp[o]=l),e!==0){s.toArray(l,0);for(let d=1,c=0;d!==e;++d)c+=n,u[d].toArray(l,c)}return l}function kt(u,e){if(u.length!==e.length)return!1;for(let n=0,s=u.length;n<s;n++)if(u[n]!==e[n])return!1;return!0}function zt(u,e){for(let n=0,s=e.length;n<s;n++)u[n]=e[n]}function dl(u,e){let n=Ep[e];n===void 0&&(n=new Int32Array(e),Ep[e]=n);for(let s=0;s!==e;++s)n[s]=u.allocateTextureUnit();return n}function Iy(u,e){const n=this.cache;n[0]!==e&&(u.uniform1f(this.addr,e),n[0]=e)}function Ny(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(u.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(kt(n,e))return;u.uniform2fv(this.addr,e),zt(n,e)}}function Fy(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(u.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(u.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(kt(n,e))return;u.uniform3fv(this.addr,e),zt(n,e)}}function ky(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(u.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(kt(n,e))return;u.uniform4fv(this.addr,e),zt(n,e)}}function zy(u,e){const n=this.cache,s=e.elements;if(s===void 0){if(kt(n,e))return;u.uniformMatrix2fv(this.addr,!1,e),zt(n,e)}else{if(kt(n,s))return;bp.set(s),u.uniformMatrix2fv(this.addr,!1,bp),zt(n,s)}}function Uy(u,e){const n=this.cache,s=e.elements;if(s===void 0){if(kt(n,e))return;u.uniformMatrix3fv(this.addr,!1,e),zt(n,e)}else{if(kt(n,s))return;Cp.set(s),u.uniformMatrix3fv(this.addr,!1,Cp),zt(n,s)}}function Oy(u,e){const n=this.cache,s=e.elements;if(s===void 0){if(kt(n,e))return;u.uniformMatrix4fv(this.addr,!1,e),zt(n,e)}else{if(kt(n,s))return;Tp.set(s),u.uniformMatrix4fv(this.addr,!1,Tp),zt(n,s)}}function By(u,e){const n=this.cache;n[0]!==e&&(u.uniform1i(this.addr,e),n[0]=e)}function Vy(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(u.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(kt(n,e))return;u.uniform2iv(this.addr,e),zt(n,e)}}function Gy(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(u.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(kt(n,e))return;u.uniform3iv(this.addr,e),zt(n,e)}}function Wy(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(u.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(kt(n,e))return;u.uniform4iv(this.addr,e),zt(n,e)}}function Hy(u,e){const n=this.cache;n[0]!==e&&(u.uniform1ui(this.addr,e),n[0]=e)}function Xy(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(u.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(kt(n,e))return;u.uniform2uiv(this.addr,e),zt(n,e)}}function jy(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(u.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(kt(n,e))return;u.uniform3uiv(this.addr,e),zt(n,e)}}function qy(u,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(u.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(kt(n,e))return;u.uniform4uiv(this.addr,e),zt(n,e)}}function Yy(u,e,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(u.uniform1i(this.addr,o),s[0]=o),n.setTexture2D(e||gm,o)}function $y(u,e,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(u.uniform1i(this.addr,o),s[0]=o),n.setTexture3D(e||_m,o)}function Zy(u,e,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(u.uniform1i(this.addr,o),s[0]=o),n.setTextureCube(e||xm,o)}function Ky(u,e,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(u.uniform1i(this.addr,o),s[0]=o),n.setTexture2DArray(e||vm,o)}function Qy(u){switch(u){case 5126:return Iy;case 35664:return Ny;case 35665:return Fy;case 35666:return ky;case 35674:return zy;case 35675:return Uy;case 35676:return Oy;case 5124:case 35670:return By;case 35667:case 35671:return Vy;case 35668:case 35672:return Gy;case 35669:case 35673:return Wy;case 5125:return Hy;case 36294:return Xy;case 36295:return jy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return Ky}}function Jy(u,e){u.uniform1fv(this.addr,e)}function eS(u,e){const n=Cs(e,this.size,2);u.uniform2fv(this.addr,n)}function tS(u,e){const n=Cs(e,this.size,3);u.uniform3fv(this.addr,n)}function nS(u,e){const n=Cs(e,this.size,4);u.uniform4fv(this.addr,n)}function iS(u,e){const n=Cs(e,this.size,4);u.uniformMatrix2fv(this.addr,!1,n)}function rS(u,e){const n=Cs(e,this.size,9);u.uniformMatrix3fv(this.addr,!1,n)}function sS(u,e){const n=Cs(e,this.size,16);u.uniformMatrix4fv(this.addr,!1,n)}function oS(u,e){u.uniform1iv(this.addr,e)}function aS(u,e){u.uniform2iv(this.addr,e)}function lS(u,e){u.uniform3iv(this.addr,e)}function uS(u,e){u.uniform4iv(this.addr,e)}function cS(u,e){u.uniform1uiv(this.addr,e)}function fS(u,e){u.uniform2uiv(this.addr,e)}function dS(u,e){u.uniform3uiv(this.addr,e)}function hS(u,e){u.uniform4uiv(this.addr,e)}function pS(u,e,n){const s=this.cache,o=e.length,l=dl(n,o);kt(s,l)||(u.uniform1iv(this.addr,l),zt(s,l));for(let d=0;d!==o;++d)n.setTexture2D(e[d]||gm,l[d])}function mS(u,e,n){const s=this.cache,o=e.length,l=dl(n,o);kt(s,l)||(u.uniform1iv(this.addr,l),zt(s,l));for(let d=0;d!==o;++d)n.setTexture3D(e[d]||_m,l[d])}function gS(u,e,n){const s=this.cache,o=e.length,l=dl(n,o);kt(s,l)||(u.uniform1iv(this.addr,l),zt(s,l));for(let d=0;d!==o;++d)n.setTextureCube(e[d]||xm,l[d])}function vS(u,e,n){const s=this.cache,o=e.length,l=dl(n,o);kt(s,l)||(u.uniform1iv(this.addr,l),zt(s,l));for(let d=0;d!==o;++d)n.setTexture2DArray(e[d]||vm,l[d])}function _S(u){switch(u){case 5126:return Jy;case 35664:return eS;case 35665:return tS;case 35666:return nS;case 35674:return iS;case 35675:return rS;case 35676:return sS;case 5124:case 35670:return oS;case 35667:case 35671:return aS;case 35668:case 35672:return lS;case 35669:case 35673:return uS;case 5125:return cS;case 36294:return fS;case 36295:return dS;case 36296:return hS;case 35678:case 36198:case 36298:case 36306:case 35682:return pS;case 35679:case 36299:case 36307:return mS;case 35680:case 36300:case 36308:case 36293:return gS;case 36289:case 36303:case 36311:case 36292:return vS}}class xS{constructor(e,n,s){this.id=e,this.addr=s,this.cache=[],this.setValue=Qy(n.type)}}class yS{constructor(e,n,s){this.id=e,this.addr=s,this.cache=[],this.size=n.size,this.setValue=_S(n.type)}}class SS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,s){const o=this.seq;for(let l=0,d=o.length;l!==d;++l){const c=o[l];c.setValue(e,n[c.id],s)}}}const Lc=/(\w+)(\])?(\[|\.)?/g;function Ap(u,e){u.seq.push(e),u.map[e.id]=e}function MS(u,e,n){const s=u.name,o=s.length;for(Lc.lastIndex=0;;){const l=Lc.exec(s),d=Lc.lastIndex;let c=l[1];const p=l[2]==="]",m=l[3];if(p&&(c=c|0),m===void 0||m==="["&&d+2===o){Ap(n,m===void 0?new xS(c,u,e):new yS(c,u,e));break}else{let x=n.map[c];x===void 0&&(x=new SS(c),Ap(n,x)),n=x}}}class il{constructor(e,n){this.seq=[],this.map={};const s=e.getProgramParameter(n,35718);for(let o=0;o<s;++o){const l=e.getActiveUniform(n,o),d=e.getUniformLocation(n,l.name);MS(l,d,this)}}setValue(e,n,s,o){const l=this.map[n];l!==void 0&&l.setValue(e,s,o)}setOptional(e,n,s){const o=n[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,n,s,o){for(let l=0,d=n.length;l!==d;++l){const c=n[l],p=s[c.id];p.needsUpdate!==!1&&c.setValue(e,p.value,o)}}static seqWithValue(e,n){const s=[];for(let o=0,l=e.length;o!==l;++o){const d=e[o];d.id in n&&s.push(d)}return s}}function Lp(u,e,n){const s=u.createShader(e);return u.shaderSource(s,n),u.compileShader(s),s}let wS=0;function ES(u,e){const n=u.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,n.length);for(let d=o;d<l;d++){const c=d+1;s.push(`${c===e?">":" "} ${c}: ${n[d]}`)}return s.join(`
`)}function TS(u){switch(u){case Rr:return["Linear","( value )"];case vt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",u),["Linear","( value )"]}}function Rp(u,e,n){const s=u.getShaderParameter(e,35713),o=u.getShaderInfoLog(e).trim();if(s&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const d=parseInt(l[1]);return n.toUpperCase()+`

`+o+`

`+ES(u.getShaderSource(e),d)}else return o}function CS(u,e){const n=TS(e);return"vec4 "+u+"( vec4 value ) { return LinearTo"+n[0]+n[1]+"; }"}function bS(u,e){let n;switch(e){case k0:n="Linear";break;case z0:n="Reinhard";break;case U0:n="OptimizedCineon";break;case O0:n="ACESFilmic";break;case B0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+u+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function AS(u){return[u.extensionDerivatives||u.envMapCubeUVHeight||u.bumpMap||u.tangentSpaceNormalMap||u.clearcoatNormalMap||u.flatShading||u.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(u.extensionFragDepth||u.logarithmicDepthBuffer)&&u.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",u.extensionDrawBuffers&&u.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(u.extensionShaderTextureLOD||u.envMap||u.transmission)&&u.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(wo).join(`
`)}function LS(u){const e=[];for(const n in u){const s=u[n];s!==!1&&e.push("#define "+n+" "+s)}return e.join(`
`)}function RS(u,e){const n={},s=u.getProgramParameter(e,35721);for(let o=0;o<s;o++){const l=u.getActiveAttrib(e,o),d=l.name;let c=1;l.type===35674&&(c=2),l.type===35675&&(c=3),l.type===35676&&(c=4),n[d]={type:l.type,location:u.getAttribLocation(e,d),locationSize:c}}return n}function wo(u){return u!==""}function Pp(u,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return u.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dp(u,e){return u.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const PS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(u){return u.replace(PS,DS)}function DS(u,e){const n=Ke[e];if(n===void 0)throw new Error("Can not resolve #include <"+e+">");return Uc(n)}const IS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(u){return u.replace(IS,NS)}function NS(u,e,n,s){let o="";for(let l=parseInt(e);l<parseInt(n);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Np(u){let e="precision "+u.precision+` float;
precision `+u.precision+" int;";return u.precision==="highp"?e+=`
#define HIGH_PRECISION`:u.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:u.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function FS(u){let e="SHADOWMAP_TYPE_BASIC";return u.shadowMapType===Yp?e="SHADOWMAP_TYPE_PCF":u.shadowMapType===p0?e="SHADOWMAP_TYPE_PCF_SOFT":u.shadowMapType===Mo&&(e="SHADOWMAP_TYPE_VSM"),e}function kS(u){let e="ENVMAP_TYPE_CUBE";if(u.envMap)switch(u.envMapMode){case Ss:case Ms:e="ENVMAP_TYPE_CUBE";break;case ll:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zS(u){let e="ENVMAP_MODE_REFLECTION";if(u.envMap)switch(u.envMapMode){case Ms:e="ENVMAP_MODE_REFRACTION";break}return e}function US(u){let e="ENVMAP_BLENDING_NONE";if(u.envMap)switch(u.combine){case Kp:e="ENVMAP_BLENDING_MULTIPLY";break;case N0:e="ENVMAP_BLENDING_MIX";break;case F0:e="ENVMAP_BLENDING_ADD";break}return e}function OS(u){const e=u.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:s,maxMip:n}}function BS(u,e,n,s){const o=u.getContext(),l=n.defines;let d=n.vertexShader,c=n.fragmentShader;const p=FS(n),m=kS(n),g=zS(n),x=US(n),_=OS(n),M=n.isWebGL2?"":AS(n),C=LS(l),y=o.createProgram();let v,b,N=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=[C].filter(wo).join(`
`),v.length>0&&(v+=`
`),b=[M,C].filter(wo).join(`
`),b.length>0&&(b+=`
`)):(v=[Np(n),"#define SHADER_NAME "+n.shaderName,C,n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.supportsVertexTextures?"#define VERTEX_TEXTURES":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMap&&n.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",n.normalMap&&n.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.displacementMap&&n.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",n.specularColorMap?"#define USE_SPECULARCOLORMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEENCOLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",n.vertexTangents?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUvs?"#define USE_UV":"",n.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),b=[M,Np(n),"#define SHADER_NAME "+n.shaderName,C,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+g:"",n.envMap?"#define "+x:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMap&&n.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",n.normalMap&&n.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",n.specularColorMap?"#define USE_SPECULARCOLORMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEENCOLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.vertexTangents?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUvs?"#define USE_UV":"",n.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==bi?"#define TONE_MAPPING":"",n.toneMapping!==bi?Ke.tonemapping_pars_fragment:"",n.toneMapping!==bi?bS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ke.encodings_pars_fragment,CS("linearToOutputTexel",n.outputEncoding),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(wo).join(`
`)),d=Uc(d),d=Pp(d,n),d=Dp(d,n),c=Uc(c),c=Pp(c,n),c=Dp(c,n),d=Ip(d),c=Ip(c),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,v=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,b=["#define varying in",n.glslVersion===np?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===np?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const E=N+v+d,A=N+b+c,I=Lp(o,35633,E),U=Lp(o,35632,A);if(o.attachShader(y,I),o.attachShader(y,U),n.index0AttributeName!==void 0?o.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(y,0,"position"),o.linkProgram(y),u.debug.checkShaderErrors){const k=o.getProgramInfoLog(y).trim(),H=o.getShaderInfoLog(I).trim(),oe=o.getShaderInfoLog(U).trim();let le=!0,$=!0;if(o.getProgramParameter(y,35714)===!1){le=!1;const X=Rp(o,I,"vertex"),ne=Rp(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(y,35715)+`

Program Info Log: `+k+`
`+X+`
`+ne)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(H===""||oe==="")&&($=!1);$&&(this.diagnostics={runnable:le,programLog:k,vertexShader:{log:H,prefix:v},fragmentShader:{log:oe,prefix:b}})}o.deleteShader(I),o.deleteShader(U);let G;this.getUniforms=function(){return G===void 0&&(G=new il(o,y)),G};let T;return this.getAttributes=function(){return T===void 0&&(T=RS(o,y)),T},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(y),this.program=void 0},this.name=n.shaderName,this.id=wS++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=U,this}let VS=0;class GS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,s=e.fragmentShader,o=this._getShaderStage(n),l=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(o)===!1&&(d.add(o),o.usedTimes++),d.has(l)===!1&&(d.add(l),l.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const s of n)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let s=n.get(e);return s===void 0&&(s=new Set,n.set(e,s)),s}_getShaderStage(e){const n=this.shaderCache;let s=n.get(e);return s===void 0&&(s=new WS(e),n.set(e,s)),s}}class WS{constructor(e){this.id=VS++,this.code=e,this.usedTimes=0}}function HS(u,e,n,s,o,l,d){const c=new sm,p=new GS,m=[],g=o.isWebGL2,x=o.logarithmicDepthBuffer,_=o.vertexTextures;let M=o.precision;const C={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(T,k,H,oe,le){const $=oe.fog,X=le.geometry,ne=T.isMeshStandardMaterial?oe.environment:null,de=(T.isMeshStandardMaterial?n:e).get(T.envMap||ne),ie=de&&de.mapping===ll?de.image.height:null,B=C[T.type];T.precision!==null&&(M=o.getMaxPrecision(T.precision),M!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",M,"instead."));const J=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,j=J!==void 0?J.length:0;let F=0;X.morphAttributes.position!==void 0&&(F=1),X.morphAttributes.normal!==void 0&&(F=2),X.morphAttributes.color!==void 0&&(F=3);let D,te,ce,W;if(B){const Ye=ui[B];D=Ye.vertexShader,te=Ye.fragmentShader}else D=T.vertexShader,te=T.fragmentShader,p.update(T),ce=p.getVertexShaderID(T),W=p.getFragmentShaderID(T);const ve=u.getRenderTarget(),xe=T.alphaTest>0,_e=T.clearcoat>0,Se=T.iridescence>0;return{isWebGL2:g,shaderID:B,shaderName:T.type,vertexShader:D,fragmentShader:te,defines:T.defines,customVertexShaderID:ce,customFragmentShaderID:W,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:M,instancing:le.isInstancedMesh===!0,instancingColor:le.isInstancedMesh===!0&&le.instanceColor!==null,supportsVertexTextures:_,outputEncoding:ve===null?u.outputEncoding:ve.isXRRenderTarget===!0?ve.texture.encoding:Rr,map:!!T.map,matcap:!!T.matcap,envMap:!!de,envMapMode:de&&de.mapping,envMapCubeUVHeight:ie,lightMap:!!T.lightMap,aoMap:!!T.aoMap,emissiveMap:!!T.emissiveMap,bumpMap:!!T.bumpMap,normalMap:!!T.normalMap,objectSpaceNormalMap:T.normalMapType===ov,tangentSpaceNormalMap:T.normalMapType===sv,decodeVideoTexture:!!T.map&&T.map.isVideoTexture===!0&&T.map.encoding===vt,clearcoat:_e,clearcoatMap:_e&&!!T.clearcoatMap,clearcoatRoughnessMap:_e&&!!T.clearcoatRoughnessMap,clearcoatNormalMap:_e&&!!T.clearcoatNormalMap,iridescence:Se,iridescenceMap:Se&&!!T.iridescenceMap,iridescenceThicknessMap:Se&&!!T.iridescenceThicknessMap,displacementMap:!!T.displacementMap,roughnessMap:!!T.roughnessMap,metalnessMap:!!T.metalnessMap,specularMap:!!T.specularMap,specularIntensityMap:!!T.specularIntensityMap,specularColorMap:!!T.specularColorMap,opaque:T.transparent===!1&&T.blending===_s,alphaMap:!!T.alphaMap,alphaTest:xe,gradientMap:!!T.gradientMap,sheen:T.sheen>0,sheenColorMap:!!T.sheenColorMap,sheenRoughnessMap:!!T.sheenRoughnessMap,transmission:T.transmission>0,transmissionMap:!!T.transmissionMap,thicknessMap:!!T.thicknessMap,combine:T.combine,vertexTangents:!!T.normalMap&&!!X.attributes.tangent,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUvs:!!T.map||!!T.bumpMap||!!T.normalMap||!!T.specularMap||!!T.alphaMap||!!T.emissiveMap||!!T.roughnessMap||!!T.metalnessMap||!!T.clearcoatMap||!!T.clearcoatRoughnessMap||!!T.clearcoatNormalMap||!!T.iridescenceMap||!!T.iridescenceThicknessMap||!!T.displacementMap||!!T.transmissionMap||!!T.thicknessMap||!!T.specularIntensityMap||!!T.specularColorMap||!!T.sheenColorMap||!!T.sheenRoughnessMap,uvsVertexOnly:!(T.map||T.bumpMap||T.normalMap||T.specularMap||T.alphaMap||T.emissiveMap||T.roughnessMap||T.metalnessMap||T.clearcoatNormalMap||T.iridescenceMap||T.iridescenceThicknessMap||T.transmission>0||T.transmissionMap||T.thicknessMap||T.specularIntensityMap||T.specularColorMap||T.sheen>0||T.sheenColorMap||T.sheenRoughnessMap)&&!!T.displacementMap,fog:!!$,useFog:T.fog===!0,fogExp2:$&&$.isFogExp2,flatShading:!!T.flatShading,sizeAttenuation:T.sizeAttenuation,logarithmicDepthBuffer:x,skinning:le.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:F,numDirLights:k.directional.length,numPointLights:k.point.length,numSpotLights:k.spot.length,numSpotLightMaps:k.spotLightMap.length,numRectAreaLights:k.rectArea.length,numHemiLights:k.hemi.length,numDirLightShadows:k.directionalShadowMap.length,numPointLightShadows:k.pointShadowMap.length,numSpotLightShadows:k.spotShadowMap.length,numSpotLightShadowsWithMaps:k.numSpotLightShadowsWithMaps,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:T.dithering,shadowMapEnabled:u.shadowMap.enabled&&H.length>0,shadowMapType:u.shadowMap.type,toneMapping:T.toneMapped?u.toneMapping:bi,useLegacyLights:u.useLegacyLights,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ki,flipSided:T.side===Dn,useDepthPacking:!!T.depthPacking,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionDerivatives:T.extensions&&T.extensions.derivatives,extensionFragDepth:T.extensions&&T.extensions.fragDepth,extensionDrawBuffers:T.extensions&&T.extensions.drawBuffers,extensionShaderTextureLOD:T.extensions&&T.extensions.shaderTextureLOD,rendererExtensionFragDepth:g||s.has("EXT_frag_depth"),rendererExtensionDrawBuffers:g||s.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:g||s.has("EXT_shader_texture_lod"),customProgramCacheKey:T.customProgramCacheKey()}}function v(T){const k=[];if(T.shaderID?k.push(T.shaderID):(k.push(T.customVertexShaderID),k.push(T.customFragmentShaderID)),T.defines!==void 0)for(const H in T.defines)k.push(H),k.push(T.defines[H]);return T.isRawShaderMaterial===!1&&(b(k,T),N(k,T),k.push(u.outputEncoding)),k.push(T.customProgramCacheKey),k.join()}function b(T,k){T.push(k.precision),T.push(k.outputEncoding),T.push(k.envMapMode),T.push(k.envMapCubeUVHeight),T.push(k.combine),T.push(k.vertexUvs),T.push(k.fogExp2),T.push(k.sizeAttenuation),T.push(k.morphTargetsCount),T.push(k.morphAttributeCount),T.push(k.numDirLights),T.push(k.numPointLights),T.push(k.numSpotLights),T.push(k.numSpotLightMaps),T.push(k.numHemiLights),T.push(k.numRectAreaLights),T.push(k.numDirLightShadows),T.push(k.numPointLightShadows),T.push(k.numSpotLightShadows),T.push(k.numSpotLightShadowsWithMaps),T.push(k.shadowMapType),T.push(k.toneMapping),T.push(k.numClippingPlanes),T.push(k.numClipIntersection),T.push(k.depthPacking)}function N(T,k){c.disableAll(),k.isWebGL2&&c.enable(0),k.supportsVertexTextures&&c.enable(1),k.instancing&&c.enable(2),k.instancingColor&&c.enable(3),k.map&&c.enable(4),k.matcap&&c.enable(5),k.envMap&&c.enable(6),k.lightMap&&c.enable(7),k.aoMap&&c.enable(8),k.emissiveMap&&c.enable(9),k.bumpMap&&c.enable(10),k.normalMap&&c.enable(11),k.objectSpaceNormalMap&&c.enable(12),k.tangentSpaceNormalMap&&c.enable(13),k.clearcoat&&c.enable(14),k.clearcoatMap&&c.enable(15),k.clearcoatRoughnessMap&&c.enable(16),k.clearcoatNormalMap&&c.enable(17),k.iridescence&&c.enable(18),k.iridescenceMap&&c.enable(19),k.iridescenceThicknessMap&&c.enable(20),k.displacementMap&&c.enable(21),k.specularMap&&c.enable(22),k.roughnessMap&&c.enable(23),k.metalnessMap&&c.enable(24),k.gradientMap&&c.enable(25),k.alphaMap&&c.enable(26),k.alphaTest&&c.enable(27),k.vertexColors&&c.enable(28),k.vertexAlphas&&c.enable(29),k.vertexUvs&&c.enable(30),k.vertexTangents&&c.enable(31),k.uvsVertexOnly&&c.enable(32),T.push(c.mask),c.disableAll(),k.fog&&c.enable(0),k.useFog&&c.enable(1),k.flatShading&&c.enable(2),k.logarithmicDepthBuffer&&c.enable(3),k.skinning&&c.enable(4),k.morphTargets&&c.enable(5),k.morphNormals&&c.enable(6),k.morphColors&&c.enable(7),k.premultipliedAlpha&&c.enable(8),k.shadowMapEnabled&&c.enable(9),k.useLegacyLights&&c.enable(10),k.doubleSided&&c.enable(11),k.flipSided&&c.enable(12),k.useDepthPacking&&c.enable(13),k.dithering&&c.enable(14),k.specularIntensityMap&&c.enable(15),k.specularColorMap&&c.enable(16),k.transmission&&c.enable(17),k.transmissionMap&&c.enable(18),k.thicknessMap&&c.enable(19),k.sheen&&c.enable(20),k.sheenColorMap&&c.enable(21),k.sheenRoughnessMap&&c.enable(22),k.decodeVideoTexture&&c.enable(23),k.opaque&&c.enable(24),T.push(c.mask)}function E(T){const k=C[T.type];let H;if(k){const oe=ui[k];H=Rv.clone(oe.uniforms)}else H=T.uniforms;return H}function A(T,k){let H;for(let oe=0,le=m.length;oe<le;oe++){const $=m[oe];if($.cacheKey===k){H=$,++H.usedTimes;break}}return H===void 0&&(H=new BS(u,k,T,l),m.push(H)),H}function I(T){if(--T.usedTimes===0){const k=m.indexOf(T);m[k]=m[m.length-1],m.pop(),T.destroy()}}function U(T){p.remove(T)}function G(){p.dispose()}return{getParameters:y,getProgramCacheKey:v,getUniforms:E,acquireProgram:A,releaseProgram:I,releaseShaderCache:U,programs:m,dispose:G}}function XS(){let u=new WeakMap;function e(l){let d=u.get(l);return d===void 0&&(d={},u.set(l,d)),d}function n(l){u.delete(l)}function s(l,d,c){u.get(l)[d]=c}function o(){u=new WeakMap}return{get:e,remove:n,update:s,dispose:o}}function jS(u,e){return u.groupOrder!==e.groupOrder?u.groupOrder-e.groupOrder:u.renderOrder!==e.renderOrder?u.renderOrder-e.renderOrder:u.material.id!==e.material.id?u.material.id-e.material.id:u.z!==e.z?u.z-e.z:u.id-e.id}function Fp(u,e){return u.groupOrder!==e.groupOrder?u.groupOrder-e.groupOrder:u.renderOrder!==e.renderOrder?u.renderOrder-e.renderOrder:u.z!==e.z?e.z-u.z:u.id-e.id}function kp(){const u=[];let e=0;const n=[],s=[],o=[];function l(){e=0,n.length=0,s.length=0,o.length=0}function d(x,_,M,C,y,v){let b=u[e];return b===void 0?(b={id:x.id,object:x,geometry:_,material:M,groupOrder:C,renderOrder:x.renderOrder,z:y,group:v},u[e]=b):(b.id=x.id,b.object=x,b.geometry=_,b.material=M,b.groupOrder=C,b.renderOrder=x.renderOrder,b.z=y,b.group=v),e++,b}function c(x,_,M,C,y,v){const b=d(x,_,M,C,y,v);M.transmission>0?s.push(b):M.transparent===!0?o.push(b):n.push(b)}function p(x,_,M,C,y,v){const b=d(x,_,M,C,y,v);M.transmission>0?s.unshift(b):M.transparent===!0?o.unshift(b):n.unshift(b)}function m(x,_){n.length>1&&n.sort(x||jS),s.length>1&&s.sort(_||Fp),o.length>1&&o.sort(_||Fp)}function g(){for(let x=e,_=u.length;x<_;x++){const M=u[x];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:n,transmissive:s,transparent:o,init:l,push:c,unshift:p,finish:g,sort:m}}function qS(){let u=new WeakMap;function e(s,o){const l=u.get(s);let d;return l===void 0?(d=new kp,u.set(s,[d])):o>=l.length?(d=new kp,l.push(d)):d=l[o],d}function n(){u=new WeakMap}return{get:e,dispose:n}}function YS(){const u={};return{get:function(e){if(u[e.id]!==void 0)return u[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new ee,color:new xt};break;case"SpotLight":n={position:new ee,direction:new ee,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ee,color:new xt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ee,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":n={color:new xt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return u[e.id]=n,n}}}function $S(){const u={};return{get:function(e){if(u[e.id]!==void 0)return u[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return u[e.id]=n,n}}}let ZS=0;function KS(u,e){return(e.castShadow?2:0)-(u.castShadow?2:0)+(e.map?1:0)-(u.map?1:0)}function QS(u,e){const n=new YS,s=$S(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let g=0;g<9;g++)o.probe.push(new ee);const l=new ee,d=new Zt,c=new Zt;function p(g,x){let _=0,M=0,C=0;for(let oe=0;oe<9;oe++)o.probe[oe].set(0,0,0);let y=0,v=0,b=0,N=0,E=0,A=0,I=0,U=0,G=0,T=0;g.sort(KS);const k=x===!0?Math.PI:1;for(let oe=0,le=g.length;oe<le;oe++){const $=g[oe],X=$.color,ne=$.intensity,de=$.distance,ie=$.shadow&&$.shadow.map?$.shadow.map.texture:null;if($.isAmbientLight)_+=X.r*ne*k,M+=X.g*ne*k,C+=X.b*ne*k;else if($.isLightProbe)for(let B=0;B<9;B++)o.probe[B].addScaledVector($.sh.coefficients[B],ne);else if($.isDirectionalLight){const B=n.get($);if(B.color.copy($.color).multiplyScalar($.intensity*k),$.castShadow){const J=$.shadow,j=s.get($);j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,o.directionalShadow[y]=j,o.directionalShadowMap[y]=ie,o.directionalShadowMatrix[y]=$.shadow.matrix,A++}o.directional[y]=B,y++}else if($.isSpotLight){const B=n.get($);B.position.setFromMatrixPosition($.matrixWorld),B.color.copy(X).multiplyScalar(ne*k),B.distance=de,B.coneCos=Math.cos($.angle),B.penumbraCos=Math.cos($.angle*(1-$.penumbra)),B.decay=$.decay,o.spot[b]=B;const J=$.shadow;if($.map&&(o.spotLightMap[G]=$.map,G++,J.updateMatrices($),$.castShadow&&T++),o.spotLightMatrix[b]=J.matrix,$.castShadow){const j=s.get($);j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,o.spotShadow[b]=j,o.spotShadowMap[b]=ie,U++}b++}else if($.isRectAreaLight){const B=n.get($);B.color.copy(X).multiplyScalar(ne),B.halfWidth.set($.width*.5,0,0),B.halfHeight.set(0,$.height*.5,0),o.rectArea[N]=B,N++}else if($.isPointLight){const B=n.get($);if(B.color.copy($.color).multiplyScalar($.intensity*k),B.distance=$.distance,B.decay=$.decay,$.castShadow){const J=$.shadow,j=s.get($);j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,j.shadowCameraNear=J.camera.near,j.shadowCameraFar=J.camera.far,o.pointShadow[v]=j,o.pointShadowMap[v]=ie,o.pointShadowMatrix[v]=$.shadow.matrix,I++}o.point[v]=B,v++}else if($.isHemisphereLight){const B=n.get($);B.skyColor.copy($.color).multiplyScalar(ne*k),B.groundColor.copy($.groundColor).multiplyScalar(ne*k),o.hemi[E]=B,E++}}N>0&&(e.isWebGL2||u.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Ee.LTC_FLOAT_1,o.rectAreaLTC2=Ee.LTC_FLOAT_2):u.has("OES_texture_half_float_linear")===!0?(o.rectAreaLTC1=Ee.LTC_HALF_1,o.rectAreaLTC2=Ee.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),o.ambient[0]=_,o.ambient[1]=M,o.ambient[2]=C;const H=o.hash;(H.directionalLength!==y||H.pointLength!==v||H.spotLength!==b||H.rectAreaLength!==N||H.hemiLength!==E||H.numDirectionalShadows!==A||H.numPointShadows!==I||H.numSpotShadows!==U||H.numSpotMaps!==G)&&(o.directional.length=y,o.spot.length=b,o.rectArea.length=N,o.point.length=v,o.hemi.length=E,o.directionalShadow.length=A,o.directionalShadowMap.length=A,o.pointShadow.length=I,o.pointShadowMap.length=I,o.spotShadow.length=U,o.spotShadowMap.length=U,o.directionalShadowMatrix.length=A,o.pointShadowMatrix.length=I,o.spotLightMatrix.length=U+G-T,o.spotLightMap.length=G,o.numSpotLightShadowsWithMaps=T,H.directionalLength=y,H.pointLength=v,H.spotLength=b,H.rectAreaLength=N,H.hemiLength=E,H.numDirectionalShadows=A,H.numPointShadows=I,H.numSpotShadows=U,H.numSpotMaps=G,o.version=ZS++)}function m(g,x){let _=0,M=0,C=0,y=0,v=0;const b=x.matrixWorldInverse;for(let N=0,E=g.length;N<E;N++){const A=g[N];if(A.isDirectionalLight){const I=o.directional[_];I.direction.setFromMatrixPosition(A.matrixWorld),l.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(b),_++}else if(A.isSpotLight){const I=o.spot[C];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(b),I.direction.setFromMatrixPosition(A.matrixWorld),l.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(b),C++}else if(A.isRectAreaLight){const I=o.rectArea[y];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(b),c.identity(),d.copy(A.matrixWorld),d.premultiply(b),c.extractRotation(d),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),I.halfWidth.applyMatrix4(c),I.halfHeight.applyMatrix4(c),y++}else if(A.isPointLight){const I=o.point[M];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(b),M++}else if(A.isHemisphereLight){const I=o.hemi[v];I.direction.setFromMatrixPosition(A.matrixWorld),I.direction.transformDirection(b),v++}}}return{setup:p,setupView:m,state:o}}function zp(u,e){const n=new QS(u,e),s=[],o=[];function l(){s.length=0,o.length=0}function d(x){s.push(x)}function c(x){o.push(x)}function p(x){n.setup(s,x)}function m(x){n.setupView(s,x)}return{init:l,state:{lightsArray:s,shadowsArray:o,lights:n},setupLights:p,setupLightsView:m,pushLight:d,pushShadow:c}}function JS(u,e){let n=new WeakMap;function s(l,d=0){const c=n.get(l);let p;return c===void 0?(p=new zp(u,e),n.set(l,[p])):d>=c.length?(p=new zp(u,e),c.push(p)):p=c[d],p}function o(){n=new WeakMap}return{get:s,dispose:o}}class eM extends cl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tM extends cl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new ee,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const nM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iM=`uniform sampler2D shadow_pass;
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
}`;function rM(u,e,n){let s=new hm;const o=new at,l=new at,d=new $t,c=new eM({depthPacking:rv}),p=new tM,m={},g=n.maxTextureSize,x={[er]:Dn,[Dn]:er,[Ki]:Ki},_=new tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:nM,fragmentShader:iM}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const C=new Dr;C.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ci(C,_),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yp,this.render=function(A,I,U){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;const G=u.getRenderTarget(),T=u.getActiveCubeFace(),k=u.getActiveMipmapLevel(),H=u.state;H.setBlending(Ji),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);for(let oe=0,le=A.length;oe<le;oe++){const $=A[oe],X=$.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;o.copy(X.mapSize);const ne=X.getFrameExtents();if(o.multiply(ne),l.copy(X.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/ne.x),o.x=l.x*ne.x,X.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/ne.y),o.y=l.y*ne.y,X.mapSize.y=l.y)),X.map===null){const ie=this.type!==Mo?{minFilter:Yt,magFilter:Yt}:{};X.map=new Pr(o.x,o.y,ie),X.map.texture.name=$.name+".shadowMap",X.camera.updateProjectionMatrix()}u.setRenderTarget(X.map),u.clear();const de=X.getViewportCount();for(let ie=0;ie<de;ie++){const B=X.getViewport(ie);d.set(l.x*B.x,l.y*B.y,l.x*B.z,l.y*B.w),H.viewport(d),X.updateMatrices($,ie),s=X.getFrustum(),E(I,U,X.camera,$,this.type)}X.isPointLightShadow!==!0&&this.type===Mo&&b(X,U),X.needsUpdate=!1}v.needsUpdate=!1,u.setRenderTarget(G,T,k)};function b(A,I){const U=e.update(y);_.defines.VSM_SAMPLES!==A.blurSamples&&(_.defines.VSM_SAMPLES=A.blurSamples,M.defines.VSM_SAMPLES=A.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Pr(o.x,o.y)),_.uniforms.shadow_pass.value=A.map.texture,_.uniforms.resolution.value=A.mapSize,_.uniforms.radius.value=A.radius,u.setRenderTarget(A.mapPass),u.clear(),u.renderBufferDirect(I,null,U,_,y,null),M.uniforms.shadow_pass.value=A.mapPass.texture,M.uniforms.resolution.value=A.mapSize,M.uniforms.radius.value=A.radius,u.setRenderTarget(A.map),u.clear(),u.renderBufferDirect(I,null,U,M,y,null)}function N(A,I,U,G,T,k){let H=null;const oe=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(oe!==void 0)H=oe;else if(H=U.isPointLight===!0?p:c,u.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const le=H.uuid,$=I.uuid;let X=m[le];X===void 0&&(X={},m[le]=X);let ne=X[$];ne===void 0&&(ne=H.clone(),X[$]=ne),H=ne}return H.visible=I.visible,H.wireframe=I.wireframe,k===Mo?H.side=I.shadowSide!==null?I.shadowSide:I.side:H.side=I.shadowSide!==null?I.shadowSide:x[I.side],H.alphaMap=I.alphaMap,H.alphaTest=I.alphaTest,H.map=I.map,H.clipShadows=I.clipShadows,H.clippingPlanes=I.clippingPlanes,H.clipIntersection=I.clipIntersection,H.displacementMap=I.displacementMap,H.displacementScale=I.displacementScale,H.displacementBias=I.displacementBias,H.wireframeLinewidth=I.wireframeLinewidth,H.linewidth=I.linewidth,U.isPointLight===!0&&H.isMeshDistanceMaterial===!0&&(H.referencePosition.setFromMatrixPosition(U.matrixWorld),H.nearDistance=G,H.farDistance=T),H}function E(A,I,U,G,T){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===Mo)&&(!A.frustumCulled||s.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);const oe=e.update(A),le=A.material;if(Array.isArray(le)){const $=oe.groups;for(let X=0,ne=$.length;X<ne;X++){const de=$[X],ie=le[de.materialIndex];if(ie&&ie.visible){const B=N(A,ie,G,U.near,U.far,T);u.renderBufferDirect(U,null,oe,B,A,de)}}}else if(le.visible){const $=N(A,le,G,U.near,U.far,T);u.renderBufferDirect(U,null,oe,$,A,null)}}const H=A.children;for(let oe=0,le=H.length;oe<le;oe++)E(H[oe],I,U,G,T)}}function sM(u,e,n){const s=n.isWebGL2;function o(){let V=!1;const se=new $t;let me=null;const Te=new $t(0,0,0,0);return{setMask:function(De){me!==De&&!V&&(u.colorMask(De,De,De,De),me=De)},setLocked:function(De){V=De},setClear:function(De,lt,bt,Ot,wn){wn===!0&&(De*=Ot,lt*=Ot,bt*=Ot),se.set(De,lt,bt,Ot),Te.equals(se)===!1&&(u.clearColor(De,lt,bt,Ot),Te.copy(se))},reset:function(){V=!1,me=null,Te.set(-1,0,0,0)}}}function l(){let V=!1,se=null,me=null,Te=null;return{setTest:function(De){De?xe(2929):_e(2929)},setMask:function(De){se!==De&&!V&&(u.depthMask(De),se=De)},setFunc:function(De){if(me!==De){switch(De){case b0:u.depthFunc(512);break;case A0:u.depthFunc(519);break;case L0:u.depthFunc(513);break;case Dc:u.depthFunc(515);break;case R0:u.depthFunc(514);break;case P0:u.depthFunc(518);break;case D0:u.depthFunc(516);break;case I0:u.depthFunc(517);break;default:u.depthFunc(515)}me=De}},setLocked:function(De){V=De},setClear:function(De){Te!==De&&(u.clearDepth(De),Te=De)},reset:function(){V=!1,se=null,me=null,Te=null}}}function d(){let V=!1,se=null,me=null,Te=null,De=null,lt=null,bt=null,Ot=null,wn=null;return{setTest:function(ht){V||(ht?xe(2960):_e(2960))},setMask:function(ht){se!==ht&&!V&&(u.stencilMask(ht),se=ht)},setFunc:function(ht,ln,Qt){(me!==ht||Te!==ln||De!==Qt)&&(u.stencilFunc(ht,ln,Qt),me=ht,Te=ln,De=Qt)},setOp:function(ht,ln,Qt){(lt!==ht||bt!==ln||Ot!==Qt)&&(u.stencilOp(ht,ln,Qt),lt=ht,bt=ln,Ot=Qt)},setLocked:function(ht){V=ht},setClear:function(ht){wn!==ht&&(u.clearStencil(ht),wn=ht)},reset:function(){V=!1,se=null,me=null,Te=null,De=null,lt=null,bt=null,Ot=null,wn=null}}}const c=new o,p=new l,m=new d,g=new WeakMap,x=new WeakMap;let _={},M={},C=new WeakMap,y=[],v=null,b=!1,N=null,E=null,A=null,I=null,U=null,G=null,T=null,k=!1,H=null,oe=null,le=null,$=null,X=null;const ne=u.getParameter(35661);let de=!1,ie=0;const B=u.getParameter(7938);B.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(B)[1]),de=ie>=1):B.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),de=ie>=2);let J=null,j={};const F=u.getParameter(3088),D=u.getParameter(2978),te=new $t().fromArray(F),ce=new $t().fromArray(D);function W(V,se,me){const Te=new Uint8Array(4),De=u.createTexture();u.bindTexture(V,De),u.texParameteri(V,10241,9728),u.texParameteri(V,10240,9728);for(let lt=0;lt<me;lt++)u.texImage2D(se+lt,0,6408,1,1,0,6408,5121,Te);return De}const ve={};ve[3553]=W(3553,3553,1),ve[34067]=W(34067,34069,6),c.setClear(0,0,0,1),p.setClear(1),m.setClear(0),xe(2929),p.setFunc(Dc),Xt(!1),It(Th),xe(2884),Dt(Ji);function xe(V){_[V]!==!0&&(u.enable(V),_[V]=!0)}function _e(V){_[V]!==!1&&(u.disable(V),_[V]=!1)}function Se(V,se){return M[V]!==se?(u.bindFramebuffer(V,se),M[V]=se,s&&(V===36009&&(M[36160]=se),V===36160&&(M[36009]=se)),!0):!1}function Re(V,se){let me=y,Te=!1;if(V)if(me=C.get(se),me===void 0&&(me=[],C.set(se,me)),V.isWebGLMultipleRenderTargets){const De=V.texture;if(me.length!==De.length||me[0]!==36064){for(let lt=0,bt=De.length;lt<bt;lt++)me[lt]=36064+lt;me.length=De.length,Te=!0}}else me[0]!==36064&&(me[0]=36064,Te=!0);else me[0]!==1029&&(me[0]=1029,Te=!0);Te&&(n.isWebGL2?u.drawBuffers(me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(me))}function Ye(V){return v!==V?(u.useProgram(V),v=V,!0):!1}const Ze={[gs]:32774,[g0]:32778,[v0]:32779};if(s)Ze[Lh]=32775,Ze[Rh]=32776;else{const V=e.get("EXT_blend_minmax");V!==null&&(Ze[Lh]=V.MIN_EXT,Ze[Rh]=V.MAX_EXT)}const et={[_0]:0,[x0]:1,[y0]:768,[$p]:770,[C0]:776,[E0]:774,[M0]:772,[S0]:769,[Zp]:771,[T0]:775,[w0]:773};function Dt(V,se,me,Te,De,lt,bt,Ot){if(V===Ji){b===!0&&(_e(3042),b=!1);return}if(b===!1&&(xe(3042),b=!0),V!==m0){if(V!==N||Ot!==k){if((E!==gs||U!==gs)&&(u.blendEquation(32774),E=gs,U=gs),Ot)switch(V){case _s:u.blendFuncSeparate(1,771,1,771);break;case Ch:u.blendFunc(1,1);break;case bh:u.blendFuncSeparate(0,769,0,1);break;case Ah:u.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case _s:u.blendFuncSeparate(770,771,1,771);break;case Ch:u.blendFunc(770,1);break;case bh:u.blendFuncSeparate(0,769,0,1);break;case Ah:u.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}A=null,I=null,G=null,T=null,N=V,k=Ot}return}De=De||se,lt=lt||me,bt=bt||Te,(se!==E||De!==U)&&(u.blendEquationSeparate(Ze[se],Ze[De]),E=se,U=De),(me!==A||Te!==I||lt!==G||bt!==T)&&(u.blendFuncSeparate(et[me],et[Te],et[lt],et[bt]),A=me,I=Te,G=lt,T=bt),N=V,k=!1}function gn(V,se){V.side===Ki?_e(2884):xe(2884);let me=V.side===Dn;se&&(me=!me),Xt(me),V.blending===_s&&V.transparent===!1?Dt(Ji):Dt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.premultipliedAlpha),p.setFunc(V.depthFunc),p.setTest(V.depthTest),p.setMask(V.depthWrite),c.setMask(V.colorWrite);const Te=V.stencilWrite;m.setTest(Te),Te&&(m.setMask(V.stencilWriteMask),m.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),m.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ut(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?xe(32926):_e(32926)}function Xt(V){H!==V&&(V?u.frontFace(2304):u.frontFace(2305),H=V)}function It(V){V!==d0?(xe(2884),V!==oe&&(V===Th?u.cullFace(1029):V===h0?u.cullFace(1028):u.cullFace(1032))):_e(2884),oe=V}function dt(V){V!==le&&(de&&u.lineWidth(V),le=V)}function ut(V,se,me){V?(xe(32823),($!==se||X!==me)&&(u.polygonOffset(se,me),$=se,X=me)):_e(32823)}function Kt(V){V?xe(3089):_e(3089)}function Ut(V){V===void 0&&(V=33984+ne-1),J!==V&&(u.activeTexture(V),J=V)}function R(V,se,me){me===void 0&&(J===null?me=33984+ne-1:me=J);let Te=j[me];Te===void 0&&(Te={type:void 0,texture:void 0},j[me]=Te),(Te.type!==V||Te.texture!==se)&&(J!==me&&(u.activeTexture(me),J=me),u.bindTexture(V,se||ve[V]),Te.type=V,Te.texture=se)}function w(){const V=j[J];V!==void 0&&V.type!==void 0&&(u.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ae(){try{u.compressedTexImage2D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(){try{u.compressedTexImage3D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{u.texSubImage2D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{u.texSubImage3D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ke(){try{u.compressedTexSubImage2D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{u.compressedTexSubImage3D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(){try{u.texStorage2D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Oe(){try{u.texStorage3D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ne(){try{u.texImage2D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function He(){try{u.texImage3D.apply(u,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ve(V){te.equals(V)===!1&&(u.scissor(V.x,V.y,V.z,V.w),te.copy(V))}function Ue(V){ce.equals(V)===!1&&(u.viewport(V.x,V.y,V.z,V.w),ce.copy(V))}function tt(V,se){let me=x.get(se);me===void 0&&(me=new WeakMap,x.set(se,me));let Te=me.get(V);Te===void 0&&(Te=u.getUniformBlockIndex(se,V.name),me.set(V,Te))}function ct(V,se){const Te=x.get(se).get(V);g.get(se)!==Te&&(u.uniformBlockBinding(se,Te,V.__bindingPointIndex),g.set(se,Te))}function wt(){u.disable(3042),u.disable(2884),u.disable(2929),u.disable(32823),u.disable(3089),u.disable(2960),u.disable(32926),u.blendEquation(32774),u.blendFunc(1,0),u.blendFuncSeparate(1,0,1,0),u.colorMask(!0,!0,!0,!0),u.clearColor(0,0,0,0),u.depthMask(!0),u.depthFunc(513),u.clearDepth(1),u.stencilMask(4294967295),u.stencilFunc(519,0,4294967295),u.stencilOp(7680,7680,7680),u.clearStencil(0),u.cullFace(1029),u.frontFace(2305),u.polygonOffset(0,0),u.activeTexture(33984),u.bindFramebuffer(36160,null),s===!0&&(u.bindFramebuffer(36009,null),u.bindFramebuffer(36008,null)),u.useProgram(null),u.lineWidth(1),u.scissor(0,0,u.canvas.width,u.canvas.height),u.viewport(0,0,u.canvas.width,u.canvas.height),_={},J=null,j={},M={},C=new WeakMap,y=[],v=null,b=!1,N=null,E=null,A=null,I=null,U=null,G=null,T=null,k=!1,H=null,oe=null,le=null,$=null,X=null,te.set(0,0,u.canvas.width,u.canvas.height),ce.set(0,0,u.canvas.width,u.canvas.height),c.reset(),p.reset(),m.reset()}return{buffers:{color:c,depth:p,stencil:m},enable:xe,disable:_e,bindFramebuffer:Se,drawBuffers:Re,useProgram:Ye,setBlending:Dt,setMaterial:gn,setFlipSided:Xt,setCullFace:It,setLineWidth:dt,setPolygonOffset:ut,setScissorTest:Kt,activeTexture:Ut,bindTexture:R,unbindTexture:w,compressedTexImage2D:ae,compressedTexImage3D:Me,texImage2D:Ne,texImage3D:He,updateUBOMapping:tt,uniformBlockBinding:ct,texStorage2D:fe,texStorage3D:Oe,texSubImage2D:we,texSubImage3D:Ce,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ve,viewport:Ue,reset:wt}}function oM(u,e,n,s,o,l,d){const c=o.isWebGL2,p=o.maxTextures,m=o.maxCubemapSize,g=o.maxTextureSize,x=o.maxSamples,_=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,M=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),C=new WeakMap;let y;const v=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function N(R,w){return b?new OffscreenCanvas(R,w):sl("canvas")}function E(R,w,ae,Me){let we=1;if((R.width>Me||R.height>Me)&&(we=Me/Math.max(R.width,R.height)),we<1||w===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){const Ce=w?uv:Math.floor,ke=Ce(we*R.width),Ae=Ce(we*R.height);y===void 0&&(y=N(ke,Ae));const fe=ae?N(ke,Ae):y;return fe.width=ke,fe.height=Ae,fe.getContext("2d").drawImage(R,0,0,ke,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+ke+"x"+Ae+")."),fe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function A(R){return rp(R.width)&&rp(R.height)}function I(R){return c?!1:R.wrapS!==ei||R.wrapT!==ei||R.minFilter!==Yt&&R.minFilter!==an}function U(R,w){return R.generateMipmaps&&w&&R.minFilter!==Yt&&R.minFilter!==an}function G(R){u.generateMipmap(R)}function T(R,w,ae,Me,we=!1){if(c===!1)return w;if(R!==null){if(u[R]!==void 0)return u[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ce=w;return w===6403&&(ae===5126&&(Ce=33326),ae===5131&&(Ce=33325),ae===5121&&(Ce=33321)),w===33319&&(ae===5126&&(Ce=33328),ae===5131&&(Ce=33327),ae===5121&&(Ce=33323)),w===6408&&(ae===5126&&(Ce=34836),ae===5131&&(Ce=34842),ae===5121&&(Ce=Me===vt&&we===!1?35907:32856),ae===32819&&(Ce=32854),ae===32820&&(Ce=32855)),(Ce===33325||Ce===33326||Ce===33327||Ce===33328||Ce===34842||Ce===34836)&&e.get("EXT_color_buffer_float"),Ce}function k(R,w,ae){return U(R,ae)===!0||R.isFramebufferTexture&&R.minFilter!==Yt&&R.minFilter!==an?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function H(R){return R===Yt||R===Ph||R===Ju?9728:9729}function oe(R){const w=R.target;w.removeEventListener("dispose",oe),$(w),w.isVideoTexture&&C.delete(w)}function le(R){const w=R.target;w.removeEventListener("dispose",le),ne(w)}function $(R){const w=s.get(R);if(w.__webglInit===void 0)return;const ae=R.source,Me=v.get(ae);if(Me){const we=Me[w.__cacheKey];we.usedTimes--,we.usedTimes===0&&X(R),Object.keys(Me).length===0&&v.delete(ae)}s.remove(R)}function X(R){const w=s.get(R);u.deleteTexture(w.__webglTexture);const ae=R.source,Me=v.get(ae);delete Me[w.__cacheKey],d.memory.textures--}function ne(R){const w=R.texture,ae=s.get(R),Me=s.get(w);if(Me.__webglTexture!==void 0&&(u.deleteTexture(Me.__webglTexture),d.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let we=0;we<6;we++)u.deleteFramebuffer(ae.__webglFramebuffer[we]),ae.__webglDepthbuffer&&u.deleteRenderbuffer(ae.__webglDepthbuffer[we]);else{if(u.deleteFramebuffer(ae.__webglFramebuffer),ae.__webglDepthbuffer&&u.deleteRenderbuffer(ae.__webglDepthbuffer),ae.__webglMultisampledFramebuffer&&u.deleteFramebuffer(ae.__webglMultisampledFramebuffer),ae.__webglColorRenderbuffer)for(let we=0;we<ae.__webglColorRenderbuffer.length;we++)ae.__webglColorRenderbuffer[we]&&u.deleteRenderbuffer(ae.__webglColorRenderbuffer[we]);ae.__webglDepthRenderbuffer&&u.deleteRenderbuffer(ae.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let we=0,Ce=w.length;we<Ce;we++){const ke=s.get(w[we]);ke.__webglTexture&&(u.deleteTexture(ke.__webglTexture),d.memory.textures--),s.remove(w[we])}s.remove(w),s.remove(R)}let de=0;function ie(){de=0}function B(){const R=de;return R>=p&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+p),de+=1,R}function J(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.encoding),w.join()}function j(R,w){const ae=s.get(R);if(R.isVideoTexture&&Kt(R),R.isRenderTargetTexture===!1&&R.version>0&&ae.__version!==R.version){const Me=R.image;if(Me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_e(ae,R,w);return}}n.bindTexture(3553,ae.__webglTexture,33984+w)}function F(R,w){const ae=s.get(R);if(R.version>0&&ae.__version!==R.version){_e(ae,R,w);return}n.bindTexture(35866,ae.__webglTexture,33984+w)}function D(R,w){const ae=s.get(R);if(R.version>0&&ae.__version!==R.version){_e(ae,R,w);return}n.bindTexture(32879,ae.__webglTexture,33984+w)}function te(R,w){const ae=s.get(R);if(R.version>0&&ae.__version!==R.version){Se(ae,R,w);return}n.bindTexture(34067,ae.__webglTexture,33984+w)}const ce={[Fc]:10497,[ei]:33071,[kc]:33648},W={[Yt]:9728,[Ph]:9984,[Ju]:9986,[an]:9729,[V0]:9985,[Eo]:9987};function ve(R,w,ae){if(ae?(u.texParameteri(R,10242,ce[w.wrapS]),u.texParameteri(R,10243,ce[w.wrapT]),(R===32879||R===35866)&&u.texParameteri(R,32882,ce[w.wrapR]),u.texParameteri(R,10240,W[w.magFilter]),u.texParameteri(R,10241,W[w.minFilter])):(u.texParameteri(R,10242,33071),u.texParameteri(R,10243,33071),(R===32879||R===35866)&&u.texParameteri(R,32882,33071),(w.wrapS!==ei||w.wrapT!==ei)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),u.texParameteri(R,10240,H(w.magFilter)),u.texParameteri(R,10241,H(w.minFilter)),w.minFilter!==Yt&&w.minFilter!==an&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){const Me=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===Yt||w.minFilter!==Ju&&w.minFilter!==Eo||w.type===Cr&&e.has("OES_texture_float_linear")===!1||c===!1&&w.type===To&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||s.get(w).__currentAnisotropy)&&(u.texParameterf(R,Me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy)}}function xe(R,w){let ae=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",oe));const Me=w.source;let we=v.get(Me);we===void 0&&(we={},v.set(Me,we));const Ce=J(w);if(Ce!==R.__cacheKey){we[Ce]===void 0&&(we[Ce]={texture:u.createTexture(),usedTimes:0},d.memory.textures++,ae=!0),we[Ce].usedTimes++;const ke=we[R.__cacheKey];ke!==void 0&&(we[R.__cacheKey].usedTimes--,ke.usedTimes===0&&X(w)),R.__cacheKey=Ce,R.__webglTexture=we[Ce].texture}return ae}function _e(R,w,ae){let Me=3553;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Me=35866),w.isData3DTexture&&(Me=32879);const we=xe(R,w),Ce=w.source;n.bindTexture(Me,R.__webglTexture,33984+ae);const ke=s.get(Ce);if(Ce.version!==ke.__version||we===!0){n.activeTexture(33984+ae),u.pixelStorei(37440,w.flipY),u.pixelStorei(37441,w.premultiplyAlpha),u.pixelStorei(3317,w.unpackAlignment),u.pixelStorei(37443,0);const Ae=I(w)&&A(w.image)===!1;let fe=E(w.image,Ae,!1,g);fe=Ut(w,fe);const Oe=A(fe)||c,Ne=l.convert(w.format,w.encoding);let He=l.convert(w.type),Ve=T(w.internalFormat,Ne,He,w.encoding,w.isVideoTexture);ve(Me,w,Oe);let Ue;const tt=w.mipmaps,ct=c&&w.isVideoTexture!==!0,wt=ke.__version===void 0||we===!0,V=k(w,fe,Oe);if(w.isDepthTexture)Ve=6402,c?w.type===Cr?Ve=36012:w.type===Tr?Ve=33190:w.type===xs?Ve=35056:Ve=33189:w.type===Cr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===br&&Ve===6402&&w.type!==Jp&&w.type!==Tr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Tr,He=l.convert(w.type)),w.format===ws&&Ve===6402&&(Ve=34041,w.type!==xs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=xs,He=l.convert(w.type))),wt&&(ct?n.texStorage2D(3553,1,Ve,fe.width,fe.height):n.texImage2D(3553,0,Ve,fe.width,fe.height,0,Ne,He,null));else if(w.isDataTexture)if(tt.length>0&&Oe){ct&&wt&&n.texStorage2D(3553,V,Ve,tt[0].width,tt[0].height);for(let se=0,me=tt.length;se<me;se++)Ue=tt[se],ct?n.texSubImage2D(3553,se,0,0,Ue.width,Ue.height,Ne,He,Ue.data):n.texImage2D(3553,se,Ve,Ue.width,Ue.height,0,Ne,He,Ue.data);w.generateMipmaps=!1}else ct?(wt&&n.texStorage2D(3553,V,Ve,fe.width,fe.height),n.texSubImage2D(3553,0,0,0,fe.width,fe.height,Ne,He,fe.data)):n.texImage2D(3553,0,Ve,fe.width,fe.height,0,Ne,He,fe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ct&&wt&&n.texStorage3D(35866,V,Ve,tt[0].width,tt[0].height,fe.depth);for(let se=0,me=tt.length;se<me;se++)Ue=tt[se],w.format!==ti?Ne!==null?ct?n.compressedTexSubImage3D(35866,se,0,0,0,Ue.width,Ue.height,fe.depth,Ne,Ue.data,0,0):n.compressedTexImage3D(35866,se,Ve,Ue.width,Ue.height,fe.depth,0,Ue.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?n.texSubImage3D(35866,se,0,0,0,Ue.width,Ue.height,fe.depth,Ne,He,Ue.data):n.texImage3D(35866,se,Ve,Ue.width,Ue.height,fe.depth,0,Ne,He,Ue.data)}else{ct&&wt&&n.texStorage2D(3553,V,Ve,tt[0].width,tt[0].height);for(let se=0,me=tt.length;se<me;se++)Ue=tt[se],w.format!==ti?Ne!==null?ct?n.compressedTexSubImage2D(3553,se,0,0,Ue.width,Ue.height,Ne,Ue.data):n.compressedTexImage2D(3553,se,Ve,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?n.texSubImage2D(3553,se,0,0,Ue.width,Ue.height,Ne,He,Ue.data):n.texImage2D(3553,se,Ve,Ue.width,Ue.height,0,Ne,He,Ue.data)}else if(w.isDataArrayTexture)ct?(wt&&n.texStorage3D(35866,V,Ve,fe.width,fe.height,fe.depth),n.texSubImage3D(35866,0,0,0,0,fe.width,fe.height,fe.depth,Ne,He,fe.data)):n.texImage3D(35866,0,Ve,fe.width,fe.height,fe.depth,0,Ne,He,fe.data);else if(w.isData3DTexture)ct?(wt&&n.texStorage3D(32879,V,Ve,fe.width,fe.height,fe.depth),n.texSubImage3D(32879,0,0,0,0,fe.width,fe.height,fe.depth,Ne,He,fe.data)):n.texImage3D(32879,0,Ve,fe.width,fe.height,fe.depth,0,Ne,He,fe.data);else if(w.isFramebufferTexture){if(wt)if(ct)n.texStorage2D(3553,V,Ve,fe.width,fe.height);else{let se=fe.width,me=fe.height;for(let Te=0;Te<V;Te++)n.texImage2D(3553,Te,Ve,se,me,0,Ne,He,null),se>>=1,me>>=1}}else if(tt.length>0&&Oe){ct&&wt&&n.texStorage2D(3553,V,Ve,tt[0].width,tt[0].height);for(let se=0,me=tt.length;se<me;se++)Ue=tt[se],ct?n.texSubImage2D(3553,se,0,0,Ne,He,Ue):n.texImage2D(3553,se,Ve,Ne,He,Ue);w.generateMipmaps=!1}else ct?(wt&&n.texStorage2D(3553,V,Ve,fe.width,fe.height),n.texSubImage2D(3553,0,0,0,Ne,He,fe)):n.texImage2D(3553,0,Ve,Ne,He,fe);U(w,Oe)&&G(Me),ke.__version=Ce.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Se(R,w,ae){if(w.image.length!==6)return;const Me=xe(R,w),we=w.source;n.bindTexture(34067,R.__webglTexture,33984+ae);const Ce=s.get(we);if(we.version!==Ce.__version||Me===!0){n.activeTexture(33984+ae),u.pixelStorei(37440,w.flipY),u.pixelStorei(37441,w.premultiplyAlpha),u.pixelStorei(3317,w.unpackAlignment),u.pixelStorei(37443,0);const ke=w.isCompressedTexture||w.image[0].isCompressedTexture,Ae=w.image[0]&&w.image[0].isDataTexture,fe=[];for(let se=0;se<6;se++)!ke&&!Ae?fe[se]=E(w.image[se],!1,!0,m):fe[se]=Ae?w.image[se].image:w.image[se],fe[se]=Ut(w,fe[se]);const Oe=fe[0],Ne=A(Oe)||c,He=l.convert(w.format,w.encoding),Ve=l.convert(w.type),Ue=T(w.internalFormat,He,Ve,w.encoding),tt=c&&w.isVideoTexture!==!0,ct=Ce.__version===void 0||Me===!0;let wt=k(w,Oe,Ne);ve(34067,w,Ne);let V;if(ke){tt&&ct&&n.texStorage2D(34067,wt,Ue,Oe.width,Oe.height);for(let se=0;se<6;se++){V=fe[se].mipmaps;for(let me=0;me<V.length;me++){const Te=V[me];w.format!==ti?He!==null?tt?n.compressedTexSubImage2D(34069+se,me,0,0,Te.width,Te.height,He,Te.data):n.compressedTexImage2D(34069+se,me,Ue,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?n.texSubImage2D(34069+se,me,0,0,Te.width,Te.height,He,Ve,Te.data):n.texImage2D(34069+se,me,Ue,Te.width,Te.height,0,He,Ve,Te.data)}}}else{V=w.mipmaps,tt&&ct&&(V.length>0&&wt++,n.texStorage2D(34067,wt,Ue,fe[0].width,fe[0].height));for(let se=0;se<6;se++)if(Ae){tt?n.texSubImage2D(34069+se,0,0,0,fe[se].width,fe[se].height,He,Ve,fe[se].data):n.texImage2D(34069+se,0,Ue,fe[se].width,fe[se].height,0,He,Ve,fe[se].data);for(let me=0;me<V.length;me++){const De=V[me].image[se].image;tt?n.texSubImage2D(34069+se,me+1,0,0,De.width,De.height,He,Ve,De.data):n.texImage2D(34069+se,me+1,Ue,De.width,De.height,0,He,Ve,De.data)}}else{tt?n.texSubImage2D(34069+se,0,0,0,He,Ve,fe[se]):n.texImage2D(34069+se,0,Ue,He,Ve,fe[se]);for(let me=0;me<V.length;me++){const Te=V[me];tt?n.texSubImage2D(34069+se,me+1,0,0,He,Ve,Te.image[se]):n.texImage2D(34069+se,me+1,Ue,He,Ve,Te.image[se])}}}U(w,Ne)&&G(34067),Ce.__version=we.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Re(R,w,ae,Me,we){const Ce=l.convert(ae.format,ae.encoding),ke=l.convert(ae.type),Ae=T(ae.internalFormat,Ce,ke,ae.encoding);s.get(w).__hasExternalTextures||(we===32879||we===35866?n.texImage3D(we,0,Ae,w.width,w.height,w.depth,0,Ce,ke,null):n.texImage2D(we,0,Ae,w.width,w.height,0,Ce,ke,null)),n.bindFramebuffer(36160,R),ut(w)?_.framebufferTexture2DMultisampleEXT(36160,Me,we,s.get(ae).__webglTexture,0,dt(w)):(we===3553||we>=34069&&we<=34074)&&u.framebufferTexture2D(36160,Me,we,s.get(ae).__webglTexture,0),n.bindFramebuffer(36160,null)}function Ye(R,w,ae){if(u.bindRenderbuffer(36161,R),w.depthBuffer&&!w.stencilBuffer){let Me=33189;if(ae||ut(w)){const we=w.depthTexture;we&&we.isDepthTexture&&(we.type===Cr?Me=36012:we.type===Tr&&(Me=33190));const Ce=dt(w);ut(w)?_.renderbufferStorageMultisampleEXT(36161,Ce,Me,w.width,w.height):u.renderbufferStorageMultisample(36161,Ce,Me,w.width,w.height)}else u.renderbufferStorage(36161,Me,w.width,w.height);u.framebufferRenderbuffer(36160,36096,36161,R)}else if(w.depthBuffer&&w.stencilBuffer){const Me=dt(w);ae&&ut(w)===!1?u.renderbufferStorageMultisample(36161,Me,35056,w.width,w.height):ut(w)?_.renderbufferStorageMultisampleEXT(36161,Me,35056,w.width,w.height):u.renderbufferStorage(36161,34041,w.width,w.height),u.framebufferRenderbuffer(36160,33306,36161,R)}else{const Me=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let we=0;we<Me.length;we++){const Ce=Me[we],ke=l.convert(Ce.format,Ce.encoding),Ae=l.convert(Ce.type),fe=T(Ce.internalFormat,ke,Ae,Ce.encoding),Oe=dt(w);ae&&ut(w)===!1?u.renderbufferStorageMultisample(36161,Oe,fe,w.width,w.height):ut(w)?_.renderbufferStorageMultisampleEXT(36161,Oe,fe,w.width,w.height):u.renderbufferStorage(36161,fe,w.width,w.height)}}u.bindRenderbuffer(36161,null)}function Ze(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(36160,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!s.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),j(w.depthTexture,0);const Me=s.get(w.depthTexture).__webglTexture,we=dt(w);if(w.depthTexture.format===br)ut(w)?_.framebufferTexture2DMultisampleEXT(36160,36096,3553,Me,0,we):u.framebufferTexture2D(36160,36096,3553,Me,0);else if(w.depthTexture.format===ws)ut(w)?_.framebufferTexture2DMultisampleEXT(36160,33306,3553,Me,0,we):u.framebufferTexture2D(36160,33306,3553,Me,0);else throw new Error("Unknown depthTexture format")}function et(R){const w=s.get(R),ae=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(ae)throw new Error("target.depthTexture not supported in Cube render targets");Ze(w.__webglFramebuffer,R)}else if(ae){w.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)n.bindFramebuffer(36160,w.__webglFramebuffer[Me]),w.__webglDepthbuffer[Me]=u.createRenderbuffer(),Ye(w.__webglDepthbuffer[Me],R,!1)}else n.bindFramebuffer(36160,w.__webglFramebuffer),w.__webglDepthbuffer=u.createRenderbuffer(),Ye(w.__webglDepthbuffer,R,!1);n.bindFramebuffer(36160,null)}function Dt(R,w,ae){const Me=s.get(R);w!==void 0&&Re(Me.__webglFramebuffer,R,R.texture,36064,3553),ae!==void 0&&et(R)}function gn(R){const w=R.texture,ae=s.get(R),Me=s.get(w);R.addEventListener("dispose",le),R.isWebGLMultipleRenderTargets!==!0&&(Me.__webglTexture===void 0&&(Me.__webglTexture=u.createTexture()),Me.__version=w.version,d.memory.textures++);const we=R.isWebGLCubeRenderTarget===!0,Ce=R.isWebGLMultipleRenderTargets===!0,ke=A(R)||c;if(we){ae.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)ae.__webglFramebuffer[Ae]=u.createFramebuffer()}else{if(ae.__webglFramebuffer=u.createFramebuffer(),Ce)if(o.drawBuffers){const Ae=R.texture;for(let fe=0,Oe=Ae.length;fe<Oe;fe++){const Ne=s.get(Ae[fe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=u.createTexture(),d.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(c&&R.samples>0&&ut(R)===!1){const Ae=Ce?w:[w];ae.__webglMultisampledFramebuffer=u.createFramebuffer(),ae.__webglColorRenderbuffer=[],n.bindFramebuffer(36160,ae.__webglMultisampledFramebuffer);for(let fe=0;fe<Ae.length;fe++){const Oe=Ae[fe];ae.__webglColorRenderbuffer[fe]=u.createRenderbuffer(),u.bindRenderbuffer(36161,ae.__webglColorRenderbuffer[fe]);const Ne=l.convert(Oe.format,Oe.encoding),He=l.convert(Oe.type),Ve=T(Oe.internalFormat,Ne,He,Oe.encoding,R.isXRRenderTarget===!0),Ue=dt(R);u.renderbufferStorageMultisample(36161,Ue,Ve,R.width,R.height),u.framebufferRenderbuffer(36160,36064+fe,36161,ae.__webglColorRenderbuffer[fe])}u.bindRenderbuffer(36161,null),R.depthBuffer&&(ae.__webglDepthRenderbuffer=u.createRenderbuffer(),Ye(ae.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(36160,null)}}if(we){n.bindTexture(34067,Me.__webglTexture),ve(34067,w,ke);for(let Ae=0;Ae<6;Ae++)Re(ae.__webglFramebuffer[Ae],R,w,36064,34069+Ae);U(w,ke)&&G(34067),n.unbindTexture()}else if(Ce){const Ae=R.texture;for(let fe=0,Oe=Ae.length;fe<Oe;fe++){const Ne=Ae[fe],He=s.get(Ne);n.bindTexture(3553,He.__webglTexture),ve(3553,Ne,ke),Re(ae.__webglFramebuffer,R,Ne,36064+fe,3553),U(Ne,ke)&&G(3553)}n.unbindTexture()}else{let Ae=3553;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(c?Ae=R.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(Ae,Me.__webglTexture),ve(Ae,w,ke),Re(ae.__webglFramebuffer,R,w,36064,Ae),U(w,ke)&&G(Ae),n.unbindTexture()}R.depthBuffer&&et(R)}function Xt(R){const w=A(R)||c,ae=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let Me=0,we=ae.length;Me<we;Me++){const Ce=ae[Me];if(U(Ce,w)){const ke=R.isWebGLCubeRenderTarget?34067:3553,Ae=s.get(Ce).__webglTexture;n.bindTexture(ke,Ae),G(ke),n.unbindTexture()}}}function It(R){if(c&&R.samples>0&&ut(R)===!1){const w=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],ae=R.width,Me=R.height;let we=16384;const Ce=[],ke=R.stencilBuffer?33306:36096,Ae=s.get(R),fe=R.isWebGLMultipleRenderTargets===!0;if(fe)for(let Oe=0;Oe<w.length;Oe++)n.bindFramebuffer(36160,Ae.__webglMultisampledFramebuffer),u.framebufferRenderbuffer(36160,36064+Oe,36161,null),n.bindFramebuffer(36160,Ae.__webglFramebuffer),u.framebufferTexture2D(36009,36064+Oe,3553,null,0);n.bindFramebuffer(36008,Ae.__webglMultisampledFramebuffer),n.bindFramebuffer(36009,Ae.__webglFramebuffer);for(let Oe=0;Oe<w.length;Oe++){Ce.push(36064+Oe),R.depthBuffer&&Ce.push(ke);const Ne=Ae.__ignoreDepthValues!==void 0?Ae.__ignoreDepthValues:!1;if(Ne===!1&&(R.depthBuffer&&(we|=256),R.stencilBuffer&&(we|=1024)),fe&&u.framebufferRenderbuffer(36008,36064,36161,Ae.__webglColorRenderbuffer[Oe]),Ne===!0&&(u.invalidateFramebuffer(36008,[ke]),u.invalidateFramebuffer(36009,[ke])),fe){const He=s.get(w[Oe]).__webglTexture;u.framebufferTexture2D(36009,36064,3553,He,0)}u.blitFramebuffer(0,0,ae,Me,0,0,ae,Me,we,9728),M&&u.invalidateFramebuffer(36008,Ce)}if(n.bindFramebuffer(36008,null),n.bindFramebuffer(36009,null),fe)for(let Oe=0;Oe<w.length;Oe++){n.bindFramebuffer(36160,Ae.__webglMultisampledFramebuffer),u.framebufferRenderbuffer(36160,36064+Oe,36161,Ae.__webglColorRenderbuffer[Oe]);const Ne=s.get(w[Oe]).__webglTexture;n.bindFramebuffer(36160,Ae.__webglFramebuffer),u.framebufferTexture2D(36009,36064+Oe,3553,Ne,0)}n.bindFramebuffer(36009,Ae.__webglMultisampledFramebuffer)}}function dt(R){return Math.min(x,R.samples)}function ut(R){const w=s.get(R);return c&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Kt(R){const w=d.render.frame;C.get(R)!==w&&(C.set(R,w),R.update())}function Ut(R,w){const ae=R.encoding,Me=R.format,we=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===zc||ae!==Rr&&(ae===vt?c===!1?e.has("EXT_sRGB")===!0&&Me===ti?(R.format=zc,R.minFilter=an,R.generateMipmaps=!1):w=nm.sRGBToLinear(w):(Me!==ti||we!==Lr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",ae)),w}this.allocateTextureUnit=B,this.resetTextureUnits=ie,this.setTexture2D=j,this.setTexture2DArray=F,this.setTexture3D=D,this.setTextureCube=te,this.rebindTextures=Dt,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=ut}function aM(u,e,n){const s=n.isWebGL2;function o(l,d=null){let c;if(l===Lr)return 5121;if(l===X0)return 32819;if(l===j0)return 32820;if(l===G0)return 5120;if(l===W0)return 5122;if(l===Jp)return 5123;if(l===H0)return 5124;if(l===Tr)return 5125;if(l===Cr)return 5126;if(l===To)return s?5131:(c=e.get("OES_texture_half_float"),c!==null?c.HALF_FLOAT_OES:null);if(l===q0)return 6406;if(l===ti)return 6408;if(l===Y0)return 6409;if(l===$0)return 6410;if(l===br)return 6402;if(l===ws)return 34041;if(l===zc)return c=e.get("EXT_sRGB"),c!==null?c.SRGB_ALPHA_EXT:null;if(l===Z0)return 6403;if(l===K0)return 36244;if(l===Q0)return 33319;if(l===J0)return 33320;if(l===ev)return 36249;if(l===ec||l===tc||l===nc||l===ic)if(d===vt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(l===ec)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(l===tc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(l===nc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(l===ic)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(l===ec)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(l===tc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(l===nc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(l===ic)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(l===Dh||l===Ih||l===Nh||l===Fh)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(l===Dh)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(l===Ih)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(l===Nh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(l===Fh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(l===tv)return c=e.get("WEBGL_compressed_texture_etc1"),c!==null?c.COMPRESSED_RGB_ETC1_WEBGL:null;if(l===kh||l===zh)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(l===kh)return d===vt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(l===zh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(l===Uh||l===Oh||l===Bh||l===Vh||l===Gh||l===Wh||l===Hh||l===Xh||l===jh||l===qh||l===Yh||l===$h||l===Zh||l===Kh)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(l===Uh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(l===Oh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(l===Bh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(l===Vh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(l===Gh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(l===Wh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(l===Hh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(l===Xh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(l===jh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(l===qh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(l===Yh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(l===$h)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(l===Zh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(l===Kh)return d===vt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(l===rc)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(l===rc)return d===vt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(l===nv||l===Qh||l===Jh||l===ep)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(l===rc)return c.COMPRESSED_RED_RGTC1_EXT;if(l===Qh)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(l===Jh)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(l===ep)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return l===xs?s?34042:(c=e.get("WEBGL_depth_texture"),c!==null?c.UNSIGNED_INT_24_8_WEBGL:null):u[l]!==void 0?u[l]:null}return{convert:o}}class lM extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class tl extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uM={type:"move"};class Rc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const s of e.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,s){let o=null,l=null,d=null;const c=this._targetRay,p=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const y of e.hand.values()){const v=n.getJointPose(y,s),b=this._getHandJoint(m,y);v!==null&&(b.matrix.fromArray(v.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.jointRadius=v.radius),b.visible=v!==null}const g=m.joints["index-finger-tip"],x=m.joints["thumb-tip"],_=g.position.distanceTo(x.position),M=.02,C=.005;m.inputState.pinching&&_>M+C?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&_<=M-C&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=n.getPose(e.gripSpace,s),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1));c!==null&&(o=n.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(uM)))}return c!==null&&(c.visible=o!==null),p!==null&&(p.visible=l!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const s=new tl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[n.jointName]=s,e.add(s)}return e.joints[n.jointName]}}class cM extends mn{constructor(e,n,s,o,l,d,c,p,m,g){if(g=g!==void 0?g:br,g!==br&&g!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===br&&(s=Tr),s===void 0&&g===ws&&(s=xs),super(null,o,l,d,c,p,g,s,m),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=c!==void 0?c:Yt,this.minFilter=p!==void 0?p:Yt,this.flipY=!1,this.generateMipmaps=!1}}class fM extends Ts{constructor(e,n){super();const s=this;let o=null,l=1,d=null,c="local-floor",p=1,m=null,g=null,x=null,_=null,M=null,C=null;const y=n.getContextAttributes();let v=null,b=null;const N=[],E=[],A=new Set,I=new Map,U=new Jn;U.layers.enable(1),U.viewport=new $t;const G=new Jn;G.layers.enable(2),G.viewport=new $t;const T=[U,G],k=new lM;k.layers.enable(1),k.layers.enable(2);let H=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let te=N[D];return te===void 0&&(te=new Rc,N[D]=te),te.getTargetRaySpace()},this.getControllerGrip=function(D){let te=N[D];return te===void 0&&(te=new Rc,N[D]=te),te.getGripSpace()},this.getHand=function(D){let te=N[D];return te===void 0&&(te=new Rc,N[D]=te),te.getHandSpace()};function le(D){const te=E.indexOf(D.inputSource);if(te===-1)return;const ce=N[te];ce!==void 0&&ce.dispatchEvent({type:D.type,data:D.inputSource})}function $(){o.removeEventListener("select",le),o.removeEventListener("selectstart",le),o.removeEventListener("selectend",le),o.removeEventListener("squeeze",le),o.removeEventListener("squeezestart",le),o.removeEventListener("squeezeend",le),o.removeEventListener("end",$),o.removeEventListener("inputsourceschange",X);for(let D=0;D<N.length;D++){const te=E[D];te!==null&&(E[D]=null,N[D].disconnect(te))}H=null,oe=null,e.setRenderTarget(v),M=null,_=null,x=null,o=null,b=null,F.stop(),s.isPresenting=!1,s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){l=D,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){c=D,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(D){m=D},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return x},this.getFrame=function(){return C},this.getSession=function(){return o},this.setSession=async function(D){if(o=D,o!==null){if(v=e.getRenderTarget(),o.addEventListener("select",le),o.addEventListener("selectstart",le),o.addEventListener("selectend",le),o.addEventListener("squeeze",le),o.addEventListener("squeezestart",le),o.addEventListener("squeezeend",le),o.addEventListener("end",$),o.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await n.makeXRCompatible(),o.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const te={antialias:o.renderState.layers===void 0?y.antialias:!0,alpha:y.alpha,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,n,te),o.updateRenderState({baseLayer:M}),b=new Pr(M.framebufferWidth,M.framebufferHeight,{format:ti,type:Lr,encoding:e.outputEncoding,stencilBuffer:y.stencil})}else{let te=null,ce=null,W=null;y.depth&&(W=y.stencil?35056:33190,te=y.stencil?ws:br,ce=y.stencil?xs:Tr);const ve={colorFormat:32856,depthFormat:W,scaleFactor:l};x=new XRWebGLBinding(o,n),_=x.createProjectionLayer(ve),o.updateRenderState({layers:[_]}),b=new Pr(_.textureWidth,_.textureHeight,{format:ti,type:Lr,depthTexture:new cM(_.textureWidth,_.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:y.stencil,encoding:e.outputEncoding,samples:y.antialias?4:0});const xe=e.properties.get(b);xe.__ignoreDepthValues=_.ignoreDepthValues}b.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await o.requestReferenceSpace(c),F.setContext(o),F.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}};function X(D){for(let te=0;te<D.removed.length;te++){const ce=D.removed[te],W=E.indexOf(ce);W>=0&&(E[W]=null,N[W].disconnect(ce))}for(let te=0;te<D.added.length;te++){const ce=D.added[te];let W=E.indexOf(ce);if(W===-1){for(let xe=0;xe<N.length;xe++)if(xe>=E.length){E.push(ce),W=xe;break}else if(E[xe]===null){E[xe]=ce,W=xe;break}if(W===-1)break}const ve=N[W];ve&&ve.connect(ce)}}const ne=new ee,de=new ee;function ie(D,te,ce){ne.setFromMatrixPosition(te.matrixWorld),de.setFromMatrixPosition(ce.matrixWorld);const W=ne.distanceTo(de),ve=te.projectionMatrix.elements,xe=ce.projectionMatrix.elements,_e=ve[14]/(ve[10]-1),Se=ve[14]/(ve[10]+1),Re=(ve[9]+1)/ve[5],Ye=(ve[9]-1)/ve[5],Ze=(ve[8]-1)/ve[0],et=(xe[8]+1)/xe[0],Dt=_e*Ze,gn=_e*et,Xt=W/(-Ze+et),It=Xt*-Ze;te.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(It),D.translateZ(Xt),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert();const dt=_e+Xt,ut=Se+Xt,Kt=Dt-It,Ut=gn+(W-It),R=Re*Se/ut*dt,w=Ye*Se/ut*dt;D.projectionMatrix.makePerspective(Kt,Ut,R,w,dt,ut)}function B(D,te){te===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(te.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(o===null)return;k.near=G.near=U.near=D.near,k.far=G.far=U.far=D.far,(H!==k.near||oe!==k.far)&&(o.updateRenderState({depthNear:k.near,depthFar:k.far}),H=k.near,oe=k.far);const te=D.parent,ce=k.cameras;B(k,te);for(let ve=0;ve<ce.length;ve++)B(ce[ve],te);k.matrixWorld.decompose(k.position,k.quaternion,k.scale),D.matrix.copy(k.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale);const W=D.children;for(let ve=0,xe=W.length;ve<xe;ve++)W[ve].updateMatrixWorld(!0);ce.length===2?ie(k,U,G):k.projectionMatrix.copy(U.projectionMatrix)},this.getCamera=function(){return k},this.getFoveation=function(){if(!(_===null&&M===null))return p},this.setFoveation=function(D){p=D,_!==null&&(_.fixedFoveation=D),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=D)},this.getPlanes=function(){return A};let J=null;function j(D,te){if(g=te.getViewerPose(m||d),C=te,g!==null){const ce=g.views;M!==null&&(e.setRenderTargetFramebuffer(b,M.framebuffer),e.setRenderTarget(b));let W=!1;ce.length!==k.cameras.length&&(k.cameras.length=0,W=!0);for(let ve=0;ve<ce.length;ve++){const xe=ce[ve];let _e=null;if(M!==null)_e=M.getViewport(xe);else{const Re=x.getViewSubImage(_,xe);_e=Re.viewport,ve===0&&(e.setRenderTargetTextures(b,Re.colorTexture,_.ignoreDepthValues?void 0:Re.depthStencilTexture),e.setRenderTarget(b))}let Se=T[ve];Se===void 0&&(Se=new Jn,Se.layers.enable(ve),Se.viewport=new $t,T[ve]=Se),Se.matrix.fromArray(xe.transform.matrix),Se.projectionMatrix.fromArray(xe.projectionMatrix),Se.viewport.set(_e.x,_e.y,_e.width,_e.height),ve===0&&k.matrix.copy(Se.matrix),W===!0&&k.cameras.push(Se)}}for(let ce=0;ce<N.length;ce++){const W=E[ce],ve=N[ce];W!==null&&ve!==void 0&&ve.update(W,te,m||d)}if(J&&J(D,te),te.detectedPlanes){s.dispatchEvent({type:"planesdetected",data:te.detectedPlanes});let ce=null;for(const W of A)te.detectedPlanes.has(W)||(ce===null&&(ce=[]),ce.push(W));if(ce!==null)for(const W of ce)A.delete(W),I.delete(W),s.dispatchEvent({type:"planeremoved",data:W});for(const W of te.detectedPlanes)if(!A.has(W))A.add(W),I.set(W,te.lastChangedTime),s.dispatchEvent({type:"planeadded",data:W});else{const ve=I.get(W);W.lastChangedTime>ve&&(I.set(W,W.lastChangedTime),s.dispatchEvent({type:"planechanged",data:W}))}}C=null}const F=new pm;F.setAnimationLoop(j),this.setAnimationLoop=function(D){J=D},this.dispose=function(){}}}function dM(u,e){function n(y,v){v.color.getRGB(y.fogColor.value,cm(u)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function s(y,v,b,N,E){v.isMeshBasicMaterial||v.isMeshLambertMaterial?o(y,v):v.isMeshToonMaterial?(o(y,v),g(y,v)):v.isMeshPhongMaterial?(o(y,v),m(y,v)):v.isMeshStandardMaterial?(o(y,v),x(y,v),v.isMeshPhysicalMaterial&&_(y,v,E)):v.isMeshMatcapMaterial?(o(y,v),M(y,v)):v.isMeshDepthMaterial?o(y,v):v.isMeshDistanceMaterial?(o(y,v),C(y,v)):v.isMeshNormalMaterial?o(y,v):v.isLineBasicMaterial?(l(y,v),v.isLineDashedMaterial&&d(y,v)):v.isPointsMaterial?c(y,v,b,N):v.isSpriteMaterial?p(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function o(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map),v.alphaMap&&(y.alphaMap.value=v.alphaMap),v.bumpMap&&(y.bumpMap.value=v.bumpMap,y.bumpScale.value=v.bumpScale,v.side===Dn&&(y.bumpScale.value*=-1)),v.displacementMap&&(y.displacementMap.value=v.displacementMap,y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap),v.normalMap&&(y.normalMap.value=v.normalMap,y.normalScale.value.copy(v.normalScale),v.side===Dn&&y.normalScale.value.negate()),v.specularMap&&(y.specularMap.value=v.specularMap),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);const b=e.get(v).envMap;if(b&&(y.envMap.value=b,y.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap){y.lightMap.value=v.lightMap;const A=u.useLegacyLights===!0?Math.PI:1;y.lightMapIntensity.value=v.lightMapIntensity*A}v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity);let N;v.map?N=v.map:v.specularMap?N=v.specularMap:v.displacementMap?N=v.displacementMap:v.normalMap?N=v.normalMap:v.bumpMap?N=v.bumpMap:v.roughnessMap?N=v.roughnessMap:v.metalnessMap?N=v.metalnessMap:v.alphaMap?N=v.alphaMap:v.emissiveMap?N=v.emissiveMap:v.clearcoatMap?N=v.clearcoatMap:v.clearcoatNormalMap?N=v.clearcoatNormalMap:v.clearcoatRoughnessMap?N=v.clearcoatRoughnessMap:v.iridescenceMap?N=v.iridescenceMap:v.iridescenceThicknessMap?N=v.iridescenceThicknessMap:v.specularIntensityMap?N=v.specularIntensityMap:v.specularColorMap?N=v.specularColorMap:v.transmissionMap?N=v.transmissionMap:v.thicknessMap?N=v.thicknessMap:v.sheenColorMap?N=v.sheenColorMap:v.sheenRoughnessMap&&(N=v.sheenRoughnessMap),N!==void 0&&(N.isWebGLRenderTarget&&(N=N.texture),N.matrixAutoUpdate===!0&&N.updateMatrix(),y.uvTransform.value.copy(N.matrix));let E;v.aoMap?E=v.aoMap:v.lightMap&&(E=v.lightMap),E!==void 0&&(E.isWebGLRenderTarget&&(E=E.texture),E.matrixAutoUpdate===!0&&E.updateMatrix(),y.uv2Transform.value.copy(E.matrix))}function l(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity}function d(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function c(y,v,b,N){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*b,y.scale.value=N*.5,v.map&&(y.map.value=v.map),v.alphaMap&&(y.alphaMap.value=v.alphaMap),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);let E;v.map?E=v.map:v.alphaMap&&(E=v.alphaMap),E!==void 0&&(E.matrixAutoUpdate===!0&&E.updateMatrix(),y.uvTransform.value.copy(E.matrix))}function p(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map),v.alphaMap&&(y.alphaMap.value=v.alphaMap),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);let b;v.map?b=v.map:v.alphaMap&&(b=v.alphaMap),b!==void 0&&(b.matrixAutoUpdate===!0&&b.updateMatrix(),y.uvTransform.value.copy(b.matrix))}function m(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function g(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function x(y,v){y.roughness.value=v.roughness,y.metalness.value=v.metalness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap),v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap),e.get(v).envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function _(y,v,b){y.ior.value=v.ior,v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap)),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap),v.clearcoatNormalMap&&(y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),y.clearcoatNormalMap.value=v.clearcoatNormalMap,v.side===Dn&&y.clearcoatNormalScale.value.negate())),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap)),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=b.texture,y.transmissionSamplerSize.value.set(b.width,b.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap)}function M(y,v){v.matcap&&(y.matcap.value=v.matcap)}function C(y,v){y.referencePosition.value.copy(v.referencePosition),y.nearDistance.value=v.nearDistance,y.farDistance.value=v.farDistance}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hM(u,e,n,s){let o={},l={},d=[];const c=n.isWebGL2?u.getParameter(35375):0;function p(N,E){const A=E.program;s.uniformBlockBinding(N,A)}function m(N,E){let A=o[N.id];A===void 0&&(C(N),A=g(N),o[N.id]=A,N.addEventListener("dispose",v));const I=E.program;s.updateUBOMapping(N,I);const U=e.render.frame;l[N.id]!==U&&(_(N),l[N.id]=U)}function g(N){const E=x();N.__bindingPointIndex=E;const A=u.createBuffer(),I=N.__size,U=N.usage;return u.bindBuffer(35345,A),u.bufferData(35345,I,U),u.bindBuffer(35345,null),u.bindBufferBase(35345,E,A),A}function x(){for(let N=0;N<c;N++)if(d.indexOf(N)===-1)return d.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(N){const E=o[N.id],A=N.uniforms,I=N.__cache;u.bindBuffer(35345,E);for(let U=0,G=A.length;U<G;U++){const T=A[U];if(M(T,U,I)===!0){const k=T.__offset,H=Array.isArray(T.value)?T.value:[T.value];let oe=0;for(let le=0;le<H.length;le++){const $=H[le],X=y($);typeof $=="number"?(T.__data[0]=$,u.bufferSubData(35345,k+oe,T.__data)):$.isMatrix3?(T.__data[0]=$.elements[0],T.__data[1]=$.elements[1],T.__data[2]=$.elements[2],T.__data[3]=$.elements[0],T.__data[4]=$.elements[3],T.__data[5]=$.elements[4],T.__data[6]=$.elements[5],T.__data[7]=$.elements[0],T.__data[8]=$.elements[6],T.__data[9]=$.elements[7],T.__data[10]=$.elements[8],T.__data[11]=$.elements[0]):($.toArray(T.__data,oe),oe+=X.storage/Float32Array.BYTES_PER_ELEMENT)}u.bufferSubData(35345,k,T.__data)}}u.bindBuffer(35345,null)}function M(N,E,A){const I=N.value;if(A[E]===void 0){if(typeof I=="number")A[E]=I;else{const U=Array.isArray(I)?I:[I],G=[];for(let T=0;T<U.length;T++)G.push(U[T].clone());A[E]=G}return!0}else if(typeof I=="number"){if(A[E]!==I)return A[E]=I,!0}else{const U=Array.isArray(A[E])?A[E]:[A[E]],G=Array.isArray(I)?I:[I];for(let T=0;T<U.length;T++){const k=U[T];if(k.equals(G[T])===!1)return k.copy(G[T]),!0}}return!1}function C(N){const E=N.uniforms;let A=0;const I=16;let U=0;for(let G=0,T=E.length;G<T;G++){const k=E[G],H={boundary:0,storage:0},oe=Array.isArray(k.value)?k.value:[k.value];for(let le=0,$=oe.length;le<$;le++){const X=oe[le],ne=y(X);H.boundary+=ne.boundary,H.storage+=ne.storage}if(k.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=A,G>0){U=A%I;const le=I-U;U!==0&&le-H.boundary<0&&(A+=I-U,k.__offset=A)}A+=H.storage}return U=A%I,U>0&&(A+=I-U),N.__size=A,N.__cache={},this}function y(N){const E={boundary:0,storage:0};return typeof N=="number"?(E.boundary=4,E.storage=4):N.isVector2?(E.boundary=8,E.storage=8):N.isVector3||N.isColor?(E.boundary=16,E.storage=12):N.isVector4?(E.boundary=16,E.storage=16):N.isMatrix3?(E.boundary=48,E.storage=48):N.isMatrix4?(E.boundary=64,E.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),E}function v(N){const E=N.target;E.removeEventListener("dispose",v);const A=d.indexOf(E.__bindingPointIndex);d.splice(A,1),u.deleteBuffer(o[E.id]),delete o[E.id],delete l[E.id]}function b(){for(const N in o)u.deleteBuffer(o[N]);d=[],o={},l={}}return{bind:p,update:m,dispose:b}}function pM(){const u=sl("canvas");return u.style.display="block",u}function Xc(u={}){this.isWebGLRenderer=!0;const e=u.canvas!==void 0?u.canvas:pM(),n=u.context!==void 0?u.context:null,s=u.depth!==void 0?u.depth:!0,o=u.stencil!==void 0?u.stencil:!0,l=u.antialias!==void 0?u.antialias:!1,d=u.premultipliedAlpha!==void 0?u.premultipliedAlpha:!0,c=u.preserveDrawingBuffer!==void 0?u.preserveDrawingBuffer:!1,p=u.powerPreference!==void 0?u.powerPreference:"default",m=u.failIfMajorPerformanceCaveat!==void 0?u.failIfMajorPerformanceCaveat:!1;let g;n!==null?g=n.getContextAttributes().alpha:g=u.alpha!==void 0?u.alpha:!1;let x=null,_=null;const M=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=Rr,this.useLegacyLights=!0,this.toneMapping=bi,this.toneMappingExposure=1;const y=this;let v=!1,b=0,N=0,E=null,A=-1,I=null;const U=new $t,G=new $t;let T=null,k=e.width,H=e.height,oe=1,le=null,$=null;const X=new $t(0,0,k,H),ne=new $t(0,0,k,H);let de=!1;const ie=new hm;let B=!1,J=!1,j=null;const F=new Zt,D=new ee,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ce(){return E===null?oe:1}let W=n;function ve(L,K){for(let re=0;re<L.length;re++){const Y=L[re],ue=e.getContext(Y,K);if(ue!==null)return ue}return null}try{const L={alpha:!0,depth:s,stencil:o,antialias:l,premultipliedAlpha:d,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gc}`),e.addEventListener("webglcontextlost",He,!1),e.addEventListener("webglcontextrestored",Ve,!1),e.addEventListener("webglcontextcreationerror",Ue,!1),W===null){const K=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&K.shift(),W=ve(K,L),W===null)throw ve(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}W.getShaderPrecisionFormat===void 0&&(W.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let xe,_e,Se,Re,Ye,Ze,et,Dt,gn,Xt,It,dt,ut,Kt,Ut,R,w,ae,Me,we,Ce,ke,Ae,fe;function Oe(){xe=new Ty(W),_e=new xy(W,xe,u),xe.init(_e),ke=new aM(W,xe,_e),Se=new sM(W,xe,_e),Re=new Ay,Ye=new XS,Ze=new oM(W,xe,Se,Ye,_e,ke,Re),et=new Sy(y),Dt=new Ey(y),gn=new zv(W,_e),Ae=new vy(W,xe,gn,_e),Xt=new Cy(W,gn,Re,Ae),It=new Dy(W,Xt,gn,Re),Me=new Py(W,_e,Ze),R=new yy(Ye),dt=new HS(y,et,Dt,xe,_e,Ae,R),ut=new dM(y,Ye),Kt=new qS,Ut=new JS(xe,_e),ae=new gy(y,et,Dt,Se,It,g,d),w=new rM(y,It,_e),fe=new hM(W,Re,_e,Se),we=new _y(W,xe,Re,_e),Ce=new by(W,xe,Re,_e),Re.programs=dt.programs,y.capabilities=_e,y.extensions=xe,y.properties=Ye,y.renderLists=Kt,y.shadowMap=w,y.state=Se,y.info=Re}Oe();const Ne=new fM(y,W);this.xr=Ne,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const L=xe.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=xe.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(L){L!==void 0&&(oe=L,this.setSize(k,H,!1))},this.getSize=function(L){return L.set(k,H)},this.setSize=function(L,K,re=!0){if(Ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=L,H=K,e.width=Math.floor(L*oe),e.height=Math.floor(K*oe),re===!0&&(e.style.width=L+"px",e.style.height=K+"px"),this.setViewport(0,0,L,K)},this.getDrawingBufferSize=function(L){return L.set(k*oe,H*oe).floor()},this.setDrawingBufferSize=function(L,K,re){k=L,H=K,oe=re,e.width=Math.floor(L*re),e.height=Math.floor(K*re),this.setViewport(0,0,L,K)},this.getCurrentViewport=function(L){return L.copy(U)},this.getViewport=function(L){return L.copy(X)},this.setViewport=function(L,K,re,Y){L.isVector4?X.set(L.x,L.y,L.z,L.w):X.set(L,K,re,Y),Se.viewport(U.copy(X).multiplyScalar(oe).floor())},this.getScissor=function(L){return L.copy(ne)},this.setScissor=function(L,K,re,Y){L.isVector4?ne.set(L.x,L.y,L.z,L.w):ne.set(L,K,re,Y),Se.scissor(G.copy(ne).multiplyScalar(oe).floor())},this.getScissorTest=function(){return de},this.setScissorTest=function(L){Se.setScissorTest(de=L)},this.setOpaqueSort=function(L){le=L},this.setTransparentSort=function(L){$=L},this.getClearColor=function(L){return L.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(L=!0,K=!0,re=!0){let Y=0;L&&(Y|=16384),K&&(Y|=256),re&&(Y|=1024),W.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",He,!1),e.removeEventListener("webglcontextrestored",Ve,!1),e.removeEventListener("webglcontextcreationerror",Ue,!1),Kt.dispose(),Ut.dispose(),Ye.dispose(),et.dispose(),Dt.dispose(),It.dispose(),Ae.dispose(),fe.dispose(),dt.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",me),Ne.removeEventListener("sessionend",Te),j&&(j.dispose(),j=null),De.stop()};function He(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;const L=Re.autoReset,K=w.enabled,re=w.autoUpdate,Y=w.needsUpdate,ue=w.type;Oe(),Re.autoReset=L,w.enabled=K,w.autoUpdate=re,w.needsUpdate=Y,w.type=ue}function Ue(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function tt(L){const K=L.target;K.removeEventListener("dispose",tt),ct(K)}function ct(L){wt(L),Ye.remove(L)}function wt(L){const K=Ye.get(L).programs;K!==void 0&&(K.forEach(function(re){dt.releaseProgram(re)}),L.isShaderMaterial&&dt.releaseShaderCache(L))}this.renderBufferDirect=function(L,K,re,Y,ue,Be){K===null&&(K=te);const qe=ue.isMesh&&ue.matrixWorld.determinant()<0,je=bs(L,K,re,Y,ue);Se.setMaterial(Y,qe);let $e=re.index,it=1;Y.wireframe===!0&&($e=Xt.getWireframeAttribute(re),it=2);const nt=re.drawRange,Je=re.attributes.position;let yt=nt.start*it,Jt=(nt.start+nt.count)*it;Be!==null&&(yt=Math.max(yt,Be.start*it),Jt=Math.min(Jt,(Be.start+Be.count)*it)),$e!==null?(yt=Math.max(yt,0),Jt=Math.min(Jt,$e.count)):Je!=null&&(yt=Math.max(yt,0),Jt=Math.min(Jt,Je.count));const Nn=Jt-yt;if(Nn<0||Nn===1/0)return;Ae.setup(ue,Y,je,re,$e);let fi,Et=we;if($e!==null&&(fi=gn.get($e),Et=Ce,Et.setIndex(fi)),ue.isMesh)Y.wireframe===!0?(Se.setLineWidth(Y.wireframeLinewidth*ce()),Et.setMode(1)):Et.setMode(4);else if(ue.isLine){let ze=Y.linewidth;ze===void 0&&(ze=1),Se.setLineWidth(ze*ce()),ue.isLineSegments?Et.setMode(1):ue.isLineLoop?Et.setMode(2):Et.setMode(3)}else ue.isPoints?Et.setMode(0):ue.isSprite&&Et.setMode(4);if(ue.isInstancedMesh)Et.renderInstances(yt,Nn,ue.count);else if(re.isInstancedBufferGeometry){const ze=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,As=Math.min(re.instanceCount,ze);Et.renderInstances(yt,Nn,As)}else Et.render(yt,Nn)},this.compile=function(L,K){function re(Y,ue,Be){Y.transparent===!0&&Y.side===Ki&&Y.forceSinglePass===!1?(Y.side=Dn,Y.needsUpdate=!0,ln(Y,ue,Be),Y.side=er,Y.needsUpdate=!0,ln(Y,ue,Be),Y.side=Ki):ln(Y,ue,Be)}_=Ut.get(L),_.init(),C.push(_),L.traverseVisible(function(Y){Y.isLight&&Y.layers.test(K.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),_.setupLights(y.useLegacyLights),L.traverse(function(Y){const ue=Y.material;if(ue)if(Array.isArray(ue))for(let Be=0;Be<ue.length;Be++){const qe=ue[Be];re(qe,L,Y)}else re(ue,L,Y)}),C.pop(),_=null};let V=null;function se(L){V&&V(L)}function me(){De.stop()}function Te(){De.start()}const De=new pm;De.setAnimationLoop(se),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(L){V=L,Ne.setAnimationLoop(L),L===null?De.stop():De.start()},Ne.addEventListener("sessionstart",me),Ne.addEventListener("sessionend",Te),this.render=function(L,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(K),K=Ne.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,K,E),_=Ut.get(L,C.length),_.init(),C.push(_),F.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ie.setFromProjectionMatrix(F),J=this.localClippingEnabled,B=R.init(this.clippingPlanes,J),x=Kt.get(L,M.length),x.init(),M.push(x),lt(L,K,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(le,$),B===!0&&R.beginShadows();const re=_.state.shadowsArray;if(w.render(re,L,K),B===!0&&R.endShadows(),this.info.autoReset===!0&&this.info.reset(),ae.render(x,L),_.setupLights(y.useLegacyLights),K.isArrayCamera){const Y=K.cameras;for(let ue=0,Be=Y.length;ue<Be;ue++){const qe=Y[ue];bt(x,L,qe,qe.viewport)}}else bt(x,L,K);E!==null&&(Ze.updateMultisampleRenderTarget(E),Ze.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(y,L,K),Ae.resetDefaultState(),A=-1,I=null,C.pop(),C.length>0?_=C[C.length-1]:_=null,M.pop(),M.length>0?x=M[M.length-1]:x=null};function lt(L,K,re,Y){if(L.visible===!1)return;if(L.layers.test(K.layers)){if(L.isGroup)re=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(K);else if(L.isLight)_.pushLight(L),L.castShadow&&_.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ie.intersectsSprite(L)){Y&&D.setFromMatrixPosition(L.matrixWorld).applyMatrix4(F);const qe=It.update(L),je=L.material;je.visible&&x.push(L,qe,je,re,D.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(L.isSkinnedMesh&&L.skeleton.frame!==Re.render.frame&&(L.skeleton.update(),L.skeleton.frame=Re.render.frame),!L.frustumCulled||ie.intersectsObject(L))){Y&&D.setFromMatrixPosition(L.matrixWorld).applyMatrix4(F);const qe=It.update(L),je=L.material;if(Array.isArray(je)){const $e=qe.groups;for(let it=0,nt=$e.length;it<nt;it++){const Je=$e[it],yt=je[Je.materialIndex];yt&&yt.visible&&x.push(L,qe,yt,re,D.z,Je)}}else je.visible&&x.push(L,qe,je,re,D.z,null)}}const Be=L.children;for(let qe=0,je=Be.length;qe<je;qe++)lt(Be[qe],K,re,Y)}function bt(L,K,re,Y){const ue=L.opaque,Be=L.transmissive,qe=L.transparent;_.setupLightsView(re),B===!0&&R.setGlobalState(y.clippingPlanes,re),Be.length>0&&Ot(ue,K,re),Y&&Se.viewport(U.copy(Y)),ue.length>0&&wn(ue,K,re),Be.length>0&&wn(Be,K,re),qe.length>0&&wn(qe,K,re),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Ot(L,K,re){const Y=_e.isWebGL2;j===null&&(j=new Pr(1024,1024,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")?To:Lr,minFilter:Eo,samples:Y&&l===!0?4:0}));const ue=y.getRenderTarget();y.setRenderTarget(j),y.clear();const Be=y.toneMapping;y.toneMapping=bi,wn(L,K,re),y.toneMapping=Be,Ze.updateMultisampleRenderTarget(j),Ze.updateRenderTargetMipmap(j),y.setRenderTarget(ue)}function wn(L,K,re){const Y=K.isScene===!0?K.overrideMaterial:null;for(let ue=0,Be=L.length;ue<Be;ue++){const qe=L[ue],je=qe.object,$e=qe.geometry,it=Y===null?qe.material:Y,nt=qe.group;je.layers.test(re.layers)&&ht(je,K,re,$e,it,nt)}}function ht(L,K,re,Y,ue,Be){L.onBeforeRender(y,K,re,Y,ue,Be),L.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ue.onBeforeRender(y,K,re,Y,L,Be),ue.transparent===!0&&ue.side===Ki&&ue.forceSinglePass===!1?(ue.side=Dn,ue.needsUpdate=!0,y.renderBufferDirect(re,K,Y,ue,L,Be),ue.side=er,ue.needsUpdate=!0,y.renderBufferDirect(re,K,Y,ue,L,Be),ue.side=Ki):y.renderBufferDirect(re,K,Y,ue,L,Be),L.onAfterRender(y,K,re,Y,ue,Be)}function ln(L,K,re){K.isScene!==!0&&(K=te);const Y=Ye.get(L),ue=_.state.lights,Be=_.state.shadowsArray,qe=ue.state.version,je=dt.getParameters(L,ue.state,Be,K,re),$e=dt.getProgramCacheKey(je);let it=Y.programs;Y.environment=L.isMeshStandardMaterial?K.environment:null,Y.fog=K.fog,Y.envMap=(L.isMeshStandardMaterial?Dt:et).get(L.envMap||Y.environment),it===void 0&&(L.addEventListener("dispose",tt),it=new Map,Y.programs=it);let nt=it.get($e);if(nt!==void 0){if(Y.currentProgram===nt&&Y.lightsStateVersion===qe)return Qt(L,je),nt}else je.uniforms=dt.getUniforms(L),L.onBuild(re,je,y),L.onBeforeCompile(je,y),nt=dt.acquireProgram(je,$e),it.set($e,nt),Y.uniforms=je.uniforms;const Je=Y.uniforms;(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Je.clippingPlanes=R.uniform),Qt(L,je),Y.needsLights=hl(L),Y.lightsStateVersion=qe,Y.needsLights&&(Je.ambientLightColor.value=ue.state.ambient,Je.lightProbe.value=ue.state.probe,Je.directionalLights.value=ue.state.directional,Je.directionalLightShadows.value=ue.state.directionalShadow,Je.spotLights.value=ue.state.spot,Je.spotLightShadows.value=ue.state.spotShadow,Je.rectAreaLights.value=ue.state.rectArea,Je.ltc_1.value=ue.state.rectAreaLTC1,Je.ltc_2.value=ue.state.rectAreaLTC2,Je.pointLights.value=ue.state.point,Je.pointLightShadows.value=ue.state.pointShadow,Je.hemisphereLights.value=ue.state.hemi,Je.directionalShadowMap.value=ue.state.directionalShadowMap,Je.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,Je.spotShadowMap.value=ue.state.spotShadowMap,Je.spotLightMatrix.value=ue.state.spotLightMatrix,Je.spotLightMap.value=ue.state.spotLightMap,Je.pointShadowMap.value=ue.state.pointShadowMap,Je.pointShadowMatrix.value=ue.state.pointShadowMatrix);const yt=nt.getUniforms(),Jt=il.seqWithValue(yt.seq,Je);return Y.currentProgram=nt,Y.uniformsList=Jt,nt}function Qt(L,K){const re=Ye.get(L);re.outputEncoding=K.outputEncoding,re.instancing=K.instancing,re.skinning=K.skinning,re.morphTargets=K.morphTargets,re.morphNormals=K.morphNormals,re.morphColors=K.morphColors,re.morphTargetsCount=K.morphTargetsCount,re.numClippingPlanes=K.numClippingPlanes,re.numIntersection=K.numClipIntersection,re.vertexAlphas=K.vertexAlphas,re.vertexTangents=K.vertexTangents,re.toneMapping=K.toneMapping}function bs(L,K,re,Y,ue){K.isScene!==!0&&(K=te),Ze.resetTextureUnits();const Be=K.fog,qe=Y.isMeshStandardMaterial?K.environment:null,je=E===null?y.outputEncoding:E.isXRRenderTarget===!0?E.texture.encoding:Rr,$e=(Y.isMeshStandardMaterial?Dt:et).get(Y.envMap||qe),it=Y.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,nt=!!Y.normalMap&&!!re.attributes.tangent,Je=!!re.morphAttributes.position,yt=!!re.morphAttributes.normal,Jt=!!re.morphAttributes.color,Nn=Y.toneMapped?y.toneMapping:bi,fi=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Et=fi!==void 0?fi.length:0,ze=Ye.get(Y),As=_.state.lights;if(B===!0&&(J===!0||L!==I)){const pt=L===I&&Y.id===A;R.setState(Y,L,pt)}let Tt=!1;Y.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==As.state.version||ze.outputEncoding!==je||ue.isInstancedMesh&&ze.instancing===!1||!ue.isInstancedMesh&&ze.instancing===!0||ue.isSkinnedMesh&&ze.skinning===!1||!ue.isSkinnedMesh&&ze.skinning===!0||ze.envMap!==$e||Y.fog===!0&&ze.fog!==Be||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==R.numPlanes||ze.numIntersection!==R.numIntersection)||ze.vertexAlphas!==it||ze.vertexTangents!==nt||ze.morphTargets!==Je||ze.morphNormals!==yt||ze.morphColors!==Jt||ze.toneMapping!==Nn||_e.isWebGL2===!0&&ze.morphTargetsCount!==Et)&&(Tt=!0):(Tt=!0,ze.__version=Y.version);let ni=ze.currentProgram;Tt===!0&&(ni=ln(Y,K,ue));let ir=!1,rr=!1,Ir=!1;const Lt=ni.getUniforms(),Bt=ze.uniforms;if(Se.useProgram(ni.program)&&(ir=!0,rr=!0,Ir=!0),Y.id!==A&&(A=Y.id,rr=!0),ir||I!==L){if(Lt.setValue(W,"projectionMatrix",L.projectionMatrix),_e.logarithmicDepthBuffer&&Lt.setValue(W,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),I!==L&&(I=L,rr=!0,Ir=!0),Y.isShaderMaterial||Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshStandardMaterial||Y.envMap){const pt=Lt.map.cameraPosition;pt!==void 0&&pt.setValue(W,D.setFromMatrixPosition(L.matrixWorld))}(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Lt.setValue(W,"isOrthographic",L.isOrthographicCamera===!0),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial||Y.isShadowMaterial||ue.isSkinnedMesh)&&Lt.setValue(W,"viewMatrix",L.matrixWorldInverse)}if(ue.isSkinnedMesh){Lt.setOptional(W,ue,"bindMatrix"),Lt.setOptional(W,ue,"bindMatrixInverse");const pt=ue.skeleton;pt&&(_e.floatVertexTextures?(pt.boneTexture===null&&pt.computeBoneTexture(),Lt.setValue(W,"boneTexture",pt.boneTexture,Ze),Lt.setValue(W,"boneTextureSize",pt.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const Ls=re.morphAttributes;if((Ls.position!==void 0||Ls.normal!==void 0||Ls.color!==void 0&&_e.isWebGL2===!0)&&Me.update(ue,re,ni),(rr||ze.receiveShadow!==ue.receiveShadow)&&(ze.receiveShadow=ue.receiveShadow,Lt.setValue(W,"receiveShadow",ue.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Bt.envMap.value=$e,Bt.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),rr&&(Lt.setValue(W,"toneMappingExposure",y.toneMappingExposure),ze.needsLights&&nr(Bt,Ir),Be&&Y.fog===!0&&ut.refreshFogUniforms(Bt,Be),ut.refreshMaterialUniforms(Bt,Y,oe,H,j),il.upload(W,ze.uniformsList,Bt,Ze)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(il.upload(W,ze.uniformsList,Bt,Ze),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Lt.setValue(W,"center",ue.center),Lt.setValue(W,"modelViewMatrix",ue.modelViewMatrix),Lt.setValue(W,"normalMatrix",ue.normalMatrix),Lt.setValue(W,"modelMatrix",ue.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const pt=Y.uniformsGroups;for(let Rs=0,pl=pt.length;Rs<pl;Rs++)if(_e.isWebGL2){const Po=pt[Rs];fe.update(Po,ni),fe.bind(Po,ni)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ni}function nr(L,K){L.ambientLightColor.needsUpdate=K,L.lightProbe.needsUpdate=K,L.directionalLights.needsUpdate=K,L.directionalLightShadows.needsUpdate=K,L.pointLights.needsUpdate=K,L.pointLightShadows.needsUpdate=K,L.spotLights.needsUpdate=K,L.spotLightShadows.needsUpdate=K,L.rectAreaLights.needsUpdate=K,L.hemisphereLights.needsUpdate=K}function hl(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,K,re){Ye.get(L.texture).__webglTexture=K,Ye.get(L.depthTexture).__webglTexture=re;const Y=Ye.get(L);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=re===void 0,Y.__autoAllocateDepthBuffer||xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,K){const re=Ye.get(L);re.__webglFramebuffer=K,re.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(L,K=0,re=0){E=L,b=K,N=re;let Y=!0,ue=null,Be=!1,qe=!1;if(L){const $e=Ye.get(L);$e.__useDefaultFramebuffer!==void 0?(Se.bindFramebuffer(36160,null),Y=!1):$e.__webglFramebuffer===void 0?Ze.setupRenderTarget(L):$e.__hasExternalTextures&&Ze.rebindTextures(L,Ye.get(L.texture).__webglTexture,Ye.get(L.depthTexture).__webglTexture);const it=L.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(qe=!0);const nt=Ye.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(ue=nt[K],Be=!0):_e.isWebGL2&&L.samples>0&&Ze.useMultisampledRTT(L)===!1?ue=Ye.get(L).__webglMultisampledFramebuffer:ue=nt,U.copy(L.viewport),G.copy(L.scissor),T=L.scissorTest}else U.copy(X).multiplyScalar(oe).floor(),G.copy(ne).multiplyScalar(oe).floor(),T=de;if(Se.bindFramebuffer(36160,ue)&&_e.drawBuffers&&Y&&Se.drawBuffers(L,ue),Se.viewport(U),Se.scissor(G),Se.setScissorTest(T),Be){const $e=Ye.get(L.texture);W.framebufferTexture2D(36160,36064,34069+K,$e.__webglTexture,re)}else if(qe){const $e=Ye.get(L.texture),it=K||0;W.framebufferTextureLayer(36160,36064,$e.__webglTexture,re||0,it)}A=-1},this.readRenderTargetPixels=function(L,K,re,Y,ue,Be,qe){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Ye.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&qe!==void 0&&(je=je[qe]),je){Se.bindFramebuffer(36160,je);try{const $e=L.texture,it=$e.format,nt=$e.type;if(it!==ti&&ke.convert(it)!==W.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Je=nt===To&&(xe.has("EXT_color_buffer_half_float")||_e.isWebGL2&&xe.has("EXT_color_buffer_float"));if(nt!==Lr&&ke.convert(nt)!==W.getParameter(35738)&&!(nt===Cr&&(_e.isWebGL2||xe.has("OES_texture_float")||xe.has("WEBGL_color_buffer_float")))&&!Je){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=L.width-Y&&re>=0&&re<=L.height-ue&&W.readPixels(K,re,Y,ue,ke.convert(it),ke.convert(nt),Be)}finally{const $e=E!==null?Ye.get(E).__webglFramebuffer:null;Se.bindFramebuffer(36160,$e)}}},this.copyFramebufferToTexture=function(L,K,re=0){const Y=Math.pow(2,-re),ue=Math.floor(K.image.width*Y),Be=Math.floor(K.image.height*Y);Ze.setTexture2D(K,0),W.copyTexSubImage2D(3553,re,0,0,L.x,L.y,ue,Be),Se.unbindTexture()},this.copyTextureToTexture=function(L,K,re,Y=0){const ue=K.image.width,Be=K.image.height,qe=ke.convert(re.format),je=ke.convert(re.type);Ze.setTexture2D(re,0),W.pixelStorei(37440,re.flipY),W.pixelStorei(37441,re.premultiplyAlpha),W.pixelStorei(3317,re.unpackAlignment),K.isDataTexture?W.texSubImage2D(3553,Y,L.x,L.y,ue,Be,qe,je,K.image.data):K.isCompressedTexture?W.compressedTexSubImage2D(3553,Y,L.x,L.y,K.mipmaps[0].width,K.mipmaps[0].height,qe,K.mipmaps[0].data):W.texSubImage2D(3553,Y,L.x,L.y,qe,je,K.image),Y===0&&re.generateMipmaps&&W.generateMipmap(3553),Se.unbindTexture()},this.copyTextureToTexture3D=function(L,K,re,Y,ue=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Be=L.max.x-L.min.x+1,qe=L.max.y-L.min.y+1,je=L.max.z-L.min.z+1,$e=ke.convert(Y.format),it=ke.convert(Y.type);let nt;if(Y.isData3DTexture)Ze.setTexture3D(Y,0),nt=32879;else if(Y.isDataArrayTexture)Ze.setTexture2DArray(Y,0),nt=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}W.pixelStorei(37440,Y.flipY),W.pixelStorei(37441,Y.premultiplyAlpha),W.pixelStorei(3317,Y.unpackAlignment);const Je=W.getParameter(3314),yt=W.getParameter(32878),Jt=W.getParameter(3316),Nn=W.getParameter(3315),fi=W.getParameter(32877),Et=re.isCompressedTexture?re.mipmaps[0]:re.image;W.pixelStorei(3314,Et.width),W.pixelStorei(32878,Et.height),W.pixelStorei(3316,L.min.x),W.pixelStorei(3315,L.min.y),W.pixelStorei(32877,L.min.z),re.isDataTexture||re.isData3DTexture?W.texSubImage3D(nt,ue,K.x,K.y,K.z,Be,qe,je,$e,it,Et.data):re.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),W.compressedTexSubImage3D(nt,ue,K.x,K.y,K.z,Be,qe,je,$e,Et.data)):W.texSubImage3D(nt,ue,K.x,K.y,K.z,Be,qe,je,$e,it,Et),W.pixelStorei(3314,Je),W.pixelStorei(32878,yt),W.pixelStorei(3316,Jt),W.pixelStorei(3315,Nn),W.pixelStorei(32877,fi),ue===0&&Y.generateMipmaps&&W.generateMipmap(nt),Se.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?Ze.setTextureCube(L,0):L.isData3DTexture?Ze.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ze.setTexture2DArray(L,0):Ze.setTexture2D(L,0),Se.unbindTexture()},this.resetState=function(){b=0,N=0,E=null,Se.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}Object.defineProperties(Xc.prototype,{physicallyCorrectLights:{get:function(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights},set:function(u){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!u}}});class mM extends Xc{}mM.prototype.isWebGL1Renderer=!0;let gM=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}};class vM extends mn{constructor(e,n,s,o,l,d,c,p,m){super(e,n,s,o,l,d,c,p,m),this.isVideoTexture=!0,this.minFilter=d!==void 0?d:an,this.magFilter=l!==void 0?l:an,this.generateMipmaps=!1;const g=this;function x(){g.needsUpdate=!0,e.requestVideoFrameCallback(x)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(x)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class _M extends mn{constructor(e,n,s,o,l,d,c,p,m){super(e,n,s,o,l,d,c,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xM{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Up(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=Up();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function Up(){return(typeof performance>"u"?Date:performance).now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);const yM=`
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
    // Light only where the beam is (the thin line, then the two edges sweeping open); the opened
    // area gets a faint phosphor wash, never a full-screen white flash in a dark room.
    float edge = exp(-pow((sy - c.y) * 80.0, 2.0));
    col = col * inside + inside * opening * vec3(0.75, 0.85, 1.0) * (0.1 + 0.9 * edge);
    // Soft phosphor halo around the opening line
    float halo = exp(-pow(max(c.y - sy, 0.0) * 18.0, 2.0)) * smoothstep(sx + 0.05, sx - 0.05, c.x);
    col += (1.0 - inside) * halo * opening * vec3(0.2, 0.25, 0.35) * step(0.001, power);

    return col;
  }
`;function SM(u,e){const n=new tr({uniforms:{u_texture:{value:u},u_combinedTexture:{value:e.texture},u_aspect:{value:1.7777777777777777},u_videoAspect:{value:1.7777777777777777},u_resolution:{value:new at(1920,1080)},u_distortionAmount:{value:.06},u_bloom:{value:.8},u_time:{value:0},u_mouse:{value:new at(0,0)},u_cursor:{value:new at(.5,.5)},u_presence:{value:0},u_speed:{value:0},u_tiltAmount:{value:.05},u_textShift:{value:.004},u_glitch:{value:0},u_power:{value:0},u_videoFade:{value:0}},vertexShader:`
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
      uniform float u_videoAspect;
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

      ${yM}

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

        // Video background: deepest layer, moves against the mouse; cropped to cover the screen
        vec2 cover = vec2(min(1.0, u_aspect / u_videoAspect), min(1.0, u_videoAspect / u_aspect));
        vec2 videoUV = (finalUV - 0.5) * cover * 0.97 + 0.5 + u_mouse * 0.012 + vec2(tear, 0.0);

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
    `,transparent:!0}),s=new fl(2,2);return new Ci(s,n)}const ol=["hi, i'm Sylvixor.","projects below"],hn=[{text:"coming soon!",url:"https://www.youtube.com/watch?v=dQw4w9WgXcQ"}],Op=35,MM=.6,wM=38,ms=60,EM=30,rl=[{label:"syl.os booting",waitForSignal:!1},{label:"tuning signal",waitForSignal:!0},{label:"starting session",waitForSignal:!1}],Pc=26,Bp=.15,TM=.2,CM=.9,Vp=.35,bM=u=>(.55+.9*(Math.sin(u*12.9898)*43758.5453-Math.floor(Math.sin(u*12.9898)*43758.5453)))/wM,AM=u=>{const e=[];let n=0;for(let s=0;s<u.length;s++)e.push(n+=bM(s));return e},LM=rl.map(u=>AM(u.label)),Gp=ol.join(" "),xo="bold 45px 'Courier New', Courier, monospace",yo=60;class RM{texture;buttonRects=hn.map(()=>null);canvas;ctx;lockedAt=null;bootDoneAt=null;phase="boot";lastKey="";textLevel=1;W=1920;H=1080;compact=!1;constructor(){this.canvas=document.createElement("canvas"),this.ctx=this.canvas.getContext("2d"),this.canvas.width=this.W,this.canvas.height=this.H,this.texture=new _M(this.canvas),this.texture.minFilter=Yt,this.texture.magFilter=Yt,this.texture.generateMipmaps=!1}setResolution(e,n,s){if(this.canvas.width===e&&this.canvas.height===n&&this.compact===s)return;this.compact=s,this.canvas.width=e,this.canvas.height=n;const o=e/n,l=s?600:1080;this.W=o>=1?l*o:l,this.H=o>=1?l:l/o,this.ctx.setTransform(e/this.W,0,0,n/this.H,0,0),this.texture.dispose(),this.lastKey=""}update(e,n,s,o,l){l&&this.bootDoneAt===null&&(this.lockedAt=this.bootDoneAt=-1/0);const d=this.bootDoneAt===null?1/0:this.bootDoneAt+Vp;if(this.phase=e>=d?"main":"boot",this.phase==="boot")return this.ctx.clearRect(0,0,this.W,this.H),this.drawBoot(e,n,s),this.texture.needsUpdate=!0,!0;const c=[...this.headLines(),...hn.map(_=>_.text)].join("").length,p=l?c:So(Math.floor((e-d)*Op),0,c),m=p<c||Math.floor(e*2.5)%2===0,g=l?1:So((e-d-c/Op)/CM,0,1),x=`${p}|${m}|${g.toFixed(2)}|${o.map(_=>_.toFixed(2))}`;return x===this.lastKey?!1:(this.lastKey=x,this.ctx.clearRect(0,0,this.W,this.H),this.drawMain(p,m,o,g),this.texture.needsUpdate=!0,!0)}headLines(){return this.compact?ol:(this.ctx.font=xo,this.ctx.measureText(Gp).width<=this.W-2*yo?[Gp]:ol)}setOutlinedText(e){this.ctx.font=e,this.ctx.textBaseline="top";const n=Math.round(255*this.textLevel);this.ctx.fillStyle=`rgb(${n}, ${n}, ${n})`,this.ctx.shadowColor="rgba(0,0,0,0.85)",this.ctx.shadowBlur=6,this.ctx.lineWidth=3,this.ctx.strokeStyle="black"}drawCursor(e,n){const s=this.ctx.measureText("M"),o=parseFloat(this.ctx.font.match(/(\d+)px/)[1]),l=Math.max(3,Math.round(o*.1));this.ctx.fillRect(e+s.width*.1,n+s.actualBoundingBoxDescent-l,s.width*.8,l)}drawOutlined(e,n,s,o=10){this.ctx.strokeText(e,n,s+o),this.ctx.fillText(e,n,s)}drawBoot(e,n,s){if(this.ctx.save(),this.bootDoneAt!==null){const g=So((e-this.bootDoneAt)/Vp,0,1);this.textLevel=1-g,this.ctx.translate(0,-40*g*g)}const o=Math.min(40,Math.floor((this.W-2*ms)/((Pc+6)*.6))),l=Math.round(o*1.45);this.setOutlinedText(`bold ${o}px 'Courier New', Courier, monospace`);const d=this.ctx.measureText("M").width,c=Math.floor(e*2.5)%2===0;let p=null,m=MM;for(let g=0;g<rl.length&&e>=m;g++){const x=rl[g],_=LM[g],M=EM+g*l,C=_.filter(G=>G<=e-m).length,y="> "+x.label.slice(0,C);this.drawOutlined(y,ms,M),p={x:ms+this.ctx.measureText(y).width,y:M,solid:!0};const v=m+_[_.length-1];if(e<v)break;const b=2+x.label.length+1,N=Pc-b-1,E=Math.floor(So((e-v)/Bp,0,1)*N);this.drawOutlined(".".repeat(E),ms+b*d,M),p={x:ms+(b+E)*d,y:M,solid:!0};const A=v+Bp;if(e<A)break;const I=ms+Pc*d;let U=A+.08;if(x.waitForSignal&&(this.lockedAt===null&&s&&e>=A+TM&&(this.lockedAt=e),U=this.lockedAt??1/0),e<U){this.drawOutlined(`[ ${"|/-\\"[Math.floor(e*12)%4]}  ]`,I,M),p=null;break}this.drawOutlined("[ OK ]",I,M),p={x:I+6*d,y:M,solid:!1},g===rl.length-1&&this.bootDoneAt===null&&e>=U+.35&&(this.bootDoneAt=e),m=U+.12}p&&(p.solid||c)&&this.drawCursor(p.x,p.y),this.ctx.restore(),this.textLevel=1}drawMain(e,n,s,o){this.buttonRects=hn.map(()=>null);let l=e,d=null;const c=58,p=6,m=16,g=50,x=20,_=90,M="bold 40px 'Courier New', Courier, monospace";this.setOutlinedText(xo);const C=this.headLines(),y=(C.length-1)*c+_+hn.length*(g+x)-x,v=this.compact?Math.round((this.H-y)/2):30,b=ie=>this.compact?(this.W-this.ctx.measureText(ie).width)/2:yo;let N=0,E=0,A={x:b(C[0]),y:v,font:xo};const I=C.join("").length,U=So(l,0,I);C.forEach((ie,B)=>{const J=v+B*c,j=b(ie),F=ie.slice(0,Math.max(0,l));F&&this.drawOutlined(F,j,J);const D=this.ctx.measureText(F).width;N=Math.max(N,this.ctx.measureText(ie).width),E=Math.max(E,D),l>=0&&l<ie.length&&(d={x:j+D,y:J,font:xo}),F&&(A={x:j+D,y:J,font:xo}),l-=ie.length});const G=v+(C.length-1)*c,T=G+_,k=this.ctx.measureText("M").width,H=G+this.ctx.measureText(C[C.length-1]).actualBoundingBoxDescent,oe=Math.round((H+T-p/2)/2),le=this.compact?N*(U/I):E+k,$=this.compact?(this.W-le)/2:yo;this.ctx.save(),this.ctx.shadowColor="transparent",this.ctx.fillStyle="rgba(255, 255, 255, 0.6)",this.ctx.fillRect($,oe-1,le,2),this.ctx.restore(),this.ctx.font=M;for(let ie=0;ie<hn.length&&l>0;ie++){const B=hn[ie].text.slice(0,l),J=l<hn[ie].text.length;l-=hn[ie].text.length;const j=s[ie],F=this.compact?(this.W-this.ctx.measureText(hn[ie].text).width)/2:yo+15,D=this.ctx.measureText(B).width+m*2,te=T+ie*(g+x);this.ctx.textBaseline="alphabetic";const ce=this.ctx.measureText(hn[ie].text);this.ctx.textBaseline="top";const W=this.ctx.measureText("M").actualBoundingBoxDescent,ve=ce.actualBoundingBoxAscent+ce.actualBoundingBoxDescent,xe=F-m,_e=te-p/2,Se=_e+(g-ve)/2+ce.actualBoundingBoxAscent-W;this.buttonRects[ie]={x:xe,y:_e,w:D,h:g},this.ctx.save(),this.ctx.fillStyle=`rgba(100, 100, 120, ${.2+.8*j})`,this.ctx.beginPath(),this.ctx.roundRect(xe,_e,D,g,6),this.ctx.fill(),this.ctx.strokeStyle="rgba(255, 255, 255, 0.6)",this.ctx.lineWidth=1.5,this.ctx.stroke(),j<.1?(this.ctx.shadowColor="rgba(0,0,0,0.85)",this.ctx.shadowBlur=6,this.ctx.lineWidth=3,this.ctx.strokeStyle="black"):(this.ctx.shadowColor="transparent",this.ctx.shadowBlur=0,this.ctx.lineWidth=0);const Re=255-255*j;this.ctx.fillStyle=`rgb(${Re}, ${Re}, ${Re})`,j<.1&&this.ctx.strokeText(B,F,Se),this.ctx.fillText(B,F,Se),this.ctx.restore(),J&&(d={x:F+this.ctx.measureText(B).width,y:Se,font:M})}d||(d=A),n&&(this.setOutlinedText(d.font),this.drawCursor(d.x,d.y)),this.textLevel=o*o*(3-2*o),this.setOutlinedText("bold 45px 'Courier New', Courier, monospace");const X="syl.os v1.0",ne=this.ctx.measureText(X).width,de=this.compact?(this.W-ne)/2:this.W-ne-yo;this.drawOutlined(X,de,this.H-85,0),this.textLevel=1}}const So=(u,e,n)=>Math.min(Math.max(u,e),n);let Qn=null,yr=null,Sr=!1;const PM=(u,e)=>{const n=u.createOscillator();n.type="sawtooth",n.frequency.value=60;const s=u.createBiquadFilter();s.type="lowpass",s.frequency.value=180;const o=u.createGain();o.gain.value=.02,n.connect(s).connect(o).connect(e),n.start()},al={get enabled(){return Sr},toggle(){return Qn||(Qn=new AudioContext,yr=Qn.createGain(),yr.gain.value=0,yr.connect(Qn.destination),PM(Qn,yr)),Sr=!Sr,Sr&&Qn.resume(),yr.gain.setTargetAtTime(Sr?1:0,Qn.currentTime,.05),Sr},blip(u=880,e=.05,n=.04){if(!Sr||!Qn||!yr)return;const s=Qn.currentTime,o=Qn.createOscillator();o.type="square",o.frequency.setValueAtTime(u,s),o.frequency.exponentialRampToValueAtTime(u/2,s+e);const l=Qn.createGain();l.gain.setValueAtTime(n,s),l.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(l).connect(yr),o.start(s),o.stop(s+e)}};function DM(u,e,n,s){let o=-1;const l=new Array(hn.length).fill(0),d=new Array(hn.length).fill(0),c=new at(0,0),p=c.clone(),m=!s&&window.matchMedia("(hover: hover)").matches;let g=0;const x=u.domElement,_=(E,A)=>{const I=x.getBoundingClientRect(),U=n.uniforms,G=U.u_aspect.value,T=U.u_distortionAmount.value,k=U.u_tiltAmount.value,H=U.u_textShift.value,oe=U.u_mouse.value;let le=((E-I.left)/I.width*2-1)*G,$=(1-(A-I.top)/I.height)*2-1;const X=1+(le*oe.x+$*oe.y)*k;le/=X,$/=X;const ne=1+T*(le*le+$*$),de=le*ne/G*.5+.5-oe.x*H,ie=$*ne*.5+.5-oe.y*H;return{x:de*e.W,y:(1-ie)*e.H}},M=(E,A)=>{const{x:I,y:U}=_(E,A);return e.buttonRects.findIndex(G=>G!==null&&I>=G.x&&I<=G.x+G.w&&U>=G.y&&U<=G.y+G.h)},C=E=>{s||(n.uniforms.u_glitch.value=Math.max(n.uniforms.u_glitch.value,E))},y=E=>{const A=M(E.clientX,E.clientY);A<0||(E.preventDefault(),C(1),al.blip(440,.12,.06),window.open(hn[A].url,"_blank","noopener,noreferrer"))},v=E=>{c.set(E.clientX/window.innerWidth*2-1,1-E.clientY/window.innerHeight*2);const A=x.getBoundingClientRect();n.uniforms.u_cursor.value.set((E.clientX-A.left)/A.width,1-(E.clientY-A.top)/A.height),g=m?1:0;const I=M(E.clientX,E.clientY);I!==o&&(o=I,d.forEach((U,G)=>d[G]=G===I?1:0),x.style.cursor=I>=0?"pointer":"default",I>=0&&(C(.5),al.blip()))},b=()=>{g=0,c.set(0,0)};return x.addEventListener("click",y),window.addEventListener("mousemove",v),document.addEventListener("mouseleave",b),window.addEventListener("blur",b),{cleanup:()=>{x.removeEventListener("click",y),window.removeEventListener("mousemove",v),document.removeEventListener("mouseleave",b),window.removeEventListener("blur",b)},update:()=>{for(let I=0;I<hn.length;I++)l[I]+=(d[I]-l[I])*.1,Math.abs(l[I]-d[I])<.01&&(l[I]=d[I]);const E=n.uniforms;m&&E.u_mouse.value.lerp(c,.05),E.u_glitch.value*=.9,E.u_presence.value+=(g-E.u_presence.value)*.08;const A=m?Math.min(c.distanceTo(p)*12,1):0;return E.u_speed.value+=(A-E.u_speed.value)*(A>E.u_speed.value?.3:.05),p.copy(c),l}}}const IM=768,NM=.04,FM=9/21,Wp=16/9,Oc=()=>window.innerWidth<IM,Bc=()=>{const u=Math.min(window.innerWidth,window.innerHeight)*NM*2,e=window.innerWidth-u,n=window.innerHeight-u,s=Oc()?Math.min(Math.max(e/n,FM),Wp):Wp,o=Math.min(e,n*s);return{width:o,height:o/s}},Hp=u=>{const{width:e,height:n}=Bc();u.style.position="absolute",u.style.left="50%",u.style.top="50%",u.style.transform="translate(-50%, -50%)",u.style.width=`${e}px`,u.style.height=`${n}px`},Xp=()=>{const u=window.devicePixelRatio||1,e=u>=2.5?2:Math.max(1,Math.floor(u));return u/e},kM=6,zM=()=>{const u=nl.useRef(null),[e,n]=nl.useState(!1);return nl.useEffect(()=>{if(!u.current)return;const s=u.current,o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=new Xc({antialias:!0,alpha:!0}),{width:d,height:c}=Bc();l.setPixelRatio(Xp()),l.setSize(d,c),s.appendChild(l.domElement);const p=document.createElement("video"),m=()=>{p.getAttribute("src")||(p.src="/BG.mp4")};p.autoplay=!0,p.loop=!0,p.muted=!0,p.playsInline=!0,p.crossOrigin="anonymous",p.preload="auto";const g=()=>{p.play().catch(H=>console.warn("Video playback failed:",H))};let x=!1;p.oncanplaythrough=()=>{x=!0,g()},p.onerror=()=>console.warn("Background video failed to load"),p.onloadedmetadata=()=>{p.videoHeight&&(N.uniforms.u_videoAspect.value=p.videoWidth/p.videoHeight)};const _=()=>x?1:!p.duration||!p.buffered.length?0:p.buffered.end(p.buffered.length-1)/p.duration,M=new vM(p);M.minFilter=an,M.magFilter=an,M.generateMipmaps=!1;const C=new gM,y=new mm(-1,1,1,-1,0,1),v=new RM,b=SM(M,v),N=b.material,E=()=>{const H=l.getDrawingBufferSize(N.uniforms.u_resolution.value);N.uniforms.u_aspect.value=H.x/H.y,v.setResolution(H.x,H.y,Oc()),Oc()||m()};E(),C.add(b);const A=DM(l,v,N,o);Hp(l.domElement);const I=()=>{const{width:H,height:oe}=Bc();l.setPixelRatio(Xp()),l.setSize(H,oe),E(),Hp(l.domElement)};window.addEventListener("resize",I);const U=new xM;let G=0,T=v.phase;const k=()=>{const H=U.getElapsedTime(),oe=N.uniforms;oe.u_time.value=H;const le=v.compact;oe.u_power.value=o?1:Math.min(H/.5,1);const $=!le&&x&&v.lockedAt!==null?1:0;oe.u_videoFade.value=o?$:oe.u_videoFade.value+($-oe.u_videoFade.value)*.05,le&&!p.paused&&oe.u_videoFade.value<.01&&p.pause(),!le&&x&&p.paused&&g();const X=A.update(),ne=le||x||H>kM;v.update(H,ne?1:_(),ne,X,o),v.phase!==T&&(T=v.phase,o||(oe.u_glitch.value=.4),al.blip(220,.25,.06)),l.render(C,y),G=requestAnimationFrame(k)};return k(),()=>{cancelAnimationFrame(G),window.removeEventListener("resize",I),s.removeChild(l.domElement),p.pause(),p.removeAttribute("src"),p.load(),M.dispose(),v.texture.dispose(),N.dispose(),b.geometry.dispose(),l.dispose(),A.cleanup()}},[]),Gn.jsxs(Gn.Fragment,{children:[Gn.jsx("div",{ref:u}),Gn.jsxs("button",{className:"sound-toggle",onClick:()=>n(al.toggle()),"aria-pressed":e,children:["[ sound: ",e?"on":"off"," ]"]})]})},UM=()=>Gn.jsxs(Gn.Fragment,{children:[Gn.jsx("h1",{className:"sr-only",children:ol.join(" ")}),Gn.jsx("nav",{className:"sr-links","aria-label":"Projects",children:hn.map(u=>Gn.jsx("a",{href:u.url,target:"_blank",rel:"noopener noreferrer",children:u.text},u.url))}),Gn.jsx(zM,{})]}),jp=document.getElementById("root");jp&&f0.createRoot(jp).render(Gn.jsx(r0.StrictMode,{children:Gn.jsx(UM,{})}));
