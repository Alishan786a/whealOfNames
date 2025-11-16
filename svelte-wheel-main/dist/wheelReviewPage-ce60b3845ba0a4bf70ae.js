(self["webpackChunkwheel_spinner"] = self["webpackChunkwheel_spinner"] || []).push([["wheelReviewPage"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/admintextbox.vue?vue&type=script&lang=js":
/*!**********************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/admintextbox.vue?vue&type=script&lang=js ***!
  \**********************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Util_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Util.js */ "./static/Util.js");

/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      xxx: ''
    };
  },
  computed: {
    entries: function entries() {
      return this.$store.getters.wheelConfig.entries;
    },
    wheelConfig: function wheelConfig() {
      return this.$store.getters.wheelConfig;
    }
  },
  watch: {
    entries: function entries(newEntries, oldEntries) {
      this.setTextboxContents(newEntries);
    },
    wheelConfig: function wheelConfig(newValue, oldValue) {
      this.setTextboxContents(newValue.entries);
    }
  },
  methods: {
    setTextboxContents: function setTextboxContents(entries) {
      var div = document.getElementById('entries');
      div.innerHTML = entries.map(function (entry) {
        return _Util_js__WEBPACK_IMPORTED_MODULE_0__.renderEntry(entry);
      }).join('');
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/adminwheeldescription.vue?vue&type=script&lang=js":
/*!*******************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/adminwheeldescription.vue?vue&type=script&lang=js ***!
  \*******************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ({
  props: {
    description: String
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/adminwheeltitle.vue?vue&type=script&lang=js":
/*!*************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/adminwheeltitle.vue?vue&type=script&lang=js ***!
  \*************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ({
  props: {
    title: String
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/dirtyWordsTextBox.vue?vue&type=script&lang=js":
/*!***************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/dirtyWordsTextBox.vue?vue&type=script&lang=js ***!
  \***************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      formattedDirtyWords: ''
    };
  },
  methods: {
    setWords: function setWords(words) {
      this.formattedDirtyWords = words.join('\n');
    },
    getWords: function getWords() {
      // Filter out empty rows.
      return this.formattedDirtyWords.split('\n').filter(function (w) {
        return w;
      });
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/dirtywordsdialog.vue?vue&type=script&lang=js":
/*!**************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/dirtywordsdialog.vue?vue&type=script&lang=js ***!
  \**************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _dirtyWordsTextBox_vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./dirtyWordsTextBox.vue */ "./static/dirtyWordsTextBox.vue");
/* harmony import */ var _Firebase_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Firebase.js */ "./static/Firebase.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { if (r) i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n;else { var o = function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); }; o("next", 0), o("throw", 1), o("return", 2); } }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }


/* harmony default export */ __webpack_exports__["default"] = ({
  components: {
    dirtyWordsTextBox: _dirtyWordsTextBox_vue__WEBPACK_IMPORTED_MODULE_0__["default"]
  },
  data: function data() {
    return {
      displayMe: false
    };
  },
  methods: {
    show: function show() {
      var _this = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              _this.displayMe = true;
              _this.$nextTick(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
                var _t, _t2;
                return _regenerator().w(function (_context) {
                  while (1) switch (_context.n) {
                    case 0:
                      _t = _this.$refs.dirtyWordsTextBox;
                      _context.n = 1;
                      return _Firebase_js__WEBPACK_IMPORTED_MODULE_1__.getDirtyWords();
                    case 1:
                      _t2 = _context.v;
                      _t.setWords.call(_t, _t2);
                    case 2:
                      return _context.a(2);
                  }
                }, _callee);
              })));
            case 1:
              return _context2.a(2);
          }
        }, _callee2);
      }))();
    },
    isShowing: function isShowing() {
      return this.displayMe;
    },
    close: function close() {
      this.displayMe = false;
    },
    save: function save() {
      _Firebase_js__WEBPACK_IMPORTED_MODULE_1__.setDirtyWords(this.$refs.dirtyWordsTextBox.getWords());
      this.displayMe = false;
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/wheelReviewPage.vue?vue&type=script&lang=js":
/*!*******************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/wheelReviewPage.vue?vue&type=script&lang=js ***!
  \*******************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _spinningwheel_vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../spinningwheel.vue */ "./static/spinningwheel.vue");
/* harmony import */ var _admintextbox_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../admintextbox.vue */ "./static/admintextbox.vue");
/* harmony import */ var _adminwheeltitle_vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../adminwheeltitle.vue */ "./static/adminwheeltitle.vue");
/* harmony import */ var _adminwheeldescription_vue__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../adminwheeldescription.vue */ "./static/adminwheeldescription.vue");
/* harmony import */ var _usersdialog_vue__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../usersdialog.vue */ "./static/usersdialog.vue");
/* harmony import */ var _paymentsdialog_vue__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../paymentsdialog.vue */ "./static/paymentsdialog.vue");
/* harmony import */ var _dirtywordsdialog_vue__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../dirtywordsdialog.vue */ "./static/dirtywordsdialog.vue");
/* harmony import */ var _Util_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../Util.js */ "./static/Util.js");
/* harmony import */ var _Firebase_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../Firebase.js */ "./static/Firebase.js");
/* harmony import */ var _ServerFunctions_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../ServerFunctions.js */ "./static/ServerFunctions.js");
/* harmony import */ var _WheelConfig_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../WheelConfig.js */ "./static/WheelConfig.js");
/* harmony import */ var _filters_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../filters.js */ "./static/filters.js");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { if (r) i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n;else { var o = function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); }; o("next", 0), o("throw", 1), o("return", 2); } }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }













