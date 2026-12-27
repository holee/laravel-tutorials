(function () {
  'use strict';

  window.LARAVEL_COURSE.parts.push({
    id: 'part3',
    badge: 'ផ្នែកទី ៣ · PART 3 — RESTFUL API & ADVANCED',
    shortTitle: '៣. API & Advanced',
    title: 'ការអភិវឌ្ឍន៍ RESTful API និងបច្ចេកទេស Advanced Production',
    description:
      'បង្កើត RESTful API ស្តង់ដារអន្តរជាតិសម្រាប់ Mobile App / SPA ជាមួយ Laravel Sanctum, API Resources, Clean Architecture, Queues, Webhooks, Caching, Testing និងគម្រោង E-Commerce API។'
  });

  window.LARAVEL_COURSE.lessons.push(
    /* ======================================================================
       LESSON 11: RESTful API Principles & Setup
       ====================================================================== */
    {
      id: '11-restful-api-intro',
      partId: 'part3',
      number: 11,
      level: 'intermediate',
      levelLabel: 'Intermediate',
      duration: '20 នាទី',
      shortTitle: 'RESTful API & Versioning',
      title: 'គោលការណ៍ RESTful API, HTTP Status Codes និង API Versioning',
      summary: 'ដំឡើង API Scaffolding ក្នុង Laravel 11+ (install:api), រចនា URI ស្តង់ដារ REST, ប្រើ HTTP Status Codes ត្រឹមត្រូវ និងរៀបចំ API Versioning (/api/v1)។',
      intro:
        'ខុសពី MVC ដែលបញ្ជូន HTML Blade View ទៅ Browser <strong>RESTful API</strong> បញ្ជូនទិន្នន័យជា <code>JSON</code> ដើម្បីឱ្យ Mobile App (Flutter/React Native/iOS/Android), SPA (Vue/React/Next.js) ឬប្រព័ន្ធដៃគូផ្សេងៗភ្ជាប់ប្រើបានដោយសេរី។',
      keywords: ['REST', 'API', 'install:api', 'JSON', 'HTTP Status Codes', 'apiResource', 'Versioning', 'Stateless'],
      objectives: [
        'ដំឡើង <code>routes/api.php</code> និង <code>Laravel Sanctum</code> ដោយប្រើ <code>php artisan install:api</code>',
        'រចនា RESTful Endpoints ដោយប្រើ Plural Nouns, HTTP Verbs និង HTTP Status Codes ឱ្យបានត្រឹមត្រូវ',
        'រៀបចំ <code>API Versioning</code> (<code>/api/v1/...</code>) ដើម្បីកុំឱ្យប៉ះពាល់ Mobile App ចាស់ៗពេល Update'
      ],
      sections: [
        {
          heading: '១. ការដំឡើង API ក្នុង Laravel 11+ និងលក្ខណៈពិសេសរបស់ api.php',
          html: `
            <p>នៅក្នុង Laravel 11+ ឯកសារ <code>routes/api.php</code> មិនត្រូវបានដាក់មកស្រាប់ទេ ដើម្បីឱ្យ Project ស្រាល។ អ្នកគ្រាន់តែ Run Command មួយបន្ទាត់ខាងក្រោម Laravel នឹងដំឡើងទាំង <code>routes/api.php</code> និង <code>Sanctum</code> ដោយស្វ័យប្រវត្តិ!</p>
          `,
          codeBlocks: [
            {
              filename: 'Terminal — បើកដំណើរការ API Scaffolding ក្នុង Laravel 11+',
              lang: 'bash',
              code: `# បង្កើត routes/api.php + ដំឡើង laravel/sanctum + migration personal_access_tokens
php artisan install:api

# បង្កើត API Controller (មានតែ 5 Methods គ្មាន create/edit form ទេ)
php artisan make:controller Api/V1/ProductController --api --model=Product`
            }
          ]
        },
        {
          heading: '២. តារាង HTTP Status Codes ដែល API Developer ត្រូវចេះច្បាស់',
          html: `
            <p>API ល្អមិនមែនបញ្ជូន <code>200 OK</code> គ្រប់ពេលទាំងអស់នោះទេ (សូម្បីពេល Error)! ត្រូវប្រើ HTTP Status Code ឱ្យត្រូវតាមអត្ថន័យ៖</p>
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr>
                    <th>Status Code</th>
                    <th>អត្ថន័យ</th>
                    <th>ពេលណាត្រូវប្រើក្នុង Laravel API?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><code>200 OK</code></td><td>ជោគជ័យ</td><td>GET ទិន្នន័យ ឬ PUT/PATCH Update ជោគជ័យ</td></tr>
                  <tr><td><code>201 Created</code></td><td>បានបង្កើតថ្មី</td><td>POST បង្កើត Resource ថ្មីជោគជ័យ</td></tr>
                  <tr><td><code>204 No Content</code></td><td>ជោគជ័យ គ្មាន Body</td><td>DELETE លុប Resource ជោគជ័យ</td></tr>
                  <tr><td><code>401 Unauthorized</code></td><td>មិនទាន់ Login</td><td>គ្មាន Bearer Token ឬ Token ផុតកំណត់</td></tr>
                  <tr><td><code>403 Forbidden</code></td><td>គ្មានសិទ្ធិ</td><td>បាន Login តែ Policy បដិសេធសិទ្ធិ</td></tr>
                  <tr><td><code>404 Not Found</code></td><td>រកមិនឃើញ</td><td>Route Model Binding រក ID មិនឃើញ</td></tr>
                  <tr><td><code>422 Unprocessable</code></td><td>Validation បរាជ័យ</td><td>ទិន្នន័យផ្ញើមកខុសលក្ខខណ្ឌ (FormRequest)</td></tr>
                  <tr><td><code>429 Too Many Requests</code></td><td>លើសកំណត់</td><td>ជាប់ Rate Limiting (ការពារ Spam/Brute-force)</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          heading: '៣. ការរៀបចំ API Versioning (/api/v1) តាមស្តង់ដារ Production',
          html: `
            <p>គ្រប់ Route ក្នុង <code>routes/api.php</code> មាន Prefix <code>/api</code> និង Middleware <code>api</code> (Stateless, គ្មាន Session/CSRF) ដោយស្វ័យប្រវត្តិ។ ការដាក់ <code>v1</code> ជួយឱ្យអ្នកអាចបង្កើត <code>v2</code> នៅពេលអនាគតដោយមិនធ្វើឱ្យ App របស់អតិថិជនគាំង។</p>
          `,
          codeBlocks: [
            {
              filename: 'routes/api.php',
              lang: 'php',
              code: `<?php

use App\\Http\\Controllers\\Api\\V1\\AuthController;
use App\\Http\\Controllers\\Api\\V1\\OrderController;
use App\\Http\\Controllers\\Api\\V1\\ProductController;
use Illuminate\\Support\\Facades\\Route;

Route::prefix('v1')->name('api.v1.')->group(function () {
    // Public Endpoints
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/login', [AuthController::class, 'login'])->middleware('throttle:login');
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/{product:slug}', [ProductController::class, 'show']);

    // Protected Endpoints (ត្រូវការ Sanctum Bearer Token)
    Route::middleware(['auth:sanctum', 'throttle:api'])->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/auth/me', [AuthController::class, 'me']);

        Route::apiResource('products', ProductController::class)->except(['index', 'show']);
        Route::apiResource('orders', OrderController::class)->only(['index', 'show', 'store']);
    });
});`
            }
          ]
        }
      ],
      quiz: [
        {
          question: 'តើ HTTP Status Code ណាដែលត្រូវបញ្ជូនត្រឡប់ទៅ Client នៅពេល POST បង្កើតធនធានថ្មី (Resource) ជោគជ័យ?',
          options: ['200 OK', '201 Created', '204 No Content', '302 Found'],
          answer: 1,
          explanation: 'តាមស្តង់ដារ RESTful API ការបង្កើត Resource ថ្មីជោគជ័យគួរតែបញ្ជូន 201 Created ព្រមជាមួយទិន្នន័យ Resource ដែលទើបបង្កើត។'
        }
      ]
    },

    /* ======================================================================
       LESSON 12: API Resources, Filtering & JSON Error Handling
       ====================================================================== */
    {
      id: '12-api-resources-errors',
      partId: 'part3',
      number: 12,
      level: 'intermediate',
      levelLabel: 'Intermediate',
      duration: '22 នាទី',
      shortTitle: 'API Resources & Error Handling',
      title: 'API Resources, Filtering, Pagination និង Unified JSON Error Handling',
      summary: 'បំប្លែង Eloquent Model ទៅជា JSON ស្អាតនិងមានសុវត្ថិភាពដោយប្រើ JsonResource, whenLoaded() និងកំណត់ JSON Error Format តែមួយគត់ក្នុង bootstrap/app.php។',
      intro:
        '<strong>ហាមបញ្ជូន Eloquent Model ផ្ទាល់ចេញជា JSON (ឧ. <code>return $user;</code>)</strong> ក្នុងគម្រោង Production! ព្រោះបើថ្ងៃក្រោយអ្នកបន្ថែម Column សម្ងាត់ ឬប្តូរឈ្មោះ Column ក្នុង DB វានឹងប៉ះពាល់ ឬលេចធ្លាយទិន្នន័យទៅ Mobile App។ <strong>API Resources</strong> គឺជាស្រទាប់ Transformation Layer សម្រាប់គ្រប់គ្រងរចនាសម្ព័ន្ធ JSON។',
      keywords: ['JsonResource', 'ResourceCollection', 'whenLoaded', 'Pagination', 'Filtering', 'Exception Handling', 'bootstrap/app.php'],
      objectives: [
        'បង្កើត <code>JsonResource</code> និងប្រើ <code>whenLoaded()</code>, <code>when()</code> ដើម្បីការពារ N+1 និងបង្ហាញ Field តាមលក្ខខណ្ឌ',
        'ប្រើប្រាស់ <code>paginate()</code> និង <code>cursorPaginate()</code> សម្រាប់ទិន្នន័យធំៗ',
        'កំណត់ទម្រង់ JSON Error រួម (404, 401, 403, 422) ក្នុង <code>bootstrap/app.php</code>'
      ],
      sections: [
        {
          heading: '១. ការប្រើប្រាស់ API Resources (JsonResource)',
          html: `
            <p><code>whenLoaded('category')</code> ធានាថា JSON នឹងបញ្ចូលទិន្នន័យ <code>category</code> លុះត្រាតែ Controller បាន Eager Load <code>->with('category')</code> រួចប៉ុណ្ណោះ — ការពារការលួចបាញ់ Lazy Query ដោយអចេតនា!</p>
          `,
          codeTabs: [
            {
              label: 'app/Http/Resources/ProductResource.php',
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
            'price'       => round($this->price_cents / 100, 2),
            'price_cents' => $this->price_cents,
            'stock'       => $this->stock,
            'in_stock'    => $this->stock > 0,

            // បង្ហាញតែពេលបាន Eager Load: Product::with('category')
            'category'    => new CategoryResource($this->whenLoaded('category')),

            // បង្ហាញ Field ពិសេសសម្រាប់តែ Admin ប៉ុណ្ណោះ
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
              label: 'JSON Response Output',
              lang: 'json',
              code: `{
  "data": [
    {
      "id": 12,
      "sku": "KB-MECH-01",
      "name": "Keychron K2 Mechanical Keyboard",
      "slug": "keychron-k2-mechanical-keyboard",
      "price": 89.00,
      "price_cents": 8900,
      "stock": 24,
      "in_stock": true,
      "category": {
        "id": 3,
        "name": "Accessories"
      },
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
          ]
        },
        {
          heading: '២. Unified JSON Exception Handling ក្នុង Laravel 11+',
          html: `
            <p>ជួនកាល Client ភ្លេចផ្ញើ Header <code>Accept: application/json</code> ធ្វើឱ្យ Laravel បញ្ជូនទំព័រ HTML 404 ជំនួស JSON។ យើងអាចបង្ខំឱ្យរាល់ Route ក្រោម <code>/api/*</code> បញ្ជូន JSON ជានិច្ច និងមានរចនាសម្ព័ន្ធ Error ស្មើគ្នាក្នុង <code>bootstrap/app.php</code>៖</p>
          `,
          codeBlocks: [
            {
              filename: 'bootstrap/app.php — Unified JSON Exceptions',
              lang: 'php',
              code: `<?php

use Illuminate\\Auth\\AuthenticationException;
use Illuminate\\Foundation\\Application;
use Illuminate\\Foundation\\Configuration\\Exceptions;
use Illuminate\\Http\\Request;
use Symfony\\Component\\HttpKernel\\Exception\\NotFoundHttpException;

return Application::configure(basePath: dirname(__DIR__))
    ->withExceptions(function (Exceptions $exceptions) {
        // បង្ខំឱ្យ /api/* ទាំងអស់បញ្ជូន JSON ជានិច្ចទោះ Client ភ្លេច Accept header
        $exceptions->shouldRenderJsonWhen(function (Request $request, Throwable $e) {
            return $request->is('api/*') || $request->expectsJson();
        });

        // កំណត់ទម្រង់ JSON ច្បាស់លាស់សម្រាប់ 404 Not Found
        $exceptions->render(function (NotFoundHttpException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'error' => [
                        'code'    => 'RESOURCE_NOT_FOUND',
                        'message' => 'រកមិនឃើញទិន្នន័យដែលអ្នកស្នើសុំទេ។',
                    ],
                ], 404);
            }
        });

        // 401 Unauthenticated
        $exceptions->render(function (AuthenticationException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'error' => [
                        'code'    => 'UNAUTHENTICATED',
                        'message' => 'សូមភ្ជាប់ Bearer Token ដែលត្រឹមត្រូវជាមុនសិន។',
                    ],
                ], 401);
            }
        });
    })
    ->create();`
            }
          ]
        }
      ],
      quiz: [
        {
          question: 'តើ Method $this->whenLoaded("category") ក្នុង JsonResource ធ្វើអ្វី?',
          options: [
            'បង្ខំឱ្យ Query Database ទាញ category ជានិច្ច',
            'បញ្ចូល Relationship "category" ក្នុង JSON លុះត្រាតែវាត្រូវបាន Eager Load រួចហើយប៉ុណ្ណោះ',
            'Cache ទិន្នន័យ category ទុកក្នុង Redis',
            'លាក់ category ពីអ្នកប្រើប្រាស់ទាំងអស់'
          ],
          answer: 1,
          explanation: 'whenLoaded() ការពារបញ្ហា N+1 Query ដោយបញ្ចូលទិន្នន័យ Relationship ចូល JSON តែពេល Controller បានហៅ ->with("category") ឬ ->load("category") រួចប៉ុណ្ណោះ។'
        }
      ]
    },

    /* ======================================================================
       LESSON 13: API Authentication with Laravel Sanctum
       ====================================================================== */
    {
      id: '13-sanctum-auth',
      partId: 'part3',
      number: 13,
      level: 'intermediate',
      levelLabel: 'Intermediate',
      duration: '25 នាទី',
      shortTitle: 'API Auth (Laravel Sanctum)',
      title: 'ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ API ជាមួយ Laravel Sanctum, Token Abilities & Rate Limiting',
      summary: 'បង្កើតប្រព័ន្ធ Register, Login, Logout ដោយប្រើ Personal Access Tokens, កំណត់ Token Abilities និងការពារ API ដោយ Rate Limiting។',
      intro:
        '<strong>Laravel Sanctum</strong> គឺជាប្រព័ន្ធ Authentication ផ្លូវការដ៏ស្រាល និងមានសុវត្ថិភាពខ្ពស់សម្រាប់ទាំង <strong>Mobile API Tokens</strong> និង <strong>SPA Cookie Authentication</strong>។',
      keywords: ['Sanctum', 'Bearer Token', 'Personal Access Token', 'Token Abilities', 'Rate Limiting', 'Throttle', 'CORS'],
      objectives: [
        'យល់ដឹងពីដំណើរការ <code>Bearer Token Authentication</code> រវាង Client និង Laravel API',
        'សរសេរ <code>AuthController</code> (Register, Login, Logout, Revoke Token) ដោយបញ្ជាក់ <code>Token Abilities</code> និងថ្ងៃផុតកំណត់',
        'កំណត់ <code>Rate Limiting</code> (<code>RateLimiter::for</code>) ដើម្បីការពារ Brute-force Login និង API Abuse'
      ],
      sections: [
        {
          heading: '១. លំហូរការងារនៃ Sanctum Bearer Token',
          html: `
            <p>នៅពេល User ផ្ញើ Email &amp; Password ទៅ <code>/api/v1/auth/login</code> Laravel នឹងបង្កើត Token មួយដែល Hash ដោយ <code>SHA-256</code> រក្សាទុកក្នុង Table <code>personal_access_tokens</code> រួចបញ្ជូន Plain-Text Token ត្រឡប់ទៅ Client <strong>តែម្តងគត់</strong>។</p>
          `,
          diagram: {
            caption: 'Laravel Sanctum Bearer Token Authentication Flow',
            steps: [
              { title: '1. POST /auth/login', sub: 'Email + Password' },
              { title: '2. Sanctum Issue', sub: 'Hash & Store Token', accent: true },
              { title: '3. Client Stores', sub: 'Bearer 1|abc987...' },
              { title: '4. API Request', sub: 'Authorization Header', accent: true },
              { title: '5. Verified', sub: '$request->user()' }
            ]
          }
        },
        {
          heading: '២. កូដពេញលេញ AuthController + Token Abilities + Rate Limiting',
          html: `
            <p>ការកំណត់ <code>abilities</code> (ឧ. <code>['orders:read', 'orders:create']</code>) និងថ្ងៃផុតកំណត់ <code>expiresAt</code> ជួយបង្កើនសុវត្ថិភាពដូចជា OAuth Scopes ដែរ។</p>
          `,
          codeTabs: [
            {
              label: 'app/Http/Controllers/Api/V1/AuthController.php',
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
            name: $data['device_name'] ?? 'api-client',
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

        // កំណត់ Abilities តាមតួនាទី User
        $abilities = $user->role === 'admin'
            ? ['*']
            : ['orders:read', 'orders:create'];

        $token = $user->createToken($data['device_name'], $abilities, now()->addDays(14))->plainTextToken;

        return response()->json([
            'token_type' => 'Bearer',
            'token'      => $token,
            'abilities'  => $abilities,
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        // លុបតែ Token នៃឧបករណ៍បច្ចុប្បន្ន (មិន Logout ឧបករណ៍ផ្សេងទេ)
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'បានចាកចេញពីប្រព័ន្ធដោយជោគជ័យ។']);
    }
}`
            },
            {
              label: 'Rate Limiting (AppServiceProvider.php)',
              lang: 'php',
              code: `use Illuminate\\Cache\\RateLimiting\\Limit;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\RateLimiter;

public function boot(): void
{
    // ការពារ Brute-force Login៖ អតិបរមា 5 ដង/នាទី តាម Email + IP
    RateLimiter::for('login', function (Request $request) {
        $key = strtolower((string) $request->input('email')) . '|' . $request->ip();

        return Limit::perMinute(5)->by($key);
    });

    // General API Limit៖ 60 Requests/នាទី សម្រាប់ User ម្នាក់
    RateLimiter::for('api', function (Request $request) {
        return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
    });
}`
            },
            {
              label: 'ឧទាហរណ៍ HTTP Request ជាមួយ Bearer Token',
              lang: 'http',
              code: `GET /api/v1/orders HTTP/1.1
Host: api.example.com
Accept: application/json
Authorization: Bearer 1|f8k9mQ2xL0pR7vN4wZ6yT3bC5dE8hJ1sK9uM

HTTP/1.1 200 OK
Content-Type: application/json

{
  "data": [
    { "id": 101, "status": "confirmed", "total": 89.00 }
  ]
}`
            }
          ],
          callout: {
            type: 'warn',
            title: 'កុំភ្លេច Trait HasApiTokens លើ User Model!',
            body: 'ត្រូវប្រាកដថា <code>App\\Models\\User</code> ប្រើ <code>use Laravel\\Sanctum\\HasApiTokens;</code> ដើម្បីអាចហៅ <code>$user->createToken(...)</code> និង <code>$user->tokens()</code> បាន។'
          }
        }
      ],
      quiz: [
        {
          question: 'តើ $request->user()->currentAccessToken()->delete() ខុសពី $request->user()->tokens()->delete() យ៉ាងដូចម្តេច?',
          options: [
            'ដូចគ្នាទាំងស្រុង',
            'currentAccessToken()->delete() លុបតែ Token នៃឧបករណ៍បច្ចុប្បន្ន រីឯ tokens()->delete() Logout គ្រប់ឧបករណ៍ទាំងអស់របស់ User',
            'tokens()->delete() លុប Account User ចេញពី DB',
            'currentAccessToken() ប្រើសម្រាប់តែ Admin'
          ],
          answer: 1,
          explanation: 'currentAccessToken()->delete() លុបតែ Token ដែលផ្ញើមកក្នុង Header បច្ចុប្បន្ន (Logout ពីទូរស័ព្ទមួយ) ខណៈ tokens()->delete() លុបរាល់ Tokens ទាំងអស់ (មានប្រយោជន៍ពេល User ប្តូរ Password)។'
        }
      ]
    },

    /* ======================================================================
       LESSON 14: Advanced Architecture — Actions, Events, Queues, Webhooks & Cache
       ====================================================================== */
    {
      id: '14-advanced-architecture',
      partId: 'part3',
      number: 14,
      level: 'advanced',
      levelLabel: 'Advanced',
      duration: '25 នាទី',
      shortTitle: 'Actions, Queues, Webhooks & Cache',
      title: 'Architecture កម្រិតខ្ពស់: Action Pattern, Queues, Webhooks និង Caching',
      summary: 'សរសេរ Code កម្រិត Senior៖ បំបែក Business Logic ជា Action Classes, ប្រើ DB Transactions, ដំណើរការការងារធ្ងន់តាម Queues, ផ្ញើ Signed Webhooks និង Redis Cache។',
      intro:
        'នៅពេលគម្រោង Laravel របស់អ្នករីកធំ និងមាន User រាប់ម៉ឺននាក់ ការដាក់ Business Logic ទាំងអស់ក្នុង Controller ឬផ្ញើ Email ផ្ទាល់ពេល User ចុចទិញ នឹងធ្វើឱ្យ API យឺត (3–5 វិនាទី) និងពិបាកថែទាំ។ ក្នុងមេរៀន Advanced នេះ យើងនឹងដោះស្រាយបញ្ហាទាំងនោះតាមបែប Enterprise។',
      keywords: ['Action Pattern', 'DB Transaction', 'lockForUpdate', 'Queues', 'Jobs', 'Events', 'Webhooks', 'HMAC', 'Redis Cache'],
      objectives: [
        'រៀបចំ Clean Business Logic ដោយប្រើ <code>Action Classes</code> + <code>DB::transaction()</code> + Pessimistic Locking',
        'បង្កើនល្បឿន Response ក្រោម 100ms ដោយរុញ Email និង Webhook ចូល <code>Background Queue Jobs</code>',
        'ប្រើប្រាស់ <code>Cache::remember()</code> និងដឹងវិធី Invalidate Cache ឱ្យត្រឹមត្រូវ'
      ],
      sections: [
        {
          heading: '១. លំហូរ Asynchronous Queues & Webhooks',
          html: `
            <p>ជំនួសឱ្យការឱ្យ User រង់ចាំ Server ផ្ញើ Email, បង្កើត PDF Invoice និងហៅ Webhook ទៅដៃគូ យើងរក្សាទុក Order ក្នុង DB រួច Dispatch Job ចូល Queue ហើយបញ្ជូន <code>201 Created</code> ភ្លាមៗក្នុងរយៈពេល ~40ms!</p>
          `,
          diagram: {
            caption: 'Asynchronous Job Queue & Webhook Pipeline',
            steps: [
              { title: 'API Controller', sub: 'Save Order (40ms)' },
              { title: 'Dispatch Job', sub: 'Push to Redis/DB Queue', accent: true },
              { title: 'Instant 201', sub: 'Fast UX Response' },
              { title: 'Queue Worker', sub: 'php artisan queue:work', accent: true },
              { title: 'Mail & Webhook', sub: 'Retry with Backoff' }
            ]
          }
        },
        {
          heading: '២. Action Class + DB Transaction + Queue Job + Signed Webhook',
          html: `
            <p>សូមមើលគំរូកូដ Production-Grade ខាងក្រោម ដែលការពារបញ្ហា <strong>Race Condition (លក់លើស Stock)</strong> ដោយប្រើ <code>lockForUpdate()</code> និងផ្ញើ Webhook ដោយមាន <strong>HMAC-SHA256 Signature</strong> ដើម្បីការពារការក្លែងបន្លំ៖</p>
          `,
          codeTabs: [
            {
              label: 'app/Actions/CreateOrderAction.php',
              lang: 'php',
              code: `<?php

namespace App\\Actions;

use App\\Jobs\\SendOrderWebhookJob;
use App\\Models\\Order;
use App\\Models\\Product;
use App\\Models\\User;
use Illuminate\\Support\\Facades\\DB;
use Illuminate\\Validation\\ValidationException;

class CreateOrderAction
{
    public function execute(User $user, array $items): Order
    {
        return DB::transaction(function () use ($user, $items) {
            $totalCents = 0;
            $lineItems = [];

            foreach ($items as $item) {
                // lockForUpdate() ការពារ User 2 នាក់ទិញផលិតផលចុងក្រោយ 1 ក្នុងពេលតែមួយ!
                $product = Product::whereKey($item['product_id'])
                    ->lockForUpdate()
                    ->firstOrFail();

                if ($product->stock < $item['quantity']) {
                    throw ValidationException::withMessages([
                        'items' => ["ផលិតផល {$product->name} មិនមានស្តុកគ្រប់គ្រាន់ទេ។"],
                    ]);
                }

                $product->decrement('stock', $item['quantity']);
                $subtotal = $product->price_cents * $item['quantity'];
                $totalCents += $subtotal;

                $lineItems[] = [
                    'product_id'       => $product->id,
                    'quantity'         => $item['quantity'],
                    'unit_price_cents' => $product->price_cents,
                ];
            }

            $order = $user->orders()->create([
                'status'      => 'confirmed',
                'total_cents' => $totalCents,
            ]);

            $order->items()->createMany($lineItems);

            // Dispatch Job ក្រោយ DB Transaction Commit ជោគជ័យតែប៉ុណ្ណោះ!
            SendOrderWebhookJob::dispatch($order)->afterCommit();

            return $order->load('items.product');
        });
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
    public array $backoff = [10, 60, 300]; // Retry ក្រោយ 10s, 1m, 5m បើដៃគូ Down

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

        // ចុះហត្ថលេខា HMAC-SHA256 ដើម្បីឱ្យភាគីទទួលផ្ទៀងផ្ទាត់ថាពិតជាមកពី Server យើង
        $signature = hash_hmac(
            'sha256',
            json_encode($payload),
            config('services.webhook.secret')
        );

        Http::timeout(10)
            ->withHeaders(['X-Webhook-Signature' => $signature])
            ->post(config('services.webhook.url'), $payload)
            ->throw(); // បើ HTTP >= 400 នឹងបោះ Exception ដើម្បីឱ្យ Queue Retry
    }
}`
            },
            {
              label: 'Caching Strategy (ProductController)',
              lang: 'php',
              code: `use App\\Models\\Product;
use Illuminate\\Support\\Facades\\Cache;

// Cache បញ្ជីផលិតផលពេញនិយមទុក 10 នាទី កាត់បន្ថយបន្ទុក Database 95%
$featured = Cache::remember('products:featured', now()->addMinutes(10), function () {
    return Product::query()
        ->with('category:id,name')
        ->where('is_featured', true)
        ->latest()
        ->take(12)
        ->get();
});

// កុំភ្លេចលុប Cache ពេល Admin Update ឬ Create ផលិតផលថ្មី!
Cache::forget('products:featured');`
            }
          ]
        }
      ],
      quiz: [
        {
          question: 'ហេតុអ្វីយើងគួរហៅ ->afterCommit() នៅពេល Dispatch Queue Job ពីខាងក្នុង DB::transaction()?',
          options: [
            'ដើម្បីឱ្យ Job រត់លឿនជាងមុន',
            'ដើម្បីការពារកុំឱ្យ Queue Worker អានទិន្នន័យមុនពេល DB Transaction Commit រួច ឬរត់ Job ទាំង Transaction Rollback',
            'ដើម្បីរក្សាទុក Job ក្នុង Session',
            'ដើម្បីបង្ខំឱ្យ Job រត់ក្នុង Browser'
          ],
          answer: 1,
          explanation: 'បើគ្មាន afterCommit() ហើយ Queue Worker រហ័សខ្លាំង វាអាចព្យាយាម Query Order ID ដែលមិនទាន់ Commit ចូល DB ឬរត់ Job ទាំង Transaction បរាជ័យ Rollback!'
        }
      ]
    },

    /* ======================================================================
       LESSON 15: Automated Testing, API Docs & Production Deployment
       ====================================================================== */
    {
      id: '15-testing-docs-deployment',
      partId: 'part3',
      number: 15,
      level: 'advanced',
      levelLabel: 'Advanced',
      duration: '22 នាទី',
      shortTitle: 'Testing, Docs & Deployment',
      title: 'Automated Testing (Pest), API Documentation និង Production Deployment',
      summary: 'សរសេរ Feature Tests ធានាគុណភាព API ជាមួយ Pest & Sanctum::actingAs(), បង្កើត OpenAPI Docs ស្វ័យប្រវត្តិ និង Checklist មុន Deploy ឡើង Production។',
      intro:
        'កូដដែលគ្មាន Test គឺជាកូដដែលអ្នកភ័យខ្លាចរាល់ពេល Deploy! Laravel មានឧបករណ៍ Testing ល្អបំផុតក្នុងពិភព Web Development — ជាពិសេស <strong>Pest PHP</strong> ដែលអានងាយដូចភាសាអង់គ្លេស។',
      keywords: ['Pest', 'PHPUnit', 'Feature Test', 'Sanctum::actingAs', 'Queue::fake', 'OpenAPI', 'Scramble', 'Deployment', 'optimize'],
      objectives: [
        'សរសេរ <code>Feature Tests</code> ពិនិត្យទាំង Happy Path, Validation 422, Unauthorized 401 និង Policy 403',
        'ប្រើ <code>Queue::fake()</code> និង <code>Sanctum::actingAs()</code> ដើម្បី Test API ដោយមិនប៉ះពាល់ប្រព័ន្ធខាងក្រៅ',
        'អនុវត្ត <strong>Production Optimization &amp; Security Checklist</strong> មុនពេលដាក់ឱ្យប្រើប្រាស់ពិតប្រាកដ'
      ],
      sections: [
        {
          heading: '១. ការសរសេរ API Feature Tests ជាមួយ Pest PHP',
          html: `
            <p>ការប្រើ <code>RefreshDatabase</code> Trait ធានាថាគ្រប់ Test នីមួយៗចាប់ផ្តើមពី Database ស្អាតថ្មី (ប្រើ In-Memory SQLite លឿនត្រឹមប៉ុន្មានមិល្លីវិនាទី)។</p>
          `,
          codeBlocks: [
            {
              filename: 'tests/Feature/Api/V1/OrderApiTest.php',
              lang: 'php',
              code: `<?php

use App\\Jobs\\SendOrderWebhookJob;
use App\\Models\\Product;
use App\\Models\\User;
use Illuminate\\Foundation\\Testing\\RefreshDatabase;
use Illuminate\\Support\\Facades\\Queue;
use Laravel\\Sanctum\\Sanctum;

uses(RefreshDatabase::class);

it('rejects unauthenticated requests to create an order', function () {
    $this->postJson('/api/v1/orders', [])
        ->assertUnauthorized(); // 401
});

it('creates an order, decrements stock, and dispatches webhook job', function () {
    Queue::fake();

    $user = User::factory()->create();
    $product = Product::factory()->create([
        'price_cents' => 2500,
        'stock'       => 10,
    ]);

    Sanctum::actingAs($user, ['orders:create']);

    $response = $this->postJson('/api/v1/orders', [
        'items' => [
            ['product_id' => $product->id, 'quantity' => 2],
        ],
    ]);

    $response->assertCreated() // 201
        ->assertJsonPath('data.status', 'confirmed')
        ->assertJsonPath('data.total_cents', 5000);

    // ផ្ទៀងផ្ទាត់ថាស្តុកពិតជាត្រូវបានកាត់ចេញពី 10 មក 8
    expect($product->fresh()->stock)->toBe(8);

    // ផ្ទៀងផ្ទាត់ថា Webhook Job ពិតជាត្រូវបានបញ្ជូនចូល Queue
    Queue::assertPushed(SendOrderWebhookJob::class);
});`
            },
            {
              filename: 'Terminal — រត់ Tests ទាំងអស់',
              lang: 'bash',
              code: `php artisan test --compact`
            }
          ]
        },
        {
          heading: '២. ការបង្កើត API Documentation ដោយស្វ័យប្រវត្តិ (OpenAPI / Scramble)',
          html: `
            <p>ជំនួសឱ្យការសរសេរ Postman Docs ដោយដៃដែលងាយហួសសម័យ អ្នកអាចដំឡើង Package <code>dedoc/scramble</code> ដែលវិភាគ FormRequest, Route និង API Resource របស់អ្នក រួចបង្កើត Interactive OpenAPI 3.1 UI នៅ <code>/docs/api</code> ដោយស្វ័យប្រវត្តិ!</p>
          `,
          codeBlocks: [
            {
              filename: 'Terminal — Auto OpenAPI Documentation',
              lang: 'bash',
              code: `composer require dedoc/scramble
# បើក Browser ទៅកាន់ http://localhost:8000/docs/api ដើម្បីមើល & សាកល្បង API ផ្ទាល់!`
            }
          ]
        },
        {
          heading: '៣. Production Deployment & Security Checklist',
          html: `
            <p>មុនពេលដាក់កម្មវិធី Laravel ឡើង Production Server (VPS, Laravel Forge, Cloud, Docker) ត្រូវពិនិត្យចំណុចសំខាន់ៗទាំងនេះជានិច្ច៖</p>
            <ul>
              <li>កំណត់ <code>APP_ENV=production</code> និង <code>APP_DEBUG=false</code> ក្នុង <code>.env</code> ជានិច្ច (ការពារកុំឱ្យលេចធ្លាយ Stack Trace &amp; DB Credentials)។</li>
              <li>ដំណើរការ <code>php artisan optimize</code> ដើម្បី Cache Config, Routes, Views និង Events។</li>
              <li>ប្រើ <strong>Supervisor</strong> ឬ <strong>Laravel Horizon</strong> ដើម្បីធានាថា <code>php artisan queue:work</code> ដំណើរការជាប់ជានិច្ច និង Restart ស្វ័យប្រវត្តិបើគាំង។</li>
              <li>ដំឡើង Cron Job មួយបន្ទាត់សម្រាប់ Task Scheduler៖ <code>* * * * * php /path/to/artisan schedule:run >> /dev/null 2>&1</code>។</li>
            </ul>
          `,
          codeBlocks: [
            {
              filename: 'deploy.sh — Zero-Stress Production Script',
              lang: 'bash',
              code: `composer install --no-dev --optimize-autoloader
php artisan migrate --force
php artisan optimize
php artisan queue:restart`
            }
          ]
        }
      ],
      quiz: [
        {
          question: 'តើការកំណត់ណាមួយក្នុង .env ដែលដាច់ខាតត្រូវតែជា false នៅលើ Production Server?',
          options: ['APP_CACHE', 'APP_DEBUG', 'QUEUE_CONNECTION', 'SESSION_ENCRYPT'],
          answer: 1,
          explanation: 'APP_DEBUG=false ការពារមិនឱ្យ Laravel បង្ហាញ Error Stack Trace, Environment Variables ឬ SQL Queries ទៅអ្នកប្រើប្រាស់ខាងក្រៅពេលមានកំហុសកើតឡើង។'
        }
      ]
    },

    /* ======================================================================
       LESSON 16: Capstone Real-World API Project
       ====================================================================== */
    {
      id: '16-api-project',
      partId: 'part3',
      number: 16,
      level: 'advanced',
      levelLabel: 'Capstone Project',
      duration: '30 នាទី',
      shortTitle: 'គម្រោងជាក់ស្តែង API (E-Commerce)',
      title: 'គម្រោងជាក់ស្តែង API: ប្រព័ន្ធ E-Commerce Order & Inventory REST API',
      summary: 'បញ្ចូលបច្ចេកទេស Advanced ទាំងអស់ជាប្រព័ន្ធ RESTful API ពេញលេញ៖ FormRequest, Action Pattern, Sanctum, Policy, API Resources និង cURL Testing។',
      intro:
        'សូមអបអរសាទរដែលអ្នកបានមកដល់មេរៀនចុងក្រោយ! ក្នុង Capstone Project នេះ យើងប្រមូលផ្តុំស្ថាបត្យកម្មល្អបំផុតទាំងអស់ដើម្បីបង្កើត <strong>E-Commerce Order REST API</strong> ដែលស្អាត សុវត្ថិភាព រហ័ស និងអាចយកទៅប្រើជា Portfolio ឬគម្រោងពិតប្រាកដបាន។',
      keywords: ['Capstone', 'E-Commerce API', 'OrderController', 'OrderResource', 'StoreOrderRequest', 'Policy', 'cURL'],
      objectives: [
        'ភ្ជាប់ <code>StoreOrderRequest</code> → <code>CreateOrderAction</code> → <code>OrderResource</code> → <code>OrderPolicy</code> យ៉ាងស៊ីចង្វាក់គ្នា',
        'ពិនិត្យមើល Controller ដែលស្អាតខ្លី ងាយអាន (Skinny Controller) ព្រោះ Logic ស្ថិតក្នុង Action Class',
        'សាកល្បងហៅ API ពិតប្រាកដដោយប្រើ <code>curl</code> ឬ EchoAPI / Postman'
      ],
      sections: [
        {
          heading: '១. ស្ថាបត្យកម្មពេញលេញនៃ Order API Module',
          html: `
            <p>សូមសង្កេតមើលរបៀបដែល <code>OrderController</code> មានទំហំតូចនិងស្អាតខ្លាំង៖ ការពិនិត្យទិន្នន័យស្ថិតក្នុង <code>StoreOrderRequest</code>, ការពិនិត្យសិទ្ធិស្ថិតក្នុង <code>OrderPolicy</code>, ការគណនានិងកាត់ស្តុកស្ថិតក្នុង <code>CreateOrderAction</code> ហើយការបង្ហាញ JSON ស្ថិតក្នុង <code>OrderResource</code>។</p>
          `,
          codeTabs: [
            {
              label: 'StoreOrderRequest.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Requests\\Api\\V1;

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
            items: $request->validated('items')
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

# 2. បង្កើត Order ថ្មីដោយប្រើ Token ដែលទទួលបាន
curl -X POST http://127.0.0.1:8000/api/v1/orders \\
  -H "Accept: application/json" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \\
  -d '{"items":[{"product_id":1,"quantity":2},{"product_id":3,"quantity":1}]}'`
            }
          ],
          callout: {
            type: 'tip',
            title: 'ជំហានបន្ទាប់នៃដំណើរ Laravel Mastery របស់អ្នក',
            body: 'ឥឡូវអ្នកមានមូលដ្ឋានគ្រឹះរឹងមាំទាំង <strong>Foundations</strong>, <strong>Full-Stack MVC</strong> និង <strong>RESTful API + Advanced Production</strong> ហើយ! សូមសាកល្បងយកគម្រោងទាំងពីរនេះទៅកសាងឡើងវិញលើម៉ាស៊ីនផ្ទាល់ បន្ថែម <code>Pest Tests</code> ហើយ Push ឡើង GitHub Portfolio របស់អ្នក។'
          }
        }
      ],
      quiz: [
        {
          question: 'ហេតុអ្វីយើងបំបែក Logic បង្កើត Order ទៅដាក់ក្នុង CreateOrderAction ជំនួសការសរសេរផ្ទាល់ក្នុង OrderController?',
          options: [
            'ព្រោះ Controller មិនអាចប្រើ DB::transaction() បានទេ',
            'ដើម្បីឱ្យ Controller ស្អាតខ្លី ងាយសរសេរ Unit Test និងអាចហៅ CreateOrderAction ប្រើឡើងវិញបានទាំងពី API, MVC Web និង Artisan Command',
            'ព្រោះ Laravel 11 បង្ខំឱ្យប្រើ Folder app/Actions',
            'ដើម្បីកាត់បន្ថយទំហំ Database'
          ],
          answer: 1,
          explanation: 'Action Pattern ជួយញែក Business Logic ចេញពី HTTP Layer ធ្វើឱ្យអ្នកអាចប្រើ Logic ដដែលនេះឡើងវិញពី Controller, Artisan CLI ឬ Queue Job ព្រមទាំងងាយ Test ជាងមុនច្រើន!'
        }
      ]
    }
  );
})();
