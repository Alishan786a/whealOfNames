(self["webpackChunkwheel_spinner"] = self["webpackChunkwheel_spinner"] || []).push([["faqPage"],{

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/faqTabs.vue?vue&type=script&lang=js":
/*!*****************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/faqTabs.vue?vue&type=script&lang=js ***!
  \*****************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _heroNumber_vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./heroNumber.vue */ "./static/heroNumber.vue");

/* harmony default export */ __webpack_exports__["default"] = ({
  components: {
    heroNumber: _heroNumber_vue__WEBPACK_IMPORTED_MODULE_0__["default"]
  },
  data: function data() {
    return {
      activeTabInternal: 0,
      tabs: [{
        name: 'welcome',
        pos: 0
      }, {
        name: 'ads',
        pos: 1
      }, {
        name: 'behavior',
        pos: 2
      }, {
        name: 'business',
        pos: 3
      }, {
        name: 'changelog',
        pos: 4
      }, {
        name: 'constraints',
        pos: 5
      }, {
        name: 'credits',
        pos: 6
      }, {
        name: 'embed',
        pos: 7
      }, {
        name: 'how-to',
        pos: 8
      }, {
        name: 'randomness',
        pos: 9
      }, {
        name: 'saving',
        pos: 10
      }, {
        name: 'sharing',
        pos: 11
      }, {
        name: 'sound',
        pos: 12
      }, {
        name: 'sustainability',
        pos: 13
      }, {
        name: 'terms',
        pos: 14
      }],
      changelog: [{
        version: '...',
        date: '...',
        text: '...'
      }]
    };
  },
  computed: {
    activeTab: {
      get: function get() {
        return this.activeTabInternal;
      },
      set: function set(newValue) {
        var tab = this.tabs.find(function (t) {
          return t.pos == newValue;
        });
        if (tab) {
          this.$router.push("/faq/".concat(tab.name));
          this.activeTabInternal = newValue;
        }
      }
    }
  },
  mounted: function mounted() {
    var _this = this;
    var tab = this.tabs.find(function (t) {
      return t.name == _this.$route.params.section;
    });
    this.activeTabInternal = tab ? tab.pos : 0;
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/heroNumber.vue?vue&type=script&lang=js":
/*!********************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/heroNumber.vue?vue&type=script&lang=js ***!
  \********************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ({
  props: {
    header: String,
    description: String
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/faqPage.vue?vue&type=script&lang=js":
/*!***********************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/faqPage.vue?vue&type=script&lang=js ***!
  \***********************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _simpletoolbar_vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../simpletoolbar.vue */ "./static/simpletoolbar.vue");
/* harmony import */ var _faqTabs_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../faqTabs.vue */ "./static/faqTabs.vue");


/* harmony default export */ __webpack_exports__["default"] = ({
  components: {
    simpletoolbar: _simpletoolbar_vue__WEBPACK_IMPORTED_MODULE_0__["default"],
    faqTabs: _faqTabs_vue__WEBPACK_IMPORTED_MODULE_1__["default"]
  },
  mounted: function mounted() {
    document.title = 'FAQ';
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/simpletoolbar.vue?vue&type=script&lang=js":
/*!***********************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/simpletoolbar.vue?vue&type=script&lang=js ***!
  \***********************************************************************************************************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Util_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Util.js */ "./static/Util.js");
/* harmony import */ var vuex__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vuex */ "./node_modules/vuex/dist/vuex.esm.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }


/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      toolbarBrand: window.location.host
    };
  },
  computed: _objectSpread({}, (0,vuex__WEBPACK_IMPORTED_MODULE_1__.mapGetters)(['version'])),
  methods: {
    goBackToMainPage: function goBackToMainPage() {
      this.$router.push("/".concat(_Util_js__WEBPACK_IMPORTED_MODULE_0__.getNonEnglishLocale(this.$i18n.locale)));
    },
    openFeedbackForm: function openFeedbackForm() {
      var url = _Util_js__WEBPACK_IMPORTED_MODULE_0__.getFeedbackFormUrl(navigator.userAgent, this.version);
      window.open(url, '_new');
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/faqTabs.vue?vue&type=template&id=0957bebe&scoped=true":
/*!****************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/faqTabs.vue?vue&type=template&id=0957bebe&scoped=true ***!
  \****************************************************************************************************************************************************************************************************************************************************************************/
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
  return _c("b-tabs", {
    attrs: {
      vertical: "",
      type: "is-boxed"
    },
    model: {
      value: _vm.activeTab,
      callback: function callback($$v) {
        _vm.activeTab = $$v;
      },
      expression: "activeTab"
    }
  }, [_c("b-tab-item", {
    attrs: {
      label: "Welcome"
    }
  }, [_c("div", {
    staticClass: "content"
  }, [_vm._v("\n      ...\n    ")])]), _vm._v(" "), _c("b-tab-item", {
    attrs: {
      label: "Ads"
    }
  }, [_c("div", {
    staticClass: "content"
  }, [_vm._v("\n      ...\n    ")])]), _vm._v(" "), _c("b-tab-item", {
    attrs: {
      label: "Behavior"
    }
  }, [_c("div", {
    staticClass: "content"
  }, [_vm._v("\n      ...\n    ")])]), _vm._v(" "), _c("b-tab-item", {
    attrs: {
      label: "Business"
    }
  }, [_c("div", {
    staticClass: "content"
  }, [_vm._v("\n      ...\n    ")])]), _vm._v(" "), _c("b-tab-item", {
    attrs: {
      label: "Changelog"
    }
  }, [_c("div", {
    staticClass: "content"
  }, [_vm._v("\n      ...\n    ")])]), _vm._v(" "), _c("b-tab-item", {
    attrs: {
      label: "Constraints"
    }
  }, [_c("div", {
    staticClass: "content"
  }, [_vm._v("\n      ...\n    ")])]), _vm._v(" "), _c("b-tab-item", {
    attrs: {
      label: "Credits"
    }
  }, [_c("div", {
    staticClass: "content"
  }, [_vm._v("\n      ...\n    ")])]), _vm._v(" "), _c("b-tab-item", {
    attrs: {
      label: "Embed"
    }
  }, [_c("div", {
    staticClass: "content"
  }, [_vm._v("\n      ...\n    ")])]), _vm._v(" "), _c("b-tab-item", {
    attrs: {
      label: "How to"
    }
  }, [_c("div", {
    staticClass: "content"
  }, [_vm._v("\n      ...\n    ")])]), _vm._v(" "), _c("b-tab-item", {
    attrs: {
      label: "Randomness"
    }
  }, [_c("div", {
    staticClass: "content"
  }, [_vm._v("\n      ...\n    ")])]), _vm._v(" "), _c("b-tab-item", {
    attrs: {
      label: "Saving"
    }
  }, [_c("div", {
    staticClass: "content"
  }, [_vm._v("\n      ...\n    ")])]), _vm._v(" "), _c("b-tab-item", {
    attrs: {
      label: "Sharing"
    }
  }, [_c("div", {
    staticClass: "content"
  }, [_vm._v("\n      ...\n    ")])]), _vm._v(" "), _c("b-tab-item", {
    attrs: {
      label: "Sound"
    }
  }, [_c("div", {
    staticClass: "content"
  }, [_vm._v("\n      ...\n    ")])]), _vm._v(" "), _c("b-tab-item", {
    attrs: {
      label: "Sustainability"
    }
  }, [_vm._v("\n    ...\n  ")]), _vm._v(" "), _c("b-tab-item", {
    attrs: {
      label: "Terms"
    }
  }, [_c("div", {
    staticClass: "content"
  }, [_vm._v("\n      ...\n    ")])])], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/heroNumber.vue?vue&type=template&id=a3199ef4&scoped=true":
/*!*******************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/heroNumber.vue?vue&type=template&id=a3199ef4&scoped=true ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************/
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
  return _c("div", [_c("div", [_c("p", {
    staticClass: "is-size-2 has-text-centered",
    staticStyle: {
      color: "#34a853"
    }
  }, [_vm._v("\n      " + _vm._s(_vm.header) + "\n    ")]), _vm._v(" "), _c("p", {
    staticClass: "has-text-centered"
  }, [_vm._v("\n      " + _vm._s(_vm.description) + "\n    ")])])]);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/faqPage.vue?vue&type=template&id=2d17d1a7":
/*!**********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/faqPage.vue?vue&type=template&id=2d17d1a7 ***!
  \**********************************************************************************************************************************************************************************************************************************************************************/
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
  return _c("div", [_c("simpletoolbar"), _vm._v(" "), _c("br"), _vm._v(" "), _c("faq-tabs")], 1);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/simpletoolbar.vue?vue&type=template&id=159adf94":
/*!**********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/simpletoolbar.vue?vue&type=template&id=159adf94 ***!
  \**********************************************************************************************************************************************************************************************************************************************************************/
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
  return _c("b-navbar", {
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
      click: _vm.goBackToMainPage
    }
  }, [_c("i", {
    staticClass: "fa fa-arrow-left"
  }), _vm._v(" " + _vm._s(_vm.toolbarBrand) + "\n    ")])], 1), _vm._v(" "), _c("template", {
    slot: "end"
  }, [_c("b-navbar-item", {
    on: {
      click: _vm.openFeedbackForm
    }
  }, [_c("i", {
    staticClass: "fa fa-comment fa-fw"
  }), _vm._v(" Feedback\n    ")])], 1)], 2);
};
var staticRenderFns = [];
render._withStripped = true;


