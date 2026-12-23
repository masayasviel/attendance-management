import{$ as Nn,A as vn,B as wn,C as vt,D as bn,E as Dn,F as ve,G as Sn,H as wt,I as Fe,J as ne,K as qe,L as xn,M as Rn,N as kn,O as Ke,P as Mn,Q as Xe,R as bt,S as En,T as Ae,U as Dt,V as In,W as Tn,X as ae,Y as Fn,Z as An,aa as On,b as mn,ba as Ne,ca as Ln,da as Pn,f as un,fa as Hn,ga as Bn,h as hn,ha as Ye,i as Pa,ia as zn,ja as jn,ka as Vn,la as Un,ma as Wn,n as fn,na as $n,o as $e,oa as Gn,p as Ge,q as pn,r as gn,s as _n,t as Ct,u as yn,v as Ce,w as Qe,x as Ie,y as Te,z as Cn}from"./chunk-Y56MWKIH.js";import{$a as _,$b as ln,Ab as P,B as He,Bb as H,C as qt,Cb as I,D as De,Da as nn,Db as u,E as oe,Eb as m,F as Kt,Fb as sn,G as Xt,Ga as xe,Ha as v,Ia as Ve,J as Z,Jb as G,Ka as R,Kb as Q,L as Yt,Lb as k,Mb as ht,Nb as ft,Ob as K,Pb as ge,Qb as te,R as Zt,Rb as T,Sb as pt,Tb as gt,U as Be,Ub as B,Vb as z,W as re,X as ze,_a as se,_b as j,a as q,aa as Jt,ab as ee,ac as f,b as Vt,ba as N,bc as _e,cb as an,cc as ye,da as S,db as Re,dc as V,e as La,ea as Se,eb as ke,ec as cn,fa as l,fc as Me,g as Ut,gc as Ee,ib as fe,k as D,l as me,la as ue,lc as Ue,m as dt,ma as mt,n as Wt,na as ut,nc as _t,oa as O,ob as C,oc as dn,p as $t,pa as J,pb as L,qb as g,rb as on,rc as yt,sa as he,sc as We,t as E,ta as en,tb as rn,u as Gt,ua as je,ub as y,v as Qt,vb as x,vc as F,wa as tn,x as $,y as Y,zb as pe}from"./chunk-IS5HV2IR.js";var Ha=new S("MAT_CARD_CONFIG"),Qn=(()=>{class a{appearance;constructor(){let e=l(Ha,{optional:!0});this.appearance=e?.appearance||"raised"}static \u0275fac=function(t){return new(t||a)};static \u0275cmp=(function(){return C({type:a,selectors:[["mat-card"]],hostAttrs:[1,"mat-mdc-card","mdc-card"],hostVars:8,hostBindings:function(n,i){n&2&&j("mat-mdc-card-outlined",i.appearance==="outlined")("mdc-card--outlined",i.appearance==="outlined")("mat-mdc-card-filled",i.appearance==="filled")("mdc-card--filled",i.appearance==="filled")},inputs:{appearance:"appearance"},exportAs:["matCard"],ngContentSelectors:["*"],decls:1,vars:0,template:function(n,i){n&1&&(te(),T(0))},styles:[`.mat-mdc-card {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  position: relative;
  border-style: solid;
  border-width: 0;
  background-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-elevated-container-elevation, var(--%NS%mat-sys-level1));
}
.mat-mdc-card::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: solid 1px transparent;
  content: "";
  display: block;
  pointer-events: none;
  box-sizing: border-box;
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
}

.mat-mdc-card-outlined {
  background-color: var(--%NS%mat-card-outlined-container-color, var(--%NS%mat-sys-surface));
  border-radius: var(--%NS%mat-card-outlined-container-shape, var(--%NS%mat-sys-corner-medium));
  border-width: var(--%NS%mat-card-outlined-outline-width, 1px);
  border-color: var(--%NS%mat-card-outlined-outline-color, var(--%NS%mat-sys-outline-variant));
  box-shadow: var(--%NS%mat-card-outlined-container-elevation, var(--%NS%mat-sys-level0));
}
.mat-mdc-card-outlined::after {
  border: none;
}

.mat-mdc-card-filled {
  background-color: var(--%NS%mat-card-filled-container-color, var(--%NS%mat-sys-surface-container-highest));
  border-radius: var(--%NS%mat-card-filled-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-filled-container-elevation, var(--%NS%mat-sys-level0));
}

.mdc-card__media {
  position: relative;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
.mdc-card__media::before {
  display: block;
  content: "";
}
.mdc-card__media:first-child {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
.mdc-card__media:last-child {
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
}

.mat-mdc-card-actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  padding: 8px;
}

.mat-mdc-card-title {
  font-family: var(--%NS%mat-card-title-text-font, var(--%NS%mat-sys-title-large-font));
  line-height: var(--%NS%mat-card-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-size: var(--%NS%mat-card-title-text-size, var(--%NS%mat-sys-title-large-size));
  letter-spacing: var(--%NS%mat-card-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  font-weight: var(--%NS%mat-card-title-text-weight, var(--%NS%mat-sys-title-large-weight));
}

.mat-mdc-card-subtitle {
  color: var(--%NS%mat-card-subtitle-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-card-subtitle-text-font, var(--%NS%mat-sys-title-medium-font));
  line-height: var(--%NS%mat-card-subtitle-text-line-height, var(--%NS%mat-sys-title-medium-line-height));
  font-size: var(--%NS%mat-card-subtitle-text-size, var(--%NS%mat-sys-title-medium-size));
  letter-spacing: var(--%NS%mat-card-subtitle-text-tracking, var(--%NS%mat-sys-title-medium-tracking));
  font-weight: var(--%NS%mat-card-subtitle-text-weight, var(--%NS%mat-sys-title-medium-weight));
}

.mat-mdc-card-title,
.mat-mdc-card-subtitle {
  display: block;
  margin: 0;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle {
  padding: 16px 16px 0;
}

.mat-mdc-card-header {
  display: flex;
  padding: 16px 16px 0;
}

.mat-mdc-card-content {
  display: block;
  padding: 0 16px;
}
.mat-mdc-card-content:first-child {
  padding-top: 16px;
}
.mat-mdc-card-content:last-child {
  padding-bottom: 16px;
}

.mat-mdc-card-title-group {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.mat-mdc-card-avatar {
  height: 40px;
  width: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-bottom: 16px;
  object-fit: cover;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title {
  line-height: normal;
}

.mat-mdc-card-sm-image {
  width: 80px;
  height: 80px;
}

.mat-mdc-card-md-image {
  width: 112px;
  height: 112px;
}

.mat-mdc-card-lg-image {
  width: 152px;
  height: 152px;
}

.mat-mdc-card-xl-image {
  width: 240px;
  height: 240px;
}

.mat-mdc-card-subtitle ~ .mat-mdc-card-title,
.mat-mdc-card-title ~ .mat-mdc-card-subtitle,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-title-group .mat-mdc-card-title,
.mat-mdc-card-title-group .mat-mdc-card-subtitle {
  padding-top: 0;
}

.mat-mdc-card-content > :last-child:not(.mat-mdc-card-footer) {
  margin-bottom: 0;
}

.mat-mdc-card-actions-align-end {
  justify-content: flex-end;
}
`],encapsulation:2})})()}return a})();var qn=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275mod=L({type:a});static \u0275inj=N({imports:[ne]})}return a})();var ie=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=!0;backdropClass="";disableClose=!1;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;positionStrategy;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus="first-tabbable";restoreFocus=!0;scrollStrategy;closeOnNavigation=!0;closeOnDestroy=!0;closeOnOverlayDetachments=!0;disableAnimations=!1;providers;container;templateContext;bindings};var xt=(()=>{class a extends Dn{_elementRef=l(R);_focusTrapFactory=l(_n);_config;_interactivityChecker=l(gn);_ngZone=l(en);_focusMonitor=l(pn);_renderer=l(an);_changeDetectorRef=l(We);_injector=l(O);_platform=l(Ge);_document=l(J);_portalOutlet;_focusTrapped=new D;_focusTrap=null;_elementFocusedBeforeDialogWasOpened=null;_closeInteractionType=null;_ariaLabelledByQueue=[];_isDestroyed=!1;constructor(){super(),this._config=l(ie,{optional:!0})||new ie,this._config.ariaLabelledBy&&this._ariaLabelledByQueue.push(this._config.ariaLabelledBy)}_addAriaLabelledBy(e){this._ariaLabelledByQueue.push(e),this._changeDetectorRef.markForCheck()}_removeAriaLabelledBy(e){let t=this._ariaLabelledByQueue.indexOf(e);t>-1&&(this._ariaLabelledByQueue.splice(t,1),this._changeDetectorRef.markForCheck())}_contentAttached(){this._initializeFocusTrap(),this._captureInitialFocus()}_captureInitialFocus(){this._trapFocus()}ngOnDestroy(){this._focusTrapped.complete(),this._isDestroyed=!0,this._restoreFocus()}attachComponentPortal(e){this._portalOutlet.hasAttached();let t=this._portalOutlet.attachComponentPortal(e);return this._contentAttached(),t}attachTemplatePortal(e){this._portalOutlet.hasAttached();let t=this._portalOutlet.attachTemplatePortal(e);return this._contentAttached(),t}attachDomPortal=e=>{this._portalOutlet.hasAttached();let t=this._portalOutlet.attachDomPortal(e);return this._contentAttached(),t};_recaptureFocus(){this._containsFocus()||this._trapFocus()}_forceFocus(e,t){this._interactivityChecker.isFocusable(e)||(e.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let n=()=>{i(),r(),e.removeAttribute("tabindex")},i=this._renderer.listen(e,"blur",n),r=this._renderer.listen(e,"mousedown",n)})),e.focus(t)}_focusByCssSelector(e,t){let n=this._elementRef.nativeElement.querySelector(e);n&&this._forceFocus(n,t)}_trapFocus(e){this._isDestroyed||se(()=>{let t=this._elementRef.nativeElement;switch(this._config.autoFocus){case!1:case"dialog":this._containsFocus()||t.focus(e);break;case!0:case"first-tabbable":this._focusTrap?.focusInitialElement(e)||this._focusDialogContainer(e);break;case"first-heading":this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]',e);break;default:this._focusByCssSelector(this._config.autoFocus,e);break}this._focusTrapped.next()},{injector:this._injector})}_restoreFocus(){let e=this._config.restoreFocus,t=null;if(typeof e=="string"?t=this._document.querySelector(e):typeof e=="boolean"?t=e?this._elementFocusedBeforeDialogWasOpened:null:e&&(t=e),this._config.restoreFocus&&t&&typeof t.focus=="function"){let n=$e(),i=this._elementRef.nativeElement;(!n||n===this._document.body||n===i||i.contains(n))&&(this._focusMonitor?(this._focusMonitor.focusVia(t,this._closeInteractionType),this._closeInteractionType=null):t.focus())}this._focusTrap&&this._focusTrap.destroy()}_focusDialogContainer(e){this._elementRef.nativeElement.focus?.(e)}_containsFocus(){let e=this._elementRef.nativeElement,t=$e();return e===t||e.contains(t)}_initializeFocusTrap(){this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._document&&(this._elementFocusedBeforeDialogWasOpened=$e()))}static \u0275fac=function(t){return new(t||a)};static \u0275cmp=(function(){function e(t,n){}return C({type:a,selectors:[["cdk-dialog-container"]],viewQuery:function(n,i){if(n&1&&gt(Ae,7),n&2){let r;B(r=z())&&(i._portalOutlet=r.first)}},hostAttrs:["tabindex","-1",1,"cdk-dialog-container"],hostVars:6,hostBindings:function(n,i){n&2&&pe("id",i._config.id||null)("role",i._config.role)("aria-modal",i._config.ariaModal)("aria-labelledby",i._config.ariaLabel?null:i._ariaLabelledByQueue[0])("aria-label",i._config.ariaLabel)("aria-describedby",i._config.ariaDescribedBy||null)},features:[y],decls:1,vars:0,consts:[["cdkPortalOutlet",""]],template:function(n,i){n&1&&x(0,e,0,0,"ng-template",0)},dependencies:[Ae],styles:[`.cdk-dialog-container {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  max-height: inherit;
}
`],encapsulation:2,changeDetection:1})})()}return a})(),ce=class{overlayRef;config;componentInstance=null;componentRef=null;containerInstance;disableClose;closed=new D;backdropClick;keydownEvents;outsidePointerEvents;id;_detachSubscription;constructor(o,e){this.overlayRef=o,this.config=e,this.disableClose=e.disableClose,this.backdropClick=o.backdropClick(),this.keydownEvents=o.keydownEvents(),this.outsidePointerEvents=o.outsidePointerEvents(),this.id=e.id,this.keydownEvents.subscribe(t=>{t.keyCode===27&&!this.disableClose&&!Qe(t)&&(t.preventDefault(),this.close(void 0,{focusOrigin:"keyboard"}))}),this.backdropClick.subscribe(()=>{!this.disableClose&&this._canClose()?this.close(void 0,{focusOrigin:"mouse"}):this.containerInstance._recaptureFocus?.()}),this._detachSubscription=o.detachments().subscribe(()=>{e.closeOnOverlayDetachments!==!1&&this.close()})}close(o,e){if(this._canClose(o)){let t=this.closed;this.containerInstance._closeInteractionType=e?.focusOrigin||"program",this._detachSubscription.unsubscribe(),this.overlayRef.dispose(),t.next(o),t.complete(),this.componentInstance=this.containerInstance=null}}updatePosition(){return this.overlayRef.updatePosition(),this}updateSize(o="",e=""){return this.overlayRef.updateSize({width:o,height:e}),this}addPanelClass(o){return this.overlayRef.addPanelClass(o),this}removePanelClass(o){return this.overlayRef.removePanelClass(o),this}_canClose(o){let e=this.config;return!!this.containerInstance&&(!e.closePredicate||e.closePredicate(o,e,this.componentInstance))}},za=new S("DialogScrollStrategy",{providedIn:"root",factory:()=>{let a=l(O);return()=>qe(a)}}),ja=new S("DialogData"),Va=new S("DefaultDialogConfig");function Ua(a){let o=tn(a),e=new he;return{valueSignal:o,get value(){return o()},change:e,ngOnDestroy(){e.complete()}}}var Rt=(()=>{class a{_injector=l(O);_defaultOptions=l(Va,{optional:!0});_parentDialog=l(a,{optional:!0,skipSelf:!0});_overlayContainer=l(Rn);_idGenerator=l(Ie);_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new D;_afterOpenedAtThisLevel=new D;_ariaHiddenElements=new Map;_scrollStrategy=l(za);get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}afterAllClosed=He(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(Be(void 0)));open(e,t){let n=this._defaultOptions||new ie;t=q(q({},n),t),t.id=t.id||this._idGenerator.getId("cdk-dialog-"),t.id&&this.getDialogById(t.id);let i=this._getOverlayConfig(t),r=Mn(this._injector,i),s=new ce(r,t),c=this._attachContainer(r,s,t);if(s.containerInstance=c,!this.openDialogs.length){let d=this._overlayContainer.getContainerElement();c._focusTrapped?c._focusTrapped.pipe(Z(1)).subscribe(()=>{this._hideNonDialogContentFromAssistiveTechnology(d)}):this._hideNonDialogContentFromAssistiveTechnology(d)}return this._attachDialogContent(e,s,c,t),this.openDialogs.push(s),s.closed.subscribe(()=>this._removeOpenDialog(s,!0)),this.afterOpened.next(s),s}closeAll(){St(this.openDialogs,e=>e.close())}getDialogById(e){return this.openDialogs.find(t=>t.id===e)}ngOnDestroy(){St(this._openDialogsAtThisLevel,e=>{e.config.closeOnDestroy===!1&&this._removeOpenDialog(e,!1)}),St(this._openDialogsAtThisLevel,e=>e.close()),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete(),this._openDialogsAtThisLevel=[]}_getOverlayConfig(e){let t=new xn({positionStrategy:e.positionStrategy||Ke().centerHorizontally().centerVertically(),scrollStrategy:e.scrollStrategy||this._scrollStrategy(),panelClass:e.panelClass,hasBackdrop:e.hasBackdrop,direction:e.direction,minWidth:e.minWidth,minHeight:e.minHeight,maxWidth:e.maxWidth,maxHeight:e.maxHeight,width:e.width,height:e.height,disposeOnNavigation:e.closeOnNavigation,disableAnimations:e.disableAnimations});return e.backdropClass&&(t.backdropClass=e.backdropClass),t}_attachContainer(e,t,n){let i=n.injector||n.viewContainerRef?.injector,r=[{provide:ie,useValue:n},{provide:ce,useValue:t},{provide:kn,useValue:e}],s;n.container?typeof n.container=="function"?s=n.container:(s=n.container.type,r.push(...n.container.providers(n))):s=xt;let c=new vt(s,n.viewContainerRef,O.create({parent:i||this._injector,providers:r}));return e.attach(c).instance}_attachDialogContent(e,t,n,i){if(e instanceof ee){let r=this._createInjector(i,t,n,void 0),s={$implicit:i.data,dialogRef:t};i.templateContext&&(s=q(q({},s),typeof i.templateContext=="function"?i.templateContext():i.templateContext)),n.attachTemplatePortal(new bn(e,null,s,r))}else{let r=this._createInjector(i,t,n,this._injector),s=n.attachComponentPortal(new vt(e,i.viewContainerRef,r,null,i.bindings));t.componentRef=s,t.componentInstance=s.instance}}_createInjector(e,t,n,i){let r=e.injector||e.viewContainerRef?.injector,s=[{provide:ja,useValue:e.data},{provide:ce,useValue:t}];return e.providers&&(typeof e.providers=="function"?s.push(...e.providers(t,e,n)):s.push(...e.providers)),e.direction&&(!r||!r.get(Te,null,{optional:!0}))&&s.push({provide:Te,useValue:Ua(e.direction)}),O.create({parent:r||i,providers:s})}_removeOpenDialog(e,t){let n=this.openDialogs.indexOf(e);n>-1&&(this.openDialogs.splice(n,1),this.openDialogs.length||(this._ariaHiddenElements.forEach((i,r)=>{i?r.setAttribute("aria-hidden",i):r.removeAttribute("aria-hidden")}),this._ariaHiddenElements.clear(),t&&this._getAfterAllClosed().next()))}_hideNonDialogContentFromAssistiveTechnology(e){let t=e;if(!t.parentElement){let n=fn(e)?.host;n&&(t=n)}if(t.parentElement){let n=t.parentElement.children;for(let i=n.length-1;i>-1;i--){let r=n[i];r!==t&&r.nodeName!=="SCRIPT"&&r.nodeName!=="STYLE"&&!r.hasAttribute("aria-live")&&!r.hasAttribute("popover")&&(this._ariaHiddenElements.set(r,r.getAttribute("aria-hidden")),r.setAttribute("aria-hidden","true"))}}}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}static \u0275fac=function(t){return new(t||a)};static \u0275prov=Ve({token:a,factory:a.\u0275fac})}return a})();function St(a,o){let e=a.length;for(;e--;)o(a[e])}var Xn=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275mod=L({type:a});static \u0275inj=N({providers:[Rt],imports:[Xe,Dt,Dt]})}return a})();var et=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=!0;backdropClass="";disableClose=!1;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus="first-tabbable";restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration;bindings},Ze="mdc-dialog--open",Yn="mdc-dialog--opening",Zn="mdc-dialog--closing",Wa=150,$a=75,Ga=(()=>{class a extends xt{_animationStateChanged=new he;_animationsEnabled=!bt();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?ea(this._config.enterAnimationDuration)??Wa:0;_exitAnimationDuration=this._animationsEnabled?ea(this._config.exitAnimationDuration)??$a:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:"opening",totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(Jn,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Yn,Ze)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(Ze),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){if(this._animationStateChanged.emit({state:"closing",totalTime:this._exitAnimationDuration}),!this._animationsEnabled){this._hostElement.classList.remove(Ze),Promise.resolve().then(()=>this._finishDialogClose());return}this._hostElement.style.setProperty(Jn,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>{let e=this._hostElement.classList;e.remove(Ze),e.add(Zn)}),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)}_updateActionSectionCount(e){this._actionSectionCount+=e,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:"closed",totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(Yn,Zn)}_waitForAnimationToComplete(e,t){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(t,e)}_requestAnimationFrame(e){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(e){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:"opened",totalTime:e})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(e){let t=super.attachComponentPortal(e);return t.location.nativeElement.classList.add("mat-mdc-dialog-component-host"),t}static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275cmp=(function(){function e(t,n){}return C({type:a,selectors:[["mat-dialog-container"]],hostAttrs:["tabindex","-1",1,"mat-mdc-dialog-container","mdc-dialog"],hostVars:10,hostBindings:function(n,i){n&2&&(ft("id",i._config.id),pe("aria-modal",i._config.ariaModal)("role",i._config.role)("aria-labelledby",i._config.ariaLabel?null:i._ariaLabelledByQueue[0])("aria-label",i._config.ariaLabel)("aria-describedby",i._config.ariaDescribedBy||null),j("_mat-animation-noopable",!i._animationsEnabled)("mat-mdc-dialog-container-with-actions",i._actionSectionCount>0))},features:[y],decls:3,vars:0,consts:[[1,"mat-mdc-dialog-inner-container","mdc-dialog__container"],[1,"mat-mdc-dialog-surface","mdc-dialog__surface"],["cdkPortalOutlet",""]],template:function(n,i){n&1&&(u(0,"div",0)(1,"div",1),x(2,e,0,0,"ng-template",2),m()())},dependencies:[Ae],styles:[`.mat-mdc-dialog-container {
  width: 100%;
  height: 100%;
  display: block;
  box-sizing: border-box;
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  outline: 0;
}

.cdk-overlay-pane.mat-mdc-dialog-panel {
  max-width: var(--%NS%mat-dialog-container-max-width, 560px);
  min-width: var(--%NS%mat-dialog-container-min-width, 280px);
}
@media (max-width: 599px) {
  .cdk-overlay-pane.mat-mdc-dialog-panel {
    max-width: var(--%NS%mat-dialog-container-small-max-width, calc(100vw - 32px));
  }
}

.mat-mdc-dialog-inner-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  box-sizing: border-box;
  height: 100%;
  opacity: 0;
  transition: opacity linear var(--%NS%mat-dialog-transition-duration, 0ms);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
}
.mdc-dialog--closing .mat-mdc-dialog-inner-container {
  transition: opacity 75ms linear;
  transform: none;
}
.mdc-dialog--open .mat-mdc-dialog-inner-container {
  opacity: 1;
}
._mat-animation-noopable .mat-mdc-dialog-inner-container {
  transition: none;
}

.mat-mdc-dialog-surface {
  display: flex;
  flex-direction: column;
  flex-grow: 0;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: relative;
  overflow-y: auto;
  outline: 0;
  transform: scale(0.8);
  transition: transform var(--%NS%mat-dialog-transition-duration, 0ms) cubic-bezier(0, 0, 0.2, 1);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  box-shadow: var(--%NS%mat-dialog-container-elevation-shadow, none);
  border-radius: var(--%NS%mat-dialog-container-shape, var(--%NS%mat-sys-corner-extra-large, 4px));
  background-color: var(--%NS%mat-dialog-container-color, var(--%NS%mat-sys-surface, white));
}
[dir=rtl] .mat-mdc-dialog-surface {
  text-align: right;
}
.mdc-dialog--open .mat-mdc-dialog-surface, .mdc-dialog--closing .mat-mdc-dialog-surface {
  transform: none;
}
._mat-animation-noopable .mat-mdc-dialog-surface {
  transition: none;
}
.mat-mdc-dialog-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 2px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}

.mat-mdc-dialog-title {
  display: block;
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  margin: 0 0 1px;
  padding: var(--%NS%mat-dialog-headline-padding, 6px 24px 13px);
}
.mat-mdc-dialog-title::before {
  display: inline-block;
  width: 0;
  height: 40px;
  content: "";
  vertical-align: 0;
}
[dir=rtl] .mat-mdc-dialog-title {
  text-align: right;
}
.mat-mdc-dialog-container .mat-mdc-dialog-title {
  color: var(--%NS%mat-dialog-subhead-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-dialog-subhead-font, var(--%NS%mat-sys-headline-small-font, inherit));
  line-height: var(--%NS%mat-dialog-subhead-line-height, var(--%NS%mat-sys-headline-small-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-subhead-size, var(--%NS%mat-sys-headline-small-size, 1rem));
  font-weight: var(--%NS%mat-dialog-subhead-weight, var(--%NS%mat-sys-headline-small-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-subhead-tracking, var(--%NS%mat-sys-headline-small-tracking, 0.03125em));
}

.mat-mdc-dialog-content {
  display: block;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  overflow: auto;
  overscroll-behavior: contain;
  max-height: 65vh;
}
.mat-mdc-dialog-content > :first-child {
  margin-top: 0;
}
.mat-mdc-dialog-content > :last-child {
  margin-bottom: 0;
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  color: var(--%NS%mat-dialog-supporting-text-color, var(--%NS%mat-sys-on-surface-variant, rgba(0, 0, 0, 0.6)));
  font-family: var(--%NS%mat-dialog-supporting-text-font, var(--%NS%mat-sys-body-medium-font, inherit));
  line-height: var(--%NS%mat-dialog-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-supporting-text-size, var(--%NS%mat-sys-body-medium-size, 1rem));
  font-weight: var(--%NS%mat-dialog-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking, 0.03125em));
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-content-padding, 20px 24px);
}
.mat-mdc-dialog-container-with-actions .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-with-actions-content-padding, 20px 24px 0);
}
.mat-mdc-dialog-container .mat-mdc-dialog-title + .mat-mdc-dialog-content {
  padding-top: 0;
}

