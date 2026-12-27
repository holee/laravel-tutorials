(function () {
  'use strict';

  window.LARAVEL_COURSE.parts.push({
    id: 'part3',
    badge: 'ផ្នែកទី ៣ · PART 3 — RESTFUL API & ADVANCED',
    shortTitle: '៣. API & Advanced',
    title: 'ការអភិវឌ្ឍន៍ RESTful API និងបច្ចេកទេស Advanced Production (៧ មេរៀន)',
    description:
      'សាងសង់ RESTful API កម្រិត Enterprise សម្រាប់ Mobile App / SPA៖ REST & Versioning, API Resources, Sanctum & Rate Limiting, Clean Architecture, Queues & Webhooks, Caching & Pest Testing និងគម្រោង E-Commerce API។'
  });

  window.LARAVEL_COURSE.lessons.push(
    /* ======================================================================
       LESSON 15: RESTful API Principles, Status Codes & Versioning
       ====================================================================== */
    {
      id: '15-restful-api-intro',
      partId: 'part3',
      number: 15,
      level: 'intermediate',
      levelLabel: 'Intermediate',
      duration: '25 នាទី',
      shortTitle: 'RESTful API & Versioning',
      title: 'គោលការណ៍ RESTful API, HTTP Status Codes និង API Versioning',
      summary: 'យល់ច្បាស់ថាហេតុអ្វីត្រូវការ API សម្រាប់ Mobile/SPA, ដំឡើង install:api ក្នុង Laravel 11+, រចនា REST URI ស្តង់ដារ, HTTP Status Codes និង API Versioning (/api/v1)។',
      intro:
        'នៅក្នុងផ្នែកទី ២ យើងបង្កើត Website តាម MVC ដែល Server បញ្ជូន <strong>HTML</strong> ទៅ Browser។ ប៉ុន្តែនៅពេលក្រុមហ៊ុនចង់បង្កើត <strong>Flutter Mobile App</strong>, <strong>iOS/Android App</strong> ឬ <strong>Next.js/Vue SPA</strong> កម្មវិធីទាំងនោះមិនត្រូវការ HTML ទេ — ពួកគេត្រូវការទិន្នន័យសុទ្ធជា <strong>JSON</strong> តាមរយៈ <strong>RESTful API</strong>!',
      keywords: ['REST', 'RESTful API', 'install:api', 'JSON', 'HTTP Status Codes', 'URI Design', 'Versioning', 'Stateless'],
      objectives: [
        'យល់ភាពខុសគ្នារវាង <strong>MVC Web (Stateful HTML)</strong> និង <strong>RESTful API (Stateless JSON)</strong>',
        'ដំឡើង <code>routes/api.php</code> និង <code>Sanctum</code> ដោយពាក្យបញ្ជា <code>php artisan install:api</code>',
        'រចនា RESTful URIs ឱ្យត្រូវស្តង់ដារអន្តរជាតិ និងប្រើ HTTP Status Codes ឱ្យចំអត្ថន័យ',
        'រៀបចំ <strong>API Versioning</strong> (<code>/api/v1</code>) ដើម្បីការពារ Mobile App ចាស់ៗកុំឱ្យគាំងពេល Update API'
      ],
      sections: [
        {
          heading: '១. តើ RESTful API ជាអ្វី? ហេតុអ្វីត្រូវរៀនបន្ថែមពីលើ MVC?',
          analogy: {
            title: 'ឧទាហរណ៍ប្រៀបធៀប៖ ផ្ទះបាយតែមួយ បម្រើភ្ញៀវច្រើនបែប',
            body: '<strong>Laravel Backend API</strong> ប្រៀបដូចជា "ផ្ទះបាយកណ្តាល" ដែលផលិតទិន្នន័យ JSON ស្តង់ដារតែមួយ។ មិនថាភ្ញៀវកម្ម៉ង់តាម <strong>Web SPA (React/Vue)</strong>, <strong>Mobile App (Flutter)</strong> ឬ <strong>Partner System</strong> ក៏អាចហៅ API តែមួយនេះប្រើបានទាំងអស់ ដោយមិនបាច់សរសេរ Backend ៣ ដងឡើយ!'
          },
          html: `
            <p><strong>ច្បាប់មាស ៤ នៃការរចនា RESTful URI ឱ្យដូចអ្នកជំនាញ៖</strong></p>
            <ul>
              <li>ប្រើ<strong>នាមពហុវចនៈ (Plural Nouns)</strong> កុំប្រើកិរិយាស័ព្ទ៖ ✅ <code>GET /api/v1/products</code> (❌ <code>/api/getAllProducts</code>)។</li>
              <li>ឱ្យ <strong>HTTP Method</strong> ជាអ្នកប្រាប់សកម្មភាព៖ ✅ <code>DELETE /api/v1/products/5</code> (❌ <code>POST /api/deleteProduct?id=5</code>)។</li>
              <li>ប្រើអក្សរតូច និងសញ្ញាដក <code>-</code>៖ ✅ <code>/api/v1/order-items</code> (❌ <code>/api/v1/orderItems</code>)។</li>
              <li>ដាក់ Version ជានិច្ច៖ ✅ <code>/api/v1/...</code> ដើម្បីអាចបើក <code>/api/v2/...</code> ដោយមិនប៉ះពាល់ App ជំនាន់ចាស់។</li>
            </ul>
          `,
          codeBlocks: [
            {
              filename: 'Terminal — បើកដំណើរការ API ក្នុង Laravel 11+',
              lang: 'bash',
              code: `# 1. ដំឡើង routes/api.php + Laravel Sanctum + personal_access_tokens migration
php artisan install:api

# 2. បង្កើត API Controller (មានតែ 5 Methods: index, store, show, update, destroy — គ្មាន create/edit form!)
php artisan make:controller Api/V1/ProductController --api --model=Product`
            }
          ]
        },
        {
          heading: '២. តារាង HTTP Status Codes ស្តង់ដារសម្រាប់ API',
          html: `
            <p>កំហុសធំរបស់អ្នកធ្វើ API ថ្មីថ្មោងគឺបញ្ជូន <code>200 OK</code> គ្រប់ពេលទាំងអស់ សូម្បីតែពេលរកមិនឃើញ ឬ Validation ខុស! Client (Flutter/Axios) ពឹងផ្អែកលើ HTTP Status Code ដើម្បីដឹងថាត្រូវបង្ហាញ Error ឬរុញ User ទៅទំព័រ Login៖</p>
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr>
                    <th>Status Code</th>
                    <th>ក្រុម</th>
                    <th>ពេលណាត្រូវប្រើក្នុង Laravel API?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><code>200 OK</code></td><td>Success</td><td>GET ទាញទិន្នន័យ ឬ PUT/PATCH កែប្រែជោគជ័យ</td></tr>
                  <tr><td><code>201 Created</code></td><td>Success</td><td>POST បង្កើត Resource ថ្មីជោគជ័យ (ដាក់ Data ថ្មីក្នុង Body)</td></tr>
                  <tr><td><code>204 No Content</code></td><td>Success</td><td>DELETE លុប Resource ជោគជ័យ (Body ទទេ)</td></tr>
                  <tr><td><code>401 Unauthorized</code></td><td>Client Error</td><td>មិនទាន់ Login / គ្មាន Bearer Token / Token ផុតកំណត់</td></tr>
                  <tr><td><code>403 Forbidden</code></td><td>Client Error</td><td>មាន Token ត្រឹមត្រូវ តែ Policy ឬ Token Ability មិនអនុញ្ញាត</td></tr>
                  <tr><td><code>404 Not Found</code></td><td>Client Error</td><td>URL ខុស ឬ Route Model Binding រក ID មិនឃើញ</td></tr>
                  <tr><td><code>422 Unprocessable</code></td><td>Client Error</td><td>Validation បរាជ័យ (Laravel បញ្ជូនស្វ័យប្រវត្តិពី FormRequest)</td></tr>
                  <tr><td><code>429 Too Many Requests</code></td><td>Client Error</td><td>ហៅ API ញឹកលើសកំណត់ Rate Limiting</td></tr>
                  <tr><td><code>500 Server Error</code></td><td>Server Error</td><td>កំហុស Bug ក្នុង Server (កុំបង្ហាញ Stack Trace លើ Production!)</td></tr>
                </tbody>
              </table>
            </div>
          `,
          codeBlocks: [
            {
              filename: 'routes/api.php — Versioned RESTful API Structure',
              lang: 'php',
              code: `<?php

use App\\Http\\Controllers\\Api\\V1\\AuthController;
use App\\Http\\Controllers\\Api\\V1\\OrderController;
use App\\Http\\Controllers\\Api\\V1\\ProductController;
use Illuminate\\Support\\Facades\\Route;

// រាល់ Route ក្នុង api.php មាន Prefix '/api' ដោយស្វ័យប្រវត្តិ => /api/v1/...
Route::prefix('v1')->name('api.v1.')->group(function () {
    // Public Endpoints (មិនបាច់មាន Token)
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/login', [AuthController::class, 'login'])->middleware('throttle:login');
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/{product:slug}', [ProductController::class, 'show']);

    // Protected Endpoints (ត្រូវការ Sanctum Bearer Token + Rate Limit)
    Route::middleware(['auth:sanctum', 'throttle:api'])->group(function () {
        Route::get('/auth/me', [AuthController::class, 'me']);
        Route::post('/auth/logout', [AuthController::class, 'logout']);

        Route::apiResource('products', ProductController::class)->except(['index', 'show']);
        Route::apiResource('orders', OrderController::class)->only(['index', 'show', 'store']);
    });
});`
            }
          ]
        }
      ],
      practice: {
        prompt: 'កែប្រែ URL API មិនត្រឹមត្រូវទាំង ៣ ខាងក្រោម ទៅជាស្តង់ដារ RESTful URI ត្រឹមត្រូវ៖',
        steps: [
          '<code>GET /api/getUserOrders?user_id=5</code>',
          '<code>POST /api/createNewProduct</code>',
          '<code>GET /api/deleteOrder/99</code>'
        ],
        solution: {
          code: {
            filename: 'RESTful URI Standard',
            lang: 'http',
            code: `GET /api/v1/users/5/orders
POST /api/v1/products
DELETE /api/v1/orders/99`
          }
        }
      },
      quiz: [
        {
          question: 'តើ HTTP Status Code ណាដែលត្រូវបញ្ជូនពេល POST បង្កើតធនធានថ្មី (Resource) ជោគជ័យ?',
          options: ['200 OK', '201 Created', '204 No Content', '302 Found'],
          answer: 1,
          explanation: 'តាមស្តង់ដារ REST ការបង្កើត Resource ថ្មីជោគជ័យត្រូវបញ្ជូន 201 Created ព្រមជាមួយ JSON នៃ Resource ដែលទើបបង្កើត។'
        },
        {
          question: 'តើ Route::apiResource() ខុសពី Route::resource() ត្រង់ណា?',
          options: [
            'apiResource() បង្កើតតែ 2 Routes',
            'apiResource() មិនបង្កើត Route create និង edit ទេ (មានតែ 5 Actions: index, store, show, update, destroy)',
            'apiResource() មិនគាំទ្រ DELETE',
            'គ្មានភាពខុសគ្នាទេ'
          ],
          answer: 1,
          explanation: 'API មិនបង្ហាញ HTML Form ទេ ដូច្នេះ apiResource() ដក create និង edit ចេញដោយស្វ័យប្រវត្តិ!'
        }
      ]
    },

    /* ======================================================================
       LESSON 16: API Resources, Filtering, Pagination & JSON Errors
       ====================================================================== */
    {
      id: '16-api-resources-errors',
      partId: 'part3',
      number: 16,
      level: 'intermediate',
      levelLabel: 'Intermediate',
      duration: '25 នាទី',
      shortTitle: 'API Resources & JSON Errors',
      title: 'API Resources, Safe Filtering, Cursor Pagination និង Unified JSON Errors',
      summary: 'បង្កើត Transformation Layer ជាមួយ JsonResource (whenLoaded, when), Dynamic Filtering/Sorting ដោយសុវត្ថិភាព, Cursor Pagination និង Unified JSON Exception Handling។',
      intro:
        '<strong>ហាមសរសេរ <code>return Product::all();</code> ផ្ទាល់ក្នុង Production API!</strong> បើថ្ងៃក្រោយអ្នកបន្ថែម Column សម្ងាត់ <code>cost_price</code> ក្នុង DB វានឹងលេចធ្លាយទៅ Mobile App ភ្លាម ហើយបើអ្នកប្តូរឈ្មោះ Column ក្នុង DB វានឹងធ្វើឱ្យ App របស់អតិថិជន Crash! <strong>API Resources</strong> ដោះស្រាយបញ្ហានេះទាំងស្រុង។',
      keywords: ['JsonResource', 'whenLoaded', 'when', 'Filtering', 'Sorting', 'Whitelist', 'cursorPaginate', 'Exception Handling'],
      objectives: [
        'បង្កើត <code>JsonResource</code> និងប្រើ <code>whenLoaded()</code>, <code>when()</code> ដើម្បីគ្រប់គ្រង JSON Contract យ៉ាងតឹងរ៉ឹង',
        'សរសេរ API Filtering, Searching និង Sorting ដោយប្រើ <strong>Allowed Column Whitelist</strong> ការពារ SQL Injection',
        'ដឹងពេលណាប្រើ <code>paginate()</code> ទល់នឹង <code>cursorPaginate()</code> សម្រាប់ Infinite Scroll',
        'កំណត់រចនាសម្ព័ន្ធ JSON Error រួមតែមួយសម្រាប់ 401, 403, 404, 422 ក្នុង <code>bootstrap/app.php</code>'
      ],
      sections: [
        {
          heading: '១. ការប្រើប្រាស់ JsonResource និង Safe Filtering/Sorting',
          html: `
            <p>សូមពិនិត្យមើលវិធីសរសេរ <code>ProductResource</code> និង <code>ProductController::index()</code> ដែលគាំទ្រ <code>?search=keyboard&amp;category_id=3&amp;sort=-price_cents</code> ដោយសុវត្ថិភាព ១០០%៖</p>
          `,
          codeTabs: [
            {
              label: 'ProductResource.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Resources;

use Illuminate\\Http\\Request;
use Illuminate\\Http\\Resources\\Json\\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->id,
            'sku'         => $this->sku,
            'name'        => $this->name,
            'slug'        => $this->slug,
            'price_usd'   => round($this->price_cents / 100, 2),
            'price_cents' => $this->price_cents,
            'stock'       => $this->stock,
            'in_stock'    => $this->stock > 0,

            // បញ្ចូល category តែពេល Controller បាន ->with('category') ប៉ុណ្ណោះ (គ្មាន N+1!)
            'category'    => new CategoryResource($this->whenLoaded('category')),

            // បង្ហាញតម្លៃដើម (cost_cents) សម្រាប់តែ Admin ប៉ុណ្ណោះ!
            'cost_cents'  => $this->when(
                $request->user()?->role === 'admin',
                $this->cost_cents
            ),

            'created_at'  => $this->created_at?->toISOString(),
        ];
    }
}`
            },
            {
              label: 'Safe Filtering & Sorting ក្នុង Controller',
              lang: 'php',
              code: `public function index(Request $request)
{
    // 1. Whitelist Columns ដែលអនុញ្ញាតឱ្យ Sort (ការពារ SQL Injection!)
    $allowedSorts = ['created_at', 'price_cents', 'name'];
    $sortParam = (string) $request->query('sort', '-created_at');
    $direction = str_starts_with($sortParam, '-') ? 'desc' : 'asc';
    $column    = ltrim($sortParam, '-');

    if (! in_array($column, $allowedSorts, true)) {
        $column = 'created_at';
    }

    // 2. កំណត់ per_page មិនឱ្យលើស 50 (ការពារ Hacker ហៅ ?per_page=1000000 ធ្វើឱ្យគាំង RAM!)
    $perPage = min(max($request->integer('per_page', 15), 1), 50);

    $products = Product::query()
        ->with('category:id,name,slug')
        ->when($request->filled('search'), fn ($q) =>
            $q->where('name', 'like', '%' . $request->string('search')->trim() . '%')
        )
        ->when($request->filled('category_id'), fn ($q) =>
            $q->where('category_id', $request->integer('category_id'))
        )
        ->orderBy($column, $direction)
        ->paginate($perPage);

    return ProductResource::collection($products);
}`
            },
            {
              label: 'Expected JSON Output',
              lang: 'json',
              code: `{
  "data": [
    {
      "id": 12,
      "sku": "KB-MECH-01",
      "name": "Keychron K2 Mechanical Keyboard",
      "slug": "keychron-k2-mechanical-keyboard",
      "price_usd": 89,
      "price_cents": 8900,
      "stock": 24,
      "in_stock": true,
      "category": { "id": 3, "name": "Accessories", "slug": "accessories" },
      "created_at": "2026-12-27T08:15:00.000000Z"
    }
  ],
  "links": {
    "first": "https://api.example.com/api/v1/products?page=1",
    "next": "https://api.example.com/api/v1/products?page=2"
  },
  "meta": {
    "current_page": 1,
    "per_page": 15,
    "total": 48
  }
}`
            }
          ],
          walkthrough: [
            '<code>min(max($request->integer(\'per_page\', 15), 1), 50)</code> គឺជាល្បិចសុវត្ថិភាពសំខាន់ណាស់៖ ការពារមិនឱ្យនរណាបញ្ជូន <code>?per_page=999999</code> ធ្វើឱ្យ Server អស់ Memory (DoS Attack)។',
            '<strong><code>paginate()</code> vs <code>cursorPaginate()</code>:</strong> ប្រើ <code>paginate()</code> ពេលត្រូវការលេខទំព័រ (1, 2, 3...); ប្រើ <code>cursorPaginate()</code> ពេលធ្វើ Mobile Infinite Scroll លើ Table ធំៗ (លាន Rows) ព្រោះវាមិនប្រើ <code>OFFSET</code> ដែលយឺតទេ!'
          ]
        },
        {
          heading: '២. Unified JSON Exception Handling ក្នុង bootstrap/app.php',
          html: `
            <p>ដើម្បីឱ្យ Mobile App ងាយចាប់ Error គ្រប់ Endpoint ទាំងអស់ត្រូវបញ្ជូន JSON Error Format ដូចគ្នាជានិច្ច (ទោះ Client ភ្លេចផ្ញើ Header <code>Accept: application/json</code> ក៏ដោយ)៖</p>
          `,
          codeBlocks: [
            {
              filename: 'bootstrap/app.php — Unified JSON Error Responses',
              lang: 'php',
              code: `<?php

use Illuminate\\Auth\\AuthenticationException;
use Illuminate\\Foundation\\Application;
use Illuminate\\Foundation\\Configuration\\Exceptions;
use Illuminate\\Http\\Request;
use Symfony\\Component\\HttpKernel\\Exception\\AccessDeniedHttpException;
use Symfony\\Component\\HttpKernel\\Exception\\NotFoundHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withExceptions(function (Exceptions $exceptions) {
        // បង្ខំឱ្យគ្រប់ Route ក្រោម /api/* បញ្ជូន JSON ជានិច្ច (មិនបញ្ជូន HTML Error Page ទេ)
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request, Throwable $e) => $request->is('api/*') || $request->expectsJson()
        );

        $exceptions->render(function (NotFoundHttpException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'error' => ['code' => 'NOT_FOUND', 'message' => 'រកមិនឃើញទិន្នន័យដែលអ្នកស្នើសុំទេ។'],
                ], 404);
            }
        });

        $exceptions->render(function (AuthenticationException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'error' => ['code' => 'UNAUTHENTICATED', 'message' => 'សូមភ្ជាប់ Bearer Token ដែលត្រឹមត្រូវ។'],
                ], 401);
            }
        });

        $exceptions->render(function (AccessDeniedHttpException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'error' => ['code' => 'FORBIDDEN', 'message' => 'អ្នកមិនមានសិទ្ធិអនុវត្តសកម្មភាពនេះទេ។'],
                ], 403);
            }
        });
    })
    ->create();`
            }
          ]
        }
      ],
      practice: {
        prompt: 'បន្ថែម Conditional Field <code>discount_percent</code> ក្នុង <code>ProductResource</code> ដែលបង្ហាញតែពេល <code>$this->compare_at_cents > $this->price_cents</code> ប៉ុណ្ណោះ។',
        steps: [
          'ប្រើ <code>$this->when($condition, fn () => ...)</code> (ប្រើ Closure ដើម្បីកុំឱ្យគណនាបើលក្ខខណ្ឌមិនពិត)។'
        ],
        solution: {
          code: {
            filename: 'app/Http/Resources/ProductResource.php',
            lang: 'php',
            code: `'discount_percent' => $this->when(
    $this->compare_at_cents > $this->price_cents,
    fn () => (int) round((1 - ($this->price_cents / $this->compare_at_cents)) * 100)
),`
          }
        }
      },
      quiz: [
        {
          question: 'ហេតុអ្វីយើងត្រូវប្រើ Whitelist ($allowedSorts) មុនពេលបញ្ជូន ?sort=... ទៅក្នុង ->orderBy($column, $direction)?',
          options: [
            'ដើម្បីឱ្យ JSON ស្អាត',
            'ដើម្បីការពារ SQL Injection ព្រោះ PDO មិនអាច Bind ឈ្មោះ Column ក្នុង ORDER BY បានទេ',
            'ដើម្បីបើក Cache',
            'ព្រោះ Eloquent មិនគាំទ្រ orderBy()'
          ],
          answer: 1,
          explanation: 'Parameter Binding ការពារតែ Values ក្នុង WHERE ប៉ុណ្ណោះ មិនអាច Bind ឈ្មោះ Column ក្នុង ORDER BY បានទេ! ដូច្នេះត្រូវផ្ទៀងផ្ទាត់ $column ជាមួយ Whitelist Array ជានិច្ច។'
        }
      ]
    },

    /* ======================================================================
       LESSON 17: Laravel Sanctum Authentication, Abilities, Rate Limiting & CORS
       ====================================================================== */
    {
      id: '17-sanctum-auth',
      partId: 'part3',
      number: 17,
      level: 'intermediate',
      levelLabel: 'Intermediate',
      duration: '25 នាទី',
      shortTitle: 'Sanctum Auth & Rate Limit',
      title: 'Laravel Sanctum API Authentication, Token Abilities, Rate Limiting និង CORS',
      summary: 'បង្កើតប្រព័ន្ធ Register/Login/Logout សម្រាប់ Mobile & SPA ដោយប្រើ Sanctum Bearer Tokens, Token Abilities, Expiration, Rate Limiting និង CORS។',
      intro:
        'ខុសពី MVC Web ដែលប្រើ Session Cookie ក្នុង Browser កម្មវិធី Mobile App (Flutter/iOS/Android) ប្រើ <strong>Bearer Token</strong> ក្នុង HTTP Header។ <strong>Laravel Sanctum</strong> ផ្តល់ប្រព័ន្ធ Personal Access Tokens ដែល Hash ដោយ <code>SHA-256</code> រហ័ស និងសុវត្ថិភាពខ្ពស់។',
      keywords: ['Sanctum', 'Bearer Token', 'HasApiTokens', 'Token Abilities', 'Rate Limiting', 'RateLimiter', 'CORS'],
      objectives: [
        'យល់ដំណើរការ <code>Sanctum Bearer Token</code> (Hash ក្នុង DB + Plain-Text ផ្ញើតែម្តង)',
        'បង្កើត <code>AuthController</code> ពេញលេញ៖ Register, Login, Me, Logout (1 Device) &amp; Logout All Devices',
        'ប្រើប្រាស់ <strong>Token Abilities</strong> (<code>tokenCan()</code>) និង <strong>Rate Limiting</strong> (<code>RateLimiter::for</code>)',
        'កំណត់ <strong>CORS</strong> (<code>config/cors.php</code>) ដើម្បីឱ្យ React/Vue Frontend ហៅ API ពី Domain ផ្សេងបាន'
      ],
      sections: [
        {
          heading: '១. លំហូរ Sanctum Bearer Token Authentication',
          diagram: {
            caption: 'លំហូរផ្ទៀងផ្ទាត់អត្តសញ្ញាណ API ជាមួយ Laravel Sanctum',
            steps: [
              { title: '1. POST /auth/login', sub: 'Email + Password' },
              { title: '2. Create Token', sub: 'Hash SHA-256 ក្នុង DB', accent: true },
              { title: '3. Client Save', sub: 'Secure Storage' },
              { title: '4. API Call', sub: 'Authorization: Bearer ...', accent: true },
              { title: '5. auth:sanctum', sub: 'Resolve $request->user()' }
            ]
          }
        },
        {
          heading: '២. AuthController ពេញលេញ + Rate Limiting + CORS',
          codeTabs: [
            {
              label: 'AuthController.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Controllers\\Api\\V1;

use App\\Http\\Controllers\\Controller;
use App\\Models\\User;
use Illuminate\\Http\\JsonResponse;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Hash;
use Illuminate\\Validation\\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name'        => ['required', 'string', 'max:120'],
            'email'       => ['required', 'email', 'unique:users,email'],
            'password'    => ['required', 'string', 'min:8', 'confirmed'],
            'device_name' => ['nullable', 'string', 'max:80'],
        ]);

        $user = User::create([
            'name'     => $data['name'],
            'email'    => $data['email'],
            'password' => Hash::make($data['password']),
        ]);

        $token = $user->createToken(
            name: $data['device_name'] ?? 'mobile-app',
            abilities: ['orders:read', 'orders:create'],
            expiresAt: now()->addDays(30)
        )->plainTextToken;

        return response()->json([
            'user'       => ['id' => $user->id, 'name' => $user->name, 'email' => $user->email],
            'token_type' => 'Bearer',
            'token'      => $token,
        ], 201);
    }

    public function login(Request $request): JsonResponse
    {
        $data = $request->validate([
            'email'       => ['required', 'email'],
            'password'    => ['required', 'string'],
            'device_name' => ['required', 'string', 'max:80'],
        ]);

        $user = User::where('email', $data['email'])->first();

        if (! $user || ! Hash::check($data['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវទេ។'],
            ]);
        }

        $abilities = $user->role === 'admin' ? ['*'] : ['orders:read', 'orders:create'];
        $token = $user->createToken($data['device_name'], $abilities, now()->addDays(14))->plainTextToken;

        return response()->json([
            'token_type' => 'Bearer',
            'token'      => $token,
            'abilities'  => $abilities,
        ]);
    }

    public function me(Request $request): JsonResponse
    {
        return response()->json(['user' => $request->user()->only('id', 'name', 'email', 'role')]);
    }

    public function logout(Request $request): JsonResponse
    {
        // លុបតែ Token ឧបករណ៍បច្ចុប្បន្ន (ប្រើ tokens()->delete() បើចង់ Logout គ្រប់ឧបករណ៍!)
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'បានចាកចេញពីប្រព័ន្ធដោយជោគជ័យ។']);
    }
}`
            },
            {
              label: 'Rate Limiting (AppServiceProvider)',
              lang: 'php',
              code: `use Illuminate\\Cache\\RateLimiting\\Limit;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\RateLimiter;

public function boot(): void
{
    // ការពារ Brute-Force Login៖ អតិបរមា 5 ដង/នាទី តាម Email + IP
    RateLimiter::for('login', function (Request $request) {
        $key = strtolower((string) $request->input('email')) . '|' . $request->ip();

        return Limit::perMinute(5)->by($key);
    });

    // ការពារ API Spam៖ 60 Requests/នាទី សម្រាប់ User ម្នាក់
    RateLimiter::for('api', function (Request $request) {
        return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
    });
}`
            },
            {
              label: 'CORS (config/cors.php)',
              lang: 'php',
              code: `<?php
// Command ដើម្បី Publish ឯកសារនេះ៖ php artisan config:publish cors
return [
    'paths'                    => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods'          => ['*'],
    'allowed_origins'          => ['https://app.myshop.kh', 'http://localhost:5173'],
    'allowed_headers'          => ['*'],
    'supports_credentials'     => true, // ចាំបាច់សម្រាប់ SPA Cookie Auth
];`
            }
          ],
          callout: {
            type: 'warn',
            title: 'កំហុសញឹកញាប់ពេលដំឡើង Sanctum!',
            body: 'ត្រូវប្រាកដថា <code>App\\Models\\User</code> មាន <code>use Laravel\\Sanctum\\HasApiTokens;</code>! ហើយនៅលើ Production កុំដាក់ <code>allowed_origins => [\'*\']</code> រួមជាមួយ <code>supports_credentials => true</code> ព្រោះ Browser នឹង Block CORS ភ្លាម!'
          }
        }
      ],
      practice: {
        prompt: 'បន្ថែម Endpoint <code>POST /api/v1/auth/logout-all</code> សម្រាប់ Logout គ្រប់ឧបករណ៍ទាំងអស់របស់ User (មានប្រយោជន៍ពេលបាត់ទូរស័ព្ទ)។',
        steps: [
          'ហៅ <code>$request->user()->tokens()->delete();</code> ក្នុង <code>AuthController::logoutAll()</code>។',
          'បញ្ជូន JSON message និង HTTP <code>200 OK</code>។'
        ],
        solution: {
          code: {
            filename: 'AuthController.php',
            lang: 'php',
            code: `public function logoutAll(Request $request): JsonResponse
{
    $request->user()->tokens()->delete();

    return response()->json([
        'message' => 'បានចាកចេញពីគ្រប់ឧបករណ៍ទាំងអស់ដោយជោគជ័យ។',
    ]);
}`
          }
        }
      },
      quiz: [
        {
          question: 'តើ $request->user()->currentAccessToken()->delete() ខុសពី $request->user()->tokens()->delete() យ៉ាងដូចម្តេច?',
          options: [
            'ដូចគ្នាទាំងស្រុង',
            'currentAccessToken()->delete() លុបតែ Token ឧបករណ៍បច្ចុប្បន្ន រីឯ tokens()->delete() លុបគ្រប់ Tokens ទាំងអស់របស់ User',
            'tokens()->delete() លុប User ចេញពី Database',
            'currentAccessToken() ប្រើតែសម្រាប់ Admin'
          ],
          answer: 1,
          explanation: 'currentAccessToken()->delete() Logout តែឧបករណ៍បច្ចុប្បន្ន ខណៈ tokens()->delete() ផ្តាច់គ្រប់ Session/Device ទាំងអស់!'
        }
      ]
    },

    /* ======================================================================
       LESSON 18: Clean Architecture — Action Pattern, DTOs & DB Transactions
       ====================================================================== */
    {
      id: '18-clean-architecture',
      partId: 'part3',
      number: 18,
      level: 'advanced',
      levelLabel: 'Advanced',
      duration: '25 នាទី',
      shortTitle: 'Actions, DTOs & Transactions',
      title: 'Clean Architecture: Action Pattern, DTOs, DB Transactions និង Race Condition',
      summary: 'ឈប់សរសេរ Controller 500 បន្ទាត់! រៀនបំបែក Business Logic ទៅជា Action Classes + Readonly DTOs, ការពារទិន្នន័យដោយ DB::transaction() និង lockForUpdate()។',
      intro:
        'នៅពេលគម្រោង Laravel របស់អ្នកធំឡើង Controller តែមួយអាចឡើងដល់ 400–500 បន្ទាត់ ពិបាកអាន ពិបាក Test និងមិនអាចយក Logic ទៅប្រើក្នុង Artisan Command ឬ Queue Job បានទេ។ មេរៀន Advanced នេះបង្ហាញពី <strong>Action Pattern + ACID Transactions</strong> ដែល Senior Laravel Teams ប្រើប្រាស់។',
      keywords: ['Clean Architecture', 'Action Pattern', 'DTO', 'DB::transaction', 'ACID', 'lockForUpdate', 'Race Condition'],
      objectives: [
        'ញែក Business Logic ចេញពី HTTP Controller ទៅជា <strong>Single-Purpose Action Classes</strong>',
        'ប្រើប្រាស់ PHP 8.2 <code>readonly class</code> ជា <strong>DTO (Data Transfer Object)</strong> ជំនួស Array គ្មាន Type',
        'ធានាសុវត្ថិភាពទិន្នន័យហិរញ្ញវត្ថុ/ស្តុកដោយ <code>DB::transaction()</code> និង <code>lockForUpdate()</code>'
      ],
      sections: [
        {
          heading: '១. តើ Race Condition (លក់លើសស្តុក) កើតឡើងយ៉ាងដូចម្តេច?',
          analogy: {
            title: 'ឧទាហរណ៍ប្រៀបធៀប៖ អតិថិជន ២ នាក់ទិញ iPhone ចុងក្រោយ ១ គ្រឿងក្នុងវិនាទីតែមួយ',
            body: 'ស្តុកនៅសល់តែ <strong>1</strong>។ បើអតិថិជន A និង B ចុចទិញក្នុងមិល្លីវិនាទីតែមួយ៖ ទាំងពីរអានឃើញ <code>stock = 1</code> → ទាំងពីរកាត់ស្តុក → ស្តុកធ្លាក់ទៅ <strong>-1</strong> (លក់លើសស្តុក!)។ ដំណោះស្រាយគឺប្រើ <code>DB::transaction()</code> រួមជាមួយ <code>->lockForUpdate()</code> (Pessimistic Locking) ដើម្បីចាក់សោ Row នោះទុកឱ្យ A ទិញចប់សិន ទើប B អានឃើញ <code>stock = 0</code> ហើយទទួលសារថាអស់ស្តុក!'
          },
          codeTabs: [
            {
              label: 'app/DTOs/OrderItemData.php',
              lang: 'php',
              code: `<?php

namespace App\\DTOs;

// Readonly DTO ធានា Type Safety (ល្អជាងបញ្ជូន Array ទទេដែលងាយភ្លេចឈ្មោះ Key)
readonly class OrderItemData
{
    public function __construct(
        public int $productId,
        public int $quantity,
    ) {}
}`
            },
            {
              label: 'app/Actions/CreateOrderAction.php',
              lang: 'php',
              code: `<?php

namespace App\\Actions;

use App\\DTOs\\OrderItemData;
use App\\Jobs\\SendOrderWebhookJob;
use App\\Models\\Order;
use App\\Models\\Product;
use App\\Models\\User;
use Illuminate\\Support\\Facades\\DB;
use Illuminate\\Validation\\ValidationException;

class CreateOrderAction
{
    /** @param list<OrderItemData> $items */
    public function execute(User $user, array $items): Order
    {
        // DB::transaction: បើជំហានណាមួយបរាជ័យ => Rollback ត្រឡប់ស្តុកដើមវិញទាំងអស់!
        return DB::transaction(function () use ($user, $items) {
            $totalCents = 0;
            $lineItems = [];

            foreach ($items as $item) {
                // ចាក់សោ Row ផលិតផលរហូតដល់ Transaction នេះ Commit ចប់
                $product = Product::whereKey($item->productId)
                    ->lockForUpdate()
                    ->firstOrFail();

                if ($product->stock < $item->quantity) {
                    throw ValidationException::withMessages([
                        'items' => ["ផលិតផល {$product->name} នៅសល់តែ {$product->stock} ប៉ុណ្ណោះ។"],
                    ]);
                }

                $product->decrement('stock', $item->quantity);
                $totalCents += $product->price_cents * $item->quantity;

                $lineItems[] = [
                    'product_id'       => $product->id,
                    'quantity'         => $item->quantity,
                    'unit_price_cents' => $product->price_cents,
                ];
            }

            $order = $user->orders()->create([
                'status'      => 'confirmed',
                'total_cents' => $totalCents,
            ]);

            $order->items()->createMany($lineItems);

            // afterCommit(): រង់ចាំ Transaction Commit ជោគជ័យសិន ទើបបញ្ជូន Job ទៅ Queue!
            SendOrderWebhookJob::dispatch($order)->afterCommit();

            return $order->load('items.product');
        });
    }
}`
            }
          ],
          walkthrough: [
            '<strong>ACID Guarantee:</strong> ប្រសិនបើ Order មាន ៣ មុខទំនិញ ហើយមុខទី ៣ អស់ស្តុក <code>ValidationException</code> នឹងបង្ខំឱ្យ MySQL/PostgreSQL <strong>Rollback</strong> ស្តុកនៃមុខទី ១ និងទី ២ ត្រឡប់ដូចដើម ១០០%!',
            '<code>CreateOrderAction</code> អាចហៅប្រើបានទាំងក្នុង API Controller, MVC Web Controller, Artisan Command ឬ Unit Test ដោយគ្មានការចម្លងកូដឡើយ!'
          ]
        }
      ],
      practice: {
        prompt: 'សរសេរ <code>CancelOrderAction</code> ដែលប្រើ <code>DB::transaction()</code> ដើម្បីប្តូរ <code>status = \'canceled\'</code> និងបូកស្តុកត្រឡប់ចូល <code>products</code> វិញ (ការពារកុំឱ្យ Cancel Order ដដែល ២ ដង!)។',
        steps: [
          'ចាក់សោ <code>Order::whereKey($order->id)->lockForUpdate()->firstOrFail()</code>។',
          'បើ <code>$order->status === \'canceled\'</code> មិនត្រូវបូកស្តុកម្តងទៀតទេ!',
          'Loop លើ <code>$order->items</code> រួចហៅ <code>$item->product()->increment(\'stock\', $item->quantity)</code>។'
        ],
        solution: {
          code: {
            filename: 'app/Actions/CancelOrderAction.php',
            lang: 'php',
            code: `<?php

namespace App\\Actions;

use App\\Models\\Order;
use Illuminate\\Support\\Facades\\DB;

class CancelOrderAction
{
    public function execute(Order $order): Order
    {
        return DB::transaction(function () use ($order) {
            $locked = Order::with('items')->whereKey($order->id)->lockForUpdate()->firstOrFail();

            if ($locked->status === 'canceled') {
                return $locked; // Idempotent: ការពារការបូកស្តុកស្ទួន!
            }

            foreach ($locked->items as $item) {
                $item->product()->increment('stock', $item->quantity);
            }

            $locked->update(['status' => 'canceled']);

            return $locked;
        });
    }
}`
          }
        }
      },
      quiz: [
        {
          question: 'តើ Method ណាដែលការពារបញ្ហា Race Condition នៅពេល User ២ នាក់កាត់ស្តុកផលិតផលដូចគ្នាក្នុងមិល្លីវិនាទីតែមួយ?',
          options: ['->firstOrFail()', '->lockForUpdate() នៅខាងក្នុង DB::transaction()', '->cache()', '->withCount()'],
          answer: 1,
          explanation: 'SELECT ... FOR UPDATE (lockForUpdate) ក្នុង DB::transaction() ចាក់សោ Database Row រហូតដល់ Transaction ទី ១ ចប់ ការពារការលក់លើសស្តុក!'
        }
      ]
    },

    /* ======================================================================
       LESSON 19: Events, Queues, Background Jobs, Mail & Webhooks
       ====================================================================== */
    {
      id: '19-queues-events-webhooks',
      partId: 'part3',
      number: 19,
      level: 'advanced',
      levelLabel: 'Advanced',
      duration: '25 នាទី',
      shortTitle: 'Queues, Mail & Webhooks',
      title: 'Events, Queues, Background Jobs, Mailable Emails និង Signed Webhooks',
      summary: 'ធ្វើឱ្យ API ឆ្លើយតបក្រោម 50ms ដោយបញ្ជូនការងារធ្ងន់ៗ (Email, PDF, Webhook) ចូល Background Queue, កំណត់ Retry Backoff និងចុះហត្ថលេខា HMAC-SHA256 Webhook។',
      intro:
        'ធ្លាប់ឃើញ Website ណាដែលពេលចុច "Confirm Order" វាវិល Loading ៥ វិនាទីទេ? មូលហេតុគឺវាកំពុងរង់ចាំ SMTP Server ផ្ញើ Email ឬហៅ API ខាងក្រៅ! ក្នុងមេរៀននេះ យើងនឹងប្រើ <strong>Laravel Queues, Mailable, Scheduler និង Signed Webhooks</strong> ដើម្បីឱ្យកម្មវិធីលឿនដូចរន្ទះ។',
      keywords: ['Queues', 'Jobs', 'ShouldQueue', 'afterCommit', 'Backoff', 'Mailable', 'Events', 'Listeners', 'Webhooks', 'HMAC', 'Scheduler'],
      objectives: [
        'យល់ពី Synchronous vs Asynchronous Queue Processing',
        'បង្កើត <code>Mailable</code> (<code>Envelope</code> &amp; <code>Content</code>) និងផ្ញើតាម Queue ដោយ <code>Mail::to()->queue()</code>',
        'សរសេរ <code>Queue Job</code> ដែលមាន <code>$tries</code>, <code>$backoff</code> និង <strong>HMAC-SHA256 Signed Webhook</strong>',
        'កំណត់ Task Scheduling ក្នុង <code>routes/console.php</code> (ស្តង់ដារ Laravel 11+)'
      ],
      sections: [
        {
          heading: '១. លំហូរ Asynchronous Queue & Worker Pipeline',
          diagram: {
            caption: 'ហេតុអ្វី API ឆ្លើយតបត្រឹម 40ms ទោះត្រូវផ្ញើ Email និង Webhook?',
            steps: [
              { title: 'API Controller', sub: 'Save Order (40ms)' },
              { title: 'Push to Queue', sub: 'Redis / Database', accent: true },
              { title: 'Return 201', sub: 'User ឃើញជោគជ័យភ្លាម!' },
              { title: 'Queue Worker', sub: 'php artisan queue:work', accent: true },
              { title: 'Mail + Webhook', sub: 'Auto Retry បើបរាជ័យ' }
            ]
          }
        },
        {
          heading: '២. Mailable Email, Signed Webhook Job និង Task Scheduler',
          codeTabs: [
            {
              label: 'app/Mail/OrderConfirmedMail.php',
              lang: 'php',
              code: `<?php

namespace App\\Mail;

use App\\Models\\Order;
use Illuminate\\Bus\\Queueable;
use Illuminate\\Contracts\\Queue\\ShouldQueue;
use Illuminate\\Mail\\Mailable;
use Illuminate\\Mail\\Mailables\\Content;
use Illuminate\\Mail\\Mailables\\Envelope;
use Illuminate\\Queue\\SerializesModels;

// គ្រាន់តែ implements ShouldQueue => Laravel ផ្ញើ Email តាម Background Queue ស្វ័យប្រវត្តិ!
class OrderConfirmedMail extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public function __construct(
        public readonly Order $order
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "បញ្ជាក់ការបញ្ជាទិញ #{$this->order->id} — Laravel Shop",
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.orders.confirmed',
        );
    }
}`
            },
            {
              label: 'app/Jobs/SendOrderWebhookJob.php',
              lang: 'php',
              code: `<?php

namespace App\\Jobs;

use App\\Models\\Order;
use Illuminate\\Contracts\\Queue\\ShouldQueue;
use Illuminate\\Foundation\\Queue\\Queueable;
use Illuminate\\Support\\Facades\\Http;

class SendOrderWebhookJob implements ShouldQueue
{
    use Queueable;

    public int $tries = 4;
    public array $backoff = [10, 60, 300]; // Retry ក្រោយ 10s, 1m, 5m បើ Server ដៃគូ Down

    public function __construct(
        public readonly Order $order
    ) {}

    public function handle(): void
    {
        $payload = [
            'event'       => 'order.confirmed',
            'order_id'    => $this->order->id,
            'total_cents' => $this->order->total_cents,
            'timestamp'   => now()->toISOString(),
        ];

        // ចុះហត្ថលេខា HMAC-SHA256 ដើម្បីឱ្យភាគីទទួលផ្ទៀងផ្ទាត់សុវត្ថិភាព
        $signature = hash_hmac('sha256', json_encode($payload), config('services.webhook.secret'));

        Http::timeout(10)
            ->withHeaders(['X-Webhook-Signature' => $signature])
            ->post(config('services.webhook.url'), $payload)
            ->throw(); // បើ HTTP >= 400 បោះ Exception ឱ្យ Queue Worker ព្យាយាម Retry!
    }
}`
            },
            {
              label: 'routes/console.php (Task Scheduling)',
              lang: 'php',
              code: `<?php

use Illuminate\\Support\\Facades\\Schedule;

// លុប Sanctum Tokens ដែលផុតកំណត់ជារៀងរាល់យប់ម៉ោង ២ ទៀបភ្លឺ
Schedule::command('sanctum:prune-expired --hours=24')->dailyAt('02:00');

// សម្អាត Failed Jobs ចាស់ជាង 7 ថ្ងៃ
Schedule::command('queue:prune-failed --hours=168')->daily();`
            },
            {
              label: 'Terminal — Queue Worker',
              lang: 'bash',
              code: `# ដំណើរការ Queue Worker លើ Local
php artisan queue:work --tries=3

# មើល និងរត់ Jobs ដែលធ្លាប់បរាជ័យឡើងវិញ
php artisan queue:failed
php artisan queue:retry all`
            }
          ]
        }
      ],
      practice: {
        prompt: 'សរសេរ Webhook Receiver Endpoint ដើម្បីផ្ទៀងផ្ទាត់ <code>X-Webhook-Signature</code> ដោយប្រើ <code>hash_equals()</code> (ការពារ Timing Attack)។',
        steps: [
          'គណនា <code>$expected = hash_hmac(\'sha256\', $request->getContent(), config(\'services.webhook.secret\'));</code>។',
          'ប្រៀបធៀបដោយ <code>hash_equals($expected, (string) $request->header(\'X-Webhook-Signature\'))</code> ហើយបោះ <code>401</code> បើមិនត្រូវគ្នា។'
        ],
        solution: {
          code: {
            filename: 'WebhookController.php',
            lang: 'php',
            code: `public function handle(Request $request)
{
    $signature = (string) $request->header('X-Webhook-Signature');
    $expected  = hash_hmac('sha256', $request->getContent(), config('services.webhook.secret'));

    if (! hash_equals($expected, $signature)) {
        abort(401, 'Invalid webhook signature.');
    }

    // ទិន្នន័យពិតប្រាកដ ១០០% — ដំណើរការ Event បន្ត...
    return response()->json(['received' => true]);
}`
          }
        }
      },
      quiz: [
        {
          question: 'ហេតុអ្វីយើងត្រូវហៅ ->afterCommit() ពេល Dispatch Queue Job ពីខាងក្នុង DB::transaction()?',
          options: [
            'ដើម្បីឱ្យ Job រត់លឿនជាងមុន',
            'ដើម្បីការពារកុំឱ្យ Queue Worker អានទិន្នន័យមុនពេល DB Transaction Commit រួច ឬរត់ Job ទាំង Transaction Rollback',
            'ដើម្បីរក្សាទុក Job ក្នុង Session',
            'ដើម្បីបិទ Retry'
          ],
          answer: 1,
          explanation: 'បើគ្មាន afterCommit() ហើយ Queue Worker រហ័សខ្លាំង វាអាច Query រក Order ID មិនឃើញ ឬផ្ញើ Email ជូនអតិថិជនទាំង Transaction បរាជ័យ Rollback!'
        }
      ]
    },

    /* ======================================================================
       LESSON 20: Caching, Automated Testing (Pest), OpenAPI & Deployment
       ====================================================================== */
    {
      id: '20-testing-caching-deployment',
      partId: 'part3',
      number: 20,
      level: 'advanced',
      levelLabel: 'Advanced',
      duration: '25 នាទី',
      shortTitle: 'Cache, Pest Tests & Deploy',
      title: 'Caching, Automated Testing (Pest PHP), OpenAPI Docs និង Production Deployment',
      summary: 'បង្កើនល្បឿន API ដោយ Redis Cache, សរសេរ Automated Feature Tests ជាមួយ Pest & Sanctum::actingAs(), បង្កើត OpenAPI Docs ស្វ័យប្រវត្តិ និង Production Checklist។',
      intro:
        'មេរៀននេះបង្រៀនជំនាញ ៣ យ៉ាងដែលក្រុមហ៊ុនបច្ចេកវិទ្យាទាមទារពី Senior Laravel Developer៖ <strong>Performance Caching</strong>, <strong>Automated Testing</strong> និង <strong>Zero-Downtime Production Deployment</strong>។',
      keywords: ['Cache', 'Redis', 'Pest', 'Feature Test', 'Sanctum::actingAs', 'Queue::fake', 'OpenAPI', 'Scramble', 'Deployment', 'optimize'],
      objectives: [
        'ប្រើប្រាស់ <code>Cache::remember()</code> និង <code>Cache::forget()</code> ដើម្បីកាត់បន្ថយបន្ទុក Database',
        'សរសេរ <strong>Pest Feature Tests</strong> ផ្ទៀងផ្ទាត់ Auth 401, Policy 403, Validation 422, DB Stock និង Queue Jobs',
        'បង្កើត Interactive <strong>OpenAPI 3.1 Documentation</strong> ដោយស្វ័យប្រវត្តិជាមួយ <code>dedoc/scramble</code>',
        'អនុវត្ត <strong>Production Optimization &amp; Security Checklist</strong> មុនពេលដាក់ឱ្យប្រើប្រាស់ពិត'
      ],
      sections: [
        {
          heading: '១. Caching Strategy (កាត់បន្ថយបន្ទុក Database 95%)',
          codeBlocks: [
            {
              filename: 'Caching ជាមួយ Invalidation',
              lang: 'php',
              code: `use App\\Models\\Product;
use Illuminate\\Support\\Facades\\Cache;

// អានពី Redis/Cache មុន; បើគ្មានទើប Query DB រួចរក្សាទុក 10 នាទី
$featured = Cache::remember('products:featured', now()->addMinutes(10), function () {
    return Product::with('category:id,name')
        ->where('is_featured', true)
        ->latest()
        ->take(12)
        ->get();
});

// សំខាន់! ពេល Admin បង្កើត/កែ/លុបផលិតផល ត្រូវលុប Cache ចាស់ចោលភ្លាម
Cache::forget('products:featured');`
            }
          ]
        },
        {
          heading: '២. សរសេរ Automated API Feature Tests ជាមួយ Pest PHP',
          html: `
            <p>ការសរសេរ Automated Tests ធានាថាពេលអ្នកកែកូដថ្មី វាមិនទៅធ្វើឱ្យខូចមុខងារចាស់ឡើយ។ <code>RefreshDatabase</code> រៀបចំ Database ស្អាតថ្មីសម្រាប់គ្រប់ Test នីមួយៗ៖</p>
          `,
          codeTabs: [
            {
              label: 'tests/Feature/Api/V1/OrderApiTest.php',
              lang: 'php',
              code: `<?php

use App\\Jobs\\SendOrderWebhookJob;
use App\\Models\\Product;
use App\\Models\\User;
use Illuminate\\Foundation\\Testing\\RefreshDatabase;
use Illuminate\\Support\\Facades\\Queue;
use Laravel\\Sanctum\\Sanctum;

uses(RefreshDatabase::class);

it('rejects unauthenticated requests with 401', function () {
    $this->postJson('/api/v1/orders', [])
        ->assertUnauthorized();
});

it('creates an order, decrements stock, and dispatches webhook job', function () {
    Queue::fake(); // កុំផ្ញើ Webhook ពិតពេល Test

    $user = User::factory()->create();
    $product = Product::factory()->create(['price_cents' => 2500, 'stock' => 10]);

    Sanctum::actingAs($user, ['orders:create']);

    $this->postJson('/api/v1/orders', [
        'items' => [
            ['product_id' => $product->id, 'quantity' => 2],
        ],
    ])
        ->assertCreated() // 201
        ->assertJsonPath('data.status', 'confirmed')
        ->assertJsonPath('data.total_cents', 5000);

    expect($product->fresh()->stock)->toBe(8);
    Queue::assertPushed(SendOrderWebhookJob::class);
});

it('rejects order when requested quantity exceeds stock', function () {
    $user = User::factory()->create();
    $product = Product::factory()->create(['stock' => 1]);
    Sanctum::actingAs($user, ['orders:create']);

    $this->postJson('/api/v1/orders', [
        'items' => [['product_id' => $product->id, 'quantity' => 5]],
    ])->assertUnprocessable(); // 422

    expect($product->fresh()->stock)->toBe(1); // ស្តុកមិនបាត់ទេ!
});`
            },
            {
              label: 'OpenAPI Auto-Docs & Deploy Script',
              lang: 'bash',
              code: `# 1. រត់ Tests ទាំងអស់
php artisan test --compact

# 2. បង្កើត Interactive OpenAPI 3.1 Docs ដោយស្វ័យប្រវត្តិនៅ /docs/api
composer require dedoc/scramble

# 3. Production Deployment Script (កំណត់ APP_ENV=production & APP_DEBUG=false ក្នុង .env!)
composer install --no-dev --optimize-autoloader
php artisan migrate --force
php artisan optimize
php artisan queue:restart`
            }
          ]
        }
      ],
      practice: {
        prompt: 'សរសេរ Pest Test មួយទៀតផ្ទៀងផ្ទាត់ថា User B មិនអាចមើល Order របស់ User A បានទេ (ត្រូវទទួល <code>403 Forbidden</code>)។',
        steps: [
          'បង្កើត <code>$owner</code>, <code>$otherUser</code> និង <code>$order</code> របស់ <code>$owner</code>។',
          'ហៅ <code>Sanctum::actingAs($otherUser)</code> រួច <code>$this->getJson("/api/v1/orders/{$order->id}")->assertForbidden();</code>។'
        ],
        solution: {
          code: {
            filename: 'tests/Feature/Api/V1/OrderApiTest.php',
            lang: 'php',
            code: `it('forbids viewing another user order', function () {
    $owner = User::factory()->create();
    $other = User::factory()->create();
    $order = Order::factory()->for($owner)->create();

    Sanctum::actingAs($other, ['orders:read']);

    $this->getJson("/api/v1/orders/{$order->id}")
        ->assertForbidden(); // 403
});`
          }
        }
      },
      quiz: [
        {
          question: 'តើការកំណត់ណាមួយក្នុង .env ដែលដាច់ខាតត្រូវតែជា false នៅលើ Production Server?',
          options: ['APP_CACHE', 'APP_DEBUG', 'QUEUE_CONNECTION', 'SESSION_ENCRYPT'],
          answer: 1,
          explanation: 'APP_DEBUG=false ការពារមិនឱ្យលេចធ្លាយ Stack Trace, Database Passwords ឬ Environment Variables ទៅអ្នកប្រើប្រាស់ពេលមានកំហុសកើតឡើង។'
        }
      ]
    },

    /* ======================================================================
       LESSON 21: Capstone API Project — E-Commerce RESTful API
       ====================================================================== */
    {
      id: '21-api-project',
      partId: 'part3',
      number: 21,
      level: 'advanced',
      levelLabel: 'API Capstone Project',
      duration: '35 នាទី',
      shortTitle: 'គម្រោងជាក់ស្តែង API (E-Commerce)',
      title: 'គម្រោងជាក់ស្តែង API: ប្រព័ន្ធ E-Commerce Order & Inventory RESTful API',
      summary: 'បញ្ចូលបច្ចេកទេស Advanced ទាំងអស់ជាប្រព័ន្ធ E-Commerce REST API ពេញលេញ៖ FormRequest, OrderPolicy, CreateOrderAction, OrderResource, Queue Webhook និង cURL Walkthrough។',
      intro:
        'សូមអបអរសាទរដែលអ្នកបានសិក្សាដល់មេរៀនទី ២១ (មេរៀនចុងក្រោយ)! នៅទីនេះ យើងប្រមូលផ្តុំស្ថាបត្យកម្ម Enterprise ទាំងអស់មកភ្ជាប់ជា <strong>E-Commerce Order REST API</strong> ពេញលេញ ដែល Controller ខ្លីស្អាត សុវត្ថិភាពខ្ពស់ លឿន និងងាយពង្រីក។',
      keywords: ['Capstone', 'E-Commerce API', 'OrderController', 'OrderResource', 'StoreOrderRequest', 'OrderPolicy', 'cURL'],
      objectives: [
        'មើលរូបភាពពេញលេញនៃការតភ្ជាប់ <code>Route → Sanctum → StoreOrderRequest → OrderController → CreateOrderAction → OrderResource</code>',
        'អនុវត្ត End-to-End API Testing តាមរយៈ <code>curl</code> (ឬ EchoAPI / Postman)'
      ],
      sections: [
        {
          heading: '១. រូបភាពស្ថាបត្យកម្មទាំងមូលនៃ E-Commerce Order API',
          diagram: {
            caption: 'Clean Production API Architecture (7 Layers)',
            steps: [
              { title: 'api.php', sub: 'v1 + Sanctum' },
              { title: 'FormRequest', sub: 'Validate & Ability' },
              { title: 'Controller', sub: 'Thin Coordinator', accent: true },
              { title: 'Action + DB Lock', sub: 'ACID Transaction', accent: true },
              { title: 'JsonResource', sub: '201 JSON + Queue' }
            ]
          }
        },
        {
          heading: '២. កូដពេញលេញនៃ Order API Module & cURL Test',
          codeTabs: [
            {
              label: 'StoreOrderRequest.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Requests\\Api\\V1;

use App\\DTOs\\OrderItemData;
use Illuminate\\Foundation\\Http\\FormRequest;

class StoreOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->tokenCan('orders:create') ?? false;
    }

    public function rules(): array
    {
        return [
            'items'              => ['required', 'array', 'min:1', 'max:50'],
            'items.*.product_id' => ['required', 'integer', 'distinct', 'exists:products,id'],
            'items.*.quantity'   => ['required', 'integer', 'min:1', 'max:100'],
        ];
    }

    /** @return list<OrderItemData> */
    public function toOrderItems(): array
    {
        return array_map(
            fn (array $row) => new OrderItemData(
                productId: (int) $row['product_id'],
                quantity: (int) $row['quantity'],
            ),
            $this->validated('items')
        );
    }
}`
            },
            {
              label: 'OrderController.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Controllers\\Api\\V1;

use App\\Actions\\CreateOrderAction;
use App\\Http\\Controllers\\Controller;
use App\\Http\\Requests\\Api\\V1\\StoreOrderRequest;
use App\\Http\\Resources\\OrderResource;
use App\\Models\\Order;
use Illuminate\\Http\\JsonResponse;
use Illuminate\\Http\\Request;
use Illuminate\\Http\\Resources\\Json\\AnonymousResourceCollection;
use Illuminate\\Support\\Facades\\Gate;

class OrderController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $orders = $request->user()
            ->orders()
            ->with(['items.product:id,name,sku'])
            ->latest()
            ->cursorPaginate(15);

        return OrderResource::collection($orders);
    }

    public function show(Order $order): OrderResource
    {
        Gate::authorize('view', $order); // ការពារមិនឱ្យមើល Order អ្នកដទៃ!

        return new OrderResource($order->load('items.product:id,name,sku'));
    }

    public function store(StoreOrderRequest $request, CreateOrderAction $action): JsonResponse
    {
        $order = $action->execute(
            user: $request->user(),
            items: $request->toOrderItems()
        );

        return (new OrderResource($order))
            ->response()
            ->setStatusCode(201);
    }
}`
            },
            {
              label: 'OrderResource.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Resources;

use Illuminate\\Http\\Request;
use Illuminate\\Http\\Resources\\Json\\JsonResource;

class OrderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->id,
            'status'      => $this->status,
            'total_cents' => $this->total_cents,
            'total_usd'   => number_format($this->total_cents / 100, 2),
            'items'       => $this->whenLoaded('items', fn () => $this->items->map(fn ($item) => [
                'product_id' => $item->product_id,
                'name'       => $item->product?->name,
                'sku'        => $item->product?->sku,
                'quantity'   => $item->quantity,
                'unit_price' => number_format($item->unit_price_cents / 100, 2),
            ])),
            'created_at'  => $this->created_at?->toISOString(),
        ];
    }
}`
            },
            {
              label: 'សាកល្បងជាមួយ cURL',
              lang: 'bash',
              code: `# 1. Login ដើម្បីទទួលបាន Sanctum Bearer Token
