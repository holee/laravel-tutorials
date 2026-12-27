(function () {
  'use strict';

  window.LARAVEL_COURSE.parts.push({
    id: 'part1',
    badge: 'ផ្នែកទី ១ · PART 1 — FOUNDATIONS',
    shortTitle: '១. Foundations',
    title: 'មូលដ្ឋានគ្រឹះ Laravel 11+ និងស្ថាបត្យកម្មស្នូល (Core Architecture)',
    description:
      'ចាប់ផ្តើមពីសូន្យ៖ ស្វែងយល់ពីរបៀបដំណើរការរបស់ Laravel, រចនាសម្ព័ន្ធ Folder ជំនាន់ថ្មី, Artisan CLI, Routing, Middleware និង Service Container។'
  });

  window.LARAVEL_COURSE.lessons.push(
    /* ======================================================================
       LESSON 01: Introduction & Request Lifecycle
       ====================================================================== */
    {
      id: '01-introduction',
      partId: 'part1',
      number: 1,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '15 នាទី',
      shortTitle: 'ការណែនាំ Laravel & Lifecycle',
      title: 'ការណែនាំអំពី Laravel 11+ និង Request Lifecycle',
      summary: 'ស្គាល់ពីមូលហេតុដែល Developer ជ្រើសរើស Laravel, រចនាសម្ព័ន្ធ Folder សម័យថ្មី និងដំណើរជីវិតនៃ HTTP Request។',
      intro:
        'Laravel គឺជា PHP Web Application Framework ដែលមាន Syntax ស្រស់ស្អាត ងាយអាន និងមានឧបករណ៍ពេញលេញ (Batteries-Included) សម្រាប់បង្កើតទាំង Full-Stack MVC Website និង RESTful API កម្រិត Enterprise។ ក្នុងមេរៀនដំបូងនេះ យើងនឹងស្វែងយល់ពីមូលដ្ឋានគ្រឹះនៃ Laravel 11+ និងដំណើរការខាងក្នុងពេល User បើក Website។',
      keywords: ['Laravel', 'PHP', 'Request Lifecycle', 'Folder Structure', 'bootstrap/app.php', 'MVC', 'Artisan'],
      objectives: [
        'យល់ដឹងពីអត្ថប្រយោជន៍ និងប្រព័ន្ធ Ecosystem របស់ Laravel',
        'ស្គាល់តួនាទីនៃ Folder សំខាន់ៗក្នុង Laravel 11+ (<code>app/</code>, <code>bootstrap/</code>, <code>routes/</code>, <code>database/</code>)',
        'យល់ច្បាស់ពីដំណើរ <code>HTTP Request Lifecycle</code> ពី Browser រហូតដល់ Response'
      ],
      sections: [
        {
          heading: '១. ហេតុអ្វីត្រូវរៀន Laravel?',
          html: `
            <p>ក្នុងនាមជា Backend ឬ Full-Stack Developer ការសរសេរ PHP ទទេ (Vanilla PHP) សម្រាប់គម្រោងធំៗ ធ្វើឱ្យយើងត្រូវចំណាយពេលច្រើនលើរឿងដដែលៗ ដូចជា ការការពារ <code>SQL Injection</code>, <code>CSRF</code>, ប្រព័ន្ធ <code>Authentication</code>, <code>Routing</code> និងការរៀបចំ Database។</p>
            <p><strong>Laravel</strong> ដោះស្រាយបញ្ហាទាំងនេះដោយផ្តល់នូវស្ថាបត្យកម្មច្បាស់លាស់ និងឧបករណ៍ស្តង់ដារ៖</p>
            <ul>
              <li><strong>Eloquent ORM</strong> — ទំនាក់ទំនងជាមួយ Database ដោយប្រើ PHP Object ជំនួសឱ្យការសរសេរ Raw SQL ស្មុគស្មាញ។</li>
              <li><strong>Blade Template Engine</strong> — សរសេរ HTML លាយជាមួយ Logic យ៉ាងស្អាត និងគាំទ្រ Reusable Components។</li>
              <li><strong>Artisan CLI</strong> — បង្កើត Model, Controller, Migration ឬ Run Tests ត្រឹមមួយបន្ទាត់ Command។</li>
              <li><strong>Built-in Security &amp; API Ready</strong> — មាន <code>Sanctum</code>, <code>Gates &amp; Policies</code>, <code>Rate Limiting</code> និង <code>Queues</code> ស្រាប់។</li>
            </ul>
          `,
          callout: {
            type: 'tip',
            title: 'គន្លឹះគ្រូបង្រៀន (Teacher Note)',
            body: 'នៅក្នុង Laravel 11+ រចនាសម្ព័ន្ធ Project ត្រូវបានកែសម្រួលឱ្យកាន់តែស្អាត និងស្រាលជាងមុន (Streamlined Structure)។ ឯកសារចាស់ៗដូចជា <code>app/Http/Kernel.php</code> និង <code>app/Exceptions/Handler.php</code> ត្រូវបានបង្រួមចូលទៅក្នុង <code>bootstrap/app.php</code> តែមួយ។'
          }
        },
        {
          heading: '២. រចនាសម្ព័ន្ធ Folder ក្នុង Laravel 11+',
          html: `
            <p>នៅពេលបង្កើតគម្រោង Laravel ថ្មី អ្នកនឹងឃើញ Folder សំខាន់ៗដូចខាងក្រោម។ ការស្គាល់កន្លែងទុក Code នីមួយៗជួយឱ្យអ្នកអាចអាន និងថែទាំ Project ក្រុមការងារបានយ៉ាងលឿន៖</p>
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr>
                    <th>Folder / File</th>
                    <th>តួនាទីសំខាន់</th>
                    <th>ឧទាហរណ៍ Code ខាងក្នុង</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>app/Http/Controllers</code></td>
                    <td>គ្រប់គ្រង Logic ទទួល Request និងបញ្ជូន Response</td>
                    <td><code>PostController.php</code>, <code>OrderController.php</code></td>
                  </tr>
                  <tr>
                    <td><code>app/Models</code></td>
                    <td>Eloquent Models តំណាងឱ្យ Table ក្នុង Database</td>
                    <td><code>User.php</code>, <code>Product.php</code></td>
                  </tr>
                  <tr>
                    <td><code>bootstrap/app.php</code></td>
                    <td>ចំណុចកំណត់ Routing, Middleware និង Exception Handling</td>
                    <td><code>Application::configure()</code></td>
                  </tr>
                  <tr>
                    <td><code>database/</code></td>
                    <td>រក្សាទុក Migrations, Factories និង Seeders</td>
                    <td><code>create_posts_table.php</code></td>
                  </tr>
                  <tr>
                    <td><code>resources/views</code></td>
                    <td>ឯកសារ Blade Templates (UI HTML)</td>
                    <td><code>welcome.blade.php</code>, <code>layouts/app.blade.php</code></td>
                  </tr>
                  <tr>
                    <td><code>routes/</code></td>
                    <td>កំណត់ផ្លូវ URL ទាំង Web (<code>web.php</code>) និង API (<code>api.php</code>)</td>
                    <td><code>Route::get('/posts', ...)</code></td>
                  </tr>
                  <tr>
                    <td><code>public/index.php</code></td>
                    <td>Entry Point ដំបូងគេបង្អស់ដែលទទួលរាល់ HTTP Request</td>
                    <td>Web Server Root</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
          codeBlocks: [
            {
              filename: 'bootstrap/app.php',
              lang: 'php',
              code: `<?php

use Illuminate\\Foundation\\Application;
use Illuminate\\Foundation\\Configuration\\Exceptions;
use Illuminate\\Foundation\\Configuration\\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up', // Built-in Health Check Endpoint ក្នុង Laravel 11+
    )
    ->withMiddleware(function (Middleware $middleware) {
        // កំណត់ Global ឬ Alias Middleware នៅទីនេះ
    })
    ->withExceptions(function (Exceptions $exceptions) {
        // កំណត់របៀប Render ឬ Report Error នៅទីនេះ
    })
    ->create();`
            }
          ]
        },
        {
          heading: '៣. ដំណើរជីវិតនៃ HTTP Request (Request Lifecycle)',
          html: `
            <p>ដើម្បីក្លាយជា Developer កម្រិតខ្ពស់ អ្នកមិនត្រូវគ្រាន់តែចាំ Syntax ទេ ប៉ុន្តែត្រូវយល់ថា <strong>"តើមានអ្វីកើតឡើងនៅពេល User វាយ URL មួយចូល Browser?"</strong></p>
          `,
          diagram: {
            caption: 'Laravel HTTP Request Lifecycle',
            steps: [
              { title: 'public/index.php', sub: 'Entry Point' },
              { title: 'HTTP Kernel', sub: 'Boot Service Providers' },
              { title: 'Middleware', sub: 'Auth, CSRF, CORS', accent: true },
              { title: 'Router & Controller', sub: 'Business Logic & Model', accent: true },
              { title: 'Response', sub: 'HTML View ឬ JSON' }
            ]
          },
          afterHtml: `
            <ol>
              <li>រាល់ Request ទាំងអស់ចូលតាម <code>public/index.php</code> ជាមុនសិន ដើម្បីផ្ទុក Composer Autoloader។</li>
              <li><code>bootstrap/app.php</code> បង្កើត Application Instance (<code>Service Container</code>) និងចុះឈ្មោះ <code>Service Providers</code> ទាំងអស់ (Database, Queue, Validation, Routing)។</li>
              <li>Request ឆ្លងកាត់ <strong>Middleware Pipeline</strong> ដូចជា ការពិនិត្យ Session, CSRF Token, ឬ Sanctum API Token។</li>
              <li><strong>Router</strong> ផ្គូផ្គង URL ទៅកាន់ <code>Controller</code> ឬ Closure ដែលត្រូវគ្នា។</li>
              <li>Controller ទាញទិន្នន័យពី <code>Model</code> រួចបញ្ជូន <code>Response</code> (Blade View ឬ JSON) ត្រឡប់ទៅ Browser វិញ។</li>
            </ol>
          `
        }
      ],
      quiz: [
        {
          question: 'នៅក្នុង Laravel 11+ តើឯកសារណាដែលជាកន្លែងកំណត់ Routing, Middleware និង Exception Handling ស្នូល?',
          options: [
            'app/Http/Kernel.php',
            'bootstrap/app.php',
            'config/routes.php',
            'public/index.php'
          ],
          answer: 1,
          explanation: 'ត្រឹមត្រូវ! Laravel 11+ បានបង្រួមការកំណត់ Routing, Middleware និង Exceptions ទៅក្នុង bootstrap/app.php តាមរយៈ Application::configure()។'
        },
        {
          question: 'តើឯកសារណាដែលជាចំណុចចាប់ផ្តើម (Entry Point) ដំបូងបង្អស់សម្រាប់រាល់ HTTP Request?',
          options: [
            'routes/web.php',
            'app/Models/User.php',
            'public/index.php',
            'artisan'
          ],
          answer: 2,
          explanation: 'រាល់ HTTP Request ទាំងអស់ត្រូវបាន Web Server បញ្ជូនទៅ public/index.php មុនគេបង្អស់ ដើម្បីចាប់ផ្តើមដំណើរការ Laravel Framework។'
        }
      ]
    },

    /* ======================================================================
       LESSON 02: Environment Setup, Composer & Artisan CLI
       ====================================================================== */
    {
      id: '02-setup-artisan',
      partId: 'part1',
      number: 2,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '15 នាទី',
      shortTitle: 'Environment, Composer & Artisan',
      title: 'ការដំឡើង Environment, Composer និង Artisan CLI',
      summary: 'រៀបចំឧបករណ៍អភិវឌ្ឍន៍ PHP 8.2+, Composer, ការកំណត់ .env និងប្រើប្រាស់ Artisan CLI ព្រមទាំង Tinker ឱ្យស្ទាត់ជំនាញ។',
      intro:
        'មុននឹងចាប់ផ្តើមសរសេរ Code ការរៀបចំ Local Development Environment ឱ្យបានត្រឹមត្រូវ និងចេះប្រើ Artisan Command-Line Interface នឹងជួយបង្កើនល្បឿនការងាររបស់អ្នកទ្វេដង។',
      keywords: ['Composer', 'Artisan', 'Tinker', '.env', 'Laravel Herd', 'SQLite', 'MySQL', 'Setup'],
      objectives: [
        'ដំឡើង និងបង្កើតគម្រោង Laravel ថ្មីតាមរយៈ <code>Composer</code> ឬ <code>Laravel Installer</code>',
        'យល់ពីការកំណត់ Configuration ក្នុងឯកសារ <code>.env</code> និងសុវត្ថិភាព <code>APP_KEY</code>',
        'ចេះប្រើប្រាស់ពាក្យបញ្ជា <code>php artisan</code> សំខាន់ៗ និង <code>php artisan tinker</code>'
      ],
      sections: [
        {
          heading: '១. តម្រូវការមូលដ្ឋាន និងការបង្កើតគម្រោងថ្មី',
          html: `
            <p>ដើម្បីដំណើរការ Laravel 11+ អ្នកត្រូវការ <strong>PHP 8.2 ឬខ្ពស់ជាងនេះ</strong>, <strong>Composer</strong> (PHP Dependency Manager) និង <strong>Node.js</strong> (សម្រាប់ Vite នៅពេលធ្វើ Frontend MVC)។</p>
            <p>ជម្រើស Environment លឿនបំផុតតាមប្រព័ន្ធប្រតិបត្តិការ៖</p>
            <ul>
              <li><strong>macOS / Windows:</strong> ប្រើ <code>Laravel Herd</code> (ដំឡើង PHP + Composer + Nginx ដោយស្វ័យប្រវត្តិ) ឬ <code>Laragon</code>។</li>
              <li><strong>Linux / Docker:</strong> ដំឡើង PHP CLI + Composer ផ្ទាល់ ឬប្រើ <code>Laravel Sail</code> (Docker Environment)។</li>
            </ul>
          `,
          codeBlocks: [
            {
              filename: 'Terminal — បង្កើតគម្រោង Laravel ថ្មី',
              lang: 'bash',
              code: `# វិធីទី ១៖ បង្កើតតាម Composer
composer create-project laravel/laravel my-academy

# វិធីទី ២៖ ដំឡើង Laravel Installer Global (ណែនាំ)
composer global require laravel/installer
laravel new my-academy

# ចូលទៅក្នុង Folder គម្រោង រួចបើក Local Server
cd my-academy
php artisan serve
# បើក Browser ទៅកាន់ http://127.0.0.1:8000`
            }
          ]
        },
        {
          heading: '២. ការកំណត់ឯកសារ .env (Environment Configuration)',
          html: `
            <p>ឯកសារ <code>.env</code> រក្សាទុកព័ត៌មានសម្ងាត់ និងការកំណត់តាមបរិយាកាស (Local, Staging, Production) ដូចជា Database Password, API Keys និង Mail Credentials។ <strong>ហាមដាច់ខាត Commit ឯកសារ <code>.env</code> ឡើង GitHub!</strong></p>
            <p>ចាប់ពី Laravel 11 ឡើងទៅ ប្រព័ន្ធប្រើ <code>SQLite</code> ជា Database លំនាំដើម (Default) ដើម្បីងាយស្រួលចាប់ផ្តើមភ្លាមៗ ប៉ុន្តែអ្នកអាចប្តូរទៅ <code>MySQL</code> ឬ <code>PostgreSQL</code> បានយ៉ាងងាយ។</p>
          `,
          codeBlocks: [
            {
              filename: '.env',
              lang: 'env',
              code: `APP_NAME="Laravel Mastery KH"
APP_ENV=local
APP_KEY=base64:generated-automatically-by-artisan
APP_DEBUG=true
APP_URL=http://localhost:8000

# ប្រើ MySQL សម្រាប់គម្រោងជាក់ស្តែង
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel_academy
DB_USERNAME=root
DB_PASSWORD=secret

# ឬប្រើ SQLite (ងាយស្រួលសម្រាប់រៀន និង Testing)
# DB_CONNECTION=sqlite`
            }
          ],
          callout: {
            type: 'warn',
            title: 'កំហុសញឹកញាប់ (Common Mistake)',
            body: 'កុំហៅ <code>env(\'DB_HOST\')</code> ដោយផ្ទាល់នៅក្នុង Controller ឬ Model ព្រោះពេលអ្នក Run <code>php artisan config:cache</code> លើ Production មុខងារ <code>env()</code> នឹងត្រឡប់ <code>null</code>! ត្រូវហៅ <code>env()</code> តែក្នុង Folder <code>config/*.php</code> ប៉ុណ្ណោះ ហើយប្រើ <code>config(\'app.name\')</code> ជំនួសវិញ។'
          }
        },
        {
          heading: '៣. ពាក្យបញ្ជា Artisan CLI និង Tinker ដែលត្រូវចេះ',
          html: `
            <p><code>Artisan</code> គឺជាជំនួយការដ៏ពូកែរបស់អ្នក។ ខាងក្រោមជា Commands ដែល Developer ប្រើជារៀងរាល់ថ្ងៃ៖</p>
          `,
          codeBlocks: [
            {
              filename: 'Terminal — Essential Artisan Commands',
              lang: 'bash',
              code: `# មើលបញ្ជី Routes ទាំងអស់ក្នុងគម្រោង
php artisan route:list

# បង្កើត Model + Migration + Factory + Resource Controller ក្នុងពាក្យបញ្ជាតែមួយ!
php artisan make:model Course -mfc --resource

# Run Database Migrations ទាំងអស់
php artisan migrate

# លុប Table ទាំងអស់ រួច Migrate ឡើងវិញ និងបញ្ចូលទិន្នន័យសាកល្បង (Seeder)
php artisan migrate:fresh --seed

# សម្អាត Cache ទាំងអស់ពេលមានបញ្ហា Config ឬ Route
php artisan optimize:clear

# បើក Interactive PHP Shell ដើម្បីសាកល្បង Query ឬ Code ផ្ទាល់
php artisan tinker`
            },
            {
              filename: 'Tinker Interactive Session',
              lang: 'php',
              code: `// នៅខាងក្នុង php artisan tinker អ្នកអាចសាកល្បង Eloquent ភ្លាមៗ៖
>>> App\\Models\\User::count();
=> 10

>>> App\\Models\\User::factory()->create(['name' => 'Sokha Meas']);
=> App\\Models\\User { id: 11, name: "Sokha Meas", email: "..." }`
            }
          ]
        }
      ],
      quiz: [
        {
          question: 'ហេតុអ្វីយើងមិនគួរហៅ function env() ដោយផ្ទាល់នៅក្នុង Controller?',
          options: [
            'ព្រោះ env() ដំណើរការយឺតខ្លាំង',
            'ព្រោះនៅពេល Run php artisan config:cache វានឹងត្រឡប់តម្លៃ null',
            'ព្រោះ PHP 8.2 លែងគាំទ្រ env()',
            'ព្រោះវាបង្ហាញ Password ទៅ Browser'
          ],
          answer: 1,
          explanation: 'នៅពេល Configuration ត្រូវបាន Cache (config:cache) លើ Production ឯកសារ .env លែងត្រូវបានអានទៀតហើយ ដូច្នេះ env() ក្រៅ Folder config/ នឹងត្រឡប់ null។ ត្រូវប្រើ config("key") ជំនួស។'
        }
      ]
    },

    /* ======================================================================
       LESSON 03: Routing, Parameters & Middleware
       ====================================================================== */
    {
      id: '03-routing-middleware',
      partId: 'part1',
      number: 3,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '20 នាទី',
      shortTitle: 'Routing & Middleware',
      title: 'Routing, Route Model Binding និង Middleware',
      summary: 'កំណត់ផ្លូវ URL គ្រប់ប្រភេទ (GET, POST, PUT, DELETE), Named Routes, Route Groups, Route Model Binding និងបង្កើត Custom Middleware។',
      intro:
        'Routing គឺជាផែនទីផ្លូវនៃកម្មវិធី Web របស់អ្នក ដែលប្រាប់ Laravel ថា URL ណាត្រូវដំណើរការ Logic ណា។ រីឯ Middleware គឺជា "អ្នកយាមទ្វារ" ដែលត្រួតពិនិត្យ HTTP Request មុនពេលអនុញ្ញាតឱ្យចូលដល់ Controller។',
      keywords: ['Routing', 'Route Parameters', 'Named Routes', 'Route Model Binding', 'Middleware', 'Prefix', 'Fallback'],
      objectives: [
        'បង្កើត Routes សម្រាប់ HTTP Verbs ទាំងអស់ និងប្រើ Required / Optional Parameters',
        'ប្រើប្រាស់ <code>Named Routes</code> និង <code>Route Groups</code> ឱ្យ Code មានរបៀបរៀបរយ',
        'ប្រើ <code>Route Model Binding</code> ដើម្បីទាញ Model ដោយស្វ័យប្រវត្តិ',
        'បង្កើត និងចុះឈ្មោះ Custom <code>Middleware</code> តាមស្តង់ដារ Laravel 11+'
      ],
      sections: [
        {
          heading: '១. ការបង្កើត Routes និង Route Parameters',
          html: `
            <p>រាល់ Web Routes ស្ថិតនៅក្នុង <code>routes/web.php</code> (មាន Session &amp; CSRF ការពារស្រាប់)។ Laravel គាំទ្រ HTTP Verbs ទាំងអស់៖ <code>get</code>, <code>post</code>, <code>put</code>, <code>patch</code>, <code>delete</code>។</p>
          `,
          codeBlocks: [
            {
              filename: 'routes/web.php',
              lang: 'php',
              code: `<?php

use App\\Http\\Controllers\\CourseController;
use Illuminate\\Support\\Facades\\Route;

// 1. Basic Route
Route::get('/', function () {
    return view('welcome');
})->name('home');

// 2. Required Parameter + Regex Constraint
Route::get('/courses/{id}', [CourseController::class, 'show'])
    ->whereNumber('id')
    ->name('courses.show');

// 3. Optional Parameter (ដាក់សញ្ញា ? និងតម្លៃ Default)
Route::get('/lessons/{slug?}', function (?string $slug = 'introduction') {
    return "អ្នកកំពុងមើលមេរៀន៖ {$slug}";
})->name('lessons.read');

// 4. Route Group — កំណត់ Prefix, Name Prefix និង Middleware រួមគ្នា
Route::prefix('admin')
    ->name('admin.')
    ->middleware(['auth', 'role:admin'])
    ->group(function () {
        Route::get('/dashboard', [CourseController::class, 'dashboard'])->name('dashboard');
        Route::resource('courses', CourseController::class);
    });`
            }
          ]
        },
        {
          heading: '២. Route Model Binding — លែងបាច់សរសេរ findOrFail() ដដែលៗ',
          html: `
            <p>ជំនួសឱ្យការទទួល <code>$id</code> ហើយសរសេរ <code>Course::findOrFail($id)</code> គ្រប់ Controller Method អ្នកអាចដាក់ Type-Hint Model ផ្ទាល់ក្នុង Parameter។ Laravel នឹង Query Database និងបោះ Error <code>404 Not Found</code> ដោយស្វ័យប្រវត្តិបើរកមិនឃើញ!</p>
          `,
          codeBlocks: [
            {
              filename: 'routes/web.php — Implicit & Custom Key Binding',
              lang: 'php',
              code: `use App\\Models\\Course;
use Illuminate\\Support\\Facades\\Route;

// ស្វែងរកតាម id ដោយស្វ័យប្រវត្តិ (SELECT * FROM courses WHERE id = ?)
Route::get('/courses/{course}', function (Course $course) {
    return view('courses.show', compact('course'));
});

// ស្វែងរកតាម slug ជំនួស id (SEO-friendly URL: /courses/laravel-mastery)
Route::get('/courses/{course:slug}', function (Course $course) {
    return view('courses.show', compact('course'));
});`
            }
          ]
        },
        {
          heading: '៣. ការបង្កើត និងចុះឈ្មោះ Custom Middleware',
          html: `
            <p>ឧបមាថាយើងចង់បង្កើត Middleware ឈ្មោះ <code>EnsureUserHasRole</code> ដើម្បីអនុញ្ញាតឱ្យតែ Admin ឬ Instructor ចូលប្រើ Route ពិសេស។</p>
          `,
          codeTabs: [
            {
              label: 'Terminal',
              lang: 'bash',
              code: `php artisan make:middleware EnsureUserHasRole`
            },
            {
              label: 'app/Http/Middleware/EnsureUserHasRole.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Middleware;

use Closure;
use Illuminate\\Http\\Request;
use Symfony\\Component\\HttpFoundation\\Response;

class EnsureUserHasRole
{
    public function handle(Request $request, Closure $next, string $role): Response
    {
        if (! $request->user() || $request->user()->role !== $role) {
            abort(403, 'អ្នកមិនមានសិទ្ធិចូលប្រើទំព័រនេះទេ។');
        }

        // អនុញ្ញាតឱ្យ Request បន្តដំណើរទៅ Controller
        return $next($request);
    }
}`
            },
            {
              label: 'bootstrap/app.php',
              lang: 'php',
              code: `<?php

use App\\Http\\Middleware\\EnsureUserHasRole;
use Illuminate\\Foundation\\Application;
use Illuminate\\Foundation\\Configuration\\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withMiddleware(function (Middleware $middleware) {
        // ចុះឈ្មោះ Alias ដើម្បីប្រើក្នុង Route: ->middleware('role:admin')
        $middleware->alias([
            'role' => EnsureUserHasRole::class,
        ]);
    })
    ->create();`
            }
          ],
          callout: {
            type: 'note',
            title: 'Named Routes ជួយអ្វីខ្លះ?',
            body: 'ពេលអ្នកប្រើ <code>route(\'courses.show\', $course)</code> ក្នុង Blade ឬ Controller ជំនួសការសរសេរ Hardcode URL <code>/courses/5</code> បើថ្ងៃក្រោយអ្នកប្តូរ URL ទៅ <code>/academy/courses/5</code> គ្រប់ Link ទាំងអស់ក្នុង Website នឹង Update ដោយស្វ័យប្រវត្តិ!'
          }
        }
      ],
      quiz: [
        {
          question: 'តើ Route មួយណាប្រើ Route Model Binding ដើម្បីស្វែងរក Course តាម Column "slug"?',
          options: [
            'Route::get("/courses/{slug}", fn(Course $course) => ...)',
            'Route::get("/courses/{course:slug}", fn(Course $course) => ...)',
            'Route::get("/courses/{course->slug}", fn(Course $course) => ...)',
            'Route::bind("/courses/{course}", "slug")'
          ],
          answer: 1,
          explanation: 'Syntax {course:slug} ប្រាប់ Laravel ឱ្យ Query Model Course ដោយប្រើ Column slug ជំនួស Primary Key id។'
        }
      ]
    },

    /* ======================================================================
       LESSON 04: Service Container, DI, Service Providers & Facades
       ====================================================================== */
    {
      id: '04-container-providers',
      partId: 'part1',
      number: 4,
      level: 'intermediate',
      levelLabel: 'Intermediate',
      duration: '20 នាទី',
      shortTitle: 'Service Container & Providers',
      title: 'Service Container, Dependency Injection និង Service Providers',
      summary: 'យល់ដឹងពីបេះដូងនៃស្ថាបត្យកម្ម Laravel៖ Automatic Dependency Injection, Interface Binding, Service Providers និង Facades។',
      intro:
        'មេរៀននេះគឺជាគន្លឹះដែលបែងចែករវាងអ្នកសរសេរ Laravel ធម្មតា និង Senior Laravel Engineer។ នៅពេលអ្នកយល់ពី <code>Service Container</code> អ្នកនឹងអាចសរសេរ Code ដែលស្អាត ងាយប្តូរប្រព័ន្ធ (Decoupled) និងងាយសរសេរ Unit Test។',
      keywords: ['Service Container', 'Dependency Injection', 'IoC', 'Interface', 'Service Provider', 'Facade', 'Singleton'],
      objectives: [
        'យល់ពីគោលការណ៍ <code>Dependency Injection (DI)</code> និង Automatic Resolution របស់ Laravel',
        'ចេះ Bind <code>Interface</code> ទៅកាន់ Concrete Class ក្នុង <code>AppServiceProvider</code>',
        'យល់ភាពខុសគ្នារវាង <code>bind()</code> និង <code>singleton()</code> និងរបៀបដំណើរការរបស់ <code>Facades</code>'
      ],
      sections: [
        {
          heading: '១. តើ Dependency Injection និង Service Container ជាអ្វី?',
          html: `
            <p><strong>Service Container</strong> គឺជាប្រអប់គ្រប់គ្រងការបង្កើត Class Dependencies ដោយស្វ័យប្រវត្តិ (Inversion of Control)។</p>
            <p>ជំនួសឱ្យការសរសេរ <code>$mailer = new PaymentService(new StripeClient(...))</code> ដោយដៃក្នុង Controller អ្នកគ្រាន់តែប្រកាស Type-Hint ក្នុង Constructor ឬ Method ហើយ Laravel នឹងចាក់បញ្ចូល (Inject) Object នោះឱ្យអ្នកដោយស្វ័យប្រវត្តិ!</p>
          `,
          codeTabs: [
            {
              label: 'app/Contracts/PaymentGateway.php',
              lang: 'php',
              code: `<?php

namespace App\\Contracts;

interface PaymentGateway
{
    public function charge(int $amountCents, string $currency = 'USD'): array;
}`
            },
            {
              label: 'app/Services/BakongPaymentGateway.php',
              lang: 'php',
              code: `<?php

namespace App\\Services;

use App\\Contracts\\PaymentGateway;

class BakongPaymentGateway implements PaymentGateway
{
    public function charge(int $amountCents, string $currency = 'USD'): array
    {
        return [
            'provider' => 'KHQR Bakong',
            'amount'   => $amountCents / 100,
            'currency' => $currency,
            'status'   => 'paid',
        ];
    }
}`
            },
            {
              label: 'app/Providers/AppServiceProvider.php',
              lang: 'php',
              code: `<?php

namespace App\\Providers;

use App\\Contracts\\PaymentGateway;
use App\\Services\\BakongPaymentGateway;
use Illuminate\\Support\\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        // bind(): បង្កើត Instance ថ្មីរាល់ពេលហៅ
        // singleton(): បង្កើត Instance តែម្តងគត់ក្នុងមួយ Request
        $this->app->singleton(PaymentGateway::class, function ($app) {
            return new BakongPaymentGateway();
        });
    }

    public function boot(): void
    {
        // កំណត់ Global Rules ក្រោយ Services ទាំងអស់ត្រូវបាន Register រួច
    }
}`
            },
            {
              label: 'app/Http/Controllers/CheckoutController.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Controllers;

use App\\Contracts\\PaymentGateway;
use Illuminate\\Http\\Request;

class CheckoutController extends Controller
{
    // Laravel Service Container នឹង Inject BakongPaymentGateway ដោយស្វ័យប្រវត្តិ!
    public function __construct(
        private readonly PaymentGateway $gateway
    ) {}

    public function pay(Request $request)
    {
        $receipt = $this->gateway->charge(amountCents: 2500, currency: 'USD');

        return response()->json($receipt);
    }
}`
            }
          ]
        },
        {
          heading: '២. ភាពខុសគ្នារវាង register() និង boot() ក្នុង Service Provider',
          html: `
            <ul>
              <li><code>register()</code> — ប្រើសម្រាប់ <strong>Bind</strong> Classes ចូល Service Container តែប៉ុណ្ណោះ។ ហាមប្រើ Routes, Events ឬ Model ក្នុងនេះ ព្រោះ Service ផ្សេងទៀតអាចមិនទាន់ Register រួច។</li>
              <li><code>boot()</code> — ដំណើរការក្រោយពេលរាល់ Service Providers ទាំងអស់ Register រួចរាល់។ អ្នកអាចកំណត់ <code>Model::shouldBeStrict()</code>, <code>Gate::define()</code>, <code>RateLimiter::for()</code> ឬ View Composers នៅទីនេះ។</li>
            </ul>
          `,
          codeBlocks: [
            {
              filename: 'app/Providers/AppServiceProvider.php — Production Best Practice',
              lang: 'php',
              code: `use Illuminate\\Database\\Eloquent\\Model;

public function boot(): void
{
    // ការពារកំហុស N+1 Lazy Loading និង Silent Attribute Discard ពេលអភិវឌ្ឍន៍ (Local)
    Model::shouldBeStrict(! $this->app->isProduction());
}`
            }
          ]
        },
        {
          heading: '៣. តើ Facades ដំណើរការយ៉ាងដូចម្តេច?',
          html: `
            <p>អ្នកប្រហែលជាធ្លាប់ឃើញ Code ដូចជា <code>Cache::get('courses')</code>, <code>Log::info('Saved')</code> ឬ <code>Storage::disk('s3')</code>។ វាមើលទៅដូចជា Static Method ប៉ុន្តែតាមពិត <strong>Facade</strong> គឺជា Static Proxy ដែលទៅទាញ Object ពិតចេញពី <code>Service Container</code> នៅពីក្រោយខ្នង! ហេតុនេះទើបយើងនៅតែអាច Mock វាបានយ៉ាងស្រួលពេលសរសេរ Test (ឧ. <code>Storage::fake('public')</code>)។</p>
          `
        }
      ],
      quiz: [
        {
          question: 'តើ Method ណាមួយក្នុង Service Container ដែលបង្កើត Instance តែម្តងគត់ និងប្រើឡើងវិញក្នុងមួយ Request?',
          options: [
            '$this->app->bind()',
            '$this->app->singleton()',
            '$this->app->make()',
            '$this->app->factory()'
          ],
          answer: 1,
          explanation: 'singleton() បង្កើត Instance តែម្តងគត់ពេល Resolve ដំបូង រួចបញ្ជូន Instance ដដែលនោះសម្រាប់ការហៅបន្តបន្ទាប់ក្នុង Lifecycle ដូចគ្នា។'
        }
      ]
    }
  );
})();