/* harmony default export */ __webpack_exports__["default"] = ({
  components: {
    spinningwheel: _spinningwheel_vue__WEBPACK_IMPORTED_MODULE_0__["default"],
    admintextbox: _admintextbox_vue__WEBPACK_IMPORTED_MODULE_1__["default"],
    adminwheeltitle: _adminwheeltitle_vue__WEBPACK_IMPORTED_MODULE_2__["default"],
    adminwheeldescription: _adminwheeldescription_vue__WEBPACK_IMPORTED_MODULE_3__["default"],
    usersdialog: _usersdialog_vue__WEBPACK_IMPORTED_MODULE_4__["default"],
    paymentsdialog: _paymentsdialog_vue__WEBPACK_IMPORTED_MODULE_5__["default"],
    dirtywordsdialog: _dirtywordsdialog_vue__WEBPACK_IMPORTED_MODULE_6__["default"]
  },
  filters: {
    timeago: _filters_js__WEBPACK_IMPORTED_MODULE_11__.timeago,
    dollaramount: _filters_js__WEBPACK_IMPORTED_MODULE_11__.dollaramount,
    firestoremilliseconds: _filters_js__WEBPACK_IMPORTED_MODULE_11__.firestoremilliseconds,
    localestring: _filters_js__WEBPACK_IMPORTED_MODULE_11__.localestring,
    percent: _filters_js__WEBPACK_IMPORTED_MODULE_11__.percent
  },
  data: function data() {
    return {
      linkInTextBox: '',
      waitAnimation: '',
      toolbarBrand: window.location.host,
      earningsPerReview: 0,
      reviewQueueLength: '',
      wheel: {},
      user: {}
    };
  },
  computed: _objectSpread({
    wheelTitle: function wheelTitle() {
      return this.wheelConfig.title;
    },
    wheelDescription: function wheelDescription() {
      return this.wheelConfig.description;
    },
    pageColor: function pageColor() {
      return this.wheelConfig.pageBackgroundColor;
    },
    dialogIsOpen: function dialogIsOpen() {
      return this.$refs.usersdialog.isShowing() || this.$refs.paymentsdialog.isShowing() || this.$refs.dirtywordsdialog.isShowing();
    }
  }, (0,vuex__WEBPACK_IMPORTED_MODULE_12__.mapGetters)(['wheelConfig', 'darkMode'])),
  watch: {
    wheelConfig: function wheelConfig() {
      _Util_js__WEBPACK_IMPORTED_MODULE_7__.updateColorStyles(this.darkMode, '#000', this.pageColor);
    },
    darkMode: function darkMode() {
      _Util_js__WEBPACK_IMPORTED_MODULE_7__.updateColorStyles(this.darkMode, '#000', this.pageColor);
    }
  },
  mounted: function mounted() {
    var _this = this;
    return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return _this.resetSessionReviews();
          case 1:
            _this.$store.dispatch('loadPreferences');
            _this.$store.commit('setGrayEmptyWheel');
            _this.loadUser();
            _this.startQueueLengthUpdates();
            document.addEventListener('keyup', _this.onKeyUp);
            _this.refreshWheelOnFontLoad();
            _context.n = 2;
            return _Firebase_js__WEBPACK_IMPORTED_MODULE_8__.getEarningsPerReview();
          case 2:
            _this.earningsPerReview = _context.v;
          case 3:
            return _context.a(2);
        }
      }, _callee);
    }))();
  },
  beforeDestroy: function beforeDestroy() {
    document.removeEventListener('keyup', this.onKeyUp);
  },
  methods: {
    resetSessionReviews: function resetSessionReviews() {
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var uid;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              _context2.n = 1;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_8__.getUid();
            case 1:
              uid = _context2.v;
              _context2.n = 2;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_8__.resetSessionReviews(uid);
            case 2:
              return _context2.a(2);
          }
        }, _callee2);
      }))();
    },
    loadUser: function loadUser() {
      var _this2 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
        var uid, admins;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              _context3.n = 1;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_8__.getUid();
            case 1:
              uid = _context3.v;
              _context3.n = 2;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_8__.getAdmins(uid);
            case 2:
              admins = _context3.v;
              _this2.user = admins.find(function (admin) {
                return admin.uid == uid;
              });
            case 3:
              return _context3.a(2);
          }
        }, _callee3);
      }))();
    },
    startQueueLengthUpdates: function startQueueLengthUpdates() {
      this.updateReviewQueueLength();
      var self = this;
      setInterval(/*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.n) {
            case 0:
              self.updateReviewQueueLength();
            case 1:
              return _context4.a(2);
          }
        }, _callee4);
      })), 1000 * 60);
    },
    onKeyUp: function onKeyUp(event) {
      if (!this.dialogIsOpen) {
        if (event.key == 'n') this.loadNextSharedWheel();
        if (event.key == 'a') this.approveWheel();
        if (event.key == 't') this.translateSharedWheel();
      }
    },
    refreshWheelOnFontLoad: function refreshWheelOnFontLoad() {
      if (document.fonts) {
        var self = this;
        document.fonts.ready.then(function () {
          self.$refs.spinningwheel.refresh();
        });
      }
    },
    updateReviewQueueLength: function updateReviewQueueLength() {
      var _this3 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
        var idToken, queueLength;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.n) {
            case 0:
              _context5.n = 1;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_8__.getUserIdToken();
            case 1:
              idToken = _context5.v;
              _context5.n = 2;
              return _ServerFunctions_js__WEBPACK_IMPORTED_MODULE_9__.getNumberOfWheelsInReviewQueue(idToken);
            case 2:
              queueLength = _context5.v;
              _this3.reviewQueueLength = queueLength;
            case 3:
              return _context5.a(2);
          }
        }, _callee5);
      }))();
    },
    loadSharedWheel: function loadSharedWheel() {
      var _this4 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
        var match, path, wheelConfig, _t;
        return _regenerator().w(function (_context6) {
          while (1) switch (_context6.n) {
            case 0:
              match = _this4.linkInTextBox.match(/(\w\w\w\-\w\w\w)/);
              if (!match) {
                _context6.n = 5;
                break;
              }
              path = match[1];
              _context6.p = 1;
              _this4.startWaitAnimation();
              _context6.n = 2;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_8__.getSharedWheel(path);
            case 2:
              _this4.wheel = _context6.v;
              wheelConfig = new _WheelConfig_js__WEBPACK_IMPORTED_MODULE_10__["default"]();
              wheelConfig.loadValues(_this4.wheel.config);
              _this4.$store.commit('setWheelConfig', wheelConfig);
              _context6.n = 4;
              break;
            case 3:
              _context6.p = 3;
              _t = _context6.v;
              alert(_t);
            case 4:
              _this4.stopWaitAnimation();
            case 5:
              return _context6.a(2);
          }
        }, _callee6, null, [[1, 3]]);
      }))();
    },
    loadNextSharedWheel: function loadNextSharedWheel() {
      var _this5 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
        var wheelConfig, _t2;
        return _regenerator().w(function (_context7) {
          while (1) switch (_context7.n) {
            case 0:
              _context7.p = 0;
              _this5.startWaitAnimation();
              _context7.n = 1;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_8__.getNextSharedWheelForReview();
            case 1:
              _this5.wheel = _context7.v;
              wheelConfig = new _WheelConfig_js__WEBPACK_IMPORTED_MODULE_10__["default"]();
              wheelConfig.loadValues(_this5.wheel.config);
              _this5.$store.commit('setWheelConfig', wheelConfig);
              _this5.linkInTextBox = _this5.wheel.path || '';
              _context7.n = 3;
              break;
            case 2:
              _context7.p = 2;
              _t2 = _context7.v;
              alert(_t2);
            case 3:
              _this5.stopWaitAnimation();
            case 4:
              return _context7.a(2);
          }
        }, _callee7, null, [[0, 2]]);
      }))();
    },
    translateSharedWheel: function translateSharedWheel() {
      var _this6 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
        var idToken, texts, results, trTexts, newEntries, i, _t3;
        return _regenerator().w(function (_context8) {
          while (1) switch (_context8.n) {
            case 0:
              if (_this6.wheel.path) {
                _context8.n = 1;
                break;
              }
              return _context8.a(2);
            case 1:
              _context8.p = 1;
              _this6.startWaitAnimation();
              _context8.n = 2;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_8__.getUserIdToken();
            case 2:
              idToken = _context8.v;
              texts = _this6.wheelConfig.entries.map(function (e) {
                return e.text || '';
              });
              _context8.n = 3;
              return Promise.all([_ServerFunctions_js__WEBPACK_IMPORTED_MODULE_9__.translate(idToken, [_this6.wheelTitle]), _ServerFunctions_js__WEBPACK_IMPORTED_MODULE_9__.translate(idToken, [_this6.wheelDescription]), _ServerFunctions_js__WEBPACK_IMPORTED_MODULE_9__.translate(idToken, texts)]);
            case 3:
              results = _context8.v;
              _this6.$store.commit('setWheelTitle', results[0][0]);
              _this6.$store.commit('setWheelDescription', results[1][0]);
              trTexts = results[2];
              newEntries = _this6.wheelConfig.entries.slice(0);
              for (i = 0; i < trTexts.length; i++) {
                newEntries[i].text = trTexts[i].trim();
              }
              _this6.$store.commit('setEntries', newEntries);
              _context8.n = 5;
              break;
            case 4:
              _context8.p = 4;
              _t3 = _context8.v;
              console.error(_t3);
              alert(_t3);
            case 5:
              _this6.stopWaitAnimation();
            case 6:
              return _context8.a(2);
          }
        }, _callee8, null, [[1, 4]]);
      }))();
    },
    approveWheel: function approveWheel() {
      var _this7 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
        var _t4;
        return _regenerator().w(function (_context9) {
          while (1) switch (_context9.n) {
            case 0:
              if (_this7.wheel.path) {
                _context9.n = 1;
                break;
              }
              return _context9.a(2);
            case 1:
              if (!(_this7.wheel.reviewStatus == 'Approved')) {
                _context9.n = 2;
                break;
              }
              return _context9.a(2);
            case 2:
              _context9.p = 2;
              _this7.startWaitAnimation();
              _context9.n = 3;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_8__.approveSharedWheel(_this7.wheel.path);
            case 3:
              _this7.loadUser();
              _this7.wheel.reviewStatus = 'Approved';
              _this7.reviewQueueLength -= 1;
              _context9.n = 5;
              break;
            case 4:
              _context9.p = 4;
              _t4 = _context9.v;
              console.error(_t4);
              alert(_t4);
            case 5:
              _this7.stopWaitAnimation();
            case 6:
              return _context9.a(2);
          }
        }, _callee9, null, [[2, 4]]);
      }))();
    },
    deleteWheel: function deleteWheel() {
      var _this8 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
        var newReview, _t5;
        return _regenerator().w(function (_context0) {
          while (1) switch (_context0.n) {
            case 0:
              if (_this8.wheel.path) {
                _context0.n = 1;
                break;
              }
              return _context0.a(2);
            case 1:
              if (!confirm('Are you sure you want to delete this wheel?')) {
                _context0.n = 6;
                break;
              }
              _context0.p = 2;
              _this8.startWaitAnimation();
              newReview = _this8.wheel.reviewStatus != 'Approved';
              _context0.n = 3;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_8__.deleteSharedWheel(_this8.wheel.path, newReview);
            case 3:
              _this8.$store.commit('setGrayEmptyWheel');
              _this8.linkInTextBox = '';
              _this8.reviewQueueLength -= 1;
              _this8.loadUser();
              _context0.n = 5;
              break;
            case 4:
              _context0.p = 4;
              _t5 = _context0.v;
              console.error(_t5);
              alert(_t5);
            case 5:
              _this8.stopWaitAnimation();
            case 6:
              return _context0.a(2);
          }
        }, _callee0, null, [[2, 4]]);
      }))();
    },
    startWaitAnimation: function startWaitAnimation() {
      this.waitAnimation = this.$buefy.loading.open({
        container: null
      });
    },
    stopWaitAnimation: function stopWaitAnimation() {
      this.waitAnimation.close();
    },
    openUsersDialog: function openUsersDialog() {
      this.$refs.usersdialog.show();
    },
    openPaymentsDialog: function openPaymentsDialog() {
      this.$refs.paymentsdialog.show();
    },
    openDirtyWordsDialog: function openDirtyWordsDialog() {
      this.$refs.dirtywordsdialog.show();
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/paymentsdialog.vue?vue&type=script&lang=js":
/*!************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/paymentsdialog.vue?vue&type=script&lang=js ***!
  \************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _filters_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./filters.js */ "./static/filters.js");
/* harmony import */ var _Firebase_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Firebase.js */ "./static/Firebase.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { if (r) i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n;else { var o = function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); }; o("next", 0), o("throw", 1), o("return", 2); } }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }


/* harmony default export */ __webpack_exports__["default"] = ({
  filters: {
    timeago: _filters_js__WEBPACK_IMPORTED_MODULE_0__.timeago,
    firestoremilliseconds: _filters_js__WEBPACK_IMPORTED_MODULE_0__.firestoremilliseconds,
    dollaramount: _filters_js__WEBPACK_IMPORTED_MODULE_0__.dollaramount
  },
  data: function data() {
    return {
      displayPaymentsDialog: false,
      admins: [],
      earningsPerReview: 0
    };
  },
  methods: {
    show: function show() {
      var _this = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              _this.loadAdmins();
              _this.displayPaymentsDialog = true;
            case 1:
              return _context.a(2);
          }
        }, _callee);
      }))();
    },
    loadAdmins: function loadAdmins() {
      var _this2 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              _context2.n = 1;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_1__.getAdmins();
            case 1:
              _this2.admins = _context2.v;
              _context2.n = 2;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_1__.getEarningsPerReview();
            case 2:
              _this2.earningsPerReview = _context2.v;
            case 3:
              return _context2.a(2);
          }
        }, _callee2);
      }))();
    },
    resetAdminsWheels: function resetAdminsWheels(uid, name) {
      var _this3 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              if (!confirm("Are you sure you want to reset ".concat(name, "'s earnings to zero?"))) {
                _context3.n = 2;
                break;
              }
              _context3.n = 1;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_1__.setAdminsWheelsToZero(uid);
            case 1:
              _this3.loadAdmins();
            case 2:
              return _context3.a(2);
          }
        }, _callee3);
      }))();
    },
    isShowing: function isShowing() {
      return this.displayPaymentsDialog;
    },
    close: function close() {
      this.displayPaymentsDialog = false;
    },
    getEarnings: function getEarnings(reviews) {
      return (reviews * this.earningsPerReview).toFixed(2);
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/usersdialog.vue?vue&type=script&lang=js":
/*!*********************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/usersdialog.vue?vue&type=script&lang=js ***!
  \*********************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Firebase_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Firebase.js */ "./static/Firebase.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { if (r) i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n;else { var o = function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); }; o("next", 0), o("throw", 1), o("return", 2); } }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      displayMe: false,
      newUserName: '',
      newUserFirestoreId: '',
      admins: []
    };
  },
  computed: {
    newUserValidInput: function newUserValidInput() {
      return this.newUserName && this.newUserFirestoreId;
    }
  },
  methods: {
    show: function show() {
      var _this = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              _this.displayMe = true;
              _this.loadAdmins();
            case 1:
              return _context.a(2);
          }
        }, _callee);
      }))();
    },
    isShowing: function isShowing() {
      return this.displayMe;
    },
    loadAdmins: function loadAdmins() {
      var _this2 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              _context2.n = 1;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_0__.getAdmins();
            case 1:
              _this2.admins = _context2.v;
            case 2:
              return _context2.a(2);
          }
        }, _callee2);
      }))();
    },
    removeUser: function removeUser(uid, name) {
      var _this3 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              if (!confirm("Are you sure you want to delete ".concat(name, "?"))) {
                _context3.n = 2;
                break;
              }
              _context3.n = 1;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_0__.deleteAdmin(uid);
            case 1:
              _this3.loadAdmins();
            case 2:
              return _context3.a(2);
          }
        }, _callee3);
      }))();
    },
    addUser: function addUser() {
      var _this4 = this;
      return _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.n) {
            case 0:
              _context4.n = 1;
              return _Firebase_js__WEBPACK_IMPORTED_MODULE_0__.addAdmin(_this4.newUserFirestoreId, _this4.newUserName);
            case 1:
              _this4.newUserName = '';
              _this4.newUserFirestoreId = '';
              _this4.loadAdmins();
            case 2:
              return _context4.a(2);
          }
        }, _callee4);
      }))();
    },
    close: function close() {
      this.displayMe = false;
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/admintextbox.vue?vue&type=template&id=0cc4b332":
/*!*********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/admintextbox.vue?vue&type=template&id=0cc4b332 ***!
  \*********************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* binding */ render; },
