# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\saucedemo.spec.js >> Verify E2E for SauceDemo
- Location: tests\ui\saucedemo.spec.js:6:1

# Error details

```
Error: toBeVisible can be only used with Locator object, was called with _ElementHandle <ref *1> _ElementHandle {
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
      'browser-type@27e42df17dd660684a96d83a468c3dcb' => [BrowserType2],
      'browser-type@7e2eb7a374fe49aceffd4b9382ceb807' => [BrowserType2],
      'browser-type@7ddfc3a07877a6932f009e9d1a8f5728' => [BrowserType2],
      'android@e15eb5727ba02bdeab9a9c6743adbb07' => [Android2],
      'electron@16d94629591043a5600cd53ef689e725' => [Electron2],
      'localUtils' => [LocalUtils],
      'Playwright' => [Playwright2],
      'browser@cf937ee1180f0dcafdb6f392ea606abc' => [Browser2],
      'debugger@e2915890c4876ab66d0e51734bce7f03' => [Debugger2],
      'tracing@ca4a14ee4c4397631f291f23afb5a50c' => [Tracing2],
      'request-context@d681f95da1246058c1a92a9e0dd1e35f' => [APIRequestContext2],
      'tracing@500e4953044066ba6bf61c7e0393eb5b' => [Tracing2],
      'browser-context@7d4dc12d326299de701b4ffcf950a576' => [_BrowserContext],
      'frame@22da701517df18b562b73351104a22f5' => [_Frame],
      'artifact@2cc9b9e03c2608cecd483f95eb37a2b0' => [Artifact2],
      'page@605ea28f7c5bbac24f978b45b95c907f' => [_Page],
      'request@8559fee531c2fea7512285877d6ad2eb' => [_Request],
      'response@4fb441d834dd044da57c02a421fb5231' => [_Response],
      'handle@65ddafe8ca0f19284cacfd32fb6e8d7c' => [_ElementHandle],
      'handle@3fad9c62bc5ae9263689bf00282c459b' => [_ElementHandle],
      'handle@c06679e34cdeff450a21ea8f4ee5cec1' => [_ElementHandle],
      'handle@ccf9fd856789fd783786d45dc2d561d5' => [_ElementHandle],
      'handle@b74451d60e3c0b3ba8e780d5d2b13803' => [Circular *1],
      'handle@ff5d920b081a6e930f26b9e8ce590e35' => [_ElementHandle]
    },
    onmessage: [Function (anonymous)],
    _nextCallId: [Function (anonymous)],
    _callbacks: Map(0) {},
    _isRemote: false,
    _rawBuffers: true,
    _tracingCount: 0,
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
  _guid: 'handle@b74451d60e3c0b3ba8e780d5d2b13803',
  _parent: <ref *3> _Frame {
    _events: [Object: null prototype] {},
    _eventsCount: 0,
    _maxListeners: 0,
    _pendingHandlers: Map(0) {},
    _ignoredHandlers: WeakSet { <items unknown> },
    on: [Function: addListener],
    off: [Function: removeListener],
    _objects: Map(6) {
      'handle@65ddafe8ca0f19284cacfd32fb6e8d7c' => [_ElementHandle],
      'handle@3fad9c62bc5ae9263689bf00282c459b' => [_ElementHandle],
      'handle@c06679e34cdeff450a21ea8f4ee5cec1' => [_ElementHandle],
      'handle@ccf9fd856789fd783786d45dc2d561d5' => [_ElementHandle],
      'handle@b74451d60e3c0b3ba8e780d5d2b13803' => [Circular *1],
      'handle@ff5d920b081a6e930f26b9e8ce590e35' => [_ElementHandle]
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
      _tracingCount: 0,
      _objectFactories: [Map],
      _instrumentation: {},
      _localUtils: [LocalUtils],
      _rootObject: [Root],
      headers: [],
      toImpl: [Function (anonymous)]
    },
    _type: 'Frame',
    _guid: 'frame@22da701517df18b562b73351104a22f5',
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
      _guid: 'page@605ea28f7c5bbac24f978b45b95c907f',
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
      _guid: 'page@605ea28f7c5bbac24f978b45b95c907f',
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
      'handle@65ddafe8ca0f19284cacfd32fb6e8d7c' => [_ElementHandle],
      'handle@3fad9c62bc5ae9263689bf00282c459b' => [_ElementHandle],
      'handle@c06679e34cdeff450a21ea8f4ee5cec1' => [_ElementHandle],
      'handle@ccf9fd856789fd783786d45dc2d561d5' => [_ElementHandle],
      'handle@b74451d60e3c0b3ba8e780d5d2b13803' => [Circular *1],
      'handle@ff5d920b081a6e930f26b9e8ce590e35' => [_ElementHandle]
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
      _tracingCount: 0,
      _objectFactories: [Map],
      _instrumentation: {},
      _localUtils: [LocalUtils],
      _rootObject: [Root],
      headers: [],
      toImpl: [Function (anonymous)]
    },
    _type: 'Frame',
    _guid: 'frame@22da701517df18b562b73351104a22f5',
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
      _guid: 'page@605ea28f7c5bbac24f978b45b95c907f',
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
      _guid: 'page@605ea28f7c5bbac24f978b45b95c907f',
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
> 53 |             await expect(element).toBeVisible()
     |                                   ^ Error: toBeVisible can be only used with Locator object, was called with _ElementHandle <ref *1> _ElementHandle {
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