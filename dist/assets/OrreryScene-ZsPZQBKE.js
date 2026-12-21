import{c as e,d as t,o as n,t as r}from"./index-Cf0iu0_d.js";import{A as i,B as a,D as o,E as s,F as c,H as l,I as u,J as d,K as f,L as p,P as m,Q as h,R as g,S as _,T as v,U as y,V as b,X as x,Y as S,at as C,et as w,i as T,it as E,j as D,k as O,lt as k,nt as ee,ot as A,q as te,rt as j,st as M,tt as ne,w as N,x as re}from"./SunMaterial-Ba_gU0DW.js";import{n as ie,r as ae,t as oe}from"./sun-EUEivy8T.js";function P(){return P=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},P.apply(null,arguments)}var F=parseInt(`187`.replace(/\D+/g,``)),I=F>=125?`uv1`:`uv2`,se=Object.defineProperty,ce=(e,t,n)=>t in e?se(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,le=(e,t,n)=>(ce(e,typeof t==`symbol`?t:t+``,n),n),ue=class{constructor(){le(this,`_listeners`)}addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},de=Object.defineProperty,fe=(e,t,n)=>t in e?de(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,L=(e,t,n)=>(fe(e,typeof t==`symbol`?t:t+``,n),n),pe=new x,me=new d,he=Math.cos(Math.PI/180*70),ge=(e,t)=>(e%t+t)%t,_e=class extends ue{constructor(e,t){super(),L(this,`object`),L(this,`domElement`),L(this,`enabled`,!0),L(this,`target`,new A),L(this,`minDistance`,0),L(this,`maxDistance`,1/0),L(this,`minZoom`,0),L(this,`maxZoom`,1/0),L(this,`minPolarAngle`,0),L(this,`maxPolarAngle`,Math.PI),L(this,`minAzimuthAngle`,-1/0),L(this,`maxAzimuthAngle`,1/0),L(this,`enableDamping`,!1),L(this,`dampingFactor`,.05),L(this,`enableZoom`,!0),L(this,`zoomSpeed`,1),L(this,`enableRotate`,!0),L(this,`rotateSpeed`,1),L(this,`enablePan`,!0),L(this,`panSpeed`,1),L(this,`screenSpacePanning`,!0),L(this,`keyPanSpeed`,7),L(this,`zoomToCursor`,!1),L(this,`autoRotate`,!1),L(this,`autoRotateSpeed`,2),L(this,`reverseOrbit`,!1),L(this,`reverseHorizontalOrbit`,!1),L(this,`reverseVerticalOrbit`,!1),L(this,`keys`,{LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`}),L(this,`mouseButtons`,{LEFT:a.ROTATE,MIDDLE:a.DOLLY,RIGHT:a.PAN}),L(this,`touches`,{ONE:j.ROTATE,TWO:j.DOLLY_PAN}),L(this,`target0`),L(this,`position0`),L(this,`zoom0`),L(this,`_domElementKeyEvents`,null),L(this,`getPolarAngle`),L(this,`getAzimuthalAngle`),L(this,`setPolarAngle`),L(this,`setAzimuthalAngle`),L(this,`getDistance`),L(this,`getZoomScale`),L(this,`listenToKeyEvents`),L(this,`stopListenToKeyEvents`),L(this,`saveState`),L(this,`reset`),L(this,`update`),L(this,`connect`),L(this,`dispose`),L(this,`dollyIn`),L(this,`dollyOut`),L(this,`getScale`),L(this,`setScale`),this.object=e,this.domElement=t,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>u.phi,this.getAzimuthalAngle=()=>u.theta,this.setPolarAngle=e=>{let t=ge(e,2*Math.PI),r=u.phi;r<0&&(r+=2*Math.PI),t<0&&(t+=2*Math.PI);let i=Math.abs(t-r);2*Math.PI-i<i&&(t<r?t+=2*Math.PI:r+=2*Math.PI),d.phi=t-r,n.update()},this.setAzimuthalAngle=e=>{let t=ge(e,2*Math.PI),r=u.theta;r<0&&(r+=2*Math.PI),t<0&&(t+=2*Math.PI);let i=Math.abs(t-r);2*Math.PI-i<i&&(t<r?t+=2*Math.PI:r+=2*Math.PI),d.theta=t-r,n.update()},this.getDistance=()=>n.object.position.distanceTo(n.target),this.listenToKeyEvents=e=>{e.addEventListener(`keydown`,Z),this._domElementKeyEvents=e},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener(`keydown`,Z),this._domElementKeyEvents=null},this.saveState=()=>{n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=()=>{n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(r),n.update(),c=s.NONE},this.update=(()=>{let t=new A,i=new A(0,1,0),a=new S().setFromUnitVectors(e.up,i),o=a.clone().invert(),h=new A,g=new S,_=2*Math.PI;return function(){let v=n.object.position;a.setFromUnitVectors(e.up,i),o.copy(a).invert(),t.copy(v).sub(n.target),t.applyQuaternion(a),u.setFromVector3(t),n.autoRotate&&c===s.NONE&&re(ne()),n.enableDamping?(u.theta+=d.theta*n.dampingFactor,u.phi+=d.phi*n.dampingFactor):(u.theta+=d.theta,u.phi+=d.phi);let y=n.minAzimuthAngle,b=n.maxAzimuthAngle;isFinite(y)&&isFinite(b)&&(y<-Math.PI?y+=_:y>Math.PI&&(y-=_),b<-Math.PI?b+=_:b>Math.PI&&(b-=_),y<=b?u.theta=Math.max(y,Math.min(b,u.theta)):u.theta=u.theta>(y+b)/2?Math.max(y,u.theta):Math.min(b,u.theta)),u.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,u.phi)),u.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(m,n.dampingFactor):n.target.add(m),n.zoomToCursor&&O||n.object.isOrthographicCamera?u.radius=le(u.radius):u.radius=le(u.radius*p),t.setFromSpherical(u),t.applyQuaternion(o),v.copy(n.target).add(t),n.object.matrixAutoUpdate||n.object.updateMatrix(),n.object.lookAt(n.target),n.enableDamping===!0?(d.theta*=1-n.dampingFactor,d.phi*=1-n.dampingFactor,m.multiplyScalar(1-n.dampingFactor)):(d.set(0,0,0),m.set(0,0,0));let x=!1;if(n.zoomToCursor&&O){let r=null;if(n.object instanceof te&&n.object.isPerspectiveCamera){let e=t.length();r=le(e*p);let i=e-r;n.object.position.addScaledVector(E,i),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let e=new A(D.x,D.y,0);e.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/p)),n.object.updateProjectionMatrix(),x=!0;let i=new A(D.x,D.y,0);i.unproject(n.object),n.object.position.sub(i).add(e),n.object.updateMatrixWorld(),r=t.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),n.zoomToCursor=!1;r!==null&&(n.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(r).add(n.object.position):(pe.origin.copy(n.object.position),pe.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(pe.direction))<he?e.lookAt(n.target):(me.setFromNormalAndCoplanarPoint(n.object.up,n.target),pe.intersectPlane(me,n.target))))}else n.object instanceof f&&n.object.isOrthographicCamera&&(x=p!==1,x&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/p)),n.object.updateProjectionMatrix()));return p=1,O=!1,x||h.distanceToSquared(n.object.position)>l||8*(1-g.dot(n.object.quaternion))>l?(n.dispatchEvent(r),h.copy(n.object.position),g.copy(n.object.quaternion),x=!1,!0):!1}})(),this.connect=e=>{n.domElement=e,n.domElement.style.touchAction=`none`,n.domElement.addEventListener(`contextmenu`,De),n.domElement.addEventListener(`pointerdown`,we),n.domElement.addEventListener(`pointercancel`,q),n.domElement.addEventListener(`wheel`,X)},this.dispose=()=>{var e,t,r,i,a,o;n.domElement&&(n.domElement.style.touchAction=`auto`),(e=n.domElement)==null||e.removeEventListener(`contextmenu`,De),(t=n.domElement)==null||t.removeEventListener(`pointerdown`,we),(r=n.domElement)==null||r.removeEventListener(`pointercancel`,q),(i=n.domElement)==null||i.removeEventListener(`wheel`,X),(a=n.domElement)==null||a.ownerDocument.removeEventListener(`pointermove`,K),(o=n.domElement)==null||o.ownerDocument.removeEventListener(`pointerup`,q),n._domElementKeyEvents!==null&&n._domElementKeyEvents.removeEventListener(`keydown`,Z)};let n=this,r={type:`change`},i={type:`start`},o={type:`end`},s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},c=s.NONE,l=1e-6,u=new ee,d=new ee,p=1,m=new A,h=new C,g=new C,_=new C,v=new C,y=new C,b=new C,x=new C,w=new C,T=new C,E=new A,D=new C,O=!1,k=[],M={};function ne(){return 2*Math.PI/60/60*n.autoRotateSpeed}function N(){return .95**n.zoomSpeed}function re(e){n.reverseOrbit||n.reverseHorizontalOrbit?d.theta+=e:d.theta-=e}function ie(e){n.reverseOrbit||n.reverseVerticalOrbit?d.phi+=e:d.phi-=e}let ae=(()=>{let e=new A;return function(t,n){e.setFromMatrixColumn(n,0),e.multiplyScalar(-t),m.add(e)}})(),oe=(()=>{let e=new A;return function(t,r){n.screenSpacePanning===!0?e.setFromMatrixColumn(r,1):(e.setFromMatrixColumn(r,0),e.crossVectors(n.object.up,e)),e.multiplyScalar(t),m.add(e)}})(),P=(()=>{let e=new A;return function(t,r){let i=n.domElement;if(i&&n.object instanceof te&&n.object.isPerspectiveCamera){let a=n.object.position;e.copy(a).sub(n.target);let o=e.length();o*=Math.tan(n.object.fov/2*Math.PI/180),ae(2*t*o/i.clientHeight,n.object.matrix),oe(2*r*o/i.clientHeight,n.object.matrix)}else i&&n.object instanceof f&&n.object.isOrthographicCamera?(ae(t*(n.object.right-n.object.left)/n.object.zoom/i.clientWidth,n.object.matrix),oe(r*(n.object.top-n.object.bottom)/n.object.zoom/i.clientHeight,n.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),n.enablePan=!1)}})();function F(e){n.object instanceof te&&n.object.isPerspectiveCamera||n.object instanceof f&&n.object.isOrthographicCamera?p=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),n.enableZoom=!1)}function I(e){F(p/e)}function se(e){F(p*e)}function ce(e){if(!n.zoomToCursor||!n.domElement)return;O=!0;let t=n.domElement.getBoundingClientRect(),r=e.clientX-t.left,i=e.clientY-t.top,a=t.width,o=t.height;D.x=r/a*2-1,D.y=-(i/o)*2+1,E.set(D.x,D.y,1).unproject(n.object).sub(n.object.position).normalize()}function le(e){return Math.max(n.minDistance,Math.min(n.maxDistance,e))}function ue(e){h.set(e.clientX,e.clientY)}function de(e){ce(e),x.set(e.clientX,e.clientY)}function fe(e){v.set(e.clientX,e.clientY)}function _e(e){g.set(e.clientX,e.clientY),_.subVectors(g,h).multiplyScalar(n.rotateSpeed);let t=n.domElement;t&&(re(2*Math.PI*_.x/t.clientHeight),ie(2*Math.PI*_.y/t.clientHeight)),h.copy(g),n.update()}function ve(e){w.set(e.clientX,e.clientY),T.subVectors(w,x),T.y>0?I(N()):T.y<0&&se(N()),x.copy(w),n.update()}function R(e){y.set(e.clientX,e.clientY),b.subVectors(y,v).multiplyScalar(n.panSpeed),P(b.x,b.y),v.copy(y),n.update()}function ye(e){ce(e),e.deltaY<0?se(N()):e.deltaY>0&&I(N()),n.update()}function be(e){let t=!1;switch(e.code){case n.keys.UP:P(0,n.keyPanSpeed),t=!0;break;case n.keys.BOTTOM:P(0,-n.keyPanSpeed),t=!0;break;case n.keys.LEFT:P(n.keyPanSpeed,0),t=!0;break;case n.keys.RIGHT:P(-n.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),n.update())}function z(){if(k.length==1)h.set(k[0].pageX,k[0].pageY);else{let e=.5*(k[0].pageX+k[1].pageX),t=.5*(k[0].pageY+k[1].pageY);h.set(e,t)}}function B(){if(k.length==1)v.set(k[0].pageX,k[0].pageY);else{let e=.5*(k[0].pageX+k[1].pageX),t=.5*(k[0].pageY+k[1].pageY);v.set(e,t)}}function xe(){let e=k[0].pageX-k[1].pageX,t=k[0].pageY-k[1].pageY,n=Math.sqrt(e*e+t*t);x.set(0,n)}function Se(){n.enableZoom&&xe(),n.enablePan&&B()}function V(){n.enableZoom&&xe(),n.enableRotate&&z()}function H(e){if(k.length==1)g.set(e.pageX,e.pageY);else{let t=Ae(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);g.set(n,r)}_.subVectors(g,h).multiplyScalar(n.rotateSpeed);let t=n.domElement;t&&(re(2*Math.PI*_.x/t.clientHeight),ie(2*Math.PI*_.y/t.clientHeight)),h.copy(g)}function U(e){if(k.length==1)y.set(e.pageX,e.pageY);else{let t=Ae(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);y.set(n,r)}b.subVectors(y,v).multiplyScalar(n.panSpeed),P(b.x,b.y),v.copy(y)}function W(e){let t=Ae(e),r=e.pageX-t.x,i=e.pageY-t.y,a=Math.sqrt(r*r+i*i);w.set(0,a),T.set(0,(w.y/x.y)**+n.zoomSpeed),I(T.y),x.copy(w)}function Ce(e){n.enableZoom&&W(e),n.enablePan&&U(e)}function G(e){n.enableZoom&&W(e),n.enableRotate&&H(e)}function we(e){var t,r;n.enabled!==!1&&(k.length===0&&((t=n.domElement)==null||t.ownerDocument.addEventListener(`pointermove`,K),(r=n.domElement)==null||r.ownerDocument.addEventListener(`pointerup`,q)),Oe(e),e.pointerType===`touch`?Te(e):J(e))}function K(e){n.enabled!==!1&&(e.pointerType===`touch`?Ee(e):Y(e))}function q(e){var t,r,i;Q(e),k.length===0&&((t=n.domElement)==null||t.releasePointerCapture(e.pointerId),(r=n.domElement)==null||r.ownerDocument.removeEventListener(`pointermove`,K),(i=n.domElement)==null||i.ownerDocument.removeEventListener(`pointerup`,q)),n.dispatchEvent(o),c=s.NONE}function J(e){let t;switch(e.button){case 0:t=n.mouseButtons.LEFT;break;case 1:t=n.mouseButtons.MIDDLE;break;case 2:t=n.mouseButtons.RIGHT;break;default:t=-1}switch(t){case a.DOLLY:if(n.enableZoom===!1)return;de(e),c=s.DOLLY;break;case a.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(n.enablePan===!1)return;fe(e),c=s.PAN}else{if(n.enableRotate===!1)return;ue(e),c=s.ROTATE}break;case a.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(n.enableRotate===!1)return;ue(e),c=s.ROTATE}else{if(n.enablePan===!1)return;fe(e),c=s.PAN}break;default:c=s.NONE}c!==s.NONE&&n.dispatchEvent(i)}function Y(e){if(n.enabled!==!1)switch(c){case s.ROTATE:if(n.enableRotate===!1)return;_e(e);break;case s.DOLLY:if(n.enableZoom===!1)return;ve(e);break;case s.PAN:if(n.enablePan===!1)return;R(e)}}function X(e){n.enabled===!1||n.enableZoom===!1||c!==s.NONE&&c!==s.ROTATE||(e.preventDefault(),n.dispatchEvent(i),ye(e),n.dispatchEvent(o))}function Z(e){n.enabled!==!1&&n.enablePan!==!1&&be(e)}function Te(e){switch(ke(e),k.length){case 1:switch(n.touches.ONE){case j.ROTATE:if(n.enableRotate===!1)return;z(),c=s.TOUCH_ROTATE;break;case j.PAN:if(n.enablePan===!1)return;B(),c=s.TOUCH_PAN;break;default:c=s.NONE}break;case 2:switch(n.touches.TWO){case j.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Se(),c=s.TOUCH_DOLLY_PAN;break;case j.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;V(),c=s.TOUCH_DOLLY_ROTATE;break;default:c=s.NONE}break;default:c=s.NONE}c!==s.NONE&&n.dispatchEvent(i)}function Ee(e){switch(ke(e),c){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;H(e),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;U(e),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ce(e),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;G(e),n.update();break;default:c=s.NONE}}function De(e){n.enabled!==!1&&e.preventDefault()}function Oe(e){k.push(e)}function Q(e){delete M[e.pointerId];for(let t=0;t<k.length;t++)if(k[t].pointerId==e.pointerId){k.splice(t,1);return}}function ke(e){let t=M[e.pointerId];t===void 0&&(t=new C,M[e.pointerId]=t),t.set(e.pageX,e.pageY)}function Ae(e){let t=e.pointerId===k[0].pointerId?k[1]:k[0];return M[t.pointerId]}this.dollyIn=(e=N())=>{se(e),n.update()},this.dollyOut=(e=N())=>{I(e),n.update()},this.getScale=()=>p,this.setScale=e=>{F(e),n.update()},this.getZoomScale=()=>N(),t!==void 0&&this.connect(t),this.update()}},ve=new o,R=new A,ye=class extends m{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new D([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new D([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new c(t,6,1);return this.setAttribute(`instanceStart`,new u(n,3,0)),this.setAttribute(`instanceEnd`,new u(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new c(n,t*2,1);return this.setAttribute(`instanceColorStart`,new u(r,t,0)),this.setAttribute(`instanceColorEnd`,new u(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new k(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new o);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ve.setFromBufferAttribute(t),this.boundingBox.union(ve))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ne),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)R.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(R)),R.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(R));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},be=class extends ye{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},z=class extends w{constructor(e){super({type:`LineMaterial`,uniforms:E.clone(E.merge([s.common,s.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new C(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${F>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},B=new M,xe=new A,Se=new A,V=new M,H=new M,U=new M,W=new A,Ce=new l,G=new p,we=new A,K=new o,q=new ne,J=new M,Y,X;function Z(e,t,n){return J.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),J.multiplyScalar(1/J.w),J.x=X/n.width,J.y=X/n.height,J.applyMatrix4(e.projectionMatrixInverse),J.multiplyScalar(1/J.w),Math.abs(Math.max(J.x,J.y))}function Te(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){G.start.fromBufferAttribute(i,r),G.end.fromBufferAttribute(a,r),G.applyMatrix4(n);let o=new A,s=new A;Y.distanceSqToSegment(G.start,G.end,s,o),s.distanceTo(o)<X*.5&&t.push({point:s,pointOnLine:o,distance:Y.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,[I]:null})}}function Ee(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;Y.at(1,U),U.w=1,U.applyMatrix4(t.matrixWorldInverse),U.applyMatrix4(r),U.multiplyScalar(1/U.w),U.x*=i.x/2,U.y*=i.y/2,U.z=0,W.copy(U),Ce.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(V.fromBufferAttribute(s,t),H.fromBufferAttribute(c,t),V.w=1,H.w=1,V.applyMatrix4(Ce),H.applyMatrix4(Ce),V.z>u&&H.z>u)continue;if(V.z>u){let e=V.z-H.z,t=(V.z-u)/e;V.lerp(H,t)}else if(H.z>u){let e=H.z-V.z,t=(H.z-u)/e;H.lerp(V,t)}V.applyMatrix4(r),H.applyMatrix4(r),V.multiplyScalar(1/V.w),H.multiplyScalar(1/H.w),V.x*=i.x/2,V.y*=i.y/2,H.x*=i.x/2,H.y*=i.y/2,G.start.copy(V),G.start.z=0,G.end.copy(H),G.end.z=0;let o=G.closestPointToPointParameter(W,!0);G.at(o,we);let l=b.lerp(V.z,H.z,o),d=l>=-1&&l<=1,f=W.distanceTo(we)<X*.5;if(d&&f){G.start.fromBufferAttribute(s,t),G.end.fromBufferAttribute(c,t),G.start.applyMatrix4(a),G.end.applyMatrix4(a);let r=new A,i=new A;Y.distanceSqToSegment(G.start,G.end,i,r),n.push({point:i,pointOnLine:r,distance:Y.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[I]:null})}}}var De=class extends y{constructor(e=new ye,t=new z({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)xe.fromBufferAttribute(t,e),Se.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+xe.distanceTo(Se);let i=new c(r,2,1);return e.setAttribute(`instanceDistanceStart`,new u(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new u(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;Y=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;X=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),q.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?X*.5:Z(r,Math.max(r.near,q.distanceToPoint(Y.origin)),s.resolution),q.radius+=c,Y.intersectsSphere(q)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),K.copy(o.boundingBox).applyMatrix4(a);let l;l=n?X*.5:Z(r,Math.max(r.near,K.distanceToPoint(Y.origin)),s.resolution),K.expandByScalar(l),Y.intersectsBox(K)!==!1&&(n?Te(this,t):Ee(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(B),this.material.uniforms.resolution.value.set(B.z,B.w))}},Oe=class extends De{constructor(e=new be,t=new z({color:Math.random()*0xffffff})){super(e,t),this.isLine2=!0,this.type=`Line2`}},Q=t(e()),ke=Q.forwardRef(function({points:e,color:t=0xffffff,vertexColors:n,linewidth:r,lineWidth:a,segments:o,dashed:s,...c},l){var u;let d=v(e=>e.size),f=Q.useMemo(()=>o?new De:new Oe,[o]),[p]=Q.useState(()=>new z),m=(n==null||(u=n[0])==null?void 0:u.length)===4?4:3,h=Q.useMemo(()=>{let r=o?new ye:new be,a=e.map(e=>{let t=Array.isArray(e);return e instanceof A||e instanceof M?[e.x,e.y,e.z]:e instanceof C?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(r.setPositions(a.flat()),n){t=0xffffff;let e=n.map(e=>e instanceof i?e.toArray():e);r.setColors(e.flat(),m)}return r},[e,o,n,m]);return Q.useLayoutEffect(()=>{f.computeLineDistances()},[e,f]),Q.useLayoutEffect(()=>{s?p.defines.USE_DASH=``:delete p.defines.USE_DASH,p.needsUpdate=!0},[s,p]),Q.useEffect(()=>()=>{h.dispose(),p.dispose()},[h]),Q.createElement(`primitive`,P({object:f,ref:l},c),Q.createElement(`primitive`,{object:h,attach:`geometry`}),Q.createElement(`primitive`,P({object:p,attach:`material`,color:t,vertexColors:!!n,resolution:[d.width,d.height],linewidth:r??a??1,dashed:s,transparent:m===4},c)))}),Ae=parseInt(`187`.replace(/\D+/g,``)),je=Q.forwardRef(({makeDefault:e,camera:t,regress:n,domElement:r,enableDamping:i=!0,keyEvents:a=!1,onChange:o,onStart:s,onEnd:c,...l},u)=>{let d=v(e=>e.invalidate),f=v(e=>e.camera),p=v(e=>e.gl),m=v(e=>e.events),h=v(e=>e.setEvents),g=v(e=>e.set),_=v(e=>e.get),y=v(e=>e.performance),b=t||f,x=r||m.connected||p.domElement,S=Q.useMemo(()=>new _e(b),[b]);return N(()=>{S.enabled&&S.update()},-1),Q.useEffect(()=>(a&&S.connect(a===!0?x:a),S.connect(x),()=>void S.dispose()),[a,x,n,S,d]),Q.useEffect(()=>{let e=e=>{d(),n&&y.regress(),o&&o(e)},t=e=>{s&&s(e)},r=e=>{c&&c(e)};return S.addEventListener(`change`,e),S.addEventListener(`start`,t),S.addEventListener(`end`,r),()=>{S.removeEventListener(`start`,t),S.removeEventListener(`end`,r),S.removeEventListener(`change`,e)}},[o,s,c,S,d,h]),Q.useEffect(()=>{if(e){let e=_().controls;return g({controls:S}),()=>g({controls:e})}},[e,S]),Q.createElement(`primitive`,P({ref:u,object:S,enableDamping:i},l))}),Me=class extends w{constructor(){super({uniforms:{time:{value:0},fade:{value:1}},vertexShader:`
      uniform float time;
      attribute float size;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 0.5);
        gl_PointSize = size * (30.0 / -mvPosition.z) * (3.0 + sin(time + 100.0));
        gl_Position = projectionMatrix * mvPosition;
      }`,fragmentShader:`
      uniform sampler2D pointTexture;
      uniform float fade;
      varying vec3 vColor;
      void main() {
        float opacity = 1.0;
        if (fade == 1.0) {
          float d = distance(gl_PointCoord, vec2(0.5, 0.5));
          opacity = 1.0 / (1.0 + exp(16.0 * (d - 0.25)));
        }
        gl_FragColor = vec4(vColor, opacity);

        #include <tonemapping_fragment>
	      #include <${Ae>=154?`colorspace_fragment`:`encodings_fragment`}>
      }`})}},Ne=e=>new A().setFromSpherical(new ee(e,Math.acos(1-Math.random()*2),Math.random()*2*Math.PI)),Pe=Q.forwardRef(({radius:e=100,depth:t=50,count:n=5e3,saturation:r=0,factor:a=4,fade:o=!1,speed:s=1},c)=>{let l=Q.useRef(null),[u,d,f]=Q.useMemo(()=>{let o=[],s=[],c=Array.from({length:n},()=>(.5+.5*Math.random())*a),l=new i,u=e+t,d=t/n;for(let e=0;e<n;e++)u-=d*Math.random(),o.push(...Ne(u).toArray()),l.setHSL(e/n,r,.9),s.push(l.r,l.g,l.b);return[new Float32Array(o),new Float32Array(s),new Float32Array(c)]},[n,t,a,e,r]);N(e=>l.current&&(l.current.uniforms.time.value=e.clock.elapsedTime*s));let[p]=Q.useState(()=>new Me);return Q.createElement(`points`,{ref:c},Q.createElement(`bufferGeometry`,null,Q.createElement(`bufferAttribute`,{attach:`attributes-position`,args:[u,3]}),Q.createElement(`bufferAttribute`,{attach:`attributes-color`,args:[d,3]}),Q.createElement(`bufferAttribute`,{attach:`attributes-size`,args:[f,1]})),Q.createElement(`primitive`,{ref:l,object:p,attach:`material`,blending:2,"uniforms-fade-value":o,depthWrite:!1,transparent:!0,vertexColors:!0}))}),$=n();function Fe({text:e,position:t,highlight:n=!1,height:r=2.6}){let{texture:i,aspect:a}=(0,Q.useMemo)(()=>{let t=`600 56px ui-sans-serif, system-ui, sans-serif`,r=document.createElement(`canvas`),i=r.getContext(`2d`);i.font=t;let a=Math.ceil(i.measureText(e).width+64);r.width=a,r.height=96,i.font=t,i.fillStyle=n?`rgba(245,243,231,0.95)`:`rgba(5,6,15,0.7)`,i.beginPath(),i.roundRect(0,0,a,96,24),i.fill(),i.fillStyle=n?`#05060f`:`#f5f3e7`,i.textBaseline=`middle`,i.fillText(e,32,52);let o=new O(r);return o.colorSpace=h,o.minFilter=g,{texture:o,aspect:a/96}},[e,n]);return(0,Q.useEffect)(()=>()=>i.dispose(),[i]),(0,$.jsx)(`sprite`,{position:t,scale:[r*a,r,1],renderOrder:10,children:(0,$.jsx)(`spriteMaterial`,{map:i,transparent:!0,depthTest:!1,depthWrite:!1})})}var Ie=e=>({..._(e),compute(e,t){let n=t.gl.domElement.getBoundingClientRect();t.pointer.set((e.clientX-n.left)/n.width*2-1,-((e.clientY-n.top)/n.height)*2+1),t.raycaster.setFromCamera(t.pointer,t.camera)}}),Le=e=>4.5+10*Math.sqrt(e),Re=e=>.35+.4*Math.sqrt(e/6371);function ze({radius:e,highlight:t}){let n=(0,Q.useMemo)(()=>Array.from({length:129},(t,n)=>{let r=n/128*Math.PI*2;return[Math.cos(r)*e,0,Math.sin(r)*e]}),[e]);return(0,$.jsx)(ke,{points:n,color:t?`#ffffff`:`#3b4377`,lineWidth:t?1.6:1,transparent:!0,opacity:t?.9:.6})}function Be({planet:e,index:t,speed:n,selected:r,onSelect:i,showLabels:a}){let o=(0,Q.useRef)(null),s=(0,Q.useRef)(null),c=(0,Q.useRef)(t*1.7),l=Le(e.au),u=Re(e.radiusKm),d=u*(e.rings?2.4:1.6),f=r===e.id,p=ie[e.id],m=(0,Q.useMemo)(()=>ae(e.id,2),[e]);return(0,Q.useEffect)(()=>()=>m.dispose(),[m]),N((t,r)=>{c.current+=r*n/e.periodDays*Math.PI*2,o.current?.position.set(Math.cos(c.current)*l,0,-Math.sin(c.current)*l),s.current&&(s.current.rotation.y+=r*p.speed*1.2)}),(0,$.jsxs)(`group`,{ref:o,children:[(0,$.jsx)(`group`,{rotation:[0,0,p.tilt*Math.PI/180],children:(0,$.jsx)(`group`,{ref:s,children:(0,$.jsxs)(`mesh`,{scale:u,onClick:t=>{t.stopPropagation(),i(f?null:e.id)},onPointerOver:()=>document.body.style.cursor=`pointer`,onPointerOut:()=>document.body.style.cursor=``,children:[(0,$.jsx)(`primitive`,{object:m,attach:`geometry`}),(0,$.jsx)(`meshStandardMaterial`,{vertexColors:!0,flatShading:!0,roughness:.85,emissive:e.color,emissiveIntensity:f?.35:.06})]})})}),f&&(0,$.jsxs)(`mesh`,{rotation:[-Math.PI/2,0,0],children:[(0,$.jsx)(`ringGeometry`,{args:[d+.3,d+.45,48]}),(0,$.jsx)(`meshBasicMaterial`,{color:`#ffffff`,side:2})]}),(a||f)&&(0,$.jsx)(Fe,{text:e.name,position:[0,u+1.9,0],highlight:f})]})}function Ve(){let e=(0,Q.useMemo)(()=>oe(2),[]);return(0,Q.useEffect)(()=>()=>e.dispose(),[e]),(0,$.jsxs)(`group`,{children:[(0,$.jsxs)(`mesh`,{scale:3.6,onClick:e=>e.stopPropagation(),children:[(0,$.jsx)(`primitive`,{object:e,attach:`geometry`}),(0,$.jsx)(T,{})]}),(0,$.jsxs)(`mesh`,{children:[(0,$.jsx)(`sphereGeometry`,{args:[5,32,32]}),(0,$.jsx)(`meshBasicMaterial`,{color:`#ff9a2e`,transparent:!0,opacity:.18,blending:2,depthWrite:!1})]}),(0,$.jsxs)(`mesh`,{children:[(0,$.jsx)(`sphereGeometry`,{args:[7,32,32]}),(0,$.jsx)(`meshBasicMaterial`,{color:`#ff7a1a`,transparent:!0,opacity:.07,blending:2,depthWrite:!1})]})]})}function He(e){return(0,$.jsxs)(re,{events:Ie,resize:{offsetSize:!0,scroll:!1},camera:{position:[0,50,70],fov:50},dpr:[1,2],onPointerMissed:()=>e.onSelect(null),children:[(0,$.jsx)(`ambientLight`,{intensity:.12}),(0,$.jsx)(`pointLight`,{position:[0,0,0],intensity:3,decay:0}),(0,$.jsx)(Pe,{radius:150,depth:60,count:2500,factor:4,fade:!0,speed:.5}),(0,$.jsx)(Ve,{}),e.showOrbits&&r.map(t=>(0,$.jsx)(ze,{radius:Le(t.au),highlight:e.selected===t.id},t.id)),r.map((t,n)=>(0,$.jsx)(Be,{planet:t,index:n,...e},t.id)),(0,$.jsx)(je,{enablePan:!1,minDistance:15,maxDistance:160})]})}export{He as default};