/* harmony export */   staticRenderFns: function() { return /* binding */ staticRenderFns; }
/* harmony export */ });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticClass: "textarea can-go-dark",
    staticStyle: {
      "flex-grow": "1",
      overflow: "auto",
      "font-family": "BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', 'Helvetica', 'Arial', sans-serif"
    },
    attrs: {
      id: "entries"
    }
  });
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/adminwheeldescription.vue?vue&type=template&id=4ea7d93d":
/*!******************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/adminwheeldescription.vue?vue&type=template&id=4ea7d93d ***!
  \******************************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* binding */ render; },
/* harmony export */   staticRenderFns: function() { return /* binding */ staticRenderFns; }
/* harmony export */ });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("b-input", {
    staticStyle: {
      "margin-bottom": "12px"
    },
    attrs: {
      type: "textarea",
      readonly: "true"
    },
    model: {
      value: _vm.description,
      callback: function callback($$v) {
        _vm.description = $$v;
      },
      expression: "description"
    }
  });
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/adminwheeltitle.vue?vue&type=template&id=7aa8474e":
/*!************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/adminwheeltitle.vue?vue&type=template&id=7aa8474e ***!
  \************************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* binding */ render; },
/* harmony export */   staticRenderFns: function() { return /* binding */ staticRenderFns; }
/* harmony export */ });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("b-input", {
    staticStyle: {
      "margin-bottom": "12px"
    },
    attrs: {
      readonly: "true"
    },
    model: {
      value: _vm.title,
      callback: function callback($$v) {
        _vm.title = $$v;
      },
      expression: "title"
    }
  });
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/dirtyWordsTextBox.vue?vue&type=template&id=8da91ed8":
/*!**************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/dirtyWordsTextBox.vue?vue&type=template&id=8da91ed8 ***!
  \**************************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* binding */ render; },
