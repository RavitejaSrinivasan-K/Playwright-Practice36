# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\saucedemo.spec.js >> Verify E2E for SauceDemo
- Location: tests\ui\saucedemo.spec.js:6:1

# Error details

```
Error: toHaveText can be only used with Locator object, was called with _ElementHandle <ref *1> _ElementHandle {
  _events: [Object: null prototype] {},
  _eventsCount: 0,
  _maxListeners: 0,
  _pendingHandlers: Map(0) {},
  _ignoredHandlers: WeakSet { <items unknown> },
  on: [Function: addListener],
  off: [Function: removeListener],
  _objects: Map(0) {},
  _eventToSubscriptionMapping: Map(0) {},
  _wasCollected: false,
  _connection: <ref *2> Connection {
    _events: [Object: null prototype] {},
    _eventsCount: 0,
    _maxListeners: undefined,
    _pendingHandlers: Map(0) {},
    _ignoredHandlers: WeakSet { <items unknown> },
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(25) {
      '' => [Root],
      'browser-type@ebf119fb7af3f0710beeaa7f6d76028f' => [BrowserType2],
      'browser-type@f48995844e69d8719709ac734461defe' => [BrowserType2],
      'browser-type@fdbcab29143ecf02b4e8631dcf89bd14' => [BrowserType2],
      'android@530882c262280ee2f3ab06900918de45' => [Android2],
      'electron@966ea2e37a4afcd2c27f2fd943b0fa26' => [Electron2],
      'localUtils' => [LocalUtils],
      'Playwright' => [Playwright2],
      'browser@d9c4ebcff89377920620b6154c9322e8' => [Browser2],
      'debugger@3a237e8183ca563dbe937215d7895e28' => [Debugger2],
      'tracing@c14319a9b2b891a79fcc26e75e2d91d8' => [Tracing2],
      'request-context@871c01bd1c4a65f664dfa9c191a8b8cf' => [APIRequestContext2],
      'tracing@c53226f403631500068343198c59e214' => [Tracing2],
      'browser-context@75d9231a80d2aa6875223520a3f90f99' => [_BrowserContext],
      'frame@db3ebccbf746190f587b8129f16733ed' => [_Frame],
      'artifact@9a1c608763470b01c5308ada9146fb19' => [Artifact2],
      'page@c28d2cc616a48b17af6eba37c9d26923' => [_Page],
      'request@0bc3295aa2916c85e35b241f84fa9f24' => [_Request],
      'response@3aeb120f7bc0be0a3ce629a0958be2fc' => [_Response],
      'handle@032c32193d7845863c6d1c1c3fa072df' => [_ElementHandle],
      'handle@82507c603eb258e432e48ad8221b1248' => [_ElementHandle],
      'handle@1f56518748e5d46c0c43363d42c71c77' => [_ElementHandle],
      'handle@e2e5b67e8fac204b4f4d1f86346ea02d' => [_ElementHandle],
      'handle@32d7fd49dd8cf2690b1306f4d882d9d4' => [Circular *1],
      'handle@1beb18e6208fd3dddea39c4b5c7ec792' => [_ElementHandle]
    },
    onmessage: [Function (anonymous)],
    _nextCallId: [Function (anonymous)],
    _callbacks: Map(0) {},
    _isRemote: false,
    _rawBuffers: true,
    _tracingCount: 2,
    _objectFactories: Map(32) {
      'Android' => [Function: Android],
      'AndroidDevice' => [Function: AndroidDevice],
      'AndroidSocket' => [Function: AndroidSocket],
      'APIRequestContext' => [Function: APIRequestContext],
      'Artifact' => [Function: Artifact],
      'BindingCall' => [Function: BindingCall],
      'Browser' => [Function: Browser],
      'BrowserContext' => [Function: BrowserContext],
      'BrowserType' => [Function: BrowserType],
      'CDPSession' => [Function: CDPSession],
      'Debugger' => [Function: Debugger],
      'Dialog' => [Function: Dialog],
      'Disposable' => [Function: Disposable],
      'Electron' => [Function: Electron],
      'ElectronApplication' => [Function: ElectronApplication],
      'ElementHandle' => [Function: ElementHandle],
      'Frame' => [Function: Frame],
      'JSHandle' => [Function: JSHandle],
      'JsonPipe' => [Function: JsonPipe],
      'LocalUtils' => [Function: LocalUtils],
      'Page' => [Function: Page],
      'Playwright' => [Function: Playwright],
      'Request' => [Function: Request],
      'Response' => [Function: Response],
      'Route' => [Function: Route],
      'Stream' => [Function: Stream],
      'SocksSupport' => [Function: SocksSupport],
      'Tracing' => [Function: Tracing],
      'WebSocket' => [Function: WebSocket],
      'WebSocketRoute' => [Function: WebSocketRoute],
      'Worker' => [Function: Worker],
      'WritableStream' => [Function: WritableStream]
    },
    _instrumentation: {},
    _localUtils: LocalUtils {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: Map(0) {},
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Circular *2],
      _type: 'LocalUtils',
      _guid: 'localUtils',
      _parent: [Root],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      devices: [Object]
    },
    _rootObject: Root {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: Map(0) {},
      _wasCollected: false,
      _connection: [Circular *2],
      _type: 'Root',
      _guid: '',
      _parent: undefined,
      _instrumentation: {},
      _channel: [EventEmitter2],
      _initializer: {}
    },
    headers: [],
    toImpl: [Function (anonymous)]
  },
  _type: 'ElementHandle',
  _guid: 'handle@32d7fd49dd8cf2690b1306f4d882d9d4',
  _parent: <ref *3> _Frame {
    _events: [Object: null prototype] {},
    _eventsCount: 0,
    _maxListeners: 0,
    _pendingHandlers: Map(0) {},
    _ignoredHandlers: WeakSet { <items unknown> },
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(6) {
      'handle@032c32193d7845863c6d1c1c3fa072df' => [_ElementHandle],
      'handle@82507c603eb258e432e48ad8221b1248' => [_ElementHandle],
      'handle@1f56518748e5d46c0c43363d42c71c77' => [_ElementHandle],
      'handle@e2e5b67e8fac204b4f4d1f86346ea02d' => [_ElementHandle],
      'handle@32d7fd49dd8cf2690b1306f4d882d9d4' => [Circular *1],
      'handle@1beb18e6208fd3dddea39c4b5c7ec792' => [_ElementHandle]
    },
    _eventToSubscriptionMapping: Map(0) {},
    _wasCollected: false,
    _connection: <ref *2> Connection {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      onmessage: [Function (anonymous)],
      _nextCallId: [Function (anonymous)],
      _callbacks: Map(0) {},
      _isRemote: false,
      _rawBuffers: true,
      _tracingCount: 2,
      _objectFactories: [Map],
      _instrumentation: {},
      _localUtils: [LocalUtils],
      _rootObject: [Root],
      headers: [],
      toImpl: [Function (anonymous)]
    },
    _type: 'Frame',
    _guid: 'frame@db3ebccbf746190f587b8129f16733ed',
    _parent: _Page {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: [Map],
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Page',
      _guid: 'page@c28d2cc616a48b17af6eba37c9d26923',
      _parent: [_BrowserContext],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _browserContext: [_BrowserContext],
      _ownedContext: undefined,
      _apiName: 'Page',
      _mainFrame: [Circular *3],
      _frames: [Set],
      _workers: Set(0) {},
      _closed: false,
      _closedOrCrashedScope: [LongStandingScope],
      _viewportSize: [Object],
      _routes: [],
      _webSocketRoutes: [],
      coverage: [Coverage],
      keyboard: [Keyboard2],
      mouse: [Mouse2],
      request: [APIRequestContext2],
      touchscreen: [Touchscreen2],
      clock: [Clock2],
      screencast: [Screencast2],
      localStorage: [WebStorage],
      sessionStorage: [WebStorage],
      webmcp: [WebMCP2],
      _bindings: Map(0) {},
      _timeoutSettings: [TimeoutSettings],
      _video: [Video],
      _opener: null,
      _closeReason: undefined,
      _closeWasCalled: false,
      _harRouters: [],
      _locatorHandlers: Map(0) {},
      _evaluateCallbacks: []
    },
    _instrumentation: {},
    _logger: undefined,
    _channel: EventEmitter2 {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Circular *3]
    },
    _initializer: { url: 'about:blank', name: '', loadStates: [Array] },
    _eventEmitter: EventEmitter2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener]
    },
    _loadStates: Set(4) { 'commit', 'domcontentloaded', 'load', 'networkidle' },
    _parentFrame: null,
    _url: 'https://www.saucedemo.com/inventory-item.html?id=4',
    _name: '',
    _detached: false,
    _childFrames: Set(0) {},
    _page: _Page {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: [Map],
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Page',
      _guid: 'page@c28d2cc616a48b17af6eba37c9d26923',
      _parent: [_BrowserContext],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _browserContext: [_BrowserContext],
      _ownedContext: undefined,
      _apiName: 'Page',
      _mainFrame: [Circular *3],
      _frames: [Set],
      _workers: Set(0) {},
      _closed: false,
      _closedOrCrashedScope: [LongStandingScope],
      _viewportSize: [Object],
      _routes: [],
      _webSocketRoutes: [],
      coverage: [Coverage],
      keyboard: [Keyboard2],
      mouse: [Mouse2],
      request: [APIRequestContext2],
      touchscreen: [Touchscreen2],
      clock: [Clock2],
      screencast: [Screencast2],
      localStorage: [WebStorage],
      sessionStorage: [WebStorage],
      webmcp: [WebMCP2],
      _bindings: Map(0) {},
      _timeoutSettings: [TimeoutSettings],
      _video: [Video],
      _opener: null,
      _closeReason: undefined,
      _closeWasCalled: false,
      _harRouters: [],
      _locatorHandlers: Map(0) {},
      _evaluateCallbacks: []
    },
    webmcp: WebMCP2 { _frame: [Circular *3] }
  },
  _instrumentation: {},
  _logger: undefined,
  _channel: EventEmitter2 {
    _events: [Object: null prototype] { previewUpdated: [Function (anonymous)] },
    _eventsCount: 1,
    _maxListeners: undefined,
    _pendingHandlers: Map(0) {},
    _ignoredHandlers: WeakSet { <items unknown> },
    on: [Function: addListener],
    off: [Function: removeListener],
    _object: [Circular *1]
  },
  _initializer: { preview: 'JSHandle@node' },
  _preview: 'JSHandle@<div class="inventory_item_name " data-test="inventory-item-name">Sauce Labs Backpack</div>',
  _frame: <ref *3> _Frame {
    _events: [Object: null prototype] {},
    _eventsCount: 0,
    _maxListeners: 0,
    _pendingHandlers: Map(0) {},
    _ignoredHandlers: WeakSet { <items unknown> },
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(6) {
      'handle@032c32193d7845863c6d1c1c3fa072df' => [_ElementHandle],
      'handle@82507c603eb258e432e48ad8221b1248' => [_ElementHandle],
      'handle@1f56518748e5d46c0c43363d42c71c77' => [_ElementHandle],
      'handle@e2e5b67e8fac204b4f4d1f86346ea02d' => [_ElementHandle],
      'handle@32d7fd49dd8cf2690b1306f4d882d9d4' => [Circular *1],
      'handle@1beb18e6208fd3dddea39c4b5c7ec792' => [_ElementHandle]
    },
    _eventToSubscriptionMapping: Map(0) {},
    _wasCollected: false,
    _connection: <ref *2> Connection {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      onmessage: [Function (anonymous)],
      _nextCallId: [Function (anonymous)],
      _callbacks: Map(0) {},
      _isRemote: false,
      _rawBuffers: true,
      _tracingCount: 2,
      _objectFactories: [Map],
      _instrumentation: {},
      _localUtils: [LocalUtils],
      _rootObject: [Root],
      headers: [],
      toImpl: [Function (anonymous)]
    },
    _type: 'Frame',
    _guid: 'frame@db3ebccbf746190f587b8129f16733ed',
    _parent: _Page {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: [Map],
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Page',
      _guid: 'page@c28d2cc616a48b17af6eba37c9d26923',
      _parent: [_BrowserContext],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _browserContext: [_BrowserContext],
      _ownedContext: undefined,
      _apiName: 'Page',
      _mainFrame: [Circular *3],
      _frames: [Set],
      _workers: Set(0) {},
      _closed: false,
      _closedOrCrashedScope: [LongStandingScope],
      _viewportSize: [Object],
      _routes: [],
      _webSocketRoutes: [],
      coverage: [Coverage],
      keyboard: [Keyboard2],
      mouse: [Mouse2],
      request: [APIRequestContext2],
      touchscreen: [Touchscreen2],
      clock: [Clock2],
      screencast: [Screencast2],
      localStorage: [WebStorage],
      sessionStorage: [WebStorage],
      webmcp: [WebMCP2],
      _bindings: Map(0) {},
      _timeoutSettings: [TimeoutSettings],
      _video: [Video],
      _opener: null,
      _closeReason: undefined,
      _closeWasCalled: false,
      _harRouters: [],
      _locatorHandlers: Map(0) {},
      _evaluateCallbacks: []
    },
    _instrumentation: {},
    _logger: undefined,
    _channel: EventEmitter2 {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: undefined,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _object: [Circular *3]
    },
    _initializer: { url: 'about:blank', name: '', loadStates: [Array] },
    _eventEmitter: EventEmitter2 {
      _events: [Object: null prototype] {},
      _eventsCount: 0,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener]
    },
    _loadStates: Set(4) { 'commit', 'domcontentloaded', 'load', 'networkidle' },
    _parentFrame: null,
    _url: 'https://www.saucedemo.com/inventory-item.html?id=4',
    _name: '',
    _detached: false,
    _childFrames: Set(0) {},
    _page: _Page {
      _events: [Object: null prototype],
      _eventsCount: 2,
      _maxListeners: 0,
      _pendingHandlers: Map(0) {},
      _ignoredHandlers: [WeakSet],
      on: [Function: addListener],
      off: [Function: removeListener],
      _objects: [Map],
      _eventToSubscriptionMapping: [Map],
      _wasCollected: false,
      _connection: [Connection],
      _type: 'Page',
      _guid: 'page@c28d2cc616a48b17af6eba37c9d26923',
      _parent: [_BrowserContext],
      _instrumentation: {},
      _logger: undefined,
      _channel: [EventEmitter2],
      _initializer: [Object],
      _browserContext: [_BrowserContext],
      _ownedContext: undefined,
      _apiName: 'Page',
      _mainFrame: [Circular *3],
      _frames: [Set],
      _workers: Set(0) {},
      _closed: false,
      _closedOrCrashedScope: [LongStandingScope],
      _viewportSize: [Object],
      _routes: [],
      _webSocketRoutes: [],
      coverage: [Coverage],
      keyboard: [Keyboard2],
      mouse: [Mouse2],
      request: [APIRequestContext2],
      touchscreen: [Touchscreen2],
      clock: [Clock2],
      screencast: [Screencast2],
      localStorage: [WebStorage],
      sessionStorage: [WebStorage],
      webmcp: [WebMCP2],
      _bindings: Map(0) {},
      _timeoutSettings: [TimeoutSettings],
      _video: [Video],
      _opener: null,
      _closeReason: undefined,
      _closeWasCalled: false,
      _harRouters: [],
      _locatorHandlers: Map(0) {},
      _evaluateCallbacks: []
    },
    webmcp: WebMCP2 { _frame: [Circular *3] }
  },
  _elementChannel: EventEmitter2 {
    _events: [Object: null prototype] { previewUpdated: [Function (anonymous)] },
    _eventsCount: 1,
    _maxListeners: undefined,
    _pendingHandlers: Map(0) {},
    _ignoredHandlers: WeakSet { <items unknown> },
    on: [Function: addListener],
    off: [Function: removeListener],
    _object: [Circular *1]
  }
}
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - banner [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e10]: Swag Labs
        - button "Cart, empty" [ref=e13]
      - button "Back to products" [ref=e16] [cursor=pointer]
    - main [ref=e17]:
      - generic [ref=e19]:
        - img "Sauce Labs Backpack" [ref=e21]
        - generic [ref=e22]:
          - generic [ref=e23]: Sauce Labs Backpack
          - generic [ref=e24]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
          - generic [ref=e25]: $29.99
          - button "Add to cart" [ref=e26] [cursor=pointer]
  - contentinfo [ref=e27]:
    - list [ref=e28]:
      - listitem [ref=e29]:
        - link "X" [ref=e30] [cursor=pointer]:
          - /url: https://x.com/saucelabs
      - listitem [ref=e31]:
        - link "Facebook" [ref=e32] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e33]:
        - link "LinkedIn" [ref=e34] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e35]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | 
  2  | import { expect } from "@playwright/test"
  3  | 
  4  | 
  5  | export class InventoryPage{
  6  | 
  7  |     constructor(page) {
  8  |         this.page = page
  9  | 
  10 |         this.productItems = page.locator('[class="inventory_item_name "]')
  11 |         this.productPrices = page.locator('[class="inventory_item_price"]')
  12 |         this.productSort  = page.locator('[data-test="product-sort-container"]')
  13 |         this.addToCartBtn = page.locator('[id="add-to-cart"]')
  14 |         this.cartIconBtn  = page.locator('[data-test="shopping-cart-link"]')
  15 | 
  16 |     }
  17 | 
  18 |     async printProducts(){
  19 | 
  20 |         const productsCount = await this.productItems.count()
  21 |         console.log("Overall Products Count :" , productsCount)
  22 | 
  23 |         for(let i=0; i < await productsCount ; i++){
  24 | 
  25 |             const productsName = await this.productItems.nth(i).innerText()
  26 |             console.log(productsName)
  27 | 
  28 |             const productsPrice = await this.productPrices.nth(i).innerText()
  29 |             console.log(productsPrice)
  30 | 
  31 |         }
  32 | 
  33 |     }
  34 | 
  35 |     async sortProducts(){
  36 |         await this.productSort.selectOption("Price (low to high)")
  37 |     }
  38 | 
  39 |     async verifyVisibility(){
  40 |         await expect(this.productSort).toBeVisible()
  41 |     }
  42 | 
  43 | 
  44 |     async productAddToCart(){
  45 | 
  46 |        const productsList = await this.page.$$('[class="inventory_item_name "]')
  47 | 
  48 |        for (const element of productsList) {
  49 |         const prodtext = await element.textContent()
  50 | 
  51 |         if( prodtext == "Sauce Labs Backpack"  || prodtext === "Sauce Labs Fleece Jacket"){
  52 |             await element.click()
> 53 |             await expect(element).toHaveText(prodtext)
     |                                   ^ Error: toHaveText can be only used with Locator object, was called with _ElementHandle <ref *1> _ElementHandle {
  54 |             await this.addToCartBtn.click()
  55 |             await this.page.waitForTimeout(1500)
  56 |             await this.page.goBack()
  57 |         }
  58 |        }
  59 | 
  60 | 
  61 |     }
  62 | 
  63 | 
  64 |     async cartOption(){
  65 |         await this.cartIconBtn.click()
  66 |         await  this.page.waitForTimeout(3000)
  67 |     }
  68 | 
  69 | 
  70 | 
  71 | 
  72 | }
  73 | 
  74 | 
  75 | 
```