/***/ }),

/***/ "./node_modules/mini-css-extract-plugin/dist/loader.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/faqTabs.vue?vue&type=style&index=0&id=0957bebe&scoped=true&lang=css":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/faqTabs.vue?vue&type=style&index=0&id=0957bebe&scoped=true&lang=css ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ (function() {

// extracted by mini-css-extract-plugin

/***/ }),

/***/ "./static/faqTabs.vue":
/*!****************************!*\
  !*** ./static/faqTabs.vue ***!
  \****************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _faqTabs_vue_vue_type_template_id_0957bebe_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./faqTabs.vue?vue&type=template&id=0957bebe&scoped=true */ "./static/faqTabs.vue?vue&type=template&id=0957bebe&scoped=true");
/* harmony import */ var _faqTabs_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./faqTabs.vue?vue&type=script&lang=js */ "./static/faqTabs.vue?vue&type=script&lang=js");
/* harmony import */ var _faqTabs_vue_vue_type_style_index_0_id_0957bebe_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./faqTabs.vue?vue&type=style&index=0&id=0957bebe&scoped=true&lang=css */ "./static/faqTabs.vue?vue&type=style&index=0&id=0957bebe&scoped=true&lang=css");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");



;


/* normalize component */

var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _faqTabs_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _faqTabs_vue_vue_type_template_id_0957bebe_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render,
  _faqTabs_vue_vue_type_template_id_0957bebe_scoped_true__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  "0957bebe",
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "static/faqTabs.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./static/faqTabs.vue?vue&type=script&lang=js":
/*!****************************************************!*\
  !*** ./static/faqTabs.vue?vue&type=script&lang=js ***!
  \****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_faqTabs_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/index.js??vue-loader-options!./faqTabs.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/faqTabs.vue?vue&type=script&lang=js");
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_faqTabs_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./static/faqTabs.vue?vue&type=style&index=0&id=0957bebe&scoped=true&lang=css":
/*!************************************************************************************!*\
  !*** ./static/faqTabs.vue?vue&type=style&index=0&id=0957bebe&scoped=true&lang=css ***!
  \************************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_faqTabs_vue_vue_type_style_index_0_id_0957bebe_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/mini-css-extract-plugin/dist/loader.js!../node_modules/css-loader/dist/cjs.js!../node_modules/vue-loader/lib/loaders/stylePostLoader.js!../node_modules/vue-loader/lib/index.js??vue-loader-options!./faqTabs.vue?vue&type=style&index=0&id=0957bebe&scoped=true&lang=css */ "./node_modules/mini-css-extract-plugin/dist/loader.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/faqTabs.vue?vue&type=style&index=0&id=0957bebe&scoped=true&lang=css");