curl -X POST http://127.0.0.1:8000/api/v1/auth/login \\
  -H "Accept: application/json" \\
  -H "Content-Type: application/json" \\
  -d '{"email":"dara@laravelkh.dev","password":"password123","device_name":"macbook"}'

# 2. បង្កើត Order ថ្មីដោយប្រើ Token ដែលទទួលបាន (ទទួល 201 Created)
curl -X POST http://127.0.0.1:8000/api/v1/orders \\
  -H "Accept: application/json" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \\
  -d '{"items":[{"product_id":1,"quantity":2},{"product_id":3,"quantity":1}]}'`
            }
          ],
          callout: {
            type: 'tip',
            title: 'សូមអបអរសាទរ! អ្នកបានបញ្ចប់វគ្គសិក្សា Laravel Mastery ទាំង ៣ ផ្នែក (២១ មេរៀន)',
            body: 'អ្នកមានមូលដ្ឋានគ្រឹះពេញលេញទាំង <strong>Foundations</strong>, <strong>Full-Stack MVC</strong> និង <strong>RESTful API + Advanced Production</strong>។ សូមយកគម្រោងទាំង ២ (Mini LMS &amp; E-Commerce API) ទៅសរសេរផ្ទាល់ បន្ថែម <code>Pest Tests</code> ហើយ Push ឡើង GitHub ជា Portfolio ការងាររបស់អ្នក!'
          }
        }
      ],
      quiz: [
        {
          question: 'ហេតុអ្វីយើងបំបែក Logic បង្កើត Order ទៅដាក់ក្នុង CreateOrderAction ជំនួសការសរសេរផ្ទាល់ក្នុង OrderController?',
          options: [
            'ព្រោះ Controller មិនអាចប្រើ DB::transaction() បានទេ',
            'ដើម្បីឱ្យ Controller ស្អាតខ្លី ងាយសរសេរ Test និងអាចហៅ CreateOrderAction ប្រើឡើងវិញបានទាំងពី API, MVC Web និង Artisan Command',
            'ព្រោះ Laravel 11 បង្ខំឱ្យប្រើ Folder app/Actions',
            'ដើម្បីកាត់បន្ថយទំហំ Database'
          ],
          answer: 1,
          explanation: 'Action Pattern ញែក Business Logic ចេញពី HTTP Layer ធ្វើឱ្យកូដស្អាត ងាយថែទាំ ងាយ Test និងប្រើឡើងវិញបានគ្រប់ទីកន្លែង!'
        }
      ]
    }
  );
})();
