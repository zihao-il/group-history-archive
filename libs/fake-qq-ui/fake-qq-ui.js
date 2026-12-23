import { Comment as e, Fragment as t, Text as n, computed as r, createBlock as i, createCommentVNode as a, createElementBlock as o, createElementVNode as s, createTextVNode as c, createVNode as l, defineComponent as u, getCurrentScope as d, guardReactiveProps as f, isRef as p, mergeProps as m, normalizeClass as h, normalizeProps as g, normalizeStyle as _, onBeforeUnmount as v, onMounted as y, onScopeDispose as b, openBlock as x, ref as S, renderList as C, renderSlot as w, resolveDynamicComponent as T, shallowReadonly as E, shallowRef as D, toDisplayString as O, toValue as k, unref as A, vShow as j, watch as M, withCtx as N, withDirectives as P, withModifiers as F } from "vue";
// src/package/components/QHeader.vue?vue&type=script&setup=true&lang.ts
var ee = { class: "qq-header__title" }, te = /*@__PURE__*/ u({
	__name: "QHeader",
	props: { height: { default: 45 } },
	setup(e) {
		return (t, n) => (x(), o("header", {
			class: "qq-header",
			style: _({ "--qq-header-height": e.height + "px" })
		}, [n[0] ||= s("div", { class: "qq-header__btn-bar" }, [
			s("span", { class: "qq-header__btn red" }),
			s("span", { class: "qq-header__btn yellow" }),
			s("span", { class: "qq-header__btn green" })
		], -1), s("div", ee, [w(t.$slots, "default", {}, void 0, !0)])], 4));
	}
}), I = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, L = /*#__PURE__*/ I(te, [["__scopeId", "data-v-6f25bab0"]]), ne = { class: "qq_container" }, R = /*#__PURE__*/ I(/* @__PURE__ */ u({
	name: "QMain",
	__name: "QMain",
	setup(e) {
		return (e, t) => (x(), o("div", ne, [w(e.$slots, "default", {}, void 0, !0)]));
	}
}), [["__scopeId", "data-v-cec77d81"]]), z = /* @__PURE__ */ function(e) {
	return e.sage_green = "sage_green", e.red = "red", e.orange = "orange", e.purple = "purple", e.blue = "blue", e.grey = "grey", e;
}({}), re = { class: "qq-message__avatar-span" }, ie = {
	key: 1,
	class: "qq-message__text-avatar"
}, ae = { class: "qq-message__user-name nocopy qq-text-ellipsis" }, oe = { class: "qq-text-ellipsis" }, se = {
	key: 2,
	class: "qq-bot-label qq-bot-label--middle qq-bot-label--mini"
}, ce = {
	key: 3,
	class: "qq-message__time"
}, le = { class: "message-content__wrapper" }, ue = {
	key: 0,
	class: "qq-sending",
	role: "status",
	"aria-label": "发送中"
}, de = {
	key: 0,
	class: "qq-reactions"
}, et = ["aria-pressed", "onClick"], tt = ["src", "alt"], nt = { key: 1 }, B = /*#__PURE__*/ I(/* @__PURE__ */ u({
	__name: "QMessageBase",
	props: {
		self: { type: Boolean },
		name: {},
		avatar: {},
		tag: {},
		tagColor: {},
		isBot: { type: Boolean },
		time: {},
		status: {},
		reactions: {},
		onRetry: { type: Function },
		onReactionClick: { type: Function }
	},
	setup(e) {
		let n = e, i = r(() => n.tagColor ?? z.grey);
		return (n, r) => (x(), o("section", { class: h(["message-container", e.self ? ["message-container--self", "message-container--align-right"] : ""]) }, [
			s("div", re, [e.avatar ? (x(), o("div", {
				key: 0,
				style: _({ backgroundImage: `url(${e.avatar})` }),
				class: "qq-message__avatar"
			}, null, 4)) : (x(), o("div", ie, [s("span", null, O(String.fromCodePoint(e.name.codePointAt(0) ?? 63)), 1)]))]),
			s("div", ae, [
				s("span", oe, O(e.name), 1),
				e.tag && typeof i.value == "string" ? (x(), o("div", {
					key: 0,
					class: h(["q-tag qq-message__user-label", [`q-tag--${i.value}`]])
				}, O(e.tag), 3)) : e.tag && typeof i.value == "object" ? (x(), o("div", {
					key: 1,
					class: "q-tag qq-message__user-label",
					style: _({
						backgroundColor: i.value.backgroundColor,
						color: i.value.color
					})
				}, O(e.tag), 5)) : a("", !0),
				e.isBot ? (x(), o("label", se, [...r[1] ||= [s("i", {
					class: "q-svg-icon q-icon",
					style: {
						width: "1em",
						height: "1em"
					}
				}, [s("svg", {
					"aria-label": "机器人",
					viewBox: "0 0 16 16",
					fill: "none",
					xmlns: "http://www.w3.org/2000/svg"
				}, [s("path", {
					"fill-rule": "evenodd",
					"clip-rule": "evenodd",
					d: "M8.5 3.29119C8.91311 3.10159 9.2 2.6843 9.2 2.2C9.2 1.53726 8.66274 1 8 1C7.33726 1 6.8 1.53726 6.8 2.2C6.8 2.6843 7.08689 3.10159 7.5 3.29119V4.00015V4.02059C4.42023 4.27466 2 6.85472 2 10V10.5715C2 12.465 3.53502 14 5.42857 14H10.5714C12.465 14 14 12.465 14 10.5715V10C14 6.85472 11.5798 4.27466 8.5 4.02059V4.00015V3.29119ZM13 10.5715V10C13 7.23863 10.7614 5.00005 8 5.00005C5.23858 5.00005 3 7.23863 3 10V10.5715C3 11.9127 4.08731 13 5.42857 13H10.5714C11.9127 13 13 11.9127 13 10.5715ZM5.7002 9.5V7.5H6.7002V9.5H5.7002ZM9.2998 7.5V9.5H10.2998V7.5H9.2998Z",
					fill: "currentColor"
				})])], -1)]])) : a("", !0),
				e.time ? (x(), o("span", ce, O(e.time), 1)) : a("", !0)
			]),
			s("div", le, [w(n.$slots, "default", {}, void 0, !0), e.status === "pending" || e.status === "sending" ? (x(), o("span", ue)) : e.status === "failed" || e.status === "error" ? (x(), o("button", {
				key: 1,
				type: "button",
				class: "qq-retry",
				"aria-label": "发送失败，点击重试",
				onClick: r[0] ||= F((t) => e.onRetry?.(), ["stop"])
			}, "!")) : a("", !0)]),
			e.reactions?.length ? (x(), o("div", de, [(x(!0), o(t, null, C(e.reactions, (t, n) => (x(), o("button", {
				key: t.id ?? n,
				type: "button",
				class: "qq-reaction-pill",
				"aria-pressed": !!t.active,
				onClick: F((n) => e.onReactionClick?.(t), ["stop"])
			}, [t.icon ? (x(), o("img", {
				key: 0,
				src: t.icon,
				alt: t.emoji || "表情"
			}, null, 8, tt)) : (x(), o("span", nt, O(t.emoji), 1)), c(" " + O(t.count), 1)], 8, et))), 128))])) : a("", !0)
		], 2));
	}
}), [["__scopeId", "data-v-3d6e744e"]]), rt = { class: "reply-title" }, it = { class: "reply-info" }, at = { class: "qq-text-ellipsis" }, ot = { class: "reply-content" }, st = {
	key: 0,
	class: "pic"
}, ct = { class: "image nocopy" }, lt = ["alt", "src"], ut = {
	key: 1,
	class: "mixed-container qq-text-ellipsis"
}, dt = /*#__PURE__*/ I(/* @__PURE__ */ u({
	__name: "QReplyBase",
	props: {
		self: {
			type: Boolean,
			default: !1
		},
		target: {},
		replyText: { default: "" },
		replyImageUrl: { default: void 0 },
		replyImageAlt: { default: void 0 },
		maxImgWidth: { default: "200px" },
		maxImgHeight: { default: "220px" }
	},
	setup(e) {
		return (t, n) => (x(), o("div", { class: h(["reply-element nocopy", e.self ? ["reply-element--self"] : ""]) }, [s("div", rt, [s("div", it, [s("span", at, O(e.target), 1)])]), s("div", ot, [e.replyImageUrl ? (x(), o("div", st, [s("div", ct, [s("img", {
			class: "image-content",
			style: _({
				"--max-image-width": e.maxImgWidth,
				"--max-image-height": e.maxImgHeight
			}),
			alt: e.replyImageAlt,
			src: e.replyImageUrl
		}, null, 12, lt)])])) : (x(), o("span", ut, O(e.replyText), 1))])], 2));
	}
}), [["__scopeId", "data-v-3a432c13"]]);
// src/package/lib/QMessageProps.ts
function V(e) {
	let { self: t, name: n, avatar: r, tag: i, tagColor: a, isBot: o, time: s, status: c, reactions: l, onRetry: u, onReactionClick: d } = e;
	return {
		self: t,
		name: n,
		avatar: r,
		tag: i,
		tagColor: a,
		isBot: o,
		time: s,
		status: c,
		reactions: l,
		onRetry: u,
		onReactionClick: d
	};
}
// src/package/components/QReply.vue?vue&type=script&setup=true&lang.ts
var en = { class: "message-content reply-message__inner" }, H = /*#__PURE__*/ I(/* @__PURE__ */ u({
	__name: "QReply",
	props: {
		self: { type: Boolean },
		name: {},
		avatar: {},
		tag: {},
		tagColor: {},
		isBot: { type: Boolean },
		time: {},
		status: {},
		reactions: {},
		onRetry: {},
		onReactionClick: {},
		target: {},
		replyText: { default: "" },
		replyImageUrl: { default: void 0 },
		replyImageAlt: { default: void 0 },
		maxImgWidth: { default: "200px" },
		maxImgHeight: { default: "220px" }
	},
	setup(e) {
		return (t, n) => (x(), i(B, g(f(A(V)(t.$props))), {
			default: N(() => [s("div", { class: h(["msg-content-container reply-message__container", e.self ? "container--self" : "container--others"]) }, [s("div", en, [l(dt, {
				self: e.self,
				target: e.target,
				"reply-text": e.replyText,
				"reply-image-url": e.replyImageUrl,
				"reply-image-alt": e.replyImageAlt,
				"max-img-width": e.maxImgWidth,
				"max-img-height": e.maxImgHeight
			}, null, 8, [
				"self",
				"target",
				"reply-text",
				"reply-image-url",
				"reply-image-alt",
				"max-img-width",
				"max-img-height"
			]), w(t.$slots, "default", {}, void 0, !0)])], 2)]),
			_: 3
		}, 16));
	}
}), [["__scopeId", "data-v-a9533cab"]]), U = /*#__PURE__*/ I(/* @__PURE__ */ u({
	__name: "QText",
	props: {
		self: { type: Boolean },
		name: {},
		avatar: {},
		tag: {},
		tagColor: {},
		isBot: { type: Boolean },
		time: {},
		status: {},
		reactions: {},
		onRetry: {},
		onReactionClick: {},
		maxImgWidth: { default: "230px" },
		maxImgHeight: { default: "250px" }
	},
	setup(e) {
		return (t, n) => (x(), i(B, g(f(A(V)(t.$props))), {
			default: N(() => [s("div", { class: h(["msg-content-container mix-message__container", e.self ? "container--self" : "container--others"]) }, [s("div", {
				class: "message-content mix-message__inner",
				style: _({
					"--max-image-width": e.maxImgWidth,
					"--max-image-height": e.maxImgHeight
				})
			}, [w(t.$slots, "default", {}, void 0, !0)], 4)], 2)]),
			_: 3
		}, 16));
	}
}), [["__scopeId", "data-v-2b5e867f"]]), tn = ["href", "download"], nn = { class: "message-content mix-message__inner" }, rn = ["src", "alt"], an = {
	key: 0,
	class: "file-info-mask"
}, on = {
	key: 0,
	class: "qq-text-ellipsis",
	style: { display: "flex" }
}, sn = { class: "qq-text-ellipsis" }, cn = { key: 1 }, W = /*#__PURE__*/ I(/* @__PURE__ */ u({
	__name: "QImage",
	props: {
		self: { type: Boolean },
		name: {},
		avatar: {},
		tag: {},
		tagColor: {},
		isBot: { type: Boolean },
		time: {},
		status: {},
		reactions: {},
		onRetry: {},
		onReactionClick: {},
		src: {},
		alt: { default: void 0 },
		isFile: {
			type: Boolean,
			default: !1
		},
		fileName: { default: void 0 },
		fileSize: { default: void 0 },
		maxWidth: { default: "230px" },
		maxHeight: { default: "250px" },
		canDownload: {
			type: Boolean,
			default: !0
		}
	},
	setup(e) {
		return (t, n) => (x(), i(B, g(f(A(V)(t.$props))), {
			default: N(() => [s("div", { class: h(["msg-content-container mix-message__container mix-message__container--pic", e.self ? "container--self" : "container--others"]) }, [e.isFile && e.canDownload ? (x(), o("a", {
				key: 0,
				class: "file-link",
				href: e.src,
				download: e.fileName
			}, null, 8, tn)) : a("", !0), s("div", nn, [s("div", {
				class: "image pic-element",
				style: _({
					"--max-image-width": e.maxWidth,
					"--max-image-height": e.maxHeight
				})
			}, [s("img", {
				src: e.src,
				alt: e.alt,
				class: "image-content"
			}, null, 8, rn)], 4), e.isFile ? (x(), o("div", an, [e.fileName ? (x(), o("p", on, [s("span", sn, O(e.fileName), 1)])) : a("", !0), e.fileSize ? (x(), o("p", cn, O(e.fileSize), 1)) : a("", !0)])) : a("", !0)])], 2)]),
			_: 1
		}, 16));
	}
}), [["__scopeId", "data-v-e01673b2"]]), ln = { class: "file-message--content nocopy" }, un = ["href", "download"], dn = { class: "normal-file file-element" }, er = { class: "file-header" }, tr = { class: "file-name" }, nr = { class: "qq-text-ellipsis" }, rr = {
	key: 0,
	class: "file-info"
}, G = /*#__PURE__*/ I(/* @__PURE__ */ u({
	__name: "QFile",
	props: {
		self: { type: Boolean },
		name: {},
		avatar: {},
		tag: {},
		tagColor: {},
		isBot: { type: Boolean },
		time: {},
		status: {},
		reactions: {},
		onRetry: {},
		onReactionClick: {},
		fileName: {},
		fileSize: { default: void 0 },
		fileSrc: { default: void 0 },
		iconSrc: { default: void 0 },
		canDownload: {
			type: Boolean,
			default: !0
		}
	},
	setup(e) {
		return (t, n) => (x(), i(B, g(f(A(V)(t.$props))), {
			default: N(() => [s("div", ln, [e.fileSrc && e.canDownload ? (x(), o("a", {
				key: 0,
				class: "file-link",
				href: e.fileSrc,
				download: e.fileName
			}, null, 8, un)) : a("", !0), s("div", dn, [s("div", er, [s("p", tr, [s("span", nr, O(e.fileName), 1)]), e.iconSrc ? (x(), o("div", {
				key: 0,
				class: "file-icon",
				style: _({ backgroundImage: `url(${e.iconSrc})` })
			}, null, 4)) : a("", !0)]), e.fileSize ? (x(), o("div", rr, [s("span", null, O(e.fileSize), 1)])) : a("", !0)])])]),
			_: 1
		}, 16));
	}
}), [["__scopeId", "data-v-15327e9b"]]), ir = {
	key: 0,
	class: "message__timestamp nocopy"
}, ar = { class: "babble" }, or = {
	key: 1,
	class: "gray-tip-message nocopy"
}, sr = { class: "gray-tip-content babble" }, K = /*#__PURE__*/ I(/* @__PURE__ */ u({
	__name: "QTip",
	props: { isTime: {
		type: Boolean,
		default: !1
	} },
	setup(e) {
		return (t, n) => e.isTime ? (x(), o("div", ir, [s("span", ar, [w(t.$slots, "default", {}, void 0, !0)])])) : (x(), o("div", or, [s("div", sr, [w(t.$slots, "default", {}, void 0, !0)])]));
	}
}), [["__scopeId", "data-v-8386ec2f"]]);
// node_modules/.pnpm/@vueuse+shared@15.1.0_vue@3.5.48_typescript@5.9.3_/node_modules/@vueuse/shared/dist/index.js
function q(e, t) {
	return d() ? (b(e, t), !0) : !1;
}
var J = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
function Y(e, t = 1e3, n = {}) {
	let { immediate: r = !0, immediateCallback: i = !1 } = n, a = null, o = D(!1);
	function s() {
		a &&= (clearInterval(a), null);
	}
	function c() {
		o.value = !1, s();
	}
	function l() {
		let n = k(t);
		n <= 0 || (o.value = !0, i && e(), s(), o.value && (a = setInterval(e, n)));
	}
	return r && J && l(), (p(t) || typeof t == "function") && q(M(t, () => {
		o.value && J && l();
	})), q(c), {
		isActive: E(o),
		pause: c,
		resume: l
	};
}
// src/package/components/base/QVoicePlayIcon.vue?vue&type=script&setup=true&lang.ts
var cr = {
	id: "play_fill_24",
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg"
}, lr = /* @__PURE__ */ u({
	name: "QVoicePlayIcon",
	__name: "QVoicePlayIcon",
	setup(e) {
		return (e, t) => (x(), o("svg", cr, [...t[0] ||= [s("path", {
			d: "M6 20.2428V3.75722C6 2.56846 7.31683 1.85207 8.31488 2.49786L21.0537 10.7406C21.9672 11.3317 21.9672 12.6683 21.0537 13.2594L8.31488 21.5021C7.31683 22.1479 6 21.4315 6 20.2428Z",
			fill: "currentColor"
		}, null, -1)]]));
	}
}), ur = {
	id: "pause_24",
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg"
}, dr = /* @__PURE__ */ u({
	name: "QVoicePauseIcon",
	__name: "QVoicePauseIcon",
	setup(e) {
		return (e, t) => (x(), o("svg", ur, [...t[0] ||= [s("path", {
			"fill-rule": "evenodd",
			"clip-rule": "evenodd",
			d: "M17 4C17.5523 4 18 4.44771 18 5L18 19C18 19.5523 17.5523 20 17 20L15 20C14.4477 20 14 19.5523 14 19L14 5C14 4.44771 14.4477 4 15 4L17 4Z",
			fill: "currentColor"
		}, null, -1), s("path", {
			"fill-rule": "evenodd",
			"clip-rule": "evenodd",
			d: "M9 4C9.55229 4 10 4.44771 10 5L10 19C10 19.5523 9.55228 20 9 20L7 20C6.44772 20 6 19.5523 6 19L6 5C6 4.44771 6.44772 4 7 4L9 4Z",
			fill: "currentColor"
		}, null, -1)]]));
	}
}), ei = { class: "ptt-message__inner" }, ti = { class: "ptt-element__top-area" }, ni = { class: "ptt-element__button" }, ri = {
	class: "q-svg-icon q-icon",
	style: {
		width: "10px",
		height: "10px"
	}
}, ii = { class: "ptt-element__duration" }, ai = { class: "ptt-element__bottom-area" }, oi = { class: "ptt-element__bottom-area-text" }, X = /*#__PURE__*/ I(/* @__PURE__ */ u({
	__name: "QVoiceBase",
	props: {
		self: { type: Boolean },
		name: {},
		avatar: {},
		tag: {},
		tagColor: {},
		isBot: { type: Boolean },
		time: {},
		status: {},
		reactions: {},
		onRetry: {},
		onReactionClick: {},
		src: {},
		text: { default: "[呃，什么都没有听到]" },
		play: {},
		playPaused: { type: Boolean },
		formatedDuration: {}
	},
	setup(e) {
		let t = S(!1);
		return (n, r) => (x(), i(B, g(f(A(V)(n.$props))), {
			default: N(() => [s("div", {
				class: h(["msg-content-container mix-message__container ptt-message nocopy", e.self ? "container--self" : "container--others"]),
				onContextmenu: r[2] ||= F((e) => t.value = !t.value, ["prevent", "stop"])
			}, [s("div", ei, [s("div", {
				class: "ptt-element",
				onClick: r[0] ||= (...t) => e.play && e.play(...t)
			}, [s("div", ti, [
				s("div", ni, [s("i", ri, [(x(), i(T(e.playPaused ? lr : dr)))])]),
				w(n.$slots, "default", {}, void 0, !0),
				s("div", ii, [s("span", null, O(e.formatedDuration), 1)])
			])]), P(s("div", ai, [s("div", oi, [c(O(e.text) + " ", 1), s("div", {
				class: "ptt-element__bottom-area-icon",
				onClick: r[1] ||= (e) => t.value = !1
			}, [...r[3] ||= [s("i", {
				class: "q-svg-icon q-icon",
				style: {
					width: "1em",
					height: "1em"
				}
			}, [s("svg", {
				id: "arrow_up_24",
				viewBox: "0 0 24 24",
				fill: "none",
				xmlns: "http://www.w3.org/2000/svg"
			}, [s("path", {
				d: "M3 16L12 7L21 16",
				stroke: "currentColor",
				"stroke-width": "1.5",
				"stroke-linejoin": "round"
			})])], -1)]])])], 512), [[j, t.value]])])], 34)]),
			_: 3
		}, 16));
	}
}), [["__scopeId", "data-v-c1582650"]]), Z = /* @__PURE__ */ u({
	__name: "QVoice",
	props: {
		self: { type: Boolean },
		name: {},
		avatar: {},
		tag: {},
		tagColor: {},
		isBot: { type: Boolean },
		time: {},
		status: {},
		reactions: {},
		onRetry: {},
		onReactionClick: {},
		src: {},
		text: { default: "[呃，什么都没有听到]" },
		volume: { default: 1 }
	},
	setup(e) {
		let n = e, r = S(), c = S(0), l = S(""), u = S([]), d = S(!0), f = S(!0), p, h, g, b;
		function w(e) {
			return Math.max(4, Math.min(30, Math.floor(e / 1.2)));
		}
		function T(e) {
			return e >= 0 ? 1 : e <= -80 ? .2 : (e - -80) / 80 * .8 + .2;
		}
		function E(e) {
			let t = Math.floor(e), n = Math.floor(t / 60), r = t % 60;
			return n > 0 ? `${n}'${r}"` : `${r}"`;
		}
		function D() {
			g?.pause(), g = void 0, p && O && (O.onended = null, O.stop()), O = void 0, d.value = !0, f.value = !0, c.value = 0, r.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)"), r.value?.querySelectorAll(".ptt-element__progress-item").forEach((e) => e.style.removeProperty("--process-item-color"));
		}
		let O, k = 0;
		async function j(e) {
			let t = ++k, r = p;
			p = void 0, b = void 0, h = void 0;
			try {
				r && await r.close();
				let i = window.AudioContext ?? window.webkitAudioContext;
				if (!i) throw Error("AudioContext is not supported by this browser");
				let a = new i(), o = a.createGain();
				if (o.gain.value = Math.max(0, Math.min(1, n.volume)), o.connect(a.destination), t !== k) {
					await a.close();
					return;
				}
				p = a, b = o;
				let s = await fetch(e);
				if (!s.ok) throw Error(`Failed to load audio (${s.status} ${s.statusText})`);
				let c = await s.arrayBuffer(), d = await a.decodeAudioData(c);
				if (t !== k) return;
				h = d;
				let f = h.getChannelData(0), m = w(h.duration), g = Array.from({ length: m }, (e, t) => {
					let n = Math.floor(t * f.length / m), r = Math.floor((t + 1) * f.length / m), i = f.subarray(n, r);
					if (i.length === 0) return 0;
					let a = Math.sqrt(i.reduce((e, t) => e + t ** 2, 0) / i.length);
					return 20 * Math.log10(Math.max(a, 1e-10));
				});
				l.value = E(h.duration), u.value = g.map(T);
			} catch (e) {
				if (t !== k) return;
				console.error("Error loading audio file:", e), h = void 0, l.value = "Error", u.value = [];
			}
		}
		function P() {
			if (p !== void 0 && h !== void 0 && r.value !== void 0 && b !== void 0) {
				if (d.value) {
					let e = p.createBufferSource();
					e.buffer = h, e.connect(b), e.onended = () => {
						O === e && (O = void 0, d.value = !0, f.value = !0, g?.pause(), g = void 0, c.value = 0, r.value?.querySelectorAll(".ptt-element__progress-item").forEach((e) => e.style.removeProperty("--process-item-color")), r.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)"));
					}, O = e, p.resume(), e.start(), d.value = !1, f.value = !1, r.value.style.setProperty("--process-item-color", "var(--qq-text-secondary-01)"), g = new F([...r.value.children], h.duration), g.start();
				} else p.state === "running" ? (p.suspend(), g?.pause(), f.value = !0) : p.state === "suspended" && (p.resume(), g?.resume(), f.value = !1);
			}
		}
		class F {
			progressItems;
			duration;
			pauseFn = void 0;
			resumeFn = void 0;
			constructor(e, t) {
				this.progressItems = e, this.duration = t;
			}
			start() {
				let e = 0, { pause: t, resume: n } = Y(() => {
					d.value ? (t(), e = 0, this.progressItems.forEach((e) => e.style.removeProperty("--process-item-color")), r.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)")) : (this.progressItems[e]?.style.setProperty("--process-item-color", "var(--qq-text_primary)"), e = Math.min(e + 1, this.progressItems.length - 1));
				}, Math.max(16, this.duration / this.progressItems.length * 1e3), { immediate: !0 }), { pause: i, resume: a } = Y(() => {
					d.value ? (i(), c.value = 0) : c.value = Math.min(c.value + 1, 100);
				}, Math.max(16, this.duration / 100 * 1e3), { immediate: !0 });
				this.pauseFn = () => {
					t(), i();
				}, this.resumeFn = () => {
					n(), a();
				};
			}
			pause() {
				this.pauseFn && this.pauseFn();
			}
			resume() {
				this.resumeFn && this.resumeFn();
			}
		}
		return y(async () => {
			await j(n.src);
		}), v(() => {
			k++, D(), p !== void 0 && p.close();
		}), M(() => n.src, (e) => {
			D(), l.value = "", u.value = [], j(e);
		}), M(() => n.volume, (e) => {
			b !== void 0 && (b.gain.value = Math.max(0, Math.min(1, e)));
		}), (n, p) => (x(), i(X, m(A(V)(n.$props), {
			src: e.src,
			play: P,
			"play-paused": f.value,
			"formated-duration": l.value,
			text: e.text
		}), {
			default: N(() => [s("div", {
				ref_key: "progressItemsRef",
				ref: r,
				class: "ptt-element__progress",
				style: { "--process-item-color": "var(--qq-text_primary)" }
			}, [d.value ? a("", !0) : (x(), o("div", {
				key: 0,
				class: "ptt-element__progress-tag",
				style: _({ left: `calc(${c.value}% - 1px)` })
			}, null, 4)), (x(!0), o(t, null, C(u.value, (e, t) => (x(), o("div", {
				key: t,
				class: "ptt-element__progress-item",
				style: _({ height: `${e * 100}%` })
			}, null, 4))), 128))], 512)]),
			_: 1
		}, 16, [
			"src",
			"play-paused",
			"formated-duration",
			"text"
		]));
	}
}), si = ["src"], Q = /* @__PURE__ */ u({
	__name: "QVoiceLegacy",
	props: {
		self: { type: Boolean },
		name: {},
		avatar: {},
		tag: {},
		tagColor: {},
		isBot: { type: Boolean },
		time: {},
		status: {},
		reactions: {},
		onRetry: {},
		onReactionClick: {},
		src: {},
		text: { default: "[呃，什么都没有听到]" },
		volume: { default: 1 }
	},
	setup(e) {
		let n = e, r = S(), c = S(), l = S(0), u = S(0), d = S(""), f = S([]), p = S(!0), h = S(!0), g;
		async function v() {
			r.value && (r.value.volume = Math.max(0, Math.min(1, n.volume)), u.value = Number.isFinite(r.value.duration) ? r.value.duration : 0, d.value = function(e) {
				let t = Math.floor(e), n = Math.floor(t / 60), r = t % 60;
				return n > 0 ? `${n}'${r}"` : `${r}"`;
			}(u.value), f.value = function(e) {
				let t = Math.max(5, Math.min(25, Math.floor(e / 1.2)));
				return Array.from({ length: t }, () => Math.floor(Math.random() * 31) + 30);
			}(u.value));
		}
		function y() {
			r.value?.play().catch((e) => {
				console.error("Error playing audio file:", e), T();
			});
		}
		function b() {
			r.value && c.value && (h.value = !h.value, p.value ? (p.value = !1, h.value = !1, c.value.style.setProperty("--process-item-color", "var(--qq-text-secondary-01)"), g = new w([...c.value.children]), g.start(), y()) : r.value.paused ? (g?.resume(), h.value = !1, y()) : (r.value.pause(), g?.pause(), h.value = !0));
		}
		class w {
			progressItems;
			pauseFn = void 0;
			resumeFn = void 0;
			constructor(e) {
				this.progressItems = e;
			}
			start() {
				let e = 0, { pause: t, resume: n } = Y(() => {
					p.value ? (t(), e = 0, this.progressItems.forEach((e) => e.style.removeProperty("--process-item-color")), c.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)")) : (this.progressItems[e]?.style.setProperty("--process-item-color", "var(--qq-text_primary)"), e = Math.min(e + 1, this.progressItems.length - 1));
				}, Math.max(16, u.value / this.progressItems.length * 1e3), { immediate: !0 }), { pause: r, resume: i } = Y(() => {
					p.value ? (r(), l.value = 0) : l.value = Math.min(l.value + 1, 100);
				}, Math.max(16, u.value / 100 * 1e3), { immediate: !0 });
				this.pauseFn = () => {
					t(), r();
				}, this.resumeFn = () => {
					n(), i();
				};
			}
			pause() {
				this.pauseFn && this.pauseFn();
			}
			resume() {
				this.resumeFn && this.resumeFn();
			}
		}
		function T() {
			p.value = !0, h.value = !0, l.value = 0, g?.pause(), g = void 0, c.value?.querySelectorAll(".ptt-element__progress-item").forEach((e) => e.style.removeProperty("--process-item-color")), c.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)");
		}
		return M(() => n.volume, (e) => {
			r.value !== void 0 && (r.value.volume = Math.max(0, Math.min(1, e)));
		}, { immediate: !0 }), M(() => n.src, () => {
			r.value?.pause(), T(), d.value = "", f.value = [];
		}), (n, u) => (x(), i(X, m(A(V)(n.$props), {
			src: e.src,
			play: b,
			"play-paused": h.value,
			"formated-duration": d.value,
			text: e.text
		}), {
			default: N(() => [s("audio", {
				ref_key: "audio",
				ref: r,
				src: e.src,
				onEnded: T,
				onLoadedmetadata: v
			}, null, 40, si), s("div", {
				ref_key: "progressItemsRef",
				ref: c,
				class: "ptt-element__progress",
				style: { "--process-item-color": "var(--qq-text_primary)" }
			}, [p.value ? a("", !0) : (x(), o("div", {
				key: 0,
				class: "ptt-element__progress-tag",
				style: _({ left: `calc(${l.value}% - 1px)` })
			}, null, 4)), (x(!0), o(t, null, C(f.value, (e, t) => (x(), o("div", {
				key: t,
				class: "ptt-element__progress-item",
				style: _({ height: `${e}%` })
			}, null, 4))), 128))], 512)]),
			_: 1
		}, 16, [
			"src",
			"play-paused",
			"formated-duration",
			"text"
		]));
	}
}), ci = ["aria-expanded"], li = { class: "fwd-title qq-text-ellipsis" }, ui = { class: "count" }, di = ["aria-label"], ea = { class: "forward-header" }, ta = { class: "qq-text-ellipsis" }, na = {
	key: 0,
	class: "forward-body"
}, $ = /*#__PURE__*/ I(/* @__PURE__ */ u({
	__name: "QForward",
	props: {
		self: { type: Boolean },
		name: {},
		avatar: {},
		tag: {},
		tagColor: {},
		isBot: { type: Boolean },
		time: {},
		status: {},
		reactions: {},
		onRetry: {},
		onReactionClick: {},
		title: { default: "群聊的聊天记录" },
		contents: { default: () => [] }
	},
	setup(r) {
		let l = S(null), u = S(!1);
		function d(r) {
			return r.reduce((r, i) => i.type === e || i.type === n && !String(i.children).trim() ? r : r + (i.type === t ? d(i.children) : 1), 0);
		}
		function p() {
			u.value = !0, l.value?.showModal();
		}
		function m(e) {
			let t = l.value;
			if (!t || e.target !== t) return;
			let { left: n, right: r, top: i, bottom: a } = t.getBoundingClientRect();
			(e.clientX < n || e.clientX > r || e.clientY < i || e.clientY > a) && t.close();
		}
		return (e, n) => (x(), i(B, g(f(A(V)(e.$props))), {
			default: N(() => [s("button", {
				type: "button",
				class: "forward-msg nocopy",
				"aria-haspopup": "dialog",
				"aria-expanded": u.value,
				onClick: F(p, ["stop"])
			}, [
				s("span", li, O(r.title), 1),
				(x(!0), o(t, null, C(r.contents, (e, t) => (x(), o("span", {
					key: t,
					class: "fwd-content qq-text-ellipsis"
				}, O(e), 1))), 128)),
				s("span", ui, " 查看" + O(e.$slots.default ? d(e.$slots.default()) : r.contents.length) + "条转发消息 ", 1)
			], 8, ci), s("dialog", {
				ref_key: "forwardDialog",
				ref: l,
				class: "forward-dialog",
				"aria-label": r.title,
				onClick: F(m, ["stop"]),
				onCancel: n[1] ||= F(() => {}, ["stop"]),
				onClose: n[2] ||= F((e) => u.value = !1, ["stop"])
			}, [s("header", ea, [s("h2", ta, O(r.title), 1), s("button", {
				type: "button",
				class: "forward-close",
				"aria-label": "关闭聊天记录",
				autofocus: "",
				onClick: n[0] ||= F((e) => l.value?.close(), ["stop"])
			}, " × ")]), u.value ? (x(), o("div", na, [w(e.$slots, "default", {}, () => [(x(!0), o(t, null, C(r.contents, (e, t) => (x(), i(U, {
				key: t,
				name: r.name
			}, {
				default: N(() => [c(O(e), 1)]),
				_: 2
			}, 1032, ["name"]))), 128))], !0)])) : a("", !0)], 40, di)]),
			_: 3
		}, 16));
	}
}), [["__scopeId", "data-v-e4fbe9ca"]]), ra = ["src"], ia = ["src"], aa = {
	key: 1,
	class: "q-video-poster-placeholder"
}, oa = {
	key: 2,
	class: "q-video-info-bar"
}, sa = {
	key: 0,
	class: "q-video-duration"
}, ca = {
	key: 1,
	class: "q-video-size"
}, la = /*#__PURE__*/ I(/* @__PURE__ */ u({
	__name: "QVideo",
	props: {
		self: { type: Boolean },
		name: {},
		avatar: {},
		tag: {},
		tagColor: {},
		isBot: { type: Boolean },
		time: {},
		status: {},
		reactions: {},
		onRetry: {},
		onReactionClick: {},
		src: { default: void 0 },
		poster: { default: void 0 },
		duration: { default: void 0 },
		fileSize: { default: void 0 },
		maxWidth: { default: "260px" },
		maxHeight: { default: "320px" }
	},
	emits: ["play", "click"],
	setup(e, { emit: t }) {
		let n = e, r = t, c = S(!1);
		function l(e) {
			if (e === void 0) return "";
			if (typeof e == "string") return e;
			let t = Math.floor(e), n = Math.floor(t / 60), r = t % 60;
			return String(n) + ":" + String(r).padStart(2, "0");
		}
		function u(e) {
			r("click", e), n.src && (c.value = !0, r("play"));
		}
		return (t, n) => (x(), i(B, g(f(A(V)(t.$props))), {
			default: N(() => [s("div", { class: h(["msg-content-container mix-message__container mix-message__container--pic q-video-wrap nocopy", e.self ? "container--self" : "container--others"]) }, [s("div", {
				class: "q-video-container",
				style: _({
					"--video-max-width": e.maxWidth,
					"--video-max-height": e.maxHeight
				})
			}, [c.value && e.src ? (x(), o("video", {
				key: 0,
				src: e.src,
				class: "q-video-player",
				controls: "",
				autoplay: ""
			}, null, 8, ra)) : (x(), o("div", {
				key: 1,
				class: "q-video-preview",
				onClick: u
			}, [
				e.poster ? (x(), o("img", {
					key: 0,
					src: e.poster,
					class: "q-video-poster",
					alt: "video poster",
					loading: "lazy"
				}, null, 8, ia)) : (x(), o("div", aa)),
				n[0] ||= s("div", {
					class: "q-video-play-btn",
					title: "播放视频"
				}, [s("svg", {
					viewBox: "0 0 24 24",
					fill: "currentColor",
					class: "q-video-play-icon"
				}, [s("path", { d: "M8 5v14l11-7z" })])], -1),
				e.duration || e.fileSize ? (x(), o("div", oa, [e.duration ? (x(), o("span", sa, O(l(e.duration)), 1)) : a("", !0), e.fileSize ? (x(), o("span", ca, O(e.fileSize), 1)) : a("", !0)])) : a("", !0)
			]))], 4)], 2)]),
			_: 1
		}, 16));
	}
}), [["__scopeId", "data-v-50bfdaf0"]]), ua = {
	class: "q-redpacket__icon",
	viewBox: "0 0 32 32",
	fill: "currentColor",
	"aria-hidden": "true"
}, da = { key: 0 }, eo = { key: 1 }, to = { fill: "var(--packet-red)" }, no = {
	key: 0,
	d: "M16 25.1c-1.2-1-5.6-3.8-5.6-6.4 0-3.1 3.8-4.2 5.6-1.6 1.8-2.6 5.6-1.5 5.6 1.6 0 2.6-4.4 5.4-5.6 6.4Z"
}, ro = {
	key: 1,
	d: "m13 16.6 3 3 3-3M12.8 20h6.4m-6.4 2.5h6.4M16 20v5",
	fill: "none",
	stroke: "var(--packet-red)",
	"stroke-width": "1.8",
	"stroke-linecap": "round"
}, io = { class: "q-redpacket__type" }, ao = { class: "q-redpacket__title qq-text-ellipsis" }, oo = { class: "q-redpacket__open" }, so = /*#__PURE__*/ I(/* @__PURE__ */ u({
	__name: "QRedPacket",
	props: {
		self: { type: Boolean },
		name: {},
		avatar: {},
		tag: {},
		tagColor: {},
		isBot: { type: Boolean },
		time: {},
		status: {},
		reactions: {},
		onRetry: {},
		onReactionClick: {},
		variant: { default: "lucky" },
		title: { default: "恭喜发财" },
		opened: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["click"],
	setup(e, { emit: t }) {
		let n = t, r = {
			lucky: "拼手气红包",
			exclusive: "专属红包",
			command: "口令红包"
		};
		return (t, a) => (x(), i(B, g(f(A(V)(t.$props))), {
			default: N(() => [s("button", {
				class: h(["q-redpacket nocopy", [`q-redpacket--${e.variant}`, { "is-opened": e.opened }]]),
				type: "button",
				onClick: a[0] ||= (e) => n("click", e)
			}, [
				a[6] ||= s("span", {
					class: "q-redpacket__pattern",
					"aria-hidden": "true"
				}, null, -1),
				(x(), o("svg", ua, [e.variant === "command" ? (x(), o("g", da, [...a[1] ||= [s("path", { d: "M16 4C8 4 2 8.9 2 15.4c0 3.7 2 6.8 5.4 8.9L6.2 28a.9.9 0 0 0 1.3 1l6-2.4c.8.1 1.7.2 2.5.2 8 0 14-4.9 14-11.4S24 4 16 4Z" }, null, -1), s("g", { fill: "var(--packet-red)" }, [
					s("circle", {
						cx: "10",
						cy: "15.5",
						r: "1.7"
					}),
					s("circle", {
						cx: "16",
						cy: "15.5",
						r: "1.7"
					}),
					s("circle", {
						cx: "22",
						cy: "15.5",
						r: "1.7"
					})
				], -1)]])) : (x(), o("g", eo, [a[5] ||= s("path", { d: "M16 2c-5.8 0-9.6 4.6-9.9 11.3-.9.8-1.1 1.8-.8 2.8C3.7 18.4 2 22.5 3 23.4c.7.6 2.1-.6 3.4-2.1.5 2 1.7 3.7 3.3 5-1.9.6-3 1.4-2.7 2.3.5 1.6 6.1 1.4 9 .3 2.9 1.1 8.5 1.3 9-.3.3-.9-.8-1.7-2.7-2.3 1.6-1.3 2.8-3 3.3-5 1.3 1.5 2.7 2.7 3.4 2.1 1-.9-.7-5-2.3-7.3.3-1 .1-2-.8-2.8C25.6 6.6 21.8 2 16 2Z" }, null, -1), s("g", to, [
					a[2] ||= s("ellipse", {
						cx: "13.2",
						cy: "9",
						rx: "1",
						ry: "1.6"
					}, null, -1),
					a[3] ||= s("ellipse", {
						cx: "18.8",
						cy: "9",
						rx: "1",
						ry: "1.6"
					}, null, -1),
					a[4] ||= s("path", { d: "M11.4 12.5Q16 10 20.6 12.5Q16 15.5 11.4 12.5Z" }, null, -1),
					e.variant === "exclusive" ? (x(), o("path", no)) : (x(), o("path", ro))
				])]))])),
				s("span", io, O(r[e.variant]), 1),
				s("span", ao, O(e.opened ? "红包已领取" : e.title), 1),
				s("span", oo, O(e.opened ? "已" : "開"), 1)
			], 2)]),
			_: 1
		}, 16));
	}
}), [["__scopeId", "data-v-885bf46c"]]), co = {
	key: 0,
	class: "q-card__banner"
}, lo = ["src"], uo = { class: "q-card__body" }, es = { class: "q-card__text-group" }, ts = ["title"], ns = ["title"], rs = {
	key: 0,
	class: "q-card__thumb"
}, is = ["src"], as = { class: "q-card__footer" }, os = { class: "q-card__source" }, ss = ["src"], cs = {
	key: 1,
	viewBox: "0 0 16 16",
	fill: "currentColor",
	class: "q-card__source-icon q-card__source-icon--svg"
}, ls = { class: "q-card__source-text" }, us = /*#__PURE__*/ I(/* @__PURE__ */ u({
	__name: "QCard",
	props: {
		self: { type: Boolean },
		name: {},
		avatar: {},
		tag: {},
		tagColor: {},
		isBot: { type: Boolean },
		time: {},
		status: {},
		reactions: {},
		onRetry: {},
		onReactionClick: {},
		title: {},
		desc: { default: void 0 },
		cover: { default: void 0 },
		icon: { default: void 0 },
		source: { default: "网页分享" },
		sourceIcon: { default: void 0 },
		href: { default: void 0 },
		layout: { default: "horizontal" }
	},
	emits: ["click"],
	setup(e, { emit: t }) {
		let n = e, r = t;
		function c(e) {
			r("click", e), n.href && typeof window < "u" && window.open(n.href, "_blank", "noopener,noreferrer");
		}
		return (t, n) => (x(), i(B, g(f(A(V)(t.$props))), {
			default: N(() => [s("div", {
				class: h(["q-card nocopy", [`q-card--${e.layout}`]]),
				onClick: c
			}, [
				e.layout === "vertical" && (e.cover || e.icon) ? (x(), o("div", co, [s("img", {
					src: e.cover || e.icon,
					alt: "card banner",
					loading: "lazy"
				}, null, 8, lo)])) : a("", !0),
				s("div", uo, [s("div", es, [s("div", {
					class: "q-card__title",
					title: e.title
				}, O(e.title), 9, ts), e.desc ? (x(), o("div", {
					key: 0,
					class: "q-card__desc",
					title: e.desc
				}, O(e.desc), 9, ns)) : a("", !0)]), e.layout === "horizontal" && (e.icon || e.cover) ? (x(), o("div", rs, [s("img", {
					src: e.icon || e.cover,
					alt: "card icon",
					loading: "lazy"
				}, null, 8, is)])) : a("", !0)]),
				s("div", as, [s("div", os, [e.sourceIcon ? (x(), o("img", {
					key: 0,
					src: e.sourceIcon,
					class: "q-card__source-icon",
					alt: ""
				}, null, 8, ss)) : (x(), o("svg", cs, [...n[0] ||= [s("path", { d: "M8 1a7 7 0 100 14A7 7 0 008 1zm0 1.2a5.79 5.79 0 014.28 1.9L9.67 6.72A3.8 3.8 0 008 6.5c-.56 0-1.1.1-1.6.3L4.85 4.35A5.8 5.8 0 018 2.2zm-4.7 3.3l1.7 1.7a3.8 3.8 0 00-.7 2.3c0 .54.1 1.05.3 1.53L2.6 12.3A5.8 5.8 0 013.3 5.5zm4.7 9.3a5.8 5.8 0 01-3.6-1.25l1.6-1.6a3.8 3.8 0 002 .55c.67 0 1.3-.17 1.84-.46l1.67 1.67A5.8 5.8 0 018 14.8zm4.7-3.5l-1.7-1.7c.2-.5.3-1.03.3-1.6 0-.6-.12-1.15-.34-1.66l1.68-1.68A5.8 5.8 0 0112.7 11.3z" }, null, -1)]])), s("span", ls, O(e.source), 1)])])
			], 2)]),
			_: 1
		}, 16));
	}
}), [["__scopeId", "data-v-6f75d614"]]), ds = {
	QReply: H,
	QText: U,
	QImage: W,
	QFile: G,
	QTip: K,
	QVoice: Z,
	QVoiceLegacy: Q,
	QForward: $,
	QVideo: la,
	QRedPacket: so,
	QCard: us,
	QMessageBase: B,
	QHeader: L,
	QMain: R
}, ec = { install(e) {
	for (let [t, n] of Object.entries(ds)) e.component(t, n);
	e.component("QMessageItem", B);
} };
export { ec as FakeQQUI, us as QCard, G as QFile, $ as QForward, L as QHeader, W as QImage, R as QMain, B as QMessageBase, so as QRedPacket, H as QReply, z as QTagColors, U as QText, K as QTip, la as QVideo, Z as QVoice, Q as QVoiceLegacy };

//# sourceMappingURL=fake-qq-ui.js.map