/* harmony import */ var _node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_faqTabs_vue_vue_type_style_index_0_id_0957bebe_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_faqTabs_vue_vue_type_style_index_0_id_0957bebe_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_faqTabs_vue_vue_type_style_index_0_id_0957bebe_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== "default") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = function(key) { return _node_modules_mini_css_extract_plugin_dist_loader_js_node_modules_css_loader_dist_cjs_js_node_modules_vue_loader_lib_loaders_stylePostLoader_js_node_modules_vue_loader_lib_index_js_vue_loader_options_faqTabs_vue_vue_type_style_index_0_id_0957bebe_scoped_true_lang_css__WEBPACK_IMPORTED_MODULE_0__[key]; }.bind(0, __WEBPACK_IMPORT_KEY__)
/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);


/***/ }),

/***/ "./static/faqTabs.vue?vue&type=template&id=0957bebe&scoped=true":
/*!**********************************************************************!*\
  !*** ./static/faqTabs.vue?vue&type=template&id=0957bebe&scoped=true ***!
  \**********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_faqTabs_vue_vue_type_template_id_0957bebe_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render; },
/* harmony export */   staticRenderFns: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_faqTabs_vue_vue_type_template_id_0957bebe_scoped_true__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns; }
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_faqTabs_vue_vue_type_template_id_0957bebe_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../node_modules/vue-loader/lib/index.js??vue-loader-options!./faqTabs.vue?vue&type=template&id=0957bebe&scoped=true */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/faqTabs.vue?vue&type=template&id=0957bebe&scoped=true");