/* harmony export */   staticRenderFns: function() { return /* binding */ staticRenderFns; }
/* harmony export */ });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("b-input", {
    staticClass: "can-go-dark",
    attrs: {
      type: "textarea",
      rows: "20"
    },
    model: {
      value: _vm.formattedDirtyWords,
      callback: function callback($$v) {
        _vm.formattedDirtyWords = $$v;
      },
      expression: "formattedDirtyWords"
    }
  });
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/dirtywordsdialog.vue?vue&type=template&id=88ff76fc":
/*!*************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/dirtywordsdialog.vue?vue&type=template&id=88ff76fc ***!
  \*************************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* binding */ render; },
/* harmony export */   staticRenderFns: function() { return /* binding */ staticRenderFns; }
/* harmony export */ });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", [_c("b-modal", {
    attrs: {
      active: _vm.displayMe,
      width: 640,
      scroll: "keep"
    },
    on: {
      "update:active": function updateActive($event) {
        _vm.displayMe = $event;
      }
    }
  }, [_c("div", {
    staticClass: "modal-card",
    staticStyle: {
      width: "auto"
    }
  }, [_c("header", {
    staticClass: "modal-card-head"
  }, [_c("p", {
    staticClass: "modal-card-title"
  }, [_c("i", {
    staticClass: "far fa-hand-paper"
  }), _vm._v(" Banned words\n        ")])]), _vm._v(" "), _c("section", {
    staticClass: "modal-card-body can-go-dark"
  }, [_c("dirtyWordsTextBox", {
    ref: "dirtyWordsTextBox",
    staticStyle: {
      width: "50%"
    }
  })], 1), _vm._v(" "), _c("footer", {
    staticClass: "modal-card-foot",
    staticStyle: {
      "justify-content": "flex-end"
    }
  }, [_c("b-button", {
    attrs: {
      type: "is-info"
    },
    on: {
      click: function click($event) {
        return _vm.save();
      }
    }
  }, [_vm._v(" Save ")]), _vm._v(" "), _c("b-button", {
    on: {
      click: function click($event) {
        return _vm.close();
      }
    }
  }, [_vm._v(" Close ")])], 1)])])], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/wheelReviewPage.vue?vue&type=template&id=650903b8":
/*!******************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/wheelReviewPage.vue?vue&type=template&id=650903b8 ***!
  \******************************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* binding */ render; },
