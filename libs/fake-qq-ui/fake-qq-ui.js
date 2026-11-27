import { Comment as e, Fragment as t, Text as n, computed as r, createBlock as i, createCommentVNode as a, createElementBlock as o, createElementVNode as s, createTextVNode as c, createVNode as l, defineComponent as u, getCurrentScope as d, isRef as f, normalizeClass as p, normalizeStyle as m, onBeforeUnmount as h, onMounted as g, onScopeDispose as _, openBlock as v, ref as y, renderList as b, renderSlot as x, resolveDynamicComponent as S, shallowReadonly as C, shallowRef as w, toDisplayString as T, toValue as E, vShow as D, watch as O, withCtx as k, withDirectives as A, withModifiers as j } from "vue";
// src/package/components/QHeader.vue?vue&type=script&setup=true&lang.ts
var M = { class: "qq-header__title" }, N = /*@__PURE__*/ u({
	__name: "QHeader",
	props: { height: { default: 45 } },
	setup(e) {
		return (t, n) => (v(), o("header", {
			class: "qq-header",
			style: m({ "--qq-header-height": e.height + "px" })
		}, [n[0] ||= s("div", { class: "qq-header__btn-bar" }, [
			s("span", { class: "qq-header__btn red" }),
			s("span", { class: "qq-header__btn yellow" }),
			s("span", { class: "qq-header__btn green" })
		], -1), s("div", M, [x(t.$slots, "default", {}, void 0, !0)])], 4));
	}
}), P = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, F = /*#__PURE__*/ P(N, [["__scopeId", "data-v-014fb637"]]), ee = { class: "qq_container" }, I = /*#__PURE__*/ P(/* @__PURE__ */ u({
	name: "QMain",
	__name: "QMain",
	setup(e) {
		return (e, t) => (v(), o("main", ee, [x(e.$slots, "default", {}, void 0, !0)]));
	}
}), [["__scopeId", "data-v-ce48c77a"]]), L = /* @__PURE__ */ function(e) {
	return e.sage_green = "sage_green", e.red = "red", e.orange = "orange", e.purple = "purple", e.blue = "blue", e.grey = "grey", e;
}({}), te = { class: "qq-message__avatar-span" }, ne = {
	key: 1,
	class: "qq-message__text-avatar"
}, re = { class: "qq-message__user-name nocopy qq-text-ellipsis" }, ie = { class: "qq-text-ellipsis" }, ae = {
	key: 2,
	class: "qq-bot-label qq-bot-label--middle qq-bot-label--mini"
}, oe = { class: "message-content__wrapper" }, R = /*#__PURE__*/ P(/* @__PURE__ */ u({
	__name: "QMessageBase",
	props: {
		self: {
			type: Boolean,
			default: !1
		},
		name: {},
		avatar: { default: void 0 },
		tag: { default: void 0 },
		tagColor: { default: void 0 },
		isBot: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = e, n = r(() => t.tagColor ?? L.grey);
		return (t, r) => (v(), o("section", { class: p(["message-container", e.self ? ["message-container--self", "message-container--align-right"] : ""]) }, [
			s("div", te, [e.avatar ? (v(), o("div", {
				key: 0,
				style: m({ backgroundImage: `url(${e.avatar})` }),
				class: "qq-message__avatar"
			}, null, 4)) : (v(), o("div", ne, [s("span", null, T(e.name[0]), 1)]))]),
			s("div", re, [
				s("span", ie, T(e.name), 1),
				e.tag && typeof n.value == "string" ? (v(), o("div", {
					key: 0,
					class: p(["q-tag qq-message__user-label", [`q-tag--${n.value}`]])
				}, T(e.tag), 3)) : e.tag && typeof n.value == "object" ? (v(), o("div", {
					key: 1,
					class: "q-tag qq-message__user-label",
					style: m({
						backgroundColor: n.value.backgroundColor,
						color: n.value.color
					})
				}, T(e.tag), 5)) : a("", !0),
				e.isBot ? (v(), o("label", ae, [...r[0] ||= [s("i", {
					class: "q-svg-icon q-icon",
					style: {
						width: "1em",
						height: "1em"
					}
				}, [s("svg", {
					id: "channle_robot_small_16",
					viewBox: "0 0 16 16",
					fill: "none",
					xmlns: "http://www.w3.org/2000/svg"
				}, [s("path", {
					"fill-rule": "evenodd",
					"clip-rule": "evenodd",
					d: "M8.5 3.29119C8.91311 3.10159 9.2 2.6843 9.2 2.2C9.2 1.53726 8.66274 1 8 1C7.33726 1 6.8 1.53726 6.8 2.2C6.8 2.6843 7.08689 3.10159 7.5 3.29119V4.00015V4.02059C4.42023 4.27466 2 6.85472 2 10V10.5715C2 12.465 3.53502 14 5.42857 14H10.5714C12.465 14 14 12.465 14 10.5715V10C14 6.85472 11.5798 4.27466 8.5 4.02059V4.00015V3.29119ZM13 10.5715V10C13 7.23863 10.7614 5.00005 8 5.00005C5.23858 5.00005 3 7.23863 3 10V10.5715C3 11.9127 4.08731 13 5.42857 13H10.5714C11.9127 13 13 11.9127 13 10.5715ZM5.7002 9.5V7.5H6.7002V9.5H5.7002ZM9.2998 7.5V9.5H10.2998V7.5H9.2998Z",
					fill: "currentColor"
				})])], -1)]])) : a("", !0)
			]),
			s("div", oe, [x(t.$slots, "default", {}, void 0, !0)])
		], 2));
	}
}), [["__scopeId", "data-v-7c3a2d8c"]]), se = { class: "reply-title" }, ce = { class: "reply-info" }, le = { class: "qq-text-ellipsis" }, ue = { class: "reply-content" }, de = {
	key: 0,
	class: "pic"
}, fe = { class: "image nocopy" }, pe = ["alt", "src"], me = {
	key: 1,
	class: "mixed-container qq-text-ellipsis"
}, he = /*#__PURE__*/ P(/* @__PURE__ */ u({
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
		return (t, n) => (v(), o("div", { class: p(["reply-element nocopy", e.self ? ["reply-element--self"] : ""]) }, [s("div", se, [s("div", ce, [s("span", le, T(e.target), 1)])]), s("div", ue, [e.replyImageUrl ? (v(), o("div", de, [s("div", fe, [s("img", {
			class: "image-content",
			style: m({
				"--max-image-width": e.maxImgWidth,
				"--max-image-height": e.maxImgHeight
			}),
			alt: e.replyImageAlt,
			src: e.replyImageUrl
		}, null, 12, pe)])])) : (v(), o("span", me, T(e.replyText), 1))])], 2));
	}
}), [["__scopeId", "data-v-3a432c13"]]), ge = { class: "message-content reply-message__inner" }, z = /*#__PURE__*/ P(/* @__PURE__ */ u({
	__name: "QReply",
	props: {
		self: {
			type: Boolean,
			default: !1
		},
		name: {},
		avatar: { default: void 0 },
		tag: { default: void 0 },
		tagColor: { default: void 0 },
		isBot: {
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
		return (t, n) => (v(), i(R, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: k(() => [s("div", { class: p(["msg-content-container reply-message__container", e.self ? "container--self" : "container--others"]) }, [s("div", ge, [l(he, {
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
			]), s("span", null, [x(t.$slots, "default", {}, void 0, !0)])])], 2)]),
			_: 3
		}, 8, [
			"self",
			"name",
			"avatar",
			"tag",
			"tag-color",
			"is-bot"
		]));
	}
}), [["__scopeId", "data-v-57c4891a"]]), B = /*#__PURE__*/ P(/* @__PURE__ */ u({
	__name: "QText",
	props: {
		self: {
			type: Boolean,
			default: !1
		},
		name: {},
		avatar: { default: void 0 },
		tag: { default: void 0 },
		tagColor: { default: void 0 },
		isBot: {
			type: Boolean,
			default: !1
		},
		maxImgWidth: { default: "230px" },
		maxImgHeight: { default: "250px" }
	},
	setup(e) {
		return (t, n) => (v(), i(R, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: k(() => [s("div", { class: p(["msg-content-container mix-message__container", e.self ? "container--self" : "container--others"]) }, [s("div", {
				class: "message-content mix-message__inner",
				style: m({
					"--max-image-width": e.maxImgWidth,
					"--max-image-height": e.maxImgHeight
				})
			}, [s("span", null, [x(t.$slots, "default", {}, void 0, !0)])], 4)], 2)]),
			_: 3
		}, 8, [
			"self",
			"name",
			"avatar",
			"tag",
			"tag-color",
			"is-bot"
		]));
	}
}), [["__scopeId", "data-v-c26b7d0c"]]), _e = ["href", "download"], ve = { class: "message-content mix-message__inner" }, ye = ["src", "alt"], be = {
	key: 0,
	class: "file-info-mask"
}, xe = {
	key: 0,
	class: "qq-text-ellipsis",
	style: { display: "flex" }
}, Se = { class: "qq-text-ellipsis" }, Ce = { key: 1 }, V = /*#__PURE__*/ P(/* @__PURE__ */ u({
	__name: "QImage",
	props: {
		self: {
			type: Boolean,
			default: !1
		},
		name: {},
		avatar: { default: void 0 },
		tag: { default: void 0 },
		tagColor: { default: void 0 },
		isBot: {
			type: Boolean,
			default: !1
		},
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
		return (t, n) => (v(), i(R, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: k(() => [s("div", { class: p(["msg-content-container mix-message__container mix-message__container--pic", e.self ? "container--self" : "container--others"]) }, [e.isFile && e.canDownload ? (v(), o("a", {
				key: 0,
				class: "file-link",
				href: e.src,
				download: e.fileName
			}, null, 8, _e)) : a("", !0), s("div", ve, [s("div", {
				class: "image pic-element",
				style: m({
					"--max-image-width": e.maxWidth,
					"--max-image-height": e.maxHeight
				})
			}, [s("img", {
				src: e.src,
				alt: e.alt,
				class: "image-content"
			}, null, 8, ye)], 4), e.isFile ? (v(), o("div", be, [e.fileName ? (v(), o("p", xe, [s("span", Se, T(e.fileName), 1)])) : a("", !0), e.fileSize ? (v(), o("p", Ce, T(e.fileSize), 1)) : a("", !0)])) : a("", !0)])], 2)]),
			_: 1
		}, 8, [
			"self",
			"name",
			"avatar",
			"tag",
			"tag-color",
			"is-bot"
		]));
	}
}), [["__scopeId", "data-v-0945e2df"]]), we = { class: "file-message--content nocopy" }, Te = ["href", "download"], Ee = { class: "normal-file file-element" }, De = { class: "file-header" }, Oe = { class: "file-name" }, ke = { class: "qq-text-ellipsis" }, Ae = {
	key: 0,
	class: "file-info"
}, H = /*#__PURE__*/ P(/* @__PURE__ */ u({
	__name: "QFile",
	props: {
		self: {
			type: Boolean,
			default: !1
		},
		name: {},
		avatar: { default: void 0 },
		tag: { default: void 0 },
		tagColor: { default: void 0 },
		isBot: {
			type: Boolean,
			default: !1
		},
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
		return (t, n) => (v(), i(R, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: k(() => [s("div", we, [e.fileSrc && e.canDownload ? (v(), o("a", {
				key: 0,
				class: "file-link",
				href: e.fileSrc,
				download: e.fileName
			}, null, 8, Te)) : a("", !0), s("div", Ee, [s("div", De, [s("p", Oe, [s("span", ke, T(e.fileName), 1)]), e.iconSrc ? (v(), o("div", {
				key: 0,
				class: "file-icon",
				style: m({ backgroundImage: `url(${e.iconSrc})` })
			}, null, 4)) : a("", !0)]), e.fileSize ? (v(), o("div", Ae, [s("span", null, T(e.fileSize), 1)])) : a("", !0)])])]),
			_: 1
		}, 8, [
			"self",
			"name",
			"avatar",
			"tag",
			"tag-color",
			"is-bot"
		]));
	}
}), [["__scopeId", "data-v-8bf4d901"]]), je = {
	key: 0,
	class: "message__timestamp no-copy"
}, Me = { class: "babble" }, Ne = {
	key: 1,
	class: "gray-tip-message no-copy"
}, Pe = { class: "gray-tip-content babble" }, U = /*#__PURE__*/ P(/* @__PURE__ */ u({
	__name: "QTip",
	props: { isTime: {
		type: Boolean,
		default: !1
	} },
	setup(e) {
		return (t, n) => e.isTime ? (v(), o("div", je, [s("span", Me, [x(t.$slots, "default", {}, void 0, !0)])])) : (v(), o("div", Ne, [s("div", Pe, [x(t.$slots, "default", {}, void 0, !0)])]));
	}
}), [["__scopeId", "data-v-e6e407a4"]]);
// node_modules/.pnpm/@vueuse+shared@15.1.0_vue@3.5.46_typescript@5.9.3_/node_modules/@vueuse/shared/dist/index.js
function W(e, t) {
	return d() ? (_(e, t), !0) : !1;
}
var G = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
function K(e, t = 1e3, n = {}) {
	let { immediate: r = !0, immediateCallback: i = !1 } = n, a = null, o = w(!1);
	function s() {
		a &&= (clearInterval(a), null);
	}
	function c() {
		o.value = !1, s();
	}
	function l() {
		let n = E(t);
		n <= 0 || (o.value = !0, i && e(), s(), o.value && (a = setInterval(e, n)));
	}
	return r && G && l(), (f(t) || typeof t == "function") && W(O(t, () => {
		o.value && G && l();
	})), W(c), {
		isActive: C(o),
		pause: c,
		resume: l
	};
}
// src/package/components/base/QVoicePlayIcon.vue?vue&type=script&setup=true&lang.ts
var Fe = {
	id: "play_fill_24",
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg"
}, Ie = /* @__PURE__ */ u({
	name: "QVoicePlayIcon",
	__name: "QVoicePlayIcon",
	setup(e) {
		return (e, t) => (v(), o("svg", Fe, [...t[0] ||= [s("path", {
			d: "M6 20.2428V3.75722C6 2.56846 7.31683 1.85207 8.31488 2.49786L21.0537 10.7406C21.9672 11.3317 21.9672 12.6683 21.0537 13.2594L8.31488 21.5021C7.31683 22.1479 6 21.4315 6 20.2428Z",
			fill: "currentColor"
		}, null, -1)]]));
	}
}), Le = {
	id: "pause_24",
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg"
}, Re = /* @__PURE__ */ u({
	name: "QVoicePauseIcon",
	__name: "QVoicePauseIcon",
	setup(e) {
		return (e, t) => (v(), o("svg", Le, [...t[0] ||= [s("path", {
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
}), ze = { class: "ptt-message__inner" }, Be = { class: "ptt-element__top-area" }, Ve = { class: "ptt-element__button" }, He = {
	class: "q-svg-icon q-icon",
	style: {
		width: "10px",
		height: "10px"
	}
}, Ue = { class: "ptt-element__duration" }, We = { class: "ptt-element__bottom-area" }, Ge = { class: "ptt-element__bottom-area-text" }, q = /*#__PURE__*/ P(/* @__PURE__ */ u({
	__name: "QVoiceBase",
	props: {
		self: {
			type: Boolean,
			default: !1
		},
		name: {},
		avatar: { default: void 0 },
		tag: { default: void 0 },
		tagColor: { default: void 0 },
		isBot: {
			type: Boolean,
			default: !1
		},
		src: {},
		text: { default: "[呃，什么都没有听到]" },
		play: {},
		playPaused: { type: Boolean },
		formatedDuration: {}
	},
	setup(e) {
		let t = y(!1);
		return (n, r) => (v(), i(R, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: k(() => [s("div", {
				class: p(["msg-content-container mix-message__container ptt-message nocopy", e.self ? "container--self" : "container--others"]),
				onContextmenu: r[2] ||= j((e) => t.value = !t.value, ["prevent", "stop"])
			}, [s("div", ze, [s("div", {
				class: "ptt-element",
				onClick: r[0] ||= (...t) => e.play && e.play(...t)
			}, [s("div", Be, [
				s("div", Ve, [s("i", He, [(v(), i(S(e.playPaused ? Ie : Re)))])]),
				x(n.$slots, "default", {}, void 0, !0),
				s("div", Ue, [s("span", null, T(e.formatedDuration), 1)])
			])]), A(s("div", We, [s("div", Ge, [c(T(e.text) + " ", 1), s("div", {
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
			})])], -1)]])])], 512), [[D, t.value]])])], 34)]),
			_: 3
		}, 8, [
			"self",
			"name",
			"avatar",
			"tag",
			"tag-color",
			"is-bot"
		]));
	}
}), [["__scopeId", "data-v-467a0efc"]]), J = /* @__PURE__ */ u({
	__name: "QVoice",
	props: {
		self: {
			type: Boolean,
			default: !1
		},
		name: {},
		avatar: { default: void 0 },
		tag: { default: void 0 },
		tagColor: { default: void 0 },
		isBot: {
			type: Boolean,
			default: !1
		},
		src: {},
		text: { default: "[呃，什么都没有听到]" },
		volume: { default: 1 }
	},
	setup(e) {
		let n = e, r = y(), c = y(0), l = y(""), u = y([]), d = y(!0), f = y(!0), p, _, x, S;
		function C(e) {
			return Math.max(4, Math.min(30, Math.floor(e / 1.2)));
		}
		function w(e) {
			return e >= 0 ? 1 : e <= -80 ? .2 : (e - -80) / 80 * .8 + .2;
		}
		function T(e) {
			let t = Math.floor(e), n = Math.floor(t / 60), r = t % 60;
			return n > 0 ? `${n}'${r}"` : `${r}"`;
		}
		function E() {
			x?.pause(), x = void 0, p && D && (D.onended = null, D.stop()), D = void 0, d.value = !0, f.value = !0, c.value = 0, r.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)"), r.value?.querySelectorAll(".ptt-element__progress-item").forEach((e) => e.style.removeProperty("--process-item-color"));
		}
		let D, A = 0;
		async function j(e) {
			let t = ++A, r = p;
			p = void 0, S = void 0, _ = void 0;
			try {
				r && await r.close();
				let i = window.AudioContext ?? window.webkitAudioContext;
				if (!i) throw Error("AudioContext is not supported by this browser");
				let a = new i(), o = a.createGain();
				if (o.gain.value = Math.max(0, Math.min(1, n.volume)), o.connect(a.destination), t !== A) {
					await a.close();
					return;
				}
				p = a, S = o;
				let s = await fetch(e);
				if (!s.ok) throw Error(`Failed to load audio (${s.status} ${s.statusText})`);
				let c = await s.arrayBuffer(), d = await a.decodeAudioData(c);
				if (t !== A) return;
				_ = d;
				let f = _.getChannelData(0), m = C(_.duration), h = Array.from({ length: m }, (e, t) => {
					let n = Math.floor(t * f.length / m), r = Math.floor((t + 1) * f.length / m), i = f.subarray(n, r);
					if (i.length === 0) return 0;
					let a = Math.sqrt(i.reduce((e, t) => e + t ** 2, 0) / i.length);
					return 20 * Math.log10(Math.max(a, 1e-10));
				});
				l.value = T(_.duration), u.value = h.map(w);
			} catch (e) {
				if (t !== A) return;
				console.error("Error loading audio file:", e), _ = void 0, l.value = "Error", u.value = [];
			}
		}
		function M() {
			if (p !== void 0 && _ !== void 0 && r.value !== void 0 && S !== void 0) {
				if (d.value) {
					let e = p.createBufferSource();
					e.buffer = _, e.connect(S), e.onended = () => {
						D === e && (D = void 0, d.value = !0, f.value = !0, x?.pause(), x = void 0, c.value = 0, r.value?.querySelectorAll(".ptt-element__progress-item").forEach((e) => e.style.removeProperty("--process-item-color")), r.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)"));
					}, D = e, p.resume(), e.start(), d.value = !1, f.value = !1, r.value.style.setProperty("--process-item-color", "var(--qq-text-secondary-01)"), x = new N([...r.value.children], _.duration), x.start();
				} else p.state === "running" ? (p.suspend(), x?.pause(), f.value = !0) : p.state === "suspended" && (p.resume(), x?.resume(), f.value = !1);
			}
		}
		class N {
			progressItems;
			duration;
			pauseFn = void 0;
			resumeFn = void 0;
			constructor(e, t) {
				this.progressItems = e, this.duration = t;
			}
			start() {
				let e = 0, { pause: t, resume: n } = K(() => {
					d.value ? (t(), e = 0, this.progressItems.forEach((e) => e.style.removeProperty("--process-item-color")), r.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)")) : (this.progressItems[e]?.style.setProperty("--process-item-color", "var(--qq-text_primary)"), e = Math.min(e + 1, this.progressItems.length - 1));
				}, Math.max(16, this.duration / this.progressItems.length * 1e3), { immediate: !0 }), { pause: i, resume: a } = K(() => {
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
		return g(async () => {
			await j(n.src);
		}), h(() => {
			A++, E(), p !== void 0 && p.close();
		}), O(() => n.src, (e) => {
			E(), l.value = "", u.value = [], j(e);
		}), O(() => n.volume, (e) => {
			S !== void 0 && (S.gain.value = Math.max(0, Math.min(1, e)));
		}), (n, p) => (v(), i(q, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot,
			src: e.src,
			play: M,
			"play-paused": f.value,
			"formated-duration": l.value,
			text: e.text
		}, {
			default: k(() => [s("div", {
				ref_key: "progressItemsRef",
				ref: r,
				class: "ptt-element__progress",
				style: { "--process-item-color": "var(--qq-text_primary)" }
			}, [d.value ? a("", !0) : (v(), o("div", {
				key: 0,
				class: "ptt-element__progress-tag",
				style: m({ left: `calc(${c.value}% - 1px)` })
			}, null, 4)), (v(!0), o(t, null, b(u.value, (e, t) => (v(), o("div", {
				key: t,
				class: "ptt-element__progress-item",
				style: m({ height: `${e * 100}%` })
			}, null, 4))), 128))], 512)]),
			_: 1
		}, 8, [
			"self",
			"name",
			"avatar",
			"tag",
			"tag-color",
			"is-bot",
			"src",
			"play-paused",
			"formated-duration",
			"text"
		]));
	}
}), Ke = ["src"], Y = /* @__PURE__ */ u({
	__name: "QVoiceLegacy",
	props: {
		self: {
			type: Boolean,
			default: !1
		},
		name: {},
		avatar: { default: void 0 },
		tag: { default: void 0 },
		tagColor: { default: void 0 },
		isBot: {
			type: Boolean,
			default: !1
		},
		src: {},
		text: { default: "[呃，什么都没有听到]" },
		volume: { default: 1 }
	},
	setup(e) {
		let n = e, r = y(), c = y(), l = y(0), u = y(0), d = y(""), f = y([]), p = y(!0), h = y(!0), g;
		function _(e) {
			let t = Math.max(5, Math.min(25, Math.floor(e / 1.2)));
			return Array.from({ length: t }, () => x(30, 60));
		}
		function x(e, t) {
			return Math.floor(Math.random() * (t - e + 1)) + e;
		}
		function S(e) {
			let t = Math.floor(e), n = Math.floor(t / 60), r = t % 60;
			return n > 0 ? `${n}'${r}"` : `${r}"`;
		}
		async function C() {
			r.value && (r.value.volume = Math.max(0, Math.min(1, n.volume)), u.value = Number.isFinite(r.value.duration) ? r.value.duration : 0, d.value = S(u.value), f.value = _(u.value));
		}
		function w() {
			r.value?.play().catch((e) => {
				console.error("Error playing audio file:", e), D();
			});
		}
		function T() {
			r.value && c.value && (h.value = !h.value, p.value ? (p.value = !1, h.value = !1, c.value.style.setProperty("--process-item-color", "var(--qq-text-secondary-01)"), g = new E([...c.value.children]), g.start(), w()) : r.value.paused ? (g?.resume(), h.value = !1, w()) : (r.value.pause(), g?.pause(), h.value = !0));
		}
		class E {
			progressItems;
			pauseFn = void 0;
			resumeFn = void 0;
			constructor(e) {
				this.progressItems = e;
			}
			start() {
				let e = 0, { pause: t, resume: n } = K(() => {
					p.value ? (t(), e = 0, this.progressItems.forEach((e) => e.style.removeProperty("--process-item-color")), c.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)")) : (this.progressItems[e]?.style.setProperty("--process-item-color", "var(--qq-text_primary)"), e = Math.min(e + 1, this.progressItems.length - 1));
				}, Math.max(16, u.value / this.progressItems.length * 1e3), { immediate: !0 }), { pause: r, resume: i } = K(() => {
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
		function D() {
			p.value = !0, h.value = !0, l.value = 0, g?.pause(), g = void 0, c.value?.querySelectorAll(".ptt-element__progress-item").forEach((e) => e.style.removeProperty("--process-item-color")), c.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)");
		}
		return O(() => n.volume, (e) => {
			r.value !== void 0 && (r.value.volume = Math.max(0, Math.min(1, e)));
		}, { immediate: !0 }), O(() => n.src, () => {
			r.value?.pause(), D(), d.value = "", f.value = [];
		}), (n, u) => (v(), i(q, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot,
			src: e.src,
			play: T,
			"play-paused": h.value,
			"formated-duration": d.value,
			text: e.text
		}, {
			default: k(() => [s("audio", {
				ref_key: "audio",
				ref: r,
				src: e.src,
				onEnded: D,
				onLoadedmetadata: C
			}, null, 40, Ke), s("div", {
				ref_key: "progressItemsRef",
				ref: c,
				class: "ptt-element__progress",
				style: { "--process-item-color": "var(--qq-text_primary)" }
			}, [p.value ? a("", !0) : (v(), o("div", {
				key: 0,
				class: "ptt-element__progress-tag",
				style: m({ left: `calc(${l.value}% - 1px)` })
			}, null, 4)), (v(!0), o(t, null, b(f.value, (e, t) => (v(), o("div", {
				key: t,
				class: "ptt-element__progress-item",
				style: m({ height: `${e}%` })
			}, null, 4))), 128))], 512)]),
			_: 1
		}, 8, [
			"self",
			"name",
			"avatar",
			"tag",
			"tag-color",
			"is-bot",
			"src",
			"play-paused",
			"formated-duration",
			"text"
		]));
	}
}), qe = ["aria-expanded"], Je = { class: "fwd-title qq-text-ellipsis" }, Ye = { class: "count" }, Xe = ["aria-label"], Ze = { class: "forward-header" }, Qe = { class: "qq-text-ellipsis" }, $e = {
	key: 0,
	class: "forward-body"
}, X = /*#__PURE__*/ P(/* @__PURE__ */ u({
	__name: "QForward",
	props: {
		self: {
			type: Boolean,
			default: !1
		},
		name: {},
		avatar: { default: void 0 },
		tag: { default: void 0 },
		tagColor: { default: void 0 },
		isBot: {
			type: Boolean,
			default: !1
		},
		title: { default: "群聊的聊天记录" },
		contents: { default: () => [] }
	},
	setup(r) {
		let l = y(null), u = y(!1);
		function d(r) {
			return r.reduce((r, i) => i.type === e || i.type === n && !String(i.children).trim() ? r : r + (i.type === t ? d(i.children) : 1), 0);
		}
		function f() {
			u.value = !0, l.value?.showModal();
		}
		function p(e) {
			let t = l.value;
			if (!t || e.target !== t) return;
			let { left: n, right: r, top: i, bottom: a } = t.getBoundingClientRect();
			(e.clientX < n || e.clientX > r || e.clientY < i || e.clientY > a) && t.close();
		}
		return (e, n) => (v(), i(R, {
			self: r.self,
			name: r.name,
			avatar: r.avatar,
			tag: r.tag,
			"tag-color": r.tagColor,
			"is-bot": r.isBot
		}, {
			default: k(() => [s("button", {
				type: "button",
				class: "forward-msg nocopy",
				"aria-haspopup": "dialog",
				"aria-expanded": u.value,
				onClick: j(f, ["stop"])
			}, [
				s("span", Je, T(r.title), 1),
				(v(!0), o(t, null, b(r.contents, (e, t) => (v(), o("span", {
					key: t,
					class: "fwd-content qq-text-ellipsis"
				}, T(e), 1))), 128)),
				s("span", Ye, " 查看" + T(e.$slots.default ? d(e.$slots.default()) : r.contents.length) + "条转发消息 ", 1)
			], 8, qe), s("dialog", {
				ref_key: "forwardDialog",
				ref: l,
				class: "forward-dialog",
				"aria-label": r.title,
				onClick: j(p, ["stop"]),
				onCancel: n[1] ||= j(() => {}, ["stop"]),
				onClose: n[2] ||= j((e) => u.value = !1, ["stop"])
			}, [s("header", Ze, [s("h2", Qe, T(r.title), 1), s("button", {
				type: "button",
				class: "forward-close",
				"aria-label": "关闭聊天记录",
				autofocus: "",
				onClick: n[0] ||= j((e) => l.value?.close(), ["stop"])
			}, " × ")]), u.value ? (v(), o("div", $e, [x(e.$slots, "default", {}, () => [(v(!0), o(t, null, b(r.contents, (e, t) => (v(), i(B, {
				key: t,
				name: r.name
			}, {
				default: k(() => [c(T(e), 1)]),
				_: 2
			}, 1032, ["name"]))), 128))], !0)])) : a("", !0)], 40, Xe)]),
			_: 3
		}, 8, [
			"self",
			"name",
			"avatar",
			"tag",
			"tag-color",
			"is-bot"
		]));
	}
}), [["__scopeId", "data-v-297c4569"]]), et = ["src"], tt = ["src"], nt = {
	key: 1,
	class: "q-video-poster-placeholder"
}, rt = {
	key: 2,
	class: "q-video-info-bar"
}, it = {
	key: 0,
	class: "q-video-duration"
}, at = {
	key: 1,
	class: "q-video-size"
}, Z = /*#__PURE__*/ P(/* @__PURE__ */ u({
	__name: "QVideo",
	props: {
		self: {
			type: Boolean,
			default: !1
		},
		name: {},
		avatar: { default: void 0 },
		tag: { default: void 0 },
		tagColor: { default: void 0 },
		isBot: {
			type: Boolean,
			default: !1
		},
		src: { default: void 0 },
		poster: { default: void 0 },
		duration: { default: void 0 },
		fileSize: { default: void 0 },
		maxWidth: { default: "260px" },
		maxHeight: { default: "320px" }
	},
	emits: ["play", "click"],
	setup(e, { emit: t }) {
		let n = e, r = t, c = y(!1);
		function l(e) {
			if (e === void 0) return "";
			if (typeof e == "string") return e;
			let t = Math.floor(e), n = Math.floor(t / 60), r = t % 60;
			return String(n) + ":" + String(r).padStart(2, "0");
		}
		function u(e) {
			r("click", e), n.src && (c.value = !0, r("play"));
		}
		return (t, n) => (v(), i(R, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: k(() => [s("div", { class: p(["msg-content-container mix-message__container mix-message__container--pic q-video-wrap nocopy", e.self ? "container--self" : "container--others"]) }, [s("div", {
				class: "q-video-container",
				style: m({
					"--video-max-width": e.maxWidth,
					"--video-max-height": e.maxHeight
				})
			}, [c.value && e.src ? (v(), o("video", {
				key: 0,
				src: e.src,
				class: "q-video-player",
				controls: "",
				autoplay: ""
			}, null, 8, et)) : (v(), o("div", {
				key: 1,
				class: "q-video-preview",
				onClick: u
			}, [
				e.poster ? (v(), o("img", {
					key: 0,
					src: e.poster,
					class: "q-video-poster",
					alt: "video poster",
					loading: "lazy"
				}, null, 8, tt)) : (v(), o("div", nt)),
				n[0] ||= s("div", {
					class: "q-video-play-btn",
					title: "播放视频"
				}, [s("svg", {
					viewBox: "0 0 24 24",
					fill: "currentColor",
					class: "q-video-play-icon"
				}, [s("path", { d: "M8 5v14l11-7z" })])], -1),
				e.duration || e.fileSize ? (v(), o("div", rt, [e.duration ? (v(), o("span", it, T(l(e.duration)), 1)) : a("", !0), e.fileSize ? (v(), o("span", at, T(e.fileSize), 1)) : a("", !0)])) : a("", !0)
			]))], 4)], 2)]),
			_: 1
		}, 8, [
			"self",
			"name",
			"avatar",
			"tag",
			"tag-color",
			"is-bot"
		]));
	}
}), [["__scopeId", "data-v-2d802078"]]), ot = { class: "q-redpacket__type" }, st = { class: "q-redpacket__title qq-text-ellipsis" }, ct = { class: "q-redpacket__open" }, Q = /*#__PURE__*/ P(/* @__PURE__ */ u({
	__name: "QRedPacket",
	props: {
		self: {
			type: Boolean,
			default: !1
		},
		name: {},
		avatar: {},
		tag: {},
		tagColor: {},
		isBot: {
			type: Boolean,
			default: !1
		},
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
		return (t, a) => (v(), i(R, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: k(() => [s("button", {
				class: p(["q-redpacket nocopy", [`q-redpacket--${e.variant}`, { "is-opened": e.opened }]]),
				type: "button",
				onClick: a[0] ||= (e) => n("click", e)
			}, [
				a[1] ||= s("span", {
					class: "q-redpacket__pattern",
					"aria-hidden": "true"
				}, null, -1),
				s("span", ot, T(r[e.variant]), 1),
				s("span", st, T(e.opened ? "红包已领取" : e.title), 1),
				s("span", ct, T(e.opened ? "已" : "開"), 1)
			], 2)]),
			_: 1
		}, 8, [
			"self",
			"name",
			"avatar",
			"tag",
			"tag-color",
			"is-bot"
		]));
	}
}), [["__scopeId", "data-v-cb26d050"]]), lt = {
	key: 0,
	class: "q-card__banner"
}, ut = ["src"], dt = { class: "q-card__body" }, ft = { class: "q-card__text-group" }, pt = ["title"], mt = ["title"], ht = {
	key: 0,
	class: "q-card__thumb"
}, gt = ["src"], _t = { class: "q-card__footer" }, vt = { class: "q-card__source" }, yt = ["src"], bt = {
	key: 1,
	viewBox: "0 0 16 16",
	fill: "currentColor",
	class: "q-card__source-icon q-card__source-icon--svg"
}, xt = { class: "q-card__source-text" }, $ = /*#__PURE__*/ P(/* @__PURE__ */ u({
	__name: "QCard",
	props: {
		self: {
			type: Boolean,
			default: !1
		},
		name: {},
		avatar: { default: void 0 },
		tag: { default: void 0 },
		tagColor: { default: void 0 },
		isBot: {
			type: Boolean,
			default: !1
		},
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
		return (t, n) => (v(), i(R, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: k(() => [s("div", {
				class: p(["q-card nocopy", [`q-card--${e.layout}`]]),
				onClick: c
			}, [
				e.layout === "vertical" && (e.cover || e.icon) ? (v(), o("div", lt, [s("img", {
					src: e.cover || e.icon,
					alt: "card banner",
					loading: "lazy"
				}, null, 8, ut)])) : a("", !0),
				s("div", dt, [s("div", ft, [s("div", {
					class: "q-card__title",
					title: e.title
				}, T(e.title), 9, pt), e.desc ? (v(), o("div", {
					key: 0,
					class: "q-card__desc",
					title: e.desc
				}, T(e.desc), 9, mt)) : a("", !0)]), e.layout === "horizontal" && (e.icon || e.cover) ? (v(), o("div", ht, [s("img", {
					src: e.icon || e.cover,
					alt: "card icon",
					loading: "lazy"
				}, null, 8, gt)])) : a("", !0)]),
				s("div", _t, [s("div", vt, [e.sourceIcon ? (v(), o("img", {
					key: 0,
					src: e.sourceIcon,
					class: "q-card__source-icon",
					alt: ""
				}, null, 8, yt)) : (v(), o("svg", bt, [...n[0] ||= [s("path", { d: "M8 1a7 7 0 100 14A7 7 0 008 1zm0 1.2a5.79 5.79 0 014.28 1.9L9.67 6.72A3.8 3.8 0 008 6.5c-.56 0-1.1.1-1.6.3L4.85 4.35A5.8 5.8 0 018 2.2zm-4.7 3.3l1.7 1.7a3.8 3.8 0 00-.7 2.3c0 .54.1 1.05.3 1.53L2.6 12.3A5.8 5.8 0 013.3 5.5zm4.7 9.3a5.8 5.8 0 01-3.6-1.25l1.6-1.6a3.8 3.8 0 002 .55c.67 0 1.3-.17 1.84-.46l1.67 1.67A5.8 5.8 0 018 14.8zm4.7-3.5l-1.7-1.7c.2-.5.3-1.03.3-1.6 0-.6-.12-1.15-.34-1.66l1.68-1.68A5.8 5.8 0 0112.7 11.3z" }, null, -1)]])), s("span", xt, T(e.source), 1)])])
			], 2)]),
			_: 1
		}, 8, [
			"self",
			"name",
			"avatar",
			"tag",
			"tag-color",
			"is-bot"
		]));
	}
}), [["__scopeId", "data-v-26783e97"]]), St = {
	QReply: z,
	QText: B,
	QImage: V,
	QFile: H,
	QTip: U,
	QVoice: J,
	QVoiceLegacy: Y,
	QForward: X,
	QVideo: Z,
	QRedPacket: Q,
	QCard: $,
	QMessageBase: R,
	QHeader: F,
	QMain: I
}, Ct = { install(e) {
	for (let [t, n] of Object.entries(St)) e.component(t, n);
	e.component("QMessageItem", R);
} };
export { Ct as FakeQQUI, $ as QCard, H as QFile, X as QForward, F as QHeader, V as QImage, I as QMain, R as QMessageBase, Q as QRedPacket, z as QReply, L as QTagColors, B as QText, U as QTip, Z as QVideo, J as QVoice, Y as QVoiceLegacy };

//# sourceMappingURL=fake-qq-ui.js.map