/***/ }),

/***/ "./static/heroNumber.vue":
/*!*******************************!*\
  !*** ./static/heroNumber.vue ***!
  \*******************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _heroNumber_vue_vue_type_template_id_a3199ef4_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./heroNumber.vue?vue&type=template&id=a3199ef4&scoped=true */ "./static/heroNumber.vue?vue&type=template&id=a3199ef4&scoped=true");
/* harmony import */ var _heroNumber_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./heroNumber.vue?vue&type=script&lang=js */ "./static/heroNumber.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _heroNumber_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _heroNumber_vue_vue_type_template_id_a3199ef4_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render,
  _heroNumber_vue_vue_type_template_id_a3199ef4_scoped_true__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  "a3199ef4",
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "static/heroNumber.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./static/heroNumber.vue?vue&type=script&lang=js":
/*!*******************************************************!*\
  !*** ./static/heroNumber.vue?vue&type=script&lang=js ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_heroNumber_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/index.js??vue-loader-options!./heroNumber.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/heroNumber.vue?vue&type=script&lang=js");
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_heroNumber_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./static/heroNumber.vue?vue&type=template&id=a3199ef4&scoped=true":
/*!*************************************************************************!*\
  !*** ./static/heroNumber.vue?vue&type=template&id=a3199ef4&scoped=true ***!
  \*************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_heroNumber_vue_vue_type_template_id_a3199ef4_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render; },
/* harmony export */   staticRenderFns: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_heroNumber_vue_vue_type_template_id_a3199ef4_scoped_true__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns; }
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_heroNumber_vue_vue_type_template_id_a3199ef4_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../node_modules/vue-loader/lib/index.js??vue-loader-options!./heroNumber.vue?vue&type=template&id=a3199ef4&scoped=true */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/heroNumber.vue?vue&type=template&id=a3199ef4&scoped=true");


/***/ }),

/***/ "./static/pages/faqPage.vue":
/*!**********************************!*\
  !*** ./static/pages/faqPage.vue ***!
  \**********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _faqPage_vue_vue_type_template_id_2d17d1a7__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./faqPage.vue?vue&type=template&id=2d17d1a7 */ "./static/pages/faqPage.vue?vue&type=template&id=2d17d1a7");