.mat-mdc-dialog-actions {
  display: flex;
  position: relative;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  margin: 0;
  border-top: 1px solid transparent;
  padding: var(--%NS%mat-dialog-actions-padding, 16px 24px);
  justify-content: var(--%NS%mat-dialog-actions-alignment, flex-end);
}
@media (forced-colors: active) {
  .mat-mdc-dialog-actions {
    border-top-color: CanvasText;
  }
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-start, .mat-mdc-dialog-actions[align=start] {
  justify-content: start;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-center, .mat-mdc-dialog-actions[align=center] {
  justify-content: center;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-end, .mat-mdc-dialog-actions[align=end] {
  justify-content: flex-end;
}
.mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
.mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
[dir=rtl] .mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}

.mat-mdc-dialog-component-host {
  display: contents;
}
`],encapsulation:2,changeDetection:1})})()}return a})(),Jn="--mat-dialog-transition-duration";function ea(a){return a==null?null:typeof a=="number"?a:a.endsWith("ms")?Ct(a.substring(0,a.length-2)):a.endsWith("s")?Ct(a.substring(0,a.length-1))*1e3:a==="0"?0:null}var Je=(function(a){return a[a.OPEN=0]="OPEN",a[a.CLOSING=1]="CLOSING",a[a.CLOSED=2]="CLOSED",a})(Je||{}),we=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new dt(1);_beforeClosed=new dt(1);_result;_closeFallbackTimeout;_state=Je.OPEN;_closeInteractionType;constructor(o,e,t){this._ref=o,this._config=e,this._containerInstance=t,this.disableClose=e.disableClose,this.id=o.id,o.addPanelClass("mat-mdc-dialog-panel"),t._animationStateChanged.pipe(oe(n=>n.state==="opened"),Z(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),t._animationStateChanged.pipe(oe(n=>n.state==="closed"),Z(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),o.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),De(this.backdropClick(),this.keydownEvents().pipe(oe(n=>n.keyCode===27&&!this.disableClose&&!Qe(n)))).subscribe(n=>{this.disableClose||(n.preventDefault(),Qa(this,n.type==="keydown"?"keyboard":"mouse"))})}close(o){let e=this._config.closePredicate;e&&!e(o,this._config,this.componentInstance)||(this._result=o,this._containerInstance._animationStateChanged.pipe(oe(t=>t.state==="closing"),Z(1)).subscribe(t=>{this._beforeClosed.next(o),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),t.totalTime+100)}),this._state=Je.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(o){let e=this._ref.config.positionStrategy;return o&&(o.left||o.right)?o.left?e.left(o.left):e.right(o.right):e.centerHorizontally(),o&&(o.top||o.bottom)?o.top?e.top(o.top):e.bottom(o.bottom):e.centerVertically(),this._ref.updatePosition(),this}updateSize(o="",e=""){return this._ref.updateSize(o,e),this}addPanelClass(o){return this._ref.addPanelClass(o),this}removePanelClass(o){return this._ref.removePanelClass(o),this}getState(){return this._state}_finishDialogClose(){this._state=Je.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function Qa(a,o,e){return a._closeInteractionType=o,a.close(e)}var kt=new S("MatMdcDialogData"),qa=new S("mat-mdc-dialog-default-options"),Ka=new S("mat-mdc-dialog-scroll-strategy",{providedIn:"root",factory:()=>{let a=l(O);return()=>qe(a)}}),tt=(()=>{class a{_defaultOptions=l(qa,{optional:!0});_scrollStrategy=l(Ka);_parentDialog=l(a,{optional:!0,skipSelf:!0});_idGenerator=l(Ie);_injector=l(O);_dialog=l(Rt);_animationsDisabled=bt();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new D;_afterOpenedAtThisLevel=new D;dialogConfigClass=et;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=He(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(Be(void 0)));constructor(){this._dialogRefConstructor=we,this._dialogContainerType=Ga,this._dialogDataToken=kt}open(e,t){let n;t=q(q({},this._defaultOptions||new et),t),t.id=t.id||this._idGenerator.getId("mat-mdc-dialog-"),t.scrollStrategy=t.scrollStrategy||this._scrollStrategy();let i=this._dialog.open(e,Vt(q({},t),{positionStrategy:Ke(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||t.enterAnimationDuration?.toLocaleString()==="0"||t.exitAnimationDuration?.toString()==="0",container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:t},{provide:ie,useValue:t}]},templateContext:()=>({dialogRef:n}),providers:(r,s,c)=>(n=new this._dialogRefConstructor(r,t,c),n.updatePosition(t?.position),[{provide:this._dialogContainerType,useValue:c},{provide:this._dialogDataToken,useValue:s.data},{provide:this._dialogRefConstructor,useValue:n},{provide:ce,useValue:null}])}));return n.componentRef=i.componentRef,n.componentInstance=i.componentInstance,this.openDialogs.push(n),this.afterOpened.next(n),n.afterClosed().subscribe(()=>{let r=this.openDialogs.indexOf(n);r>-1&&(this.openDialogs.splice(r,1),this.openDialogs.length||this._getAfterAllClosed().next())}),n}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(e){return this.openDialogs.find(t=>t.id===e)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(e){let t=e.length;for(;t--;)e[t].close()}static \u0275fac=function(t){return new(t||a)};static \u0275prov=Ve({token:a,factory:a.\u0275fac})}return a})();var ta=(()=>{class a{_dialogRef=l(we,{optional:!0});_elementRef=l(R);_dialog=l(tt);ngOnInit(){this._dialogRef||(this._dialogRef=Xa(this._elementRef,this._dialog.openDialogs)),this._dialogRef&&Promise.resolve().then(()=>{this._onAdd()})}ngOnDestroy(){this._dialogRef?._containerInstance&&Promise.resolve().then(()=>{this._onRemove()})}static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a})}return a})(),na=(()=>{class a extends ta{id=l(Ie).getId("mat-mdc-dialog-title-");_onAdd(){this._dialogRef._containerInstance?._addAriaLabelledBy?.(this.id)}_onRemove(){this._dialogRef?._containerInstance?._removeAriaLabelledBy?.(this.id)}static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275dir=g({type:a,selectors:[["","mat-dialog-title",""],["","matDialogTitle",""]],hostAttrs:[1,"mat-mdc-dialog-title","mdc-dialog__title"],hostVars:1,hostBindings:function(t,n){t&2&&ft("id",n.id)},inputs:{id:"id"},exportAs:["matDialogTitle"],features:[y]})}return a})(),aa=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a,selectors:[["","mat-dialog-content",""],["mat-dialog-content"],["","matDialogContent",""]],hostAttrs:[1,"mat-mdc-dialog-content","mdc-dialog__content"],features:[rn([Cn])]})}return a})(),ia=(()=>{class a extends ta{align;_onAdd(){this._dialogRef._containerInstance?._updateActionSectionCount?.(1)}_onRemove(){this._dialogRef._containerInstance?._updateActionSectionCount?.(-1)}static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275dir=g({type:a,selectors:[["","mat-dialog-actions",""],["mat-dialog-actions"],["","matDialogActions",""]],hostAttrs:[1,"mat-mdc-dialog-actions","mdc-dialog__actions"],hostVars:6,hostBindings:function(t,n){t&2&&j("mat-mdc-dialog-actions-align-start",n.align==="start")("mat-mdc-dialog-actions-align-center",n.align==="center")("mat-mdc-dialog-actions-align-end",n.align==="end")},inputs:{align:"align"},features:[y]})}return a})();function Xa(a,o){let e=a.nativeElement.parentElement;for(;e&&!e.classList.contains("mat-mdc-dialog-container");)e=e.parentElement;return e?o.find(t=>t.id===e.id):null}var oa=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275mod=L({type:a});static \u0275inj=N({providers:[tt],imports:[Xn,Xe,ne]})}return a})();function ra(a){return Error(`Unable to find icon with the name "${a}"`)}function Za(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function sa(a){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${a}".`)}function la(a){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${a}".`)}var X=class{url;svgText;options;svgElement=null;constructor(o,e,t){this.url=o,this.svgText=e,this.options=t}},da=(()=>{class a{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass;constructor(e,t,n,i){this._httpClient=e,this._sanitizer=t,this._errorHandler=i,this._document=n}addSvgIcon(e,t,n){return this.addSvgIconInNamespace("",e,t,n)}addSvgIconLiteral(e,t,n){return this.addSvgIconLiteralInNamespace("",e,t,n)}addSvgIconInNamespace(e,t,n,i){return this._addSvgIconConfig(e,t,new X(n,null,i))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,t,n,i){let r=this._sanitizer.sanitize(ue.HTML,n);if(!r)throw la(n);let s=Ce(r);return this._addSvgIconConfig(e,t,new X("",s,i))}addSvgIconSet(e,t){return this.addSvgIconSetInNamespace("",e,t)}addSvgIconSetLiteral(e,t){return this.addSvgIconSetLiteralInNamespace("",e,t)}addSvgIconSetInNamespace(e,t,n){return this._addSvgIconSetConfig(e,new X(t,null,n))}addSvgIconSetLiteralInNamespace(e,t,n){let i=this._sanitizer.sanitize(ue.HTML,t);if(!i)throw la(t);let r=Ce(i);return this._addSvgIconSetConfig(e,new X("",r,n))}registerFontClassAlias(e,t=e){return this._fontCssClassesByAlias.set(e,t),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass??=ei(this._document),this._defaultFontSetClass}getSvgIconFromUrl(e){let t=this._sanitizer.sanitize(ue.RESOURCE_URL,e);if(!t)throw sa(e);let n=this._cachedIconsByUrl.get(t);return n?E(nt(n)):this._loadSvgIconFromConfig(new X(e,null)).pipe(ze(i=>this._cachedIconsByUrl.set(t,i)),$(i=>nt(i)))}getNamedSvgIcon(e,t=""){let n=ca(t,e),i=this._svgIconConfigs.get(n);if(i)return this._getSvgFromConfig(i);if(i=this._getIconConfigFromResolvers(t,e),i)return this._svgIconConfigs.set(n,i),this._getSvgFromConfig(i);let r=this._iconSetConfigs.get(t);return r?this._getSvgFromIconSetConfigs(e,r):Gt(ra(n))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?E(nt(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe($(t=>nt(t)))}_getSvgFromIconSetConfigs(e,t){let n=this._extractIconWithNameFromAnySet(e,t);if(n)return E(n);let i=t.filter(r=>!r.svgText).map(r=>this._loadSvgIconSetFromConfig(r).pipe(Xt(s=>{let d=`Loading icon set URL: ${this._sanitizer.sanitize(ue.RESOURCE_URL,r.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(d)),E(null)})));return qt(i).pipe($(()=>{let r=this._extractIconWithNameFromAnySet(e,t);if(!r)throw ra(e);return r}))}_extractIconWithNameFromAnySet(e,t){for(let n=t.length-1;n>=0;n--){let i=t[n];if(i.svgText&&i.svgText.toString().indexOf(e)>-1){let r=this._svgElementFromConfig(i),s=this._extractSvgIconFromSet(r,e,i.options);if(s)return s}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(ze(t=>e.svgText=t),$(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?E(null):this._fetchIcon(e).pipe(ze(t=>e.svgText=t))}_extractSvgIconFromSet(e,t,n){let i=e.querySelector(`[id="${t}"]`);if(!i)return null;let r=i.cloneNode(!0);if(r.removeAttribute("id"),r.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(r,n);if(r.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(r),n);let s=this._svgElementFromString(Ce("<svg></svg>"));return s.appendChild(r),this._setSvgAttributes(s,n)}_svgElementFromString(e){let t=this._document.createElement("DIV");t.innerHTML=e;let n=t.querySelector("svg");if(!n)throw Error("<svg> tag not found");return n}_toSvgElement(e){let t=this._svgElementFromString(Ce("<svg></svg>")),n=e.attributes;for(let i=0;i<n.length;i++){let{name:r,value:s}=n[i],c=r.toLowerCase();c!=="id"&&!c.startsWith("on")&&t.setAttribute(r,s)}for(let i=0;i<e.childNodes.length;i++)e.childNodes[i].nodeType===this._document.ELEMENT_NODE&&t.appendChild(e.childNodes[i].cloneNode(!0));return t}_setSvgAttributes(e,t){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),t&&t.viewBox&&e.setAttribute("viewBox",t.viewBox),e}_fetchIcon(e){let{url:t,options:n}=e,i=n?.withCredentials??!1;if(!this._httpClient)throw Za();if(t==null)throw Error(`Cannot fetch icon from URL "${t}".`);let r=this._sanitizer.sanitize(ue.RESOURCE_URL,t);if(!r)throw sa(t);let s=this._inProgressUrlFetches.get(r);if(s)return s;let c=this._httpClient.get(r,{responseType:"text",withCredentials:i}).pipe($(d=>Ce(d)),Yt(()=>this._inProgressUrlFetches.delete(r)),Zt());return this._inProgressUrlFetches.set(r,c),c}_addSvgIconConfig(e,t,n){return this._svgIconConfigs.set(ca(e,t),n),this}_addSvgIconSetConfig(e,t){let n=this._iconSetConfigs.get(e);return n?n.push(t):this._iconSetConfigs.set(e,[t]),this}_svgElementFromConfig(e){if(!e.svgElement){let t=this._svgElementFromString(e.svgText);this._setSvgAttributes(t,e.options),e.svgElement=t}return e.svgElement}_getIconConfigFromResolvers(e,t){for(let n=0;n<this._resolvers.length;n++){let i=this._resolvers[n](t,e);if(i)return Ja(i)?new X(i.url,null,i.options):new X(i,null)}}static \u0275fac=function(t){return new(t||a)(Se(un,8),Se(hn),Se(J,8),Se(je))};static \u0275prov=Jt({token:a,factory:a.\u0275fac,providedIn:"root"})}return a})();function nt(a){return a.cloneNode(!0)}function ca(a,o){return a+":"+o}function Ja(a){return!!(a.url&&a.options)}function ei(a){let o=null,e=!1;return a.fonts&&typeof a.fonts.forEach=="function"&&a.fonts.forEach(t=>{let n=t.family.replace(/['"]/g,"").trim().toLowerCase();(n==="material icons"||n.startsWith("material icons "))&&(e=!0),n.startsWith("material symbols rounded")?o="rounded":n.startsWith("material symbols sharp")?o="sharp":n.startsWith("material symbols")&&(o="outlined")}),[o&&!e?`material-symbols-${o}`:"material-icons","mat-ligature-font"]}var ti=new S("MAT_ICON_DEFAULT_OPTIONS"),ni=new S("mat-icon-location",{providedIn:"root",factory:()=>{let a=l(J),o=a?a.location:null;return{getPathname:()=>o?o.pathname+o.search:""}}}),ua=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],ai=ua.map(a=>`[${a}]`).join(", "),ii=/^url\(['"]?#(.*?)['"]?\)$/;function ma(a){return a.replace(/[\\']/g,"\\$&")}var Mt=(()=>{class a{_elementRef=l(R);_iconRegistry=l(da);_location=l(ni);_errorHandler=l(je);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let t=this._cleanupFontValue(e);t!==this._fontSet&&(this._fontSet=t,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let t=this._cleanupFontValue(e);t!==this._fontIcon&&(this._fontIcon=t,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=Ut.EMPTY;constructor(){let e=l(new Ue("aria-hidden"),{optional:!0}),t=l(ti,{optional:!0});t&&(t.color&&(this.color=this._defaultColor=t.color),t.fontSet&&(this.fontSet=t.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let t=e.split(":");switch(t.length){case 1:return["",t[0]];case 2:return t;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let t=this._location.getPathname();t!==this._previousPath&&(this._previousPath=t,this._prependPathToReferences(t))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let t=this._location.getPathname();this._previousPath=t,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(t),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,t=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();t--;){let n=e.childNodes[t];(n.nodeType!==1||n.nodeName.toLowerCase()==="svg")&&n.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,t=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(n=>n.length>0);this._previousFontSetClass.forEach(n=>e.classList.remove(n)),t.forEach(n=>e.classList.add(n)),this._previousFontSetClass=t,this.fontIcon!==this._previousFontIconClass&&!t.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let t=this._elementsWithExternalReferences,n=e.startsWith("//")?`/.${e}`:e,i=ma(n);t&&t.forEach((r,s)=>{r.forEach(c=>{let d=ma(c.value);s.setAttribute(c.name,`url('${i}#${d}')`)})})}_cacheChildrenWithExternalReferences(e){let t=e.querySelectorAll(ai),n=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let i=0;i<t.length;i++)ua.forEach(r=>{let s=t[i],c=s.getAttribute(r),d=c?c.match(ii):null;if(d){let h=n.get(s);h||(h=[],n.set(s,h)),h.push({name:r,value:d[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[t,n]=this._splitIconName(e);t&&(this._svgNamespace=t),n&&(this._svgName=n),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(n,t).pipe(Z(1)).subscribe(i=>this._setSvgElement(i),i=>{let r=`Error retrieving icon ${t}:${n}! ${i.message}`;this._errorHandler.handleError(new Error(r))})}}static \u0275fac=function(t){return new(t||a)};static \u0275cmp=(function(){return C({type:a,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(n,i){n&2&&(pe("data-mat-icon-type",i._usingFontIcon()?"font":"svg")("data-mat-icon-name",i._svgName||i.fontIcon)("data-mat-icon-namespace",i._svgNamespace||i.fontSet)("fontIcon",i._usingFontIcon()?i.fontIcon:null),ln(i.color?"mat-"+i.color:""),j("mat-icon-inline",i.inline)("mat-icon-no-color",i.color!=="primary"&&i.color!=="accent"&&i.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",F],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:["*"],decls:1,vars:0,template:function(n,i){n&1&&(te(),T(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--%NS%mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2})})()}return a})();var ha=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275mod=L({type:a});static \u0275inj=N({imports:[ne]})}return a})();var at=class{applyChanges(o,e,t,n,i){o.forEachOperation((r,s,c)=>{let d,h;if(r.previousIndex==null){let p=t(r,s,c);d=e.createEmbeddedView(p.templateRef,p.context,p.index),h=ve.INSERTED}else c==null?(e.remove(s),h=ve.REMOVED):(d=e.get(s),e.move(d,c),h=ve.MOVED);i&&i({context:d?.context,operation:h,record:r})})}detach(){}};var W=new S("CDK_TABLE");var rt=(()=>{class a{template=l(ee);static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a,selectors:[["","cdkCellDef",""]]})}return a})(),st=(()=>{class a{template=l(ee);static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a,selectors:[["","cdkHeaderCellDef",""]]})}return a})(),_a=(()=>{class a{template=l(ee);static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a,selectors:[["","cdkFooterCellDef",""]]})}return a})(),be=(()=>{class a{_table=l(W,{optional:!0});_hasStickyChanged=!1;get name(){return this._name}set name(e){this._setNameInput(e)}_name;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;get stickyEnd(){return this._stickyEnd}set stickyEnd(e){e!==this._stickyEnd&&(this._stickyEnd=e,this._hasStickyChanged=!0)}_stickyEnd=!1;cell;headerCell;footerCell;cssClassFriendlyName;_columnCssClassName;hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}_updateColumnCssClassName(){this._columnCssClassName=[`cdk-column-${this.cssClassFriendlyName}`]}_setNameInput(e){e&&(this._name=e,this.cssClassFriendlyName=e.replace(/[^a-z0-9_-]/gi,"-"),this._updateColumnCssClassName())}static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a,selectors:[["","cdkColumnDef",""]],contentQueries:function(t,n,i){if(t&1&&pt(i,rt,5)(i,st,5)(i,_a,5),t&2){let r;B(r=z())&&(n.cell=r.first),B(r=z())&&(n.headerCell=r.first),B(r=z())&&(n.footerCell=r.first)}},inputs:{name:[0,"cdkColumnDef","name"],sticky:[2,"sticky","sticky",F],stickyEnd:[2,"stickyEnd","stickyEnd",F]}})}return a})(),ot=class{constructor(o,e){e.nativeElement.classList.add(...o._columnCssClassName)}},ya=(()=>{class a extends ot{constructor(){super(l(be),l(R))}static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a,selectors:[["cdk-header-cell"],["th","cdk-header-cell",""]],hostAttrs:["role","columnheader",1,"cdk-header-cell"],features:[y]})}return a})();var Ca=(()=>{class a extends ot{constructor(){let e=l(be),t=l(R);super(e,t);let n=e._table?._getCellRole();n&&t.nativeElement.setAttribute("role",n)}static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a,selectors:[["cdk-cell"],["td","cdk-cell",""]],hostAttrs:[1,"cdk-cell"],features:[y]})}return a})();var It=(()=>{class a{template=l(ee);_differs=l(yt);columns;_columnsDiffer;ngOnChanges(e){if(!this._columnsDiffer){let t=e.columns&&e.columns.currentValue||[];this._columnsDiffer=this._differs.find(t).create(),this._columnsDiffer.diff(t)}}getColumnsDiff(){return this._columnsDiffer.diff(this.columns)}extractCellTemplate(e){return this instanceof Le?e.headerCell.template:this instanceof Tt?e.footerCell.template:e.cell.template}static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a,features:[xe]})}return a})(),Le=(()=>{class a extends It{_table=l(W,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275dir=g({type:a,selectors:[["","cdkHeaderRowDef",""]],inputs:{columns:[0,"cdkHeaderRowDef","columns"],sticky:[2,"cdkHeaderRowDefSticky","sticky",F]},features:[y,xe]})}return a})(),Tt=(()=>{class a extends It{_table=l(W,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275dir=g({type:a,selectors:[["","cdkFooterRowDef",""]],inputs:{columns:[0,"cdkFooterRowDef","columns"],sticky:[2,"cdkFooterRowDefSticky","sticky",F]},features:[y,xe]})}return a})(),lt=(()=>{class a extends It{_table=l(W,{optional:!0});when;static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275dir=g({type:a,selectors:[["","cdkRowDef",""]],inputs:{columns:[0,"cdkRowDefColumns","columns"],when:[0,"cdkRowDefWhen","when"]},features:[y]})}return a})(),de=(()=>{class a{_viewContainer=l(fe);cells;context;static mostRecentCellOutlet=null;constructor(){a.mostRecentCellOutlet=this}ngOnDestroy(){a.mostRecentCellOutlet===this&&(a.mostRecentCellOutlet=null)}static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a,selectors:[["","cdkCellOutlet",""]]})}return a})(),Ft=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275cmp=C({type:a,selectors:[["cdk-header-row"],["tr","cdk-header-row",""]],hostAttrs:["role","row",1,"cdk-header-row"],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(t,n){t&1&&k(0,0)},dependencies:[de],encapsulation:2,changeDetection:1})}return a})();var At=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275cmp=C({type:a,selectors:[["cdk-row"],["tr","cdk-row",""]],hostAttrs:["role","row",1,"cdk-row"],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(t,n){t&1&&k(0,0)},dependencies:[de],encapsulation:2,changeDetection:1})}return a})(),va=(()=>{class a{templateRef=l(ee);_contentClassNames=["cdk-no-data-row","cdk-row"];_cellClassNames=["cdk-cell","cdk-no-data-cell"];_cellSelector="td, cdk-cell, [cdk-cell], .cdk-cell";static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a,selectors:[["ng-template","cdkNoDataRow",""]]})}return a})(),fa=["top","bottom","left","right"],Et=class{_isNativeHtmlTable;_stickCellCss;_isBrowser;_needsPositionStickyOnElement;direction;_positionListener;_tableInjector;_elemSizeCache=new WeakMap;_resizeObserver=globalThis?.ResizeObserver?new globalThis.ResizeObserver(o=>this._updateCachedSizes(o)):null;_updatedStickyColumnsParamsToReplay=[];_stickyColumnsReplayTimeout=null;_cachedCellWidths=[];_borderCellCss;_destroyed=!1;constructor(o,e,t=!0,n=!0,i,r,s){this._isNativeHtmlTable=o,this._stickCellCss=e,this._isBrowser=t,this._needsPositionStickyOnElement=n,this.direction=i,this._positionListener=r,this._tableInjector=s,this._borderCellCss={top:`${e}-border-elem-top`,bottom:`${e}-border-elem-bottom`,left:`${e}-border-elem-left`,right:`${e}-border-elem-right`}}clearStickyPositioning(o,e){(e.includes("left")||e.includes("right"))&&this._removeFromStickyColumnReplayQueue(o);let t=[];for(let n of o)n.nodeType===n.ELEMENT_NODE&&t.push(n,...Array.from(n.children));se({write:()=>{for(let n of t)this._removeStickyStyle(n,e)}},{injector:this._tableInjector})}updateStickyColumns(o,e,t,n=!0,i=!0){if(!o.length||!this._isBrowser||!(e.some(A=>A)||t.some(A=>A))){this._positionListener?.stickyColumnsUpdated({sizes:[]}),this._positionListener?.stickyEndColumnsUpdated({sizes:[]});return}let r=o[0],s=r.children.length,c=this.direction==="rtl",d=c?"right":"left",h=c?"left":"right",p=e.lastIndexOf(!0),w=t.indexOf(!0),b,Bt,zt;i&&this._updateStickyColumnReplayQueue({rows:[...o],stickyStartStates:[...e],stickyEndStates:[...t]}),se({earlyRead:()=>{b=this._getCellWidths(r,n),Bt=this._getStickyStartColumnPositions(b,e),zt=this._getStickyEndColumnPositions(b,t)},write:()=>{for(let A of o)for(let M=0;M<s;M++){let jt=A.children[M];e[M]&&this._addStickyStyle(jt,d,Bt[M],M===p),t[M]&&this._addStickyStyle(jt,h,zt[M],M===w)}this._positionListener&&b.some(A=>!!A)&&(this._positionListener.stickyColumnsUpdated({sizes:p===-1?[]:b.slice(0,p+1).map((A,M)=>e[M]?A:null)}),this._positionListener.stickyEndColumnsUpdated({sizes:w===-1?[]:b.slice(w).map((A,M)=>t[M+w]?A:null).reverse()}))}},{injector:this._tableInjector})}stickRows(o,e,t){if(!this._isBrowser)return;let n=t==="bottom"?o.slice().reverse():o,i=t==="bottom"?e.slice().reverse():e,r=[],s=[],c=[];se({earlyRead:()=>{for(let d=0,h=0;d<n.length;d++){if(!i[d])continue;r[d]=h;let p=n[d];c[d]=this._isNativeHtmlTable?Array.from(p.children):[p];let w=this._retrieveElementSize(p).height;h+=w,s[d]=w}},write:()=>{let d=i.lastIndexOf(!0);for(let h=0;h<n.length;h++){if(!i[h])continue;let p=r[h],w=h===d;for(let b of c[h])this._addStickyStyle(b,t,p,w)}t==="top"?this._positionListener?.stickyHeaderRowsUpdated({sizes:s,offsets:r,elements:c}):this._positionListener?.stickyFooterRowsUpdated({sizes:s,offsets:r,elements:c})}},{injector:this._tableInjector})}updateStickyFooterContainer(o,e){this._isNativeHtmlTable&&se({write:()=>{let t=o.querySelector("tfoot");t&&(e.some(n=>!n)?this._removeStickyStyle(t,["bottom"]):this._addStickyStyle(t,"bottom",0,!1))}},{injector:this._tableInjector})}destroy(){this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._resizeObserver?.disconnect(),this._destroyed=!0}_removeStickyStyle(o,e){if(!o.classList.contains(this._stickCellCss))return;for(let n of e)o.style[n]="",o.classList.remove(this._borderCellCss[n]);fa.some(n=>e.indexOf(n)===-1&&o.style[n])?o.style.zIndex=this._getCalculatedZIndex(o):(o.style.zIndex="",this._needsPositionStickyOnElement&&(o.style.position=""),o.classList.remove(this._stickCellCss))}_addStickyStyle(o,e,t,n){o.classList.add(this._stickCellCss),n&&o.classList.add(this._borderCellCss[e]),o.style[e]=`${t}px`,o.style.zIndex=this._getCalculatedZIndex(o),this._needsPositionStickyOnElement&&(o.style.cssText+="position: -webkit-sticky; position: sticky; ")}_getCalculatedZIndex(o){let e={top:100,bottom:10,left:1,right:1},t=0;for(let n of fa)o.style[n]&&(t+=e[n]);return t?`${t}`:""}_getCellWidths(o,e=!0){if(!e&&this._cachedCellWidths.length)return this._cachedCellWidths;let t=[],n=o.children;for(let i=0;i<n.length;i++){let r=n[i];t.push(this._retrieveElementSize(r).width)}return this._cachedCellWidths=t,t}_getStickyStartColumnPositions(o,e){let t=[],n=0;for(let i=0;i<o.length;i++)e[i]&&(t[i]=n,n+=o[i]);return t}_getStickyEndColumnPositions(o,e){let t=[],n=0;for(let i=o.length;i>0;i--)e[i]&&(t[i]=n,n+=o[i]);return t}_retrieveElementSize(o){let e=this._elemSizeCache.get(o);if(e)return e;let t=o.getBoundingClientRect(),n={width:t.width,height:t.height};return this._resizeObserver&&(this._elemSizeCache.set(o,n),this._resizeObserver.observe(o,{box:"border-box"})),n}_updateStickyColumnReplayQueue(o){this._removeFromStickyColumnReplayQueue(o.rows),this._stickyColumnsReplayTimeout||this._updatedStickyColumnsParamsToReplay.push(o)}_removeFromStickyColumnReplayQueue(o){let e=new Set(o);for(let t of this._updatedStickyColumnsParamsToReplay)t.rows=t.rows.filter(n=>!e.has(n));this._updatedStickyColumnsParamsToReplay=this._updatedStickyColumnsParamsToReplay.filter(t=>!!t.rows.length)}_updateCachedSizes(o){let e=!1;for(let t of o){let n=t.borderBoxSize?.length?{width:t.borderBoxSize[0].inlineSize,height:t.borderBoxSize[0].blockSize}:{width:t.contentRect.width,height:t.contentRect.height};n.width!==this._elemSizeCache.get(t.target)?.width&&si(t.target)&&(e=!0),this._elemSizeCache.set(t.target,n)}e&&this._updatedStickyColumnsParamsToReplay.length&&(this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._stickyColumnsReplayTimeout=setTimeout(()=>{if(!this._destroyed){for(let t of this._updatedStickyColumnsParamsToReplay)this.updateStickyColumns(t.rows,t.stickyStartStates,t.stickyEndStates,!0,!1);this._updatedStickyColumnsParamsToReplay=[],this._stickyColumnsReplayTimeout=null}},0))}};function si(a){return["cdk-cell","cdk-header-cell","cdk-footer-cell"].some(o=>a.classList.contains(o))}function pa(a){return Error(`Could not find column with id "${a}".`)}var Oe=new S("STICKY_POSITIONING_LISTENER");var Nt=(()=>{class a{viewContainer=l(fe);elementRef=l(R);constructor(){let e=l(W);e._rowOutlet=this,e._outletAssigned()}static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a,selectors:[["","rowOutlet",""]]})}return a})(),Ot=(()=>{class a{viewContainer=l(fe);elementRef=l(R);constructor(){let e=l(W);e._headerRowOutlet=this,e._outletAssigned()}static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a,selectors:[["","headerRowOutlet",""]]})}return a})(),Lt=(()=>{class a{viewContainer=l(fe);elementRef=l(R);constructor(){let e=l(W);e._footerRowOutlet=this,e._outletAssigned()}static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a,selectors:[["","footerRowOutlet",""]]})}return a})(),Pt=(()=>{class a{viewContainer=l(fe);elementRef=l(R);constructor(){let e=l(W);e._noDataRowOutlet=this,e._outletAssigned()}static \u0275fac=function(t){return new(t||a)};static \u0275dir=g({type:a,selectors:[["","noDataRowOutlet",""]]})}return a})(),Ht=(()=>{class a{_differs=l(yt);_changeDetectorRef=l(We);_elementRef=l(R);_dir=l(Te,{optional:!0});_platform=l(Ge);_viewRepeater;_viewportRuler=l(vn);_injector=l(O);_virtualScrollViewport=l(wn,{optional:!0,host:!0});_positionListener=l(Oe,{optional:!0})||l(Oe,{optional:!0,skipSelf:!0});_document=l(J);_data;_renderedRange;_onDestroy=new D;_renderRows;_renderChangeSubscription=null;_columnDefsByName=new Map;_rowDefs;_headerRowDefs;_footerRowDefs;_dataDiffer;_defaultRowDef=null;_customColumnDefs=new Set;_customRowDefs=new Set;_customHeaderRowDefs=new Set;_customFooterRowDefs=new Set;_customNoDataRow=null;_headerRowDefChanged=!0;_footerRowDefChanged=!0;_stickyColumnStylesNeedReset=!0;_forceRecalculateCellWidths=!0;_cachedRenderRowsMap=new Map;_rowDefsByView=new WeakMap;_isNativeHtmlTable;_stickyStyler;stickyCssClass="cdk-table-sticky";needsPositionStickyOnElement=!0;_isServer;_isShowingNoDataRow=!1;_hasAllOutlets=!1;_hasInitialized=!1;_headerRowStickyUpdates=new D;_footerRowStickyUpdates=new D;_disableVirtualScrolling=!1;_getCellRole(){if(this._cellRoleInternal===void 0){let e=this._elementRef.nativeElement.getAttribute("role");return e==="grid"||e==="treegrid"?"gridcell":"cell"}return this._cellRoleInternal}_cellRoleInternal=void 0;get trackBy(){return this._trackByFn}set trackBy(e){this._trackByFn=e}_trackByFn;get dataSource(){return this._dataSource}set dataSource(e){this._dataSource!==e&&(this._switchDataSource(e),this._changeDetectorRef.markForCheck())}_dataSource;_dataSourceChanges=new D;_dataStream=new D;get multiTemplateDataRows(){return this._multiTemplateDataRows}set multiTemplateDataRows(e){this._multiTemplateDataRows=e,this._rowOutlet&&this._rowOutlet.viewContainer.length&&(this._forceRenderDataRows(),this.updateStickyColumnStyles())}_multiTemplateDataRows=!1;get fixedLayout(){return this._virtualScrollEnabled()?!0:this._fixedLayout}set fixedLayout(e){this._fixedLayout=e,this._forceRecalculateCellWidths=!0,this._stickyColumnStylesNeedReset=!0}_fixedLayout=!1;recycleRows=!1;contentChanged=new he;viewChange=new me({start:0,end:Number.MAX_VALUE});_rowOutlet;_headerRowOutlet;_footerRowOutlet;_noDataRowOutlet;_contentColumnDefs;_contentRowDefs;_contentHeaderRowDefs;_contentFooterRowDefs;_noDataRow;get renderedRows(){return this._renderRows}constructor(){l(new Ue("role"),{optional:!0})||this._elementRef.nativeElement.setAttribute("role","table"),this._isServer=!this._platform.isBrowser,this._isNativeHtmlTable=this._elementRef.nativeElement.nodeName==="TABLE",this._dataDiffer=this._differs.find([]).create((t,n)=>this.trackBy?this.trackBy(n.dataIndex,n.data):n)}ngOnInit(){this._setupStickyStyler(),this._viewportRuler.change().pipe(re(this._onDestroy)).subscribe(()=>{this._forceRecalculateCellWidths=!0})}ngAfterContentInit(){this._viewRepeater=this.recycleRows||this._virtualScrollEnabled()?new Sn:new at,this._virtualScrollEnabled()&&this._setupVirtualScrolling(this._virtualScrollViewport),this._hasInitialized=!0}ngAfterContentChecked(){this._canRender()&&this._render()}ngOnDestroy(){this._stickyStyler?.destroy(),[this._rowOutlet?.viewContainer,this._headerRowOutlet?.viewContainer,this._footerRowOutlet?.viewContainer,this._cachedRenderRowsMap,this._customColumnDefs,this._customRowDefs,this._customHeaderRowDefs,this._customFooterRowDefs,this._columnDefsByName].forEach(e=>{e?.clear()}),this._headerRowDefs=[],this._footerRowDefs=[],this._defaultRowDef=null,this._headerRowStickyUpdates.complete(),this._footerRowStickyUpdates.complete(),this._onDestroy.next(),this._onDestroy.complete(),Fe(this.dataSource)&&this.dataSource.disconnect(this)}renderRows(){this._renderRows=this._getAllRenderRows();let e=this._dataDiffer.diff(this._renderRows);if(!e){this._updateNoDataRow(),this.contentChanged.next();return}let t=this._rowOutlet.viewContainer;this._viewRepeater.applyChanges(e,t,(n,i,r)=>this._getEmbeddedViewArgs(n.item,r),n=>n.item.data,n=>{if(n.operation===ve.INSERTED&&n.context){this._renderCellTemplateForItem(n.record.item.rowDef,n.context);let i=t.get(n.record.currentIndex);this._rowDefsByView.set(i,n.record.item.rowDef)}}),e.forEachIdentityChange(n=>{let i=n.currentIndex,r=t.get(i);if(this._rowDefsByView.get(r)!==n.item.rowDef){t.remove(i);let s=this._renderRow(this._rowOutlet,n.item.rowDef,i,{$implicit:n.item.data});this._rowDefsByView.set(s,n.item.rowDef)}else r.context.$implicit=n.item.data}),this._updateRowIndexContext(),this._updateNoDataRow(),this.contentChanged.next(),this.updateStickyColumnStyles()}addColumnDef(e){this._customColumnDefs.add(e)}removeColumnDef(e){this._customColumnDefs.delete(e)}addRowDef(e){this._customRowDefs.add(e)}removeRowDef(e){this._customRowDefs.delete(e)}addHeaderRowDef(e){this._customHeaderRowDefs.add(e),this._headerRowDefChanged=!0}removeHeaderRowDef(e){this._customHeaderRowDefs.delete(e),this._headerRowDefChanged=!0}addFooterRowDef(e){this._customFooterRowDefs.add(e),this._footerRowDefChanged=!0}removeFooterRowDef(e){this._customFooterRowDefs.delete(e),this._footerRowDefChanged=!0}setNoDataRow(e){this._customNoDataRow=e}updateStickyHeaderRowStyles(){let e=this._getRenderedRows(this._headerRowOutlet);if(this._isNativeHtmlTable){let n=ga(this._headerRowOutlet,"thead");n&&(n.style.display=e.length?"":"none")}let t=this._headerRowDefs.map(n=>n.sticky);this._stickyStyler.clearStickyPositioning(e,["top"]),this._stickyStyler.stickRows(e,t,"top"),this._headerRowDefs.forEach(n=>n.resetStickyChanged())}updateStickyFooterRowStyles(){let e=this._getRenderedRows(this._footerRowOutlet);if(this._isNativeHtmlTable){let n=ga(this._footerRowOutlet,"tfoot");n&&(n.style.display=e.length?"":"none")}let t=this._footerRowDefs.map(n=>n.sticky);this._stickyStyler.clearStickyPositioning(e,["bottom"]),this._stickyStyler.stickRows(e,t,"bottom"),this._stickyStyler.updateStickyFooterContainer(this._elementRef.nativeElement,t),this._footerRowDefs.forEach(n=>n.resetStickyChanged())}updateStickyColumnStyles(){let e=this._getRenderedRows(this._headerRowOutlet),t=this._getRenderedRows(this._rowOutlet),n=this._getRenderedRows(this._footerRowOutlet);(this._isNativeHtmlTable&&!this.fixedLayout||this._stickyColumnStylesNeedReset)&&(this._stickyStyler.clearStickyPositioning([...e,...t,...n],["left","right"]),this._stickyColumnStylesNeedReset=!1),e.forEach((i,r)=>{this._addStickyColumnStyles([i],this._headerRowDefs[r])}),this._rowDefs.forEach(i=>{let r=[];for(let s=0;s<t.length;s++)this._renderRows[s].rowDef===i&&r.push(t[s]);this._addStickyColumnStyles(r,i)}),n.forEach((i,r)=>{this._addStickyColumnStyles([i],this._footerRowDefs[r])}),Array.from(this._columnDefsByName.values()).forEach(i=>i.resetStickyChanged())}stickyColumnsUpdated(e){this._positionListener?.stickyColumnsUpdated(e)}stickyEndColumnsUpdated(e){this._positionListener?.stickyEndColumnsUpdated(e)}stickyHeaderRowsUpdated(e){this._headerRowStickyUpdates.next(e),this._positionListener?.stickyHeaderRowsUpdated(e)}stickyFooterRowsUpdated(e){this._footerRowStickyUpdates.next(e),this._positionListener?.stickyFooterRowsUpdated(e)}_outletAssigned(){!this._hasAllOutlets&&this._rowOutlet&&this._headerRowOutlet&&this._footerRowOutlet&&this._noDataRowOutlet&&(this._hasAllOutlets=!0,this._canRender()&&this._render())}_canRender(){return this._hasAllOutlets&&this._hasInitialized}_render(){this._cacheRowDefs(),this._cacheColumnDefs(),!this._headerRowDefs.length&&!this._footerRowDefs.length&&this._rowDefs.length;let t=this._renderUpdatedColumns()||this._headerRowDefChanged||this._footerRowDefChanged;this._stickyColumnStylesNeedReset=this._stickyColumnStylesNeedReset||t,this._forceRecalculateCellWidths=t,this._headerRowDefChanged&&(this._forceRenderHeaderRows(),this._headerRowDefChanged=!1),this._footerRowDefChanged&&(this._forceRenderFooterRows(),this._footerRowDefChanged=!1),this.dataSource&&this._rowDefs.length>0&&!this._renderChangeSubscription?this._observeRenderChanges():this._stickyColumnStylesNeedReset&&this.updateStickyColumnStyles(),this._checkStickyStates()}_getAllRenderRows(){if(!Array.isArray(this._data)||!this._renderedRange)return[];let e=[],t=Math.min(this._data.length,this._renderedRange.end),n=this._cachedRenderRowsMap;this._cachedRenderRowsMap=new Map;for(let i=this._renderedRange.start;i<t;i++){let r=this._data[i],s=this._getRenderRowsForData(r,i,n.get(r));this._cachedRenderRowsMap.has(r)||this._cachedRenderRowsMap.set(r,new WeakMap);for(let c=0;c<s.length;c++){let d=s[c],h=this._cachedRenderRowsMap.get(d.data);h.has(d.rowDef)?h.get(d.rowDef).push(d):h.set(d.rowDef,[d]),e.push(d)}}return e}_getRenderRowsForData(e,t,n){return this._getRowDefs(e,t).map(r=>{let s=n&&n.has(r)?n.get(r):[];if(s.length){let c=s.shift();return c.dataIndex=t,c}else return{data:e,rowDef:r,dataIndex:t}})}_cacheColumnDefs(){this._columnDefsByName.clear(),it(this._getOwnDefs(this._contentColumnDefs),this._customColumnDefs).forEach(t=>{this._columnDefsByName.has(t.name),this._columnDefsByName.set(t.name,t)})}_cacheRowDefs(){this._headerRowDefs=it(this._getOwnDefs(this._contentHeaderRowDefs),this._customHeaderRowDefs),this._footerRowDefs=it(this._getOwnDefs(this._contentFooterRowDefs),this._customFooterRowDefs),this._rowDefs=it(this._getOwnDefs(this._contentRowDefs),this._customRowDefs);let e=this._rowDefs.filter(t=>!t.when);this._defaultRowDef=e[0]}_renderUpdatedColumns(){let e=(r,s)=>{let c=!!s.getColumnsDiff();return r||c},t=this._rowDefs.reduce(e,!1);t&&this._forceRenderDataRows();let n=this._headerRowDefs.reduce(e,!1);n&&this._forceRenderHeaderRows();let i=this._footerRowDefs.reduce(e,!1);return i&&this._forceRenderFooterRows(),t||n||i}_switchDataSource(e){this._data=[],Fe(this.dataSource)&&this.dataSource.disconnect(this),this._renderChangeSubscription&&(this._renderChangeSubscription.unsubscribe(),this._renderChangeSubscription=null),e||(this._dataDiffer&&this._dataDiffer.diff([]),this._rowOutlet&&this._rowOutlet.viewContainer.clear()),this._dataSource=e}_observeRenderChanges(){if(!this.dataSource)return;let e;Fe(this.dataSource)?e=this.dataSource.connect(this):Qt(this.dataSource)?e=this.dataSource:Array.isArray(this.dataSource)&&(e=E(this.dataSource)),this._renderChangeSubscription=Y([e,this.viewChange]).pipe(re(this._onDestroy)).subscribe(([t,n])=>{this._data=t||[],this._renderedRange=n,this._dataStream.next(t),this.renderRows()})}_forceRenderHeaderRows(){this._headerRowOutlet.viewContainer.length>0&&this._headerRowOutlet.viewContainer.clear(),this._headerRowDefs.forEach((e,t)=>this._renderRow(this._headerRowOutlet,e,t)),this.updateStickyHeaderRowStyles()}_forceRenderFooterRows(){this._footerRowOutlet.viewContainer.length>0&&this._footerRowOutlet.viewContainer.clear(),this._footerRowDefs.forEach((e,t)=>this._renderRow(this._footerRowOutlet,e,t)),this.updateStickyFooterRowStyles()}_addStickyColumnStyles(e,t){let n=Array.from(t?.columns||[]).map(s=>{let c=this._columnDefsByName.get(s);if(!c)throw pa(s);return c}),i=n.map(s=>s.sticky),r=n.map(s=>s.stickyEnd);this._stickyStyler.updateStickyColumns(e,i,r,!this.fixedLayout||this._forceRecalculateCellWidths)}_getRenderedRows(e){let t=[];for(let n=0;n<e.viewContainer.length;n++){let i=e.viewContainer.get(n);t.push(i.rootNodes[0])}return t}_getRowDefs(e,t){if(this._rowDefs.length===1)return[this._rowDefs[0]];let n=[];if(this.multiTemplateDataRows)n=this._rowDefs.filter(i=>!i.when||i.when(t,e));else{let i=this._rowDefs.find(r=>r.when&&r.when(t,e))||this._defaultRowDef;i&&n.push(i)}return n.length,n}_getEmbeddedViewArgs(e,t){let n=e.rowDef,i={$implicit:e.data};return{templateRef:n.template,context:i,index:t}}_renderRow(e,t,n,i={}){let r=e.viewContainer.createEmbeddedView(t.template,i,n);return this._renderCellTemplateForItem(t,i),r}_renderCellTemplateForItem(e,t){for(let n of this._getCellTemplates(e))de.mostRecentCellOutlet&&de.mostRecentCellOutlet._viewContainer.createEmbeddedView(n,t);this._changeDetectorRef.markForCheck()}_updateRowIndexContext(){let e=this._rowOutlet.viewContainer;for(let t=0,n=e.length;t<n;t++){let r=e.get(t).context;r.count=n,r.first=t===0,r.last=t===n-1,r.even=t%2===0,r.odd=!r.even,this.multiTemplateDataRows?(r.dataIndex=this._renderRows[t].dataIndex,r.renderIndex=t):r.index=this._renderRows[t].dataIndex}}_getCellTemplates(e){return!e||!e.columns?[]:Array.from(e.columns,t=>{let n=this._columnDefsByName.get(t);if(!n)throw pa(t);return e.extractCellTemplate(n)})}_forceRenderDataRows(){this._dataDiffer.diff([]),this._rowOutlet.viewContainer.clear(),this.renderRows()}_checkStickyStates(){let e=(t,n)=>t||n.hasStickyChanged();this._headerRowDefs.reduce(e,!1)&&this.updateStickyHeaderRowStyles(),this._footerRowDefs.reduce(e,!1)&&this.updateStickyFooterRowStyles(),Array.from(this._columnDefsByName.values()).reduce(e,!1)&&(this._stickyColumnStylesNeedReset=!0,this.updateStickyColumnStyles())}_setupStickyStyler(){let e=this._dir?this._dir.value:"ltr",t=this._injector;this._stickyStyler=new Et(this._isNativeHtmlTable,this.stickyCssClass,this._platform.isBrowser,this.needsPositionStickyOnElement,e,this,t),(this._dir?this._dir.change:E()).pipe(re(this._onDestroy)).subscribe(n=>{this._stickyStyler.direction=n,this.updateStickyColumnStyles()})}_setupVirtualScrolling(e){let t=typeof requestAnimationFrame<"u"?$t:Wt;this.viewChange.next({start:0,end:0}),e.renderedRangeStream.pipe(Kt(0,t),re(this._onDestroy)).subscribe(this.viewChange),e.attach({dataStream:this._dataStream,measureRangeSize:(n,i)=>this._measureRangeSize(n,i)}),Y([e.renderedContentOffset,this._headerRowStickyUpdates]).pipe(re(this._onDestroy)).subscribe(([n,i])=>{if(!(!i.sizes||!i.offsets||!i.elements))for(let r=0;r<i.elements.length;r++){let s=i.elements[r];if(s){let c=i.offsets[r],d=n!==0?Math.max(n-c,c):-c;for(let h of s)h.style.top=`${-d}px`}}}),Y([e.renderedContentOffset,this._footerRowStickyUpdates]).pipe(re(this._onDestroy)).subscribe(([n,i])=>{if(!(!i.sizes||!i.offsets||!i.elements))for(let r=0;r<i.elements.length;r++){let s=i.elements[r];if(s)for(let c of s)c.style.bottom=`${n+i.offsets[r]}px`}})}_getOwnDefs(e){return e.filter(t=>!t._table||t._table===this)}_updateNoDataRow(){let e=this._customNoDataRow||this._noDataRow;if(!e)return;let t=this._rowOutlet.viewContainer.length===0;if(t===this._isShowingNoDataRow)return;let n=this._noDataRowOutlet.viewContainer;if(t){let i=n.createEmbeddedView(e.templateRef),r=i.rootNodes[0];if(i.rootNodes.length===1&&r?.nodeType===this._document.ELEMENT_NODE){r.setAttribute("role","row"),r.classList.add(...e._contentClassNames);let s=r.querySelectorAll(e._cellSelector);for(let c=0;c<s.length;c++)s[c].classList.add(...e._cellClassNames)}}else n.clear();this._isShowingNoDataRow=t,this._changeDetectorRef.markForCheck()}_measureRangeSize(e,t){if(e.start>=e.end||t!=="vertical")return 0;let n=this.viewChange.value,i=this._rowOutlet.viewContainer;e.start<n.start||e.end>n.end;let r=e.start-n.start,s=e.end-e.start,c,d;for(let w=0;w<s;w++){let b=i.get(w+r);if(b&&b.rootNodes.length){c=d=b.rootNodes[0];break}}for(let w=s-1;w>-1;w--){let b=i.get(w+r);if(b&&b.rootNodes.length){d=b.rootNodes[b.rootNodes.length-1];break}}let h=c?.getBoundingClientRect?.(),p=d?.getBoundingClientRect?.();return h&&p?p.bottom-h.top:0}_virtualScrollEnabled(){return!this._disableVirtualScrolling&&this._virtualScrollViewport!=null}static \u0275fac=function(t){return new(t||a)};static \u0275cmp=(function(){let e=[[["caption"]],[["colgroup"],["col"]],"*"],t=["caption","colgroup, col","*"];function n(s,c){s&1&&T(0,2)}function i(s,c){s&1&&(u(0,"thead",0),k(1,1),m(),u(2,"tbody",0),k(3,2)(4,3),m(),u(5,"tfoot",0),k(6,4),m())}function r(s,c){s&1&&k(0,1)(1,2)(2,3)(3,4)}return C({type:a,selectors:[["cdk-table"],["table","cdk-table",""]],contentQueries:function(c,d,h){if(c&1&&pt(h,va,5)(h,be,5)(h,lt,5)(h,Le,5)(h,Tt,5),c&2){let p;B(p=z())&&(d._noDataRow=p.first),B(p=z())&&(d._contentColumnDefs=p),B(p=z())&&(d._contentRowDefs=p),B(p=z())&&(d._contentHeaderRowDefs=p),B(p=z())&&(d._contentFooterRowDefs=p)}},hostAttrs:[1,"cdk-table"],hostVars:2,hostBindings:function(c,d){c&2&&j("cdk-table-fixed-layout",d.fixedLayout)},inputs:{trackBy:"trackBy",dataSource:"dataSource",multiTemplateDataRows:[2,"multiTemplateDataRows","multiTemplateDataRows",F],fixedLayout:[2,"fixedLayout","fixedLayout",F],recycleRows:[2,"recycleRows","recycleRows",F]},outputs:{contentChanged:"contentChanged"},exportAs:["cdkTable"],features:[V([{provide:W,useExisting:a},{provide:Oe,useValue:null}])],ngContentSelectors:t,decls:5,vars:2,consts:[["role","rowgroup"],["headerRowOutlet",""],["rowOutlet",""],["noDataRowOutlet",""],["footerRowOutlet",""]],template:function(c,d){c&1&&(te(e),T(0),T(1,1),P(2,n,1,0),P(3,i,7,0)(4,r,4,0)),c&2&&(_(2),H(d._isServer?2:-1),_(),H(d._isNativeHtmlTable?3:4))},dependencies:[Ot,Nt,Pt,Lt],styles:[`.cdk-table-fixed-layout {
  table-layout: fixed;
}
`],encapsulation:2,changeDetection:1})})()}return a})();function it(a,o){return a.concat(Array.from(o))}function ga(a,o){let e=o.toUpperCase(),t=a.viewContainer.element.nativeElement;for(;t;){let n=t.nodeType===1?t.nodeName:null;if(n===e)return t;if(n==="TABLE")break;t=t.parentNode}return null}var wa=(()=>{class a extends Ht{stickyCssClass="mat-mdc-table-sticky";needsPositionStickyOnElement=!1;static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275cmp=(function(){let e=[[["caption"]],[["colgroup"],["col"]],"*"],t=["caption","colgroup, col","*"];function n(s,c){s&1&&T(0,2)}function i(s,c){s&1&&(u(0,"thead",0),k(1,1),m(),u(2,"tbody",2),k(3,3)(4,4),m(),u(5,"tfoot",0),k(6,5),m())}function r(s,c){s&1&&k(0,1)(1,3)(2,4)(3,5)}return C({type:a,selectors:[["mat-table"],["table","mat-table",""]],hostAttrs:[1,"mat-mdc-table","mdc-data-table__table"],hostVars:2,hostBindings:function(c,d){c&2&&j("mat-table-fixed-layout",d.fixedLayout)},exportAs:["matTable"],features:[V([{provide:Ht,useExisting:a},{provide:W,useExisting:a},{provide:Oe,useValue:null}]),y],ngContentSelectors:t,decls:5,vars:2,consts:[["role","rowgroup"],["headerRowOutlet",""],["role","rowgroup",1,"mdc-data-table__content"],["rowOutlet",""],["noDataRowOutlet",""],["footerRowOutlet",""]],template:function(c,d){c&1&&(te(e),T(0),T(1,1),P(2,n,1,0),P(3,i,7,0)(4,r,4,0)),c&2&&(_(2),H(d._isServer?2:-1),_(),H(d._isNativeHtmlTable?3:4))},dependencies:[Ot,Nt,Pt,Lt],styles:[`.mat-mdc-table-sticky {
  position: sticky !important;
}

mat-table {
  display: block;
}

mat-header-row {
  min-height: var(--%NS%mat-table-header-container-height, 56px);
}

mat-row {
  min-height: var(--%NS%mat-table-row-item-container-height, 52px);
}

mat-footer-row {
  min-height: var(--%NS%mat-table-footer-container-height, 52px);
}

mat-row, mat-header-row, mat-footer-row {
  display: flex;
  border-width: 0;
  border-bottom-width: 1px;
  border-style: solid;
  align-items: center;
  box-sizing: border-box;
}

mat-cell:first-of-type, mat-header-cell:first-of-type, mat-footer-cell:first-of-type {
  padding-left: 24px;
}
[dir=rtl] mat-cell:first-of-type:not(:only-of-type), [dir=rtl] mat-header-cell:first-of-type:not(:only-of-type), [dir=rtl] mat-footer-cell:first-of-type:not(:only-of-type) {
  padding-left: 0;
  padding-right: 24px;
}
mat-cell:last-of-type, mat-header-cell:last-of-type, mat-footer-cell:last-of-type {
  padding-right: 24px;
}
[dir=rtl] mat-cell:last-of-type:not(:only-of-type), [dir=rtl] mat-header-cell:last-of-type:not(:only-of-type), [dir=rtl] mat-footer-cell:last-of-type:not(:only-of-type) {
  padding-right: 0;
  padding-left: 24px;
}

mat-cell, mat-header-cell, mat-footer-cell {
  flex: 1;
  display: flex;
  align-items: center;
  overflow: hidden;
  word-wrap: break-word;
  min-height: inherit;
}

.mat-mdc-table {
  min-width: 100%;
  border: 0;
  border-spacing: 0;
  table-layout: auto;
  white-space: normal;
  background-color: var(--%NS%mat-table-background-color, var(--%NS%mat-sys-surface));
}

.mat-table-fixed-layout {
  table-layout: fixed;
}

.mdc-data-table__cell {
  box-sizing: border-box;
  overflow: hidden;
  text-align: start;
  text-overflow: ellipsis;
}

.mdc-data-table__cell,
.mdc-data-table__header-cell {
  padding: 0 16px;
}

.mat-mdc-header-row {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  height: var(--%NS%mat-table-header-container-height, 56px);
  color: var(--%NS%mat-table-header-headline-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-table-header-headline-font, var(--%NS%mat-sys-title-small-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-header-headline-line-height, var(--%NS%mat-sys-title-small-line-height));
  font-size: var(--%NS%mat-table-header-headline-size, var(--%NS%mat-sys-title-small-size, 14px));
  font-weight: var(--%NS%mat-table-header-headline-weight, var(--%NS%mat-sys-title-small-weight, 500));
}

.mat-mdc-row {
  height: var(--%NS%mat-table-row-item-container-height, 52px);
  color: var(--%NS%mat-table-row-item-label-text-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
}

.mat-mdc-row,
.mdc-data-table__content {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-table-row-item-label-text-font, var(--%NS%mat-sys-body-medium-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-row-item-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-table-row-item-label-text-size, var(--%NS%mat-sys-body-medium-size, 14px));
  font-weight: var(--%NS%mat-table-row-item-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}

.mat-mdc-footer-row {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  height: var(--%NS%mat-table-footer-container-height, 52px);
  color: var(--%NS%mat-table-row-item-label-text-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-table-footer-supporting-text-font, var(--%NS%mat-sys-body-medium-font, Roboto, sans-serif));
  line-height: var(--%NS%mat-table-footer-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-table-footer-supporting-text-size, var(--%NS%mat-sys-body-medium-size, 14px));
  font-weight: var(--%NS%mat-table-footer-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-table-footer-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}

.mat-mdc-header-cell {
  border-bottom-color: var(--%NS%mat-table-row-item-outline-color, var(--%NS%mat-sys-outline, rgba(0, 0, 0, 0.12)));
  border-bottom-width: var(--%NS%mat-table-row-item-outline-width, 1px);
  border-bottom-style: solid;
  letter-spacing: var(--%NS%mat-table-header-headline-tracking, var(--%NS%mat-sys-title-small-tracking));
  font-weight: inherit;
  line-height: inherit;
  box-sizing: border-box;
  text-overflow: ellipsis;
  overflow: hidden;
  outline: none;
  text-align: start;
}
.mdc-data-table__row:last-child > .mat-mdc-header-cell {
  border-bottom: none;
}

.mat-mdc-cell {
  border-bottom-color: var(--%NS%mat-table-row-item-outline-color, var(--%NS%mat-sys-outline, rgba(0, 0, 0, 0.12)));
  border-bottom-width: var(--%NS%mat-table-row-item-outline-width, 1px);
  border-bottom-style: solid;
  letter-spacing: var(--%NS%mat-table-row-item-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  line-height: inherit;
}
.mdc-data-table__row:last-child > .mat-mdc-cell {
  border-bottom: none;
}

.mat-mdc-footer-cell {
  letter-spacing: var(--%NS%mat-table-row-item-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}

mat-row.mat-mdc-row,
mat-header-row.mat-mdc-header-row,
mat-footer-row.mat-mdc-footer-row {
  border-bottom: none;
}

.mat-mdc-table tbody,
.mat-mdc-table tfoot,
.mat-mdc-table thead,
.mat-mdc-cell,
.mat-mdc-footer-cell,
.mat-mdc-header-row,
.mat-mdc-row,
.mat-mdc-footer-row,
.mat-mdc-table .mat-mdc-header-cell {
  background: inherit;
}

.mat-mdc-table mat-header-row.mat-mdc-header-row,
.mat-mdc-table mat-row.mat-mdc-row,
.mat-mdc-table mat-footer-row.mat-mdc-footer-cell {
  height: unset;
}

mat-header-cell.mat-mdc-header-cell,
mat-cell.mat-mdc-cell,
mat-footer-cell.mat-mdc-footer-cell {
  align-self: stretch;
}
`],encapsulation:2,changeDetection:1})})()}return a})(),ba=(()=>{class a extends rt{static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275dir=g({type:a,selectors:[["","matCellDef",""]],features:[V([{provide:rt,useExisting:a}]),y]})}return a})(),Da=(()=>{class a extends st{static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275dir=g({type:a,selectors:[["","matHeaderCellDef",""]],features:[V([{provide:st,useExisting:a}]),y]})}return a})();var Sa=(()=>{class a extends be{get name(){return this._name}set name(e){this._setNameInput(e)}_updateColumnCssClassName(){super._updateColumnCssClassName(),this._columnCssClassName.push(`mat-column-${this.cssClassFriendlyName}`)}static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275dir=g({type:a,selectors:[["","matColumnDef",""]],inputs:{name:[0,"matColumnDef","name"]},features:[V([{provide:be,useExisting:a}]),y]})}return a})(),xa=(()=>{class a extends ya{static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275dir=g({type:a,selectors:[["mat-header-cell"],["th","mat-header-cell",""]],hostAttrs:["role","columnheader",1,"mat-mdc-header-cell","mdc-data-table__header-cell"],features:[y]})}return a})();var Ra=(()=>{class a extends Ca{static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275dir=g({type:a,selectors:[["mat-cell"],["td","mat-cell",""]],hostAttrs:[1,"mat-mdc-cell","mdc-data-table__cell"],features:[y]})}return a})();var ka=(()=>{class a extends Le{static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275dir=g({type:a,selectors:[["","matHeaderRowDef",""]],inputs:{columns:[0,"matHeaderRowDef","columns"],sticky:[2,"matHeaderRowDefSticky","sticky",F]},features:[V([{provide:Le,useExisting:a}]),y]})}return a})();var Ma=(()=>{class a extends lt{static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275dir=g({type:a,selectors:[["","matRowDef",""]],inputs:{columns:[0,"matRowDefColumns","columns"],when:[0,"matRowDefWhen","when"]},features:[V([{provide:lt,useExisting:a}]),y]})}return a})(),Ea=(()=>{class a extends Ft{static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275cmp=C({type:a,selectors:[["mat-header-row"],["tr","mat-header-row",""]],hostAttrs:["role","row",1,"mat-mdc-header-row","mdc-data-table__header-row"],exportAs:["matHeaderRow"],features:[V([{provide:Ft,useExisting:a}]),y],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(t,n){t&1&&k(0,0)},dependencies:[de],encapsulation:2,changeDetection:1})}return a})();var Ia=(()=>{class a extends At{static \u0275fac=(()=>{let e;return function(n){return(e||(e=v(a)))(n||a)}})();static \u0275cmp=C({type:a,selectors:[["mat-row"],["tr","mat-row",""]],hostAttrs:["role","row",1,"mat-mdc-row","mdc-data-table__row"],exportAs:["matRow"],features:[V([{provide:At,useExisting:a}]),y],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(t,n){t&1&&k(0,0)},dependencies:[de],encapsulation:2,changeDetection:1})}return a})();var Ta=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275mod=L({type:a});static \u0275inj=N({imports:[ne]})}return a})(),li=9007199254740991,ct=class extends wt{_data;_renderData=new me([]);_filter=new me("");_internalPageChanges=new D;_renderChangesSubscription=null;filteredData;get data(){return this._data.value}set data(o){o=Array.isArray(o)?o:[],this._data.next(o),this._renderChangesSubscription||this._filterData(o)}get filter(){return this._filter.value}set filter(o){this._filter.next(o),this._renderChangesSubscription||this._filterData(this.data)}get sort(){return this._sort}set sort(o){this._sort=o,this._updateChangeSubscription()}_sort;get paginator(){return this._paginator}set paginator(o){this._paginator=o,this._updateChangeSubscription()}_paginator;sortingDataAccessor=(o,e)=>{let t=o[e];if(yn(t)){let n=Number(t);return n<li?n:t}return t};sortData=(o,e)=>{let t=e.active,n=e.direction;return!t||n==""?o:o.sort((i,r)=>{let s=this.sortingDataAccessor(i,t),c=this.sortingDataAccessor(r,t),d=typeof s,h=typeof c;d!==h&&(d==="number"&&(s+=""),h==="number"&&(c+=""));let p=0;return s!=null&&c!=null?s>c?p=1:s<c&&(p=-1):s!=null?p=1:c!=null&&(p=-1),p*(n=="asc"?1:-1)})};filterPredicate=(o,e)=>{let t=e.trim().toLowerCase();return Object.values(o).some(n=>`${n}`.toLowerCase().includes(t))};constructor(o=[]){super(),this._data=new me(o),this._updateChangeSubscription()}_updateChangeSubscription(){let o=this._sort?De(this._sort.sortChange,this._sort.initialized):E(null),e=this._paginator?De(this._paginator.page,this._internalPageChanges,this._paginator.initialized):E(null),t=this._data,n=Y([t,this._filter]).pipe($(([s])=>this._filterData(s))),i=Y([n,o]).pipe($(([s])=>this._orderData(s))),r=Y([i,e]).pipe($(([s])=>this._pageData(s)));this._renderChangesSubscription?.unsubscribe(),this._renderChangesSubscription=r.subscribe(s=>this._renderData.next(s))}_filterData(o){return this.filteredData=this.filter==null||this.filter===""?o:o.filter(e=>this.filterPredicate(e,this.filter)),this.paginator&&this._updatePaginator(this.filteredData.length),this.filteredData}_orderData(o){return this.sort?this.sortData(o.slice(),this.sort):o}_pageData(o){if(!this.paginator)return o;let e=this.paginator.pageIndex*this.paginator.pageSize;return o.slice(e,e+this.paginator.pageSize)}_updatePaginator(o){Promise.resolve().then(()=>{let e=this.paginator;if(e&&(e.length=o,e.pageIndex>0)){let t=Math.ceil(e.length/e.pageSize)-1||0,n=Math.min(e.pageIndex,t);n!==e.pageIndex&&(e.pageIndex=n,this._internalPageChanges.next())}})}connect(){return this._renderChangesSubscription||this._updateChangeSubscription(),this._renderData}disconnect(){this._renderChangesSubscription?.unsubscribe(),this._renderChangesSubscription=null}};var Fa=(()=>{class a{transform(e){return e?e.format("HH:mm"):"-"}static{this.\u0275fac=function(t){return new(t||a)}}static{this.\u0275pipe=on({name:"dayjsFormat",type:a,pure:!0})}}return a})();function mi(a,o){a&1&&(u(0,"th",12),f(1,"\u65E5\u4ED8"),m())}function ui(a,o){if(a&1&&(u(0,"td",13),f(1),m()),a&2){let e=o.$implicit;_(),_e(e.date)}}function hi(a,o){a&1&&(u(0,"th",12),f(1,"\u51FA\u52E4"),m())}function fi(a,o){if(a&1&&(u(0,"td",13),f(1),Me(2,"dayjsFormat"),m()),a&2){let e=o.$implicit;_(),_e(Ee(2,1,e.start))}}function pi(a,o){a&1&&(u(0,"th",12),f(1,"\u9000\u52E4"),m())}function gi(a,o){if(a&1&&(u(0,"td",13),f(1),Me(2,"dayjsFormat"),m()),a&2){let e=o.$implicit;_(),_e(Ee(2,1,e.finish))}}function _i(a,o){a&1&&(u(0,"th",12),f(1,"\u52E4\u52D9\u6642\u9593"),m())}function yi(a,o){if(a&1&&(u(0,"td",13),f(1),m()),a&2){let e=o.$implicit;_(),ye(" ",e.workingHour," ")}}function Ci(a,o){a&1&&(u(0,"th",12),f(1,"\u8ABF\u6574\u5206"),m())}function vi(a,o){if(a&1&&(u(0,"td",13),f(1),m()),a&2){let e=o.$implicit,t=ge();_(),_e(t.displayAdjustment(e))}}function wi(a,o){a&1&&(u(0,"th",12),f(1,"\u5DEE\u5206"),m())}function bi(a,o){if(a&1&&(u(0,"td",13),f(1),m()),a&2){let e=o.$implicit;_(),_e(e.difference)}}function Di(a,o){a&1&&(u(0,"th",12),f(1,"\u524A\u9664"),m())}function Si(a,o){if(a&1){let e=ht();u(0,"td",13)(1,"button",14),K("click",function(n){let i=mt(e).$implicit,r=ge();return ut(r.onClickDeleteButton(n,i))}),u(2,"mat-icon"),f(3,"delete"),m()()()}}function xi(a,o){a&1&&sn(0,"tr",15)}function Ri(a,o){if(a&1){let e=ht();u(0,"tr",16),K("click",function(){let n=mt(e).$implicit,i=ge();return ut(i.onClickRow(n))}),m()}}var Aa=(()=>{class a{constructor(){this.records=dn.required(),this.emitOnClickDelete=_t(),this.emitOnClickRow=_t(),this.displayedColumns=["date","start","finish","workingHour","adjustment","difference","delete"],this.dataSource=new ct([]),nn(()=>{this.dataSource.data=this.records()})}displayAdjustment(e){let{adjustment:t}=e,n=t.hour.toString().padStart(2,"0"),i=t.minute.toString().padStart(2,"0");return`${n}:${i}`}onClickRow(e){this.emitOnClickRow.emit(e)}onClickDeleteButton(e,t){e.stopPropagation(),this.emitOnClickDelete.emit(t.date)}static{this.\u0275fac=function(t){return new(t||a)}}static{this.\u0275cmp=C({type:a,selectors:[["app-attendance-table"]],inputs:{records:[1,"records"]},outputs:{emitOnClickDelete:"emitOnClickDelete",emitOnClickRow:"emitOnClickRow"},decls:24,vars:3,consts:[[3,"dataSource"],["matColumnDef","date"],["mat-header-cell","",4,"matHeaderCellDef"],["mat-cell","",4,"matCellDef"],["matColumnDef","start"],["matColumnDef","finish"],["matColumnDef","workingHour"],["matColumnDef","adjustment"],["matColumnDef","difference"],["matColumnDef","delete"],["mat-header-row","",4,"matHeaderRowDef"],["mat-row","","class","table-row",3,"click",4,"matRowDef","matRowDefColumns"],["mat-header-cell",""],["mat-cell",""],["mat-icon-button","",3,"click"],["mat-header-row",""],["mat-row","",1,"table-row",3,"click"]],template:function(t,n){t&1&&(u(0,"mat-table",0),G(1,1),x(2,mi,2,0,"th",2)(3,ui,2,1,"td",3),Q(),G(4,4),x(5,hi,2,0,"th",2)(6,fi,3,3,"td",3),Q(),G(7,5),x(8,pi,2,0,"th",2)(9,gi,3,3,"td",3),Q(),G(10,6),x(11,_i,2,0,"th",2)(12,yi,2,1,"td",3),Q(),G(13,7),x(14,Ci,2,0,"th",2)(15,vi,2,1,"td",3),Q(),G(16,8),x(17,wi,2,0,"th",2)(18,bi,2,1,"td",3),Q(),G(19,9),x(20,Di,2,0,"th",2)(21,Si,4,0,"td",3),Q(),x(22,xi,1,0,"tr",10)(23,Ri,1,0,"tr",11),m()),t&2&&(I("dataSource",n.dataSource),_(22),I("matHeaderRowDef",n.displayedColumns),_(),I("matRowDefColumns",n.displayedColumns))},dependencies:[Ye,Bn,Ta,wa,Da,ka,Sa,ba,Ma,xa,Ra,Ea,Ia,ha,Mt,Fa],styles:["mat-table[_ngcontent-%COMP%]{width:100%;display:table}mat-table[_ngcontent-%COMP%]   .table-row[_ngcontent-%COMP%]:hover{background:#f5f5f5;cursor:pointer}mat-table[_ngcontent-%COMP%]   .mat-column-date[_ngcontent-%COMP%]{width:10%}mat-table[_ngcontent-%COMP%]   .mat-column-start[_ngcontent-%COMP%]{width:10%}mat-table[_ngcontent-%COMP%]   .mat-column-finish[_ngcontent-%COMP%]{width:10%}mat-table[_ngcontent-%COMP%]   .mat-column-workingHour[_ngcontent-%COMP%]{width:15%}mat-table[_ngcontent-%COMP%]   .mat-column-adjustment[_ngcontent-%COMP%]{width:15%}mat-table[_ngcontent-%COMP%]   .mat-column-difference[_ngcontent-%COMP%]{width:15%}mat-table[_ngcontent-%COMP%]   .mat-column-delete[_ngcontent-%COMP%]{width:10%}"],changeDetection:1})}}return a})();var Pe=La(Pa());function ki(a,o){a&1&&(u(0,"mat-error"),f(1,"\u3053\u306E\u9805\u76EE\u306F\u5FC5\u9808\u3067\u3059"),m())}function Mi(a,o){a&1&&(u(0,"mat-error"),f(1,"\u9000\u52E4\u6642\u9593\u3092\u51FA\u52E4\u6642\u9593\u3088\u308A\u524D\u306B\u3067\u304D\u307E\u305B\u3093"),m())}function Ei(a,o){a&1&&(u(0,"mat-error"),f(1,"\u9000\u52E4\u6642\u9593\u3092\u51FA\u52E4\u6642\u9593\u3088\u308A\u524D\u306B\u3067\u304D\u307E\u305B\u3093"),m())}function Ii(a,o){a&1&&(u(0,"mat-error"),f(1,"\u3053\u306E\u9805\u76EE\u306F\u5FC5\u9808\u3067\u3059"),m())}function Ti(a,o){a&1&&(u(0,"mat-error"),f(1,"\u5024\u304C\u5927\u304D\u3059\u304E\u307E\u3059"),m())}function Fi(a,o){a&1&&(u(0,"mat-error"),f(1,"\u5024\u304C\u5C0F\u3055\u3059\u304E\u307E\u3059"),m())}function Ai(a,o){a&1&&(u(0,"mat-error"),f(1,"\u3053\u306E\u9805\u76EE\u306F\u5FC5\u9808\u3067\u3059"),m())}function Ni(a,o){a&1&&(u(0,"mat-error"),f(1,"\u5024\u304C\u5927\u304D\u3059\u304E\u307E\u3059"),m())}function Oi(a,o){a&1&&(u(0,"mat-error"),f(1,"\u5024\u304C\u5C0F\u3055\u3059\u304E\u307E\u3059"),m())}var Na=(()=>{class a{constructor(){this.dialogRef=l(we),this.dialogData=l(kt),this.HOUR=23,this.MINUTE=59,this.startFormControl=new Ne("",{nonNullable:!0,validators:[ae.required]}),this.finishFormControl=new Ne(null,{nonNullable:!1}),this.deltaHourFormControl=new Ne(0,{nonNullable:!0,validators:[ae.required,ae.min(-this.HOUR),ae.max(this.HOUR)]}),this.deltaMinuteFormControl=new Ne(0,{nonNullable:!0,validators:[ae.required,ae.min(-this.MINUTE),ae.max(this.MINUTE)]}),this.formGroup=new On({start:this.startFormControl,finish:this.finishFormControl,deltaHour:this.deltaHourFormControl,deltaMinute:this.deltaMinuteFormControl})}ngOnInit(){this.startFormControl.setValue(this.dialogData.start.format("HH:mm"));let e=this.dialogData.finish;this.finishFormControl.setValue(e?.format("HH:mm")??null),this.deltaHourFormControl.setValue(this.dialogData.hour),this.deltaMinuteFormControl.setValue(this.dialogData.minute),this.formGroup.setValidators(this.validateFormGroup())}onClickUpdateButton(){let e=this.formGroup.getRawValue();this.dialogRef.close({date:this.dialogData.date,start:(0,Pe.default)(`${this.dialogData.date} ${e.start}`),finish:e.finish&&(0,Pe.default)(`${this.dialogData.date} ${e.finish}`),hour:e.deltaHour,minute:e.deltaMinute})}onClickCloseButton(){this.dialogRef.close(null)}validateFormGroup(){return e=>{let{start:t,finish:n}=e.getRawValue();if(n==null)return this.startFormControl.setErrors(null),this.finishFormControl.setErrors(null),null;let i=(0,Pe.default)(`${this.dialogData.date} ${t}`);return(0,Pe.default)(`${this.dialogData.date} ${n}`).diff(i)<0?(this.startFormControl.setErrors({failedValue:!0}),this.finishFormControl.setErrors({failedValue:!0}),{failedValue:!0}):(this.startFormControl.setErrors(null),this.finishFormControl.setErrors(null),null)}}static{this.\u0275fac=function(t){return new(t||a)}}static{this.\u0275cmp=C({type:a,selectors:[["app-edit-form-dialog"]],decls:36,vars:14,consts:[[1,"p-2"],["mat-dialog-title",""],[1,"grid","justify-content-center","gap-3","p-2"],[1,"col-12"],[1,"grid"],["appearance","outline",1,"col-6"],["matInput","","type","time",3,"formControl"],["matInput","","type","number",3,"formControl","max","min"],["mat-button","",3,"click"],["mat-button","",3,"click","disabled"]],template:function(t,n){t&1&&(u(0,"div",0)(1,"div",1),f(2),m(),u(3,"mat-dialog-content",2)(4,"div",3)(5,"div",4)(6,"mat-form-field",5)(7,"mat-label"),f(8,"\u51FA\u52E4\u6642\u9593"),m(),u(9,"input",6),Re(),m(),P(10,ki,2,0,"mat-error")(11,Mi,2,0,"mat-error"),m(),u(12,"mat-form-field",5)(13,"mat-label"),f(14,"\u9000\u52E4\u6642\u9593"),m(),u(15,"input",6),Re(),m(),P(16,Ei,2,0,"mat-error"),m()()(),u(17,"mat-form-field",5)(18,"mat-label"),f(19,"\u8ABF\u6574(\u6642\u9593)"),m(),u(20,"input",7),Re(),m(),P(21,Ii,2,0,"mat-error")(22,Ti,2,0,"mat-error")(23,Fi,2,0,"mat-error"),m(),u(24,"mat-form-field",5)(25,"mat-label"),f(26,"\u8ABF\u6574(\u5206)"),m(),u(27,"input",7),Re(),m(),P(28,Ai,2,0,"mat-error")(29,Ni,2,0,"mat-error")(30,Oi,2,0,"mat-error"),m()(),u(31,"mat-dialog-actions")(32,"button",8),K("click",function(){return n.onClickCloseButton()}),f(33,"\u30AD\u30E3\u30F3\u30BB\u30EB"),m(),u(34,"button",9),K("click",function(){return n.onClickUpdateButton()}),f(35,"\u66F4\u65B0"),m()()()),t&2&&(_(2),ye("\u7DE8\u96C6 (",n.dialogData.date,")"),_(7),I("formControl",n.startFormControl),ke(),_(),H(n.startFormControl.hasError("required")?10:n.startFormControl.hasError("failedValue")?11:-1),_(5),I("formControl",n.finishFormControl),ke(),_(),H(n.finishFormControl.hasError("failedValue")?16:-1),_(4),I("formControl",n.deltaHourFormControl)("max",n.HOUR)("min",-n.HOUR),ke(),_(),H(n.deltaHourFormControl.hasError("required")?21:n.deltaHourFormControl.hasError("max")?22:n.deltaHourFormControl.hasError("min")?23:-1),_(6),I("formControl",n.deltaMinuteFormControl)("max",n.MINUTE)("min",-n.MINUTE),ke(),_(),H(n.deltaMinuteFormControl.hasError("required")?28:n.deltaMinuteFormControl.hasError("max")?29:n.deltaMinuteFormControl.hasError("min")?30:-1),_(6),I("disabled",n.formGroup.invalid))},dependencies:[oa,na,ia,aa,Ye,En,Un,Vn,zn,jn,$n,Wn,Hn,Tn,Ln,Nn,An,Fn,Pn],encapsulation:2,changeDetection:1})}}return a})();var Li=()=>[],Oa=(()=>{class a{constructor(){this.snackbar=l(In),this.dialog=l(tt),this.internalFacade=l(Gn),this.records$=this.internalFacade.recordsConvertToDate$}onClickRow(e){let t=this.dialog.open(Na,{height:"360px",width:"600px",disableClose:!0,data:{date:e.date,start:e.start,finish:e.finish,hour:e.adjustment.hour,minute:e.adjustment.minute}}).afterClosed().pipe(oe(n=>n!=null)).subscribe(n=>{this.internalFacade.updateAttendanceData(n),this.snackbar.open("\u66F4\u65B0\u3057\u307E\u3057\u305F","Done",{duration:3e3}),t.unsubscribe()})}onClickDeleteButton(e){this.internalFacade.deleteAttendanceData(e),this.snackbar.open("\u524A\u9664\u3057\u307E\u3057\u305F","Done",{duration:3e3})}static{this.\u0275fac=function(t){return new(t||a)}}static{this.\u0275cmp=C({type:a,selectors:[["app-home"]],decls:3,vars:4,consts:[[1,"p-2"],[3,"emitOnClickRow","emitOnClickDelete","records"]],template:function(t,n){t&1&&(u(0,"mat-card",0)(1,"app-attendance-table",1),Me(2,"async"),K("emitOnClickRow",function(r){return n.onClickRow(r)})("emitOnClickDelete",function(r){return n.onClickDeleteButton(r)}),m()()),t&2&&(_(),I("records",Ee(2,1,n.records$)??cn(3,Li)))},dependencies:[Aa,qn,Qn,mn],encapsulation:2,changeDetection:1})}}return a})();var vs=[{path:"",component:Oa}];export{vs as routes};
