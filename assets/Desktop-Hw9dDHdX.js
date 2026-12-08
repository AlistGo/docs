import{b as je,B as oe}from"./Button-DHyaXm9M.js";import{r as M,n as be,m as Fe,aL as Me,aM as Le,an as Ee,aH as ne,aN as qe,af as te,x as P,ar as ae,y as S,z as $,O as K,d as T,h as u,C as Se,am as He,$ as We,a9 as H,ac as me,B as _e,aO as le,aP as Ge,aQ as Ue,aR as Ve,aS as Xe,a7 as W,aT as Ne,j as g,ah as ie,aU as ye,F as Qe,A as Je,aV as Ye,aW as Ze,aX as eo,aY as oo,aZ as no,a_ as to,a$ as Pe,aj as ro,ai as A,b0 as io,D as Re,b1 as ao,J as q,G as lo,a5 as he,b2 as $e,b3 as ge,c as so,o as uo,w as z,a as B,f as Z,u as k,N as xe,e as re,t as V,_ as co}from"./app-C1YHCK4r.js";import{N as po}from"./Icon-s2-sHWUa.js";import{C as fo}from"./ChevronRight-1HPpjwrv.js";import{N as ho}from"./Image-BWIiZs-i.js";function vo(e){return o=>{o?e.value=o.$el:e.value=null}}function bo(e,o,i){const n=M(e.value);let r=null;return be(e,t=>{r!==null&&window.clearTimeout(r),t===!0?i&&!i.value?n.value=!0:r=window.setTimeout(()=>{n.value=!0},o):n.value=!1}),n}function mo(e={},o){const i=Fe({ctrl:!1,command:!1,win:!1,shift:!1,tab:!1}),{keydown:n,keyup:r}=e,t=a=>{switch(a.key){case"Control":i.ctrl=!0;break;case"Meta":i.command=!0,i.win=!0;break;case"Shift":i.shift=!0;break;case"Tab":i.tab=!0;break}n!==void 0&&Object.keys(n).forEach(x=>{if(x!==a.key)return;const b=n[x];if(typeof b=="function")b(a);else{const{stop:_=!1,prevent:R=!1}=b;_&&a.stopPropagation(),R&&a.preventDefault(),b.handler(a)}})},l=a=>{switch(a.key){case"Control":i.ctrl=!1;break;case"Meta":i.command=!1,i.win=!1;break;case"Shift":i.shift=!1;break;case"Tab":i.tab=!1;break}r!==void 0&&Object.keys(r).forEach(x=>{if(x!==a.key)return;const b=r[x];if(typeof b=="function")b(a);else{const{stop:_=!1,prevent:R=!1}=b;_&&a.stopPropagation(),R&&a.preventDefault(),b.handler(a)}})},c=()=>{(o===void 0||o.value)&&(te("keydown",document,t),te("keyup",document,l)),o!==void 0&&be(o,a=>{a?(te("keydown",document,t),te("keyup",document,l)):(ne("keydown",document,t),ne("keyup",document,l))})};return Me()?(Le(c),Ee(()=>{(o===void 0||o.value)&&(ne("keydown",document,t),ne("keyup",document,l))})):c(),qe(i)}const v="0!important",Ie="-1px!important";function X(e){return S(e+"-type",[$("& +",[P("button",{},[S(e+"-type",[K("border",{borderLeftWidth:v}),K("state-border",{left:Ie})])])])])}function Q(e){return S(e+"-type",[$("& +",[P("button",[S(e+"-type",[K("border",{borderTopWidth:v}),K("state-border",{top:Ie})])])])])}const wo=P("button-group",`
 flex-wrap: nowrap;
 display: inline-flex;
 position: relative;
`,[ae("vertical",{flexDirection:"row"},[ae("rtl",[P("button",[$("&:first-child:not(:last-child)",`
 margin-right: ${v};
 border-top-right-radius: ${v};
 border-bottom-right-radius: ${v};
 `),$("&:last-child:not(:first-child)",`
 margin-left: ${v};
 border-top-left-radius: ${v};
 border-bottom-left-radius: ${v};
 `),$("&:not(:first-child):not(:last-child)",`
 margin-left: ${v};
 margin-right: ${v};
 border-radius: ${v};
 `),X("default"),S("ghost",[X("primary"),X("info"),X("success"),X("warning"),X("error")])])])]),S("vertical",{flexDirection:"column"},[P("button",[$("&:first-child:not(:last-child)",`
 margin-bottom: ${v};
 margin-left: ${v};
 margin-right: ${v};
 border-bottom-left-radius: ${v};
 border-bottom-right-radius: ${v};
 `),$("&:last-child:not(:first-child)",`
 margin-top: ${v};
 margin-left: ${v};
 margin-right: ${v};
 border-top-left-radius: ${v};
 border-top-right-radius: ${v};
 `),$("&:not(:first-child):not(:last-child)",`
 margin: ${v};
 border-radius: ${v};
 `),Q("default"),S("ghost",[Q("primary"),Q("info"),Q("success"),Q("warning"),Q("error")])])])]),yo={size:{type:String,default:void 0},vertical:Boolean},go=T({name:"ButtonGroup",props:yo,setup(e){const{mergedClsPrefixRef:o,mergedRtlRef:i}=Se(e);return He("-button-group",wo,o),H(je,e),{rtlEnabled:We("ButtonGroup",i,o),mergedClsPrefix:o}},render(){const{mergedClsPrefix:e}=this;return u("div",{class:[`${e}-button-group`,this.rtlEnabled&&`${e}-button-group--rtl`,this.vertical&&`${e}-button-group--vertical`],role:"group"},this.$slots)}}),Ce=T({name:"DropdownDivider",props:{clsPrefix:{type:String,required:!0}},render(){return u("div",{class:`${this.clsPrefix}-dropdown-divider`})}}),we=me("n-dropdown-menu"),de=me("n-dropdown"),ke=me("n-dropdown-option");function ve(e,o){return e.type==="submenu"||e.type===void 0&&e[o]!==void 0}function xo(e){return e.type==="group"}function Ke(e){return e.type==="divider"}function ko(e){return e.type==="render"}const Oe=T({name:"DropdownOption",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0},parentKey:{type:[String,Number],default:null},placement:{type:String,default:"right-start"},props:Object,scrollable:Boolean},setup(e){const o=W(de),{hoverKeyRef:i,keyboardKeyRef:n,lastToggledSubmenuKeyRef:r,pendingKeyPathRef:t,activeKeyPathRef:l,animatedRef:c,mergedShowRef:a,renderLabelRef:x,renderIconRef:b,labelFieldRef:_,childrenFieldRef:R,renderOptionRef:O,nodePropsRef:h,menuPropsRef:I}=o,N=W(ke,null),j=W(we),J=W(Ne),se=g(()=>e.tmNode.rawNode),Y=g(()=>{const{value:s}=R;return ve(e.tmNode.rawNode,s)}),ue=g(()=>{const{disabled:s}=e.tmNode;return s}),ce=g(()=>{if(!Y.value)return!1;const{key:s,disabled:y}=e.tmNode;if(y)return!1;const{value:D}=i,{value:L}=n,{value:fe}=r,{value:E}=t;return D!==null?E.includes(s):L!==null?E.includes(s)&&E[E.length-1]!==s:fe!==null?E.includes(s):!1}),pe=g(()=>n.value===null&&!c.value),ee=bo(ce,300,pe),G=g(()=>!!(N!=null&&N.enteringSubmenuRef.value)),U=M(!1);H(ke,{enteringSubmenuRef:U});function F(){U.value=!0}function d(){U.value=!1}function w(){const{parentKey:s,tmNode:y}=e;y.disabled||a.value&&(r.value=s,n.value=null,i.value=y.key)}function f(){const{tmNode:s}=e;s.disabled||a.value&&i.value!==s.key&&w()}function p(s){if(e.tmNode.disabled||!a.value)return;const{relatedTarget:y}=s;y&&!ye({target:y},"dropdownOption")&&!ye({target:y},"scrollbarRail")&&(i.value=null)}function C(){const{value:s}=Y,{tmNode:y}=e;a.value&&!s&&!y.disabled&&(o.doSelect(y.key,y.rawNode),o.doUpdateShow(!1))}return{labelField:_,renderLabel:x,renderIcon:b,siblingHasIcon:j.showIconRef,siblingHasSubmenu:j.hasSubmenuRef,menuProps:I,popoverBody:J,animated:c,mergedShowSubmenu:g(()=>ee.value&&!G.value),rawNode:se,hasSubmenu:Y,pending:ie(()=>{const{value:s}=t,{key:y}=e.tmNode;return s.includes(y)}),childActive:ie(()=>{const{value:s}=l,{key:y}=e.tmNode,D=s.findIndex(L=>y===L);return D===-1?!1:D<s.length-1}),active:ie(()=>{const{value:s}=l,{key:y}=e.tmNode,D=s.findIndex(L=>y===L);return D===-1?!1:D===s.length-1}),mergedDisabled:ue,renderOption:O,nodeProps:h,handleClick:C,handleMouseMove:f,handleMouseEnter:w,handleMouseLeave:p,handleSubmenuBeforeEnter:F,handleSubmenuAfterEnter:d}},render(){var e,o;const{animated:i,rawNode:n,mergedShowSubmenu:r,clsPrefix:t,siblingHasIcon:l,siblingHasSubmenu:c,renderLabel:a,renderIcon:x,renderOption:b,nodeProps:_,props:R,scrollable:O}=this;let h=null;if(r){const J=(e=this.menuProps)===null||e===void 0?void 0:e.call(this,n,n.children);h=u(ze,Object.assign({},J,{clsPrefix:t,scrollable:this.scrollable,tmNodes:this.tmNode.children,parentKey:this.tmNode.key}))}const I={class:[`${t}-dropdown-option-body`,this.pending&&`${t}-dropdown-option-body--pending`,this.active&&`${t}-dropdown-option-body--active`,this.childActive&&`${t}-dropdown-option-body--child-active`,this.mergedDisabled&&`${t}-dropdown-option-body--disabled`],onMousemove:this.handleMouseMove,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onClick:this.handleClick},N=_==null?void 0:_(n),j=u("div",Object.assign({class:[`${t}-dropdown-option`,N==null?void 0:N.class],"data-dropdown-option":!0},N),u("div",_e(I,R),[u("div",{class:[`${t}-dropdown-option-body__prefix`,l&&`${t}-dropdown-option-body__prefix--show-icon`]},[x?x(n):le(n.icon)]),u("div",{"data-dropdown-option":!0,class:`${t}-dropdown-option-body__label`},a?a(n):le((o=n[this.labelField])!==null&&o!==void 0?o:n.title)),u("div",{"data-dropdown-option":!0,class:[`${t}-dropdown-option-body__suffix`,c&&`${t}-dropdown-option-body__suffix--has-submenu`]},this.hasSubmenu?u(po,null,{default:()=>u(fo,null)}):null)]),this.hasSubmenu?u(Ge,null,{default:()=>[u(Ue,null,{default:()=>u("div",{class:`${t}-dropdown-offset-container`},u(Ve,{show:this.mergedShowSubmenu,placement:this.placement,to:O&&this.popoverBody||void 0,teleportDisabled:!O},{default:()=>u("div",{class:`${t}-dropdown-menu-wrapper`},i?u(Xe,{onBeforeEnter:this.handleSubmenuBeforeEnter,onAfterEnter:this.handleSubmenuAfterEnter,name:"fade-in-scale-up-transition",appear:!0},{default:()=>h}):h)}))})]}):null);return b?b({node:j,option:n}):j}}),So=T({name:"DropdownGroupHeader",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(){const{showIconRef:e,hasSubmenuRef:o}=W(we),{renderLabelRef:i,labelFieldRef:n,nodePropsRef:r,renderOptionRef:t}=W(de);return{labelField:n,showIcon:e,hasSubmenu:o,renderLabel:i,nodeProps:r,renderOption:t}},render(){var e;const{clsPrefix:o,hasSubmenu:i,showIcon:n,nodeProps:r,renderLabel:t,renderOption:l}=this,{rawNode:c}=this.tmNode,a=u("div",Object.assign({class:`${o}-dropdown-option`},r==null?void 0:r(c)),u("div",{class:`${o}-dropdown-option-body ${o}-dropdown-option-body--group`},u("div",{"data-dropdown-option":!0,class:[`${o}-dropdown-option-body__prefix`,n&&`${o}-dropdown-option-body__prefix--show-icon`]},le(c.icon)),u("div",{class:`${o}-dropdown-option-body__label`,"data-dropdown-option":!0},t?t(c):le((e=c.title)!==null&&e!==void 0?e:c[this.labelField])),u("div",{class:[`${o}-dropdown-option-body__suffix`,i&&`${o}-dropdown-option-body__suffix--has-submenu`],"data-dropdown-option":!0})));return l?l({node:a,option:c}):a}}),_o=T({name:"NDropdownGroup",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0},parentKey:{type:[String,Number],default:null}},render(){const{tmNode:e,parentKey:o,clsPrefix:i}=this,{children:n}=e;return u(Qe,null,u(So,{clsPrefix:i,tmNode:e,key:e.key}),n==null?void 0:n.map(r=>{const{rawNode:t}=r;return t.show===!1?null:Ke(t)?u(Ce,{clsPrefix:i,key:r.key}):r.isGroup?(Je("dropdown","`group` node is not allowed to be put in `group` node."),null):u(Oe,{clsPrefix:i,tmNode:r,parentKey:o,key:r.key})}))}}),No=T({name:"DropdownRenderOption",props:{tmNode:{type:Object,required:!0}},render(){const{rawNode:{render:e,props:o}}=this.tmNode;return u("div",o,[e==null?void 0:e()])}}),ze=T({name:"DropdownMenu",props:{scrollable:Boolean,showArrow:Boolean,arrowStyle:[String,Object],clsPrefix:{type:String,required:!0},tmNodes:{type:Array,default:()=>[]},parentKey:{type:[String,Number],default:null}},setup(e){const{renderIconRef:o,childrenFieldRef:i}=W(de);H(we,{showIconRef:g(()=>{const r=o.value;return e.tmNodes.some(t=>{var l;if(t.isGroup)return(l=t.children)===null||l===void 0?void 0:l.some(({rawNode:a})=>r?r(a):a.icon);const{rawNode:c}=t;return r?r(c):c.icon})}),hasSubmenuRef:g(()=>{const{value:r}=i;return e.tmNodes.some(t=>{var l;if(t.isGroup)return(l=t.children)===null||l===void 0?void 0:l.some(({rawNode:a})=>ve(a,r));const{rawNode:c}=t;return ve(c,r)})})});const n=M(null);return H(eo,null),H(oo,null),H(Ne,n),{bodyRef:n}},render(){const{parentKey:e,clsPrefix:o,scrollable:i}=this,n=this.tmNodes.map(r=>{const{rawNode:t}=r;return t.show===!1?null:ko(t)?u(No,{tmNode:r,key:r.key}):Ke(t)?u(Ce,{clsPrefix:o,key:r.key}):xo(t)?u(_o,{clsPrefix:o,tmNode:r,parentKey:e,key:r.key}):u(Oe,{clsPrefix:o,tmNode:r,parentKey:e,key:r.key,props:t.props,scrollable:i})});return u("div",{class:[`${o}-dropdown-menu`,i&&`${o}-dropdown-menu--scrollable`],ref:"bodyRef"},i?u(Ye,{contentClass:`${o}-dropdown-menu__content`},{default:()=>n}):n,this.showArrow?Ze({clsPrefix:o,arrowStyle:this.arrowStyle}):null)}}),Po=P("dropdown-menu",`
 transform-origin: var(--v-transform-origin);
 background-color: var(--n-color);
 border-radius: var(--n-border-radius);
 box-shadow: var(--n-box-shadow);
 position: relative;
 transition:
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
`,[no(),P("dropdown-option",`
 position: relative;
 `,[$("a",`
 text-decoration: none;
 color: inherit;
 outline: none;
 `,[$("&::before",`
 content: "";
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 `)]),P("dropdown-option-body",`
 display: flex;
 cursor: pointer;
 position: relative;
 height: var(--n-option-height);
 line-height: var(--n-option-height);
 font-size: var(--n-font-size);
 color: var(--n-option-text-color);
 transition: color .3s var(--n-bezier);
 `,[$("&::before",`
 content: "";
 position: absolute;
 top: 0;
 bottom: 0;
 left: 4px;
 right: 4px;
 transition: background-color .3s var(--n-bezier);
 border-radius: var(--n-border-radius);
 `),ae("disabled",[S("pending",`
 color: var(--n-option-text-color-hover);
 `,[K("prefix, suffix",`
 color: var(--n-option-text-color-hover);
 `),$("&::before","background-color: var(--n-option-color-hover);")]),S("active",`
 color: var(--n-option-text-color-active);
 `,[K("prefix, suffix",`
 color: var(--n-option-text-color-active);
 `),$("&::before","background-color: var(--n-option-color-active);")]),S("child-active",`
 color: var(--n-option-text-color-child-active);
 `,[K("prefix, suffix",`
 color: var(--n-option-text-color-child-active);
 `)])]),S("disabled",`
 cursor: not-allowed;
 opacity: var(--n-option-opacity-disabled);
 `),S("group",`
 font-size: calc(var(--n-font-size) - 1px);
 color: var(--n-group-header-text-color);
 `,[K("prefix",`
 width: calc(var(--n-option-prefix-width) / 2);
 `,[S("show-icon",`
 width: calc(var(--n-option-icon-prefix-width) / 2);
 `)])]),K("prefix",`
 width: var(--n-option-prefix-width);
 display: flex;
 justify-content: center;
 align-items: center;
 color: var(--n-prefix-color);
 transition: color .3s var(--n-bezier);
 z-index: 1;
 `,[S("show-icon",`
 width: var(--n-option-icon-prefix-width);
 `),P("icon",`
 font-size: var(--n-option-icon-size);
 `)]),K("label",`
 white-space: nowrap;
 flex: 1;
 z-index: 1;
 `),K("suffix",`
 box-sizing: border-box;
 flex-grow: 0;
 flex-shrink: 0;
 display: flex;
 justify-content: flex-end;
 align-items: center;
 min-width: var(--n-option-suffix-width);
 padding: 0 8px;
 transition: color .3s var(--n-bezier);
 color: var(--n-suffix-color);
 z-index: 1;
 `,[S("has-submenu",`
 width: var(--n-option-icon-suffix-width);
 `),P("icon",`
 font-size: var(--n-option-icon-size);
 `)]),P("dropdown-menu","pointer-events: all;")]),P("dropdown-offset-container",`
 pointer-events: none;
 position: absolute;
 left: 0;
 right: 0;
 top: -4px;
 bottom: -4px;
 `)]),P("dropdown-divider",`
 transition: background-color .3s var(--n-bezier);
 background-color: var(--n-divider-color);
 height: 1px;
 margin: 4px 0;
 `),P("dropdown-menu-wrapper",`
 transform-origin: var(--v-transform-origin);
 width: fit-content;
 `),$(">",[P("scrollbar",`
 height: inherit;
 max-height: inherit;
 `)]),ae("scrollable",`
 padding: var(--n-padding);
 `),S("scrollable",[K("content",`
 padding: var(--n-padding);
 `)])]),Ro={animated:{type:Boolean,default:!0},keyboard:{type:Boolean,default:!0},size:{type:String,default:"medium"},inverted:Boolean,placement:{type:String,default:"bottom"},onSelect:[Function,Array],options:{type:Array,default:()=>[]},menuProps:Function,showArrow:Boolean,renderLabel:Function,renderIcon:Function,renderOption:Function,nodeProps:Function,labelField:{type:String,default:"label"},keyField:{type:String,default:"key"},childrenField:{type:String,default:"children"},value:[String,Number]},$o=Object.keys($e),Io=Object.assign(Object.assign(Object.assign({},$e),Ro),Re.props),Co=T({name:"Dropdown",inheritAttrs:!1,props:Io,setup(e){const o=M(!1),i=ro(A(e,"show"),o),n=g(()=>{const{keyField:d,childrenField:w}=e;return io(e.options,{getKey(f){return f[d]},getDisabled(f){return f.disabled===!0},getIgnored(f){return f.type==="divider"||f.type==="render"},getChildren(f){return f[w]}})}),r=g(()=>n.value.treeNodes),t=M(null),l=M(null),c=M(null),a=g(()=>{var d,w,f;return(f=(w=(d=t.value)!==null&&d!==void 0?d:l.value)!==null&&w!==void 0?w:c.value)!==null&&f!==void 0?f:null}),x=g(()=>n.value.getPath(a.value).keyPath),b=g(()=>n.value.getPath(e.value).keyPath),_=ie(()=>e.keyboard&&i.value);mo({keydown:{ArrowUp:{prevent:!0,handler:ue},ArrowRight:{prevent:!0,handler:Y},ArrowDown:{prevent:!0,handler:ce},ArrowLeft:{prevent:!0,handler:se},Enter:{prevent:!0,handler:pe},Escape:J}},_);const{mergedClsPrefixRef:R,inlineThemeDisabled:O}=Se(e),h=Re("Dropdown","-dropdown",Po,ao,e,R);H(de,{labelFieldRef:A(e,"labelField"),childrenFieldRef:A(e,"childrenField"),renderLabelRef:A(e,"renderLabel"),renderIconRef:A(e,"renderIcon"),hoverKeyRef:t,keyboardKeyRef:l,lastToggledSubmenuKeyRef:c,pendingKeyPathRef:x,activeKeyPathRef:b,animatedRef:A(e,"animated"),mergedShowRef:i,nodePropsRef:A(e,"nodeProps"),renderOptionRef:A(e,"renderOption"),menuPropsRef:A(e,"menuProps"),doSelect:I,doUpdateShow:N}),be(i,d=>{!e.animated&&!d&&j()});function I(d,w){const{onSelect:f}=e;f&&he(f,d,w)}function N(d){const{"onUpdate:show":w,onUpdateShow:f}=e;w&&he(w,d),f&&he(f,d),o.value=d}function j(){t.value=null,l.value=null,c.value=null}function J(){N(!1)}function se(){G("left")}function Y(){G("right")}function ue(){G("up")}function ce(){G("down")}function pe(){const d=ee();d!=null&&d.isLeaf&&i.value&&(I(d.key,d.rawNode),N(!1))}function ee(){var d;const{value:w}=n,{value:f}=a;return!w||f===null?null:(d=w.getNode(f))!==null&&d!==void 0?d:null}function G(d){const{value:w}=a,{value:{getFirstAvailableNode:f}}=n;let p=null;if(w===null){const C=f();C!==null&&(p=C.key)}else{const C=ee();if(C){let s;switch(d){case"down":s=C.getNext();break;case"up":s=C.getPrev();break;case"right":s=C.getChild();break;case"left":s=C.getParent();break}s&&(p=s.key)}}p!==null&&(t.value=null,l.value=p)}const U=g(()=>{const{size:d,inverted:w}=e,{common:{cubicBezierEaseInOut:f},self:p}=h.value,{padding:C,dividerColor:s,borderRadius:y,optionOpacityDisabled:D,[q("optionIconSuffixWidth",d)]:L,[q("optionSuffixWidth",d)]:fe,[q("optionIconPrefixWidth",d)]:E,[q("optionPrefixWidth",d)]:De,[q("fontSize",d)]:Ae,[q("optionHeight",d)]:Be,[q("optionIconSize",d)]:Te}=p,m={"--n-bezier":f,"--n-font-size":Ae,"--n-padding":C,"--n-border-radius":y,"--n-option-height":Be,"--n-option-prefix-width":De,"--n-option-icon-prefix-width":E,"--n-option-suffix-width":fe,"--n-option-icon-suffix-width":L,"--n-option-icon-size":Te,"--n-divider-color":s,"--n-option-opacity-disabled":D};return w?(m["--n-color"]=p.colorInverted,m["--n-option-color-hover"]=p.optionColorHoverInverted,m["--n-option-color-active"]=p.optionColorActiveInverted,m["--n-option-text-color"]=p.optionTextColorInverted,m["--n-option-text-color-hover"]=p.optionTextColorHoverInverted,m["--n-option-text-color-active"]=p.optionTextColorActiveInverted,m["--n-option-text-color-child-active"]=p.optionTextColorChildActiveInverted,m["--n-prefix-color"]=p.prefixColorInverted,m["--n-suffix-color"]=p.suffixColorInverted,m["--n-group-header-text-color"]=p.groupHeaderTextColorInverted):(m["--n-color"]=p.color,m["--n-option-color-hover"]=p.optionColorHover,m["--n-option-color-active"]=p.optionColorActive,m["--n-option-text-color"]=p.optionTextColor,m["--n-option-text-color-hover"]=p.optionTextColorHover,m["--n-option-text-color-active"]=p.optionTextColorActive,m["--n-option-text-color-child-active"]=p.optionTextColorChildActive,m["--n-prefix-color"]=p.prefixColor,m["--n-suffix-color"]=p.suffixColor,m["--n-group-header-text-color"]=p.groupHeaderTextColor),m}),F=O?lo("dropdown",g(()=>`${e.size[0]}${e.inverted?"i":""}`),U,e):void 0;return{mergedClsPrefix:R,mergedTheme:h,tmNodes:r,mergedShow:i,handleAfterLeave:()=>{e.animated&&j()},doUpdateShow:N,cssVars:O?void 0:U,themeClass:F==null?void 0:F.themeClass,onRender:F==null?void 0:F.onRender}},render(){const e=(n,r,t,l,c)=>{var a;const{mergedClsPrefix:x,menuProps:b}=this;(a=this.onRender)===null||a===void 0||a.call(this);const _=(b==null?void 0:b(void 0,this.tmNodes.map(O=>O.rawNode)))||{},R={ref:vo(r),class:[n,`${x}-dropdown`,this.themeClass],clsPrefix:x,tmNodes:this.tmNodes,style:[t,this.cssVars],showArrow:this.showArrow,arrowStyle:this.arrowStyle,scrollable:this.scrollable,onMouseenter:l,onMouseleave:c};return u(ze,_e(this.$attrs,R,_))},{mergedTheme:o}=this,i={show:this.mergedShow,theme:o.peers.Popover,themeOverrides:o.peerOverrides.Popover,internalOnAfterLeave:this.handleAfterLeave,internalRenderBody:e,onUpdateShow:this.doUpdateShow,"onUpdate:show":void 0};return u(Pe,Object.assign({},to(this.$props,$o),i),{trigger:()=>{var n,r;return(r=(n=this.$slots).default)===null||r===void 0?void 0:r.call(n)}})}}),Eo="/img/desktop/mianbaoduo.png",Ko={class:"customer-service"},Oo={class:"service-link"},zo={class:"qr-code-container"},Do=["alt"],Ao={class:"qr-tip"},Bo=T({__name:"Desktop",async setup(e){let o,i,n;try{const h=([o,i]=ge(()=>fetch("https://dapi.alistgo.com/v0/version/latest")),o=await o,i(),o);h.ok&&(n=([o,i]=ge(()=>h.json()),o=await o,i(),o).version)}catch(h){console.warn("Failed to fetch version:",h)}const r=[{key:"mac_arm64",label:"MacOS (Apple Silicon)",url:`https://alistgo.com/download/Alist/desktop-v${n}/alist-desktop_${n}_aarch64.dmg`},{key:"mac_x64",label:"MacOS (Intel)",url:`https://alistgo.com/download/Alist/desktop-v${n}/alist-desktop_${n}_x64.dmg`},{key:"win_x64",label:"Windows (X64)",url:`https://alistgo.com/download/Alist/desktop-v${n}/alist-desktop_${n}_x64-setup.exe`},{key:"win_arm64",label:"Windows (ARM64)",url:`https://alistgo.com/download/Alist/desktop-v${n}/alist-desktop_${n}_arm64-setup.exe`},{key:"linux",label:"Linux",url:`https://alistgo.com/download/Alist/desktop-v${n}/alist-desktop_${n}_amd64.deb`}],t=navigator.platform.toLowerCase(),l=M("win_x64");t.includes("win")?l.value="win_x64":t.includes("linux")?l.value="linux":t.includes("mac")&&(l.value="mac_arm64"),console.log(l.value);let c={down:"Download",website:"Website",beta:"New Version Beta",service:"Contact customer service if you have any questions",qrTip:"Scan QR code to contact customer service"};const a=g(()=>{var h;return(h=r.find(I=>I.key===l.value))==null?void 0:h.label}),x=g(()=>r.map(h=>({...h,label:`${h.label} ${l.value===h.key?"✅":""}`})));location.pathname.startsWith("/zh/")&&(c={down:"下载",website:"官网",beta:"新版本内测",service:"如有问题联系小客服",qrTip:"扫码联系客服"});function b(){var I;const h=(I=r.find(N=>N.key===l.value))==null?void 0:I.url;window.open(`${h}`,"_blank")}function _(h){l.value=h}function R(){window.open("https://desktop.alistgo.com/zh","_blank")}function O(){window.open("https://github.com/AlistGo/desktop-release/releases/tag/v4.0.1-beta.1","_blank")}return(h,I)=>(uo(),so(k(xe),{align:"center",vertical:"",size:"large"},{default:z(()=>[B(k(xe),{class:"btn"},{default:z(()=>[B(k(oe),{size:"large",type:"info",onClick:R,tertiary:""},{default:z(()=>[re(V(k(c).website),1)]),_:1}),B(k(go),null,{default:z(()=>[B(k(Co),{trigger:"hover",options:x.value,onSelect:_,size:"large"},{default:z(()=>[B(k(oe),{size:"large",type:"primary",tertiary:""},{default:z(()=>[re("💻"+V(a.value),1)]),_:1})]),_:1},8,["options"]),B(k(oe),{size:"large",onClick:b,type:"info",secondary:""},{default:z(()=>[re(V(k(c).down),1)]),_:1})]),_:1}),B(k(oe),{class:"beta-button",size:"large",onClick:O},{default:z(()=>[re(V(k(c).beta),1)]),_:1})]),_:1}),B(k(ho),{src:"/img/guide/desktop.png"}),Z("div",Ko,[B(k(Pe),{trigger:"hover",placement:"top"},{trigger:z(()=>[Z("span",Oo,V(k(c).service),1)]),default:z(()=>[Z("div",zo,[Z("img",{src:"https://oss.hutool.cn/000000-hutool/upload/alist/qi%20ye.jpg",alt:k(c).qrTip,class:"qr-code"},null,8,Do),Z("p",Ao,V(k(c).qrTip),1)])]),_:1})])]),_:1}))}}),qo=co(Bo,[["__scopeId","data-v-1e8c259e"]]);export{qo as D,Eo as _};