/* harmony export */   staticRenderFns: function() { return /* binding */ staticRenderFns; }
/* harmony export */ });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", {
    staticStyle: {
      height: "100%"
    }
  }, [_c("b-navbar", {
    staticStyle: {
      "box-shadow": "0 3px 3px 0 lightgrey"
    },
    attrs: {
      type: "is-info"
    }
  }, [_c("template", {
    slot: "brand"
  }, [_c("b-navbar-item", {
    staticStyle: {
      "font-size": "24px"
    },
    on: {
      click: function click($event) {
        return _vm.$router.push("/");
      }
    }
  }, [_vm._v("\n        " + _vm._s(_vm.toolbarBrand) + "\n      ")])], 1), _vm._v(" "), _c("template", {
    slot: "start"
  }, [_c("b-taglist", {
    attrs: {
      attached: ""
    }
  }, [_c("b-tag", {
    attrs: {
      type: "is-warning"
    }
  }, [_vm._v("\n          Admin\n        ")]), _vm._v(" "), _c("b-tag", {
    attrs: {
      type: "is-dark"
    }
  }, [_vm._v("\n          Wheel review\n        ")])], 1)], 1), _vm._v(" "), _c("template", {
    slot: "end"
  }, [_c("b-navbar-item", {
    on: {
      click: function click($event) {
        return _vm.$store.commit("toggleDarkMode");
      }
    }
  }, [_c("i", {
    staticClass: "far fa-moon"
  }), _vm._v(" Dark mode\n      ")]), _vm._v(" "), _c("b-navbar-item", {
    on: {
      click: function click($event) {
        return _vm.openUsersDialog();
      }
    }
  }, [_c("i", {
    staticClass: "fas fa-user"
  }), _vm._v(" Admins\n      ")]), _vm._v(" "), _c("b-navbar-item", {
    on: {
      click: function click($event) {
        return _vm.openPaymentsDialog();
      }
    }
  }, [_c("i", {
    staticClass: "fas fa-money-check-alt"
  }), _vm._v(" Earnings\n      ")]), _vm._v(" "), _c("b-navbar-item", {
    on: {
      click: function click($event) {
        return _vm.openDirtyWordsDialog();
      }
    }
  }, [_c("i", {
    staticClass: "far fa-hand-paper"
  }), _vm._v(" Banned words\n      ")])], 1)], 2), _vm._v(" "), _c("section", {
    staticClass: "section",
    staticStyle: {
      "padding-top": "1rem",
      "padding-bottom": "0",
      "font-family": "Quicksand",
      height: "100%"
    }
  }, [_c("div", {
    staticClass: "columns",
    staticStyle: {
      height: "100%"
    }
  }, [_c("div", {
    staticClass: "column is-6"
  }, [_c("spinningwheel", {
    ref: "spinningwheel"
  })], 1), _vm._v(" "), _c("div", {
    staticClass: "column is-3",
    staticStyle: {
      height: "90%",
      display: "flex",
      "flex-direction": "column"
    }
  }, [_c("adminwheeltitle", {
    attrs: {
      title: _vm.wheelTitle
    }
  }), _vm._v(" "), _vm.wheelDescription ? _c("adminwheeldescription", {
    attrs: {
      description: _vm.wheelDescription
    }
  }) : _vm._e(), _vm._v(" "), _c("admintextbox")], 1), _vm._v(" "), _c("div", {
    staticClass: "column is-3"
  }, [_c("b-field", {
    attrs: {
      label: "Shared wheel link"
    }
  }, [_c("b-input", {
    model: {
      value: _vm.linkInTextBox,
      callback: function callback($$v) {
        _vm.linkInTextBox = $$v;
      },
      expression: "linkInTextBox"
    }
  })], 1), _vm._v(" "), _c("b-button", {
    attrs: {
      type: "is-info"
    },
    on: {
      click: _vm.loadNextSharedWheel
    }
  }, [_c("i", {
    staticClass: "fas fa-chevron-circle-right"
  }), _vm._v(" Open next\n          "), _c("span", {
    staticStyle: {
      "font-size": "1.2em"
    }
  }, [_vm._v("Ⓝ")])]), _vm._v(" "), _c("b-button", {
    attrs: {
      type: "is-info"
    },
    on: {
      click: _vm.loadSharedWheel
    }
  }, [_c("i", {
    staticClass: "far fa-folder-open"
  }), _vm._v(" Open\n        ")]), _vm._v(" "), _c("br"), _c("br"), _vm._v(" "), _c("b-button", {
    on: {
      click: _vm.translateSharedWheel
    }
  }, [_c("i", {
    staticClass: "fas fa-globe-americas"
  }), _vm._v(" Translate\n          "), _c("span", {
    staticStyle: {
      "font-size": "1.2em"
    }
  }, [_vm._v("Ⓣ")])]), _vm._v(" "), _c("br"), _c("br"), _vm._v(" "), _c("b-button", {
    attrs: {
      type: "is-success"
    },
    on: {
      click: _vm.approveWheel
    }
  }, [_c("i", {
    staticClass: "far fa-thumbs-up"
  }), _vm._v(" Approve\n          "), _c("span", {
    staticStyle: {
      "font-size": "1.2em"
    }
  }, [_vm._v("Ⓐ")])]), _vm._v(" "), _c("b-button", {
    attrs: {
      type: "is-danger"
    },
    on: {
      click: _vm.deleteWheel
    }
  }, [_c("i", {
    staticClass: "fas fa-trash-alt"
  }), _vm._v(" Delete\n        ")]), _vm._v(" "), _c("br"), _c("br"), _vm._v(" "), _c("table", {
    staticClass: "table is-bordered can-go-dark"
  }, [_c("tr", [_vm._m(0), _vm._v(" "), _c("td", {
    attrs: {
      colspan: "2"
    }
  }, [_c("span", {
    staticClass: "is-pulled-right"
  }, [_c("b", [_vm._v("\n              " + _vm._s(_vm._f("localestring")(_vm.reviewQueueLength)) + "\n            ")])])])]), _vm._v(" "), _c("tr", [_c("td", [_vm._v("Reviewed by me")]), _vm._v(" "), _c("td", [_c("span", {
    staticClass: "is-pulled-right"
  }, [_c("b-tooltip", {
    attrs: {
      label: "How many wheels you have reviewed in this session",
      position: "is-left"
    }
  }, [_vm._v("\n                  " + _vm._s(_vm.user.sessionReviews) + "\n                ")])], 1)]), _vm._v(" "), _c("td", [_c("span", {
    staticClass: "is-pulled-right"
  }, [_c("b-tooltip", {
    attrs: {
      label: "How many wheels you have reviewed since the last payment",
      position: "is-left"
    }
  }, [_vm._v("\n                " + _vm._s(_vm.user.totalReviews) + "\n              ")])], 1)])]), _vm._v(" "), _c("tr", [_c("td", [_vm._v("Earnings")]), _vm._v(" "), _c("td", [_c("b-tooltip", {
    attrs: {
      label: "How much you have earned in this session",
      position: "is-left"
    }
  }, [_vm._v("\n                " + _vm._s(_vm._f("dollaramount")(_vm.user.sessionReviews * _vm.earningsPerReview)) + "\n              ")])], 1), _vm._v(" "), _c("td", [_c("b-tooltip", {
    attrs: {
      label: "How much you have earned since the last payment",
      position: "is-left"
    }
  }, [_vm._v("\n                " + _vm._s(_vm._f("dollaramount")(_vm.user.totalReviews * _vm.earningsPerReview)) + "\n              ")])], 1)])]), _vm._v(" "), _c("table", {
    staticClass: "table is-bordered can-go-dark"
  }, [_c("tr", [_vm._m(1), _vm._v(" "), _c("td", [_c("b", [_vm._v(_vm._s(_vm.wheel.reviewStatus))])])]), _vm._v(" "), _c("tr", [_c("td", [_vm._v("Created")]), _vm._v(" "), _c("td", [_vm._v(_vm._s(_vm._f("timeago")(_vm._f("firestoremilliseconds")(_vm.wheel.created))))])]), _vm._v(" "), _c("tr", [_c("td", [_vm._v("Last viewed")]), _vm._v(" "), _c("td", [_vm._v(_vm._s(_vm._f("timeago")(_vm._f("firestoremilliseconds")(_vm.wheel.lastRead))))])]), _vm._v(" "), _c("tr", [_c("td", [_vm._v("Views")]), _vm._v(" "), _c("td", [_vm._v(_vm._s(_vm._f("localestring")(_vm.wheel.readCount)))])]), _vm._v(" "), _c("tr", [_vm._m(2), _vm._v(" "), _c("td", [_vm._v(_vm._s(_vm._f("percent")(_vm.wheel.predictedApproval)))])])])], 1)])]), _vm._v(" "), _c("usersdialog", {
    ref: "usersdialog"
  }), _vm._v(" "), _c("paymentsdialog", {
    ref: "paymentsdialog"
  }), _vm._v(" "), _c("dirtywordsdialog", {
    ref: "dirtywordsdialog"
  })], 1);
};
var staticRenderFns = [function () {
  var _vm = this,
    _c = _vm._self._c;
  return _c("td", [_c("b", [_vm._v("Wheels in queue")])]);
}, function () {
  var _vm = this,
    _c = _vm._self._c;
  return _c("td", [_c("b", [_vm._v("Status")])]);
}, function () {
  var _vm = this,
    _c = _vm._self._c;
  return _c("td", [_c("i", {
    staticClass: "far fa-thumbs-up"
  }), _vm._v(" prediction")]);
}];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/paymentsdialog.vue?vue&type=template&id=e7228650":
/*!***********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/paymentsdialog.vue?vue&type=template&id=e7228650 ***!
  \***********************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* binding */ render; },
