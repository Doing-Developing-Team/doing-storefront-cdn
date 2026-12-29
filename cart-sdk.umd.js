/*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE */
(function(e,t){typeof exports==`object`&&typeof module<`u`?module.exports=t():typeof define==`function`&&define.amd?define([],t):(e=typeof globalThis<`u`?globalThis:e||self,e.DOMPurify=t())})(this,function(){"use strict";function e(e,t){this.v=e,this.k=t}function t(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function n(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(Array.isArray(e)&&(n==null||n===(typeof Symbol<`u`&&[][Symbol.iterator])||n===[][`@@iterator`]))return e;if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&(o=n.return)!=null&&(o=o.call(n),Object(o)!==o))return}finally{if(l)throw i}}return s}}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function r(e,t){return n(e,t)||i(e,t)||function(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function i(e,n){if(e){if(typeof e==`string`)return t(e,n);var r={}.toString.call(e).slice(8,-1);return r===`Object`&&e.constructor&&(r=e.constructor.name),r===`Map`||r===`Set`?Array.from(e):r===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?t(e,n):void 0}}function a(t){var n,r;function i(n,r){try{var o=t[n](r),s=o.value,c=s instanceof e;Promise.resolve(c?s.v:s).then(function(e){if(c){var r=n===`return`&&s.k?n:`next`;if(!s.k||e.done)return i(r,e);e=t[r](e).value}a(!!o.done,e)},function(e){i(`throw`,e)})}catch(e){a(2,e)}}function a(e,t){e===2?n.reject(t):n.resolve({value:t,done:e}),(n=n.next)?i(n.key,n.arg):r=null}this._invoke=function(e,t){return new Promise(function(a,o){var s={key:e,arg:t,resolve:a,reject:o,next:null};r?r=r.next=s:(n=r=s,i(e,t))})},typeof t.return!=`function`&&(this.return=void 0)}a.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},a.prototype.next=function(e){return this._invoke(`next`,e)},a.prototype.throw=function(e){return this._invoke(`throw`,e)},a.prototype.return=function(e){return this._invoke(`return`,e)};let o=Object.entries,s=Object.keys,c=Object.setPrototypeOf,l=Object.getPrototypeOf,u=Object.getOwnPropertyDescriptor,d=Object.freeze,f=Object.seal,p=Object.create,m=Reflect.apply,ee=Reflect.construct,h={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},g=A(Array.prototype.forEach),te=A(Array.prototype.lastIndexOf),ne=A(Array.prototype.pop),_=A(Array.prototype.push),re=A(Array.prototype.slice),ie=A(Array.prototype.splice),v=Array.isArray,ae=j(Set),oe=A(Set.prototype.add),se=A(Set.prototype.has),ce=A(Set.prototype.delete),le=j(Map),ue=A(Map.prototype.get),y=A(Map.prototype.set),b=A(String.prototype.toLowerCase),de=A(String.prototype.toString),et=A(String.prototype.match),x=A(String.prototype.replace),S=A(String.prototype.indexOf),tt=A(String.prototype.trim),C=A(Number.prototype.toString),nt=A(Boolean.prototype.toString),w=typeof BigInt>`u`?null:A(BigInt.prototype.toString),T=typeof Symbol>`u`?null:A(Symbol.prototype.toString),E=A(Object.prototype.hasOwnProperty),D=A(Object.prototype.toString),rt=RegExp.prototype.test,O=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),m(rt,e,[t])},k=j(TypeError);function A(e){return function(t){var n=[...arguments].slice(1);return m(e,t,n)}}function j(e){return function(){return ee(e,[...arguments])}}function M(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:b;if(c(e,null),!v(t))return e;let r=t.length;for(;r--;){let i=t[r];e[typeof i==`string`?n(i):i]=!0}return e}function it(e){let t=[];for(let n=0;n<e.length;n++)t[n]=E(e,n)?e[n]:null;return t}function at(e){let t=p(null);for(let i of o(e)){var n=r(i,2);let e=n[0],a=n[1];t[e]=v(a)?it(a):a&&typeof a==`object`&&a.constructor===Object?at(a):a}return t}function ot(e){let t=p(null),n=s(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function st(e){switch(typeof e){case`string`:return e;case`number`:return C(e);case`boolean`:return nt(e);case`bigint`:return w?w(e):`0`;case`symbol`:return T?T(e):`Symbol()`;case`undefined`:return D(e);case`function`:case`object`:{if(e===null)return D(e);let t=e,n=N(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:D(e)}return D(e)}default:return D(e)}}function N(e,t){for(;e!==null;){let n=u(e,t);if(n){if(n.get)return A(n.get);if(typeof n.value==`function`)return A(n.value)}e=l(e)}return function(){return null}}function ct(e,t){for(;e!==null;){let n=u(e,t);if(n)return n.get?A(n.get):null;e=l(e)}return null}function lt(e){if(!e)return!1;try{return O(e,``),!0}catch(e){return!1}}let ut=d(/* @__PURE__ */ `a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),dt=d(/* @__PURE__ */ `svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),en=d([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),tn=d([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),nn=d(/* @__PURE__ */ `math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),rn=d([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`none`]),an=d([`#text`]),on=d(/* @__PURE__ */ `accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),sn=d(/* @__PURE__ */ `accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),cn=d(/* @__PURE__ */ `accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),ln=d([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),un=f(/{{[\w\W]*|^[\w\W]*}}/g),dn=f(/<%[\w\W]*|^[\w\W]*%>/g),er=f(/\${[\w\W]*/g),tr=f(/{{|}}|\${|<%|%>/),nr=f(/[{}%$<]+$/g),rr=f(/[^\t\n\f\r ]/),ir=f(/\u0000/g),ar=f(/^data-[\-\w.\u00B7-\uFFFF]+$/),or=f(/^aria-[\-\w]+$/),sr=f(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),cr=f(/^(?:\w+script|data):/i),lr=f(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),ur=f(/^html$/i),dr=f(/^[a-z][.\w]*(-[.\w]+)+$/i),ei=f(/<[/\w!]/g),ti=f(/<[/\w]/g),ni=f(/<[/\w]|^-?>|--!?>|<!-$/g),ri=f(/<\/no(script|embed|frames)/i),ii=f(/\/>/i),ai=f(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),oi=f(/^[\r\n\t ]+/);function si(e){let t=e.getAttributes,n=e.getChildNodes,r=e.getParentNode,i=e.getShadowRoot,a=e.removeChild,o=e.MutationObserver,s=e.readNodeType,c=e.readNodeName,l=e.isDocumentFragment,u=e.stripAttributeNode,d=e.isPatchLinkageAttribute,f=e.transformCase,p=e.isAllowedAttribute,m=e.isSafeForXml,ee=e.getRemoved,te=e.createNodeIterator,ne=e.sanitizeNode,ie=e.runShadowNodeHooks,v=null,b=null,de=function(){return{visitedNodes:v,returnCounts:b}},et=function(){v=ae(),b=le()},x=function(e){v=e.visitedNodes,b=e.returnCounts},S=function(e,t){let r=arguments.length>2&&arguments[2]!==void 0&&arguments[2],a=[e];for(;a.length>0;){let e=a.pop();if(t(e)===!1)continue;if(r&&s(e)===h.element){let t=i(e);l(t)&&a.push(t)}let o=n(e);if(o)for(let e=o.length-1;e>=0;--e)a.push(o[e])}},tt=function(e,n){let r=t(e);if(r)for(let t=r.length-1;t>=0;--t){let i=r[t],a=i&&i.name;typeof a==`string`&&!(n&&p(a))&&u(e,i,a)}},C=function(e){S(e,e=>{s(e)===h.element&&tt(e,!0)})},nt=function(e){C(e);let t=n(e);t&&g(re(t),t=>{try{a(e,t)}catch(e){}}),s(e)===h.element&&tt(e,!1)},w=function(e){let t=[];return S(e,e=>{t.push(e)},!0),t},T=function(e){let t=null;return o&&g(e,e=>{s(e)===h.element&&f(c(e))===`selectedcontent`&&(t=t||new o(()=>void 0),t.observe(e,{childList:!0}))}),t},E=function(e){g(e.takeRecords(),e=>{g(e.addedNodes,C),g(e.removedNodes,C)}),e.disconnect()},D=function(e,t){let n=ae();g(w(e),e=>{s(e)===h.element&&oe(n,e)}),g(t,e=>{s(e)===h.element&&!se(n,e)&&tt(e,!0)})},rt=function(e,t){let n=!1;return g(ee(),t=>{t.element&&(n=n||t.element===e,C(t.element))}),D(e,t),n},A=function(e,t){nt(e),rt(e,t)},j=`the tree kept changing during in-place sanitization; refusing to return it`,M=function(e){if(!v)return;oe(v,e);let t=ue(b,e);if(t!==void 0){if(t>=8)throw k(j);y(b,e,t+1)}},it=function(e){v&&(ce(v,e),ue(b,e)===void 0&&y(b,e,0))},at=function(e,t,n,r){let i=te(e),a;for(;a=i.nextNode();)se(r,a)&&!se(v,a)&&(t&&ie(a),ne(a,n))};return{saveTracking:de,startTracking:et,restoreTracking:x,markVisited:M,unmarkVisited:it,neutralizeSubtree:C,neutralizePatchLinkage:function(e){m()&&S(e,t=>{let n=s(t);if(n===h.processingInstruction||n===h.comment&&O(ti,t.data)){let n=t===e?null:r(t);return n&&(_(ee(),{element:t}),a(n,t)),!1}if(n===h.element){let e=t,n=f(c(t));try{e.hasAttribute&&e.hasAttribute(`patchsrc`)&&e.removeAttribute(`patchsrc`),e.hasAttribute&&e.hasAttribute(`for`)&&d(`for`,n)&&e.removeAttribute(`for`)}catch(e){}}return!0})},collectLiveNodes:w,observeMirrorTargets:T,neutralizeMirrorCopies:E,sanitizeUnvisitedNodes:function(e,t){let n=v,r=null,i=()=>(r||(r=ae(),g(t,e=>{oe(r,e)})),r);for(let t=0;;t++){let r=w(e),a=[e],o=!1;if(g(r,e=>{s(e)===h.documentFragment?_(a,e):!o&&!se(n,e)&&(o=se(i(),e))}),!o)return;if(t>=8)throw k(j);g(a,(t,n)=>{at(t,n>0,e,i())})}},neutralizeDiscarded:rt,failClosed:A}}let ci=d(M({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),li=d(M({},[`textarea`,`title`])),ui=d(M({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),di=function(){return typeof window>`u`?null:window},ea=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch(e){return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},ta=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},P=function(e,t,n,r){return E(e,t)&&v(e[t])?M(r.base?ot(r.base):{},e[t],r.transform):n},na=function(e,t,n){let r=E(e,t)?e[t]:void 0;return r&&typeof r==`object`?at(r):n};function ra(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:di(),t=e=>ra(e);if(t.version=`3.5.2`,t.removed=[],!e||!e.document||e.document.nodeType!==h.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=e.HTMLTemplateElement,a=e.Node,o=e.Element,s=e.NodeFilter,c=e.DOMParser,l=e.MutationObserver,u=e.trustedTypes,m=o.prototype,ee=N(m,`removeChild`),ce=N(m,`removeAttributeNode`),le=N(m,`nextSibling`),ue=N(m,`closest`),y=N(m,`childNodes`),C=N(m,`parentNode`),nt=N(m,`shadowRoot`),w=N(m,`attributes`),T=a&&a.prototype?N(a.prototype,`nodeType`):null,D=a&&a.prototype?N(a.prototype,`nodeName`):null,rt=a&&a.prototype?N(a.prototype,`ownerDocument`):null,A=function(e){return T?T(e):e.nodeType},j=function(e){return D?D(e):e.nodeName},it=r.currentScript,ti=it&&D&&b(D(it))===`script`?it:null,ia=ct(m,`namespaceURI`),aa=function(e){return ia?ia(e):e.namespaceURI},oa=function(e){return A(e)===h.element?w(e):null};if(typeof i==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let F,I=``,sa,ca=!1,la=0,ua=function(){if(la>0)throw k(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},da=function(e,t){ua(),la++;try{return F[e](t)}finally{la--}},eo=function(e){return da(`createHTML`,e)},to=function(e){return da(`createScriptURL`,e)},no=function(e){return F&&dc?eo(e):e},ro=function(){return ca||(sa=ea(u,ti),ca=!0),sa},io=n,ao=io.implementation,oo=io.createNodeIterator,so=io.createDocumentFragment,co=io.getElementsByTagName,lo=r.importNode,L=ta();t.isSupported=!!ao&&typeof ao.createDocument==`function`;let uo=un,es=dn,ts=er,ns=ar,rs=or,is=cr,as=lr,os=dr,ss=sr,R=null,cs=M({},[...ut,...dt,...en,...nn,...an]),z=null,ls=M({},[...on,...sn,...cn,...ln]),B=null,us=null,ds=null,ec=null,tc=null,nc=!0,rc=!0,ic=!1,ac=!0,V=!1,H=!0,U=!1,oc=!1,sc=null,cc=null,lc=!1,W=!1,uc=!1,dc=!1,el=!0,tl=!1,nl=`user-content-`,rl=!0,il=!1,G=null,al=!1,K=null,ol=M({},/* @__PURE__ */ `annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),sl=null,cl=M({},[`audio`,`video`,`img`,`source`,`image`,`track`]),ll=null,ul=M({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),dl=`http://www.w3.org/1998/Math/MathML`,eu=`http://www.w3.org/2000/svg`,q=`http://www.w3.org/1999/xhtml`,tu=q,nu=null,ru=M({},[dl,eu,q],de),iu=d(M({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),au=null,ou=d(M({},[`annotation-xml`])),su=null,cu=d(p(null)),lu=M({},[`title`,`style`,`font`,`a`,`script`]),J=null,uu=[`application/xhtml+xml`,`text/html`],Y=null,du=null,ed=null,td=n.createElement(`form`),nd=function(e){return e instanceof RegExp||e instanceof Function},rd=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=at(e),J=uu.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,Y=J===`application/xhtml+xml`?de:b,R=P(e,`ALLOWED_TAGS`,cs,{transform:Y}),z=P(e,`ALLOWED_ATTR`,ls,{transform:Y}),nu=P(e,`ALLOWED_NAMESPACES`,ru,{transform:de}),ll=P(e,`ADD_URI_SAFE_ATTR`,ul,{transform:Y,base:ul}),sl=P(e,`ADD_DATA_URI_TAGS`,cl,{transform:Y,base:cl}),K=P(e,`FORBID_CONTENTS`,ol,{transform:Y}),us=P(e,`FORBID_TAGS`,p(null),{transform:Y}),ds=P(e,`FORBID_ATTR`,p(null),{transform:Y}),al=E(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?at(e.USE_PROFILES):e.USE_PROFILES:!1,nc=e.ALLOW_ARIA_ATTR!==!1,rc=e.ALLOW_DATA_ATTR!==!1,ic=e.ALLOW_UNKNOWN_PROTOCOLS||!1,ac=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,V=e.SAFE_FOR_TEMPLATES||!1,H=e.SAFE_FOR_XML!==!1,U=e.WHOLE_DOCUMENT||!1,W=e.RETURN_DOM||!1,uc=e.RETURN_DOM_FRAGMENT||!1,dc=e.RETURN_TRUSTED_TYPE||!1,lc=e.FORCE_BODY||!1,el=e.SANITIZE_DOM!==!1,tl=e.SANITIZE_NAMED_PROPS||!1,rl=e.KEEP_CONTENT!==!1,il=e.IN_PLACE||!1,ss=lt(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:sr,tu=typeof e.NAMESPACE==`string`?e.NAMESPACE:q,au=na(e,`MATHML_TEXT_INTEGRATION_POINTS`,iu),su=na(e,`HTML_INTEGRATION_POINTS`,ou);let t=na(e,`CUSTOM_ELEMENT_HANDLING`,cu);if(B=p(null),E(t,`tagNameCheck`)&&nd(t.tagNameCheck)&&(B.tagNameCheck=t.tagNameCheck),E(t,`attributeNameCheck`)&&nd(t.attributeNameCheck)&&(B.attributeNameCheck=t.attributeNameCheck),E(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(B.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),f(B),V&&(rc=!1),uc&&(W=!0),al&&((E(e,`ALLOWED_TAGS`)||E(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),R=M({},an),z=p(null),al.html===!0&&(M(R,ut),M(z,on)),al.svg===!0&&(M(R,dt),M(z,sn),M(z,ln)),al.svgFilters===!0&&(M(R,en),M(z,sn),M(z,ln)),al.mathMl===!0&&(M(R,nn),M(z,cn),M(z,ln))),ec=null,tc=null,E(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?ec=e.ADD_TAGS:v(e.ADD_TAGS)&&(R===cs&&(R=ot(R)),M(R,e.ADD_TAGS,Y))),E(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?tc=e.ADD_ATTR:v(e.ADD_ATTR)&&(z===ls&&(z=ot(z)),M(z,e.ADD_ATTR,Y))),E(e,`ADD_FORBID_CONTENTS`)&&v(e.ADD_FORBID_CONTENTS)&&(K===ol&&(K=ot(K)),M(K,e.ADD_FORBID_CONTENTS,Y)),rl&&(R[`#text`]=!0),U&&M(R,[`html`,`head`,`body`]),R.table&&(R.tbody=!0,delete us.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw k(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw k(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=F;F=e.TRUSTED_TYPES_POLICY;try{I=eo(``)}catch(e){throw F=t,e}}else e.TRUSTED_TYPES_POLICY===null?(F=void 0,I=``):(F===void 0&&(F=ro()),F&&typeof I==`string`&&(I=eo(``)));du=d(e)},id=M({},[...dt,...en,...tn]),ad=M({},[...nn,...rn]),od=function(e,t,n){return t===q?e===`svg`:t===dl?e===`svg`&&(n===`annotation-xml`||au[n]):!!id[e]},sd=function(e,t,n){return t===q?e===`math`:t===eu?e===`math`&&su[n]:!!ad[e]},cd=function(e,t,n){return t===eu&&!su[n]||t===dl&&!au[n]?!1:!ad[e]&&(lu[e]||!id[e])},ld=function(e){let t=aa(e),n=b(j(e)),r=C(e),i=tu,a=`template`;return r&&A(r)===h.element&&(i=aa(r),a=b(j(r))),nu[t]?t===eu?od(n,i,a):t===dl?sd(n,i,a):t===q?cd(n,i,a):J===`application/xhtml+xml`:!1},X=function(e){_(t.removed,{element:e}),Q.unmarkVisited(e);let n=e?C(e):null;if(!n)throw k(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`);ee(n,e)},ud=function(e,t,n){try{ce(e,t)}catch(t){try{e.removeAttribute(n)}catch(e){}}},Z=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch(e){r=null}if(_(t.removed,{attribute:r||null,from:n}),r)ud(n,r,e);else try{n.removeAttribute(e)}catch(e){}if(e===`is`){if(W||uc)try{X(n)}catch(e){}else try{n.setAttribute(e,``)}catch(e){}}},dd=function(e,t){return H?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},Q=si({getAttributes:w,getChildNodes:y,getParentNode:C,getShadowRoot:nt,removeChild:ee,MutationObserver:l,readNodeType:A,readNodeName:j,isDocumentFragment:e=>tp(e),stripAttributeNode:ud,isPatchLinkageAttribute:dd,transformCase:e=>Y(e),isAllowedAttribute:e=>!!z[Y(e)],isSafeForXml:()=>H,getRemoved:()=>t.removed,createNodeIterator:e=>nf(e),sanitizeNode(e,t){am(e,t)},runShadowNodeHooks(e){$(L.uponSanitizeShadowNode,e,null)}}),ef=function(e){let t=y(e)[0];t&&b(j(t))===`remove`&&X(t)},tf=function(e){let t=null,r=null;if(lc)e=`<remove></remove>`+e;else{let t=et(e,oi);r=t&&t[0]}J===`application/xhtml+xml`&&tu===q&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=F?eo(e):e;if(tu===q)try{t=new c().parseFromString(i,J)}catch(e){}if(!t||!t.documentElement){t=ao.createDocument(tu,`template`,null);try{t.documentElement.innerHTML=i}catch(e){}}let a=t.body||t.documentElement;return lc&&ef(a),e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),tu===q?co.call(t,U?`html`:`body`)[0]:U?t.documentElement:a},nf=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=rt?rt(e):e.ownerDocument;return oo.call(n||e,e,(t?0:s.SHOW_ELEMENT)|s.SHOW_COMMENT|s.SHOW_TEXT|s.SHOW_PROCESSING_INSTRUCTION|s.SHOW_CDATA_SECTION,null)},rf=function(e){return e=x(e,uo,` `),e=x(e,es,` `),e=x(e,ts,` `)},af=function(e){var t;uf(e);let n=(t=e.querySelectorAll)==null?void 0:t.call(e,`template`);n&&g(n,e=>{tp(e.content)&&af(e.content)})},of=M({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),sf=function(e){var t;if(J===`application/xhtml+xml`)return;let n=(t=e.querySelectorAll)==null?void 0:t.call(e,`table,tbody,thead,tfoot,tr,colgroup`);n&&n.length!==0&&g(n,t=>{g(re(y(t)),n=>{let r=A(n);if(!(r===h.text?O(rr,n.data):r===h.element&&!of[b(j(n))]))return;let i=t;for(;i&&b(j(i))!==`table`;)i=i===e?null:C(i);let a=i&&i!==e?C(i):null;if(a)try{a.insertBefore(n,i)}catch(e){}})})},cf=function(e){var t;if(J===`application/xhtml+xml`)return!1;let n=(t=e.querySelectorAll)==null?void 0:t.call(e,`caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr`);if(!n||n.length===0)return!1;let r=!1;return g(n,e=>{if(r)return;let t=C(e),n=t&&A(t)===h.element?ue(t,`table,caption,td,th`):null;n&&b(j(n))!==`table`&&(r=!0)}),r},lf=function(e,t){return S(e,`{`)!==-1&&S(t,`{`)!==-1||S(e,`}`)!==-1&&S(t,`}`)!==-1||S(e,`$`)!==-1&&S(t,`{`)!==-1||S(e,`<`)!==-1&&S(t,`%`)!==-1||S(e,`%`)!==-1&&S(t,`>`)!==-1},uf=function(e){sf(e),e.normalize();let t=nf(e,!0),n=null,r=[],i=``,a=``,o=t.nextNode();for(;o;){let e=o.data;if(O(ir,e)&&(e=x(e,ir,``),o.data=e),O(tr,e)&&(e=rf(e),o.data=e),e&&A(o)===h.text){let t=e[0],s=e.slice(-1);if(S(`{}%$<`,s)!==-1&&(i+=s,_(r,o)),S(`{}%>`,t)!==-1&&(a+=t),n){let t=n.data,r=t[t.length-1]+e[0];O(tr,r)&&(n.data=rf(t+e[0]))}n=o}o=t.nextNode()}lf(i,a)&&cf(e)&&g(r,e=>{e.data=x(e.data,nr,``)})},df=function(e){let t=D?D(e):null;return typeof t!=`string`||Y(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==w(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==T(e)||e.childNodes!==y(e)},ep=function(e){if(!T||typeof e!=`object`||!e)return null;try{let t=T(e);return typeof t==`number`?t:null}catch(e){return null}},tp=function(e){return ep(e)===h.documentFragment},np=function(e){return ep(e)!==null};function $(e,n,r){e.length!==0&&g(e,e=>{e.call(t,n,r,du)})}let rp=function(e,t){let n=!!ui[t],r=!!ci[t];return!n&&!r&&!li[t]||aa(e)!==q?!1:n?e.hasChildNodes():np(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&O(ei,e.textContent)},ip=function(e,t,n,r){return!!(H&&n===h.element&&(t!==`body`||C(e)!==r)&&e.hasChildNodes()&&!np(e.firstElementChild)&&O(ei,e.textContent)&&O(ei,e.innerHTML)||H&&n===h.element&&rp(e,t)||n===h.processingInstruction||H&&n===h.comment&&O(ni,e.data))},ap=function(e,t){return e instanceof RegExp?O(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},op=function(e,t,n){if(!us[t]&&em(t)&&ap(B.tagNameCheck,t))return!1;if(rl&&!K[t]&&!K[b(t)]){let t=C(e),r=y(e);if(r&&t&&e!==n){let n=r.length;for(let i=n-1;i>=0;--i)t.insertBefore(r[i],le(e))}}return X(e),!0},sp=function(e,t,n,r){return e.length===0?t:t===n||t===r?ot(t):t},cp=function(e,t){return e===t||C(e)!==null?!1:(il&&Q.neutralizeSubtree(e),Q.unmarkVisited(e),!0)},lp=function(e,n){if(Q.markVisited(e),$(L.beforeSanitizeElements,e,null),cp(e,n))return!0;if(df(e))return X(e),!0;let r=Y(j(e)),i=A(e);if(R=sp(L.uponSanitizeElement,R,cs,sc),$(L.uponSanitizeElement,e,{tagName:r,allowedTags:R}),cp(e,n))return!0;if(ip(e,r,i,n))return X(e),!0;if((us[r]||!R[r]&&!(ec&&ec(r)))&&op(e,r,n))return!0;if(i===h.element&&!ld(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&O(ri,e.innerHTML))return X(e),!0;if(V&&i===h.text){let n=e.textContent,r=rf(n);n!==r&&(_(t.removed,{element:e.cloneNode()}),e.textContent=r)}return $(L.afterSanitizeElements,e,null),cp(e,n)},up=function(e,t,r){if(ds[t]||dd(t,e)||el&&(t===`id`||t===`name`)&&(r in n||r in td))return!1;if(rc&&O(ns,t)||nc&&O(rs,t))return!0;if(!(z[t]||tc&&tc(t,e)))return em(e)&&ap(B.tagNameCheck,e)&&ap(B.attributeNameCheck,t,e)||t===`is`&&B.allowCustomizedBuiltInElements&&ap(B.tagNameCheck,r);if(ll[t])return!0;let i=x(r,as,``);return O(ss,i)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&S(r,`data:`)===0&&sl[e]||ic&&!O(is,i)?!0:!r},dp=M({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),em=function(e){return!dp[b(e)]&&O(os,e)},tm=function(e,t,n,r){if(F&&typeof u==`object`&&typeof u.getAttributeType==`function`&&!n)switch(u.getAttributeType(e,t)){case`TrustedHTML`:return eo(r);case`TrustedScriptURL`:return to(r)}return r},nm=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!df(e)||(X(e),!1)}catch(n){return Z(t,e),!1}},rm=function(e,t){return H&&O(ai,t)?!0:b(e)===`attributename`&&S(t,`href`)!==-1},im=function(e,n){if($(L.beforeSanitizeAttributes,e,null),cp(e,n))return;let r=oa(e);if(!r||df(e))return;z=sp(L.uponSanitizeAttribute,z,ls,cc);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:z,forceKeepAttr:void 0},a=r.length,o=Y(j(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=Y(s),d=l,f=s===`value`?d:tt(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,$(L.uponSanitizeAttribute,e,i),f=i.attrValue,tl&&(u===`id`||u===`name`)&&S(f,nl)!==0&&(Z(s,e,n),f=nl+f,p=!0),rm(s,f)?Z(s,e,n):i.forceKeepAttr||(i.keepAttr?!ac&&O(ii,f)?Z(s,e,n):(V&&(f=rf(f)),up(o,u,f)?(f=tm(o,u,c,f))!==d&&nm(e,s,c,f)&&p&&ne(t.removed):Z(s,e,n)):Z(s,e,n))}$(L.afterSanitizeAttributes,e,null),cp(e,n)},am=function(e,t){lp(e,t),im(e,t),tp(e.content)&&cm(e.content)},om=function(e){var t;if(!R.selectedcontent&&!ec)return;let n=(t=e.querySelectorAll)==null?void 0:t.call(e,`selectedcontent`);n&&n.length!==0&&g(re(n),e=>{let t=nf(e),n=t.nextNode();for(;n=t.nextNode();)am(n,e)})},sm=function(e){return G!==null&&se(G,e)},cm=function(e){G&&oe(G,e);let t=null,n=nf(e);for($(L.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if($(L.uponSanitizeShadowNode,t,null),am(t,e),A(t)===h.element){let e=nt(t);tp(e)&&!sm(e)&&(lm(e),cm(e))}om(e),V&&uf(e),$(L.afterSanitizeShadowDOM,e,null)},lm=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){sm(e.shadow)||cm(e.shadow);continue}let n=e.node,r=A(n)===h.element,i=y(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=D?D(n):null;if(typeof e==`string`&&Y(e)===`template`){let e=n.content;tp(e)&&t.push({node:e,shadow:null})}}if(r){let e=nt(n);tp(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},um=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(e||(e=``),typeof e!=`string`&&!np(e)&&typeof(e=st(e))!=`string`)throw k(`dirty is not a string, aborting`);if(!t.isSupported)return e;oc?(R=sc,z=cc):rd(n),ed=du,t.removed=[];let c=il&&typeof e!=`string`&&np(e),l=[],u=Q.saveTracking();if(G=np(e)?ae():null,c){Q.neutralizePatchLinkage(e),l=Q.collectLiveNodes(e);let t=j(e);if(typeof t==`string`){let n=Y(t);if(!R[n]||us[n])throw Q.failClosed(e,l),k(`root node is forbidden and cannot be sanitized in-place`)}if(df(e))throw Q.failClosed(e,l),k(`root node is clobbered and cannot be sanitized in-place`);Q.startTracking()}else if(np(e)){i=tf(`<!---->`);let t=i.ownerDocument;a=t.importNode(e,!0);let n=a.nodeType===h.element&&aa(a)===q;n&&t.body&&a.nodeName===`BODY`?(t.documentElement.replaceChild(a,t.body),i=a):n&&a.nodeName===`HTML`?(t.replaceChild(a,t.documentElement),i=a):i.appendChild(a),lm(i)}else{if(!W&&!V&&!U&&e.indexOf(`<`)===-1)return no(e);if(!(i=tf(e)))return W?null:dc?I:``}let d=c?e:i,f=null;try{c&&(f=Q.observeMirrorTargets(l),lm(e));let t=nf(d);for(;o=t.nextNode();)am(o,d);c?Q.sanitizeUnvisitedNodes(e,l):om(i)}catch(t){throw c&&Q.failClosed(e,l),t}finally{f&&Q.neutralizeMirrorCopies(f),Q.restoreTracking(u)}if(c){if(Q.neutralizeDiscarded(e,l))throw k(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return V&&af(e),e}if(W){if(V&&af(i),uc)for(s=so.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(z.shadowroot||z.shadowrootmode)&&(s=lo.call(r,s,!0)),s}V&&uf(i);let p=U?i.outerHTML:i.innerHTML;return U&&R[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&O(ur,i.ownerDocument.doctype.name)&&(p=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+p),no(p)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=ed,i=R,a=z,o=t.removed,s=G;ed=null;try{return um(e,n)}finally{ed=r,G=s,r&&(oc||rd(r),R=i,z=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};rd(e),oc=!0,sc=R,cc=z},t.clearConfig=function(){du=null,oc=!1,sc=null,cc=null,F=sa,I=``},t.isValidAttribute=function(e,t,n){du||rd({});let r=Y(e),i=Y(t);return typeof n==`string`&&(rm(t,n)||!ac&&O(ii,n))?!1:up(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&E(L,e)&&_(L[e],t)},t.removeHook=function(e,t){if(E(L,e)){if(t!==void 0){let n=te(L[e],t);return n===-1?void 0:ie(L[e],n,1)[0]}return ne(L[e])}},t.removeHooks=function(e){E(L,e)&&(L[e]=[])},t.removeAllHooks=function(){L=ta()},t}return ra()});
//# sourceMappingURL=purify.min.js.map
!(function (e, t) {
    "object" == typeof exports && "undefined" != typeof module
        ? t(exports)
        : "function" == typeof define && define.amd
            ? define(["exports"], t)
            : t(((e =
                "undefined" != typeof globalThis
                    ? globalThis
                    : e || self).doinghubCart = {}));
})(this, function (e) {
    "use strict";
    const console = { log() { }, info() { }, debug() { }, warn() { }, error() { } };
    function dhSafeHtml(value) {
        if (!window.DOMPurify || !window.DOMPurify.isSupported)
            throw Error('HTML sanitizer unavailable');
        return window.DOMPurify.sanitize(String(value ?? ''), {
            FORBID_TAGS: ['style', 'iframe', 'object', 'embed', 'base', 'link', 'meta'],
        });
    }
    function dhEscapeText(value) {
        return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
    }
    function dhEscapeRecord(value) {
        if (typeof value === 'string')
            return dhEscapeText(value);
        if (Array.isArray(value))
            return value.map(dhEscapeRecord);
        if (value && typeof value === 'object')
            return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, dhEscapeRecord(item)]));
        return value;
    }
    function dhMajorAmount(value) {
        const amount = typeof value === 'number' ? value : Number(value);
        return Number.isFinite(amount) ? amount.toFixed(2) : '—';
    }
    function t() {
        const e = "doinghub-config", t = document.getElementById(e);
        if (!t)
            throw new Error(`Configuration script with id="${e}" not found. Please add the config script tag to your HTML.`);
        const n = t.dataset.baseUrl;
        (console.log("parseConfig - configId:", e),
            console.log("parseConfig - baseUrl from dataset:", n));
        const r = t?.dataset.publishableKey, i = t?.dataset.apiKey, o = t?.dataset.locale, s = t?.dataset.fallbackLocale, a = t?.dataset.autoDetect;
        if (!n || !r)
            throw new Error("baseUrl and publishableKey are required. Set baseUrl via data attribute or environment variable, publishableKey via data attribute.");
        const d = "en" === o || "ar" === o ? o : void 0, c = "en" === s || "ar" === s ? s : void 0, u = "true" === a || ("false" !== a && void 0);
        return {
            baseUrl: n,
            publishableKey: r,
            apiKey: i,
            i18n: !(!d && !c && void 0 === u)
                ? {
                    locale: d || "ar",
                    ...(c ? { fallbackLocale: c } : {}),
                    ...(void 0 !== u ? { autoDetect: u } : {}),
                }
                : void 0,
        };
    }
    function n(e, t) {
        let n = null;
        return function (...r) {
            (n && clearTimeout(n), (n = setTimeout(() => e.apply(this, r), t)));
        };
    }
    function r() {
        if ("undefined" == typeof window || !window.location?.search)
            return null;
        const e = new URLSearchParams(window.location.search).get("region_id");
        return e && e.trim() ? e.trim() : null;
    }
    const i = "dh_cart_id", o = "dh_user";
    function s() {
        const e = (function () {
            const e = "https://portal.doinghub.com";
            return e.trim() ? e.trim() : void 0;
        })();
        if (!e)
            return "";
        try {
            return new URL(e).hostname;
        }
        catch {
            return e;
        }
    }
    function a(destination, explicitToken) {
        const config = t();
        const target = ['login', 'checkout', 'account/profile'].includes(destination) ? destination : 'login';
        const backend = new URL(config.baseUrl);
        if (backend.protocol !== 'https:' || backend.username || backend.password || backend.pathname !== '/' || backend.search || backend.hash)
            throw Error('Invalid store endpoint');
        const token = explicitToken || localStorage.getItem('medusa_auth_token') || localStorage.getItem('jwtToken');
        const rawCart = sessionStorage.getItem(i) || '';
        const cart = /^cart_[A-Za-z0-9]{1,100}$/.test(rawCart) ? rawCart : '';
        if (token) {
            if (typeof token !== 'string' || token.length > 16384)
                throw Error('Invalid customer authentication');
            const form = document.createElement('form');
            form.method = 'POST';
            form.action = 'https://portal.doinghub.com/api/auth/browser-delegation';
            form.enctype = 'application/x-www-form-urlencoded';
            form.hidden = true;
            for (const [name, value] of Object.entries({ backend: backend.origin, publisher_key: config.publishableKey, token, cart_id: cart, destination: target })) {
                const input = document.createElement('input');
                input.type = 'hidden';
                input.name = name;
                input.value = value;
                form.appendChild(input);
            }
            document.body.appendChild(form);
            HTMLFormElement.prototype.submit.call(form);
        }
        else {
            const url = new URL('/' + target, 'https://portal.doinghub.com');
            url.searchParams.set('store_backend', backend.origin);
            url.searchParams.set('publisher_key', config.publishableKey);
            url.searchParams.set('origin', window.location.origin);
            if (cart)
                url.searchParams.set('cart_id', cart);
            window.location.assign(url.toString());
        }
    }
    function d() {
        return sessionStorage.getItem(i);
    }
    function c(e) {
        sessionStorage.setItem(i, e);
    }
    function u() {
        sessionStorage.removeItem(i);
    }
    function l() {
        const e = localStorage.getItem(o);
        if (!e)
            return null;
        try {
            return JSON.parse(e);
        }
        catch {
            return null;
        }
    }
    function h(e) {
        localStorage.setItem(o, JSON.stringify(e));
    }
    function f() {
        localStorage.removeItem(o);
    }
    function m(e) {
        const t = new FormData(e), n = {};
        for (const [e, r] of t.entries())
            n[e] = r.toString();
        return n;
    }
    var y = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class p {
        constructor(e) {
            this.client = e;
        }
        list(e, t) {
            return y(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/api-keys", {
                    query: e,
                    headers: t,
                });
            });
        }
        create(e, t, n) {
            return y(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/api-keys", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        revoke(e, t) {
            return y(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/api-keys/${e}/revoke`, {
                    method: "POST",
                    headers: t,
                });
            });
        }
        retrieve(e, t) {
            return y(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/api-keys/${e}`, { headers: t });
            });
        }
        update(e, t, n, r) {
            return y(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/api-keys/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        delete(e, t) {
            return y(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/api-keys/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        batchSalesChannels(e, t, n) {
            return y(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/api-keys/${e}/sales-channels`, {
                    method: "POST",
                    headers: n,
                    body: t,
                });
            });
        }
    }
    var v = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class g {
        constructor(e) {
            this.client = e;
        }
        retrieve(e, t, n) {
            return v(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/campaigns/${e}`, {
                    headers: n,
                    query: t,
                });
            });
        }
        list(e, t) {
            return v(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/campaigns", {
                    headers: t,
                    query: e,
                });
            });
        }
        create(e, t) {
            return v(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/campaigns", {
                    method: "POST",
                    headers: t,
                    body: e,
                });
            });
        }
        update(e, t, n) {
            return v(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/campaigns/${e}`, {
                    method: "POST",
                    headers: n,
                    body: t,
                });
            });
        }
        delete(e, t) {
            return v(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/campaigns/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        batchPromotions(e, t, n) {
            return v(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/campaigns/${e}/promotions`, {
                    method: "POST",
                    headers: n,
                    body: t,
                });
            });
        }
    }
    var w = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class b {
        constructor(e) {
            this.client = e;
        }
        list(e, t) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/claims", {
                    query: e,
                    headers: t,
                });
            });
        }
        retrieve(e, t, n) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        create(e, t, n) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/claims", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        cancel(e, t, n) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/cancel`, {
                    method: "POST",
                    headers: n,
                    query: t,
                });
            });
        }
        addItems(e, t, n, r) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/claim-items`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        updateItem(e, t, n, r, i) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/claim-items/${t}`, {
                    method: "POST",
                    headers: i,
                    body: n,
                    query: r,
                });
            });
        }
        removeItem(e, t, n, r) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/claim-items/${t}`, {
                    method: "DELETE",
                    headers: r,
                    query: n,
                });
            });
        }
        addInboundItems(e, t, n, r) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/inbound/items`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        updateInboundItem(e, t, n, r, i) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/inbound/items/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        removeInboundItem(e, t, n, r) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/inbound/items/${t}`, { method: "DELETE", headers: r, query: n });
            });
        }
        addInboundShipping(e, t, n, r) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/inbound/shipping-method`, { method: "POST", headers: r, body: t, query: n });
            });
        }
        updateInboundShipping(e, t, n, r, i) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/inbound/shipping-method/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        deleteInboundShipping(e, t, n, r) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/inbound/shipping-method/${t}`, { method: "DELETE", headers: r, query: n });
            });
        }
        addOutboundItems(e, t, n, r) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/outbound/items`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        updateOutboundItem(e, t, n, r, i) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/outbound/items/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        removeOutboundItem(e, t, n, r) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/outbound/items/${t}`, { method: "DELETE", headers: r, query: n });
            });
        }
        addOutboundShipping(e, t, n, r) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/outbound/shipping-method`, { method: "POST", headers: r, body: t, query: n });
            });
        }
        updateOutboundShipping(e, t, n, r, i) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/outbound/shipping-method/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        deleteOutboundShipping(e, t, n, r) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/outbound/shipping-method/${t}`, { method: "DELETE", headers: r, query: n });
            });
        }
        request(e, t, n, r) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/request`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        cancelRequest(e, t, n) {
            return w(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/claims/${e}/request`, {
                    method: "DELETE",
                    headers: n,
                    query: t,
                });
            });
        }
    }
    var S = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class T {
        constructor(e) {
            this.client = e;
        }
        list(e, t) {
            return S(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/currencies", { headers: t, query: e });
            });
        }
        retrieve(e, t, n) {
            return S(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/currencies/${e}`, {
                    headers: n,
                    query: t,
                });
            });
        }
    }
    var A = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class P {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return A(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/customers", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return A(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/customers/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        list(e, t) {
            return A(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/customers", { headers: t, query: e });
            });
        }
        retrieve(e, t, n) {
            return A(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/customers/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        delete(e, t) {
            return A(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/customers/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        batchCustomerGroups(e, t, n) {
            return A(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/customers/${e}/customer-groups`, { method: "POST", headers: n, body: t });
            });
        }
        createAddress(e, t, n) {
            return A(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/customers/${e}/addresses`, {
                    method: "POST",
                    headers: n,
                    body: t,
                });
            });
        }
        updateAddress(e, t, n, r) {
            return A(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/customers/${e}/addresses/${t}`, {
                    method: "POST",
                    headers: r,
                    body: n,
                });
            });
        }
        deleteAddress(e, t, n) {
            return A(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/customers/${e}/addresses/${t}`, {
                    method: "DELETE",
                    headers: n,
                });
            });
        }
        retrieveAddress(e, t, n) {
            return A(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/customers/${e}/addresses/${t}`, {
                    headers: n,
                });
            });
        }
        listAddresses(e, t) {
            return A(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/customers/${e}/addresses`, {
                    headers: t,
                });
            });
        }
    }
    var $ = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class O {
        constructor(e) {
            this.client = e;
        }
        retrieve(e, t, n) {
            return $(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/customer-groups/${e}`, {
                    method: "GET",
                    query: t,
                    headers: n,
                });
            });
        }
        list(e, t) {
            return $(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/customer-groups", {
                    method: "GET",
                    headers: t,
                    query: e,
                });
            });
        }
        create(e, t, n) {
            return $(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/customer-groups", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return $(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/customer-groups/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        delete(e, t) {
            return $(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/customer-groups/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        batchCustomers(e, t, n) {
            return $(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/customer-groups/${e}/customers`, { method: "POST", headers: n, body: t });
            });
        }
    }
    var E = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class k {
        constructor(e) {
            this.client = e;
        }
        retrieve(e, t, n) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        list(e, t) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/draft-orders", {
                    query: e,
                    headers: t,
                });
            });
        }
        create(e, t, n) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/draft-orders", {
                    method: "POST",
                    body: e,
                    query: t,
                    headers: n,
                });
            });
        }
        delete(e, t) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        update(e, t, n, r) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}`, {
                    method: "POST",
                    body: t,
                    query: n,
                    headers: r,
                });
            });
        }
        convertToOrder(e, t, n) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/convert-to-order`, { method: "POST", query: t, headers: n });
            });
        }
        addItems(e, t, n) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit/items`, {
                    method: "POST",
                    body: t,
                    headers: n,
                });
            });
        }
        updateActionItem(e, t, n, r) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit/items/${t}`, { method: "POST", body: n, headers: r });
            });
        }
        removeActionItem(e, t, n) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit/items/${t}`, { method: "DELETE", headers: n });
            });
        }
        updateItem(e, t, n, r) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit/items/item/${t}`, { method: "POST", body: n, headers: r });
            });
        }
        addPromotions(e, t, n) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit/promotions`, { method: "POST", body: t, headers: n });
            });
        }
        removePromotions(e, t, n) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit/promotions`, { method: "DELETE", body: t, headers: n });
            });
        }
        addShippingMethod(e, t, n) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit/shipping-methods`, { method: "POST", body: t, headers: n });
            });
        }
        updateActionShippingMethod(e, t, n, r) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit/shipping-methods/${t}`, { method: "POST", body: n, headers: r });
            });
        }
        removeActionShippingMethod(e, t, n) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit/shipping-methods/${t}`, { method: "DELETE", headers: n });
            });
        }
        removeShippingMethod(e, t, n) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit/shipping-methods/method/${t}`, { method: "DELETE", headers: n });
            });
        }
        updateShippingMethod(e, t, n, r) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit/shipping-methods/method/${t}`, { method: "POST", body: n, headers: r });
            });
        }
        beginEdit(e, t) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit`, {
                    method: "POST",
                    headers: t,
                });
            });
        }
        cancelEdit(e, t) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        requestEdit(e, t) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit/request`, { method: "POST", headers: t });
            });
        }
        confirmEdit(e, t) {
            return E(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/draft-orders/${e}/edit/confirm`, { method: "POST", headers: t });
            });
        }
    }
    var q = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class C {
        constructor(e) {
            this.client = e;
        }
        list(e, t) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/exchanges", {
                    query: e,
                    headers: t,
                });
            });
        }
        retrieve(e, t, n) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        create(e, t, n) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/exchanges", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        cancel(e, t, n) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/cancel`, {
                    method: "POST",
                    headers: n,
                    query: t,
                });
            });
        }
        addInboundItems(e, t, n, r) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/inbound/items`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        updateInboundItem(e, t, n, r, i) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/inbound/items/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        removeInboundItem(e, t, n, r) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/inbound/items/${t}`, { method: "DELETE", headers: r, query: n });
            });
        }
        addInboundShipping(e, t, n, r) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/inbound/shipping-method`, { method: "POST", headers: r, body: t, query: n });
            });
        }
        updateInboundShipping(e, t, n, r, i) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/inbound/shipping-method/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        deleteInboundShipping(e, t, n, r) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/inbound/shipping-method/${t}`, { method: "DELETE", headers: r, query: n });
            });
        }
        addOutboundItems(e, t, n, r) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/outbound/items`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        updateOutboundItem(e, t, n, r, i) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/outbound/items/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        removeOutboundItem(e, t, n, r) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/outbound/items/${t}`, { method: "DELETE", headers: r, query: n });
            });
        }
        addOutboundShipping(e, t, n, r) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/outbound/shipping-method`, { method: "POST", headers: r, body: t, query: n });
            });
        }
        updateOutboundShipping(e, t, n, r, i) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/outbound/shipping-method/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        deleteOutboundShipping(e, t, n, r) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/outbound/shipping-method/${t}`, { method: "DELETE", headers: r, query: n });
            });
        }
        request(e, t, n, r) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/request`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        cancelRequest(e, t, n) {
            return q(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/exchanges/${e}/request`, {
                    method: "DELETE",
                    headers: n,
                    query: t,
                });
            });
        }
    }
    var _ = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class L {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return _(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/fulfillments", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        cancel(e, t, n) {
            return _(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/fulfillments/${e}/cancel`, {
                    method: "POST",
                    body: {},
                    headers: n,
                    query: t,
                });
            });
        }
        createShipment(e, t, n, r) {
            return _(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/fulfillments/${e}/shipment`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
    }
    var x = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class I {
        constructor(e) {
            this.client = e;
        }
        list(e, t) {
            return x(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/fulfillment-providers", {
                    method: "GET",
                    headers: t,
                    query: e,
                });
            });
        }
        listFulfillmentOptions(e, t) {
            return x(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/fulfillment-providers/${e}/options`, { method: "GET", headers: t });
            });
        }
    }
    var F = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class j {
        constructor(e) {
            this.client = e;
        }
        delete(e, t) {
            return F(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/fulfillment-sets/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        createServiceZone(e, t, n, r) {
            return F(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/fulfillment-sets/${e}/service-zones`, { method: "POST", headers: r, body: t, query: n });
            });
        }
        retrieveServiceZone(e, t, n, r) {
            return F(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/fulfillment-sets/${e}/service-zones/${t}`, { method: "GET", headers: r, query: n });
            });
        }
        updateServiceZone(e, t, n, r, i) {
            return F(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/fulfillment-sets/${e}/service-zones/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        deleteServiceZone(e, t, n) {
            return F(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/fulfillment-sets/${e}/service-zones/${t}`, { method: "DELETE", headers: n });
            });
        }
    }
    var D = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class U {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return D(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/inventory-items", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return D(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/inventory-items/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        list(e, t) {
            return D(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/inventory-items", {
                    query: e,
                    headers: t,
                });
            });
        }
        retrieve(e, t, n) {
            return D(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/inventory-items/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        delete(e, t) {
            return D(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/inventory-items/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        listLevels(e, t, n) {
            return D(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/inventory-items/${e}/location-levels`, { query: t, headers: n });
            });
        }
        updateLevel(e, t, n, r, i) {
            return D(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/inventory-items/${e}/location-levels/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        deleteLevel(e, t, n) {
            return D(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/inventory-items/${e}/location-levels/${t}`, { method: "DELETE", headers: n });
            });
        }
        batchUpdateLevels(e, t, n, r) {
            return D(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/inventory-items/${e}/location-levels/batch`, { method: "POST", headers: r, body: t, query: n });
            });
        }
        batchInventoryItemLocationLevels(e, t, n) {
            return D(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/inventory-items/${e}/location-levels/batch`, { method: "POST", headers: n, body: t });
            });
        }
        batchInventoryItemsLocationLevels(e, t) {
            return D(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/inventory-items/location-levels/batch", { method: "POST", headers: t, body: e });
            });
        }
    }
    var M = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        }, R = (window && window.__rest) ||
        function (e, t) {
            var n = {};
            for (var r in e)
                Object.prototype.hasOwnProperty.call(e, r) &&
                    t.indexOf(r) < 0 &&
                    (n[r] = e[r]);
            if (null != e && "function" == typeof Object.getOwnPropertySymbols) {
                var i = 0;
                for (r = Object.getOwnPropertySymbols(e); i < r.length; i++)
                    t.indexOf(r[i]) < 0 &&
                        Object.prototype.propertyIsEnumerable.call(e, r[i]) &&
                        (n[r[i]] = e[r[i]]);
            }
            return n;
        };
    class N {
        constructor(e) {
            this.client = e;
        }
        accept(e, t, n) {
            return M(this, void 0, void 0, function* () {
                const { invite_token: r } = e, i = R(e, ["invite_token"]);
                return yield this.client.fetch(`/admin/invites/accept?token=${e.invite_token}`, { method: "POST", headers: n, body: i, query: t });
            });
        }
        create(e, t, n) {
            return M(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/invites", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        retrieve(e, t, n) {
            return M(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/invites/${e}`, {
                    headers: n,
                    query: t,
                });
            });
        }
        list(e, t) {
            return M(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/invites", {
                    headers: t,
                    query: e,
                });
            });
        }
        resend(e, t) {
            return M(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/invites/${e}/resend`, {
                    method: "POST",
                    headers: t,
                });
            });
        }
        delete(e, t) {
            return M(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/invites/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
    }
    var B = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class W {
        constructor(e) {
            this.client = e;
        }
        retrieve(e, t, n) {
            return B(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/notifications/${e}`, {
                    method: "GET",
                    headers: n,
                    query: t,
                });
            });
        }
        list(e, t) {
            return B(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/notifications", {
                    method: "GET",
                    headers: t,
                    query: e,
                });
            });
        }
    }
    var K = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class V {
        constructor(e) {
            this.client = e;
        }
        retrieve(e, t, n) {
            return K(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/orders/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        update(e, t, n) {
            return K(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/orders/${e}`, {
                    method: "POST",
                    headers: n,
                    body: t,
                });
            });
        }
        retrievePreview(e, t, n) {
            return K(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/orders/${e}/preview`, {
                    query: t,
                    headers: n,
                });
            });
        }
        list(e, t) {
            return K(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/orders", {
                    query: e,
                    headers: t,
                });
            });
        }
        cancel(e, t) {
            return K(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/orders/${e}/cancel`, {
                    method: "POST",
                    headers: t,
                });
            });
        }
        requestTransfer(e, t, n) {
            return K(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/orders/${e}/transfer`, {
                    method: "POST",
                    headers: n,
                    body: t,
                });
            });
        }
        cancelTransfer(e, t) {
            return K(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/orders/${e}/transfer/cancel`, {
                    method: "POST",
                    headers: t,
                });
            });
        }
        createFulfillment(e, t, n, r) {
            return K(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/orders/${e}/fulfillments`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        cancelFulfillment(e, t, n, r) {
            return K(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/orders/${e}/fulfillments/${t}/cancel`, { method: "POST", headers: r, body: n });
            });
        }
        createShipment(e, t, n, r, i) {
            return K(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/orders/${e}/fulfillments/${t}/shipments`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        markAsDelivered(e, t, n, r) {
            return K(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/orders/${e}/fulfillments/${t}/mark-as-delivered`, { method: "POST", headers: r, query: n });
            });
        }
        listChanges(e, t, n) {
            return K(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/orders/${e}/changes`, {
                    query: t,
                    headers: n,
                });
            });
        }
        listLineItems(e, t, n) {
            return K(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/orders/${e}/line-items`, {
                    query: t,
                    headers: n,
                });
            });
        }
        createCreditLine(e, t, n, r) {
            return K(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/orders/${e}/credit-lines`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
    }
    var H = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class G {
        constructor(e) {
            this.client = e;
        }
        initiateRequest(e, t, n) {
            return H(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/order-edits", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        request(e, t, n) {
            return H(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/order-edits/${e}/request`, {
                    method: "POST",
                    headers: n,
                    query: t,
                });
            });
        }
        confirm(e, t, n) {
            return H(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/order-edits/${e}/confirm`, {
                    method: "POST",
                    headers: n,
                    query: t,
                });
            });
        }
        cancelRequest(e, t, n) {
            return H(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/order-edits/${e}`, {
                    method: "DELETE",
                    headers: n,
                    query: t,
                });
            });
        }
        addItems(e, t, n, r) {
            return H(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/order-edits/${e}/items`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        updateOriginalItem(e, t, n, r, i) {
            return H(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/order-edits/${e}/items/item/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        updateAddedItem(e, t, n, r, i) {
            return H(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/order-edits/${e}/items/${t}`, {
                    method: "POST",
                    headers: i,
                    body: n,
                    query: r,
                });
            });
        }
        removeAddedItem(e, t, n, r) {
            return H(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/order-edits/${e}/items/${t}`, {
                    method: "DELETE",
                    headers: r,
                    query: n,
                });
            });
        }
    }
    var z = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class Q {
        constructor(e) {
            this.client = e;
        }
        list(e, t) {
            return z(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/payments", {
                    query: e,
                    headers: t,
                });
            });
        }
        listPaymentProviders(e, t) {
            return z(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/payments/payment-providers", {
                    query: e,
                    headers: t,
                });
            });
        }
        retrieve(e, t, n) {
            return z(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/payments/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        capture(e, t, n, r) {
            return z(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/payments/${e}/capture`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        refund(e, t, n, r) {
            return z(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/payments/${e}/refund`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
    }
    var J = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class Y {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return J(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/payment-collections", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        delete(e, t) {
            return J(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/payment-collections/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        markAsPaid(e, t, n, r) {
            return J(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/payment-collections/${e}/mark-as-paid`, { method: "POST", headers: r, body: t, query: n });
            });
        }
    }
    var Z = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class X {
        constructor(e) {
            this.client = e;
        }
        list(e) {
            return Z(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/plugins", {
                    headers: e,
                    query: {},
                });
            });
        }
    }
    var ee = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class te {
        constructor(e) {
            this.client = e;
        }
        retrieve(e, t, n) {
            return ee(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/price-lists/${e}`, {
                    method: "GET",
                    headers: n,
                    query: t,
                });
            });
        }
        list(e, t) {
            return ee(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/price-lists", {
                    method: "GET",
                    headers: t,
                    query: e,
                });
            });
        }
        create(e, t, n) {
            return ee(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/price-lists", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return ee(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/price-lists/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        delete(e, t) {
            return ee(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/price-lists/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        batchPrices(e, t, n, r) {
            return ee(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/price-lists/${e}/prices/batch`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        linkProducts(e, t, n, r) {
            return ee(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/price-lists/${e}/products`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
    }
    var ne = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class re {
        constructor(e) {
            this.client = e;
        }
        retrieve(e, t, n) {
            return ne(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/price-preferences/${e}`, {
                    method: "GET",
                    headers: n,
                    query: t,
                });
            });
        }
        list(e, t) {
            return ne(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/price-preferences", {
                    method: "GET",
                    headers: t,
                    query: e,
                });
            });
        }
        create(e, t, n) {
            return ne(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/price-preferences", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return ne(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/price-preferences/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        delete(e, t) {
            return ne(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/price-preferences/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
    }
    class ie extends TransformStream {
        #e = "";
        constructor(e = { allowCR: !1 }) {
            super({
                transform: (t, n) => {
                    for (t = this.#e + t;;) {
                        const r = t.indexOf("\n"), i = e.allowCR ? t.indexOf("\r") : -1;
                        if (-1 !== i && i !== t.length - 1 && (-1 === r || r - 1 > i)) {
                            (n.enqueue(t.slice(0, i)), (t = t.slice(i + 1)));
                            continue;
                        }
                        if (-1 === r)
                            break;
                        const o = "\r" === t[r - 1] ? r - 1 : r;
                        (n.enqueue(t.slice(0, o)), (t = t.slice(r + 1)));
                    }
                    this.#e = t;
                },
                flush: (t) => {
                    if ("" === this.#e)
                        return;
                    const n = e.allowCR && this.#e.endsWith("\r")
                        ? this.#e.slice(0, -1)
                        : this.#e;
                    t.enqueue(n);
                },
            });
        }
    }
    function oe(e) {
        let t = /[:]\s*/.exec(e), n = t && t.index;
        if (n)
            return [e.substring(0, n), e.substring(n + t[0].length)];
    }
    async function* se(e, t) {
        if (!e.body)
            return;
        let n, r, i = (function (e) {
            let t = new TextDecoderStream(), n = new ie({ allowCR: !0 });
            return e.pipeThrough(t).pipeThrough(n);
        })(e.body), o = i.getReader();
        for (;;) {
            if (t && t.aborted)
                return o.cancel();
            if (((n = await o.read()), n.done))
                return;
            if (!n.value) {
                (r && (yield r), (r = void 0));
                continue;
            }
            let [e, i] = oe(n.value) || [];
            e &&
                ("data" === e
                    ? ((r ||= {}), (r[e] = r[e] ? r[e] + "\n" + i : i))
                    : "event" === e
                        ? ((r ||= {}), (r[e] = i))
                        : "id" === e
                            ? ((r ||= {}), (r[e] = +i || i))
                            : "retry" === e && ((r ||= {}), (r[e] = +i || void 0)));
        }
    }
    var ae = "undefined" != typeof globalThis
        ? globalThis
        : "undefined" != typeof window
            ? window
            : "undefined" != typeof global
                ? global
                : "undefined" != typeof self
                    ? self
                    : {};
    function de(e) {
        if (e.__esModule)
            return e;
        var t = e.default;
        if ("function" == typeof t) {
            var n = function e() {
                return this instanceof e
                    ? Reflect.construct(t, arguments, this.constructor)
                    : t.apply(this, arguments);
            };
            n.prototype = t.prototype;
        }
        else
            n = {};
        return (Object.defineProperty(n, "__esModule", { value: !0 }),
            Object.keys(e).forEach(function (t) {
                var r = Object.getOwnPropertyDescriptor(e, t);
                Object.defineProperty(n, t, r.get
                    ? r
                    : {
                        enumerable: !0,
                        get: function () {
                            return e[t];
                        },
                    });
            }),
            n);
    }
    var ce = TypeError, ue = de(Object.freeze({ __proto__: null, default: {} })), le = "function" == typeof Map && Map.prototype, he = Object.getOwnPropertyDescriptor && le
        ? Object.getOwnPropertyDescriptor(Map.prototype, "size")
        : null, fe = le && he && "function" == typeof he.get ? he.get : null, me = le && Map.prototype.forEach, ye = "function" == typeof Set && Set.prototype, pe = Object.getOwnPropertyDescriptor && ye
        ? Object.getOwnPropertyDescriptor(Set.prototype, "size")
        : null, ve = ye && pe && "function" == typeof pe.get ? pe.get : null, ge = ye && Set.prototype.forEach, we = "function" == typeof WeakMap && WeakMap.prototype
        ? WeakMap.prototype.has
        : null, be = "function" == typeof WeakSet && WeakSet.prototype
        ? WeakSet.prototype.has
        : null, Se = "function" == typeof WeakRef && WeakRef.prototype
        ? WeakRef.prototype.deref
        : null, Te = Boolean.prototype.valueOf, Ae = Object.prototype.toString, Pe = Function.prototype.toString, $e = String.prototype.match, Oe = String.prototype.slice, Ee = String.prototype.replace, ke = String.prototype.toUpperCase, qe = String.prototype.toLowerCase, Ce = RegExp.prototype.test, _e = Array.prototype.concat, Le = Array.prototype.join, xe = Array.prototype.slice, Ie = Math.floor, Fe = "function" == typeof BigInt ? BigInt.prototype.valueOf : null, je = Object.getOwnPropertySymbols, De = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
        ? Symbol.prototype.toString
        : null, Ue = "function" == typeof Symbol && "object" == typeof Symbol.iterator, Me = "function" == typeof Symbol &&
        Symbol.toStringTag &&
        (typeof Symbol.toStringTag === Ue || "symbol")
        ? Symbol.toStringTag
        : null, Re = Object.prototype.propertyIsEnumerable, Ne = ("function" == typeof Reflect
        ? Reflect.getPrototypeOf
        : Object.getPrototypeOf) ||
        ([].__proto__ === Array.prototype
            ? function (e) {
                return e.__proto__;
            }
            : null);
    function Be(e, t) {
        if (e === 1 / 0 ||
            e === -1 / 0 ||
            e != e ||
            (e && e > -1e3 && e < 1e3) ||
            Ce.call(/e/, t))
            return t;
        var n = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
        if ("number" == typeof e) {
            var r = e < 0 ? -Ie(-e) : Ie(e);
            if (r !== e) {
                var i = String(r), o = Oe.call(t, i.length + 1);
                return (Ee.call(i, n, "$&_") +
                    "." +
                    Ee.call(Ee.call(o, /([0-9]{3})/g, "$&_"), /_$/, ""));
            }
        }
        return Ee.call(t, n, "$&_");
    }
    var We = ue, Ke = We.custom, Ve = et(Ke) ? Ke : null, He = { __proto__: null, double: '"', single: "'" }, Ge = { __proto__: null, double: /(["\\])/g, single: /(['\\])/g }, ze = function e(t, n, r, i) {
        var o = n || {};
        if (nt(o, "quoteStyle") && !nt(He, o.quoteStyle))
            throw new TypeError('option "quoteStyle" must be "single" or "double"');
        if (nt(o, "maxStringLength") &&
            ("number" == typeof o.maxStringLength
                ? o.maxStringLength < 0 && o.maxStringLength !== 1 / 0
                : null !== o.maxStringLength))
            throw new TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');
        var s = !nt(o, "customInspect") || o.customInspect;
        if ("boolean" != typeof s && "symbol" !== s)
            throw new TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
        if (nt(o, "indent") &&
            null !== o.indent &&
            "\t" !== o.indent &&
            !(parseInt(o.indent, 10) === o.indent && o.indent > 0))
            throw new TypeError('option "indent" must be "\\t", an integer > 0, or `null`');
        if (nt(o, "numericSeparator") && "boolean" != typeof o.numericSeparator)
            throw new TypeError('option "numericSeparator", if provided, must be `true` or `false`');
        var a = o.numericSeparator;
        if (void 0 === t)
            return "undefined";
        if (null === t)
            return "null";
        if ("boolean" == typeof t)
            return t ? "true" : "false";
        if ("string" == typeof t)
            return ot(t, o);
        if ("number" == typeof t) {
            if (0 === t)
                return 1 / 0 / t > 0 ? "0" : "-0";
            var d = String(t);
            return a ? Be(t, d) : d;
        }
        if ("bigint" == typeof t) {
            var c = String(t) + "n";
            return a ? Be(t, c) : c;
        }
        var u = void 0 === o.depth ? 5 : o.depth;
        if ((void 0 === r && (r = 0), r >= u && u > 0 && "object" == typeof t))
            return Ze(t) ? "[Array]" : "[Object]";
        var l = (function (e, t) {
            var n;
            if ("\t" === e.indent)
                n = "\t";
            else {
                if (!("number" == typeof e.indent && e.indent > 0))
                    return null;
                n = Le.call(Array(e.indent + 1), " ");
            }
            return { base: n, prev: Le.call(Array(t + 1), n) };
        })(o, r);
        if (void 0 === i)
            i = [];
        else if (it(i, t) >= 0)
            return "[Circular]";
        function h(t, n, s) {
            if ((n && (i = xe.call(i)).push(n), s)) {
                var a = { depth: o.depth };
                return (nt(o, "quoteStyle") && (a.quoteStyle = o.quoteStyle),
                    e(t, a, r + 1, i));
            }
            return e(t, o, r + 1, i);
        }
        if ("function" == typeof t && !Xe(t)) {
            var f = (function (e) {
                if (e.name)
                    return e.name;
                var t = $e.call(Pe.call(e), /^function\s*([\w$]+)/);
                if (t)
                    return t[1];
                return null;
            })(t), m = lt(t, h);
            return ("[Function" +
                (f ? ": " + f : " (anonymous)") +
                "]" +
                (m.length > 0 ? " { " + Le.call(m, ", ") + " }" : ""));
        }
        if (et(t)) {
            var y = Ue
                ? Ee.call(String(t), /^(Symbol\(.*\))_[^)]*$/, "$1")
                : De.call(t);
            return "object" != typeof t || Ue ? y : at(y);
        }
        if ((function (e) {
            if (!e || "object" != typeof e)
                return !1;
            if ("undefined" != typeof HTMLElement && e instanceof HTMLElement)
                return !0;
            return ("string" == typeof e.nodeName && "function" == typeof e.getAttribute);
        })(t)) {
            for (var p = "<" + qe.call(String(t.nodeName)), v = t.attributes || [], g = 0; g < v.length; g++)
                p += " " + v[g].name + "=" + Qe(Je(v[g].value), "double", o);
            return ((p += ">"),
                t.childNodes && t.childNodes.length && (p += "..."),
                (p += "</" + qe.call(String(t.nodeName)) + ">"));
        }
        if (Ze(t)) {
            if (0 === t.length)
                return "[]";
            var w = lt(t, h);
            return l &&
                !(function (e) {
                    for (var t = 0; t < e.length; t++)
                        if (it(e[t], "\n") >= 0)
                            return !1;
                    return !0;
                })(w)
                ? "[" + ut(w, l) + "]"
                : "[ " + Le.call(w, ", ") + " ]";
        }
        if ((function (e) {
            return "[object Error]" === rt(e) && Ye(e);
        })(t)) {
            var b = lt(t, h);
            return "cause" in Error.prototype ||
                !("cause" in t) ||
                Re.call(t, "cause")
                ? 0 === b.length
                    ? "[" + String(t) + "]"
                    : "{ [" + String(t) + "] " + Le.call(b, ", ") + " }"
                : "{ [" +
                    String(t) +
                    "] " +
                    Le.call(_e.call("[cause]: " + h(t.cause), b), ", ") +
                    " }";
        }
        if ("object" == typeof t && s) {
            if (Ve && "function" == typeof t[Ve] && We)
                return We(t, { depth: u - r });
            if ("symbol" !== s && "function" == typeof t.inspect)
                return t.inspect();
        }
        if ((function (e) {
            if (!fe || !e || "object" != typeof e)
                return !1;
            try {
                fe.call(e);
                try {
                    ve.call(e);
                }
                catch (e) {
                    return !0;
                }
                return e instanceof Map;
            }
            catch (e) { }
            return !1;
        })(t)) {
            var S = [];
            return (me &&
                me.call(t, function (e, n) {
                    S.push(h(n, t, !0) + " => " + h(e, t));
                }),
                ct("Map", fe.call(t), S, l));
        }
        if ((function (e) {
            if (!ve || !e || "object" != typeof e)
                return !1;
            try {
                ve.call(e);
                try {
                    fe.call(e);
                }
                catch (e) {
                    return !0;
                }
                return e instanceof Set;
            }
            catch (e) { }
            return !1;
        })(t)) {
            var T = [];
            return (ge &&
                ge.call(t, function (e) {
                    T.push(h(e, t));
                }),
                ct("Set", ve.call(t), T, l));
        }
        if ((function (e) {
            if (!we || !e || "object" != typeof e)
                return !1;
            try {
                we.call(e, we);
                try {
                    be.call(e, be);
                }
                catch (e) {
                    return !0;
                }
                return e instanceof WeakMap;
            }
            catch (e) { }
            return !1;
        })(t))
            return dt("WeakMap");
        if ((function (e) {
            if (!be || !e || "object" != typeof e)
                return !1;
            try {
                be.call(e, be);
                try {
                    we.call(e, we);
                }
                catch (e) {
                    return !0;
                }
                return e instanceof WeakSet;
            }
            catch (e) { }
            return !1;
        })(t))
            return dt("WeakSet");
        if ((function (e) {
            if (!Se || !e || "object" != typeof e)
                return !1;
            try {
                return (Se.call(e), !0);
            }
            catch (e) { }
            return !1;
        })(t))
            return dt("WeakRef");
        if ((function (e) {
            return "[object Number]" === rt(e) && Ye(e);
        })(t))
            return at(h(Number(t)));
        if ((function (e) {
            if (!e || "object" != typeof e || !Fe)
                return !1;
            try {
                return (Fe.call(e), !0);
            }
            catch (e) { }
            return !1;
        })(t))
            return at(h(Fe.call(t)));
        if ((function (e) {
            return "[object Boolean]" === rt(e) && Ye(e);
        })(t))
            return at(Te.call(t));
        if ((function (e) {
            return "[object String]" === rt(e) && Ye(e);
        })(t))
            return at(h(String(t)));
        if ("undefined" != typeof window && t === window)
            return "{ [object Window] }";
        if (("undefined" != typeof globalThis && t === globalThis) ||
            (void 0 !== ae && t === ae))
            return "{ [object globalThis] }";
        if (!(function (e) {
            return "[object Date]" === rt(e) && Ye(e);
        })(t) &&
            !Xe(t)) {
            var A = lt(t, h), P = Ne
                ? Ne(t) === Object.prototype
                : t instanceof Object || t.constructor === Object, $ = t instanceof Object ? "" : "null prototype", O = !P && Me && Object(t) === t && Me in t
                ? Oe.call(rt(t), 8, -1)
                : $
                    ? "Object"
                    : "", E = (P || "function" != typeof t.constructor
                ? ""
                : t.constructor.name
                    ? t.constructor.name + " "
                    : "") +
                (O || $
                    ? "[" + Le.call(_e.call([], O || [], $ || []), ": ") + "] "
                    : "");
            return 0 === A.length
                ? E + "{}"
                : l
                    ? E + "{" + ut(A, l) + "}"
                    : E + "{ " + Le.call(A, ", ") + " }";
        }
        return String(t);
    };
    function Qe(e, t, n) {
        var r = n.quoteStyle || t, i = He[r];
        return i + e + i;
    }
    function Je(e) {
        return Ee.call(String(e), /"/g, "&quot;");
    }
    function Ye(e) {
        return !Me || !("object" == typeof e && (Me in e || void 0 !== e[Me]));
    }
    function Ze(e) {
        return "[object Array]" === rt(e) && Ye(e);
    }
    function Xe(e) {
        return "[object RegExp]" === rt(e) && Ye(e);
    }
    function et(e) {
        if (Ue)
            return e && "object" == typeof e && e instanceof Symbol;
        if ("symbol" == typeof e)
            return !0;
        if (!e || "object" != typeof e || !De)
            return !1;
        try {
            return (De.call(e), !0);
        }
        catch (e) { }
        return !1;
    }
    var tt = Object.prototype.hasOwnProperty ||
        function (e) {
            return e in this;
        };
    function nt(e, t) {
        return tt.call(e, t);
    }
    function rt(e) {
        return Ae.call(e);
    }
    function it(e, t) {
        if (e.indexOf)
            return e.indexOf(t);
        for (var n = 0, r = e.length; n < r; n++)
            if (e[n] === t)
                return n;
        return -1;
    }
    function ot(e, t) {
        if (e.length > t.maxStringLength) {
            var n = e.length - t.maxStringLength, r = "... " + n + " more character" + (n > 1 ? "s" : "");
            return ot(Oe.call(e, 0, t.maxStringLength), t) + r;
        }
        var i = Ge[t.quoteStyle || "single"];
        return ((i.lastIndex = 0),
            Qe(Ee.call(Ee.call(e, i, "\\$1"), /[\x00-\x1f]/g, st), "single", t));
    }
    function st(e) {
        var t = e.charCodeAt(0), n = { 8: "b", 9: "t", 10: "n", 12: "f", 13: "r" }[t];
        return n ? "\\" + n : "\\x" + (t < 16 ? "0" : "") + ke.call(t.toString(16));
    }
    function at(e) {
        return "Object(" + e + ")";
    }
    function dt(e) {
        return e + " { ? }";
    }
    function ct(e, t, n, r) {
        return e + " (" + t + ") {" + (r ? ut(n, r) : Le.call(n, ", ")) + "}";
    }
    function ut(e, t) {
        if (0 === e.length)
            return "";
        var n = "\n" + t.prev + t.base;
        return n + Le.call(e, "," + n) + "\n" + t.prev;
    }
    function lt(e, t) {
        var n = Ze(e), r = [];
        if (n) {
            r.length = e.length;
            for (var i = 0; i < e.length; i++)
                r[i] = nt(e, i) ? t(e[i], e) : "";
        }
        var o, s = "function" == typeof je ? je(e) : [];
        if (Ue) {
            o = {};
            for (var a = 0; a < s.length; a++)
                o["$" + s[a]] = s[a];
        }
        for (var d in e)
            nt(e, d) &&
                ((n && String(Number(d)) === d && d < e.length) ||
                    (Ue && o["$" + d] instanceof Symbol) ||
                    (Ce.call(/[^\w$]/, d)
                        ? r.push(t(d, e) + ": " + t(e[d], e))
                        : r.push(d + ": " + t(e[d], e))));
        if ("function" == typeof je)
            for (var c = 0; c < s.length; c++)
                Re.call(e, s[c]) && r.push("[" + t(s[c]) + "]: " + t(e[s[c]], e));
        return r;
    }
    var ht = ze, ft = ce, mt = function (e, t, n) {
        for (var r, i = e; null != (r = i.next); i = r)
            if (r.key === t)
                return ((i.next = r.next), n || ((r.next = e.next), (e.next = r)), r);
    }, yt = Object, pt = Error, vt = EvalError, gt = RangeError, wt = ReferenceError, bt = SyntaxError, St = URIError, Tt = Math.abs, At = Math.floor, Pt = Math.max, $t = Math.min, Ot = Math.pow, Et = Math.round, kt = Number.isNaN ||
        function (e) {
            return e != e;
        }, qt = Object.getOwnPropertyDescriptor;
    if (qt)
        try {
            qt([], "length");
        }
        catch (e) {
            qt = null;
        }
    var Ct = qt, _t = Object.defineProperty || !1;
    if (_t)
        try {
            _t({}, "a", { value: 1 });
        }
        catch (e) {
            _t = !1;
        }
    var Lt, xt, It, Ft, jt, Dt, Ut, Mt, Rt, Nt, Bt, Wt, Kt, Vt, Ht, Gt, zt = _t;
    function Qt() {
        return Dt
            ? jt
            : ((Dt = 1),
                (jt =
                    ("undefined" != typeof Reflect && Reflect.getPrototypeOf) || null));
    }
    function Jt() {
        return Mt ? Ut : ((Mt = 1), (Ut = yt.getPrototypeOf || null));
    }
    function Yt() {
        if (Nt)
            return Rt;
        Nt = 1;
        var e = Object.prototype.toString, t = Math.max, n = function (e, t) {
            for (var n = [], r = 0; r < e.length; r += 1)
                n[r] = e[r];
            for (var i = 0; i < t.length; i += 1)
                n[i + e.length] = t[i];
            return n;
        };
        return ((Rt = function (r) {
            var i = this;
            if ("function" != typeof i || "[object Function]" !== e.apply(i))
                throw new TypeError("Function.prototype.bind called on incompatible " + i);
            for (var o, s = (function (e, t) {
                for (var n = [], r = t, i = 0; r < e.length; r += 1, i += 1)
                    n[i] = e[r];
                return n;
            })(arguments, 1), a = t(0, i.length - s.length), d = [], c = 0; c < a; c++)
                d[c] = "$" + c;
            if (((o = Function("binder", "return function (" +
                (function (e, t) {
                    for (var n = "", r = 0; r < e.length; r += 1)
                        ((n += e[r]), r + 1 < e.length && (n += t));
                    return n;
                })(d, ",") +
                "){ return binder.apply(this,arguments); }")(function () {
                if (this instanceof o) {
                    var e = i.apply(this, n(s, arguments));
                    return Object(e) === e ? e : this;
                }
                return i.apply(r, n(s, arguments));
            })),
                i.prototype)) {
                var u = function () { };
                ((u.prototype = i.prototype),
                    (o.prototype = new u()),
                    (u.prototype = null));
            }
            return o;
        }),
            Rt);
    }
    function Zt() {
        if (Wt)
            return Bt;
        Wt = 1;
        var e = Yt();
        return (Bt = Function.prototype.bind || e);
    }
    function Xt() {
        return Vt ? Kt : ((Vt = 1), (Kt = Function.prototype.call));
    }
    function en() {
        return Gt ? Ht : ((Gt = 1), (Ht = Function.prototype.apply));
    }
    var tn, nn, rn, on, sn, an, dn, cn = "undefined" != typeof Reflect && Reflect && Reflect.apply, un = Zt(), ln = en(), hn = Xt(), fn = cn || un.call(hn, ln), mn = Zt(), yn = ce, pn = Xt(), vn = fn, gn = function (e) {
        if (e.length < 1 || "function" != typeof e[0])
            throw new yn("a function is required");
        return vn(mn, pn, e);
    };
    var wn = yt, bn = pt, Sn = vt, Tn = gt, An = wt, Pn = bt, $n = ce, On = St, En = Tt, kn = At, qn = Pt, Cn = $t, _n = Ot, Ln = Et, xn = function (e) {
        return kt(e) || 0 === e ? e : e < 0 ? -1 : 1;
    }, In = Function, Fn = function (e) {
        try {
            return In('"use strict"; return (' + e + ").constructor;")();
        }
        catch (e) { }
    }, jn = Ct, Dn = zt, Un = function () {
        throw new $n();
    }, Mn = jn
        ? (function () {
            try {
                return Un;
            }
            catch (e) {
                try {
                    return jn(arguments, "callee").get;
                }
                catch (e) {
                    return Un;
                }
            }
        })()
        : Un, Rn = (function () {
        if (Ft)
            return It;
        Ft = 1;
        var e = "undefined" != typeof Symbol && Symbol, t = xt
            ? Lt
            : ((xt = 1),
                (Lt = function () {
                    if ("function" != typeof Symbol ||
                        "function" != typeof Object.getOwnPropertySymbols)
                        return !1;
                    if ("symbol" == typeof Symbol.iterator)
                        return !0;
                    var e = {}, t = Symbol("test"), n = Object(t);
                    if ("string" == typeof t)
                        return !1;
                    if ("[object Symbol]" !== Object.prototype.toString.call(t))
                        return !1;
                    if ("[object Symbol]" !== Object.prototype.toString.call(n))
                        return !1;
                    for (var r in ((e[t] = 42), e))
                        return !1;
                    if ("function" == typeof Object.keys &&
                        0 !== Object.keys(e).length)
                        return !1;
                    if ("function" == typeof Object.getOwnPropertyNames &&
                        0 !== Object.getOwnPropertyNames(e).length)
                        return !1;
                    var i = Object.getOwnPropertySymbols(e);
                    if (1 !== i.length || i[0] !== t)
                        return !1;
                    if (!Object.prototype.propertyIsEnumerable.call(e, t))
                        return !1;
                    if ("function" == typeof Object.getOwnPropertyDescriptor) {
                        var o = Object.getOwnPropertyDescriptor(e, t);
                        if (42 !== o.value || !0 !== o.enumerable)
                            return !1;
                    }
                    return !0;
                }));
        return (It = function () {
            return ("function" == typeof e &&
                "function" == typeof Symbol &&
                "symbol" == typeof e("foo") &&
                "symbol" == typeof Symbol("bar") &&
                t());
        });
    })()(), Nn = (function () {
        if (on)
            return rn;
        on = 1;
        var e = Qt(), t = Jt(), n = (function () {
            if (nn)
                return tn;
            nn = 1;
            var e, t = gn, n = Ct;
            try {
                e = [].__proto__ === Array.prototype;
            }
            catch (e) {
                if (!e ||
                    "object" != typeof e ||
                    !("code" in e) ||
                    "ERR_PROTO_ACCESS" !== e.code)
                    throw e;
            }
            var r = !!e && n && n(Object.prototype, "__proto__"), i = Object, o = i.getPrototypeOf;
            return (tn =
                r && "function" == typeof r.get
                    ? t([r.get])
                    : "function" == typeof o &&
                        function (e) {
                            return o(null == e ? e : i(e));
                        });
        })();
        return (rn = e
            ? function (t) {
                return e(t);
            }
            : t
                ? function (e) {
                    if (!e || ("object" != typeof e && "function" != typeof e))
                        throw new TypeError("getProto: not an object");
                    return t(e);
                }
                : n
                    ? function (e) {
                        return n(e);
                    }
                    : null);
    })(), Bn = Jt(), Wn = Qt(), Kn = en(), Vn = Xt(), Hn = {}, Gn = "undefined" != typeof Uint8Array && Nn ? Nn(Uint8Array) : dn, zn = {
        __proto__: null,
        "%AggregateError%": "undefined" == typeof AggregateError ? dn : AggregateError,
        "%Array%": Array,
        "%ArrayBuffer%": "undefined" == typeof ArrayBuffer ? dn : ArrayBuffer,
        "%ArrayIteratorPrototype%": Rn && Nn ? Nn([][Symbol.iterator]()) : dn,
        "%AsyncFromSyncIteratorPrototype%": dn,
        "%AsyncFunction%": Hn,
        "%AsyncGenerator%": Hn,
        "%AsyncGeneratorFunction%": Hn,
        "%AsyncIteratorPrototype%": Hn,
        "%Atomics%": "undefined" == typeof Atomics ? dn : Atomics,
        "%BigInt%": "undefined" == typeof BigInt ? dn : BigInt,
        "%BigInt64Array%": "undefined" == typeof BigInt64Array ? dn : BigInt64Array,
        "%BigUint64Array%": "undefined" == typeof BigUint64Array ? dn : BigUint64Array,
        "%Boolean%": Boolean,
        "%DataView%": "undefined" == typeof DataView ? dn : DataView,
        "%Date%": Date,
        "%decodeURI%": decodeURI,
        "%decodeURIComponent%": decodeURIComponent,
        "%encodeURI%": encodeURI,
        "%encodeURIComponent%": encodeURIComponent,
        "%Error%": bn,
        "%eval%": eval,
        "%EvalError%": Sn,
        "%Float16Array%": "undefined" == typeof Float16Array ? dn : Float16Array,
        "%Float32Array%": "undefined" == typeof Float32Array ? dn : Float32Array,
        "%Float64Array%": "undefined" == typeof Float64Array ? dn : Float64Array,
        "%FinalizationRegistry%": "undefined" == typeof FinalizationRegistry ? dn : FinalizationRegistry,
        "%Function%": In,
        "%GeneratorFunction%": Hn,
        "%Int8Array%": "undefined" == typeof Int8Array ? dn : Int8Array,
        "%Int16Array%": "undefined" == typeof Int16Array ? dn : Int16Array,
        "%Int32Array%": "undefined" == typeof Int32Array ? dn : Int32Array,
        "%isFinite%": isFinite,
        "%isNaN%": isNaN,
        "%IteratorPrototype%": Rn && Nn ? Nn(Nn([][Symbol.iterator]())) : dn,
        "%JSON%": "object" == typeof JSON ? JSON : dn,
        "%Map%": "undefined" == typeof Map ? dn : Map,
        "%MapIteratorPrototype%": "undefined" != typeof Map && Rn && Nn
            ? Nn(new Map()[Symbol.iterator]())
            : dn,
        "%Math%": Math,
        "%Number%": Number,
        "%Object%": wn,
        "%Object.getOwnPropertyDescriptor%": jn,
        "%parseFloat%": parseFloat,
        "%parseInt%": parseInt,
        "%Promise%": "undefined" == typeof Promise ? dn : Promise,
        "%Proxy%": "undefined" == typeof Proxy ? dn : Proxy,
        "%RangeError%": Tn,
        "%ReferenceError%": An,
        "%Reflect%": "undefined" == typeof Reflect ? dn : Reflect,
        "%RegExp%": RegExp,
        "%Set%": "undefined" == typeof Set ? dn : Set,
        "%SetIteratorPrototype%": "undefined" != typeof Set && Rn && Nn
            ? Nn(new Set()[Symbol.iterator]())
            : dn,
        "%SharedArrayBuffer%": "undefined" == typeof SharedArrayBuffer ? dn : SharedArrayBuffer,
        "%String%": String,
        "%StringIteratorPrototype%": Rn && Nn ? Nn(""[Symbol.iterator]()) : dn,
        "%Symbol%": Rn ? Symbol : dn,
        "%SyntaxError%": Pn,
        "%ThrowTypeError%": Mn,
        "%TypedArray%": Gn,
        "%TypeError%": $n,
        "%Uint8Array%": "undefined" == typeof Uint8Array ? dn : Uint8Array,
        "%Uint8ClampedArray%": "undefined" == typeof Uint8ClampedArray ? dn : Uint8ClampedArray,
        "%Uint16Array%": "undefined" == typeof Uint16Array ? dn : Uint16Array,
        "%Uint32Array%": "undefined" == typeof Uint32Array ? dn : Uint32Array,
        "%URIError%": On,
        "%WeakMap%": "undefined" == typeof WeakMap ? dn : WeakMap,
        "%WeakRef%": "undefined" == typeof WeakRef ? dn : WeakRef,
        "%WeakSet%": "undefined" == typeof WeakSet ? dn : WeakSet,
        "%Function.prototype.call%": Vn,
        "%Function.prototype.apply%": Kn,
        "%Object.defineProperty%": Dn,
        "%Object.getPrototypeOf%": Bn,
        "%Math.abs%": En,
        "%Math.floor%": kn,
        "%Math.max%": qn,
        "%Math.min%": Cn,
        "%Math.pow%": _n,
        "%Math.round%": Ln,
        "%Math.sign%": xn,
        "%Reflect.getPrototypeOf%": Wn,
    };
    if (Nn)
        try {
            null.error;
        }
        catch (e) {
            var Qn = Nn(Nn(e));
            zn["%Error.prototype%"] = Qn;
        }
    var Jn = function e(t) {
        var n;
        if ("%AsyncFunction%" === t)
            n = Fn("async function () {}");
        else if ("%GeneratorFunction%" === t)
            n = Fn("function* () {}");
        else if ("%AsyncGeneratorFunction%" === t)
            n = Fn("async function* () {}");
        else if ("%AsyncGenerator%" === t) {
            var r = e("%AsyncGeneratorFunction%");
            r && (n = r.prototype);
        }
        else if ("%AsyncIteratorPrototype%" === t) {
            var i = e("%AsyncGenerator%");
            i && Nn && (n = Nn(i.prototype));
        }
        return ((zn[t] = n), n);
    }, Yn = {
        __proto__: null,
        "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
        "%ArrayPrototype%": ["Array", "prototype"],
        "%ArrayProto_entries%": ["Array", "prototype", "entries"],
        "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
        "%ArrayProto_keys%": ["Array", "prototype", "keys"],
        "%ArrayProto_values%": ["Array", "prototype", "values"],
        "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
        "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
        "%AsyncGeneratorPrototype%": [
            "AsyncGeneratorFunction",
            "prototype",
            "prototype",
        ],
        "%BooleanPrototype%": ["Boolean", "prototype"],
        "%DataViewPrototype%": ["DataView", "prototype"],
        "%DatePrototype%": ["Date", "prototype"],
        "%ErrorPrototype%": ["Error", "prototype"],
        "%EvalErrorPrototype%": ["EvalError", "prototype"],
        "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
        "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
        "%FunctionPrototype%": ["Function", "prototype"],
        "%Generator%": ["GeneratorFunction", "prototype"],
        "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
        "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
        "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
        "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
        "%JSONParse%": ["JSON", "parse"],
        "%JSONStringify%": ["JSON", "stringify"],
        "%MapPrototype%": ["Map", "prototype"],
        "%NumberPrototype%": ["Number", "prototype"],
        "%ObjectPrototype%": ["Object", "prototype"],
        "%ObjProto_toString%": ["Object", "prototype", "toString"],
        "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
        "%PromisePrototype%": ["Promise", "prototype"],
        "%PromiseProto_then%": ["Promise", "prototype", "then"],
        "%Promise_all%": ["Promise", "all"],
        "%Promise_reject%": ["Promise", "reject"],
        "%Promise_resolve%": ["Promise", "resolve"],
        "%RangeErrorPrototype%": ["RangeError", "prototype"],
        "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
        "%RegExpPrototype%": ["RegExp", "prototype"],
        "%SetPrototype%": ["Set", "prototype"],
        "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
        "%StringPrototype%": ["String", "prototype"],
        "%SymbolPrototype%": ["Symbol", "prototype"],
        "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
        "%TypedArrayPrototype%": ["TypedArray", "prototype"],
        "%TypeErrorPrototype%": ["TypeError", "prototype"],
        "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
        "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
        "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
        "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
        "%URIErrorPrototype%": ["URIError", "prototype"],
        "%WeakMapPrototype%": ["WeakMap", "prototype"],
        "%WeakSetPrototype%": ["WeakSet", "prototype"],
    }, Zn = Zt(), Xn = (function () {
        if (an)
            return sn;
        an = 1;
        var e = Function.prototype.call, t = Object.prototype.hasOwnProperty, n = Zt();
        return (sn = n.call(e, t));
    })(), er = Zn.call(Vn, Array.prototype.concat), tr = Zn.call(Kn, Array.prototype.splice), nr = Zn.call(Vn, String.prototype.replace), rr = Zn.call(Vn, String.prototype.slice), ir = Zn.call(Vn, RegExp.prototype.exec), or = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, sr = /\\(\\)?/g, ar = function (e, t) {
        var n, r = e;
        if ((Xn(Yn, r) && (r = "%" + (n = Yn[r])[0] + "%"), Xn(zn, r))) {
            var i = zn[r];
            if ((i === Hn && (i = Jn(r)), void 0 === i && !t))
                throw new $n("intrinsic " +
                    e +
                    " exists, but is not available. Please file an issue!");
            return { alias: n, name: r, value: i };
        }
        throw new Pn("intrinsic " + e + " does not exist!");
    }, dr = function (e, t) {
        if ("string" != typeof e || 0 === e.length)
            throw new $n("intrinsic name must be a non-empty string");
        if (arguments.length > 1 && "boolean" != typeof t)
            throw new $n('"allowMissing" argument must be a boolean');
        if (null === ir(/^%?[^%]*%?$/, e))
            throw new Pn("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
        var n = (function (e) {
            var t = rr(e, 0, 1), n = rr(e, -1);
            if ("%" === t && "%" !== n)
                throw new Pn("invalid intrinsic syntax, expected closing `%`");
            if ("%" === n && "%" !== t)
                throw new Pn("invalid intrinsic syntax, expected opening `%`");
            var r = [];
            return (nr(e, or, function (e, t, n, i) {
                r[r.length] = n ? nr(i, sr, "$1") : t || e;
            }),
                r);
        })(e), r = n.length > 0 ? n[0] : "", i = ar("%" + r + "%", t), o = i.name, s = i.value, a = !1, d = i.alias;
        d && ((r = d[0]), tr(n, er([0, 1], d)));
        for (var c = 1, u = !0; c < n.length; c += 1) {
            var l = n[c], h = rr(l, 0, 1), f = rr(l, -1);
            if (('"' === h ||
                "'" === h ||
                "`" === h ||
                '"' === f ||
                "'" === f ||
                "`" === f) &&
                h !== f)
                throw new Pn("property names with quotes must have matching quotes");
            if ((("constructor" !== l && u) || (a = !0),
                Xn(zn, (o = "%" + (r += "." + l) + "%"))))
                s = zn[o];
            else if (null != s) {
                if (!(l in s)) {
                    if (!t)
                        throw new $n("base intrinsic for " +
                            e +
                            " exists, but the property is not available.");
                    return;
                }
                if (jn && c + 1 >= n.length) {
                    var m = jn(s, l);
                    s =
                        (u = !!m) && "get" in m && !("originalValue" in m.get)
                            ? m.get
                            : s[l];
                }
                else
                    ((u = Xn(s, l)), (s = s[l]));
                u && !a && (zn[o] = s);
            }
        }
        return s;
    }, cr = dr, ur = gn, lr = ur([cr("%String.prototype.indexOf%")]), hr = function (e, t) {
        var n = cr(e, !!t);
        return "function" == typeof n && lr(e, ".prototype.") > -1 ? ur([n]) : n;
    }, fr = hr, mr = ze, yr = ce, pr = dr("%Map%", !0), vr = fr("Map.prototype.get", !0), gr = fr("Map.prototype.set", !0), wr = fr("Map.prototype.has", !0), br = fr("Map.prototype.delete", !0), Sr = fr("Map.prototype.size", !0), Tr = !!pr &&
        function () {
            var e, t = {
                assert: function (e) {
                    if (!t.has(e))
                        throw new yr("Side channel does not contain " + mr(e));
                },
                delete: function (t) {
                    if (e) {
                        var n = br(e, t);
                        return (0 === Sr(e) && (e = void 0), n);
                    }
                    return !1;
                },
                get: function (t) {
                    if (e)
                        return vr(e, t);
                },
                has: function (t) {
                    return !!e && wr(e, t);
                },
                set: function (t, n) {
                    (e || (e = new pr()), gr(e, t, n));
                },
            };
            return t;
        }, Ar = hr, Pr = ze, $r = Tr, Or = ce, Er = dr("%WeakMap%", !0), kr = Ar("WeakMap.prototype.get", !0), qr = Ar("WeakMap.prototype.set", !0), Cr = Ar("WeakMap.prototype.has", !0), _r = Ar("WeakMap.prototype.delete", !0), Lr = ce, xr = ze, Ir = (Er
        ? function () {
            var e, t, n = {
                assert: function (e) {
                    if (!n.has(e))
                        throw new Or("Side channel does not contain " + Pr(e));
                },
                delete: function (n) {
                    if (Er &&
                        n &&
                        ("object" == typeof n || "function" == typeof n)) {
                        if (e)
                            return _r(e, n);
                    }
                    else if ($r && t)
                        return t.delete(n);
                    return !1;
                },
                get: function (n) {
                    return Er &&
                        n &&
                        ("object" == typeof n || "function" == typeof n) &&
                        e
                        ? kr(e, n)
                        : t && t.get(n);
                },
                has: function (n) {
                    return Er &&
                        n &&
                        ("object" == typeof n || "function" == typeof n) &&
                        e
                        ? Cr(e, n)
                        : !!t && t.has(n);
                },
                set: function (n, r) {
                    Er && n && ("object" == typeof n || "function" == typeof n)
                        ? (e || (e = new Er()), qr(e, n, r))
                        : $r && (t || (t = $r()), t.set(n, r));
                },
            };
            return n;
        }
        : $r) ||
        Tr ||
        function () {
            var e, t = {
                assert: function (e) {
                    if (!t.has(e))
                        throw new ft("Side channel does not contain " + ht(e));
                },
                delete: function (t) {
                    var n = e && e.next, r = (function (e, t) {
                        if (e)
                            return mt(e, t, !0);
                    })(e, t);
                    return (r && n && n === r && (e = void 0), !!r);
                },
                get: function (t) {
                    return (function (e, t) {
                        if (e) {
                            var n = mt(e, t);
                            return n && n.value;
                        }
                    })(e, t);
                },
                has: function (t) {
                    return (function (e, t) {
                        return !!e && !!mt(e, t);
                    })(e, t);
                },
                set: function (t, n) {
                    (e || (e = { next: void 0 }),
                        (function (e, t, n) {
                            var r = mt(e, t);
                            r
                                ? (r.value = n)
                                : (e.next = { key: t, next: e.next, value: n });
                        })(e, t, n));
                },
            };
            return t;
        }, Fr = function () {
        var e, t = {
            assert: function (e) {
                if (!t.has(e))
                    throw new Lr("Side channel does not contain " + xr(e));
            },
            delete: function (t) {
                return !!e && e.delete(t);
            },
            get: function (t) {
                return e && e.get(t);
            },
            has: function (t) {
                return !!e && e.has(t);
            },
            set: function (t, n) {
                (e || (e = Ir()), e.set(t, n));
            },
        };
        return t;
    }, jr = String.prototype.replace, Dr = /%20/g, Ur = "RFC3986", Mr = {
        default: Ur,
        formatters: {
            RFC1738: function (e) {
                return jr.call(e, Dr, "+");
            },
            RFC3986: function (e) {
                return String(e);
            },
        },
        RFC1738: "RFC1738",
        RFC3986: Ur,
    }, Rr = Mr, Nr = Fr, Br = Object.prototype.hasOwnProperty, Wr = Array.isArray, Kr = Nr(), Vr = function (e, t) {
        return (Kr.set(e, t), e);
    }, Hr = function (e) {
        return Kr.has(e);
    }, Gr = function (e) {
        return Kr.get(e);
    }, zr = function (e, t) {
        Kr.set(e, t);
    }, Qr = (function () {
        for (var e = [], t = 0; t < 256; ++t)
            e[e.length] =
                "%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase();
        return e;
    })(), Jr = function (e, t) {
        for (var n = t && t.plainObjects ? { __proto__: null } : {}, r = 0; r < e.length; ++r)
            void 0 !== e[r] && (n[r] = e[r]);
        return n;
    }, Yr = 1024, Zr = {
        arrayToObject: Jr,
        assign: function (e, t) {
            return Object.keys(t).reduce(function (e, n) {
                return ((e[n] = t[n]), e);
            }, e);
        },
        combine: function (e, t, n, r) {
            if (Hr(e)) {
                var i = Gr(e) + 1;
                return ((e[i] = t), zr(e, i), e);
            }
            var o = [].concat(e, t);
            return o.length > n ? Vr(Jr(o, { plainObjects: r }), o.length - 1) : o;
        },
        compact: function (e) {
            for (var t = [{ obj: { o: e }, prop: "o" }], n = [], r = 0; r < t.length; ++r)
                for (var i = t[r], o = i.obj[i.prop], s = Object.keys(o), a = 0; a < s.length; ++a) {
                    var d = s[a], c = o[d];
                    "object" == typeof c &&
                        null !== c &&
                        -1 === n.indexOf(c) &&
                        ((t[t.length] = { obj: o, prop: d }), (n[n.length] = c));
                }
            return ((function (e) {
                for (; e.length > 1;) {
                    var t = e.pop(), n = t.obj[t.prop];
                    if (Wr(n)) {
                        for (var r = [], i = 0; i < n.length; ++i)
                            void 0 !== n[i] && (r[r.length] = n[i]);
                        t.obj[t.prop] = r;
                    }
                }
            })(t),
                e);
        },
        decode: function (e, t, n) {
            var r = e.replace(/\+/g, " ");
            if ("iso-8859-1" === n)
                return r.replace(/%[0-9a-f]{2}/gi, unescape);
            try {
                return decodeURIComponent(r);
            }
            catch (e) {
                return r;
            }
        },
        encode: function (e, t, n, r, i) {
            if (0 === e.length)
                return e;
            var o = e;
            if (("symbol" == typeof e
                ? (o = Symbol.prototype.toString.call(e))
                : "string" != typeof e && (o = String(e)),
                "iso-8859-1" === n))
                return escape(o).replace(/%u[0-9a-f]{4}/gi, function (e) {
                    return "%26%23" + parseInt(e.slice(2), 16) + "%3B";
                });
            for (var s = "", a = 0; a < o.length; a += Yr) {
                for (var d = o.length >= Yr ? o.slice(a, a + Yr) : o, c = [], u = 0; u < d.length; ++u) {
                    var l = d.charCodeAt(u);
                    45 === l ||
                        46 === l ||
                        95 === l ||
                        126 === l ||
                        (l >= 48 && l <= 57) ||
                        (l >= 65 && l <= 90) ||
                        (l >= 97 && l <= 122) ||
                        (i === Rr.RFC1738 && (40 === l || 41 === l))
                        ? (c[c.length] = d.charAt(u))
                        : l < 128
                            ? (c[c.length] = Qr[l])
                            : l < 2048
                                ? (c[c.length] = Qr[192 | (l >> 6)] + Qr[128 | (63 & l)])
                                : l < 55296 || l >= 57344
                                    ? (c[c.length] =
                                        Qr[224 | (l >> 12)] +
                                            Qr[128 | ((l >> 6) & 63)] +
                                            Qr[128 | (63 & l)])
                                    : ((u += 1),
                                        (l =
                                            65536 +
                                                (((1023 & l) << 10) | (1023 & d.charCodeAt(u)))),
                                        (c[c.length] =
                                            Qr[240 | (l >> 18)] +
                                                Qr[128 | ((l >> 12) & 63)] +
                                                Qr[128 | ((l >> 6) & 63)] +
                                                Qr[128 | (63 & l)]));
                }
                s += c.join("");
            }
            return s;
        },
        isBuffer: function (e) {
            return (!(!e || "object" != typeof e) &&
                !!(e.constructor &&
                    e.constructor.isBuffer &&
                    e.constructor.isBuffer(e)));
        },
        isOverflow: Hr,
        isRegExp: function (e) {
            return "[object RegExp]" === Object.prototype.toString.call(e);
        },
        markOverflow: Vr,
        maybeMap: function (e, t) {
            if (Wr(e)) {
                for (var n = [], r = 0; r < e.length; r += 1)
                    n[n.length] = t(e[r]);
                return n;
            }
            return t(e);
        },
        merge: function e(t, n, r) {
            if (!n)
                return t;
            if ("object" != typeof n && "function" != typeof n) {
                if (Wr(t)) {
                    var i = t.length;
                    if (r && "number" == typeof r.arrayLimit && i > r.arrayLimit)
                        return Vr(Jr(t.concat(n), r), i);
                    t[i] = n;
                }
                else {
                    if (!t || "object" != typeof t)
                        return [t, n];
                    if (Hr(t)) {
                        var o = Gr(t) + 1;
                        ((t[o] = n), zr(t, o));
                    }
                    else {
                        if (r && r.strictMerge)
                            return [t, n];
                        ((r && (r.plainObjects || r.allowPrototypes)) ||
                            !Br.call(Object.prototype, n)) &&
                            (t[n] = !0);
                    }
                }
                return t;
            }
            if (!t || "object" != typeof t) {
                if (Hr(n)) {
                    for (var s = Object.keys(n), a = r && r.plainObjects ? { __proto__: null, 0: t } : { 0: t }, d = 0; d < s.length; d++) {
                        a[parseInt(s[d], 10) + 1] = n[s[d]];
                    }
                    return Vr(a, Gr(n) + 1);
                }
                var c = [t].concat(n);
                return r && "number" == typeof r.arrayLimit && c.length > r.arrayLimit
                    ? Vr(Jr(c, r), c.length - 1)
                    : c;
            }
            var u = t;
            return (Wr(t) && !Wr(n) && (u = Jr(t, r)),
                Wr(t) && Wr(n)
                    ? (n.forEach(function (n, i) {
                        if (Br.call(t, i)) {
                            var o = t[i];
                            o && "object" == typeof o && n && "object" == typeof n
                                ? (t[i] = e(o, n, r))
                                : (t[t.length] = n);
                        }
                        else
                            t[i] = n;
                    }),
                        t)
                    : Object.keys(n).reduce(function (t, i) {
                        var o = n[i];
                        if ((Br.call(t, i) ? (t[i] = e(t[i], o, r)) : (t[i] = o),
                            Hr(n) && !Hr(t) && Vr(t, Gr(n)),
                            Hr(t))) {
                            var s = parseInt(i, 10);
                            String(s) === i && s >= 0 && s > Gr(t) && zr(t, s);
                        }
                        return t;
                    }, u));
        },
    }, Xr = Fr, ei = Zr, ti = Mr, ni = Object.prototype.hasOwnProperty, ri = {
        brackets: function (e) {
            return e + "[]";
        },
        comma: "comma",
        indices: function (e, t) {
            return e + "[" + t + "]";
        },
        repeat: function (e) {
            return e;
        },
    }, ii = Array.isArray, oi = Array.prototype.push, si = function (e, t) {
        oi.apply(e, ii(t) ? t : [t]);
    }, ai = Date.prototype.toISOString, di = ti.default, ci = {
        addQueryPrefix: !1,
        allowDots: !1,
        allowEmptyArrays: !1,
        arrayFormat: "indices",
        charset: "utf-8",
        charsetSentinel: !1,
        commaRoundTrip: !1,
        delimiter: "&",
        encode: !0,
        encodeDotInKeys: !1,
        encoder: ei.encode,
        encodeValuesOnly: !1,
        filter: void 0,
        format: di,
        formatter: ti.formatters[di],
        indices: !1,
        serializeDate: function (e) {
            return ai.call(e);
        },
        skipNulls: !1,
        strictNullHandling: !1,
    }, ui = {}, li = function e(t, n, r, i, o, s, a, d, c, u, l, h, f, m, y, p, v, g) {
        for (var w, b = t, S = g, T = 0, A = !1; void 0 !== (S = S.get(ui)) && !A;) {
            var P = S.get(t);
            if (((T += 1), void 0 !== P)) {
                if (P === T)
                    throw new RangeError("Cyclic object value");
                A = !0;
            }
            void 0 === S.get(ui) && (T = 0);
        }
        if (("function" == typeof u
            ? (b = u(n, b))
            : b instanceof Date
                ? (b = f(b))
                : "comma" === r &&
                    ii(b) &&
                    (b = ei.maybeMap(b, function (e) {
                        return e instanceof Date ? f(e) : e;
                    })),
            null === b)) {
            if (s)
                return c && !p ? c(n, ci.encoder, v, "key", m) : n;
            b = "";
        }
        if ("string" == typeof (w = b) ||
            "number" == typeof w ||
            "boolean" == typeof w ||
            "symbol" == typeof w ||
            "bigint" == typeof w ||
            ei.isBuffer(b))
            return c
                ? [
                    y(p ? n : c(n, ci.encoder, v, "key", m)) +
                        "=" +
                        y(c(b, ci.encoder, v, "value", m)),
                ]
                : [y(n) + "=" + y(String(b))];
        var $, O = [];
        if (void 0 === b)
            return O;
        if ("comma" === r && ii(b))
            (p && c && (b = ei.maybeMap(b, c)),
                ($ = [{ value: b.length > 0 ? b.join(",") || null : void 0 }]));
        else if (ii(u))
            $ = u;
        else {
            var E = Object.keys(b);
            $ = l ? E.sort(l) : E;
        }
        var k = d ? String(n).replace(/\./g, "%2E") : String(n), q = i && ii(b) && 1 === b.length ? k + "[]" : k;
        if (o && ii(b) && 0 === b.length)
            return q + "[]";
        for (var C = 0; C < $.length; ++C) {
            var _ = $[C], L = "object" == typeof _ && _ && void 0 !== _.value ? _.value : b[_];
            if (!a || null !== L) {
                var x = h && d ? String(_).replace(/\./g, "%2E") : String(_), I = ii(b)
                    ? "function" == typeof r
                        ? r(q, x)
                        : q
                    : q + (h ? "." + x : "[" + x + "]");
                g.set(t, T);
                var F = Xr();
                (F.set(ui, g),
                    si(O, e(L, I, r, i, o, s, a, d, "comma" === r && p && ii(b) ? null : c, u, l, h, f, m, y, p, v, F)));
            }
        }
        return O;
    }, hi = Zr, fi = Object.prototype.hasOwnProperty, mi = Array.isArray, yi = {
        allowDots: !1,
        allowEmptyArrays: !1,
        allowPrototypes: !1,
        allowSparse: !1,
        arrayLimit: 20,
        charset: "utf-8",
        charsetSentinel: !1,
        comma: !1,
        decodeDotInKeys: !1,
        decoder: hi.decode,
        delimiter: "&",
        depth: 5,
        duplicates: "combine",
        ignoreQueryPrefix: !1,
        interpretNumericEntities: !1,
        parameterLimit: 1e3,
        parseArrays: !0,
        plainObjects: !1,
        strictDepth: !1,
        strictMerge: !0,
        strictNullHandling: !1,
        throwOnLimitExceeded: !1,
    }, pi = function (e) {
        return e.replace(/&#(\d+);/g, function (e, t) {
            return String.fromCharCode(parseInt(t, 10));
        });
    }, vi = function (e, t, n) {
        if (e && "string" == typeof e && t.comma && e.indexOf(",") > -1)
            return e.split(",");
        if (t.throwOnLimitExceeded && n >= t.arrayLimit)
            throw new RangeError("Array limit exceeded. Only " +
                t.arrayLimit +
                " element" +
                (1 === t.arrayLimit ? "" : "s") +
                " allowed in an array.");
        return e;
    }, gi = function (e, t, n, r) {
        if (e) {
            var i = (function (e, t) {
                var n = t.allowDots ? e.replace(/\.([^.[]+)/g, "[$1]") : e;
                if (t.depth <= 0) {
                    if (!t.plainObjects &&
                        fi.call(Object.prototype, n) &&
                        !t.allowPrototypes)
                        return;
                    return [n];
                }
                var r = /(\[[^[\]]*])/g, i = /(\[[^[\]]*])/.exec(n), o = i ? n.slice(0, i.index) : n, s = [];
                if (o) {
                    if (!t.plainObjects &&
                        fi.call(Object.prototype, o) &&
                        !t.allowPrototypes)
                        return;
                    s[s.length] = o;
                }
                for (var a = 0; null !== (i = r.exec(n)) && a < t.depth;) {
                    a += 1;
                    var d = i[1].slice(1, -1);
                    if (!t.plainObjects &&
                        fi.call(Object.prototype, d) &&
                        !t.allowPrototypes)
                        return;
                    s[s.length] = i[1];
                }
                if (i) {
                    if (!0 === t.strictDepth)
                        throw new RangeError("Input depth exceeded depth option of " +
                            t.depth +
                            " and strictDepth is true");
                    s[s.length] = "[" + n.slice(i.index) + "]";
                }
                return s;
            })(e, n);
            if (i)
                return (function (e, t, n, r) {
                    var i = 0;
                    if (e.length > 0 && "[]" === e[e.length - 1]) {
                        var o = e.slice(0, -1).join("");
                        i = Array.isArray(t) && t[o] ? t[o].length : 0;
                    }
                    for (var s = r ? t : vi(t, n, i), a = e.length - 1; a >= 0; --a) {
                        var d, c = e[a];
                        if ("[]" === c && n.parseArrays)
                            d = hi.isOverflow(s)
                                ? s
                                : n.allowEmptyArrays &&
                                    ("" === s || (n.strictNullHandling && null === s))
                                    ? []
                                    : hi.combine([], s, n.arrayLimit, n.plainObjects);
                        else {
                            d = n.plainObjects ? { __proto__: null } : {};
                            var u = "[" === c.charAt(0) && "]" === c.charAt(c.length - 1)
                                ? c.slice(1, -1)
                                : c, l = n.decodeDotInKeys ? u.replace(/%2E/g, ".") : u, h = parseInt(l, 10), f = !isNaN(h) &&
                                c !== l &&
                                String(h) === l &&
                                h >= 0 &&
                                n.parseArrays;
                            if (n.parseArrays || "" !== l)
                                if (f && h < n.arrayLimit)
                                    (d = [])[h] = s;
                                else {
                                    if (f && n.throwOnLimitExceeded)
                                        throw new RangeError("Array limit exceeded. Only " +
                                            n.arrayLimit +
                                            " element" +
                                            (1 === n.arrayLimit ? "" : "s") +
                                            " allowed in an array.");
                                    f
                                        ? ((d[h] = s), hi.markOverflow(d, h))
                                        : "__proto__" !== l && (d[l] = s);
                                }
                            else
                                d = { 0: s };
                        }
                        s = d;
                    }
                    return s;
                })(i, t, n, r);
        }
    }, wi = function (e, t) {
        var n, r = e, i = (function (e) {
            if (!e)
                return ci;
            if (void 0 !== e.allowEmptyArrays &&
                "boolean" != typeof e.allowEmptyArrays)
                throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
            if (void 0 !== e.encodeDotInKeys &&
                "boolean" != typeof e.encodeDotInKeys)
                throw new TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
            if (null !== e.encoder &&
                void 0 !== e.encoder &&
                "function" != typeof e.encoder)
                throw new TypeError("Encoder has to be a function.");
            var t = e.charset || ci.charset;
            if (void 0 !== e.charset &&
                "utf-8" !== e.charset &&
                "iso-8859-1" !== e.charset)
                throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
            var n = ti.default;
            if (void 0 !== e.format) {
                if (!ni.call(ti.formatters, e.format))
                    throw new TypeError("Unknown format option provided.");
                n = e.format;
            }
            var r, i = ti.formatters[n], o = ci.filter;
            if ((("function" == typeof e.filter || ii(e.filter)) && (o = e.filter),
                (r =
                    e.arrayFormat in ri
                        ? e.arrayFormat
                        : "indices" in e
                            ? e.indices
                                ? "indices"
                                : "repeat"
                            : ci.arrayFormat),
                "commaRoundTrip" in e && "boolean" != typeof e.commaRoundTrip))
                throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
            var s = void 0 === e.allowDots
                ? !0 === e.encodeDotInKeys || ci.allowDots
                : !!e.allowDots;
            return {
                addQueryPrefix: "boolean" == typeof e.addQueryPrefix
                    ? e.addQueryPrefix
                    : ci.addQueryPrefix,
                allowDots: s,
                allowEmptyArrays: "boolean" == typeof e.allowEmptyArrays
                    ? !!e.allowEmptyArrays
                    : ci.allowEmptyArrays,
                arrayFormat: r,
                charset: t,
                charsetSentinel: "boolean" == typeof e.charsetSentinel
                    ? e.charsetSentinel
                    : ci.charsetSentinel,
                commaRoundTrip: !!e.commaRoundTrip,
                delimiter: void 0 === e.delimiter ? ci.delimiter : e.delimiter,
                encode: "boolean" == typeof e.encode ? e.encode : ci.encode,
                encodeDotInKeys: "boolean" == typeof e.encodeDotInKeys
                    ? e.encodeDotInKeys
                    : ci.encodeDotInKeys,
                encoder: "function" == typeof e.encoder ? e.encoder : ci.encoder,
                encodeValuesOnly: "boolean" == typeof e.encodeValuesOnly
                    ? e.encodeValuesOnly
                    : ci.encodeValuesOnly,
                filter: o,
                format: n,
                formatter: i,
                serializeDate: "function" == typeof e.serializeDate
                    ? e.serializeDate
                    : ci.serializeDate,
                skipNulls: "boolean" == typeof e.skipNulls ? e.skipNulls : ci.skipNulls,
                sort: "function" == typeof e.sort ? e.sort : null,
                strictNullHandling: "boolean" == typeof e.strictNullHandling
                    ? e.strictNullHandling
                    : ci.strictNullHandling,
            };
        })(t);
        "function" == typeof i.filter
            ? (r = (0, i.filter)("", r))
            : ii(i.filter) && (n = i.filter);
        var o = [];
        if ("object" != typeof r || null === r)
            return "";
        var s = ri[i.arrayFormat], a = "comma" === s && i.commaRoundTrip;
        (n || (n = Object.keys(r)), i.sort && n.sort(i.sort));
        for (var d = Xr(), c = 0; c < n.length; ++c) {
            var u = n[c], l = r[u];
            (i.skipNulls && null === l) ||
                si(o, li(l, u, s, a, i.allowEmptyArrays, i.strictNullHandling, i.skipNulls, i.encodeDotInKeys, i.encode ? i.encoder : null, i.filter, i.sort, i.allowDots, i.serializeDate, i.format, i.formatter, i.encodeValuesOnly, i.charset, d));
        }
        var h = o.join(i.delimiter), f = !0 === i.addQueryPrefix ? "?" : "";
        return (i.charsetSentinel &&
            ("iso-8859-1" === i.charset
                ? (f += "utf8=%26%2310003%3B&")
                : (f += "utf8=%E2%9C%93&")),
            h.length > 0 ? f + h : "");
    }, bi = function (e, t) {
        var n = (function (e) {
            if (!e)
                return yi;
            if (void 0 !== e.allowEmptyArrays &&
                "boolean" != typeof e.allowEmptyArrays)
                throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
            if (void 0 !== e.decodeDotInKeys &&
                "boolean" != typeof e.decodeDotInKeys)
                throw new TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
            if (null !== e.decoder &&
                void 0 !== e.decoder &&
                "function" != typeof e.decoder)
                throw new TypeError("Decoder has to be a function.");
            if (void 0 !== e.charset &&
                "utf-8" !== e.charset &&
                "iso-8859-1" !== e.charset)
                throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
            if (void 0 !== e.throwOnLimitExceeded &&
                "boolean" != typeof e.throwOnLimitExceeded)
                throw new TypeError("`throwOnLimitExceeded` option must be a boolean");
            var t = void 0 === e.charset ? yi.charset : e.charset, n = void 0 === e.duplicates ? yi.duplicates : e.duplicates;
            if ("combine" !== n && "first" !== n && "last" !== n)
                throw new TypeError("The duplicates option must be either combine, first, or last");
            return {
                allowDots: void 0 === e.allowDots
                    ? !0 === e.decodeDotInKeys || yi.allowDots
                    : !!e.allowDots,
                allowEmptyArrays: "boolean" == typeof e.allowEmptyArrays
                    ? !!e.allowEmptyArrays
                    : yi.allowEmptyArrays,
                allowPrototypes: "boolean" == typeof e.allowPrototypes
                    ? e.allowPrototypes
                    : yi.allowPrototypes,
                allowSparse: "boolean" == typeof e.allowSparse ? e.allowSparse : yi.allowSparse,
                arrayLimit: "number" == typeof e.arrayLimit ? e.arrayLimit : yi.arrayLimit,
                charset: t,
                charsetSentinel: "boolean" == typeof e.charsetSentinel
                    ? e.charsetSentinel
                    : yi.charsetSentinel,
                comma: "boolean" == typeof e.comma ? e.comma : yi.comma,
                decodeDotInKeys: "boolean" == typeof e.decodeDotInKeys
                    ? e.decodeDotInKeys
                    : yi.decodeDotInKeys,
                decoder: "function" == typeof e.decoder ? e.decoder : yi.decoder,
                delimiter: "string" == typeof e.delimiter || hi.isRegExp(e.delimiter)
                    ? e.delimiter
                    : yi.delimiter,
                depth: "number" == typeof e.depth || !1 === e.depth ? +e.depth : yi.depth,
                duplicates: n,
                ignoreQueryPrefix: !0 === e.ignoreQueryPrefix,
                interpretNumericEntities: "boolean" == typeof e.interpretNumericEntities
                    ? e.interpretNumericEntities
                    : yi.interpretNumericEntities,
                parameterLimit: "number" == typeof e.parameterLimit
                    ? e.parameterLimit
                    : yi.parameterLimit,
                parseArrays: !1 !== e.parseArrays,
                plainObjects: "boolean" == typeof e.plainObjects
                    ? e.plainObjects
                    : yi.plainObjects,
                strictDepth: "boolean" == typeof e.strictDepth
                    ? !!e.strictDepth
                    : yi.strictDepth,
                strictMerge: "boolean" == typeof e.strictMerge
                    ? !!e.strictMerge
                    : yi.strictMerge,
                strictNullHandling: "boolean" == typeof e.strictNullHandling
                    ? e.strictNullHandling
                    : yi.strictNullHandling,
                throwOnLimitExceeded: "boolean" == typeof e.throwOnLimitExceeded &&
                    e.throwOnLimitExceeded,
            };
        })(t);
        if ("" === e || null == e)
            return n.plainObjects ? { __proto__: null } : {};
        for (var r = "string" == typeof e
            ? (function (e, t) {
                var n = { __proto__: null }, r = t.ignoreQueryPrefix ? e.replace(/^\?/, "") : e;
                r = r.replace(/%5B/gi, "[").replace(/%5D/gi, "]");
                var i = t.parameterLimit === 1 / 0 ? void 0 : t.parameterLimit, o = r.split(t.delimiter, t.throwOnLimitExceeded ? i + 1 : i);
                if (t.throwOnLimitExceeded && o.length > i)
                    throw new RangeError("Parameter limit exceeded. Only " +
                        i +
                        " parameter" +
                        (1 === i ? "" : "s") +
                        " allowed.");
                var s, a = -1, d = t.charset;
                if (t.charsetSentinel)
                    for (s = 0; s < o.length; ++s)
                        0 === o[s].indexOf("utf8=") &&
                            ("utf8=%E2%9C%93" === o[s]
                                ? (d = "utf-8")
                                : "utf8=%26%2310003%3B" === o[s] &&
                                    (d = "iso-8859-1"),
                                (a = s),
                                (s = o.length));
                for (s = 0; s < o.length; ++s)
                    if (s !== a) {
                        var c, u, l = o[s], h = l.indexOf("]="), f = -1 === h ? l.indexOf("=") : h + 1;
                        if ((-1 === f
                            ? ((c = t.decoder(l, yi.decoder, d, "key")),
                                (u = t.strictNullHandling ? null : ""))
                            : null !==
                                (c = t.decoder(l.slice(0, f), yi.decoder, d, "key")) &&
                                (u = hi.maybeMap(vi(l.slice(f + 1), t, mi(n[c]) ? n[c].length : 0), function (e) {
                                    return t.decoder(e, yi.decoder, d, "value");
                                })),
                            u &&
                                t.interpretNumericEntities &&
                                "iso-8859-1" === d &&
                                (u = pi(String(u))),
                            l.indexOf("[]=") > -1 && (u = mi(u) ? [u] : u),
                            t.comma && mi(u) && u.length > t.arrayLimit)) {
                            if (t.throwOnLimitExceeded)
                                throw new RangeError("Array limit exceeded. Only " +
                                    t.arrayLimit +
                                    " element" +
                                    (1 === t.arrayLimit ? "" : "s") +
                                    " allowed in an array.");
                            u = hi.combine([], u, t.arrayLimit, t.plainObjects);
                        }
                        if (null !== c) {
                            var m = fi.call(n, c);
                            m &&
                                ("combine" === t.duplicates || l.indexOf("[]=") > -1)
                                ? (n[c] = hi.combine(n[c], u, t.arrayLimit, t.plainObjects))
                                : (m && "last" !== t.duplicates) || (n[c] = u);
                        }
                    }
                return n;
            })(e, n)
            : e, i = n.plainObjects ? { __proto__: null } : {}, o = Object.keys(r), s = 0; s < o.length; ++s) {
            var a = o[s], d = gi(a, r[a], n, "string" == typeof e);
            i = hi.merge(i, d, n);
        }
        return !0 === n.allowSparse ? i : hi.compact(i);
    }, Si = { formats: Mr, parse: bi, stringify: wi }, Ti = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    const Ai = "x-publishable-api-key", Pi = (e) => "undefined" != typeof window && e in window, $i = (e) => Object.assign(Object.assign({}, Object.fromEntries(e.entries())), {
        authorization: "<REDACTED>",
    });
    class Oi extends Error {
        constructor(e, t, n) {
            (super(e), (this.statusText = t), (this.status = n));
        }
    }
    class Ei {
        constructor(e) {
            var t;
            ((this.DEFAULT_JWT_STORAGE_KEY = "medusa_auth_token"),
                (this.token = ""),
                (this.getApiKeyHeader_ = () => {
                    return this.config.apiKey
                        ? {
                            Authorization: "Basic " +
                                ((e = this.config.apiKey + ":"),
                                    "undefined" != typeof window
                                        ? window.btoa(e)
                                        : Buffer.from(e).toString("base64")),
                        }
                        : {};
                    var e;
                }),
                (this.getPublishableKeyHeader_ = () => this.config.publishableKey
                    ? { [Ai]: this.config.publishableKey }
                    : {}),
                (this.getTokenStorageInfo_ = () => {
                    var e, t, n;
                    const r = Pi("localStorage"), i = Pi("sessionStorage"), o = Boolean(null === (e = this.config.auth) || void 0 === e
                        ? void 0
                        : e.storage), s = (null === (t = this.config.auth) || void 0 === t
                        ? void 0
                        : t.jwtTokenStorageMethod) || (r ? "local" : "nostore"), a = (null === (n = this.config.auth) || void 0 === n
                        ? void 0
                        : n.jwtTokenStorageKey) || this.DEFAULT_JWT_STORAGE_KEY;
                    return (r ||
                        "local" !== s ||
                        this.throwError_("Local JWT storage is only available in the browser"),
                        i ||
                            "session" !== s ||
                            this.throwError_("Session JWT storage is only available in the browser"),
                        o ||
                            "custom" !== s ||
                            this.throwError_("Custom storage was not provided in the config"),
                        { storageMethod: s, storageKey: a });
                }),
                (this.config = Object.assign(Object.assign({}, e), {
                    baseUrl: ((t = e.baseUrl),
                        "undefined" == typeof window
                            ? t
                            : "" === t || "/" === t
                                ? window.location.origin
                                : t),
                })));
            const n = e.logger || {
                error: console.error,
                warn: console.warn,
                info: console.info,
                debug: console.debug,
            };
            ((this.logger = Object.assign(Object.assign({}, n), {
                debug: e.debug ? n.debug : () => { },
            })),
                (this.fetch_ = this.initClient()));
        }
        fetch(e, t) {
            return this.fetch_(e, t);
        }
        fetchStream(e, t) {
            return Ti(this, void 0, void 0, function* () {
                const n = new AbortController(), r = n.abort.bind(n);
                let i = yield this.fetch_(e, Object.assign(Object.assign({}, t), {
                    signal: n.signal,
                    headers: Object.assign(Object.assign({}, null == t ? void 0 : t.headers), { accept: "text/event-stream" }),
                }));
                return i.ok
                    ? { stream: se(i, n.signal), abort: r }
                    : { stream: null, abort: r };
            });
        }
        setToken(e) {
            return Ti(this, void 0, void 0, function* () {
                yield this.setToken_(e);
            });
        }
        clearToken() {
            return Ti(this, void 0, void 0, function* () {
                yield this.clearToken_();
            });
        }
        clearToken_() {
            return Ti(this, void 0, void 0, function* () {
                var e, t;
                const { storageMethod: n, storageKey: r } = this.getTokenStorageInfo_();
                switch (n) {
                    case "local":
                        window.localStorage.removeItem(r);
                        break;
                    case "session":
                        window.sessionStorage.removeItem(r);
                        break;
                    case "custom":
                        yield null ===
                            (t =
                                null === (e = this.config.auth) || void 0 === e
                                    ? void 0
                                    : e.storage) || void 0 === t
                            ? void 0
                            : t.removeItem(r);
                        break;
                    case "memory":
                        this.token = "";
                }
            });
        }
        initClient() {
            const e = new Headers(Object.assign(Object.assign({ "content-type": "application/json", accept: "application/json" }, this.getApiKeyHeader_()), this.getPublishableKeyHeader_()));
            return (this.logger.debug("Initiating Medusa client with default headers:\n", `${JSON.stringify($i(e), null, 2)}\n`),
                (t, n) => Ti(this, void 0, void 0, function* () {
                    const r = new Headers(e), i = Object.assign(Object.assign(Object.assign({}, this.config.globalHeaders), yield this.getJwtHeader_()), null == n ? void 0 : n.headers);
                    Object.entries(i).forEach(([e, t]) => {
                        null === t ? r.delete(e) : r.set(e, t);
                    });
                    let o = t;
                    if (t instanceof URL || "string" == typeof t) {
                        const e = new URL(this.config.baseUrl), r = `${e.pathname.replace(/\/$/, "")}/${t.toString().replace(/^\//, "")}`;
                        if (((o = new URL(r, e.origin)), null == n ? void 0 : n.query)) {
                            const e = Object.fromEntries(o.searchParams.entries()), t = Si.stringify(Object.assign(Object.assign({}, e), n.query));
                            o.search = t;
                        }
                    }
                    return (this.logger.debug("Performing request to:\n", `URL: ${o.toString()}\n`, `Headers: ${JSON.stringify($i(r), null, 2)}\n`),
                        yield fetch(o, ((e, t, n) => {
                            var r, i, o;
                            let s = null == e ? void 0 : e.body;
                            s &&
                                (null === (r = t.get("content-type")) || void 0 === r
                                    ? void 0
                                    : r.includes("application/json")) &&
                                (s = JSON.stringify(s));
                            const a = "credentials" in Request.prototype, d = "session" ===
                                (null === (i = n.auth) || void 0 === i ? void 0 : i.type)
                                ? (null === (o = n.auth) || void 0 === o
                                    ? void 0
                                    : o.fetchCredentials) || "include"
                                : "omit";
                            return Object.assign(Object.assign(Object.assign({}, e), {
                                headers: t,
                                credentials: a ? d : void 0,
                            }), s ? { body: s } : {});
                        })(n, r, this.config)).then((e) => (this.logger.debug(`Received response with status ${e.status}\n`),
                            ((e, t) => Ti(void 0, void 0, void 0, function* () {
                                var n, r;
                                if (e.status >= 300) {
                                    const t = yield e.json().catch(() => ({}));
                                    throw new Oi(null !== (n = t.message) && void 0 !== n
                                        ? n
                                        : e.statusText, e.statusText, e.status);
                                }
                                return (null === (r = t.get("accept")) || void 0 === r
                                    ? void 0
                                    : r.includes("application/json"))
                                    ? yield e.json()
                                    : e;
                            }))(e, r))));
                }));
        }
        getJwtHeader_() {
            return Ti(this, void 0, void 0, function* () {
                var e;
                if ("session" ===
                    (null === (e = this.config.auth) || void 0 === e ? void 0 : e.type))
                    return {};
                const t = yield this.getToken_();
                return t ? { Authorization: `Bearer ${t}` } : {};
            });
        }
        setToken_(e) {
            return Ti(this, void 0, void 0, function* () {
                var t, n;
                const { storageMethod: r, storageKey: i } = this.getTokenStorageInfo_();
                switch (r) {
                    case "local":
                        window.localStorage.setItem(i, e);
                        break;
                    case "session":
                        window.sessionStorage.setItem(i, e);
                        break;
                    case "custom":
                        yield null ===
                            (n =
                                null === (t = this.config.auth) || void 0 === t
                                    ? void 0
                                    : t.storage) || void 0 === n
                            ? void 0
                            : n.setItem(i, e);
                        break;
                    case "memory":
                        this.token = e;
                }
            });
        }
        getToken_() {
            return Ti(this, void 0, void 0, function* () {
                var e, t;
                const { storageMethod: n, storageKey: r } = this.getTokenStorageInfo_();
                switch (n) {
                    case "local":
                        return window.localStorage.getItem(r);
                    case "session":
                        return window.sessionStorage.getItem(r);
                    case "custom":
                        return yield null ===
                            (t =
                                null === (e = this.config.auth) || void 0 === e
                                    ? void 0
                                    : e.storage) || void 0 === t
                            ? void 0
                            : t.getItem(r);
                    case "memory":
                        return this.token;
                }
                return null;
            });
        }
        throwError_(e) {
            throw (this.logger.error(e), new Error(e));
        }
    }
    var ki = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class qi {
        constructor(e) {
            this.client = e;
        }
        import(e, t, n) {
            return ki(this, void 0, void 0, function* () {
                const r = new FormData();
                return (r.append("file", e.file),
                    yield this.client.fetch("/admin/products/import", {
                        method: "POST",
                        headers: Object.assign(Object.assign({}, n), {
                            "content-type": null,
                        }),
                        body: r,
                        query: t,
                    }));
            });
        }
        createImport(e, t, n) {
            return ki(this, void 0, void 0, function* () {
                const r = yield this.client.fetch("admin/uploads/presigned-urls", {
                    method: "POST",
                    headers: n,
                    body: {
                        originalname: e.file.name,
                        mime_type: e.file.type,
                        size: e.file.size,
                    },
                    query: t,
                });
                if (r.url.startsWith("http://") || r.url.startsWith("https://")) {
                    const t = yield fetch(r.url, { method: "PUT", body: e.file });
                    if (t.status >= 400)
                        throw new Oi(t.statusText, t.statusText, t.status);
                }
                else {
                    const i = new FormData();
                    i.append("files", e.file);
                    const o = yield this.client.fetch("admin/uploads", {
                        method: "POST",
                        headers: Object.assign(Object.assign({}, n), {
                            "content-type": null,
                        }),
                        body: i,
                        query: t,
                    });
                    r.filename = o.files[0].id;
                }
                return yield this.client.fetch("/admin/products/imports", {
                    method: "POST",
                    headers: Object.assign({}, n),
                    body: {
                        file_key: r.filename,
                        originalname: r.originalname,
                        extension: r.extension,
                        size: r.size,
                        mime_type: r.mime_type,
                    },
                    query: t,
                });
            });
        }
        confirmImport(e, t, n) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/imports/${e}/confirm`, {
                    method: "POST",
                    headers: n,
                    body: {},
                    query: t,
                });
            });
        }
        export(e, t, n) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/products/export", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        batch(e, t, n) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/products/batch", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        create(e, t, n) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/products", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        list(e, t) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/products", {
                    headers: t,
                    query: e,
                });
            });
        }
        retrieve(e, t, n) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        delete(e, t) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        batchVariants(e, t, n, r) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}/variants/batch`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        createVariant(e, t, n, r) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}/variants`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        updateVariant(e, t, n, r, i) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}/variants/${t}`, {
                    method: "POST",
                    headers: i,
                    body: n,
                    query: r,
                });
            });
        }
        listVariants(e, t, n) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}/variants`, {
                    headers: n,
                    query: t,
                });
            });
        }
        retrieveVariant(e, t, n, r) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}/variants/${t}`, {
                    query: n,
                    headers: r,
                });
            });
        }
        deleteVariant(e, t, n) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}/variants/${t}`, {
                    method: "DELETE",
                    headers: n,
                });
            });
        }
        batchVariantInventoryItems(e, t, n, r) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}/variants/inventory-items/batch`, { method: "POST", headers: r, body: t, query: n });
            });
        }
        createOption(e, t, n, r) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}/options`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        updateOption(e, t, n, r, i) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}/options/${t}`, {
                    method: "POST",
                    headers: i,
                    body: n,
                    query: r,
                });
            });
        }
        listOptions(e, t, n) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}/options`, {
                    headers: n,
                    query: t,
                });
            });
        }
        retrieveOption(e, t, n, r) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}/options/${t}`, {
                    query: n,
                    headers: r,
                });
            });
        }
        deleteOption(e, t, n) {
            return ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/products/${e}/options/${t}`, {
                    method: "DELETE",
                    headers: n,
                });
            });
        }
    }
    var Ci = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class _i {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return Ci(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/product-categories", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return Ci(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/product-categories/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        list(e, t) {
            return Ci(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/product-categories", {
                    headers: t,
                    query: e,
                });
            });
        }
        retrieve(e, t, n) {
            return Ci(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/product-categories/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        delete(e, t) {
            return Ci(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/product-categories/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        updateProducts(e, t, n, r) {
            return Ci(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/product-categories/${e}/products`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
    }
    var Li = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class xi {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return Li(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/collections", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return Li(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/collections/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        list(e, t) {
            return Li(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/collections", {
                    headers: t,
                    query: e,
                });
            });
        }
        retrieve(e, t, n) {
            return Li(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/collections/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        delete(e, t) {
            return Li(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/collections/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        updateProducts(e, t, n) {
            return Li(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/collections/${e}/products`, {
                    method: "POST",
                    headers: n,
                    body: t,
                });
            });
        }
    }
    var Ii = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class Fi {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return Ii(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/product-tags", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return Ii(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/product-tags/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        list(e, t) {
            return Ii(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/product-tags", {
                    headers: t,
                    query: e,
                });
            });
        }
        retrieve(e, t, n) {
            return Ii(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/product-tags/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        delete(e, t) {
            return Ii(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/product-tags/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
    }
    var ji = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class Di {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return ji(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/product-types", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return ji(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/product-types/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        list(e, t) {
            return ji(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/product-types", {
                    headers: t,
                    query: e,
                });
            });
        }
        retrieve(e, t, n) {
            return ji(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/product-types/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        delete(e, t) {
            return ji(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/product-types/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
    }
    var Ui = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class Mi {
        constructor(e) {
            this.client = e;
        }
        list(e, t) {
            return Ui(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/product-variants", {
                    headers: t,
                    query: e,
                });
            });
        }
    }
    var Ri = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class Ni {
        constructor(e) {
            this.client = e;
        }
        retrieve(e, t, n) {
            return Ri(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/promotions/${e}`, {
                    headers: n,
                    query: t,
                });
            });
        }
        list(e, t) {
            return Ri(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/promotions", {
                    headers: t,
                    query: e,
                });
            });
        }
        create(e, t) {
            return Ri(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/promotions", {
                    method: "POST",
                    headers: t,
                    body: e,
                });
            });
        }
        update(e, t, n) {
            return Ri(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/promotions/${e}`, {
                    method: "POST",
                    headers: n,
                    body: t,
                });
            });
        }
        delete(e, t) {
            return Ri(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/promotions/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        addRules(e, t, n, r) {
            return Ri(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/promotions/${e}/${t}/batch`, {
                    method: "POST",
                    headers: r,
                    body: { create: n.rules },
                });
            });
        }
        updateRules(e, t, n, r) {
            return Ri(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/promotions/${e}/${t}/batch`, {
                    method: "POST",
                    headers: r,
                    body: { update: n.rules },
                });
            });
        }
        removeRules(e, t, n, r) {
            return Ri(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/promotions/${e}/${t}/batch`, {
                    method: "POST",
                    headers: r,
                    body: { delete: n.rule_ids },
                });
            });
        }
        listRules(e, t, n, r) {
            return Ri(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/promotions/${e}/${t}`, {
                    headers: r,
                    query: n,
                });
            });
        }
        listRuleAttributes(e, t, n) {
            return Ri(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/promotions/rule-attribute-options/${e}`, { headers: n, query: { promotion_type: t } });
            });
        }
        listRuleValues(e, t, n, r) {
            return Ri(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/promotions/rule-value-options/${e}/${t}`, { headers: r, query: n });
            });
        }
    }
    var Bi = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class Wi {
        constructor(e) {
            this.client = e;
        }
        list(e, t) {
            return Bi(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/refund-reasons", {
                    query: e,
                    headers: t,
                });
            });
        }
    }
    var Ki = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class Vi {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return Ki(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/regions", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return Ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/regions/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        list(e, t) {
            return Ki(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/regions", {
                    query: e,
                    headers: t,
                });
            });
        }
        retrieve(e, t, n) {
            return Ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/regions/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        delete(e, t) {
            return Ki(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/regions/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
    }
    var Hi = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class Gi {
        constructor(e) {
            this.client = e;
        }
        retrieve(e, t, n) {
            return Hi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/reservations/${e}`, {
                    method: "GET",
                    headers: n,
                    query: t,
                });
            });
        }
        list(e, t) {
            return Hi(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/reservations", {
                    method: "GET",
                    query: e,
                    headers: t,
                });
            });
        }
        create(e, t, n) {
            return Hi(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/reservations", {
                    method: "POST",
                    body: e,
                    query: t,
                    headers: n,
                });
            });
        }
        update(e, t, n, r) {
            return Hi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/reservations/${e}`, {
                    method: "POST",
                    body: t,
                    query: n,
                    headers: r,
                });
            });
        }
        delete(e, t) {
            return Hi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/reservations/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
    }
    var zi = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class Qi {
        constructor(e) {
            this.client = e;
        }
        list(e, t) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/returns", {
                    query: e,
                    headers: t,
                });
            });
        }
        retrieve(e, t, n) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        initiateRequest(e, t, n) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/returns", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        cancel(e, t, n) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/cancel`, {
                    method: "POST",
                    headers: n,
                    query: t,
                });
            });
        }
        cancelRequest(e, t, n) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/request`, {
                    method: "DELETE",
                    headers: n,
                    query: t,
                });
            });
        }
        addReturnItem(e, t, n, r) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/request-items`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        updateReturnItem(e, t, n, r, i) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/request-items/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        removeReturnItem(e, t, n, r) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/request-items/${t}`, { method: "DELETE", headers: r, query: n });
            });
        }
        addReturnShipping(e, t, n, r) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/shipping-method`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        updateReturnShipping(e, t, n, r, i) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/shipping-method/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        deleteReturnShipping(e, t, n, r) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/shipping-method/${t}`, { method: "DELETE", headers: r, query: n });
            });
        }
        updateRequest(e, t, n, r) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        confirmRequest(e, t, n, r) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/request`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        initiateReceive(e, t, n, r) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/receive`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        receiveItems(e, t, n, r) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/receive-items`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        updateReceiveItem(e, t, n, r, i) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/receive-items/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        removeReceiveItem(e, t, n, r) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/receive-items/${t}`, { method: "DELETE", headers: r, query: n });
            });
        }
        dismissItems(e, t, n, r) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/dismiss-items`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        updateDismissItem(e, t, n, r, i) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/dismiss-items/${t}`, { method: "POST", headers: i, body: n, query: r });
            });
        }
        removeDismissItem(e, t, n, r) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/dismiss-items/${t}`, { method: "DELETE", headers: r, query: n });
            });
        }
        confirmReceive(e, t, n, r) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/receive/confirm`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        cancelReceive(e, t, n) {
            return zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/returns/${e}/receive`, {
                    method: "DELETE",
                    headers: n,
                    query: t,
                });
            });
        }
    }
    var Ji = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class Yi {
        constructor(e) {
            this.client = e;
        }
        list(e, t) {
            return Ji(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/return-reasons", {
                    headers: t,
                    query: e,
                });
            });
        }
        retrieve(e, t, n) {
            return Ji(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/return-reasons/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        create(e, t, n) {
            return Ji(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/return-reasons", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return Ji(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/return-reasons/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        delete(e, t, n) {
            return Ji(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/return-reasons/${e}`, {
                    method: "DELETE",
                    headers: n,
                    query: t,
                });
            });
        }
    }
    var Zi = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class Xi {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return Zi(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/sales-channels", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return Zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/sales-channels/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        delete(e, t) {
            return Zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/sales-channels/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        retrieve(e, t, n) {
            return Zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/sales-channels/${e}`, {
                    method: "GET",
                    headers: n,
                    query: t,
                });
            });
        }
        list(e, t) {
            return Zi(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/sales-channels", {
                    method: "GET",
                    headers: t,
                    query: e,
                });
            });
        }
        updateProducts(e, t, n) {
            return Zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/sales-channels/${e}/products`, {
                    method: "POST",
                    headers: n,
                    body: t,
                });
            });
        }
        batchProducts(e, t, n) {
            return Zi(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/sales-channels/${e}/products`, {
                    method: "POST",
                    headers: n,
                    body: t,
                });
            });
        }
    }
    var eo = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class to {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return eo(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/shipping-options", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        retrieve(e, t, n) {
            return eo(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/shipping-options/${e}`, {
                    method: "GET",
                    headers: n,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return eo(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/shipping-options/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        delete(e, t) {
            return eo(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/shipping-options/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        list(e, t) {
            return eo(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/shipping-options", {
                    method: "GET",
                    headers: t,
                    query: e,
                });
            });
        }
        updateRules(e, t, n) {
            return eo(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/shipping-options/${e}/rules/batch`, { method: "POST", headers: n, body: t });
            });
        }
    }
    var no = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class ro {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return no(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/shipping-profiles", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return no(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/shipping-profiles/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        delete(e, t) {
            return no(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/shipping-profiles/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        list(e, t) {
            return no(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/shipping-profiles", {
                    method: "GET",
                    headers: t,
                    query: e,
                });
            });
        }
        retrieve(e, t, n) {
            return no(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/shipping-profiles/${e}`, {
                    method: "GET",
                    headers: n,
                    query: t,
                });
            });
        }
    }
    var io = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class oo {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return io(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/stock-locations", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return io(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/stock-locations/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        delete(e, t) {
            return io(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/stock-locations/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        retrieve(e, t, n) {
            return io(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/stock-locations/${e}`, {
                    method: "GET",
                    headers: n,
                    query: t,
                });
            });
        }
        list(e, t) {
            return io(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/stock-locations", {
                    method: "GET",
                    headers: t,
                    query: e,
                });
            });
        }
        updateSalesChannels(e, t, n) {
            return io(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/stock-locations/${e}/sales-channels`, { method: "POST", headers: n, body: t });
            });
        }
        createFulfillmentSet(e, t, n) {
            return io(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/stock-locations/${e}/fulfillment-sets`, { method: "POST", headers: n, body: t });
            });
        }
        updateFulfillmentProviders(e, t, n) {
            return io(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/stock-locations/${e}/fulfillment-providers`, { method: "POST", headers: n, body: t });
            });
        }
    }
    var so = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    let ao = class {
        constructor(e) {
            this.client = e;
        }
        retrieve(e, t, n) {
            return so(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/stores/${e}`, {
                    method: "GET",
                    headers: n,
                    query: t,
                });
            });
        }
        list(e, t) {
            return so(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/stores", {
                    method: "GET",
                    headers: t,
                    query: e,
                });
            });
        }
        update(e, t, n, r) {
            return so(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/stores/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
    };
    var co = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class uo {
        constructor(e) {
            this.client = e;
        }
        list(e, t) {
            return co(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/tax-providers", {
                    method: "GET",
                    headers: t,
                    query: e,
                });
            });
        }
    }
    var lo = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    const ho = "/admin/tax-rates";
    class fo {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return lo(this, void 0, void 0, function* () {
                return yield this.client.fetch(ho, {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return lo(this, void 0, void 0, function* () {
                return yield this.client.fetch(`${ho}/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        delete(e, t) {
            return lo(this, void 0, void 0, function* () {
                return yield this.client.fetch(`${ho}/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        retrieve(e, t, n) {
            return lo(this, void 0, void 0, function* () {
                return yield this.client.fetch(`${ho}/${e}`, {
                    method: "GET",
                    headers: n,
                    query: t,
                });
            });
        }
        list(e, t) {
            return lo(this, void 0, void 0, function* () {
                return yield this.client.fetch(ho, {
                    method: "GET",
                    headers: t,
                    query: e,
                });
            });
        }
    }
    var mo = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    const yo = "/admin/tax-regions";
    class po {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return mo(this, void 0, void 0, function* () {
                return yield this.client.fetch(yo, {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
        update(e, t, n, r) {
            return mo(this, void 0, void 0, function* () {
                return yield this.client.fetch(`${yo}/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        delete(e, t) {
            return mo(this, void 0, void 0, function* () {
                return yield this.client.fetch(`${yo}/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        retrieve(e, t, n) {
            return mo(this, void 0, void 0, function* () {
                return yield this.client.fetch(`${yo}/${e}`, {
                    method: "GET",
                    headers: n,
                    query: t,
                });
            });
        }
        list(e, t) {
            return mo(this, void 0, void 0, function* () {
                return yield this.client.fetch(yo, {
                    method: "GET",
                    headers: t,
                    query: e,
                });
            });
        }
    }
    var vo = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class go {
        constructor(e) {
            this.client = e;
        }
        create(e, t, n) {
            return vo(this, void 0, void 0, function* () {
                const r = new FormData();
                return (e instanceof FileList
                    ? Array.from(e).forEach((e) => {
                        r.append("files", e);
                    })
                    : e.files.forEach((e) => {
                        r.append("files", "content" in e
                            ? new Blob([e.content], { type: "text/plain" })
                            : e, e.name);
                    }),
                    this.client.fetch("/admin/uploads", {
                        method: "POST",
                        headers: Object.assign(Object.assign({}, n), {
                            "content-type": null,
                        }),
                        body: r,
                        query: t,
                    }));
            });
        }
        retrieve(e, t, n) {
            return vo(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/uploads/${e}`, {
                    query: t,
                    headers: n,
                });
            });
        }
        delete(e, t) {
            return vo(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/uploads/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        presignedUrl(e, t, n) {
            return vo(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/uploads/presigned-urls", {
                    method: "POST",
                    headers: n,
                    body: e,
                    query: t,
                });
            });
        }
    }
    var wo = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class bo {
        constructor(e) {
            this.client = e;
        }
        update(e, t, n, r) {
            return wo(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/users/${e}`, {
                    method: "POST",
                    headers: r,
                    body: t,
                    query: n,
                });
            });
        }
        list(e, t) {
            return wo(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/users", { headers: t, query: e });
            });
        }
        retrieve(e, t, n) {
            return wo(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/users/${e}`, { query: t, headers: n });
            });
        }
        delete(e, t) {
            return wo(this, void 0, void 0, function* () {
                return this.client.fetch(`/admin/users/${e}`, {
                    method: "DELETE",
                    headers: t,
                });
            });
        }
        me(e, t) {
            return wo(this, void 0, void 0, function* () {
                return this.client.fetch("/admin/users/me", { query: e, headers: t });
            });
        }
    }
    var So = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class To {
        constructor(e) {
            this.client = e;
        }
        list(e, t) {
            return So(this, void 0, void 0, function* () {
                return yield this.client.fetch("/admin/workflows-executions", {
                    query: e,
                    headers: t,
                });
            });
        }
        retrieve(e, t) {
            return So(this, void 0, void 0, function* () {
                return yield this.client.fetch(`/admin/workflows-executions/${e}`, {
                    headers: t,
                });
            });
        }
    }
    class Ao {
        constructor(e) {
            ((this.invite = new N(e)),
                (this.customer = new P(e)),
                (this.productCollection = new xi(e)),
                (this.productCategory = new _i(e)),
                (this.priceList = new te(e)),
                (this.pricePreference = new re(e)),
                (this.product = new qi(e)),
                (this.productType = new Di(e)),
                (this.upload = new go(e)),
                (this.region = new Vi(e)),
                (this.returnReason = new Yi(e)),
                (this.stockLocation = new oo(e)),
                (this.salesChannel = new Xi(e)),
                (this.fulfillmentSet = new j(e)),
                (this.fulfillment = new L(e)),
                (this.fulfillmentProvider = new I(e)),
                (this.shippingOption = new to(e)),
                (this.shippingProfile = new ro(e)),
                (this.inventoryItem = new U(e)),
                (this.notification = new W(e)),
                (this.order = new V(e)),
                (this.draftOrder = new k(e)),
                (this.orderEdit = new G(e)),
                (this.return = new Qi(e)),
                (this.claim = new b(e)),
                (this.taxRate = new fo(e)),
                (this.taxRegion = new po(e)),
                (this.store = new ao(e)),
                (this.productTag = new Fi(e)),
                (this.user = new bo(e)),
                (this.currency = new T(e)),
                (this.payment = new Q(e)),
                (this.productVariant = new Mi(e)),
                (this.refundReason = new Wi(e)),
                (this.exchange = new C(e)),
                (this.paymentCollection = new Y(e)),
                (this.apiKey = new p(e)),
                (this.workflowExecution = new To(e)),
                (this.reservation = new Gi(e)),
                (this.customerGroup = new O(e)),
                (this.promotion = new Ni(e)),
                (this.campaign = new g(e)),
                (this.plugin = new X(e)),
                (this.taxProvider = new uo(e)));
        }
    }
    var Po = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class $o {
        constructor(e, t) {
            ((this.register = (e, t, n) => Po(this, void 0, void 0, function* () {
                const { token: r } = yield this.client.fetch(`/auth/${e}/${t}/register`, { method: "POST", body: n });
                return (this.client.setToken(r), r);
            })),
                (this.login = (e, t, n) => Po(this, void 0, void 0, function* () {
                    const { token: r, location: i } = yield this.client.fetch(`/auth/${e}/${t}`, { method: "POST", body: n });
                    return i ? { location: i } : (yield this.setToken_(r), r);
                })),
                (this.callback = (e, t, n) => Po(this, void 0, void 0, function* () {
                    const { token: r } = yield this.client.fetch(`/auth/${e}/${t}/callback`, { method: "GET", query: n });
                    return (yield this.setToken_(r), r);
                })),
                (this.refresh = () => Po(this, void 0, void 0, function* () {
                    const { token: e } = yield this.client.fetch("/auth/token/refresh", { method: "POST" });
                    return (yield this.setToken_(e), e);
                })),
                (this.logout = () => Po(this, void 0, void 0, function* () {
                    var e, t;
                    ("session" ===
                        (null ===
                            (t =
                                null === (e = this.config) || void 0 === e
                                    ? void 0
                                    : e.auth) || void 0 === t
                            ? void 0
                            : t.type) &&
                        (yield this.client.fetch("/auth/session", { method: "DELETE" })),
                        this.client.clearToken());
                })),
                (this.resetPassword = (e, t, n) => Po(this, void 0, void 0, function* () {
                    yield this.client.fetch(`/auth/${e}/${t}/reset-password`, {
                        method: "POST",
                        body: n,
                        headers: { accept: "text/plain" },
                    });
                })),
                (this.updateProvider = (e, t, n, r) => Po(this, void 0, void 0, function* () {
                    yield this.client.fetch(`/auth/${e}/${t}/update`, {
                        method: "POST",
                        body: n,
                        headers: { Authorization: `Bearer ${r}` },
                    });
                })),
                (this.setToken_ = (e) => Po(this, void 0, void 0, function* () {
                    var t, n;
                    "session" ===
                        (null ===
                            (n =
                                null === (t = this.config) || void 0 === t ? void 0 : t.auth) ||
                            void 0 === n
                            ? void 0
                            : n.type)
                        ? yield this.client.fetch("/auth/session", {
                            method: "POST",
                            headers: { Authorization: `Bearer ${e}` },
                        })
                        : this.client.setToken(e);
                })),
                (this.client = e),
                (this.config = t));
        }
    }
    var Oo = (window && window.__awaiter) ||
        function (e, t, n, r) {
            return new (n || (n = Promise))(function (i, o) {
                function s(e) {
                    try {
                        d(r.next(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function a(e) {
                    try {
                        d(r.throw(e));
                    }
                    catch (e) {
                        o(e);
                    }
                }
                function d(e) {
                    var t;
                    e.done
                        ? i(e.value)
                        : ((t = e.value),
                            t instanceof n
                                ? t
                                : new n(function (e) {
                                    e(t);
                                })).then(s, a);
                }
                d((r = r.apply(e, t || [])).next());
            });
        };
    class Eo {
        constructor(e) {
            ((this.region = {
                list: (e, t) => Oo(this, void 0, void 0, function* () {
                    return this.client.fetch("/store/regions", {
                        query: e,
                        headers: t,
                    });
                }),
                retrieve: (e, t, n) => Oo(this, void 0, void 0, function* () {
                    return this.client.fetch(`/store/regions/${e}`, {
                        query: t,
                        headers: n,
                    });
                }),
            }),
                (this.collection = {
                    list: (e, t) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch("/store/collections", {
                            query: e,
                            headers: t,
                        });
                    }),
                    retrieve: (e, t, n) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/collections/${e}`, {
                            query: t,
                            headers: n,
                        });
                    }),
                }),
                (this.category = {
                    list: (e, t) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch("/store/product-categories", {
                            query: e,
                            headers: t,
                        });
                    }),
                    retrieve: (e, t, n) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/product-categories/${e}`, {
                            query: t,
                            headers: n,
                        });
                    }),
                }),
                (this.product = {
                    list: (e, t) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch("/store/products", {
                            query: e,
                            headers: t,
                        });
                    }),
                    retrieve: (e, t, n) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/products/${e}`, {
                            query: t,
                            headers: n,
                        });
                    }),
                }),
                (this.cart = {
                    create: (e, t, n) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch("/store/carts", {
                            method: "POST",
                            headers: n,
                            body: e,
                            query: t,
                        });
                    }),
                    update: (e, t, n, r) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/carts/${e}`, {
                            method: "POST",
                            headers: r,
                            body: t,
                            query: n,
                        });
                    }),
                    retrieve: (e, t, n) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/carts/${e}`, {
                            headers: n,
                            query: t,
                        });
                    }),
                    createLineItem: (e, t, n, r) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/carts/${e}/line-items`, {
                            method: "POST",
                            headers: r,
                            body: t,
                            query: n,
                        });
                    }),
                    updateLineItem: (e, t, n, r, i) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/carts/${e}/line-items/${t}`, {
                            method: "POST",
                            headers: i,
                            body: n,
                            query: r,
                        });
                    }),
                    deleteLineItem: (e, t, n) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/carts/${e}/line-items/${t}`, {
                            method: "DELETE",
                            headers: n,
                        });
                    }),
                    addShippingMethod: (e, t, n, r) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/carts/${e}/shipping-methods`, {
                            method: "POST",
                            headers: r,
                            body: t,
                            query: n,
                        });
                    }),
                    complete: (e, t, n) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/carts/${e}/complete`, {
                            method: "POST",
                            headers: n,
                            query: t,
                        });
                    }),
                    transferCart: (e, t, n) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/carts/${e}/customer`, {
                            method: "POST",
                            headers: n,
                            query: t,
                        });
                    }),
                }),
                (this.fulfillment = {
                    listCartOptions: (e, t) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch("/store/shipping-options", {
                            headers: t,
                            query: e,
                        });
                    }),
                    calculate: (e, t, n, r) => Oo(this, void 0, void 0, function* () {
                        return yield this.client.fetch(`/store/shipping-options/${e}/calculate`, { method: "POST", headers: r, body: t, query: n });
                    }),
                }),
                (this.payment = {
                    listPaymentProviders: (e, t) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch("/store/payment-providers", {
                            headers: t,
                            query: e,
                        });
                    }),
                    initiatePaymentSession: (e, t, n, r) => Oo(this, void 0, void 0, function* () {
                        var i;
                        let o = null === (i = e.payment_collection) || void 0 === i
                            ? void 0
                            : i.id;
                        if (!o) {
                            const t = { cart_id: e.id };
                            o = (yield this.client.fetch("/store/payment-collections", {
                                method: "POST",
                                headers: r,
                                body: t,
                            })).payment_collection.id;
                        }
                        return this.client.fetch(`/store/payment-collections/${o}/payment-sessions`, { method: "POST", headers: r, body: t, query: n });
                    }),
                }),
                (this.order = {
                    list: (e, t) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch("/store/orders", {
                            query: e,
                            headers: t,
                        });
                    }),
                    retrieve: (e, t, n) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/orders/${e}`, {
                            headers: n,
                            query: t,
                        });
                    }),
                    requestTransfer: (e, t, n, r) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/orders/${e}/transfer/request`, {
                            method: "POST",
                            headers: r,
                            body: t,
                            query: n,
                        });
                    }),
                    cancelTransfer: (e, t, n) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/orders/${e}/transfer/cancel`, {
                            method: "POST",
                            headers: n,
                            query: t,
                        });
                    }),
                    acceptTransfer: (e, t, n, r) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/orders/${e}/transfer/accept`, {
                            method: "POST",
                            headers: r,
                            body: t,
                            query: n,
                        });
                    }),
                    declineTransfer: (e, t, n, r) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/orders/${e}/transfer/decline`, {
                            method: "POST",
                            headers: r,
                            body: t,
                            query: n,
                        });
                    }),
                }),
                (this.customer = {
                    create: (e, t, n) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch("/store/customers", {
                            method: "POST",
                            headers: n,
                            body: e,
                            query: t,
                        });
                    }),
                    update: (e, t, n) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch("/store/customers/me", {
                            method: "POST",
                            headers: n,
                            body: e,
                            query: t,
                        });
                    }),
                    retrieve: (e, t) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch("/store/customers/me", {
                            query: e,
                            headers: t,
                        });
                    }),
                    createAddress: (e, t, n) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch("/store/customers/me/addresses", {
                            method: "POST",
                            headers: n,
                            body: e,
                            query: t,
                        });
                    }),
                    updateAddress: (e, t, n, r) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/customers/me/addresses/${e}`, {
                            method: "POST",
                            headers: r,
                            body: t,
                            query: n,
                        });
                    }),
                    listAddress: (e, t) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch("/store/customers/me/addresses", {
                            query: e,
                            headers: t,
                        });
                    }),
                    retrieveAddress: (e, t, n) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/customers/me/addresses/${e}`, {
                            query: t,
                            headers: n,
                        });
                    }),
                    deleteAddress: (e, t) => Oo(this, void 0, void 0, function* () {
                        return this.client.fetch(`/store/customers/me/addresses/${e}`, {
                            method: "DELETE",
                            headers: t,
                        });
                    }),
                }),
                (this.client = e));
        }
    }
    class ko {
        constructor(e) {
            ((this.client = new Ei(e)),
                (this.admin = new Ao(this.client)),
                (this.store = new Eo(this.client)),
                (this.auth = new $o(this.client, e)));
        }
    }
    const qo = "dh-is-busy";
    function Co(e) {
        const t = e.tagName;
        return ("BUTTON" === t ||
            "INPUT" === t ||
            "SELECT" === t ||
            "TEXTAREA" === t ||
            "LINK" === t);
    }
    function _o(e, t) {
        e &&
            (Co(e) && (e.disabled = t),
                t
                    ? (e.setAttribute("aria-disabled", "true"),
                        e.classList.add(qo),
                        e.setAttribute("data-dh-busy", ""))
                    : (e.setAttribute("aria-disabled", "false"),
                        e.classList.remove(qo),
                        e.removeAttribute("data-dh-busy")));
    }
    function Lo(e) {
        return (!!e &&
            (e.classList.contains(qo) ||
                "true" === e.getAttribute("aria-disabled") ||
                e.hasAttribute("data-dh-busy") ||
                (Co(e) && e.disabled)));
    }
    function xo(e, t) {
        e && e.forEach((e) => _o(e, t));
    }
    const Io = {
        cart: {
            itemAdded: "تم إضافة العنصر إلى السلة!",
            itemRemoved: "تم إزالة العنصر من السلة.",
            failedToAdd: "فشل في إضافة العنصر: ",
            failedToRemove: "فشل في إزالة العنصر: ",
            failedToUpdate: "فشل في تحديث السلة: ",
            quantityExceeded: "لا يمكن أن تتجاوز الكمية 99",
            failedToLoad: "فشل في تحميل السلة: ",
            notAvailableInStockLocation: "المنتج غير موجود في موقع التخزون",
            outOfStock: "عذرًا،الكمية نفدت من المخزون",
        },
        ui: {
            cartHeader: "سلة التسوق",
            emptyCartTitle: "سلة التسوق فارغة",
            emptyCartMessage: "سلة التسوق فارغة. ابدأ التسوق لإضافة عناصر!",
            continueShopping: "استمر في التسوق",
            clearCart: "إفراغ السلة",
            checkout: "إتمام الشراء",
            viewCart: "عرض السلة",
            yourCart: "سلتك",
        },
        summary: {
            subtotal: "المجموع الفرعي",
            total: "المجموع الكلي",
            items: "عناصر",
            item: "عنصر",
        },
        actions: {
            remove: "إزالة",
            quantity: "الكمية",
            price: "السعر",
            variant: "النوع",
            selectVariant: "اختر النوع",
            outOfStock: "غير متوفر في المخزون",
            addToCart: "أضف إلى السلة",
            addToCartQuantity: "أضف {quantity} إلى السلة",
            selectOptions: "اختر الخيارات",
        },
        common: {
            unknownError: "خطأ غير معروف",
            loading: "جاري التحميل...",
            success: "تم بنجاح",
            error: "خطأ",
            cancel: "إلغاء",
            confirm: "تأكيد",
            save: "حفظ",
            edit: "تعديل",
            delete: "حذف",
            close: "إغلاق",
            adding: "جاري الإضافة...",
            itemNotFound: "العنصر غير موجود",
        },
        auth: {
            loginSuccess: "تم تسجيل الدخول بنجاح!",
            loginFailed: "فشل تسجيل الدخول: ",
            invalidCredentials: "بيانات الاعتماد غير صالحة",
            registrationSuccess: "تم التسجيل بنجاح!",
            registrationFailed: "فشل التسجيل: ",
            pleaseLoginToUpdateProfile: "يرجى تسجيل الدخول لتحديث الملف الشخصي",
            pleaseLoginToAddAddress: "يرجى تسجيل الدخول لإضافة عنوان",
            pleaseLoginToUpdateAddress: "يرجى تسجيل الدخول لتحديث العنوان",
            pleaseLoginToDeleteAddress: "يرجى تسجيل الدخول لحذف العنوان",
            logoutSuccess: "تم تسجيل الخروج بنجاح!",
            loggedOut: "تم تسجيل الخروج!",
            profileUpdated: "تم تحديث الملف الشخصي بنجاح!",
            addressAdded: "تم إضافة العنوان بنجاح!",
            addressUpdated: "تم تحديث العنوان بنجاح!",
            addressDeleted: "تم حذف العنوان بنجاح!",
            failedToLoadProfile: "فشل في تحميل الملف الشخصي: ",
            failedToUpdateProfile: "فشل في تحديث الملف الشخصي: ",
            failedToLoadAddresses: "فشل في تحميل العناوين: ",
            failedToAddAddress: "فشل في إضافة العنوان: ",
            failedToUpdateAddress: "فشل في تحديث العنوان: ",
            failedToDeleteAddress: "فشل في حذف العنوان: ",
            failedToLoadOrders: "فشل في تحميل الطلبات: ",
            failedToLoadOrderDetails: "فشل في تحميل تفاصيل الطلب: ",
            pleaseAuthenticate: "يرجى المصادقة لعرض الملف الشخصي",
            pleaseAuthenticateToUpdate: "يرجى المصادقة لتحديث الملف الشخصي",
            pleaseAuthenticateToAddAddress: "يرجى المصادقة لإضافة عنوان",
            noAuthTokenAvailable: "لا يوجد رمز مصادقة متاح",
            authenticationSuccessful: "تمت المصادقة بنجاح!",
            authenticationFailed: "فشلت المصادقة: ",
            loginSuccessfulProceed: "تم تسجيل الدخول بنجاح! يمكنك الآن المتابعة إلى الدفع.",
            statelessAuthNotInitialized: "لم يتم تهيئة المصادقة اللاسلكية",
        },
        otp: {
            otpSent: "تم إرسال رمز التحقق بنجاح!",
            otpSentToPhone: "تم إرسال رمز التحقق إلى هاتفك",
            failedToSendOTP: "فشل في إرسال رمز التحقق: ",
            phoneRequired: "رقم الهاتف مطلوب",
            phoneMustBe9Digits: "يجب أن يكون رقم الهاتف مكونًا من 9 أرقام بالضبط",
            missingRequiredFields: "الحقول المطلوبة مفقودة",
        },
        wishlist: {
            pleaseLoginToUse: "يرجى تسجيل الدخول لاستخدام قائمة الأمنيات",
            pleaseLoginToView: "يرجى تسجيل الدخول لعرض قائمة الأمنيات",
            pleaseLoginToAdd: "يرجى تسجيل الدخول للإضافة إلى قائمة الأمنيات",
            pleaseLoginToRemove: "يرجى تسجيل الدخول للإزالة من قائمة الأمنيات",
            addedToWishlist: "تمت الإضافة إلى قائمة الأمنيات",
            removedFromWishlist: "تمت الإزالة من قائمة الأمنيات",
            itemNotFoundInWishlist: "العنصر غير موجود في قائمة الأمنيات",
            failedToCreateWishlist: "فشل في إنشاء قائمة الأمنيات",
            failedToLoadWishlist: "فشل في تحميل قائمة الأمنيات: ",
            failedToAddToWishlist: "فشل في الإضافة إلى قائمة الأمنيات: ",
            failedToRemoveFromWishlist: "فشل في الإزالة من قائمة الأمنيات: ",
            wishlistNotFound: "قائمة الأمنيات غير موجودة",
        },
        checkout: { redirectingToCheckout: "جاري التوجيه إلى الدفع..." },
        errors: {
            cartNotFound: "السلة غير موجودة",
            wishlistNotFound: "قائمة الأمنيات غير موجودة",
            missingVariantId: "معرف المنتج مفقود (data-dh-variant-id)",
            unknownFormAction: "إجراء النموذج غير معروف: ",
            useRemoveButton: "استخدم زر الإزالة لحذف العنصر",
            invalidOTP: "رمز التحقق غير صحيح",
            noTokenReceived: "لم يتم استلام رمز المصادقة من الخادم",
            noWishlistFound: "لم يتم العثور على قائمة أمنيات للعميل",
            httpError: "خطأ في الخادم",
            shippingProfileNotAllowedByPlan: "لا يمكن إضافة هذا المنتج لأن ملف الشحن الخاص به غير مسموح به في الخطة الحالية.",
        },
        feedback: { variantUpdatedSuccessfully: "تم تحديث النوع بنجاح" },
        review: {
            pleaseLoginToReview: "يرجى تسجيل الدخول لإنشاء مراجعة",
            reviewSubmitted: "تم إرسال المراجعة بنجاح",
            failedToSubmitReview: "فشل في إرسال المراجعة: ",
        },
        profile: {
            profileInformation: "معلومات الملف الشخصي",
            myProfile: "ملفي الشخصي",
            myAddresses: "عناويني",
            myOrders: "طلباتي",
            name: "الاسم",
            email: "البريد الإلكتروني",
            phone: "الهاتف",
            notProvided: "غير مقدم",
            memberSince: "عضو منذ",
            noAddressesFound: "لم يتم العثور على عناوين.",
            noOrdersFound: "لم يتم العثور على طلبات.",
            orderNumber: "الطلب #",
            status: "الحالة",
            total: "المجموع",
            date: "التاريخ",
            items: "العناصر",
            viewDetails: "عرض التفاصيل",
            payment: "الدفع",
            fulfillment: "التنفيذ",
            subtotal: "المجموع الفرعي",
            shipping: "الشحن",
            tax: "الضريبة",
            quantity: "الكمية",
            price: "السعر",
        },
    }, Fo = {
        cart: {
            itemAdded: "Item added to cart!",
            itemRemoved: "Item removed from cart.",
            failedToAdd: "Failed to add item: ",
            failedToRemove: "Failed to remove item: ",
            failedToUpdate: "Failed to update cart: ",
            quantityExceeded: "Quantity cannot exceed 99",
            failedToLoad: "Failed to load cart: ",
            notAvailableInStockLocation: "Product is not available in stock location",
            outOfStock: "Out of stock",
        },
        ui: {
            cartHeader: "Shopping Cart",
            emptyCartTitle: "Your Cart is Empty",
            emptyCartMessage: "Your cart is empty. Start shopping to add items!",
            continueShopping: "Continue Shopping",
            clearCart: "Clear Cart",
            checkout: "Checkout",
            viewCart: "View Cart",
            yourCart: "Your Cart",
        },
        summary: {
            subtotal: "Subtotal",
            total: "Total",
            items: "items",
            item: "item",
        },
        actions: {
            remove: "Remove",
            quantity: "Quantity",
            price: "Price",
            variant: "Variant",
            selectVariant: "Select variant",
            outOfStock: "Out of stock",
            addToCart: "Add to Cart",
            addToCartQuantity: "Add {quantity} to Cart",
            selectOptions: "Select Options",
        },
        common: {
            unknownError: "Unknown error",
            loading: "Loading...",
            success: "Success",
            error: "Error",
            cancel: "Cancel",
            confirm: "Confirm",
            save: "Save",
            edit: "Edit",
            delete: "Delete",
            close: "Close",
            adding: "Adding...",
            itemNotFound: "Item not found",
        },
        auth: {
            loginSuccess: "Login successful!",
            loginFailed: "Login failed: ",
            invalidCredentials: "Invalid credentials",
            registrationSuccess: "Registration successful!",
            registrationFailed: "Registration failed: ",
            pleaseLoginToUpdateProfile: "Please login to update profile",
            pleaseLoginToAddAddress: "Please login to add address",
            pleaseLoginToUpdateAddress: "Please login to update address",
            pleaseLoginToDeleteAddress: "Please login to delete address",
            logoutSuccess: "Logged out successfully!",
            loggedOut: "Logged out!",
            profileUpdated: "Profile updated successfully!",
            addressAdded: "Address added successfully!",
            addressUpdated: "Address updated successfully!",
            addressDeleted: "Address deleted successfully!",
            failedToLoadProfile: "Failed to load profile: ",
            failedToUpdateProfile: "Failed to update profile: ",
            failedToLoadAddresses: "Failed to load addresses: ",
            failedToAddAddress: "Failed to add address: ",
            failedToUpdateAddress: "Failed to update address: ",
            failedToDeleteAddress: "Failed to delete address: ",
            failedToLoadOrders: "Failed to load orders: ",
            failedToLoadOrderDetails: "Failed to load order details: ",
            pleaseAuthenticate: "Please authenticate to view profile",
            pleaseAuthenticateToUpdate: "Please authenticate to update profile",
            pleaseAuthenticateToAddAddress: "Please authenticate to add address",
            noAuthTokenAvailable: "No authentication token available",
            authenticationSuccessful: "Authentication successful!",
            authenticationFailed: "Authentication failed: ",
            loginSuccessfulProceed: "Login successful! You can now proceed to checkout.",
            statelessAuthNotInitialized: "Stateless authentication not initialized",
        },
        otp: {
            otpSent: "OTP sent successfully!",
            otpSentToPhone: "OTP sent to your phone",
            failedToSendOTP: "Failed to send OTP: ",
            phoneRequired: "Phone number is required",
            phoneMustBe9Digits: "Phone number must be exactly 9 digits",
            missingRequiredFields: "Missing required fields",
        },
        wishlist: {
            pleaseLoginToUse: "Please login to use wishlist",
            pleaseLoginToView: "Please login to view wishlist",
            pleaseLoginToAdd: "Please login to add to wishlist",
            pleaseLoginToRemove: "Please login to remove from wishlist",
            addedToWishlist: "Added to wishlist",
            removedFromWishlist: "Removed from wishlist",
            itemNotFoundInWishlist: "Item not found in wishlist",
            failedToCreateWishlist: "Failed to create wishlist",
            failedToLoadWishlist: "Failed to load wishlist: ",
            failedToAddToWishlist: "Failed to add to wishlist: ",
            failedToRemoveFromWishlist: "Failed to remove from wishlist: ",
            wishlistNotFound: "Wishlist not found",
        },
        checkout: { redirectingToCheckout: "Redirecting to checkout..." },
        errors: {
            cartNotFound: "Cart not found",
            wishlistNotFound: "Wishlist not found",
            missingVariantId: "Missing data-dh-variant-id",
            unknownFormAction: "Unknown form action: ",
            useRemoveButton: "Use remove button to delete item",
            invalidOTP: "Invalid OTP",
            noTokenReceived: "No token received from server",
            noWishlistFound: "No wishlist found for customer",
            httpError: "Server error",
            shippingProfileNotAllowedByPlan: "Cannot add this item because its shipping profile isn't allowed by the current plan.",
        },
        feedback: { variantUpdatedSuccessfully: "Variant updated successfully" },
        review: {
            pleaseLoginToReview: "Please login to create a review",
            reviewSubmitted: "Review submitted successfully",
            failedToSubmitReview: "Failed to submit review: ",
        },
        profile: {
            profileInformation: "Profile Information",
            myProfile: "My Profile",
            myAddresses: "My Addresses",
            myOrders: "My Orders",
            name: "Name",
            email: "Email",
            phone: "Phone",
            notProvided: "Not provided",
            memberSince: "Member since",
            noAddressesFound: "No addresses found.",
            noOrdersFound: "No orders found.",
            orderNumber: "Order #",
            status: "Status",
            total: "Total",
            date: "Date",
            items: "Items",
            viewDetails: "View Details",
            payment: "Payment",
            fulfillment: "Fulfillment",
            subtotal: "Subtotal",
            shipping: "Shipping",
            tax: "Tax",
            quantity: "Quantity",
            price: "Price",
        },
    };
    const jo = new (class {
        constructor(e) {
            ((this.currentLocale = "ar"),
                (this.fallbackLocale = "ar"),
                (this.autoDetect = !1),
                (this.messages = { ar: Io, en: Fo }),
                e && this.configure(e),
                this.autoDetect && this.detectLocale(),
                this.updateDocumentDirection());
        }
        configure(e) {
            (e.locale && this.setLocale(e.locale),
                e.fallbackLocale && (this.fallbackLocale = e.fallbackLocale),
                void 0 !== e.autoDetect &&
                    ((this.autoDetect = e.autoDetect),
                        this.autoDetect && this.detectLocale()));
        }
        setLocale(e) {
            this.messages[e] &&
                ((this.currentLocale = e), this.updateDocumentDirection());
        }
        getLocale() {
            return this.currentLocale;
        }
        getMessage(e, t) {
            const n = this.getMessageByPath(e) || e;
            return t ? this.interpolateParams(n, t) : n;
        }
        getMessageByPath(e) {
            const t = e.split(".");
            let n = this.messages[this.currentLocale];
            for (const e of t) {
                if (!n || void 0 === n[e]) {
                    n = void 0;
                    break;
                }
                n = n[e];
            }
            if (!n && this.currentLocale !== this.fallbackLocale) {
                n = this.messages[this.fallbackLocale];
                for (const e of t) {
                    if (!n || void 0 === n[e]) {
                        n = void 0;
                        break;
                    }
                    n = n[e];
                }
            }
            return n || e;
        }
        interpolateParams(e, t) {
            let n = e;
            return (Object.entries(t).forEach(([e, t]) => {
                n = n.replace(new RegExp(`{${e}}`, "g"), String(t));
            }),
                n);
        }
        detectLocale() {
            const e = navigator.language || navigator.languages?.[0];
            if (e) {
                const t = e.toLowerCase();
                if (t.startsWith("ar"))
                    return void this.setLocale("ar");
                if (t.startsWith("en"))
                    return void this.setLocale("en");
            }
            const t = document.documentElement.lang;
            if (t) {
                const e = t.toLowerCase();
                if (e.startsWith("ar"))
                    return void this.setLocale("ar");
                if (e.startsWith("en"))
                    return void this.setLocale("en");
            }
            this.setLocale("ar");
        }
        updateDocumentDirection() {
            const e = "ar" === this.currentLocale;
            ((document.documentElement.dir = e ? "rtl" : "ltr"),
                (document.documentElement.lang = this.currentLocale));
        }
        isRTL() {
            return "ar" === this.currentLocale;
        }
        getDirection() {
            return this.isRTL() ? "rtl" : "ltr";
        }
        getSupportedLocales() {
            return Object.keys(this.messages);
        }
        addLocale(e, t) {
            this.messages[e] = t;
        }
    })(), Do = (e, t) => jo.getMessage(e, t), Uo = () => Do("cart.itemAdded"), Mo = () => Do("cart.itemRemoved"), Ro = () => Do("cart.failedToAdd"), No = () => Do("cart.failedToRemove"), Bo = () => Do("cart.failedToUpdate"), Wo = () => Do("cart.quantityExceeded"), Ko = () => Do("cart.failedToLoad"), Vo = () => Do("cart.notAvailableInStockLocation"), Ho = () => Do("cart.outOfStock"), Go = () => Do("common.unknownError"), zo = () => Do("common.delete"), Qo = () => Do("common.close"), Jo = () => Do("common.adding"), Yo = () => Do("common.itemNotFound"), Zo = () => Do("auth.loginSuccess"), Xo = () => Do("auth.loginFailed"), es = () => Do("auth.invalidCredentials"), ts = () => Do("auth.registrationSuccess"), ns = () => Do("auth.registrationFailed"), rs = () => Do("auth.pleaseLoginToUpdateProfile"), is = () => Do("auth.pleaseLoginToAddAddress"), os = () => Do("auth.pleaseLoginToUpdateAddress"), ss = () => Do("auth.pleaseLoginToDeleteAddress"), as = () => Do("auth.logoutSuccess"), ds = () => Do("auth.loggedOut"), cs = () => Do("auth.profileUpdated"), us = () => Do("auth.addressAdded"), ls = () => Do("auth.addressUpdated"), hs = () => Do("auth.addressDeleted"), fs = () => Do("auth.failedToLoadProfile"), ms = () => Do("auth.failedToUpdateProfile"), ys = () => Do("auth.failedToLoadAddresses"), ps = () => Do("auth.failedToAddAddress"), vs = () => Do("auth.failedToUpdateAddress"), gs = () => Do("auth.failedToDeleteAddress"), ws = () => Do("auth.failedToLoadOrders"), bs = () => Do("auth.failedToLoadOrderDetails"), Ss = () => Do("auth.pleaseAuthenticate"), Ts = () => Do("auth.pleaseAuthenticateToUpdate"), As = () => Do("auth.pleaseAuthenticateToAddAddress"), Ps = () => Do("auth.noAuthTokenAvailable"), $s = () => Do("auth.authenticationSuccessful"), Os = () => Do("auth.authenticationFailed"), Es = () => Do("auth.loginSuccessfulProceed"), ks = () => Do("auth.statelessAuthNotInitialized"), qs = () => Do("otp.otpSent"), Cs = () => Do("otp.otpSentToPhone"), _s = () => Do("otp.failedToSendOTP"), Ls = () => Do("otp.phoneRequired"), xs = () => Do("otp.phoneMustBe9Digits"), Is = () => Do("otp.missingRequiredFields"), Fs = () => Do("wishlist.pleaseLoginToUse"), js = () => Do("wishlist.pleaseLoginToView"), Ds = () => Do("wishlist.pleaseLoginToAdd"), Us = () => Do("wishlist.pleaseLoginToRemove"), Ms = () => Do("wishlist.addedToWishlist"), Rs = () => Do("wishlist.removedFromWishlist"), Ns = () => Do("wishlist.itemNotFoundInWishlist"), Bs = () => Do("wishlist.failedToCreateWishlist"), Ws = () => Do("wishlist.failedToLoadWishlist"), Ks = () => Do("wishlist.failedToAddToWishlist"), Vs = () => Do("wishlist.failedToRemoveFromWishlist"), Hs = () => Do("checkout.redirectingToCheckout"), Gs = () => Do("errors.cartNotFound"), zs = () => Do("errors.wishlistNotFound"), Qs = () => Do("errors.missingVariantId"), Js = () => Do("errors.unknownFormAction"), Ys = () => Do("errors.useRemoveButton"), Zs = () => Do("errors.invalidOTP"), Xs = () => Do("errors.noTokenReceived"), ea = () => Do("errors.noWishlistFound"), ta = () => Do("errors.shippingProfileNotAllowedByPlan"), na = () => Do("feedback.variantUpdatedSuccessfully"), ra = () => Do("review.pleaseLoginToReview"), ia = () => Do("review.reviewSubmitted"), oa = () => Do("review.failedToSubmitReview"), sa = () => Do("profile.profileInformation"), aa = () => Do("profile.myProfile"), da = () => Do("profile.myAddresses"), ca = () => Do("profile.myOrders"), ua = () => Do("profile.name"), la = () => Do("profile.email"), ha = () => Do("profile.phone"), fa = () => Do("profile.notProvided"), ma = () => Do("profile.memberSince"), ya = () => Do("profile.noAddressesFound"), pa = () => Do("profile.noOrdersFound"), va = () => Do("profile.orderNumber"), ga = () => Do("profile.status"), wa = () => Do("profile.total"), ba = () => Do("profile.date"), Sa = () => Do("profile.items"), Ta = () => Do("profile.viewDetails"), Aa = () => Do("profile.payment"), Pa = () => Do("profile.fulfillment"), $a = () => Do("profile.subtotal"), Oa = () => Do("profile.shipping"), Ea = () => Do("profile.tax"), ka = () => Do("profile.quantity"), qa = () => Do("profile.price");
    class Ca {
        constructor(e, t, n) {
            ((this.CART_FIELDS =
                "+items.*,+items.variant.*,+items.product.*,+items.product.variants.*,+subtotal,+total,+tax_total"),
                (this.medusa = e),
                (this.config = t),
                (this.onFeedback = n));
        }
        setActionBusy(e, t) {
            _o(e, t);
            const n = e?.closest("[data-dh-cart-item-id]");
            if (n) {
                xo(n.querySelectorAll("[data-dh-cart-item-action]"), t);
            }
        }
        async retrieveAndDispatchCart(e) {
            const { cart: t } = await this.medusa.store.cart.retrieve(e, {
                fields: this.CART_FIELDS,
            });
            return (window.dispatchEvent(new CustomEvent("dh:cart-updated", { detail: { cart: t } })),
                t);
        }
        async getOrCreateCart() {
            let e = d();
            if (e)
                try {
                    const { cart: t } = await this.medusa.store.cart.retrieve(e);
                    if (!t.completed_at)
                        return e;
                    (console.log("[Cart] Existing cart is completed, creating new cart"),
                        u(),
                        (e = null));
                }
                catch (t) {
                    (console.log("[Cart] Error retrieving cart, creating new one:", t),
                        u(),
                        (e = null));
                }
            const t = r(), n = t ? { region_id: t } : {}, { cart: i } = await this.medusa.store.cart.create(n);
            return (c(i.id),
                console.log("[Cart] New cart created:", i.id, t ? `(region: ${t})` : ""),
                i.id);
        }
        async getCart() {
            const e = d();
            if (!e)
                return null;
            try {
                const { cart: t } = await this.medusa.store.cart.retrieve(e);
                return t.completed_at
                    ? (console.log("[Cart] Cart is completed, clearing cart ID"),
                        u(),
                        null)
                    : t;
            }
            catch (e) {
                return (console.log("[Cart] Error retrieving cart:", e), u(), null);
            }
        }
        async addItem(e, t) {
            const n = t, r = n?.innerHTML || "";
            try {
                (this.setActionBusy(t, !0),
                    n && (n.innerHTML = dhSafeHtml(Jo())),
                    console.log("[Cart] Adding item:", e.variantId));
                const r = await this.getOrCreateCart();
                (await this.medusa.store.cart.createLineItem(r, {
                    variant_id: e.variantId,
                    quantity: e.quantity,
                }),
                    console.log("[Cart] Item added successfully"),
                    this.onFeedback(Uo(), "success", t));
            }
            catch (e) {
                console.error("[Cart] Failed to add item:", e);
                const n = e?.message || "";
                let r = "";
                ((r = n.includes("is not associated with any stock location")
                    ? Vo()
                    : n.includes("does not have the required inventory")
                        ? Ho()
                        : n.includes("errors.shippingProfileNotAllowedByPlan")
                            ? ta()
                            : Ro() + (n || "Unknown error")),
                    this.onFeedback(r, "error", t));
            }
            finally {
                (this.setActionBusy(t, !1), n && (n.innerHTML = dhSafeHtml(r)));
            }
        }
        async removeItem(e, t) {
            try {
                (this.setActionBusy(t, !0), console.log("[Cart] Removing item:", e));
                const n = await this.getOrCreateCart();
                (await this.medusa.store.cart.deleteLineItem(n, e),
                    console.log("[Cart] Item removed"),
                    await this.retrieveAndDispatchCart(n),
                    this.onFeedback(Mo(), "success", t));
            }
            catch (e) {
                (console.error("[Cart] Failed to remove:", e),
                    this.onFeedback(No() + (e?.message || "Unknown error"), "error", t));
            }
            finally {
                this.setActionBusy(t, !1);
            }
        }
        async updateQuantity(e, t, n) {
            try {
                if ((this.setActionBusy(n, !0), t < 1))
                    return void this.onFeedback(Ys(), "error", n);
                if (t > 99)
                    return void this.onFeedback(Wo(), "error", n);
                console.log("[Cart] Updating quantity:", e, t);
                const r = await this.getOrCreateCart();
                (await this.medusa.store.cart.updateLineItem(r, e, { quantity: t }),
                    console.log("[Cart] Quantity updated"),
                    await this.retrieveAndDispatchCart(r));
            }
            catch (e) {
                (console.error("[Cart] Failed to update:", e),
                    this.onFeedback(Bo() + (e?.message || "Unknown error"), "error", n));
            }
            finally {
                this.setActionBusy(n, !1);
            }
        }
        async getCartItemCount() {
            try {
                const e = d();
                if (!e)
                    return 0;
                const { cart: t } = await this.medusa.store.cart.retrieve(e);
                return t && t.items ? t.items.reduce((e, t) => e + t.quantity, 0) : 0;
            }
            catch (e) {
                return 0;
            }
        }
        async increaseQuantity(e, t) {
            try {
                (this.setActionBusy(t, !0),
                    console.log("[Cart] Increasing quantity for:", e));
                const n = await this.getOrCreateCart(), { cart: r } = await this.medusa.store.cart.retrieve(n), i = r.items.find((t) => t.id === e);
                if (!i)
                    return (this.onFeedback(Bo() + Yo(), "error", t), null);
                const o = i.quantity + 1;
                return o > 99
                    ? (this.onFeedback(Wo(), "error", t), i.quantity)
                    : (await this.medusa.store.cart.updateLineItem(n, e, { quantity: o }),
                        console.log("[Cart] Quantity increased to:", o),
                        await this.retrieveAndDispatchCart(n),
                        o);
            }
            catch (e) {
                return (console.error("[Cart] Failed to increase quantity:", e),
                    this.onFeedback(Bo() + (e?.message || "Unknown error"), "error", t),
                    null);
            }
            finally {
                this.setActionBusy(t, !1);
            }
        }
        async decreaseQuantity(e, t) {
            try {
                (this.setActionBusy(t, !0),
                    console.log("[Cart] Decreasing quantity for:", e));
                const n = await this.getOrCreateCart(), { cart: r } = await this.medusa.store.cart.retrieve(n), i = r.items.find((t) => t.id === e);
                if (!i)
                    return (this.onFeedback(Bo() + Yo(), "error", t), null);
                if (i.quantity <= 1)
                    return (console.log("[Cart] Cannot decrease below minimum quantity of 1"),
                        i.quantity);
                const o = i.quantity - 1;
                return (await this.medusa.store.cart.updateLineItem(n, e, { quantity: o }),
                    console.log("[Cart] Quantity decreased to:", o),
                    await this.retrieveAndDispatchCart(n),
                    o);
            }
            catch (e) {
                return (console.error("[Cart] Failed to decrease quantity:", e),
                    this.onFeedback(Bo() + (e?.message || "Unknown error"), "error", t),
                    null);
            }
            finally {
                this.setActionBusy(t, !1);
            }
        }
        async changeVariant(e, t, n) {
            try {
                (this.setActionBusy(n, !0),
                    console.log("[Cart] Changing variant from line item:", e, "to variant:", t));
                const r = await this.getOrCreateCart(), { cart: i } = await this.medusa.store.cart.retrieve(r), o = i.items.find((t) => t.id === e);
                if (!o)
                    return (this.onFeedback(Bo() + Yo(), "error", n), null);
                const s = o.quantity;
                (await this.medusa.store.cart.deleteLineItem(r, e),
                    console.log("[Cart] Old variant removed"));
                const a = (await this.medusa.store.cart.createLineItem(r, {
                    variant_id: t,
                    quantity: s,
                })).cart.items.find((e) => e.variant_id === t), d = a?.id;
                return (console.log("[Cart] New variant added with line item ID:", d),
                    this.onFeedback(na(), "success", n),
                    d || null);
            }
            catch (e) {
                console.error("[Cart] Failed to change variant:", e);
                const t = e?.message || "";
                let r = "";
                return ((r = t.includes("is not associated with any stock location")
                    ? Vo()
                    : t.includes("does not have the required inventory")
                        ? Ho()
                        : Bo() + (t || "Unknown error")),
                    this.onFeedback(r, "error", n),
                    null);
            }
            finally {
                this.setActionBusy(n, !1);
            }
        }
    }
    class _a {
        constructor(e, t, n) {
            this.cartOperations = new Ca(e, t, n);
        }
        async handleAddItemAction(e, t) {
            try {
                (await this.cartOperations.addItem(e, t),
                    await this.updateCartCountBadges());
            }
            catch (e) { }
        }
        async handleRemoveItemAction(e, t) {
            try {
                (await this.cartOperations.removeItem(e, t),
                    await this.updateCartCountBadges());
            }
            catch (e) { }
        }
        async handleUpdateQuantityAction(e, t, n) {
            try {
                (await this.cartOperations.updateQuantity(e, t, n),
                    await this.updateCartCountBadges());
            }
            catch (e) { }
        }
        async getCartItemCount() {
            return this.cartOperations.getCartItemCount();
        }
        async updateCartCountBadges() {
            const e = await this.getCartItemCount();
            document.querySelectorAll("[data-dh-cart-count]").forEach((t) => {
                t.textContent = String(e);
            });
        }
        async getCart() {
            return this.cartOperations.getCart();
        }
        async retrieveAndDispatchCart(e) {
            return this.cartOperations.retrieveAndDispatchCart(e);
        }
        async handleIncreaseQuantityAction(e, t) {
            try {
                const n = await this.cartOperations.increaseQuantity(e, t);
                return (await this.updateCartCountBadges(), n);
            }
            catch (e) {
                return null;
            }
        }
        async handleDecreaseQuantityAction(e, t) {
            try {
                const n = await this.cartOperations.decreaseQuantity(e, t);
                return (await this.updateCartCountBadges(), n);
            }
            catch (e) {
                return null;
            }
        }
        async handleChangeVariantAction(e, t, n) {
            try {
                const r = await this.cartOperations.changeVariant(e, t, n);
                return (await this.updateCartCountBadges(), r);
            }
            catch (e) {
                return null;
            }
        }
        async reinitializeCart() {
            await this.updateCartCountBadges();
        }
        destroy() { }
    }
    class La {
        constructor(e, t, n) {
            ((this.currentUser = null),
                (this.medusa = e),
                (this.config = t),
                (this.onFeedback = n),
                (this.currentUser = l()),
                (function () {
                    const e = new URLSearchParams(window.location.search), t = e.get("session_id"), n = e.get("auth_token");
                    if (t && n) {
                        (sessionStorage.setItem("checkout_session_id", t),
                            sessionStorage.setItem("checkout_auth_token", n));
                        const e = window.location.href.split("?")[0];
                        (window.history.replaceState({}, document.title, e),
                            window.location.reload());
                    }
                })());
        }
        async handleLoginAction(e, t) {
            try {
                const n = await this.medusa.auth.login(e), r = {
                    id: n.user.id,
                    email: n.user.email,
                    firstName: n.user.first_name,
                    lastName: n.user.last_name,
                    phone: n.user.phone,
                    token: n.token,
                };
                ((this.currentUser = r),
                    h(r),
                    this.onFeedback(Zo(), "success", t),
                    this.updateUserElements(),
                    "http://localhost:3003" !== window.location.hostname &&
                        this.offerSessionTransfer());
            }
            catch (e) {
                this.onFeedback(Xo() + (e?.message || es()), "error", t);
            }
        }
        async handleRegisterAction(e, t) {
            try {
                const n = await this.medusa.auth.register(e), r = {
                    id: n.user.id,
                    email: n.user.email,
                    firstName: n.user.first_name,
                    lastName: n.user.last_name,
                    phone: n.user.phone,
                    token: n.token,
                };
                ((this.currentUser = r),
                    h(r),
                    this.onFeedback(ts(), "success", t),
                    this.updateUserElements());
            }
            catch (e) {
                this.onFeedback(ns() + (e?.message || Go()), "error", t);
            }
        }
        async handleLogoutAction(e) {
            try {
                (this.currentUser?.token && (await this.medusa.auth.logout()),
                    (this.currentUser = null),
                    f(),
                    this.clearCheckoutSession(),
                    this.onFeedback(as(), "success", e),
                    this.updateUserElements());
            }
            catch (t) {
                ((this.currentUser = null),
                    f(),
                    this.clearCheckoutSession(),
                    this.onFeedback(ds(), "success", e),
                    this.updateUserElements());
            }
        }
        getCurrentUser() {
            return this.currentUser;
        }
        isLoggedIn() {
            return null !== this.currentUser;
        }
        async getUserProfile() {
            if (!this.currentUser)
                return null;
            try {
                return (await this.medusa.store.customer.retrieve()).customer;
            }
            catch (e) {
                return (this.onFeedback(fs() + (e?.message || Go()), "error"), null);
            }
        }
        async updateUserProfile(e, t) {
            if (this.currentUser)
                try {
                    await this.medusa.store.customer.update(e);
                    (this.onFeedback(cs(), "success", t), this.updateUserElements());
                }
                catch (e) {
                    this.onFeedback(ms() + (e?.message || Go()), "error", t);
                }
            else
                this.onFeedback(rs(), "error", t);
        }
        async getUserAddresses() {
            if (!this.currentUser)
                return [];
            try {
                return ((await this.medusa.store.customer.addresses.list()).addresses || []);
            }
            catch (e) {
                return (this.onFeedback(ys() + (e?.message || Go()), "error"), []);
            }
        }
        async addUserAddress(e, t) {
            if (this.currentUser)
                try {
                    (await this.medusa.store.customer.addresses.create(e),
                        this.onFeedback(us(), "success", t));
                }
                catch (e) {
                    this.onFeedback(ps() + (e?.message || Go()), "error", t);
                }
            else
                this.onFeedback(is(), "error", t);
        }
        async updateUserAddress(e, t, n) {
            if (this.currentUser)
                try {
                    (await this.medusa.store.customer.addresses.update(e, t),
                        this.onFeedback(ls(), "success", n));
                }
                catch (e) {
                    this.onFeedback(vs() + (e?.message || Go()), "error", n);
                }
            else
                this.onFeedback(os(), "error", n);
        }
        async deleteUserAddress(e, t) {
            if (this.currentUser)
                try {
                    (await this.medusa.store.customer.addresses.delete(e),
                        this.onFeedback(hs(), "success", t));
                }
                catch (e) {
                    this.onFeedback(gs() + (e?.message || Go()), "error", t);
                }
            else
                this.onFeedback(ss(), "error", t);
        }
        async getUserOrders() {
            if (!this.currentUser)
                return [];
            try {
                return (await this.medusa.store.customer.orders.list()).orders || [];
            }
            catch (e) {
                return (this.onFeedback(ws() + (e?.message || Go()), "error"), []);
            }
        }
        async getOrderDetails(e) {
            if (!this.currentUser)
                return null;
            try {
                return (await this.medusa.store.customer.orders.retrieve(e)).order;
            }
            catch (e) {
                return (this.onFeedback(bs() + (e?.message || Go()), "error"), null);
            }
        }
        handleAccountClick(e) {
            (this.config.publishableKey, a("login"));
        }
        getCheckoutSession() {
            return {
                sessionId: sessionStorage.getItem("checkout_session_id"),
                authToken: sessionStorage.getItem("checkout_auth_token"),
            };
        }
        clearCheckoutSession() {
            (sessionStorage.removeItem("checkout_session_id"),
                sessionStorage.removeItem("checkout_auth_token"));
        }
        updateUserElements() {
            (document.querySelectorAll("[data-dh-user-name]").forEach((e) => {
                this.currentUser
                    ? (e.textContent =
                        `${this.currentUser.firstName} ${this.currentUser.lastName}`.trim())
                    : (e.textContent = "Guest");
            }),
                document.querySelectorAll("[data-dh-user-email]").forEach((e) => {
                    e.textContent = this.currentUser?.email || "";
                }),
                document.querySelectorAll("[data-dh-user-phone]").forEach((e) => {
                    e.textContent = this.currentUser?.phone || "";
                }),
                document.querySelectorAll("[data-dh-user-info]").forEach((e) => {
                    if (this.currentUser) {
                        const t = `\n          <div class="user-info">\n            <span class="user-name">${dhEscapeText(this.currentUser.firstName)} ${dhEscapeText(this.currentUser.lastName)}</span>\n            <span class="user-email">${dhEscapeText(this.currentUser.email)}</span>\n            ${this.currentUser.phone ? `<span class="user-phone">${dhEscapeText(this.currentUser.phone)}</span>` : ""}\n            <div class="user-actions">\n              <button data-dh-action="navigate-account" class="account-btn">My Account</button>\n              <button data-dh-action="logout" class="logout-btn">Logout</button>\n            </div>\n          </div>\n        `;
                        e.innerHTML = dhSafeHtml(t);
                    }
                    else
                        e.innerHTML = dhSafeHtml('\n          <div class="guest-info">\n            <span class="guest-text">Guest User</span>\n            <div class="guest-actions">\n              <button data-dh-action="navigate-account" class="login-btn">Login</button>\n            </div>\n          </div>\n        ');
                }),
                document
                    .querySelectorAll("[data-dh-show-when-logged-in]")
                    .forEach((e) => {
                    const t = e;
                    this.isLoggedIn()
                        ? (t.classList.remove("hidden"), (t.style.display = "block"))
                        : (t.classList.add("hidden"), (t.style.display = "none"));
                }),
                document
                    .querySelectorAll("[data-dh-show-when-logged-out]")
                    .forEach((e) => {
                    const t = e;
                    this.isLoggedIn()
                        ? (t.classList.add("hidden"), (t.style.display = "none"))
                        : (t.classList.remove("hidden"), (t.style.display = "block"));
                }),
                document.querySelectorAll("[data-dh-account-click]").forEach((e) => {
                    e.addEventListener("click", (t) => {
                        (t.preventDefault(), this.handleAccountClick(e));
                    });
                }));
        }
        offerSessionTransfer() {
            confirm("Would you like to continue to checkout with your session?") &&
                a("");
        }
    }
    class xa {
        constructor(e, t, n, r) {
            ((this.jwtToken = null),
                (this.isAuthenticated = !1),
                (this.apiKey = e),
                (this.baseUrl = t),
                (this.medusa = n),
                (this.onFeedback = r),
                this.loadStoredAuth());
        }
        getPublisherKey() {
            const { publishableKey: e } = t();
            return e;
        }
        getStoreBackend() {
            const { baseUrl: e } = t();
            return e;
        }
        async requestOTP(e, t) {
            try {
                const n = await fetch(`${this.baseUrl}/auth/customer/phone-auth`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "x-publishable-api-key": this.getPublisherKey(),
                    },
                    body: JSON.stringify({ phone: e.phone }),
                });
                if (!n.ok) {
                    const e = await n.json().catch(() => ({}));
                    throw new Error(e.message || `HTTP ${n.status}: ${n.statusText}`);
                }
                const r = await n.json();
                return (this.onFeedback(qs(), "success", t),
                    sessionStorage.setItem("dh_otp_phone", e.phone),
                    r.token || e.phone);
            }
            catch (e) {
                return (this.onFeedback(_s(), "error", t), null);
            }
        }
        async verifyOTP(e, t) {
            try {
                const n = new URL(`${this.baseUrl}/auth/customer/phone-auth/callback`);
                (n.searchParams.set("phone", e.phone),
                    n.searchParams.set("otp", e.otp));
                const r = await fetch(n.toString(), {
                    method: "GET",
                    headers: { "x-publishable-api-key": this.getPublisherKey() },
                });
                if (!r.ok) {
                    const e = (await r.json().catch(() => ({}))).message ||
                        `HTTP ${r.status}: ${r.statusText}`;
                    if (e.includes("Invalid OTP"))
                        throw new Error(Zs());
                    throw new Error(e);
                }
                const i = await r.json(), o = i.token || i.jwtToken;
                if (!o)
                    throw new Error(Xs());
                return ((this.jwtToken = o),
                    (this.isAuthenticated = !0),
                    localStorage.setItem("medusa_auth_token", o),
                    localStorage.setItem("jwtToken", o),
                    sessionStorage.setItem("dh_customer_jwt", o),
                    sessionStorage.removeItem("dh_otp_phone"),
                    this.onFeedback($s(), "success", t),
                    this.updateUserElements(),
                    !0);
            }
            catch (e) {
                return (this.onFeedback(Os(), "error", t), !1);
            }
        }
        redirectToCheckout(e) {
            this.jwtToken
                ? a("checkout", this.jwtToken)
                : this.onFeedback(Ps(), "error");
        }
        async getUserProfile() {
            if (!this.isAuthenticatedUser())
                return (this.onFeedback(Ss(), "error"), null);
            try {
                return (await this.medusa.store.customer.retrieve()).customer;
            }
            catch (e) {
                return (this.onFeedback(fs(), "error"), null);
            }
        }
        async updateUserProfile(e, t) {
            if (!this.isAuthenticatedUser())
                return (this.onFeedback(Ts(), "error", t), !1);
            try {
                return (await this.medusa.store.customer.update(e),
                    this.onFeedback(cs(), "success", t),
                    !0);
            }
            catch (e) {
                return (this.onFeedback(ms(), "error", t), !1);
            }
        }
        async getUserAddresses() {
            if (!this.isAuthenticatedUser())
                return [];
            try {
                return ((await this.medusa.store.customer.addresses.list()).addresses || []);
            }
            catch (e) {
                return (this.onFeedback(ys(), "error"), []);
            }
        }
        async addUserAddress(e, t) {
            if (!this.isAuthenticatedUser())
                return (this.onFeedback(As(), "error", t), !1);
            try {
                return (await this.medusa.store.customer.addresses.create(e),
                    this.onFeedback(us(), "success", t),
                    !0);
            }
            catch (e) {
                return (this.onFeedback(ps(), "error", t), !1);
            }
        }
        async getUserOrders() {
            if (!this.isAuthenticatedUser())
                return [];
            try {
                return (await this.medusa.store.customer.orders.list()).orders || [];
            }
            catch (e) {
                return (this.onFeedback(ws(), "error"), []);
            }
        }
        logout(e) {
            ((this.jwtToken = null),
                (this.isAuthenticated = !1),
                localStorage.removeItem("medusa_auth_token"),
                localStorage.removeItem("jwtToken"),
                sessionStorage.removeItem("dh_customer_jwt"),
                this.onFeedback(as(), "success", e),
                this.updateUserElements());
        }
        isAuthenticatedUser() {
            return this.isAuthenticated && null !== this.jwtToken;
        }
        getJWTToken() {
            return this.jwtToken;
        }
        loadStoredAuth() {
            const e = localStorage.getItem("medusa_auth_token") ||
                localStorage.getItem("jwtToken");
            e &&
                ((this.jwtToken = e),
                    (this.isAuthenticated = !0),
                    sessionStorage.setItem("dh_customer_jwt", e),
                    this.medusa && this.medusa.setApiKey && this.medusa.setApiKey(e),
                    this.updateUserElements());
        }
        updateUserElements() {
            (document.querySelectorAll("[data-dh-user-name]").forEach((e) => {
                this.isAuthenticated
                    ? (e.textContent = "Authenticated User")
                    : (e.textContent = "Guest");
            }),
                document.querySelectorAll("[data-dh-user-info]").forEach((e) => {
                    if (this.isAuthenticated) {
                        const t = '\n          <div class="user-info">\n            <span class="user-status">Authenticated</span>\n            <div class="user-actions">\n              <button data-dh-action="view-profile" class="profile-btn">My Profile</button>\n              <button data-dh-action="stateless-logout" class="logout-btn">Logout</button>\n            </div>\n          </div>\n        ';
                        e.innerHTML = dhSafeHtml(t);
                    }
                    else
                        e.innerHTML = dhSafeHtml('\n          <div class="guest-info">\n            <span class="guest-text">Guest User</span>\n            <div class="guest-actions">\n              <button data-dh-action="stateless-login" class="login-btn">Login with Phone</button>\n            </div>\n          </div>\n        ');
                }),
                document
                    .querySelectorAll("[data-dh-show-when-logged-in]")
                    .forEach((e) => {
                    const t = e;
                    this.isAuthenticated
                        ? (t.classList.remove("hidden"), (t.style.display = "block"))
                        : (t.classList.add("hidden"), (t.style.display = "none"));
                }),
                document
                    .querySelectorAll("[data-dh-show-when-logged-out]")
                    .forEach((e) => {
                    const t = e;
                    this.isAuthenticated
                        ? (t.classList.add("hidden"), (t.style.display = "none"))
                        : (t.classList.remove("hidden"), (t.style.display = "block"));
                }));
        }
        async handleStatelessLogin(e, t) {
            const n = await this.requestOTP({ phone: e }, t);
            if (!n)
                return;
            const r = prompt("Enter the OTP sent to your phone:");
            if (!r)
                return;
            (await this.verifyOTP({ phone: e, otp: r, tempToken: n }, t)) &&
                this.onFeedback(Es(), "success", t);
        }
    }
    class Ia {
        constructor() {
            this.primaryColor =
                getComputedStyle(document.documentElement)
                    .getPropertyValue("--dh-primary-color")
                    .trim() || "#3085d6";
        }
        injectReactCartStyles() {
            if (document.getElementById("dh-react-cart-styles"))
                return;
            const e = document.documentElement;
            e.style.getPropertyValue("--primary-color") ||
                (e.style.setProperty("--primary-color", this.primaryColor),
                    e.style.setProperty("--primary-color-dark", this.adjustColor(this.primaryColor, -20)));
        }
        adjustColor(e, t) {
            const n = e.replace("#", ""), r = parseInt(n, 16);
            return `#${((Math.max(0, Math.min(255, (r >> 16) + t)) << 16) | (Math.max(0, Math.min(255, ((r >> 8) & 255) + t)) << 8) | Math.max(0, Math.min(255, (255 & r) + t))).toString(16).padStart(6, "0")}`;
        }
        showFeedback(e, t = "success", n) {
            "undefined" != typeof window && window.Swal
                ? window.Swal.fire({
                    toast: !0,
                    position: "top-end",
                    icon: t,
                    titleText: e,
                    timer: 2500,
                    timerProgressBar: !0,
                    showConfirmButton: !1
                })
                : this.showFallbackFeedback(e, n);
        }
        showFallbackFeedback(e, t) {
            let n = null;
            (t &&
                ((n = t.closest("[data-dh-feedback-for]")),
                    n || (n = t.parentElement?.querySelector("[data-dh-feedback-for]"))),
                n || (n = document.querySelector("[data-dh-feedback-for]")),
                n
                    ? ((n.textContent = e),
                        n.classList.remove("dh-fade"),
                        setTimeout(() => {
                            n.classList.add("dh-fade");
                        }, 2e3))
                    : alert(e));
        }
        showModal(e, t = "") {
            if ("undefined" != typeof window && window.Swal)
                window.Swal.fire({
                    titleText: t,
                    html: dhSafeHtml(e),
                    showCloseButton: !0,
                    focusConfirm: !1,
                    customClass: {
                        popup: "dh-swal-modal",
                        title: "dh-swal-modal-title",
                        htmlContainer: "dh-swal-modal-content",
                    }
                });
            else {
                const n = document.createElement("div");
                n.style.cssText =
                    "\n        position: fixed;\n        top: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        background: rgba(0,0,0,0.5);\n        display: flex;\n        justify-content: center;\n        align-items: center;\n        z-index: 10000;\n      ";
                const r = document.createElement("div");
                if (((r.style.cssText =
                    "\n        background: white;\n        padding: 20px;\n        border-radius: 8px;\n        max-width: 500px;\n        width: 90%;\n        max-height: 80vh;\n        overflow-y: auto;\n      "),
                    t)) {
                    const e = document.createElement("h3");
                    ((e.textContent = t), (e.style.marginTop = "0"), r.appendChild(e));
                }
                const i = document.createElement("div");
                ((i.innerHTML = dhSafeHtml(e)), r.appendChild(i));
                const o = document.createElement("button");
                ((o.textContent = Qo()),
                    (o.style.cssText = `\n        margin-top: 15px;\n        padding: 8px 16px;\n        background: ${this.primaryColor};\n        color: white;\n        border: none;\n        border-radius: 4px;\n        cursor: pointer;\n      `),
                    (o.onclick = () => document.body.removeChild(n)),
                    r.appendChild(o),
                    n.appendChild(r),
                    (n.onclick = (e) => {
                        e.target === n && document.body.removeChild(n);
                    }),
                    document.body.appendChild(n));
            }
        }
    }
    class Fa {
        constructor(e) {
            this.cart = e;
        }
        handleCheckoutAction(e) {
            (this.cart.showFeedback(Hs(), "success", e), a("checkout"));
        }
        handleGuestCheckout(e) {
            (this.cart.showFeedback(Hs(), "success", e), a("login"));
        }
    }
    class ja {
        validateThemeTemplate(e, t) {
            const n = ({
                cart: [
                    {
                        selector: "[data-dh-cart-item-count]",
                        name: "cart item count",
                        description: "Displays total number of items",
                    },
                    {
                        selector: "[data-dh-cart-items]",
                        name: "cart items container",
                        description: "Container where individual cart items are injected",
                    },
                    {
                        selector: "[data-dh-cart-subtotal]",
                        name: "cart subtotal",
                        description: "Displays subtotal amount",
                    },
                    {
                        selector: "[data-dh-cart-total]",
                        name: "cart total",
                        description: "Displays final total amount",
                    },
                ],
                "cart item": [
                    {
                        selector: "[data-dh-cart-item-image]",
                        name: "cart item image",
                        description: "Product thumbnail image",
                    },
                    {
                        selector: "[data-dh-cart-item-title]",
                        name: "cart item title",
                        description: "Product name/title",
                    },
                    {
                        selector: "[data-dh-cart-item-price]",
                        name: "cart item price",
                        description: "Unit price per item",
                    },
                    {
                        selector: "[data-dh-cart-item-total]",
                        name: "cart item total",
                        description: "Total price for this item (price × quantity)",
                    },
                ],
            }[t] || []).filter(({ selector: t }) => !e.querySelector(t));
            (n.length > 0
                ? (console.warn(`⚠️ [Cart SDK] Theme ${t} template missing required elements:`, n.map((e) => e.name).join(", ")),
                    console.warn(` [Cart SDK] Missing elements for ${t} template:`),
                    n.forEach(({ selector: e, name: t, description: n }) => {
                        console.warn(`   - ${t}: Add <element ${e}>${n}</element>`);
                    }))
                : console.log(`✅ [Cart SDK] Theme ${t} template is properly configured`),
                "cart" === t && this.validateCartTemplateExtras(e),
                "cart item" === t && this.validateCartItemTemplateExtras(e));
        }
        validateCartTemplateExtras(e) {
            const t = [
                { selector: "[data-dh-cart-subtotal]", name: "cart subtotal" },
                { selector: "[data-dh-cart-tax]", name: "cart tax" },
            ].filter(({ selector: t }) => !e.querySelector(t));
            t.length > 0 &&
                console.info(`ℹ️ [Cart SDK] Will auto-generate missing optional elements: ${t.map((e) => e.name).join(", ")}`);
            e.querySelector('button[onclick*="transferSessionToCheckout"], [data-dh-action="checkout"]') || console.info("ℹ️ [Cart SDK] Will auto-generate checkout button");
        }
        validateCartItemTemplateExtras(e) {
            const t = [
                {
                    selector: '[data-dh-action="update-quantity"]',
                    name: "quantity controls",
                },
                { selector: '[data-dh-action="remove-item"]', name: "remove button" },
                { selector: "[data-dh-cart-item-variant]", name: "variant display" },
            ].filter(({ selector: t }) => !e.querySelector(t));
            t.length > 0 &&
                console.info(`ℹ️ [Cart SDK] Will auto-generate missing optional elements: ${t.map((e) => e.name).join(", ")}`);
        }
        autoGenerateMissingCartItemElements(e) {
            const t = e.cloneNode(!0);
            if (!t.querySelector('[data-dh-action="update-quantity"]')) {
                const e = document.createElement("div");
                ((e.className = "dh-quantity-controls"),
                    (e.innerHTML = dhSafeHtml('\n          <button data-dh-action="update-quantity" data-dh-quantity="-1">-</button>\n          <span class="dh-quantity" data-dh-cart-item-quantity>1</span>\n          <button data-dh-action="update-quantity" data-dh-quantity="+1">+</button>\n        ')));
                const n = t.querySelector("[data-dh-cart-item-price]") ||
                    t.querySelector("[data-dh-cart-item-title]");
                (n && n.parentNode?.insertBefore(e, n.nextSibling),
                    console.info("ℹ️ [Cart SDK] Auto-generated quantity controls for cart item template"));
            }
            if (!t.querySelector('[data-dh-action="remove-item"]')) {
                const e = document.createElement("button");
                (e.setAttribute("data-dh-action", "remove-item"),
                    (e.className = "dh-remove-item"),
                    (e.textContent = "Remove"),
                    t.appendChild(e),
                    console.info("ℹ️ [Cart SDK] Auto-generated remove button for cart item template"));
            }
            if (!t.querySelector("[data-dh-cart-item-variant]")) {
                const e = document.createElement("span");
                (e.setAttribute("data-dh-cart-item-variant", ""),
                    (e.className = "dh-variant-display"),
                    (e.textContent = "Default Variant"));
                const n = t.querySelector("[data-dh-cart-item-title]");
                (n && n.parentNode?.insertBefore(e, n.nextSibling),
                    console.info("ℹ️ [Cart SDK] Auto-generated variant display for cart item template"));
            }
            return t;
        }
        autoGenerateMissingCartElements(e) {
            const t = e.cloneNode(!0);
            if (!t.querySelector("[data-dh-cart-subtotal]")) {
                const e = document.createElement("span");
                (e.setAttribute("data-dh-cart-subtotal", ""),
                    (e.className = "dh-cart-subtotal"),
                    (e.textContent = "Subtotal: $0.00"));
                const n = t.querySelector("[data-dh-cart-total]");
                (n && n.parentNode?.insertBefore(e, n),
                    console.info("ℹ️ [Cart SDK] Auto-generated subtotal display for cart template"));
            }
            if (!t.querySelector("[data-dh-cart-tax]")) {
                const e = document.createElement("span");
                (e.setAttribute("data-dh-cart-tax", ""),
                    (e.className = "dh-cart-tax"),
                    (e.textContent = "Tax: $0.00"));
                const n = t.querySelector("[data-dh-cart-total]");
                (n && n.parentNode?.insertBefore(e, n),
                    console.info("ℹ️ [Cart SDK] Auto-generated tax display for cart template"));
            }
            if (!t.querySelector('button[onclick*="transferSessionToCheckout"], [data-dh-action="checkout"]')) {
                const e = document.createElement("button");
                ((e.className = "dh-checkout-button"),
                    (e.onclick = () => {
                        window.cart && window.cart.transferSessionToCheckout();
                    }),
                    (e.textContent = "Checkout"),
                    t.appendChild(e),
                    console.info("ℹ️ [Cart SDK] Auto-generated checkout button for cart template"));
            }
            return t;
        }
        validateAllThemeTemplates() {
            const e = document.querySelector("[data-dh-cart-template]"), t = document.querySelector("[data-dh-cart-item-template]"), n = {
                cart: { isValid: !1, missing: [], warnings: [], info: [] },
                cartItem: { isValid: !1, missing: [], warnings: [], info: [] },
                emptyCart: {
                    isValid: !1,
                    exists: !!document.querySelector("[data-dh-empty-cart-template]"),
                },
                overall: { isValid: !1, score: 0 },
            };
            if (e) {
                const t = [
                    "[data-dh-cart-item-count]",
                    "[data-dh-cart-items]",
                    "[data-dh-cart-subtotal]",
                    "[data-dh-cart-total]",
                ].filter((t) => !e.querySelector(t));
                ((n.cart.isValid = 0 === t.length),
                    (n.cart.missing = t.map((e) => e.replace(/[\[\]]/g, ""))),
                    e.querySelector('button[onclick*="transferSessionToCheckout"]') ||
                        n.cart.info.push("Checkout button will be auto-generated"),
                    e.querySelector("[data-dh-cart-tax]") ||
                        n.cart.info.push("Tax display will be auto-generated"),
                    e.querySelector("[data-dh-cart-subtotal]") ||
                        n.cart.info.push("Subtotal display will be auto-generated"));
            }
            if (t) {
                const e = [
                    "[data-dh-cart-item-image]",
                    "[data-dh-cart-item-title]",
                    "[data-dh-cart-item-price]",
                    "[data-dh-cart-item-total]",
                ].filter((e) => !t.querySelector(e));
                ((n.cartItem.isValid = 0 === e.length),
                    (n.cartItem.missing = e.map((e) => e.replace(/[\[\]]/g, ""))),
                    t.querySelector('[data-dh-action="update-quantity"]') ||
                        n.cartItem.info.push("Quantity controls will be auto-generated"),
                    t.querySelector('[data-dh-action="remove-item"]') ||
                        n.cartItem.info.push("Remove button will be auto-generated"),
                    t.querySelector("[data-dh-cart-item-variant]") ||
                        n.cartItem.info.push("Variant display will be auto-generated"));
            }
            const r = (n.cart.isValid ? 4 : 0) + (n.cartItem.isValid ? 4 : 0);
            return ((n.overall.score = Math.round((r / 8) * 100)),
                (n.overall.isValid = n.cart.isValid && n.cartItem.isValid),
                n);
        }
        getThemeTemplateStatus() {
            const e = document.querySelector("[data-dh-cart-template]"), t = document.querySelector("[data-dh-cart-item-template]"), n = document.querySelector("[data-dh-empty-cart-template]");
            return {
                hasCartTemplate: !!e,
                hasCartItemTemplate: !!t,
                hasEmptyCartTemplate: !!n,
                isUsingCustomStyling: !!(e || t || n),
            };
        }
    }
    class Da {
        constructor(e) {
            ((this.validationModule = new ja()), (this.cart = e));
        }
        detectThemeTemplates() {
            const e = document.querySelector("[data-dh-cart-template]"), t = document.querySelector("[data-dh-cart-item-template]"), n = document.querySelector("[data-dh-empty-cart-template]");
            if (t) {
                console.log(" [Cart SDK] Theme cart item template detected");
                const e = this.validationModule.autoGenerateMissingCartItemElements(t);
                this.validationModule.validateThemeTemplate(e, "cart item");
            }
            n && console.log(" [Cart SDK] Theme empty cart template detected");
            e || t || n
                ? (console.log(" [Cart SDK] Theme templates detected - cart will use custom styling with auto-generated elements"),
                    this.cart && this.autoRenderCart())
                : console.log(" [Cart SDK] No theme templates found - cart will use default styling");
        }
        async autoRenderCart() {
            try {
                console.log(" [Cart SDK] Auto-rendering cart on template detection...");
                const { handleViewCart: e } = await Promise.resolve().then(function () {
                    return nd;
                });
                (await e(this.cart, void 0, "[data-dh-cart-items]"),
                    console.log("✅ [Cart SDK] Cart auto-rendered successfully!"));
            }
            catch (e) {
                console.error("❌ [Cart SDK] Failed to auto-render cart:", e);
            }
        }
        setCart(e) {
            this.cart = e;
        }
        checkThemeTemplates() {
            (console.log(" [Cart SDK] Manually checking theme templates..."),
                this.detectThemeTemplates());
        }
        getValidationModule() {
            return this.validationModule;
        }
    }
    class Ua {
        constructor(e) {
            this.cart = e;
        }
        handleFormSubmit(e, t, n) {
            const r = m(e);
            switch (t) {
                case "login":
                    this.cart.handleLoginAction({ email: r.email, password: r.password }, n);
                    break;
                case "register":
                    this.cart.handleRegisterAction({
                        email: r.email,
                        password: r.password,
                        first_name: r.first_name || r.firstName,
                        last_name: r.last_name || r.lastName,
                        phone: r.phone,
                    }, n);
                    break;
                case "update-profile":
                    this.cart.updateUserProfile({
                        first_name: r.first_name || r.firstName,
                        last_name: r.last_name || r.lastName,
                        phone: r.phone,
                    }, n);
                    break;
                case "add-address":
                    this.cart.addUserAddress({
                        first_name: r.first_name || r.firstName,
                        last_name: r.last_name || r.lastName,
                        company: r.company,
                        address_1: r.address_1 || r.address1,
                        address_2: r.address_2 || r.address2,
                        city: r.city,
                        country_code: r.country_code || r.countryCode,
                        province: r.province || r.state,
                        postal_code: r.postal_code || r.postalCode || r.zipCode,
                        phone: r.phone,
                    }, n);
                    break;
                case "update-address":
                    const i = e.getAttribute("data-dh-address-id");
                    i &&
                        this.cart.updateUserAddress(i, {
                            first_name: r.first_name || r.firstName,
                            last_name: r.last_name || r.lastName,
                            company: r.company,
                            address_1: r.address_1 || r.address1,
                            address_2: r.address_2 || r.address2,
                            city: r.city,
                            country_code: r.country_code || r.countryCode,
                            province: r.province || r.state,
                            postal_code: r.postal_code || r.postalCode || r.zipCode,
                            phone: r.phone,
                        }, n);
                    break;
                case "create-review":
                    this.cart.createReview({
                        product_id: r.product_id || r.productId,
                        rating: Number(r.rating || 0),
                        title: r.title,
                        content: r.content,
                    }, n);
                    break;
                default:
                    this.cart.showFeedback(Js() + t, "error", n);
            }
        }
    }
    class Ma {
        constructor() {
            ((this.jwtToken = null),
                (this.jwtToken =
                    sessionStorage.getItem("dh_customer_jwt") ||
                        localStorage.getItem("medusa_auth_token") ||
                        localStorage.getItem("jwtToken")));
        }
        getConfig() {
            const { baseUrl: e, publishableKey: n } = t();
            return { baseUrl: e, publishableKey: n };
        }
        ensureTokenLoaded() {
            this.jwtToken ||
                (this.jwtToken =
                    sessionStorage.getItem("dh_customer_jwt") ||
                        localStorage.getItem("medusa_auth_token") ||
                        localStorage.getItem("jwtToken"));
        }
        async getCustomerInfo() {
            if ((this.ensureTokenLoaded(), !this.jwtToken))
                return (console.warn("[CustomerInfo] No JWT token found"), null);
            try {
                const { baseUrl: e, publishableKey: t } = this.getConfig(), n = `${e.replace(/\/$/, "")}/store/customers/me`, r = await fetch(n, {
                    headers: {
                        Authorization: `Bearer ${this.jwtToken}`,
                        "x-publishable-api-key": t,
                        "Content-Type": "application/json",
                    },
                });
                if (!r.ok) {
                    if (401 === r.status)
                        return (this.clearCustomerData(), null);
                    throw new Error(`HTTP ${r.status}: ${r.statusText}`);
                }
                const i = await r.json();
                return i?.customer || i;
            }
            catch (e) {
                return (console.error("[CustomerInfo] Failed to fetch customer info:", e),
                    null);
            }
        }
        async updateCustomerDisplay() {
            const e = await this.getCustomerInfo();
            if (!e)
                return;
            document.querySelectorAll('[data-dh-customer="name"]').forEach((t) => {
                const n = `${e.first_name || ""} ${e.last_name || ""}`.trim();
                t.textContent = n || e.email || "Customer";
            });
            document.querySelectorAll('[data-dh-customer="email"]').forEach((t) => {
                t.textContent = e.email || "";
            });
            document.querySelectorAll('[data-dh-customer="phone"]').forEach((t) => {
                t.textContent = e.phone || "";
            });
            document.querySelectorAll('[data-dh-customer="id"]').forEach((t) => {
                t.textContent = e.id || "";
            });
            document
                .querySelectorAll('[data-dh-customer="orders-count"]')
                .forEach((t) => {
                t.textContent = String(e.orders_count || 0);
            });
            document
                .querySelectorAll('[data-dh-customer="total-spent"]')
                .forEach((t) => {
                t.textContent = e.total_spent ? `$${e.total_spent}` : "$0";
            });
            document.querySelectorAll('[data-dh-customer="info"]').forEach((t) => {
                const n = `${e.first_name || ""} ${e.last_name || ""}`.trim();
                const panel = document.createElement('div');
                panel.className = 'customer-info';
                for (const [kind, value] of [['name', n || e.email], ['email', e.email], ['phone', e.phone]]) {
                    if (value) {
                        const line = document.createElement('div');
                        line.className = 'customer-' + kind;
                        line.textContent = value;
                        panel.appendChild(line);
                    }
                }
                t.replaceChildren(panel);
            });
        }
        async getCustomerOrders() {
            if (!this.jwtToken)
                return [];
            try {
                const e = await fetch("/api/customer/orders", {
                    headers: {
                        Authorization: `Bearer ${this.jwtToken}`,
                        "Content-Type": "application/json",
                    },
                });
                if (!e.ok)
                    throw new Error(`HTTP ${e.status}: ${e.statusText}`);
                return await e.json();
            }
            catch (e) {
                return (console.error("[CustomerInfo] Failed to fetch customer orders:", e),
                    []);
            }
        }
        async updateOrdersDisplay() {
            const e = dhEscapeRecord(await this.getCustomerOrders());
            document.querySelectorAll('[data-dh-customer="orders"]').forEach((t) => {
                if (0 === e.length)
                    return void (t.innerHTML = dhSafeHtml("<p>No orders found</p>"));
                const n = e
                    .map((e) => `\n        <div class="order-item" data-order-id="${e.id}">\n          <div class="order-number">#${e.display_id}</div>\n          <div class="order-date">${new Date(e.created_at).toLocaleDateString()}</div>\n          <div class="order-total">$${e.total}</div>\n          <div class="order-status">${e.status}</div>\n        </div>\n      `)
                    .join("");
                t.innerHTML = dhSafeHtml(`<div class="orders-list">${n}</div>`);
            });
        }
        isAuthenticated() {
            return !!this.jwtToken;
        }
        updateToken(e) {
            ((this.jwtToken = e),
                sessionStorage.setItem("dh_customer_jwt", e),
                localStorage.setItem("medusa_auth_token", e));
        }
        clearCustomerData() {
            ((this.jwtToken = null),
                sessionStorage.removeItem("dh_customer_jwt"),
                localStorage.removeItem("medusa_auth_token"),
                localStorage.removeItem("jwtToken"));
            document.querySelectorAll("[data-dh-customer]").forEach((e) => {
                ((e.textContent = ""), (e.innerHTML = dhSafeHtml("")));
            });
        }
    }
    class Ra {
        constructor(e, t, n) {
            ((this.medusa = e), (this.config = t), (this.onFeedback = n));
        }
        getConfig() {
            const { baseUrl: e, publishableKey: n } = t();
            return { baseUrl: e, publishableKey: n };
        }
        getJwtToken() {
            return (sessionStorage.getItem("dh_customer_jwt") ||
                localStorage.getItem("medusa_auth_token") ||
                localStorage.getItem("jwtToken"));
        }
        async ensureWishlist(e) {
            const t = this.getJwtToken();
            if (!t)
                return (this.onFeedback(Fs(), "error", e), null);
            const { baseUrl: n, publishableKey: r } = this.getConfig(), i = await fetch(`${n.replace(/\/$/, "")}/store/customers/me/wishlists`, {
                headers: {
                    Authorization: `Bearer ${t}`,
                    "x-publishable-api-key": r,
                    "Content-Type": "application/json",
                },
            });
            if (i.ok) {
                const e = await i.json(), t = e?.wishlist || e;
                if (t?.id)
                    return t;
            }
            const o = await fetch(`${n.replace(/\/$/, "")}/store/customers/me/wishlists`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${t}`,
                    "x-publishable-api-key": r,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name: "My Wishlist" }),
            });
            if (!o.ok) {
                const t = await o.json().catch(() => ({}));
                return (this.onFeedback(t.message || Bs(), "error", e), null);
            }
            const s = await o.json();
            return s?.wishlist || s;
        }
        async getWishlist(e, t = !1) {
            try {
                const n = this.getJwtToken();
                if (!n)
                    return (t || this.onFeedback(js(), "error", e), null);
                const { baseUrl: r, publishableKey: i } = this.getConfig(), o = await fetch(`${r.replace(/\/$/, "")}/store/customers/me/wishlists`, {
                    headers: {
                        Authorization: `Bearer ${n}`,
                        "x-publishable-api-key": i,
                        "Content-Type": "application/json",
                    },
                });
                if (!o.ok) {
                    const e = (await o.json().catch(() => ({}))).message ||
                        `HTTP ${o.status}: ${o.statusText}`;
                    if (e.includes("No wishlist found"))
                        throw new Error(ea());
                    throw new Error(e);
                }
                const s = await o.json();
                return s?.wishlist || s;
            }
            catch (n) {
                return (t || this.onFeedback(Ws(), "error", e), null);
            }
        }
        async addToWishlist(e, t) {
            try {
                const n = await this.ensureWishlist(t);
                if (!n?.id)
                    return null;
                const r = this.getJwtToken();
                if (!r)
                    return (this.onFeedback(Ds(), "error", t), null);
                const { baseUrl: i, publishableKey: o } = this.getConfig(), s = await fetch(`${i.replace(/\/$/, "")}/store/customers/me/wishlists/items`, {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${r}`,
                        "x-publishable-api-key": o,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ variant_id: e }),
                });
                if (!s.ok) {
                    const e = await s.json().catch(() => ({}));
                    throw new Error(e.message || `HTTP ${s.status}: ${s.statusText}`);
                }
                const a = await s.json();
                return (this.onFeedback(Ms(), "success", t), a?.wishlist || a);
            }
            catch (e) {
                return (this.onFeedback(Ks(), "error", t), null);
            }
        }
        async removeFromWishlistByVariantId(e, t) {
            try {
                const n = await this.ensureWishlist(t);
                if (!n?.id)
                    return null;
                const r = n.items?.find((t) => String(t.product_variant_id) === String(e))?.id;
                if (!r)
                    return (this.onFeedback(Ns(), "error", t), n);
                const i = this.getJwtToken();
                if (!i)
                    return (this.onFeedback(Us(), "error", t), null);
                const { baseUrl: o, publishableKey: s } = this.getConfig(), a = await fetch(`${o.replace(/\/$/, "")}/store/customers/me/wishlists/items/${r}`, {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${i}`,
                        "x-publishable-api-key": s,
                        "Content-Type": "application/json",
                    },
                });
                if (!a.ok) {
                    const e = await a.json().catch(() => ({}));
                    throw new Error(e.message || `HTTP ${a.status}: ${a.statusText}`);
                }
                const d = await a.json();
                return (this.onFeedback(Rs(), "success", t), d?.wishlist || d);
            }
            catch (e) {
                return (this.onFeedback(Vs(), "error", t), null);
            }
        }
        updateWishlistCountBadges(e) {
            const t = e?.items?.length || 0;
            document.querySelectorAll("[data-dh-wishlist-count]").forEach((e) => {
                e.textContent = String(t);
            });
        }
    }
    class Na {
        constructor(e, t, n) {
            ((this.medusa = e), (this.config = t), (this.onFeedback = n));
        }
        getConfig() {
            const { baseUrl: e, publishableKey: n } = t();
            return { baseUrl: e, publishableKey: n };
        }
        getJwtToken() {
            return (sessionStorage.getItem("dh_customer_jwt") ||
                localStorage.getItem("medusa_auth_token") ||
                localStorage.getItem("jwtToken"));
        }
        async createReview(e, t) {
            try {
                const n = this.getJwtToken();
                if (!n)
                    return (this.onFeedback(ra(), "error", t), null);
                const { baseUrl: r, publishableKey: i } = this.getConfig(), o = await fetch(`${r.replace(/\/$/, "")}/store/reviews`, {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${n}`,
                        "x-publishable-api-key": i,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(e),
                });
                if (!o.ok) {
                    const e = await o.json().catch(() => ({}));
                    throw new Error(e.message || `HTTP ${o.status}: ${o.statusText}`);
                }
                const s = await o.json();
                return (this.onFeedback(ia(), "success", t), s);
            }
            catch (e) {
                return (this.onFeedback(oa(), "error", t), null);
            }
        }
    }
    class Ba {
        constructor(e) {
            ((this.statelessAuthModule = null),
                (this.config = e),
                (this.medusa = new ko({
                    baseUrl: e.baseUrl,
                    publishableKey: e.publishableKey,
                    auth: { type: e.apiKey ? "jwt" : "session" },
                })),
                (this.uiModule = new Ia()),
                (this.cartModule = new _a(this.medusa, this.config, this.uiModule.showFeedback.bind(this.uiModule))),
                (this.authModule = new La(this.medusa, this.config, this.uiModule.showFeedback.bind(this.uiModule))),
                (this.checkoutModule = new Fa(this)),
                (this.customerInfoModule = new Ma()),
                (this.wishlistModule = new Ra(this.medusa, this.config, this.uiModule.showFeedback.bind(this.uiModule))),
                (this.reviewModule = new Na(this.medusa, this.config, this.uiModule.showFeedback.bind(this.uiModule))),
                e.apiKey &&
                    (this.statelessAuthModule = new xa(e.apiKey, e.baseUrl, this.medusa, this.uiModule.showFeedback.bind(this.uiModule))),
                (this.templateDetectionModule = new Da(this)),
                (this.formHandlerModule = new Ua(this)),
                this.templateDetectionModule.detectThemeTemplates());
        }
        checkThemeTemplates() {
            this.templateDetectionModule.checkThemeTemplates();
        }
        validateAllThemeTemplates() {
            return this.templateDetectionModule
                .getValidationModule()
                .validateAllThemeTemplates();
        }
        getThemeTemplateStatus() {
            return this.templateDetectionModule
                .getValidationModule()
                .getThemeTemplateStatus();
        }
        async handleAddItemAction(e, t) {
            return this.cartModule.handleAddItemAction(e, t);
        }
        async handleRemoveItemAction(e, t) {
            return this.cartModule.handleRemoveItemAction(e, t);
        }
        async handleUpdateQuantityAction(e, t, n) {
            return this.cartModule.handleUpdateQuantityAction(e, t, n);
        }
        async handleIncreaseQuantityAction(e, t) {
            return this.cartModule.handleIncreaseQuantityAction(e, t);
        }
        async handleDecreaseQuantityAction(e, t) {
            return this.cartModule.handleDecreaseQuantityAction(e, t);
        }
        async handleChangeVariantAction(e, t, n) {
            return this.cartModule.handleChangeVariantAction(e, t, n);
        }
        async getCartItemCount() {
            return this.cartModule.getCartItemCount();
        }
        async updateCartCountBadges() {
            return this.cartModule.updateCartCountBadges();
        }
        async getCart() {
            return this.cartModule.getCart();
        }
        async retrieveAndDispatchCart(e) {
            return this.cartModule.retrieveAndDispatchCart(e);
        }
        transferSessionToCheckout(e) {
            a(e);
        }
        async handleLoginAction(e, t) {
            return this.authModule.handleLoginAction(e, t);
        }
        async handleRegisterAction(e, t) {
            return this.authModule.handleRegisterAction(e, t);
        }
        async handleLogoutAction(e) {
            return this.authModule.handleLogoutAction(e);
        }
        getCurrentUser() {
            return this.authModule.getCurrentUser();
        }
        isLoggedIn() {
            return this.authModule.isLoggedIn();
        }
        async getUserProfile() {
            return this.authModule.getUserProfile();
        }
        async updateUserProfile(e, t) {
            return this.authModule.updateUserProfile(e, t);
        }
        async getUserAddresses() {
            return this.authModule.getUserAddresses();
        }
        async addUserAddress(e, t) {
            return this.authModule.addUserAddress(e, t);
        }
        async updateUserAddress(e, t, n) {
            return this.authModule.updateUserAddress(e, t, n);
        }
        async deleteUserAddress(e, t) {
            return this.authModule.deleteUserAddress(e, t);
        }
        async getUserOrders() {
            return this.authModule.getUserOrders();
        }
        async getOrderDetails(e) {
            return this.authModule.getOrderDetails(e);
        }
        handleAccountClick(e) {
            this.authModule.handleAccountClick(e);
        }
        handleCheckoutAction(e) {
            this.checkoutModule.handleCheckoutAction(e);
        }
        getCheckoutSession() {
            return this.authModule.getCheckoutSession();
        }
        clearCheckoutSession() {
            this.authModule.clearCheckoutSession();
        }
        showFeedback(e, t = "success", n) {
            return this.uiModule.showFeedback(e, t, n);
        }
        showModal(e, t = "") {
            return this.uiModule.showModal(e, t);
        }
        handleFormSubmit(e, t, n) {
            return this.formHandlerModule.handleFormSubmit(e, t, n);
        }
        getConfig() {
            return this.config;
        }
        async handleStatelessOTPRequest(e, t) {
            return this.statelessAuthModule
                ? this.statelessAuthModule.requestOTP(e, t)
                : (this.showFeedback(ks(), "error", t), null);
        }
        async handleStatelessOTPVerify(e, t) {
            return this.statelessAuthModule
                ? this.statelessAuthModule.verifyOTP(e, t)
                : (this.showFeedback(ks(), "error", t), !1);
        }
        handleStatelessLogin(e, t) {
            return this.statelessAuthModule
                ? this.statelessAuthModule.handleStatelessLogin(e, t)
                : (this.showFeedback(ks(), "error", t), Promise.resolve());
        }
        handleStatelessLogout(e) {
            this.statelessAuthModule
                ? this.statelessAuthModule.logout(e)
                : this.showFeedback(ks(), "error", e);
        }
        redirectToCheckoutWithJWT(e) {
            this.statelessAuthModule
                ? this.statelessAuthModule.redirectToCheckout(e)
                : this.showFeedback(ks(), "error");
        }
        isStatelessAuthenticated() {
            return this.statelessAuthModule?.isAuthenticatedUser() || !1;
        }
        getJWTToken() {
            return this.statelessAuthModule?.getJWTToken() || null;
        }
        async getStatelessUserProfile() {
            return this.statelessAuthModule
                ? this.statelessAuthModule.getUserProfile()
                : (this.showFeedback(ks(), "error"), null);
        }
        async updateStatelessUserProfile(e, t) {
            return this.statelessAuthModule
                ? this.statelessAuthModule.updateUserProfile(e, t)
                : (this.showFeedback(ks(), "error", t), !1);
        }
        async getStatelessUserAddresses() {
            return this.statelessAuthModule
                ? this.statelessAuthModule.getUserAddresses()
                : [];
        }
        async addStatelessUserAddress(e, t) {
            return this.statelessAuthModule
                ? this.statelessAuthModule.addUserAddress(e, t)
                : (this.showFeedback(ks(), "error", t), !1);
        }
        async getStatelessUserOrders() {
            return this.statelessAuthModule
                ? this.statelessAuthModule.getUserOrders()
                : [];
        }
        async getCustomerInfo() {
            return this.customerInfoModule.getCustomerInfo();
        }
        async updateCustomerDisplay() {
            return this.customerInfoModule.updateCustomerDisplay();
        }
        async getCustomerOrders() {
            return this.customerInfoModule.getCustomerOrders();
        }
        async updateOrdersDisplay() {
            return this.customerInfoModule.updateOrdersDisplay();
        }
        updateCustomerToken(e) {
            this.customerInfoModule.updateToken(e);
        }
        clearCustomerData() {
            this.customerInfoModule.clearCustomerData();
        }
        async getWishlist(e, t = !1) {
            return this.wishlistModule.getWishlist(e, t);
        }
        async addToWishlist(e, t) {
            const n = await this.wishlistModule.addToWishlist(e, t);
            return (this.wishlistModule.updateWishlistCountBadges(n), n);
        }
        async removeFromWishlistByVariantId(e, t) {
            const n = await this.wishlistModule.removeFromWishlistByVariantId(e, t);
            return (this.wishlistModule.updateWishlistCountBadges(n), n);
        }
        updateWishlistCountBadges(e) {
            this.wishlistModule.updateWishlistCountBadges(e);
        }
        async createReview(e, t) {
            return this.reviewModule.createReview(e, t);
        }
    }
    async function Wa(e, t) {
        const n = dhEscapeRecord(await e.getUserProfile());
        if (n) {
            const t = `\n      <div class="profile-overview">\n        <h3>${sa()}</h3>\n        <p><strong>${ua()}:</strong> ${n.first_name} ${n.last_name}</p>\n        <p><strong>${la()}:</strong> ${n.email}</p>\n        <p><strong>${ha()}:</strong> ${n.phone || fa()}</p>\n        <p><strong>${ma()}:</strong> ${new Date(n.created_at).toLocaleDateString()}</p>\n      </div>\n    `;
            e.showModal(t, aa());
        }
    }
    async function Ka(e, t) {
        const n = dhEscapeRecord(await e.getUserAddresses()), r = n.length > 0
            ? n
                .map((e) => `\n        <div class="address-card">\n          <h4>${e.first_name} ${e.last_name}</h4>\n          <p>${e.address_1}${e.address_2 ? ", " + e.address_2 : ""}</p>\n          <p>${e.city}, ${e.province} ${e.postal_code}</p>\n          <p>${e.country_code.toUpperCase()}</p>\n          ${e.phone ? `<p>${ha()}: ${e.phone}</p>` : ""}\n          <button data-dh-action="delete-address" data-dh-address-id="${e.id}">${zo()}</button>\n        </div>\n      `)
                .join("")
            : `<p>${ya()}</p>`;
        e.showModal(`\n    <div class="addresses-list">\n      <h3>${da()}</h3>\n      ${r}\n    </div>\n  `, da());
    }
    async function Va(e, t) {
        const n = dhEscapeRecord(await e.getUserOrders()), r = n.length > 0
            ? n
                .map((e) => `\n        <div class="order-card">\n          <h4>${va()}${e.display_id}</h4>\n          <p><strong>${ga()}:</strong> ${e.status}</p>\n          <p><strong>${wa()}:</strong> ${e.currency_code.toUpperCase()} ${dhMajorAmount(e.total)}</p>\n          <p><strong>${ba()}:</strong> ${new Date(e.created_at).toLocaleDateString()}</p>\n          <p><strong>${Sa()}:</strong> ${e.items.length}</p>\n          <button data-dh-action="view-order-details" data-dh-order-id="${e.id}">${Ta()}</button>\n        </div>\n      `)
                .join("")
            : `<p>${pa()}</p>`;
        e.showModal(`\n    <div class="orders-list">\n      <h3>${ca()}</h3>\n      ${r}\n    </div>\n  `, ca());
    }
    async function Ha(e, t, n) {
        const r = dhEscapeRecord(await e.getOrderDetails(t));
        if (r) {
            const t = r.items
                .map((e) => `\n      <div class="order-item">\n        <h5>${e.title}</h5>\n        <p>${ka()}: ${e.quantity}</p>\n        <p>${qa()}: ${r.currency_code.toUpperCase()} ${dhMajorAmount(e.unit_price)}</p>\n        <p>${wa()}: ${r.currency_code.toUpperCase()} ${dhMajorAmount(e.total)}</p>\n      </div>\n    `)
                .join(""), n = `\n      <div class="order-details">\n        <h3>${va()}${r.display_id}</h3>\n        <p><strong>${ga()}:</strong> ${r.status}</p>\n        <p><strong>${Aa()}:</strong> ${r.payment_status}</p>\n        <p><strong>${Pa()}:</strong> ${r.fulfillment_status}</p>\n        <p><strong>${ba()}:</strong> ${new Date(r.created_at).toLocaleDateString()}</p>\n        \n        <h4>${Sa()}</h4>\n        ${t}\n        \n        <div class="order-summary">\n          <p><strong>${$a()}:</strong> ${r.currency_code.toUpperCase()} ${dhMajorAmount(r.subtotal)}</p>\n          <p><strong>${Oa()}:</strong> ${r.currency_code.toUpperCase()} ${dhMajorAmount(r.shipping_total)}</p>\n          <p><strong>${Ea()}:</strong> ${r.currency_code.toUpperCase()} ${dhMajorAmount(r.tax_total)}</p>\n          <p><strong>${wa()}:</strong> ${r.currency_code.toUpperCase()} ${dhMajorAmount(r.total)}</p>\n        </div>\n      </div>\n    `;
            e.showModal(n, `${va()}${r.display_id}`);
        }
    }
    async function Ga(e, t) {
        if (e) {
            if (!Lo(e)) {
                _o(e, !0);
                try {
                    await t();
                }
                finally {
                    _o(e, !1);
                }
            }
        }
        else
            await t();
    }
    function za(e) {
        const t = e.getAttribute("data-dh-variant-id");
        let n = 1;
        const r = e.getAttribute("data-dh-quantity-input");
        if (r) {
            const e = document.querySelector(r);
            if (e && e.value) {
                const t = parseInt(e.value, 10);
                !isNaN(t) && t > 0 && (n = t);
            }
        }
        else if (e.hasAttribute("data-dh-quantity")) {
            const t = parseInt(e.getAttribute("data-dh-quantity") || "1", 10);
            !isNaN(t) && t > 0 && (n = t);
        }
        return { variantId: t, quantity: n };
    }
    function Qa(e) {
        return `${e}${window.location.search || ""}${window.location.hash || ""}`;
    }
    async function Ja(e, t, n) {
        try {
            const n = await e.getCart();
            if (n?.id)
                return void (window.location.href = Qa(`/cart/${n.id}`));
            e.showFeedback(Gs(), "error", t);
        }
        catch (n) {
            e.showFeedback(Ko() + n.message, "error", t);
        }
    }
    async function Ya(e, t) {
        try {
            const n = await e.getWishlist(t);
            if (!n)
                return;
            if ((e.updateWishlistCountBadges(n),
                document.dispatchEvent(new CustomEvent("dh:wishlist-updated", { detail: { wishlist: n } })),
                n?.id))
                return void (window.location.href = Qa(`/wishlist/${n.id}`));
            e.showFeedback(zs(), "error", t);
        }
        catch (n) {
            e.showFeedback(Ws() + n.message, "error", t);
        }
    }
    function Za(e, t) {
        if (null === t)
            return;
        const n = (e) => {
            e &&
                (e instanceof HTMLInputElement
                    ? (e.value = String(t))
                    : (e.textContent = String(t)));
        }, r = e.getAttribute("data-dh-quantity-display");
        if (r) {
            const e = document.querySelector(r);
            e ? n(e) : console.warn("[Cart] Quantity display element not found:", r);
        }
        e instanceof HTMLButtonElement || n(e);
    }
    async function Xa(e, t) {
        if (Lo(t))
            return;
        const n = t.closest("[data-dh-cart-item-id]"), r = n?.getAttribute("data-dh-cart-item-id");
        if (!r)
            return void console.warn("[Cart] No data-dh-cart-item-id found for quantity input");
        const i = parseInt(t.value, 10);
        isNaN(i) || (await e.handleUpdateQuantityAction(r, i, t));
    }
    async function ed(e, t) {
        const n = t.closest("[data-dh-cart-item-action]");
        if (n)
            return void (await Ga(n, async () => {
                const t = n.getAttribute("data-dh-cart-item-action"), r = n
                    .closest("[data-dh-cart-item-id]")
                    ?.getAttribute("data-dh-cart-item-id");
                if (r) {
                    if ("remove-item" === t)
                        await e.handleRemoveItemAction(r, n);
                    else if ("increase-quantity" === t) {
                        const t = await e.handleIncreaseQuantityAction(r, n);
                        Za(n, t);
                    }
                    else if ("decrease-quantity" === t) {
                        const t = await e.handleDecreaseQuantityAction(r, n);
                        Za(n, t);
                    }
                    else if ("update-quantity" === t) {
                        const t = (function (e) {
                            if (e instanceof HTMLInputElement && e.value) {
                                const t = parseInt(e.value, 10);
                                if (!isNaN(t))
                                    return t;
                            }
                            const t = e.getAttribute("data-dh-quantity-input");
                            if (t) {
                                const e = document.querySelector(t);
                                if (e && e.value) {
                                    const t = parseInt(e.value, 10);
                                    if (!isNaN(t))
                                        return t;
                                }
                            }
                            const n = e.getAttribute("data-dh-quantity");
                            if (n) {
                                const e = parseInt(n, 10);
                                if (!isNaN(e))
                                    return e;
                            }
                            return null;
                        })(n);
                        null !== t &&
                            (await e.handleUpdateQuantityAction(r, t, n), Za(n, t));
                    }
                    else if ("change-variant" === t) {
                        const t = n.getAttribute("data-dh-cart-item-variant-id"), i = (n.getAttribute("data-dh-cart-item-variant"),
                            n.closest("[data-dh-cart-item-id]"));
                        if (t && i) {
                            const o = await e.handleChangeVariantAction(r, t, n);
                            if (o) {
                                (i.setAttribute("data-dh-cart-item-id", o),
                                    console.log("[Cart] Updated cart item ID to:", o));
                                const t = await e.getCart();
                                t?.id && (await e.retrieveAndDispatchCart(t.id));
                            }
                        }
                    }
                }
                else
                    console.warn("[Cart] No data-dh-cart-item-id found on parent element");
            }));
        const r = t.closest("[data-dh-action]");
        if (!r)
            return;
        const i = r.getAttribute("data-dh-action");
        i &&
            (await Ga(r, async () => {
                if ("add-to-cart" === i) {
                    const t = za(r);
                    e.handleAddItemAction(t, r);
                }
                else if ("buy-now" === i) {
                    const t = za(r);
                    (await e.handleAddItemAction(t, r), e.handleCheckoutAction(r));
                }
                else if ("view-cart" === i)
                    Ja(e, r);
                else if ("add-to-wishlist" === i) {
                    const t = r.getAttribute("data-dh-variant-id");
                    if (!t)
                        return void e.showFeedback(Qs(), "error", r);
                    const n = await e.addToWishlist(t, r);
                    document.dispatchEvent(new CustomEvent("dh:wishlist-updated", { detail: { wishlist: n } }));
                }
                else if ("remove-from-wishlist" === i) {
                    const t = r.getAttribute("data-dh-variant-id");
                    if (!t)
                        return void e.showFeedback(Qs(), "error", r);
                    const n = await e.removeFromWishlistByVariantId(t, r);
                    document.dispatchEvent(new CustomEvent("dh:wishlist-updated", { detail: { wishlist: n } }));
                }
                else if ("view-wishlist" === i)
                    Ya(e, r);
                else if ("logout" === i)
                    e.handleStatelessLogout(r);
                else if ("login" === i) {
                    const t = prompt("Enter your phone number:");
                    t && e.handleStatelessLogin(t, r);
                }
                else if ("account-click" === i)
                    e.handleAccountClick(t);
                else if ("view-profile" === i)
                    Wa(e);
                else if ("view-addresses" === i)
                    Ka(e);
                else if ("view-orders" === i)
                    Va(e);
                else if ("view-order-details" === i) {
                    const n = t.getAttribute("data-dh-order-id");
                    n && Ha(e, n);
                }
                else if ("delete-address" === i) {
                    const n = t.getAttribute("data-dh-address-id");
                    n && e.deleteUserAddress(n, t);
                }
                else
                    "navigate-account" === i
                        ? e.handleAccountClick(t)
                        : "checkout" === i && e.handleCheckoutAction(t);
            }));
    }
    function td(e, t) {
        const n = t.getAttribute("data-dh-form-action"), r = t.querySelectorAll('button[type="submit"], input[type="submit"], [data-dh-form-action]');
        (_o(t, !0), xo(r, !0));
        const i = () => {
            (_o(t, !1), xo(r, !1));
        };
        let o;
        try {
            "login" === n ||
                "register" === n ||
                "update-profile" === n ||
                "add-address" === n ||
                "update-address" === n ||
                "create-review" === n
                ? (o = e.handleFormSubmit(t, n, t))
                : "request-otp" === n
                    ? (o = (async function (e, t) {
                        const n = new FormData(t);
                        let r = n.get("phone");
                        if (!r)
                            return void e.showFeedback(Ls(), "error");
                        if (((r = r.trim().replace(/\s+/g, "")), /^\d+$/.test(r))) {
                            if (9 !== r.length)
                                return void e.showFeedback(xs(), "error");
                            r = "+967" + r;
                        }
                        const i = await e.handleStatelessOTPRequest({ phone: r }, t);
                        if (i) {
                            const t = document.querySelector('[data-dh-login-step="phone"]'), n = document.querySelector('[data-dh-login-step="otp"]');
                            (t?.classList.add("hidden"), n?.classList.remove("hidden"));
                            const o = document.querySelector('[data-dh-field="phone"]'), s = document.querySelector('[data-dh-field="temp-token"]');
                            (o && (o.value = r),
                                s && (s.value = i),
                                e.showFeedback(Cs(), "success"));
                        }
                    })(e, t))
                    : "verify-otp" === n &&
                        (o = (async function (e, t) {
                            const n = new FormData(t), r = n.get("phone"), i = n.get("otp"), o = n.get("tempToken");
                            if (!r || !i || !o)
                                return void e.showFeedback(Is(), "error");
                            const s = await e.handleStatelessOTPVerify({ phone: r, otp: i, tempToken: o }, t);
                            if (s) {
                                const t = document.querySelectorAll("[data-dh-login-step]"), n = document.querySelectorAll('[data-dh-show-when="logged-out"], [data-dh-show-when-logged-out]'), i = document.querySelectorAll('[data-dh-show-when="logged-in"], [data-dh-show-when-logged-in]');
                                (t.forEach((e) => e.classList.add("hidden")),
                                    n.forEach((e) => e.classList.add("hidden")),
                                    i.forEach((e) => e.classList.remove("hidden")),
                                    (async function (e, t) {
                                        try {
                                            await e.updateCustomerDisplay();
                                            const n = await e.getStatelessUserProfile();
                                            if (n || t) {
                                                const e = document.querySelectorAll('[data-dh-customer="name"]'), r = n
                                                    ? `${n.first_name || ""} ${n.last_name || ""}`.trim()
                                                    : "";
                                                e.forEach((e) => {
                                                    e.textContent = r || n?.email || "Customer";
                                                });
                                                document
                                                    .querySelectorAll('[data-dh-customer="email"]')
                                                    .forEach((e) => {
                                                    e.textContent = n?.email || "";
                                                });
                                                document
                                                    .querySelectorAll('[data-dh-customer="phone"]')
                                                    .forEach((e) => {
                                                    e.textContent = n?.phone || t || "";
                                                });
                                                document
                                                    .querySelectorAll('[data-dh-customer="info"]')
                                                    .forEach((e) => {
                                                    const t = r || n?.email || "Customer";
                                                    "input" === e.tagName.toLowerCase()
                                                        ? (e.value = t)
                                                        : (e.textContent = t);
                                                });
                                            }
                                        }
                                        catch (e) {
                                            console.warn("Failed to load customer profile:", e);
                                        }
                                    })(e, r),
                                    e.showFeedback(Zo(), "success"),
                                    window.location.reload());
                            }
                        })(e, t));
        }
        catch (e) {
            throw (i(), e);
        }
        o && "function" == typeof o.then
            ? Promise.resolve(o).then(i, i)
            : Promise.resolve().then(i);
    }
    var nd = Object.freeze({
        __proto__: null,
        getActionPayload: za,
        handleClickActions: ed,
        handleFormSubmissions: td,
        handleQuantityChange: Xa,
        handleViewCart: Ja,
        handleViewWishlist: Ya,
    });
    const rd = "dh-styles";
    function id(e, t, n, r) {
        if (!e)
            return;
        const i = r ? e.getAttribute(r) : null, o = null !== i ? parseFloat(i) : NaN, s = "number" != typeof t || isNaN(t) ? void 0 : t;
        let a = s;
        if (((void 0 !== s && 0 !== s) || isNaN(o) || (a = o), void 0 === a))
            return;
        const d = n(a);
        (e instanceof HTMLInputElement ? e.value : e.textContent || "") !== d &&
            (e instanceof HTMLInputElement ? (e.value = d) : (e.textContent = d));
    }
    function od(e) {
        let t = null;
        const n = (e) => {
            const t = document.querySelectorAll('[data-dh-show-when="logged-out"], [data-dh-show-when-logged-out]'), n = document.querySelectorAll('[data-dh-show-when="logged-in"], [data-dh-show-when-logged-in]');
            (t.forEach((t) => {
                e
                    ? (t.classList.add("hidden"),
                        t instanceof HTMLElement && (t.style.display = "none"))
                    : (t.classList.remove("hidden"),
                        t instanceof HTMLElement && t.style.removeProperty("display"));
            }),
                n.forEach((t) => {
                    e
                        ? (t.classList.remove("hidden"),
                            t instanceof HTMLElement && t.style.removeProperty("display"))
                        : (t.classList.add("hidden"),
                            t instanceof HTMLElement && (t.style.display = "none"));
                }));
        }, r = () => {
            (t && window.clearTimeout(t),
                (t = window.setTimeout(() => {
                    ((t = null),
                        (async () => {
                            try {
                                const t = sessionStorage.getItem("dh_customer_jwt") ||
                                    localStorage.getItem("medusa_auth_token") ||
                                    localStorage.getItem("jwtToken");
                                if (!t)
                                    return (n(!1), void e.clearCustomerData());
                                (e.updateCustomerToken(t),
                                    n(!0),
                                    await e.updateCustomerDisplay(),
                                    sessionStorage.getItem("dh_customer_jwt") ||
                                        localStorage.getItem("medusa_auth_token") ||
                                        localStorage.getItem("jwtToken") ||
                                        n(!1));
                            }
                            catch (t) {
                                (console.warn("[Cart SDK] Failed to hydrate customer info:", t),
                                    e.clearCustomerData(),
                                    n(!1));
                            }
                        })());
                }, 50)));
        };
        (r(), window.addEventListener("load", () => r()));
        new MutationObserver((e) => {
            for (const t of e)
                for (const e of Array.from(t.addedNodes))
                    if (e instanceof HTMLElement &&
                        (e.matches?.("[data-dh-customer], [data-dh-show-when-logged-in], [data-dh-show-when-logged-out]") ||
                            e.querySelector?.("[data-dh-customer], [data-dh-show-when-logged-in], [data-dh-show-when-logged-out]")))
                        return void r();
        }).observe(document.documentElement, { childList: !0, subtree: !0 });
    }
    function sd(e) {
        let t = null;
        const n = (n) => {
            (t && window.clearTimeout(t),
                (t = window.setTimeout(() => {
                    ((t = null),
                        (async (t) => {
                            try {
                                if (!(sessionStorage.getItem("dh_customer_jwt") ||
                                    localStorage.getItem("medusa_auth_token") ||
                                    localStorage.getItem("jwtToken") ||
                                    t))
                                    return (e.updateWishlistCountBadges({ items: [] }),
                                        document
                                            .querySelectorAll("[data-dh-show-when-in-wishlist]")
                                            .forEach((e) => {
                                            e instanceof HTMLElement &&
                                                (e.classList.add("hidden"),
                                                    (e.style.display = "none"));
                                        }),
                                        void document
                                            .querySelectorAll("[data-dh-show-when-not-in-wishlist]")
                                            .forEach((e) => {
                                            e instanceof HTMLElement &&
                                                (e.classList.remove("hidden"),
                                                    e.style.removeProperty("display"));
                                        }));
                                const n = t || (await e.getWishlist(void 0, !0));
                                e.updateWishlistCountBadges(n);
                                const r = new Set();
                                for (const e of n?.items || [])
                                    e?.product_variant_id && r.add(String(e.product_variant_id));
                                (document
                                    .querySelectorAll("[data-dh-show-when-in-wishlist]")
                                    .forEach((e) => {
                                    if (!(e instanceof HTMLElement))
                                        return;
                                    const t = e.getAttribute("data-dh-variant-id");
                                    t && r.has(String(t))
                                        ? (e.classList.remove("hidden"),
                                            e.style.removeProperty("display"))
                                        : (e.classList.add("hidden"), (e.style.display = "none"));
                                }),
                                    document
                                        .querySelectorAll("[data-dh-show-when-not-in-wishlist]")
                                        .forEach((e) => {
                                        if (!(e instanceof HTMLElement))
                                            return;
                                        const t = e.getAttribute("data-dh-variant-id");
                                        t && r.has(String(t))
                                            ? (e.classList.add("hidden"),
                                                (e.style.display = "none"))
                                            : (e.classList.remove("hidden"),
                                                e.style.removeProperty("display"));
                                    }));
                            }
                            catch (e) {
                                console.warn("[Cart SDK] Failed to hydrate wishlist info:", e);
                            }
                        })(n));
                }, 50)));
        };
        (n(),
            window.addEventListener("load", () => n()),
            document.addEventListener("dh:wishlist-updated", (e) => {
                const t = e;
                n(t.detail?.wishlist);
            }));
        new MutationObserver((e) => {
            for (const t of e)
                for (const e of Array.from(t.addedNodes))
                    if (e instanceof HTMLElement &&
                        (e.matches?.("[data-dh-wishlist-count], [data-dh-show-when-in-wishlist], [data-dh-show-when-not-in-wishlist]") ||
                            e.querySelector?.("[data-dh-wishlist-count], [data-dh-show-when-in-wishlist], [data-dh-show-when-not-in-wishlist]")))
                        return void n();
        }).observe(document.documentElement, { childList: !0, subtree: !0 });
    }
    async function ad() {
        try {
            const e = t();
            e.i18n && jo.configure(e.i18n);
            const r = new Ba(e);
            return ((function () {
                if ("undefined" == typeof document)
                    return;
                if (document.getElementById(rd))
                    return;
                const e = document.createElement("style");
                ((e.id = rd),
                    e.setAttribute("data-dh-injected", ""),
                    (e.textContent =
                        '\n.dh-is-busy,\n[aria-disabled="true"] {\n  opacity: 0.55;\n  cursor: not-allowed;\n  filter: grayscale(0.3);\n  pointer-events: none;\n  user-select: none;\n  -webkit-user-select: none;\n}\n\n.dh-is-busy,\n[aria-disabled="true"] {\n  transition: opacity 0.15s ease, filter 0.15s ease;\n}\n\n.dh-is-busy * {\n  pointer-events: none;\n}\n'),
                    document.head.appendChild(e));
            })(),
                (function (e) {
                    document.body.addEventListener("click", (t) => {
                        const n = t.target;
                        if (!n)
                            return;
                        if (Lo(n))
                            return (t.preventDefault(), void t.stopPropagation());
                        const r = n.closest("[data-dh-action]");
                        (r && "A" === r.tagName && t.preventDefault(), ed(e, n));
                    });
                    const t = (e) => !!e &&
                        e instanceof HTMLInputElement &&
                        !!e.closest('[data-dh-cart-item-action="update-quantity"]'), r = n((t) => {
                        Xa(e, t);
                    }, 600);
                    (document.body.addEventListener("change", (n) => {
                        const r = n.target;
                        t(r) && Xa(e, r);
                    }),
                        document.body.addEventListener("input", (e) => {
                            const n = e.target;
                            t(n) && r(n);
                        }),
                        document.body.addEventListener("submit", (t) => {
                            const n = t.target;
                            n.getAttribute("data-dh-form-action") &&
                                (t.preventDefault(), td(e, n));
                        }));
                })(r),
                window.addEventListener("dh:cart-updated", async (e) => {
                    const t = e, n = t.detail?.cart || (await r.getCart());
                    (console.log("[Cart Update] Event fired, cart data:", n),
                        await r.updateCartCountBadges());
                    const i = n?.currency_code?.toLowerCase(), o = (e) => {
                        const t = "yer" === i ? 0 : 2;
                        return e.toLocaleString("en-US", {
                            minimumFractionDigits: t,
                            maximumFractionDigits: t,
                        });
                    }, s = document.querySelector("[data-dh-cart-container]"), a = document.querySelector("[data-dh-cart-empty]");
                    if ((console.log("[Cart Update] cartData:", n),
                        console.log("[Cart Update] cartItemsContainer found:", !!s),
                        console.log("[Cart Update] emptyCartEl found:", !!a),
                        s)) {
                        const e = !n || !n.items || 0 === n.items.length;
                        if ((console.log("[Cart Update] isEmpty:", e),
                            a &&
                                (e
                                    ? a.classList.contains("hidden")
                                        ? a.classList.remove("hidden")
                                        : console.warn('[Cart] data-dh-cart-empty element does not have "hidden" class')
                                    : a.classList.add("hidden")),
                            e
                                ? s.classList.contains("hidden") || (s.style.display = "none")
                                : s.classList.contains("hidden")
                                    ? s.classList.remove("hidden")
                                    : s.style.removeProperty("display"),
                            e))
                            return void console.log("[Cart Update] Cart is empty");
                        const t = n.items?.map((e) => e.id) || [];
                        (document
                            .querySelectorAll("[data-dh-cart-item-id]")
                            .forEach((e) => {
                            const n = e.getAttribute("data-dh-cart-item-id");
                            n && !t.includes(n) && e.remove();
                        }),
                            n.items?.forEach((e) => {
                                const t = document.querySelector(`[data-dh-cart-item-id="${e.id}"]`);
                                if (t) {
                                    const n = (e, t) => {
                                        e instanceof HTMLInputElement
                                            ? (e.value = t)
                                            : (e.textContent = t);
                                    }, r = t.querySelector("[data-dh-cart-item-quantity]");
                                    r && n(r, String(e.quantity));
                                    const i = t.querySelector("[data-dh-cart-item-price]");
                                    i && void 0 !== e.unit_price && n(i, o(e.unit_price));
                                    const s = t.querySelector("[data-dh-cart-item-variant]");
                                    s && e.variant?.title && n(s, e.variant.title);
                                    const a = t.querySelector("[data-dh-cart-item-total]");
                                    if (a) {
                                        const t = e.subtotal || e.total || 0;
                                        (n(a, o(t)),
                                            console.log(`[Cart Update] Item ${e.id}: qty=${e.quantity}, subtotal=${e.subtotal}, total=${e.total}, final=${t}`));
                                    }
                                }
                            }),
                            id(document.querySelector("[data-dh-cart-total]"), n.total, o),
                            id(document.querySelector("[data-dh-cart-subtotal]"), n.subtotal, o),
                            id(document.querySelector("[data-dh-cart-tax]"), n.tax_total, o, "data-dh-cart-tax"));
                    }
                }),
                (window.cart = r),
                od(r),
                sd(r),
                await r.updateCartCountBadges(),
                r);
        }
        catch (e) {
            return (console.error("[Cart SDK] Initialization failed:", e), null);
        }
    }
    ("complete" === document.readyState
        ? ad()
        : window.addEventListener("load", () => ad()),
        (e.AuthModule = La),
        (e.Cart = Ba),
        (e.UIModule = Ia),
        (e.clearCartId = u),
        (e.clearStoredUser = f),
        (e.debounce = n),
        (e.getActionPayload = za),
        (e.getCartId = d),
        (e.getFormData = m),
        (e.getRegionIdFromUrl = r),
        (e.getStoredUser = l),
        (e.handleClickActions = ed),
        (e.handleFormSubmissions = td),
        (e.handleQuantityChange = Xa),
        (e.handleViewAddresses = Ka),
        (e.handleViewCart = Ja),
        (e.handleViewOrderDetails = Ha),
        (e.handleViewOrders = Va),
        (e.handleViewProfile = Wa),
        (e.handleViewWishlist = Ya),
        (e.receiveSessionFromDomain = function () {
            if (window.location.hostname !== s())
                return;
            const e = new URLSearchParams(window.location.search), t = e.get("cart_id"), n = e.get("user"), r = e.get("return_url");
            if ((t && sessionStorage.setItem(i, t), n))
                try {
                    const e = JSON.parse(n);
                    localStorage.setItem(o, JSON.stringify(e));
                }
                catch (e) {
                    console.warn("Failed to parse user data:", e);
                }
            if (t || n) {
                const e = new URL(window.location.href);
                (e.searchParams.delete("cart_id"),
                    e.searchParams.delete("user"),
                    e.searchParams.delete("return_url"));
                const t = r || e.toString();
                window.history.replaceState({}, "", t);
            }
        }),
        (e.setCartId = c),
        (e.setStoredUser = h),
        (e.transferSessionToCheckout = a));
});
//# sourceMappingURL=cart-sdk.umd.js.map

