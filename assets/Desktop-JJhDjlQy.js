import{b as je,B as oe}from"./Button-DusJTSZ0.js";import{r as M,n as be,m as Fe,aL as Me,aM as Le,an as Ee,aH as ne,aN as qe,af as te,x as P,ar as ae,y as S,z as $,O as K,d as T,h as u,C as Se,am as He,$ as We,a9 as H,ac as me,B as _e,aO as de,aP as Ge,aQ as Ue,aR as Ve,aS as Xe,a7 as W,aT as Ne,j as g,ah as ie,aU as ye,F as Qe,A as Je,aV as Ye,aW as Ze,aX as eo,aY as oo,aZ as no,a_ as to,a$ as Pe,aj as ro,ai as B,b0 as io,D as Re,b1 as ao,J as q,G as lo,a5 as he,b2 as $e,b3 as ge,c as so,o as uo,w as O,a as A,f as Z,u as k,N as xe,e as re,t as V,_ as co}from"./app-Dc8ptbGs.js";import{N as po}from"./Icon-GNJ4upIi.js";import{C as fo}from"./ChevronRight-DFTS6taT.js";import{N as ho}from"./Image-CjZLmQwC.js";function vo(e){return o=>{o?e.value=o.$el:e.value=null}}function bo(e,o,i){const n=M(e.value);let r=null;return be(e,t=>{r!==null&&window.clearTimeout(r),t===!0?i&&!i.value?n.value=!0:r=window.setTimeout(()=>{n.value=!0},o):n.value=!1}),n}function mo(e={},o){const i=Fe({ctrl:!1,command:!1,win:!1,shift:!1,tab:!1}),{keydown:n,keyup:r}=e,t=a=>{switch(a.key){case"Control":i.ctrl=!0;break;case"Meta":i.command=!0,i.win=!0;break;case"Shift":i.shift=!0;break;case"Tab":i.tab=!0;break}n!==void 0&&Object.keys(n).forEach(x=>{if(x!==a.key)return;const b=n[x];if(typeof b=="function")b(a);else{const{stop:_=!1,prevent:R=!1}=b;_&&a.stopPropagation(),R&&a.preventDefault(),b.handler(a)}})},d=a=>{switch(a.key){case"Control":i.ctrl=!1;break;case"Meta":i.command=!1,i.win=!1;break;case"Shift":i.shift=!1;break;case"Tab":i.tab=!1;break}r!==void 0&&Object.keys(r).forEach(x=>{if(x!==a.key)return;const b=r[x];if(typeof b=="function")b(a);else{const{stop:_=!1,prevent:R=!1}=b;_&&a.stopPropagation(),R&&a.preventDefault(),b.handler(a)}})},c=()=>{(o===void 0||o.value)&&(te("keydown",document,t),te("keyup",document,d)),o!==void 0&&be(o,a=>{a?(te("keydown",document,t),te("keyup",document,d)):(ne("keydown",document,t),ne("keyup",document,d))})};return Me()?(Le(c),Ee(()=>{(o===void 0||o.value)&&(ne("keydown",document,t),ne("keyup",document,d))})):c(),qe(i)}const v="0!important",Ie="-1px!important";function X(e){return S(e+"-type",[$("& +",[P("button",{},[S(e+"-type",[K("border",{borderLeftWidth:v}),K("state-border",{left:Ie})])])])])}function Q(e){return S(e+"-type",[$("& +",[P("button",[S(e+"-type",[K("border",{borderTopWidth:v}),K("state-border",{top:Ie})])])])])}const wo=P("button-group",`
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
 `),Q("default"),S("ghost",[Q("primary"),Q("info"),Q("success"),Q("warning"),Q("error")])])])]),yo={size:{type:String,default:void 0},vertical:Boolean},go=T({name:"ButtonGroup",props:yo,setup(e){const{mergedClsPrefixRef:o,mergedRtlRef:i}=Se(e);return He("-button-group",wo,o),H(je,e),{rtlEnabled:We("ButtonGroup",i,o),mergedClsPrefix:o}},render(){const{mergedClsPrefix:e}=this;return u("div",{class:[`${e}-button-group`,this.rtlEnabled&&`${e}-button-group--rtl`,this.vertical&&`${e}-button-group--vertical`],role:"group"},this.$slots)}}),Ce=T({name:"DropdownDivider",props:{clsPrefix:{type:String,required:!0}},render(){return u("div",{class:`${this.clsPrefix}-dropdown-divider`})}}),we=me("n-dropdown-menu"),le=me("n-dropdown"),ke=me("n-dropdown-option");function ve(e,o){return e.type==="submenu"||e.type===void 0&&e[o]!==void 0}function xo(e){return e.type==="group"}function Ke(e){return e.type==="divider"}function ko(e){return e.type==="render"}const ze=T({name:"DropdownOption",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0},parentKey:{type:[String,Number],default:null},placement:{type:String,default:"right-start"},props:Object,scrollable:Boolean},setup(e){const o=W(le),{hoverKeyRef:i,keyboardKeyRef:n,lastToggledSubmenuKeyRef:r,pendingKeyPathRef:t,activeKeyPathRef:d,animatedRef:c,mergedShowRef:a,renderLabelRef:x,renderIconRef:b,labelFieldRef:_,childrenFieldRef:R,renderOptionRef:z,nodePropsRef:h,menuPropsRef:I}=o,N=W(ke,null),j=W(we),J=W(Ne),se=g(()=>e.tmNode.rawNode),Y=g(()=>{const{value:s}=R;return ve(e.tmNode.rawNode,s)}),ue=g(()=>{const{disabled:s}=e.tmNode;return s}),ce=g(()=>{if(!Y.value)return!1;const{key:s,disabled:y}=e.tmNode;if(y)return!1;const{value:D}=i,{value:L}=n,{value:fe}=r,{value:E}=t;return D!==null?E.includes(s):L!==null?E.includes(s)&&E[E.length-1]!==s:fe!==null?E.includes(s):!1}),pe=g(()=>n.value===null&&!c.value),ee=bo(ce,300,pe),G=g(()=>!!(N!=null&&N.enteringSubmenuRef.value)),U=M(!1);H(ke,{enteringSubmenuRef:U});function F(){U.value=!0}function l(){U.value=!1}function w(){const{parentKey:s,tmNode:y}=e;y.disabled||a.value&&(r.value=s,n.value=null,i.value=y.key)}function f(){const{tmNode:s}=e;s.disabled||a.value&&i.value!==s.key&&w()}function p(s){if(e.tmNode.disabled||!a.value)return;const{relatedTarget:y}=s;y&&!ye({target:y},"dropdownOption")&&!ye({target:y},"scrollbarRail")&&(i.value=null)}function C(){const{value:s}=Y,{tmNode:y}=e;a.value&&!s&&!y.disabled&&(o.doSelect(y.key,y.rawNode),o.doUpdateShow(!1))}return{labelField:_,renderLabel:x,renderIcon:b,siblingHasIcon:j.showIconRef,siblingHasSubmenu:j.hasSubmenuRef,menuProps:I,popoverBody:J,animated:c,mergedShowSubmenu:g(()=>ee.value&&!G.value),rawNode:se,hasSubmenu:Y,pending:ie(()=>{const{value:s}=t,{key:y}=e.tmNode;return s.includes(y)}),childActive:ie(()=>{const{value:s}=d,{key:y}=e.tmNode,D=s.findIndex(L=>y===L);return D===-1?!1:D<s.length-1}),active:ie(()=>{const{value:s}=d,{key:y}=e.tmNode,D=s.findIndex(L=>y===L);return D===-1?!1:D===s.length-1}),mergedDisabled:ue,renderOption:z,nodeProps:h,handleClick:C,handleMouseMove:f,handleMouseEnter:w,handleMouseLeave:p,handleSubmenuBeforeEnter:F,handleSubmenuAfterEnter:l}},render(){var e,o;const{animated:i,rawNode:n,mergedShowSubmenu:r,clsPrefix:t,siblingHasIcon:d,siblingHasSubmenu:c,renderLabel:a,renderIcon:x,renderOption:b,nodeProps:_,props:R,scrollable:z}=this;let h=null;if(r){const J=(e=this.menuProps)===null||e===void 0?void 0:e.call(this,n,n.children);h=u(Oe,Object.assign({},J,{clsPrefix:t,scrollable:this.scrollable,tmNodes:this.tmNode.children,parentKey:this.tmNode.key}))}const I={class:[`${t}-dropdown-option-body`,this.pending&&`${t}-dropdown-option-body--pending`,this.active&&`${t}-dropdown-option-body--active`,this.childActive&&`${t}-dropdown-option-body--child-active`,this.mergedDisabled&&`${t}-dropdown-option-body--disabled`],onMousemove:this.handleMouseMove,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onClick:this.handleClick},N=_==null?void 0:_(n),j=u("div",Object.assign({class:[`${t}-dropdown-option`,N==null?void 0:N.class],"data-dropdown-option":!0},N),u("div",_e(I,R),[u("div",{class:[`${t}-dropdown-option-body__prefix`,d&&`${t}-dropdown-option-body__prefix--show-icon`]},[x?x(n):de(n.icon)]),u("div",{"data-dropdown-option":!0,class:`${t}-dropdown-option-body__label`},a?a(n):de((o=n[this.labelField])!==null&&o!==void 0?o:n.title)),u("div",{"data-dropdown-option":!0,class:[`${t}-dropdown-option-body__suffix`,c&&`${t}-dropdown-option-body__suffix--has-submenu`]},this.hasSubmenu?u(po,null,{default:()=>u(fo,null)}):null)]),this.hasSubmenu?u(Ge,null,{default:()=>[u(Ue,null,{default:()=>u("div",{class:`${t}-dropdown-offset-container`},u(Ve,{show:this.mergedShowSubmenu,placement:this.placement,to:z&&this.popoverBody||void 0,teleportDisabled:!z},{default:()=>u("div",{class:`${t}-dropdown-menu-wrapper`},i?u(Xe,{onBeforeEnter:this.handleSubmenuBeforeEnter,onAfterEnter:this.handleSubmenuAfterEnter,name:"fade-in-scale-up-transition",appear:!0},{default:()=>h}):h)}))})]}):null);return b?b({node:j,option:n}):j}}),So=T({name:"DropdownGroupHeader",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(){const{showIconRef:e,hasSubmenuRef:o}=W(we),{renderLabelRef:i,labelFieldRef:n,nodePropsRef:r,renderOptionRef:t}=W(le);return{labelField:n,showIcon:e,hasSubmenu:o,renderLabel:i,nodeProps:r,renderOption:t}},render(){var e;const{clsPrefix:o,hasSubmenu:i,showIcon:n,nodeProps:r,renderLabel:t,renderOption:d}=this,{rawNode:c}=this.tmNode,a=u("div",Object.assign({class:`${o}-dropdown-option`},r==null?void 0:r(c)),u("div",{class:`${o}-dropdown-option-body ${o}-dropdown-option-body--group`},u("div",{"data-dropdown-option":!0,class:[`${o}-dropdown-option-body__prefix`,n&&`${o}-dropdown-option-body__prefix--show-icon`]},de(c.icon)),u("div",{class:`${o}-dropdown-option-body__label`,"data-dropdown-option":!0},t?t(c):de((e=c.title)!==null&&e!==void 0?e:c[this.labelField])),u("div",{class:[`${o}-dropdown-option-body__suffix`,i&&`${o}-dropdown-option-body__suffix--has-submenu`],"data-dropdown-option":!0})));return d?d({node:a,option:c}):a}}),_o=T({name:"NDropdownGroup",props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0},parentKey:{type:[String,Number],default:null}},render(){const{tmNode:e,parentKey:o,clsPrefix:i}=this,{children:n}=e;return u(Qe,null,u(So,{clsPrefix:i,tmNode:e,key:e.key}),n==null?void 0:n.map(r=>{const{rawNode:t}=r;return t.show===!1?null:Ke(t)?u(Ce,{clsPrefix:i,key:r.key}):r.isGroup?(Je("dropdown","`group` node is not allowed to be put in `group` node."),null):u(ze,{clsPrefix:i,tmNode:r,parentKey:o,key:r.key})}))}}),No=T({name:"DropdownRenderOption",props:{tmNode:{type:Object,required:!0}},render(){const{rawNode:{render:e,props:o}}=this.tmNode;return u("div",o,[e==null?void 0:e()])}}),Oe=T({name:"DropdownMenu",props:{scrollable:Boolean,showArrow:Boolean,arrowStyle:[String,Object],clsPrefix:{type:String,required:!0},tmNodes:{type:Array,default:()=>[]},parentKey:{type:[String,Number],default:null}},setup(e){const{renderIconRef:o,childrenFieldRef:i}=W(le);H(we,{showIconRef:g(()=>{const r=o.value;return e.tmNodes.some(t=>{var d;if(t.isGroup)return(d=t.children)===null||d===void 0?void 0:d.some(({rawNode:a})=>r?r(a):a.icon);const{rawNode:c}=t;return r?r(c):c.icon})}),hasSubmenuRef:g(()=>{const{value:r}=i;return e.tmNodes.some(t=>{var d;if(t.isGroup)return(d=t.children)===null||d===void 0?void 0:d.some(({rawNode:a})=>ve(a,r));const{rawNode:c}=t;return ve(c,r)})})});const n=M(null);return H(eo,null),H(oo,null),H(Ne,n),{bodyRef:n}},render(){const{parentKey:e,clsPrefix:o,scrollable:i}=this,n=this.tmNodes.map(r=>{const{rawNode:t}=r;return t.show===!1?null:ko(t)?u(No,{tmNode:r,key:r.key}):Ke(t)?u(Ce,{clsPrefix:o,key:r.key}):xo(t)?u(_o,{clsPrefix:o,tmNode:r,parentKey:e,key:r.key}):u(ze,{clsPrefix:o,tmNode:r,parentKey:e,key:r.key,props:t.props,scrollable:i})});return u("div",{class:[`${o}-dropdown-menu`,i&&`${o}-dropdown-menu--scrollable`],ref:"bodyRef"},i?u(Ye,{contentClass:`${o}-dropdown-menu__content`},{default:()=>n}):n,this.showArrow?Ze({clsPrefix:o,arrowStyle:this.arrowStyle}):null)}}),Po=P("dropdown-menu",`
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
 `)])]),Ro={animated:{type:Boolean,default:!0},keyboard:{type:Boolean,default:!0},size:{type:String,default:"medium"},inverted:Boolean,placement:{type:String,default:"bottom"},onSelect:[Function,Array],options:{type:Array,default:()=>[]},menuProps:Function,showArrow:Boolean,renderLabel:Function,renderIcon:Function,renderOption:Function,nodeProps:Function,labelField:{type:String,default:"label"},keyField:{type:String,default:"key"},childrenField:{type:String,default:"children"},value:[String,Number]},$o=Object.keys($e),Io=Object.assign(Object.assign(Object.assign({},$e),Ro),Re.props),Co=T({name:"Dropdown",inheritAttrs:!1,props:Io,setup(e){const o=M(!1),i=ro(B(e,"show"),o),n=g(()=>{const{keyField:l,childrenField:w}=e;return io(e.options,{getKey(f){return f[l]},getDisabled(f){return f.disabled===!0},getIgnored(f){return f.type==="divider"||f.type==="render"},getChildren(f){return f[w]}})}),r=g(()=>n.value.treeNodes),t=M(null),d=M(null),c=M(null),a=g(()=>{var l,w,f;return(f=(w=(l=t.value)!==null&&l!==void 0?l:d.value)!==null&&w!==void 0?w:c.value)!==null&&f!==void 0?f:null}),x=g(()=>n.value.getPath(a.value).keyPath),b=g(()=>n.value.getPath(e.value).keyPath),_=ie(()=>e.keyboard&&i.value);mo({keydown:{ArrowUp:{prevent:!0,handler:ue},ArrowRight:{prevent:!0,handler:Y},ArrowDown:{prevent:!0,handler:ce},ArrowLeft:{prevent:!0,handler:se},Enter:{prevent:!0,handler:pe},Escape:J}},_);const{mergedClsPrefixRef:R,inlineThemeDisabled:z}=Se(e),h=Re("Dropdown","-dropdown",Po,ao,e,R);H(le,{labelFieldRef:B(e,"labelField"),childrenFieldRef:B(e,"childrenField"),renderLabelRef:B(e,"renderLabel"),renderIconRef:B(e,"renderIcon"),hoverKeyRef:t,keyboardKeyRef:d,lastToggledSubmenuKeyRef:c,pendingKeyPathRef:x,activeKeyPathRef:b,animatedRef:B(e,"animated"),mergedShowRef:i,nodePropsRef:B(e,"nodeProps"),renderOptionRef:B(e,"renderOption"),menuPropsRef:B(e,"menuProps"),doSelect:I,doUpdateShow:N}),be(i,l=>{!e.animated&&!l&&j()});function I(l,w){const{onSelect:f}=e;f&&he(f,l,w)}function N(l){const{"onUpdate:show":w,onUpdateShow:f}=e;w&&he(w,l),f&&he(f,l),o.value=l}function j(){t.value=null,d.value=null,c.value=null}function J(){N(!1)}function se(){G("left")}function Y(){G("right")}function ue(){G("up")}function ce(){G("down")}function pe(){const l=ee();l!=null&&l.isLeaf&&i.value&&(I(l.key,l.rawNode),N(!1))}function ee(){var l;const{value:w}=n,{value:f}=a;return!w||f===null?null:(l=w.getNode(f))!==null&&l!==void 0?l:null}function G(l){const{value:w}=a,{value:{getFirstAvailableNode:f}}=n;let p=null;if(w===null){const C=f();C!==null&&(p=C.key)}else{const C=ee();if(C){let s;switch(l){case"down":s=C.getNext();break;case"up":s=C.getPrev();break;case"right":s=C.getChild();break;case"left":s=C.getParent();break}s&&(p=s.key)}}p!==null&&(t.value=null,d.value=p)}const U=g(()=>{const{size:l,inverted:w}=e,{common:{cubicBezierEaseInOut:f},self:p}=h.value,{padding:C,dividerColor:s,borderRadius:y,optionOpacityDisabled:D,[q("optionIconSuffixWidth",l)]:L,[q("optionSuffixWidth",l)]:fe,[q("optionIconPrefixWidth",l)]:E,[q("optionPrefixWidth",l)]:De,[q("fontSize",l)]:Be,[q("optionHeight",l)]:Ae,[q("optionIconSize",l)]:Te}=p,m={"--n-bezier":f,"--n-font-size":Be,"--n-padding":C,"--n-border-radius":y,"--n-option-height":Ae,"--n-option-prefix-width":De,"--n-option-icon-prefix-width":E,"--n-option-suffix-width":fe,"--n-option-icon-suffix-width":L,"--n-option-icon-size":Te,"--n-divider-color":s,"--n-option-opacity-disabled":D};return w?(m["--n-color"]=p.colorInverted,m["--n-option-color-hover"]=p.optionColorHoverInverted,m["--n-option-color-active"]=p.optionColorActiveInverted,m["--n-option-text-color"]=p.optionTextColorInverted,m["--n-option-text-color-hover"]=p.optionTextColorHoverInverted,m["--n-option-text-color-active"]=p.optionTextColorActiveInverted,m["--n-option-text-color-child-active"]=p.optionTextColorChildActiveInverted,m["--n-prefix-color"]=p.prefixColorInverted,m["--n-suffix-color"]=p.suffixColorInverted,m["--n-group-header-text-color"]=p.groupHeaderTextColorInverted):(m["--n-color"]=p.color,m["--n-option-color-hover"]=p.optionColorHover,m["--n-option-color-active"]=p.optionColorActive,m["--n-option-text-color"]=p.optionTextColor,m["--n-option-text-color-hover"]=p.optionTextColorHover,m["--n-option-text-color-active"]=p.optionTextColorActive,m["--n-option-text-color-child-active"]=p.optionTextColorChildActive,m["--n-prefix-color"]=p.prefixColor,m["--n-suffix-color"]=p.suffixColor,m["--n-group-header-text-color"]=p.groupHeaderTextColor),m}),F=z?lo("dropdown",g(()=>`${e.size[0]}${e.inverted?"i":""}`),U,e):void 0;return{mergedClsPrefix:R,mergedTheme:h,tmNodes:r,mergedShow:i,handleAfterLeave:()=>{e.animated&&j()},doUpdateShow:N,cssVars:z?void 0:U,themeClass:F==null?void 0:F.themeClass,onRender:F==null?void 0:F.onRender}},render(){const e=(n,r,t,d,c)=>{var a;const{mergedClsPrefix:x,menuProps:b}=this;(a=this.onRender)===null||a===void 0||a.call(this);const _=(b==null?void 0:b(void 0,this.tmNodes.map(z=>z.rawNode)))||{},R={ref:vo(r),class:[n,`${x}-dropdown`,this.themeClass],clsPrefix:x,tmNodes:this.tmNodes,style:[t,this.cssVars],showArrow:this.showArrow,arrowStyle:this.arrowStyle,scrollable:this.scrollable,onMouseenter:d,onMouseleave:c};return u(Oe,_e(this.$attrs,R,_))},{mergedTheme:o}=this,i={show:this.mergedShow,theme:o.peers.Popover,themeOverrides:o.peerOverrides.Popover,internalOnAfterLeave:this.handleAfterLeave,internalRenderBody:e,onUpdateShow:this.doUpdateShow,"onUpdate:show":void 0};return u(Pe,Object.assign({},to(this.$props,$o),i),{trigger:()=>{var n,r;return(r=(n=this.$slots).default)===null||r===void 0?void 0:r.call(n)}})}}),Eo="/img/desktop/mianbaoduo.png",Ko={class:"customer-service"},zo={class:"service-link"},Oo={class:"qr-code-container"},Do=["alt"],Bo={class:"qr-tip"},Ao=T({__name:"Desktop",async setup(e){let o,i,n;try{const h=([o,i]=ge(()=>fetch("https://dapi.alistgo.com/v0/version/latest")),o=await o,i(),o);h.ok&&(n=([o,i]=ge(()=>h.json()),o=await o,i(),o).version)}catch(h){console.warn("Failed to fetch version:",h)}const r=[{key:"mac_arm64",label:"MacOS (Apple Silicon)",url:`https://alistgo.com/download/Alist/desktop-v${n}/alist-desktop_${n}_aarch64.dmg`},{key:"mac_x64",label:"MacOS (Intel)",url:`https://alistgo.com/download/Alist/desktop-v${n}/alist-desktop_${n}_x64.dmg`},{key:"win_x64",label:"Windows (X64)",url:`https://alistgo.com/download/Alist/desktop-v${n}/alist-desktop_${n}_x64-setup.exe`},{key:"win_arm64",label:"Windows (ARM64)",url:`https://alistgo.com/download/Alist/desktop-v${n}/alist-desktop_${n}_arm64-setup.exe`},{key:"linux",label:"Linux",url:`https://alistgo.com/download/Alist/desktop-v${n}/alist-desktop_${n}_amd64.deb`}],t=navigator.platform.toLowerCase(),d=M("win_x64");t.includes("win")?d.value="win_x64":t.includes("linux")?d.value="linux":t.includes("mac")&&(d.value="mac_arm64"),console.log(d.value);let c={down:"Download",website:"Website",beta:"New Version Beta",service:"Contact customer service if you have any questions",qrTip:"Scan QR code to contact customer service"};const a=g(()=>{var h;return(h=r.find(I=>I.key===d.value))==null?void 0:h.label}),x=g(()=>r.map(h=>({...h,label:`${h.label} ${d.value===h.key?"✅":""}`})));location.pathname.startsWith("/zh/")&&(c={down:"下载",website:"官网",beta:"新版本内测",service:"如有问题联系小客服",qrTip:"扫码联系客服"});function b(){var I;const h=(I=r.find(N=>N.key===d.value))==null?void 0:I.url;window.open(`${h}`,"_blank")}function _(h){d.value=h}function R(){window.open("https://desktop.alistgo.com/zh","_blank")}function z(){window.open("https://desktop.alistgo.com/zh/beta","_blank")}return(h,I)=>(uo(),so(k(xe),{align:"center",vertical:"",size:"large"},{default:O(()=>[A(k(xe),{class:"btn"},{default:O(()=>[A(k(oe),{size:"large",type:"info",onClick:R,tertiary:""},{default:O(()=>[re(V(k(c).website),1)]),_:1}),A(k(go),null,{default:O(()=>[A(k(Co),{trigger:"hover",options:x.value,onSelect:_,size:"large"},{default:O(()=>[A(k(oe),{size:"large",type:"primary",tertiary:""},{default:O(()=>[re("💻"+V(a.value),1)]),_:1})]),_:1},8,["options"]),A(k(oe),{size:"large",onClick:b,type:"info",secondary:""},{default:O(()=>[re(V(k(c).down),1)]),_:1})]),_:1}),A(k(oe),{class:"beta-button",size:"large",onClick:z},{default:O(()=>[re(V(k(c).beta),1)]),_:1})]),_:1}),A(k(ho),{src:"/img/guide/desktop.png"}),Z("div",Ko,[A(k(Pe),{trigger:"hover",placement:"top"},{trigger:O(()=>[Z("span",zo,V(k(c).service),1)]),default:O(()=>[Z("div",Oo,[Z("img",{src:"https://oss.hutool.cn/000000-hutool/upload/alist/qi%20ye.jpg",alt:k(c).qrTip,class:"qr-code"},null,8,Do),Z("p",Bo,V(k(c).qrTip),1)])]),_:1})])]),_:1}))}}),qo=co(Ao,[["__scopeId","data-v-e3a990a1"]]);export{qo as D,Eo as _};