/* harmony export */   staticRenderFns: function() { return /* binding */ staticRenderFns; }
/* harmony export */ });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", [_c("b-modal", {
    attrs: {
      active: _vm.displayPaymentsDialog,
      width: 640,
      scroll: "keep"
    },
    on: {
      "update:active": function updateActive($event) {
        _vm.displayPaymentsDialog = $event;
      }
    }
  }, [_c("div", {
    staticClass: "modal-card",
    staticStyle: {
      width: "auto"
    }
  }, [_c("header", {
    staticClass: "modal-card-head"
  }, [_c("p", {
    staticClass: "modal-card-title"
  }, [_c("i", {
    staticClass: "fas fa-money-check-alt"
  }), _vm._v(" Earnings\n        ")])]), _vm._v(" "), _c("section", {
    staticClass: "modal-card-body can-go-dark"
  }, [_c("table", {
    staticClass: "table can-go-dark"
  }, [_c("thead", [_c("tr", [_c("th", [_vm._v("Name")]), _vm._v(" "), _c("th", {
    staticStyle: {
      "text-align": "right"
    }
  }, [_vm._v("Reviews")]), _vm._v(" "), _c("th", {
    staticStyle: {
      "text-align": "right"
    }
  }, [_vm._v("Earnings")]), _vm._v(" "), _c("th", [_vm._v("Last review")]), _vm._v(" "), _c("th")])]), _vm._v(" "), _c("tbody", _vm._l(_vm.admins, function (admin) {
    return _c("tr", {
      key: admin.uid
    }, [_c("td", [_vm._v(_vm._s(admin.name))]), _vm._v(" "), _c("td", {
      staticStyle: {
        "text-align": "right"
      }
    }, [_vm._v("\n                " + _vm._s(admin.totalReviews) + "\n              ")]), _vm._v(" "), _c("td", {
      staticStyle: {
        "text-align": "right"
      }
    }, [_vm._v("\n                " + _vm._s(_vm._f("dollaramount")(admin.totalReviews * _vm.earningsPerReview)) + "\n              ")]), _vm._v(" "), _c("td", [_vm._v(_vm._s(_vm._f("timeago")(_vm._f("firestoremilliseconds")(admin.lastReview))))]), _vm._v(" "), _c("td", [_c("b-button", {
      attrs: {
        type: "is-light"
      },
      on: {
        click: function click($event) {
          return _vm.resetAdminsWheels(admin.uid, admin.name);
        }
      }
    }, [_c("i", {
      staticClass: "fas fa-times"
    }), _vm._v(" Reset\n                ")])], 1)]);
  }), 0)])]), _vm._v(" "), _c("footer", {
    staticClass: "modal-card-foot",
    staticStyle: {
      "justify-content": "flex-end"
    }
  }, [_c("b-button", {
    on: {
      click: function click($event) {
        return _vm.close();
      }
    }
  }, [_vm._v("\n          Close\n        ")])], 1)])])], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/usersdialog.vue?vue&type=template&id=080fedbd":
/*!********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/usersdialog.vue?vue&type=template&id=080fedbd ***!
  \********************************************************************************************************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* binding */ render; },
/* harmony export */   staticRenderFns: function() { return /* binding */ staticRenderFns; }
/* harmony export */ });
var render = function render() {
  var _vm = this,
    _c = _vm._self._c;
  return _c("div", [_c("b-modal", {
    attrs: {
      active: _vm.displayMe,
      width: 640,
      scroll: "keep"
    },
    on: {
      "update:active": function updateActive($event) {
        _vm.displayMe = $event;
      }
    }
  }, [_c("div", {
    staticClass: "modal-card",
    staticStyle: {
      width: "auto"
    }
  }, [_c("header", {
    staticClass: "modal-card-head"
  }, [_c("p", {
    staticClass: "modal-card-title"
  }, [_c("i", {
    staticClass: "fas fa-user"
  }), _vm._v(" Admins\n        ")])]), _vm._v(" "), _c("section", {
    staticClass: "modal-card-body can-go-dark"
  }, [_c("table", {
    staticClass: "table can-go-dark"
  }, [_c("thead", [_c("tr", [_c("th", [_vm._v("Name")]), _vm._v(" "), _c("th", [_vm._v("Firestore ID")]), _vm._v(" "), _c("th")])]), _vm._v(" "), _c("tbody", [_vm._l(_vm.admins, function (admin) {
    return _c("tr", {
      key: admin.uid
    }, [_c("td", [_vm._v(_vm._s(admin.name))]), _vm._v(" "), _c("td", [_vm._v(_vm._s(admin.uid))]), _vm._v(" "), _c("td", [_c("b-button", {
      attrs: {
        type: "is-light"
      },
      on: {
        click: function click($event) {
          return _vm.removeUser(admin.uid, admin.name);
        }
      }
    }, [_c("i", {
      staticClass: "fas fa-trash-alt"
    })])], 1)]);
  }), _vm._v(" "), _c("tr", [_c("td", [_c("b-input", {
    attrs: {
      placeholder: "New admin's name"
    },
    model: {
      value: _vm.newUserName,
      callback: function callback($$v) {
        _vm.newUserName = $$v;
      },
      expression: "newUserName"
    }
  })], 1), _vm._v(" "), _c("td", [_c("b-input", {
    attrs: {
      placeholder: "New admin's Firestore ID"
    },
    model: {
      value: _vm.newUserFirestoreId,
      callback: function callback($$v) {
        _vm.newUserFirestoreId = $$v;
      },
      expression: "newUserFirestoreId"
    }
  })], 1), _vm._v(" "), _c("td", [_c("b-button", {
    attrs: {
      type: "is-light",
      disabled: !_vm.newUserValidInput
    },
    on: {
      click: function click($event) {
        return _vm.addUser();
      }
    }
  }, [_c("i", {
    staticClass: "fas fa-plus"
  })])], 1)])], 2)])]), _vm._v(" "), _c("footer", {
    staticClass: "modal-card-foot",
    staticStyle: {
      "justify-content": "flex-end"
    }
  }, [_c("b-button", {
    on: {
      click: function click($event) {
        return _vm.close();
      }
    }
  }, [_vm._v("\n          Close\n        ")])], 1)])])], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/mini-css-extract-plugin/dist/loader.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/wheelReviewPage.vue?vue&type=style&index=0&id=650903b8&lang=css":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/wheelReviewPage.vue?vue&type=style&index=0&id=650903b8&lang=css ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ (function() {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ "./static/admintextbox.vue":
/*!*********************************!*\
  !*** ./static/admintextbox.vue ***!
  \*********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _admintextbox_vue_vue_type_template_id_0cc4b332__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./admintextbox.vue?vue&type=template&id=0cc4b332 */ "./static/admintextbox.vue?vue&type=template&id=0cc4b332");
/* harmony import */ var _admintextbox_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./admintextbox.vue?vue&type=script&lang=js */ "./static/admintextbox.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _admintextbox_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _admintextbox_vue_vue_type_template_id_0cc4b332__WEBPACK_IMPORTED_MODULE_0__.render,
  _admintextbox_vue_vue_type_template_id_0cc4b332__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "static/admintextbox.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./static/admintextbox.vue?vue&type=script&lang=js":
/*!*********************************************************!*\
  !*** ./static/admintextbox.vue?vue&type=script&lang=js ***!
  \*********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_admintextbox_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/index.js??vue-loader-options!./admintextbox.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/admintextbox.vue?vue&type=script&lang=js");
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_admintextbox_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./static/admintextbox.vue?vue&type=template&id=0cc4b332":
/*!***************************************************************!*\
  !*** ./static/admintextbox.vue?vue&type=template&id=0cc4b332 ***!
  \***************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_admintextbox_vue_vue_type_template_id_0cc4b332__WEBPACK_IMPORTED_MODULE_0__.render; },
/* harmony export */   staticRenderFns: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_admintextbox_vue_vue_type_template_id_0cc4b332__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns; }
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_admintextbox_vue_vue_type_template_id_0cc4b332__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../node_modules/vue-loader/lib/index.js??vue-loader-options!./admintextbox.vue?vue&type=template&id=0cc4b332 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/admintextbox.vue?vue&type=template&id=0cc4b332");


/***/ }),

/***/ "./static/adminwheeldescription.vue":
/*!******************************************!*\
  !*** ./static/adminwheeldescription.vue ***!
  \******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _adminwheeldescription_vue_vue_type_template_id_4ea7d93d__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./adminwheeldescription.vue?vue&type=template&id=4ea7d93d */ "./static/adminwheeldescription.vue?vue&type=template&id=4ea7d93d");