/* harmony import */ var _faqPage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./faqPage.vue?vue&type=script&lang=js */ "./static/pages/faqPage.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _faqPage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _faqPage_vue_vue_type_template_id_2d17d1a7__WEBPACK_IMPORTED_MODULE_0__.render,
  _faqPage_vue_vue_type_template_id_2d17d1a7__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "static/pages/faqPage.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./static/pages/faqPage.vue?vue&type=script&lang=js":
/*!**********************************************************!*\
  !*** ./static/pages/faqPage.vue?vue&type=script&lang=js ***!
  \**********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_faqPage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../../node_modules/vue-loader/lib/index.js??vue-loader-options!./faqPage.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/faqPage.vue?vue&type=script&lang=js");
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_faqPage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./static/pages/faqPage.vue?vue&type=template&id=2d17d1a7":
/*!****************************************************************!*\
  !*** ./static/pages/faqPage.vue?vue&type=template&id=2d17d1a7 ***!
  \****************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_faqPage_vue_vue_type_template_id_2d17d1a7__WEBPACK_IMPORTED_MODULE_0__.render; },
/* harmony export */   staticRenderFns: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_faqPage_vue_vue_type_template_id_2d17d1a7__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns; }
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_faqPage_vue_vue_type_template_id_2d17d1a7__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../../node_modules/vue-loader/lib/index.js??vue-loader-options!./faqPage.vue?vue&type=template&id=2d17d1a7 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/pages/faqPage.vue?vue&type=template&id=2d17d1a7");


/***/ }),

/***/ "./static/simpletoolbar.vue":
/*!**********************************!*\
  !*** ./static/simpletoolbar.vue ***!
  \**********************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _simpletoolbar_vue_vue_type_template_id_159adf94__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./simpletoolbar.vue?vue&type=template&id=159adf94 */ "./static/simpletoolbar.vue?vue&type=template&id=159adf94");
/* harmony import */ var _simpletoolbar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./simpletoolbar.vue?vue&type=script&lang=js */ "./static/simpletoolbar.vue?vue&type=script&lang=js");
/* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */
;
var component = (0,_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _simpletoolbar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  _simpletoolbar_vue_vue_type_template_id_159adf94__WEBPACK_IMPORTED_MODULE_0__.render,
  _simpletoolbar_vue_vue_type_template_id_159adf94__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) // removed by dead control flow
{ var api; }
component.options.__file = "static/simpletoolbar.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./static/simpletoolbar.vue?vue&type=script&lang=js":
/*!**********************************************************!*\
  !*** ./static/simpletoolbar.vue?vue&type=script&lang=js ***!
  \**********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_simpletoolbar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/index.js??vue-loader-options!./simpletoolbar.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/simpletoolbar.vue?vue&type=script&lang=js");
 /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_index_js_vue_loader_options_simpletoolbar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./static/simpletoolbar.vue?vue&type=template&id=159adf94":
/*!****************************************************************!*\
  !*** ./static/simpletoolbar.vue?vue&type=template&id=159adf94 ***!
  \****************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   render: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_simpletoolbar_vue_vue_type_template_id_159adf94__WEBPACK_IMPORTED_MODULE_0__.render; },
/* harmony export */   staticRenderFns: function() { return /* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_simpletoolbar_vue_vue_type_template_id_159adf94__WEBPACK_IMPORTED_MODULE_0__.staticRenderFns; }
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_node_modules_vue_loader_lib_loaders_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_lib_index_js_vue_loader_options_simpletoolbar_vue_vue_type_template_id_159adf94__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!../node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!../node_modules/vue-loader/lib/index.js??vue-loader-options!./simpletoolbar.vue?vue&type=template&id=159adf94 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/lib/loaders/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/lib/index.js??vue-loader-options!./static/simpletoolbar.vue?vue&type=template&id=159adf94");


/***/ })

}]);
//# sourceMappingURL=faqPage-622205ee41aa6d50b035.js.map