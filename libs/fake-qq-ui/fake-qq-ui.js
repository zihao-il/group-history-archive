import { Fragment as e, computed as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createTextVNode as o, createVNode as s, defineComponent as c, getCurrentScope as l, isRef as u, normalizeClass as d, normalizeStyle as f, onBeforeUnmount as p, onMounted as m, onScopeDispose as h, openBlock as g, ref as _, renderList as v, renderSlot as y, resolveDynamicComponent as b, shallowReadonly as x, shallowRef as S, toDisplayString as C, toValue as w, vShow as T, watch as E, withCtx as D, withDirectives as O, withModifiers as k } from "vue";
// src/package/components/QHeader.vue?vue&type=script&setup=true&lang.ts
var A = { class: "qq-header__title" }, j = /*@__PURE__*/ c({
	__name: "QHeader",
	props: { height: { default: 45 } },
	setup(e) {
		return (t, n) => (g(), i("header", {
			class: "qq-header",
			style: f({ "--qq-header-height": e.height + "px" })
		}, [n[0] ||= a("div", { class: "qq-header__btn-bar" }, [
			a("span", { class: "qq-header__btn red" }),
			a("span", { class: "qq-header__btn yellow" }),
			a("span", { class: "qq-header__btn green" })
		], -1), a("div", A, [y(t.$slots, "default", {}, void 0, !0)])], 4));
	}
}), M = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, N = /*#__PURE__*/ M(j, [["__scopeId", "data-v-014fb637"]]), ee = { class: "qq_container" }, P = /*#__PURE__*/ M(/* @__PURE__ */ c({
	name: "QMain",
	__name: "QMain",
	setup(e) {
		return (e, t) => (g(), i("main", ee, [y(e.$slots, "default", {}, void 0, !0)]));
	}
}), [["__scopeId", "data-v-ce48c77a"]]), F = /* @__PURE__ */ function(e) {
	return e.sage_green = "sage_green", e.red = "red", e.orange = "orange", e.purple = "purple", e.blue = "blue", e.grey = "grey", e;
}({}), I = { class: "qq-message__avatar-span" }, te = {
	key: 1,
	class: "qq-message__text-avatar"
}, ne = { class: "qq-message__user-name nocopy qq-text-ellipsis" }, re = { class: "qq-text-ellipsis" }, ie = {
	key: 2,
	class: "qq-bot-label qq-bot-label--middle qq-bot-label--mini"
}, ae = { class: "message-content__wrapper" }, L = /*#__PURE__*/ M(/* @__PURE__ */ c({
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
		let n = e, o = t(() => n.tagColor ?? F.grey);
		return (t, n) => (g(), i("section", { class: d(["message-container", e.self ? ["message-container--self", "message-container--align-right"] : ""]) }, [
			a("div", I, [e.avatar ? (g(), i("div", {
				key: 0,
				style: f({ backgroundImage: `url(${e.avatar})` }),
				class: "qq-message__avatar"
			}, null, 4)) : (g(), i("div", te, [a("span", null, C(e.name[0]), 1)]))]),
			a("div", ne, [
				a("span", re, C(e.name), 1),
				e.tag && typeof o.value == "string" ? (g(), i("div", {
					key: 0,
					class: d(["q-tag qq-message__user-label", [`q-tag--${o.value}`]])
				}, C(e.tag), 3)) : e.tag && typeof o.value == "object" ? (g(), i("div", {
					key: 1,
					class: "q-tag qq-message__user-label",
					style: f({
						backgroundColor: o.value.backgroundColor,
						color: o.value.color
					})
				}, C(e.tag), 5)) : r("", !0),
				e.isBot ? (g(), i("label", ie, [...n[0] ||= [a("i", {
					class: "q-svg-icon q-icon",
					style: {
						width: "1em",
						height: "1em"
					}
				}, [a("svg", {
					id: "channle_robot_small_16",
					viewBox: "0 0 16 16",
					fill: "none",
					xmlns: "http://www.w3.org/2000/svg"
				}, [a("path", {
					"fill-rule": "evenodd",
					"clip-rule": "evenodd",
					d: "M8.5 3.29119C8.91311 3.10159 9.2 2.6843 9.2 2.2C9.2 1.53726 8.66274 1 8 1C7.33726 1 6.8 1.53726 6.8 2.2C6.8 2.6843 7.08689 3.10159 7.5 3.29119V4.00015V4.02059C4.42023 4.27466 2 6.85472 2 10V10.5715C2 12.465 3.53502 14 5.42857 14H10.5714C12.465 14 14 12.465 14 10.5715V10C14 6.85472 11.5798 4.27466 8.5 4.02059V4.00015V3.29119ZM13 10.5715V10C13 7.23863 10.7614 5.00005 8 5.00005C5.23858 5.00005 3 7.23863 3 10V10.5715C3 11.9127 4.08731 13 5.42857 13H10.5714C11.9127 13 13 11.9127 13 10.5715ZM5.7002 9.5V7.5H6.7002V9.5H5.7002ZM9.2998 7.5V9.5H10.2998V7.5H9.2998Z",
					fill: "currentColor"
				})])], -1)]])) : r("", !0)
			]),
			a("div", ae, [y(t.$slots, "default", {}, void 0, !0)])
		], 2));
	}
}), [["__scopeId", "data-v-04f66d03"]]), oe = { class: "reply-title" }, se = { class: "reply-info" }, ce = { class: "qq-text-ellipsis" }, le = { class: "reply-content" }, ue = {
	key: 0,
	class: "pic"
}, de = { class: "image nocopy" }, fe = ["alt", "src"], pe = {
	key: 1,
	class: "mixed-container qq-text-ellipsis"
}, me = /*#__PURE__*/ M(/* @__PURE__ */ c({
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
		return (t, n) => (g(), i("div", { class: d(["reply-element nocopy", e.self ? ["reply-element--self"] : ""]) }, [a("div", oe, [a("div", se, [a("span", ce, C(e.target), 1)])]), a("div", le, [e.replyImageUrl ? (g(), i("div", ue, [a("div", de, [a("img", {
			class: "image-content",
			style: f({
				"--max-image-width": e.maxImgWidth,
				"--max-image-height": e.maxImgHeight
			}),
			alt: e.replyImageAlt,
			src: e.replyImageUrl
		}, null, 12, fe)])])) : (g(), i("span", pe, C(e.replyText), 1))])], 2));
	}
}), [["__scopeId", "data-v-3a432c13"]]), he = { class: "message-content reply-message__inner" }, R = /*#__PURE__*/ M(/* @__PURE__ */ c({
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
		return (t, r) => (g(), n(L, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: D(() => [a("div", { class: d(["msg-content-container reply-message__container", e.self ? "container--self" : "container--others"]) }, [a("div", he, [s(me, {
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
			]), a("span", null, [y(t.$slots, "default", {}, void 0, !0)])])], 2)]),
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
}), [["__scopeId", "data-v-57c4891a"]]), z = /*#__PURE__*/ M(/* @__PURE__ */ c({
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
		return (t, r) => (g(), n(L, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: D(() => [a("div", { class: d(["msg-content-container mix-message__container", e.self ? "container--self" : "container--others"]) }, [a("div", {
				class: "message-content mix-message__inner",
				style: f({
					"--max-image-width": e.maxImgWidth,
					"--max-image-height": e.maxImgHeight
				})
			}, [a("span", null, [y(t.$slots, "default", {}, void 0, !0)])], 4)], 2)]),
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
}), [["__scopeId", "data-v-c26b7d0c"]]), ge = ["href", "download"], _e = { class: "message-content mix-message__inner" }, ve = ["src", "alt"], ye = {
	key: 0,
	class: "file-info-mask"
}, be = {
	key: 0,
	class: "qq-text-ellipsis",
	style: { display: "flex" }
}, xe = { class: "qq-text-ellipsis" }, Se = { key: 1 }, B = /*#__PURE__*/ M(/* @__PURE__ */ c({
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
		return (t, o) => (g(), n(L, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: D(() => [a("div", { class: d(["msg-content-container mix-message__container mix-message__container--pic", e.self ? "container--self" : "container--others"]) }, [e.isFile && e.canDownload ? (g(), i("a", {
				key: 0,
				class: "file-link",
				href: e.src,
				download: e.fileName
			}, null, 8, ge)) : r("", !0), a("div", _e, [a("div", {
				class: "image pic-element",
				style: f({
					"--max-image-width": e.maxWidth,
					"--max-image-height": e.maxHeight
				})
			}, [a("img", {
				src: e.src,
				alt: e.alt,
				class: "image-content"
			}, null, 8, ve)], 4), e.isFile ? (g(), i("div", ye, [e.fileName ? (g(), i("p", be, [a("span", xe, C(e.fileName), 1)])) : r("", !0), e.fileSize ? (g(), i("p", Se, C(e.fileSize), 1)) : r("", !0)])) : r("", !0)])], 2)]),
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
}), [["__scopeId", "data-v-0945e2df"]]), Ce = { class: "file-message--content nocopy" }, we = ["href", "download"], Te = { class: "normal-file file-element" }, Ee = { class: "file-header" }, De = { class: "file-name" }, Oe = { class: "qq-text-ellipsis" }, ke = {
	key: 0,
	class: "file-info"
}, V = /*#__PURE__*/ M(/* @__PURE__ */ c({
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
		return (t, o) => (g(), n(L, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: D(() => [a("div", Ce, [e.fileSrc && e.canDownload ? (g(), i("a", {
				key: 0,
				class: "file-link",
				href: e.fileSrc,
				download: e.fileName
			}, null, 8, we)) : r("", !0), a("div", Te, [a("div", Ee, [a("p", De, [a("span", Oe, C(e.fileName), 1)]), e.iconSrc ? (g(), i("div", {
				key: 0,
				class: "file-icon",
				style: f({ backgroundImage: `url(${e.iconSrc})` })
			}, null, 4)) : r("", !0)]), e.fileSize ? (g(), i("div", ke, [a("span", null, C(e.fileSize), 1)])) : r("", !0)])])]),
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
}), [["__scopeId", "data-v-8bf4d901"]]), Ae = {
	key: 0,
	class: "message__timestamp no-copy"
}, je = { class: "babble" }, Me = {
	key: 1,
	class: "gray-tip-message no-copy"
}, Ne = { class: "gray-tip-content babble" }, H = /*#__PURE__*/ M(/* @__PURE__ */ c({
	__name: "QTip",
	props: { isTime: {
		type: Boolean,
		default: !1
	} },
	setup(e) {
		return (t, n) => e.isTime ? (g(), i("div", Ae, [a("span", je, [y(t.$slots, "default", {}, void 0, !0)])])) : (g(), i("div", Me, [a("div", Ne, [y(t.$slots, "default", {}, void 0, !0)])]));
	}
}), [["__scopeId", "data-v-e6e407a4"]]);
// node_modules/.pnpm/@vueuse+shared@15.0.0_vue@3.5.46_typescript@5.9.3_/node_modules/@vueuse/shared/dist/index.js
function U(e, t) {
	return l() ? (h(e, t), !0) : !1;
}
var W = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
function G(e, t = 1e3, n = {}) {
	let { immediate: r = !0, immediateCallback: i = !1 } = n, a = null, o = S(!1);
	function s() {
		a &&= (clearInterval(a), null);
	}
	function c() {
		o.value = !1, s();
	}
	function l() {
		let n = w(t);
		n <= 0 || (o.value = !0, i && e(), s(), o.value && (a = setInterval(e, n)));
	}
	return r && W && l(), (u(t) || typeof t == "function") && U(E(t, () => {
		o.value && W && l();
	})), U(c), {
		isActive: x(o),
		pause: c,
		resume: l
	};
}
// src/package/components/base/QVoicePlayIcon.vue?vue&type=script&setup=true&lang.ts
var Pe = {
	id: "play_fill_24",
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg"
}, Fe = /* @__PURE__ */ c({
	name: "QVoicePlayIcon",
	__name: "QVoicePlayIcon",
	setup(e) {
		return (e, t) => (g(), i("svg", Pe, [...t[0] ||= [a("path", {
			d: "M6 20.2428V3.75722C6 2.56846 7.31683 1.85207 8.31488 2.49786L21.0537 10.7406C21.9672 11.3317 21.9672 12.6683 21.0537 13.2594L8.31488 21.5021C7.31683 22.1479 6 21.4315 6 20.2428Z",
			fill: "currentColor"
		}, null, -1)]]));
	}
}), Ie = {
	id: "pause_24",
	viewBox: "0 0 24 24",
	fill: "none",
	xmlns: "http://www.w3.org/2000/svg"
}, Le = /* @__PURE__ */ c({
	name: "QVoicePauseIcon",
	__name: "QVoicePauseIcon",
	setup(e) {
		return (e, t) => (g(), i("svg", Ie, [...t[0] ||= [a("path", {
			"fill-rule": "evenodd",
			"clip-rule": "evenodd",
			d: "M17 4C17.5523 4 18 4.44771 18 5L18 19C18 19.5523 17.5523 20 17 20L15 20C14.4477 20 14 19.5523 14 19L14 5C14 4.44771 14.4477 4 15 4L17 4Z",
			fill: "currentColor"
		}, null, -1), a("path", {
			"fill-rule": "evenodd",
			"clip-rule": "evenodd",
			d: "M9 4C9.55229 4 10 4.44771 10 5L10 19C10 19.5523 9.55228 20 9 20L7 20C6.44772 20 6 19.5523 6 19L6 5C6 4.44771 6.44772 4 7 4L9 4Z",
			fill: "currentColor"
		}, null, -1)]]));
	}
}), Re = { class: "ptt-message__inner" }, ze = { class: "ptt-element__top-area" }, Be = { class: "ptt-element__button" }, Ve = {
	class: "q-svg-icon q-icon",
	style: {
		width: "10px",
		height: "10px"
	}
}, He = { class: "ptt-element__duration" }, Ue = { class: "ptt-element__bottom-area" }, We = { class: "ptt-element__bottom-area-text" }, K = /*#__PURE__*/ M(/* @__PURE__ */ c({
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
		let t = _(!1);
		return (r, i) => (g(), n(L, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: D(() => [a("div", {
				class: d(["msg-content-container mix-message__container ptt-message nocopy", e.self ? "container--self" : "container--others"]),
				onContextmenu: i[2] ||= k((e) => t.value = !t.value, ["prevent", "stop"])
			}, [a("div", Re, [a("div", {
				class: "ptt-element",
				onClick: i[0] ||= (...t) => e.play && e.play(...t)
			}, [a("div", ze, [
				a("div", Be, [a("i", Ve, [(g(), n(b(e.playPaused ? Fe : Le)))])]),
				y(r.$slots, "default", {}, void 0, !0),
				a("div", He, [a("span", null, C(e.formatedDuration), 1)])
			])]), O(a("div", Ue, [a("div", We, [o(C(e.text) + " ", 1), a("div", {
				class: "ptt-element__bottom-area-icon",
				onClick: i[1] ||= (e) => t.value = !1
			}, [...i[3] ||= [a("i", {
				class: "q-svg-icon q-icon",
				style: {
					width: "1em",
					height: "1em"
				}
			}, [a("svg", {
				id: "arrow_up_24",
				viewBox: "0 0 24 24",
				fill: "none",
				xmlns: "http://www.w3.org/2000/svg"
			}, [a("path", {
				d: "M3 16L12 7L21 16",
				stroke: "currentColor",
				"stroke-width": "1.5",
				"stroke-linejoin": "round"
			})])], -1)]])])], 512), [[T, t.value]])])], 34)]),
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
}), [["__scopeId", "data-v-467a0efc"]]), q = /* @__PURE__ */ c({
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
	setup(t) {
		let o = t, s = _(), c = _(0), l = _(""), u = _([]), d = _(!0), h = _(!0), y, b, x, S;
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
		function O() {
			x?.pause(), x = void 0, y && k && (k.onended = null, k.stop()), k = void 0, d.value = !0, h.value = !0, c.value = 0, s.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)"), s.value?.querySelectorAll(".ptt-element__progress-item").forEach((e) => e.style.removeProperty("--process-item-color"));
		}
		let k, A = 0;
		async function j(e) {
			let t = ++A, n = y;
			y = void 0, S = void 0, b = void 0;
			try {
				n && await n.close();
				let r = window.AudioContext ?? window.webkitAudioContext;
				if (!r) throw Error("AudioContext is not supported by this browser");
				let i = new r(), a = i.createGain();
				if (a.gain.value = Math.max(0, Math.min(1, o.volume)), a.connect(i.destination), t !== A) {
					await i.close();
					return;
				}
				y = i, S = a;
				let s = await fetch(e);
				if (!s.ok) throw Error(`Failed to load audio (${s.status} ${s.statusText})`);
				let c = await s.arrayBuffer(), d = await i.decodeAudioData(c);
				if (t !== A) return;
				b = d;
				let f = b.getChannelData(0), p = C(b.duration), m = Array.from({ length: p }, (e, t) => {
					let n = Math.floor(t * f.length / p), r = Math.floor((t + 1) * f.length / p), i = f.subarray(n, r);
					if (i.length === 0) return 0;
					let a = Math.sqrt(i.reduce((e, t) => e + t ** 2, 0) / i.length);
					return 20 * Math.log10(Math.max(a, 1e-10));
				});
				l.value = T(b.duration), u.value = m.map(w);
			} catch (e) {
				if (t !== A) return;
				console.error("Error loading audio file:", e), b = void 0, l.value = "Error", u.value = [];
			}
		}
		function M() {
			if (y !== void 0 && b !== void 0 && s.value !== void 0 && S !== void 0) {
				if (d.value) {
					let e = y.createBufferSource();
					e.buffer = b, e.connect(S), e.onended = () => {
						k === e && (k = void 0, d.value = !0, h.value = !0, x?.pause(), x = void 0, c.value = 0, s.value?.querySelectorAll(".ptt-element__progress-item").forEach((e) => e.style.removeProperty("--process-item-color")), s.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)"));
					}, k = e, y.resume(), e.start(), d.value = !1, h.value = !1, s.value.style.setProperty("--process-item-color", "var(--qq-text-secondary-01)"), x = new N([...s.value.children], b.duration), x.start();
				} else y.state === "running" ? (y.suspend(), x?.pause(), h.value = !0) : y.state === "suspended" && (y.resume(), x?.resume(), h.value = !1);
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
				let e = 0, { pause: t, resume: n } = G(() => {
					d.value ? (t(), e = 0, this.progressItems.forEach((e) => e.style.removeProperty("--process-item-color")), s.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)")) : (this.progressItems[e]?.style.setProperty("--process-item-color", "var(--qq-text_primary)"), e = Math.min(e + 1, this.progressItems.length - 1));
				}, Math.max(16, this.duration / this.progressItems.length * 1e3), { immediate: !0 }), { pause: r, resume: i } = G(() => {
					d.value ? (r(), c.value = 0) : c.value = Math.min(c.value + 1, 100);
				}, Math.max(16, this.duration / 100 * 1e3), { immediate: !0 });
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
		return m(async () => {
			await j(o.src);
		}), p(() => {
			A++, O(), y !== void 0 && y.close();
		}), E(() => o.src, (e) => {
			O(), l.value = "", u.value = [], j(e);
		}), E(() => o.volume, (e) => {
			S !== void 0 && (S.gain.value = Math.max(0, Math.min(1, e)));
		}), (o, p) => (g(), n(K, {
			self: t.self,
			name: t.name,
			avatar: t.avatar,
			tag: t.tag,
			"tag-color": t.tagColor,
			"is-bot": t.isBot,
			src: t.src,
			play: M,
			"play-paused": h.value,
			"formated-duration": l.value,
			text: t.text
		}, {
			default: D(() => [a("div", {
				ref_key: "progressItemsRef",
				ref: s,
				class: "ptt-element__progress",
				style: { "--process-item-color": "var(--qq-text_primary)" }
			}, [d.value ? r("", !0) : (g(), i("div", {
				key: 0,
				class: "ptt-element__progress-tag",
				style: f({ left: `calc(${c.value}% - 1px)` })
			}, null, 4)), (g(!0), i(e, null, v(u.value, (e, t) => (g(), i("div", {
				key: t,
				class: "ptt-element__progress-item",
				style: f({ height: `${e * 100}%` })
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
}), Ge = ["src"], J = /* @__PURE__ */ c({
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
	setup(t) {
		let o = t, s = _(), c = _(), l = _(0), u = _(0), d = _(""), p = _([]), m = _(!0), h = _(!0), y;
		function b(e) {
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
			s.value && (s.value.volume = Math.max(0, Math.min(1, o.volume)), u.value = Number.isFinite(s.value.duration) ? s.value.duration : 0, d.value = S(u.value), p.value = b(u.value));
		}
		function w() {
			s.value?.play().catch((e) => {
				console.error("Error playing audio file:", e), k();
			});
		}
		function T() {
			s.value && c.value && (h.value = !h.value, m.value ? (m.value = !1, h.value = !1, c.value.style.setProperty("--process-item-color", "var(--qq-text-secondary-01)"), y = new O([...c.value.children]), y.start(), w()) : s.value.paused ? (y?.resume(), h.value = !1, w()) : (s.value.pause(), y?.pause(), h.value = !0));
		}
		class O {
			progressItems;
			pauseFn = void 0;
			resumeFn = void 0;
			constructor(e) {
				this.progressItems = e;
			}
			start() {
				let e = 0, { pause: t, resume: n } = G(() => {
					m.value ? (t(), e = 0, this.progressItems.forEach((e) => e.style.removeProperty("--process-item-color")), c.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)")) : (this.progressItems[e]?.style.setProperty("--process-item-color", "var(--qq-text_primary)"), e = Math.min(e + 1, this.progressItems.length - 1));
				}, Math.max(16, u.value / this.progressItems.length * 1e3), { immediate: !0 }), { pause: r, resume: i } = G(() => {
					m.value ? (r(), l.value = 0) : l.value = Math.min(l.value + 1, 100);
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
		function k() {
			m.value = !0, h.value = !0, l.value = 0, y?.pause(), y = void 0, c.value?.querySelectorAll(".ptt-element__progress-item").forEach((e) => e.style.removeProperty("--process-item-color")), c.value?.style.setProperty("--process-item-color", "var(--qq-text_primary)");
		}
		return E(() => o.volume, (e) => {
			s.value !== void 0 && (s.value.volume = Math.max(0, Math.min(1, e)));
		}, { immediate: !0 }), E(() => o.src, () => {
			s.value?.pause(), k(), d.value = "", p.value = [];
		}), (o, u) => (g(), n(K, {
			self: t.self,
			name: t.name,
			avatar: t.avatar,
			tag: t.tag,
			"tag-color": t.tagColor,
			"is-bot": t.isBot,
			src: t.src,
			play: T,
			"play-paused": h.value,
			"formated-duration": d.value,
			text: t.text
		}, {
			default: D(() => [a("audio", {
				ref_key: "audio",
				ref: s,
				src: t.src,
				onEnded: k,
				onLoadedmetadata: C
			}, null, 40, Ge), a("div", {
				ref_key: "progressItemsRef",
				ref: c,
				class: "ptt-element__progress",
				style: { "--process-item-color": "var(--qq-text_primary)" }
			}, [m.value ? r("", !0) : (g(), i("div", {
				key: 0,
				class: "ptt-element__progress-tag",
				style: f({ left: `calc(${l.value}% - 1px)` })
			}, null, 4)), (g(!0), i(e, null, v(p.value, (e, t) => (g(), i("div", {
				key: t,
				class: "ptt-element__progress-item",
				style: f({ height: `${e}%` })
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
}), Ke = { class: "forward-msg nocopy" }, qe = { class: "fwd-title text-ellipsis" }, Je = { class: "count" }, Y = /*#__PURE__*/ M(/* @__PURE__ */ c({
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
		contents: {}
	},
	setup(t) {
		return (r, o) => (g(), n(L, {
			self: t.self,
			name: t.name,
			avatar: t.avatar,
			tag: t.tag,
			"tag-color": t.tagColor,
			"is-bot": t.isBot
		}, {
			default: D(() => [a("div", Ke, [
				a("div", qe, C(t.title), 1),
				(g(!0), i(e, null, v(t.contents, (e, t) => (g(), i("div", {
					key: t,
					class: "fwd-content text-ellipsis"
				}, C(e), 1))), 128)),
				a("div", Je, "查看" + C(t.contents.length) + "条转发消息", 1)
			])]),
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
}), [["__scopeId", "data-v-c80d8ef0"]]), Ye = ["src"], Xe = ["src"], Ze = {
	key: 1,
	class: "q-video-poster-placeholder"
}, Qe = {
	key: 2,
	class: "q-video-info-bar"
}, $e = {
	key: 0,
	class: "q-video-duration"
}, et = {
	key: 1,
	class: "q-video-size"
}, X = /*#__PURE__*/ M(/* @__PURE__ */ c({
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
		let o = e, s = t, c = _(!1);
		function l(e) {
			if (e === void 0) return "";
			if (typeof e == "string") return e;
			let t = Math.floor(e), n = Math.floor(t / 60), r = t % 60;
			return String(n) + ":" + String(r).padStart(2, "0");
		}
		function u(e) {
			s("click", e), o.src && (c.value = !0, s("play"));
		}
		return (t, o) => (g(), n(L, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: D(() => [a("div", { class: d(["msg-content-container mix-message__container mix-message__container--pic q-video-wrap nocopy", e.self ? "container--self" : "container--others"]) }, [a("div", {
				class: "q-video-container",
				style: f({
					"--video-max-width": e.maxWidth,
					"--video-max-height": e.maxHeight
				})
			}, [c.value && e.src ? (g(), i("video", {
				key: 0,
				src: e.src,
				class: "q-video-player",
				controls: "",
				autoplay: ""
			}, null, 8, Ye)) : (g(), i("div", {
				key: 1,
				class: "q-video-preview",
				onClick: u
			}, [
				e.poster ? (g(), i("img", {
					key: 0,
					src: e.poster,
					class: "q-video-poster",
					alt: "video poster",
					loading: "lazy"
				}, null, 8, Xe)) : (g(), i("div", Ze)),
				o[0] ||= a("div", {
					class: "q-video-play-btn",
					title: "播放视频"
				}, [a("svg", {
					viewBox: "0 0 24 24",
					fill: "currentColor",
					class: "q-video-play-icon"
				}, [a("path", { d: "M8 5v14l11-7z" })])], -1),
				e.duration || e.fileSize ? (g(), i("div", Qe, [e.duration ? (g(), i("span", $e, C(l(e.duration)), 1)) : r("", !0), e.fileSize ? (g(), i("span", et, C(e.fileSize), 1)) : r("", !0)])) : r("", !0)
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
}), [["__scopeId", "data-v-2d802078"]]), tt = { class: "q-redpacket__main" }, nt = { class: "q-redpacket__content" }, rt = ["title"], it = { class: "q-redpacket__brief" }, at = { class: "q-redpacket__footer" }, ot = { class: "q-redpacket__type" }, st = {
	key: 0,
	class: "q-redpacket__state"
}, Z = /*#__PURE__*/ M(/* @__PURE__ */ c({
	__name: "QRedPacket",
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
		title: { default: "恭喜发财，大吉大利" },
		brief: { default: "查看红包" },
		type: { default: "normal" },
		opened: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["click"],
	setup(e, { emit: t }) {
		let o = t;
		function s(e) {
			switch (e) {
				case "command": return "口令红包";
				case "lucky": return "拼手气红包";
				case "exclusive": return "专属红包";
				default: return "QQ红包";
			}
		}
		return (t, c) => (g(), n(L, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: D(() => [a("div", {
				class: d(["q-redpacket nocopy", { "q-redpacket--opened": e.opened }]),
				onClick: c[0] ||= (e) => o("click", e)
			}, [a("div", tt, [c[1] ||= a("div", { class: "q-redpacket__icon-wrapper" }, [a("svg", {
				viewBox: "0 0 36 40",
				class: "q-redpacket__svg",
				fill: "none"
			}, [
				a("rect", {
					x: "2",
					y: "2",
					width: "32",
					height: "36",
					rx: "4",
					fill: "#E64537"
				}),
				a("path", {
					d: "M2 6C2 3.79086 3.79086 2 6 2H30C32.2091 2 34 3.79086 34 6V16C26 21 10 21 2 16V6Z",
					fill: "#F25643"
				}),
				a("circle", {
					cx: "18",
					cy: "18",
					r: "7",
					fill: "#FEE180"
				}),
				a("circle", {
					cx: "18",
					cy: "18",
					r: "5.5",
					stroke: "#E6A837",
					"stroke-width": "1"
				}),
				a("rect", {
					x: "16",
					y: "16",
					width: "4",
					height: "4",
					rx: "0.5",
					fill: "#E6A837"
				})
			])], -1), a("div", nt, [a("div", {
				class: "q-redpacket__title qq-text-ellipsis",
				title: e.title
			}, C(e.title), 9, rt), a("div", it, C(e.opened ? "已领取" : e.brief), 1)])]), a("div", at, [a("span", ot, C(s(e.type)), 1), e.opened ? (g(), i("span", st, "已拆开")) : r("", !0)])], 2)]),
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
}), [["__scopeId", "data-v-7169d77b"]]), ct = {
	key: 0,
	class: "q-card__banner"
}, lt = ["src"], ut = { class: "q-card__body" }, dt = { class: "q-card__text-group" }, ft = ["title"], pt = ["title"], Q = {
	key: 0,
	class: "q-card__thumb"
}, mt = ["src"], ht = { class: "q-card__footer" }, gt = { class: "q-card__source" }, _t = ["src"], vt = {
	key: 1,
	viewBox: "0 0 16 16",
	fill: "currentColor",
	class: "q-card__source-icon q-card__source-icon--svg"
}, yt = { class: "q-card__source-text" }, $ = /*#__PURE__*/ M(/* @__PURE__ */ c({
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
		let o = e, s = t;
		function c(e) {
			s("click", e), o.href && typeof window < "u" && window.open(o.href, "_blank", "noopener,noreferrer");
		}
		return (t, o) => (g(), n(L, {
			self: e.self,
			name: e.name,
			avatar: e.avatar,
			tag: e.tag,
			"tag-color": e.tagColor,
			"is-bot": e.isBot
		}, {
			default: D(() => [a("div", {
				class: d(["q-card nocopy", [`q-card--${e.layout}`]]),
				onClick: c
			}, [
				e.layout === "vertical" && (e.cover || e.icon) ? (g(), i("div", ct, [a("img", {
					src: e.cover || e.icon,
					alt: "card banner",
					loading: "lazy"
				}, null, 8, lt)])) : r("", !0),
				a("div", ut, [a("div", dt, [a("div", {
					class: "q-card__title",
					title: e.title
				}, C(e.title), 9, ft), e.desc ? (g(), i("div", {
					key: 0,
					class: "q-card__desc",
					title: e.desc
				}, C(e.desc), 9, pt)) : r("", !0)]), e.layout === "horizontal" && (e.icon || e.cover) ? (g(), i("div", Q, [a("img", {
					src: e.icon || e.cover,
					alt: "card icon",
					loading: "lazy"
				}, null, 8, mt)])) : r("", !0)]),
				a("div", ht, [a("div", gt, [e.sourceIcon ? (g(), i("img", {
					key: 0,
					src: e.sourceIcon,
					class: "q-card__source-icon",
					alt: ""
				}, null, 8, _t)) : (g(), i("svg", vt, [...o[0] ||= [a("path", { d: "M8 1a7 7 0 100 14A7 7 0 008 1zm0 1.2a5.79 5.79 0 014.28 1.9L9.67 6.72A3.8 3.8 0 008 6.5c-.56 0-1.1.1-1.6.3L4.85 4.35A5.8 5.8 0 018 2.2zm-4.7 3.3l1.7 1.7a3.8 3.8 0 00-.7 2.3c0 .54.1 1.05.3 1.53L2.6 12.3A5.8 5.8 0 013.3 5.5zm4.7 9.3a5.8 5.8 0 01-3.6-1.25l1.6-1.6a3.8 3.8 0 002 .55c.67 0 1.3-.17 1.84-.46l1.67 1.67A5.8 5.8 0 018 14.8zm4.7-3.5l-1.7-1.7c.2-.5.3-1.03.3-1.6 0-.6-.12-1.15-.34-1.66l1.68-1.68A5.8 5.8 0 0112.7 11.3z" }, null, -1)]])), a("span", yt, C(e.source), 1)])])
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
}), [["__scopeId", "data-v-26783e97"]]), bt = {
	QReply: R,
	QText: z,
	QImage: B,
	QFile: V,
	QTip: H,
	QVoice: q,
	QVoiceLegacy: J,
	QForward: Y,
	QVideo: X,
	QRedPacket: Z,
	QCard: $,
	QMessageBase: L,
	QHeader: N,
	QMain: P
}, xt = { install(e) {
	for (let [t, n] of Object.entries(bt)) e.component(t, n);
	e.component("QMessageItem", L);
} };
export { xt as FakeQQUI, $ as QCard, V as QFile, Y as QForward, N as QHeader, B as QImage, P as QMain, L as QMessageBase, Z as QRedPacket, R as QReply, F as QTagColors, z as QText, H as QTip, X as QVideo, q as QVoice, J as QVoiceLegacy };

//# sourceMappingURL=fake-qq-ui.js.map