/* harmony import */ var _adminwheeldescription_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./adminwheeldescription.vue?vue&type=script&lang=js */ "./static/adminwheeldescription.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _adminwheeldescription_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _adminwheeldescription_vue_vue_type_template_id_4ea7d93d__WEBPACK_IMPORTED_MODULE_0__.render,
  _adminwheeldescription_vue_vue_type_template_id_4ea7d93d__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "static/adminwheeldescription.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./static/adminwheeldescription.vue?vue&type=script&lang=js":
/*!******************************************************************!*\
  !*** ./static/adminwheeldescription.vue?vue&type=script&lang=js ***!
  \******************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_adminwheeldescription_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/index.js??vue-loader-options!./adminwheeldescription.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/adminwheeldescription.vue?vue&type=script&lang=js");
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_adminwheeldescription_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./static/adminwheeldescription.vue?vue&type=template&id=4ea7d93d":
/*!************************************************************************!*\
  !*** ./static/adminwheeldescription.vue?vue&type=template&id=4ea7d93d ***!
  \************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_adminwheeldescription_vue_vue_type_template_id_4ea7d93d__WEBPACK_IMPORTED_MODULE_0__.render; },
/* harmony export */   staticRenderFns: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_adminwheeldescription_vue_vue_type_template_id_4ea7d93d__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns; }
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_adminwheeldescription_vue_vue_type_template_id_4ea7d93d__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../node_modules/vue-loader/lib/index.js??vue-loader-options!./adminwheeldescription.vue?vue&type=template&id=4ea7d93d */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/adminwheeldescription.vue?vue&type=template&id=4ea7d93d");


/***/ }),

/***/ "./static/adminwheeltitle.vue":
/*!************************************!*\
  !*** ./static/adminwheeltitle.vue ***!
  \************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _adminwheeltitle_vue_vue_type_template_id_7aa8474e__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./adminwheeltitle.vue?vue&type=template&id=7aa8474e */ "./static/adminwheeltitle.vue?vue&type=template&id=7aa8474e");
/* harmony import */ var _adminwheeltitle_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./adminwheeltitle.vue?vue&type=script&lang=js */ "./static/adminwheeltitle.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _adminwheeltitle_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _adminwheeltitle_vue_vue_type_template_id_7aa8474e__WEBPACK_IMPORTED_MODULE_0__.render,
  _adminwheeltitle_vue_vue_type_template_id_7aa8474e__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "static/adminwheeltitle.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./static/adminwheeltitle.vue?vue&type=script&lang=js":
/*!************************************************************!*\
  !*** ./static/adminwheeltitle.vue?vue&type=script&lang=js ***!
  \************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_adminwheeltitle_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/index.js??vue-loader-options!./adminwheeltitle.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/adminwheeltitle.vue?vue&type=script&lang=js");
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_adminwheeltitle_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./static/adminwheeltitle.vue?vue&type=template&id=7aa8474e":
/*!******************************************************************!*\
  !*** ./static/adminwheeltitle.vue?vue&type=template&id=7aa8474e ***!
  \******************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_adminwheeltitle_vue_vue_type_template_id_7aa8474e__WEBPACK_IMPORTED_MODULE_0__.render; },
/* harmony export */   staticRenderFns: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_adminwheeltitle_vue_vue_type_template_id_7aa8474e__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns; }
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_adminwheeltitle_vue_vue_type_template_id_7aa8474e__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../node_modules/vue-loader/lib/index.js??vue-loader-options!./adminwheeltitle.vue?vue&type=template&id=7aa8474e */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/adminwheeltitle.vue?vue&type=template&id=7aa8474e");


/***/ }),

/***/ "./static/dirtyWordsTextBox.vue":
/*!**************************************!*\
  !*** ./static/dirtyWordsTextBox.vue ***!
  \**************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _dirtyWordsTextBox_vue_vue_type_template_id_8da91ed8__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./dirtyWordsTextBox.vue?vue&type=template&id=8da91ed8 */ "./static/dirtyWordsTextBox.vue?vue&type=template&id=8da91ed8");
/* harmony import */ var _dirtyWordsTextBox_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dirtyWordsTextBox.vue?vue&type=script&lang=js */ "./static/dirtyWordsTextBox.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _dirtyWordsTextBox_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _dirtyWordsTextBox_vue_vue_type_template_id_8da91ed8__WEBPACK_IMPORTED_MODULE_0__.render,
  _dirtyWordsTextBox_vue_vue_type_template_id_8da91ed8__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "static/dirtyWordsTextBox.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./static/dirtyWordsTextBox.vue?vue&type=script&lang=js":
/*!**************************************************************!*\
  !*** ./static/dirtyWordsTextBox.vue?vue&type=script&lang=js ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_dirtyWordsTextBox_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/index.js??vue-loader-options!./dirtyWordsTextBox.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/dirtyWordsTextBox.vue?vue&type=script&lang=js");
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_dirtyWordsTextBox_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./static/dirtyWordsTextBox.vue?vue&type=template&id=8da91ed8":
/*!********************************************************************!*\
  !*** ./static/dirtyWordsTextBox.vue?vue&type=template&id=8da91ed8 ***!
  \********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_dirtyWordsTextBox_vue_vue_type_template_id_8da91ed8__WEBPACK_IMPORTED_MODULE_0__.render; },
/* harmony export */   staticRenderFns: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_dirtyWordsTextBox_vue_vue_type_template_id_8da91ed8__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns; }
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_dirtyWordsTextBox_vue_vue_type_template_id_8da91ed8__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../node_modules/vue-loader/lib/index.js??vue-loader-options!./dirtyWordsTextBox.vue?vue&type=template&id=8da91ed8 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/dirtyWordsTextBox.vue?vue&type=template&id=8da91ed8");


/***/ }),

/***/ "./static/dirtywordsdialog.vue":
/*!*************************************!*\
  !*** ./static/dirtywordsdialog.vue ***!
  \*************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _dirtywordsdialog_vue_vue_type_template_id_88ff76fc__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./dirtywordsdialog.vue?vue&type=template&id=88ff76fc */ "./static/dirtywordsdialog.vue?vue&type=template&id=88ff76fc");
/* harmony import */ var _dirtywordsdialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./dirtywordsdialog.vue?vue&type=script&lang=js */ "./static/dirtywordsdialog.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _dirtywordsdialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _dirtywordsdialog_vue_vue_type_template_id_88ff76fc__WEBPACK_IMPORTED_MODULE_0__.render,
  _dirtywordsdialog_vue_vue_type_template_id_88ff76fc__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "static/dirtywordsdialog.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./static/dirtywordsdialog.vue?vue&type=script&lang=js":
/*!*************************************************************!*\
  !*** ./static/dirtywordsdialog.vue?vue&type=script&lang=js ***!
  \*************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_dirtywordsdialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/index.js??vue-loader-options!./dirtywordsdialog.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/dirtywordsdialog.vue?vue&type=script&lang=js");
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_dirtywordsdialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./static/dirtywordsdialog.vue?vue&type=template&id=88ff76fc":
/*!*******************************************************************!*\
  !*** ./static/dirtywordsdialog.vue?vue&type=template&id=88ff76fc ***!
  \*******************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_dirtywordsdialog_vue_vue_type_template_id_88ff76fc__WEBPACK_IMPORTED_MODULE_0__.render; },
/* harmony export */   staticRenderFns: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_dirtywordsdialog_vue_vue_type_template_id_88ff76fc__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns; }
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_dirtywordsdialog_vue_vue_type_template_id_88ff76fc__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../node_modules/vue-loader/lib/index.js??vue-loader-options!./dirtywordsdialog.vue?vue&type=template&id=88ff76fc */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/dirtywordsdialog.vue?vue&type=template&id=88ff76fc");


/***/ }),

/***/ "./static/pages/wheelReviewPage.vue":
/*!******************************************!*\
  !*** ./static/pages/wheelReviewPage.vue ***!
  \******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wheelReviewPage_vue_vue_type_template_id_650903b8__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./wheelReviewPage.vue?vue&type=template&id=650903b8 */ "./static/pages/wheelReviewPage.vue?vue&type=template&id=650903b8");
/* harmony import */ var _wheelReviewPage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./wheelReviewPage.vue?vue&type=script&lang=js */ "./static/pages/wheelReviewPage.vue?vue&type=script&lang=js");
/* harmony import */ var _wheelReviewPage_vue_vue_type_style_index_0_id_650903b8_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./wheelReviewPage.vue?vue&type=style&index=0&id=650903b8&lang=css */ "./static/pages/wheelReviewPage.vue?vue&type=style&index=0&id=650903b8&lang=css");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");



;


/* normalize component */

var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _wheelReviewPage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _wheelReviewPage_vue_vue_type_template_id_650903b8__WEBPACK_IMPORTED_MODULE_0__.render,
  _wheelReviewPage_vue_vue_type_template_id_650903b8__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "static/pages/wheelReviewPage.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./static/pages/wheelReviewPage.vue?vue&type=script&lang=js":
/*!******************************************************************!*\
  !*** ./static/pages/wheelReviewPage.vue?vue&type=script&lang=js ***!
  \******************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_wheelReviewPage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../../node_modules/vue-loader/lib/index.js??vue-loader-options!./wheelReviewPage.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/wheelReviewPage.vue?vue&type=script&lang=js");
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_wheelReviewPage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./static/pages/wheelReviewPage.vue?vue&type=style&index=0&id=650903b8&lang=css":
/*!**************************************************************************************!*\
  !*** ./static/pages/wheelReviewPage.vue?vue&type=style&index=0&id=650903b8&lang=css ***!
  \**************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_wheelReviewPage_vue_vue_type_style_index_0_id_650903b8_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/mini-css-extract-plugin/dist/loader.js!../../node_modules/css-loader/dist/cjs.js!../../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../../node_modules/vue-loader/lib/index.js??vue-loader-options!./wheelReviewPage.vue?vue&type=style&index=0&id=650903b8&lang=css */ "./node_modules/mini-css-extract-plugin/dist/loader.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/wheelReviewPage.vue?vue&type=style&index=0&id=650903b8&lang=css");
/* harmony import */ var _node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_wheelReviewPage_vue_vue_type_style_index_0_id_650903b8_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_wheelReviewPage_vue_vue_type_style_index_0_id_650903b8_lang_css__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_wheelReviewPage_vue_vue_type_style_index_0_id_650903b8_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = function(key) { return _node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_wheelReviewPage_vue_vue_type_style_index_0_id_650903b8_lang_css__WEBPACK_IMPORTED_MODULE_0__[key]; }.bind(0, __WEBPACK_IMPORT_KEY__)
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);


/***/ }),

/***/ "./static/pages/wheelReviewPage.vue?vue&type=template&id=650903b8":
/*!************************************************************************!*\
  !*** ./static/pages/wheelReviewPage.vue?vue&type=template&id=650903b8 ***!
  \************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_wheelReviewPage_vue_vue_type_template_id_650903b8__WEBPACK_IMPORTED_MODULE_0__.render; },
/* harmony export */   staticRenderFns: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_wheelReviewPage_vue_vue_type_template_id_650903b8__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns; }
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_wheelReviewPage_vue_vue_type_template_id_650903b8__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../../node_modules/vue-loader/lib/index.js??vue-loader-options!./wheelReviewPage.vue?vue&type=template&id=650903b8 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/wheelReviewPage.vue?vue&type=template&id=650903b8");


/***/ }),

/***/ "./static/paymentsdialog.vue":
/*!***********************************!*\
  !*** ./static/paymentsdialog.vue ***!
  \***********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _paymentsdialog_vue_vue_type_template_id_e7228650__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./paymentsdialog.vue?vue&type=template&id=e7228650 */ "./static/paymentsdialog.vue?vue&type=template&id=e7228650");
/* harmony import */ var _paymentsdialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./paymentsdialog.vue?vue&type=script&lang=js */ "./static/paymentsdialog.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _paymentsdialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _paymentsdialog_vue_vue_type_template_id_e7228650__WEBPACK_IMPORTED_MODULE_0__.render,
  _paymentsdialog_vue_vue_type_template_id_e7228650__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "static/paymentsdialog.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./static/paymentsdialog.vue?vue&type=script&lang=js":
/*!***********************************************************!*\
  !*** ./static/paymentsdialog.vue?vue&type=script&lang=js ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_paymentsdialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/index.js??vue-loader-options!./paymentsdialog.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/paymentsdialog.vue?vue&type=script&lang=js");
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_paymentsdialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./static/paymentsdialog.vue?vue&type=template&id=e7228650":
/*!*****************************************************************!*\
  !*** ./static/paymentsdialog.vue?vue&type=template&id=e7228650 ***!
  \*****************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_paymentsdialog_vue_vue_type_template_id_e7228650__WEBPACK_IMPORTED_MODULE_0__.render; },
/* harmony export */   staticRenderFns: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_paymentsdialog_vue_vue_type_template_id_e7228650__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns; }
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_paymentsdialog_vue_vue_type_template_id_e7228650__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../node_modules/vue-loader/lib/index.js??vue-loader-options!./paymentsdialog.vue?vue&type=template&id=e7228650 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/paymentsdialog.vue?vue&type=template&id=e7228650");


/***/ }),

/***/ "./static/usersdialog.vue":
/*!********************************!*\
  !*** ./static/usersdialog.vue ***!
  \********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _usersdialog_vue_vue_type_template_id_080fedbd__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./usersdialog.vue?vue&type=template&id=080fedbd */ "./static/usersdialog.vue?vue&type=template&id=080fedbd");
/* harmony import */ var _usersdialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./usersdialog.vue?vue&type=script&lang=js */ "./static/usersdialog.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _usersdialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _usersdialog_vue_vue_type_template_id_080fedbd__WEBPACK_IMPORTED_MODULE_0__.render,
  _usersdialog_vue_vue_type_template_id_080fedbd__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "static/usersdialog.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./static/usersdialog.vue?vue&type=script&lang=js":
/*!********************************************************!*\
  !*** ./static/usersdialog.vue?vue&type=script&lang=js ***!
  \********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_usersdialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/index.js??vue-loader-options!./usersdialog.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/usersdialog.vue?vue&type=script&lang=js");
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_usersdialog_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./static/usersdialog.vue?vue&type=template&id=080fedbd":
/*!**************************************************************!*\
  !*** ./static/usersdialog.vue?vue&type=template&id=080fedbd ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_usersdialog_vue_vue_type_template_id_080fedbd__WEBPACK_IMPORTED_MODULE_0__.render; },
/* harmony export */   staticRenderFns: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_usersdialog_vue_vue_type_template_id_080fedbd__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns; }
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_usersdialog_vue_vue_type_template_id_080fedbd__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../node_modules/vue-loader/lib/index.js??vue-loader-options!./usersdialog.vue?vue&type=template&id=080fedbd */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/usersdialog.vue?vue&type=template&id=080fedbd");


/***/ })

}]);
//# sourceMappingURL=wheelReviewPage-ce60b3845ba0a4bf70ae.js.map