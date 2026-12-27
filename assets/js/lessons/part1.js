(function () {
  'use strict';

  window.LARAVEL_COURSE.parts.push({
    id: 'part1',
    badge: 'ផ្នែកទី ១ · PART 1 — FOUNDATIONS',
    shortTitle: '១. Foundations',
    title: 'មូលដ្ឋានគ្រឹះ Laravel 11+ និងស្ថាបត្យកម្មស្នូល (៧ មេរៀន)',
    description:
      'ចាប់ផ្តើមពីកម្រិតដំបូងបំផុត៖ PHP 8.2+ Syntax, ការដំឡើង Environment, Artisan CLI, Routing, Request/Response, Middleware, Database Migrations, Query Builder, Factories & Seeders និង Service Container។'
  });

  window.LARAVEL_COURSE.lessons.push(
    /* ======================================================================
       LESSON 01: Introduction, Modern PHP & Request Lifecycle
       ====================================================================== */
    {
      id: '01-introduction',
      partId: 'part1',
      number: 1,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '25 នាទី',
      shortTitle: 'ការណែនាំ Laravel & PHP 8.2+',
      title: 'ការណែនាំអំពី Laravel 11+, PHP 8.2+ Syntax និង Request Lifecycle',
      summary: 'យល់ច្បាស់ថា Laravel ជាអ្វី ប្រៀបធៀប Vanilla PHP vs Laravel, រំលឹក PHP 8.2+ Syntax ដែលប្រើញឹកញាប់, រចនាសម្ព័ន្ធ Folder និងដំណើរ HTTP Request Lifecycle។',
      intro:
        'ប្រសិនបើអ្នកទើបចាប់ផ្តើមរៀន Backend ឬធ្លាប់សរសេរ PHP ធម្មតា មេរៀនដំបូងនេះនឹងជួយឱ្យអ្នកយល់ពីរូបភាពធំនៃ <strong>Laravel 11+</strong> មុនពេលសរសេរកូដដំបូង។ យើងនឹងរៀនពីមូលហេតុដែលក្រុមហ៊ុនធំៗប្រើ Framework, Syntax ថ្មីៗនៃ PHP 8.2+ ដែល Laravel ប្រើប្រចាំថ្ងៃ និងដំណើរការខាងក្នុងនៅពេល Browser ផ្ញើ Request មក Server។',
      keywords: ['Laravel', 'PHP 8.2', 'Request Lifecycle', 'Folder Structure', 'bootstrap/app.php', 'Vanilla PHP', 'Constructor Promotion'],
      objectives: [
        'យល់ភាពខុសគ្នារវាងការសរសេរ <strong>Vanilla PHP</strong> និង <strong>Laravel Framework</strong>',
        'អាន និងសរសេរ <code>PHP 8.2+ Syntax</code> (Type Hints, Arrow Functions, Constructor Promotion, Match)',
        'ស្គាល់តួនាទីនៃ Folder សំខាន់ៗទាំងអស់ក្នុង Laravel 11+ និងឯកសារ <code>bootstrap/app.php</code>',
        'យល់លំដាប់ ៥ ជំហាននៃ <code>HTTP Request Lifecycle</code> ពីពេល User ចុច Link រហូតដល់ឃើញទំព័រ Web'
      ],
      sections: [
        {
          heading: '១. តើ Laravel ជាអ្វី? ហេតុអ្វីមិនសរសេរ PHP ទទេ (Vanilla PHP)?',
          analogy: {
            title: 'ឧទាហរណ៍ប្រៀបធៀបក្នុងជីវិតពិត៖ ការសាងសង់ផ្ទះ',
            body: 'ការសរសេរ <strong>Vanilla PHP</strong> ប្រៀបដូចជាការសាងសង់ផ្ទះដោយត្រូវផលិតឥដ្ឋ លាយស៊ីម៉ង់ត៍ និងធ្វើទ្វារបង្អួចដោយដៃផ្ទាល់តាំងពីសូន្យ។ រីឯ <strong>Laravel</strong> ប្រៀបដូចជាមានប្លង់វិស្វកម្មស្តង់ដារ គ្រឹះរឹងមាំ ប្រព័ន្ធទឹកភ្លើង និងប្រព័ន្ធសុវត្ថិភាពរៀបចំស្រាប់ — អ្នកគ្រាន់តែផ្តោតលើការរចនាបន្ទប់ និងមុខងារពិសេសនៃផ្ទះរបស់អ្នក (Business Logic) ប៉ុណ្ណោះ!'
          },
          html: `
            <p>នៅពេលអ្នកបង្កើត Website ពិតប្រាកដមួយ អ្នកត្រូវការមុខងារមូលដ្ឋានជាច្រើនដូចជា៖ ការភ្ជាប់ Database ដោយការពារ <code>SQL Injection</code>, ប្រព័ន្ធ Login/Register ដោយ Hash Password ឱ្យមានសុវត្ថិភាព, ការការពារ <code>CSRF</code> &amp; <code>XSS</code>, ការបំបែក URL (Routing) និងការផ្ញើ Email។</p>
            <p>សូមមើលភាពខុសគ្នារវាងការទាញទិន្នន័យសិស្សពី Database រវាង Vanilla PHP និង Laravel៖</p>
          `,
          codeTabs: [
            {
              label: 'Vanilla PHP (វែង និងងាយភ្លាត់សុវត្ថិភាព)',
              lang: 'php',
              code: `<?php
// ត្រូវសរសេរ PDO Connection, Prepare Statement, Escape HTML ដោយដៃទាំងអស់
$pdo = new PDO('mysql:host=127.0.0.1;dbname=school', 'root', 'secret');
$stmt = $pdo->prepare('SELECT * FROM courses WHERE is_published = :pub ORDER BY created_at DESC LIMIT 10');
$stmt->execute(['pub' => 1]);
$courses = $stmt->fetchAll(PDO::FETCH_ASSOC);

foreach ($courses as $course) {
    echo '<h2>' . htmlspecialchars($course['title'], ENT_QUOTES, 'UTF-8') . '</h2>';
}`
            },
            {
              label: 'Laravel 11+ (ខ្លី ស្អាត និងសុវត្ថិភាពស្រាប់)',
              lang: 'php',
              code: `<?php
// Controller: ប្រើ Eloquent ORM — ការពារ SQL Injection ដោយស្វ័យប្រវត្តិ
$courses = Course::where('is_published', true)
    ->latest()
    ->paginate(10);

return view('courses.index', compact('courses'));`
            }
          ],
          walkthrough: [
            '<code>Course::where(\'is_published\', true)</code> បង្កើត Prepared SQL Statement ដោយស្វ័យប្រវត្តិ ការពារ SQL Injection ១០០%។',
            '<code>->latest()</code> តម្រៀបទិន្នន័យតាម <code>created_at DESC</code> ដោយមិនបាច់សរសេរ SQL វែង។',
            '<code>->paginate(10)</code> បែងចែកទំព័រ ១០ ធាតុក្នុងមួយទំព័រ រួមជាមួយប៊ូតុង Next/Previous ដោយស្វ័យប្រវត្តិ!'
          ]
        },
        {
          heading: '២. PHP 8.2+ Modern Syntax ដែលអ្នកត្រូវស្គាល់មុនរៀន Laravel',
          html: `
            <p>សិស្សជាច្រើនអានកូដ Laravel មិនយល់ មិនមែនដោយសារ Laravel ពិបាកទេ ប៉ុន្តែដោយសារមិនទាន់ស្គាល់ Syntax ថ្មីៗនៃ <strong>PHP 8.x</strong>។ សូមពិនិត្យមើល Syntax ទាំង ៥ ដែលអ្នកនឹងឃើញគ្រប់មេរៀន៖</p>
          `,
          codeBlocks: [
            {
              filename: 'php8-syntax-essentials.php',
              lang: 'php',
              code: `<?php

// 1. Constructor Property Promotion (ប្រកាស Property + Assign ក្នុងបន្ទាត់តែមួយ)
class InvoiceService
{
    public function __construct(
        private readonly string $currency = 'USD',
        private int $taxPercent = 10
    ) {}
}

// 2. Arrow Function (fn) — ខ្លីជាង function() { return ...; }
$prices = [10, 20, 30];
$withTax = array_map(fn (int $price) => $price * 1.1, $prices);

// 3. Named Arguments — ប្រាប់ឈ្មោះ Parameter ផ្ទាល់ ងាយអានមិនច្រឡំលំដាប់
$service = new InvoiceService(taxPercent: 0, currency: 'KHR');

// 4. Nullsafe Operator (?->) & Null Coalescing (??)
// បើ $user ជា null មិន Error ទេ វាត្រឡប់ 'Guest' ភ្លាម
$name = $user?->profile?->displayName ?? 'Guest';

// 5. Match Expression (ជំនួស switch — ខ្លីជាង មាន strict comparison ===)
$badge = match ($status) {
    'paid'     => 'បានបង់ប្រាក់',
    'pending'  => 'កំពុងរង់ចាំ',
    'canceled' => 'បានបោះបង់',
    default    => 'មិនស្គាល់ស្ថានភាព',
};`
            }
          ],
          walkthrough: [
            '<strong>Constructor Property Promotion:</strong> ជំនួសឱ្យការសរសេរ <code>private string $currency;</code> ហើយ <code>$this->currency = $currency;</code> អ្នកគ្រាន់តែដាក់ <code>private</code> ក្នុង <code>__construct()</code> តែម្តង។',
            '<strong>Arrow Function <code>fn()</code>:</strong> ប្រើញឹកញាប់ណាស់ក្នុង Laravel Collection, Routes និង Blade Components។',
            '<strong>Nullsafe <code>?-></code>:</strong> ការពារ Error <code>Attempt to read property on null</code> នៅពេល Object មានតម្លៃ <code>null</code>។'
          ]
        },
        {
          heading: '៣. រចនាសម្ព័ន្ធ Folder លម្អិតក្នុង Laravel 11+',
          html: `
            <p>នៅពេលបង្កើតគម្រោង Laravel ថ្មី អ្នកនឹងឃើញ Folder ច្រើន ប៉ុន្តែក្នុងការអភិវឌ្ឍន៍ប្រចាំថ្ងៃ អ្នកនឹងចំណាយពេល <strong>៩០%</strong> នៅក្នុង Folder ទាំង ៧ ខាងក្រោម៖</p>
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr>
                    <th>Folder / File</th>
                    <th>តួនាទីសំខាន់</th>
                    <th>ពេលណាត្រូវចូលកែ?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>app/Http/Controllers</code></td>
                    <td>ទទួល Request, ដំណើរការ Logic, បញ្ជូន View ឬ JSON</td>
                    <td>រាល់ពេលបង្កើតមុខងារ CRUD ឬ API Endpoint</td>
                  </tr>
                  <tr>
                    <td><code>app/Models</code></td>
                    <td>Eloquent Models តំណាង Table ក្នុង Database</td>
                    <td>រាល់ពេលបង្កើត Table ថ្មី ឬភ្ជាប់ Relationship</td>
                  </tr>
                  <tr>
                    <td><code>bootstrap/app.php</code></td>
                    <td>មជ្ឈមណ្ឌលកំណត់ Routing, Middleware &amp; Exceptions</td>
                    <td>ពេលចុះឈ្មោះ Custom Middleware ឬ JSON Error Handler</td>
                  </tr>
                  <tr>
                    <td><code>database/</code></td>
                    <td>រក្សា <code>migrations/</code>, <code>factories/</code>, <code>seeders/</code></td>
                    <td>រាល់ពេលបង្កើត ឬកែ Table និងបង្កើតទិន្នន័យសាកល្បង</td>
                  </tr>
                  <tr>
                    <td><code>resources/views</code></td>
                    <td>ឯកសារ Blade Templates (<code>.blade.php</code>)</td>
                    <td>ពេលរចនា HTML UI សម្រាប់ MVC Web</td>
                  </tr>
                  <tr>
                    <td><code>routes/</code></td>
                    <td><code>web.php</code> (MVC), <code>api.php</code> (REST API), <code>console.php</code></td>
                    <td>រាល់ពេលបន្ថែម URL ថ្មីក្នុងកម្មវិធី</td>
                  </tr>
                  <tr>
                    <td><code>tests/</code></td>
                    <td>Automated Feature Tests &amp; Unit Tests</td>
                    <td>ពេលសរសេរ Test ផ្ទៀងផ្ទាត់ថាកូដដើរត្រឹមត្រូវ</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
          codeBlocks: [
            {
              filename: 'bootstrap/app.php — ចំណុចកំណត់ស្នូលក្នុង Laravel 11+',
              lang: 'php',
              code: `<?php

use Illuminate\\Foundation\\Application;
use Illuminate\\Foundation\\Configuration\\Exceptions;
use Illuminate\\Foundation\\Configuration\\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',          // ផ្លូវសម្រាប់ MVC Web
        api: __DIR__.'/../routes/api.php',          // ផ្លូវសម្រាប់ RESTful API
        commands: __DIR__.'/../routes/console.php', // Artisan & Scheduled Tasks
        health: '/up',                              // URL ពិនិត្យថា Server នៅរស់ (HTTP 200)
    )
    ->withMiddleware(function (Middleware $middleware) {
        // កន្លែងចុះឈ្មោះ Middleware alias ឬ Global Middleware
    })
    ->withExceptions(function (Exceptions $exceptions) {
        // កន្លែងកំណត់របៀប Render JSON Errors ឬ Report ទៅ Sentry/Log
    })
    ->create();`
            }
          ]
        },
        {
          heading: '៤. ដំណើរជីវិតនៃ HTTP Request (Request Lifecycle មួយជំហានម្តងៗ)',
          html: `
            <p>សូមស្រមៃថា User ម្នាក់វាយ <code>https://academy.kh/courses</code> ចូល Browser ហើយចុច Enter។ នេះជាអ្វីដែលកើតឡើងក្នុងរយៈពេលត្រឹម ~20 មិល្លីវិនាទី៖</p>
          `,
          diagram: {
            caption: 'លំហូរ HTTP Request Lifecycle ក្នុង Laravel 11+',
            steps: [
              { title: '1. public/index.php', sub: 'ទទួល Request ដំបូង' },
              { title: '2. bootstrap/app.php', sub: 'បើក Container & Providers' },
              { title: '3. Middleware', sub: 'Session, CSRF, Auth', accent: true },
              { title: '4. Router → Controller', sub: 'Model & Business Logic', accent: true },
              { title: '5. HTTP Response', sub: 'HTML ឬ JSON ទៅ Client' }
            ]
          },
          afterHtml: `
            <ol>
              <li><strong>ជំហានទី ១ (Entry Point):</strong> Web Server (Nginx/Apache) បញ្ជូនរាល់ Request ទៅឯកសារតែមួយគត់គឺ <code>public/index.php</code> ដើម្បីផ្ទុក Composer Autoloader។</li>
              <li><strong>ជំហានទី ២ (Bootstrapping):</strong> <code>bootstrap/app.php</code> បង្កើត <code>Application</code> Instance ហើយដំណើរការ <code>Service Providers</code> ទាំងអស់ (Database, Routing, Validation, Session)។</li>
              <li><strong>ជំហានទី ៣ (Middleware Pipeline):</strong> Request ឆ្លងកាត់ Middleware ដូចជា ការបើក Session, ការផ្ទៀងផ្ទាត់ CSRF Token ឬពិនិត្យថា User បាន Login ឬនៅ។</li>
              <li><strong>ជំហានទី ៤ (Routing &amp; Controller):</strong> Router ស្វែងរក Route ដែលត្រូវនឹង URL <code>/courses</code> ហើយហៅ <code>CourseController@index</code> ដើម្បីទាញទិន្នន័យពី Model។</li>
              <li><strong>ជំហានទី ៥ (Response):</strong> Controller បញ្ជូន HTML View ឬ JSON Response ត្រឡប់តាម Middleware វិញ (ដើម្បីរក្សា Cookie/Session) រួចផ្ញើទៅ Browser!</li>
            </ol>
          `,
          callout: {
            type: 'tip',
            title: 'គន្លឹះគ្រូបង្រៀន៖ ហេតុអ្វីត្រូវយល់ Lifecycle?',
            body: 'ពេលអ្នកជួប Error ដូចជា <code>404 Not Found</code> (បញ្ហានៅជំហាន Router), <code>419 Page Expired</code> (បញ្ហានៅជំហាន CSRF Middleware) ឬ <code>500 Internal Server Error</code> (បញ្ហានៅ Controller/Model) ការយល់ Lifecycle ជួយឱ្យអ្នកដឹងភ្លាមថាត្រូវទៅ Debug កន្លែងណា!'
          }
        }
      ],
      practice: {
        prompt: 'សាកល្បងសរសេរ PHP 8.2+ Class មួយឈ្មោះថា <code>CourseSummary</code> ដោយប្រើ Constructor Property Promotion និង Match Expression។',
        steps: [
          'បង្កើត Constructor ដែលទទួល <code>public readonly string $title</code> និង <code>public readonly string $level</code>។',
          'បង្កើត Method <code>levelKhmer(): string</code> ប្រើ <code>match</code> ដើម្បីបម្លែង <code>beginner → កម្រិតដំបូង</code>, <code>intermediate → កម្រិតមធ្យម</code>, <code>advanced → កម្រិតខ្ពស់</code>។'
        ],
        solution: {
          note: 'នេះជាកូដគំរូដោយប្រើ PHP 8.2+ Modern Syntax ដែលអ្នកនឹងជួបញឹកញាប់ក្នុង Laravel 11+៖',
          code: {
            filename: 'CourseSummary.php',
            lang: 'php',
            code: `<?php

class CourseSummary
{
    public function __construct(
        public readonly string $title,
        public readonly string $level = 'beginner',
    ) {}

    public function levelKhmer(): string
    {
        return match ($this->level) {
            'beginner'     => 'កម្រិតដំបូង',
            'intermediate' => 'កម្រិតមធ្យម',
            'advanced'     => 'កម្រិតខ្ពស់',
            default        => 'ទូទៅ',
        };
    }
}`
          }
        }
      },
      quiz: [
        {
          question: 'នៅក្នុង Laravel 11+ តើឯកសារណាដែលជាកន្លែងកំណត់ Routing, Middleware និង Exception Handling ស្នូល?',
          options: ['app/Http/Kernel.php', 'bootstrap/app.php', 'config/routes.php', 'public/index.php'],
          answer: 1,
          explanation: 'ត្រឹមត្រូវ! Laravel 11+ បានបង្រួមការកំណត់ Routing, Middleware និង Exceptions ទៅក្នុង bootstrap/app.php តាមរយៈ Application::configure()។'
        },
        {
          question: 'តើ Operator មួយណារបស់ PHP 8 ការពារ Error នៅពេលចូលប្រើ Property ឬ Method លើ Object ដែលអាចជា null?',
          options: ['->', '=>', '?->', '::'],
          answer: 2,
          explanation: 'Nullsafe Operator (?->) នឹងត្រឡប់ null ដោយស្វ័យប្រវត្តិជំនួសការបោះ Error ប្រសិនបើ Object ខាងឆ្វេងជា null។'
        },
        {
          question: 'តើឯកសារណាដែលជាចំណុចចាប់ផ្តើម (Entry Point) ដំបូងបង្អស់សម្រាប់រាល់ HTTP Request?',
          options: ['routes/web.php', 'app/Models/User.php', 'public/index.php', 'artisan'],
          answer: 2,
          explanation: 'រាល់ HTTP Request ទាំងអស់ត្រូវបាន Web Server បញ្ជូនទៅ public/index.php មុនគេបង្អស់ ដើម្បីចាប់ផ្តើម Laravel Lifecycle។'
        }
      ]
    },

    /* ======================================================================
       LESSON 02: Environment Setup, Composer, .env & Artisan CLI
       ====================================================================== */
    {
      id: '02-setup-artisan',
      partId: 'part1',
      number: 2,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '25 នាទី',
      shortTitle: 'Setup, Composer & Artisan',
      title: 'ការដំឡើង Environment, Composer, .env និង Artisan CLI',
      summary: 'ណែនាំលម្អិតពីការដំឡើង PHP 8.2+, Composer, បង្កើតគម្រោង Laravel ដំបូង, ភាពខុសគ្នារវាង .env និង config(), Artisan Commands និង Debugging។',
      intro:
        'មុននឹងចាប់ផ្តើមបង្កើត Website ឬ API អ្នកត្រូវរៀបចំ Local Development Environment ឱ្យដើរស្រួល និងចេះប្រើ <code>Composer</code> + <code>Artisan CLI</code>។ មេរៀននេះពន្យល់មួយជំហានម្តងៗ តាំងពីដំឡើងកម្មវិធី រហូតដល់ការ Debug កូដដូចអ្នកជំនាញ។',
      keywords: ['Composer', 'Artisan', 'Tinker', '.env', 'config()', 'Laravel Herd', 'Laragon', 'dd()', 'Debugging'],
      objectives: [
        'ដំឡើង Local Environment (PHP 8.2+, Composer, Node.js) តាមប្រព័ន្ធ Windows, macOS ឬ Linux',
        'បង្កើតគម្រោង Laravel ថ្មី និងយល់ពីឯកសារ <code>composer.json</code> &amp; <code>vendor/</code>',
        'យល់ច្បាស់ពីរបៀបប្រើ <code>.env</code> ទល់នឹង <code>config()</code> និងសារៈសំខាន់នៃ <code>APP_KEY</code>',
        'ប្រើប្រាស់ពាក្យបញ្ជា <code>php artisan</code>, <code>tinker</code> និងមុខងារ Debug <code>dd()</code> / <code>dump()</code>'
      ],
      sections: [
        {
          heading: '១. ការជ្រើសរើស និងដំឡើង Local Environment',
          html: `
            <p>ដើម្បីដំណើរការ Laravel 11+ លើម៉ាស៊ីនផ្ទាល់ អ្នកត្រូវការកម្មវិធី ៣ យ៉ាង៖ <strong>PHP 8.2+</strong>, <strong>Composer</strong> (សម្រាប់ដំឡើង PHP Packages) និង <strong>Database</strong> (SQLite មានស្រាប់ ឬ MySQL/PostgreSQL)។</p>
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr>
                    <th>ប្រព័ន្ធប្រតិបត្តិការ</th>
                    <th>ឧបករណ៍ណែនាំ (ងាយបំផុត)</th>
                    <th>អត្ថប្រយោជន៍</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Windows</strong></td>
                    <td><strong>Laravel Herd</strong> ឬ <strong>Laragon</strong></td>
                    <td>ដំឡើង PHP, Composer, Nginx, MySQL ក្នុងកម្មវិធីតែមួយ មិនបាច់កំណត់ PATH ស្មុគស្មាញ</td>
                  </tr>
                  <tr>
                    <td><strong>macOS</strong></td>
                    <td><strong>Laravel Herd</strong> (ផ្លូវការពី Laravel)</td>
                    <td>បង្កើត Domain <code>my-app.test</code> ដោយស្វ័យប្រវត្តិ លឿនខ្លាំង</td>
                  </tr>
                  <tr>
                    <td><strong>Linux / Docker</strong></td>
                    <td>PHP CLI + Composer ឬ <strong>Laravel Sail</strong></td>
                    <td>បរិយាកាសដូច Production Server ១០០%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
          codeBlocks: [
            {
              filename: 'Terminal — ពិនិត្យ Version និងបង្កើតគម្រោងដំបូង',
              lang: 'bash',
              code: `# ជំហានទី ១៖ ពិនិត្យថា PHP (>= 8.2) និង Composer បានដំឡើងរួចហើយ
php -v
composer -V

# ជំហានទី ២៖ បង្កើតគម្រោង Laravel ថ្មីឈ្មោះ "academy"
composer create-project laravel/laravel academy

# ជំហានទី ៣៖ ចូលក្នុង Folder គម្រោង រួចបើក Local Server
cd academy
php artisan serve`
            }
          ],
          walkthrough: [
            '<code>composer create-project laravel/laravel academy</code> នឹងទាញយក Framework Laravel ព្រមទាំង Dependencies ទាំងអស់ចូល Folder <code>vendor/</code> និងបង្កើត <code>.env</code> + <code>APP_KEY</code> ឱ្យអ្នកដោយស្វ័យប្រវត្តិ។',
            '<code>php artisan serve</code> បើក Web Server នៅ <code>http://127.0.0.1:8000</code>។ ពេលអ្នកបើក Browser ចូល URL នេះ អ្នកនឹងឃើញទំព័រ Welcome របស់ Laravel!'
          ]
        },
        {
          heading: '២. ការយល់ច្បាស់ពី .env និង config/*.php',
          analogy: {
            title: 'ឧទាហរណ៍ប្រៀបធៀប៖ កាតសម្គាល់ផ្ទាល់ខ្លួន',
            body: '<code>.env</code> ប្រៀបដូចជា "សោផ្ទះ និងលេខសម្ងាត់ធនាគារ" ដែលខុសគ្នាតាមម៉ាស៊ីន (ម៉ាស៊ីនអ្នករៀនប្រើ Password ផ្សេង Server ពិតប្រើ Password ផ្សេង)។ ដូច្នេះឯកសារ <code>.env</code> ត្រូវបានដាក់ក្នុង <code>.gitignore</code> ដើម្បី<strong>កុំឱ្យ Upload ឡើង GitHub</strong> ជាដាច់ខាត! ជំនួសមកវិញ GitHub ទុកតែឯកសារគំរូ <code>.env.example</code> ដែលគ្មាន Password ពិត។'
          },
          html: `
            <p>ចាប់ពី Laravel 11 ឡើងទៅ Database លំនាំដើមគឺ <code>sqlite</code> (រក្សាទុកក្នុង <code>database/database.sqlite</code> មិនចាំបាច់បើក MySQL Server)។ ប៉ុន្តែនៅពេលអ្នកចង់ប្រើ MySQL សូមកែ <code>.env</code> ដូចខាងក្រោម៖</p>
          `,
          codeTabs: [
            {
              label: '.env (កំណត់ Database & App)',
              lang: 'env',
              code: `APP_NAME="Laravel Mastery KH"
APP_ENV=local
APP_KEY=base64:v9kQ8...   # សោសម្រាប់ Encrypt Session & Cookies (បង្កើតដោយ php artisan key:generate)
APP_DEBUG=true             # ដាក់ true ពេលអភិវឌ្ឍន៍, ត្រូវតែដាក់ false ពេលឡើង Production!
APP_URL=http://127.0.0.1:8000

# ជម្រើសទី ១៖ SQLite (ងាយបំផុតសម្រាប់ចាប់ផ្តើម)
# DB_CONNECTION=sqlite

# ជម្រើសទី ២៖ MySQL (សម្រាប់គម្រោងពិតប្រាកដ)
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel_academy
DB_USERNAME=root
DB_PASSWORD=secret`
            },
            {
              label: 'config/services.php (វិធីត្រឹមត្រូវក្នុងការអាន .env)',
              lang: 'php',
              code: `<?php

// ✅ ត្រូវ៖ អាន env() តែនៅក្នុង Folder config/*.php ប៉ុណ្ណោះ
return [
    'bakong' => [
        'merchant_id' => env('BAKONG_MERCHANT_ID'),
        'secret_key'  => env('BAKONG_SECRET_KEY'),
    ],
];

// នៅក្នុង Controller ឬ Service ហៅប្រើ config() ជំនួស env()៖
// $merchantId = config('services.bakong.merchant_id');`
            }
          ],
          callout: {
            type: 'warn',
            title: 'កំហុសញឹកញាប់បំផុតរបស់អ្នកចាប់ផ្តើមដំបូង!',
            body: 'កុំហៅ <code>env(\'BAKONG_SECRET_KEY\')</code> ផ្ទាល់ក្នុង Controller ឬ Model! ព្រោះនៅពេល Deploy ឡើង Production Server យើងតែង Run <code>php artisan config:cache</code> ដើម្បីបង្កើនល្បឿន ហើយពេលនោះ Laravel ឈប់អានឯកសារ <code>.env</code> ទៀតហើយ ធ្វើឱ្យ <code>env()</code> ត្រឡប់តម្លៃ <code>null</code> ទាំងអស់!'
          }
        },
        {
          heading: '៣. តារាង Artisan CLI Commands សំខាន់ៗប្រចាំថ្ងៃ',
          html: `
            <p><code>Artisan</code> គឺជាឧបករណ៍ Command-Line ដែលភ្ជាប់មកជាមួយ Laravel។ ជំនួសឱ្យការបង្កើតឯកសារ PHP និងសរសេរ Boilerplate ដោយដៃ អ្នកគ្រាន់តែវាយ Command មួយបន្ទាត់៖</p>
          `,
          codeBlocks: [
            {
              filename: 'Terminal — 10 Artisan Commands ដែល Developer ប្រើរាល់ថ្ងៃ',
              lang: 'bash',
              code: `# 1. មើលពាក្យបញ្ជា Artisan ទាំងអស់
php artisan list

# 2. មើលបញ្ជី URL Routes ទាំងអស់ + Controller + Middleware
php artisan route:list

# 3. បង្កើត Model + Migration + Factory + Seeder + Resource Controller ក្នុងម្តង!
php artisan make:model Course -a

# 4. បង្កើត Model + Migration + Factory តែ 3 យ៉ាង
php artisan make:model Lesson -mf

# 5. រត់ Migrations បង្កើត Tables ក្នុង Database
php artisan migrate

# 6. លុប Tables ទាំងអស់ រួច Migrate ថ្មី និងបញ្ចូល Fake Data (ប្រើតែលើ Local!)
php artisan migrate:fresh --seed

# 7. សម្អាត Cache ទាំងអស់ (Config, Route, View, Event) ពេលកែកូដតែមិនប្តូរ
php artisan optimize:clear

# 8. បើក Interactive PHP Shell (សាកល្បង Eloquent Query ផ្ទាល់)
php artisan tinker`
            }
          ]
        },
        {
          heading: '៤. ការ Debug កូដយ៉ាងរហ័សជាមួយ dd(), dump() និង Tinker',
          html: `
            <p>ពេលកូដមិនដើរតាមបំណង កុំទាយ! Laravel មាន Helper Functions ដ៏អស្ចារ្យសម្រាប់ឆ្លុះមើលតម្លៃអថេរភ្លាមៗ៖</p>
            <ul>
              <li><code>dd($variable)</code> (<strong>Dump and Die</strong>): បង្ហាញទិន្នន័យយ៉ាងស្អាតលើ Browser ឬ Terminal រួច<strong>បញ្ឈប់</strong>ដំណើរការកូដត្រឹមនោះភ្លាម។</li>
              <li><code>dump($variable)</code>: បង្ហាញទិន្នន័យដូច <code>dd()</code> ដែរ ប៉ុន្តែ<strong>បន្ត</strong>ដំណើរការកូដខាងក្រោមទៀត (ល្អសម្រាប់ដាក់ក្នុង Loop)។</li>
              <li><code>logger($data)</code> ឬ <code>Log::info('Debug', ['id' => 5])</code>: កត់ត្រាចូលឯកសារ <code>storage/logs/laravel.log</code> (ល្អសម្រាប់ Debug API ឬ Background Job)។</li>
            </ul>
          `,
          codeBlocks: [
            {
              filename: 'Terminal — សាកល្បងកូដផ្ទាល់ក្នុង php artisan tinker',
              lang: 'php',
              code: `// វាយ php artisan tinker ក្នុង Terminal រួចសាកល្បង៖
>>> Str::slug('Laravel 11 Mastery ជាភាសាខ្មែរ');
=> "laravel-11-mastery"

>>> now()->addDays(7)->format('d/m/Y');
=> "03/01/2027"

>>> App\\Models\\User::count();
=> 0`
            }
          ]
        }
      ],
      practice: {
        prompt: 'អនុវត្តផ្ទាល់លើម៉ាស៊ីនរបស់អ្នកជាមួយ Artisan CLI និង Configuration៖',
        steps: [
          'បង្កើតគម្រោង Laravel ថ្មីឈ្មោះ <code>laravel-practice</code> ហើយបើក <code>php artisan serve</code>។',
          'បន្ថែម <code>SCHOOL_NAME="Phnom Penh Tech"</code> ក្នុង <code>.env</code> រួចបន្ថែម <code>\'school_name\' => env(\'SCHOOL_NAME\')</code> ក្នុង <code>config/app.php</code>។',
          'បើក <code>php artisan tinker</code> រួចវាយ <code>config(\'app.school_name\')</code> ដើម្បីពិនិត្យលទ្ធផល។'
        ],
        solution: {
          note: 'នៅក្នុង Terminal អ្នកនឹងឃើញលទ្ធផលដូចខាងក្រោម៖',
          code: {
            filename: 'Tinker Expected Output',
            lang: 'php',
            code: `>>> config('app.school_name')
=> "Phnom Penh Tech"`
          }
        }
      },
      quiz: [
        {
          question: 'ហេតុអ្វីយើងមិនគួរហៅ env() ដោយផ្ទាល់នៅក្នុង Controller?',
          options: [
            'ព្រោះ env() ដំណើរការយឺតខ្លាំង',
            'ព្រោះនៅពេល Run php artisan config:cache លើ Production វានឹងត្រឡប់តម្លៃ null',
            'ព្រោះ PHP 8.2 លែងគាំទ្រ env()',
            'ព្រោះវាបង្ហាញ Password ទៅ Browser'
          ],
          answer: 1,
          explanation: 'ពេល Configuration ត្រូវបាន Cache ឯកសារ .env លែងត្រូវបានអានទៀតហើយ ដូច្នេះ env() ក្រៅ Folder config/ នឹងត្រឡប់ null។ ត្រូវប្រើ config("key") ជានិច្ច។'
        },
        {
          question: 'តើ Function មួយណាបង្ហាញតម្លៃអថេរហើយបញ្ឈប់ដំណើរការកូដភ្លាមៗ?',
          options: ['dump()', 'dd()', 'echo()', 'logger()'],
          answer: 1,
          explanation: 'dd() មកពីពាក្យ "Dump and Die" — វាបង្ហាញរចនាសម្ព័ន្ធទិន្នន័យយ៉ាងស្អាត រួចបញ្ឈប់ Execution ភ្លាមៗ។'
        }
      ]
    },

    /* ======================================================================
       LESSON 03: Routing Deep Dive
       ====================================================================== */
    {
      id: '03-routing',
      partId: 'part1',
      number: 3,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '25 នាទី',
      shortTitle: 'Routing & Model Binding',
      title: 'Routing ពីដំបូងដល់កម្រិតខ្ពស់ (Parameters, Named Routes & Model Binding)',
      summary: 'រៀនបង្កើតផ្លូវ URL គ្រប់ប្រភេទ, Dynamic Parameters, Regex Constraints, Named Routes, Route Groups, Route Model Binding និង 404 Fallback។',
      intro:
        '<strong>Routing</strong> គឺជាផែនទីផ្លូវនៃកម្មវិធីរបស់អ្នក ដែលប្រាប់ Laravel ថា <em>"នៅពេល User ចូលមក URL នេះ ដោយប្រើ HTTP Method នេះ តើត្រូវហៅ Function ឬ Controller ណាមួយមកដោះស្រាយ?"</em>។ មេរៀននេះពន្យល់ពី Route សាមញ្ញបំផុត រហូតដល់បច្ចេកទេសជំនាញ។',
      keywords: ['Routing', 'HTTP Verbs', 'Route Parameters', 'Named Routes', 'Route Groups', 'Route Model Binding', 'Fallback'],
      objectives: [
        'បង្កើត Routes តាម HTTP Methods ទាំង ៥ (<code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>)',
        'ចាប់យកទិន្នន័យពី URL ដោយប្រើ Required Parameters, Optional Parameters និង Validation Constraints',
        'រៀបចំ Routes ឱ្យមានសណ្តាប់ធ្នាប់ដោយប្រើ <code>Named Routes</code> និង <code>Route Groups</code>',
        'ប្រើប្រាស់ <code>Route Model Binding</code> (តាម <code>id</code> និង <code>slug</code>) ដើម្បីកាត់បន្ថយកូដដដែលៗ'
      ],
      sections: [
        {
          heading: '១. តើ Route ជាអ្វី? និង HTTP Methods ទាំង ៥',
          analogy: {
            title: 'ឧទាហរណ៍ប្រៀបធៀប៖ អ្នកទទួលភ្ញៀវនៅមន្ទីរពេទ្យ',
            body: 'Router ប្រៀបដូចជាអ្នកទទួលភ្ញៀវនៅច្រកចូល៖ បើភ្ញៀវសួររក <code>/about</code> គាត់ណែនាំទៅបន្ទប់ព័ត៌មាន; បើភ្ញៀវចង់ចុះឈ្មោះ <code>POST /register</code> គាត់បញ្ជូនទៅបន្ទប់ចុះឈ្មោះ; បើភ្ញៀវរកបន្ទប់ដែលគ្មាន គាត់ប្រាប់ថា <code>404 Not Found</code>!'
          },
          html: `
            <p>រាល់ Web Routes ទាំងអស់ត្រូវសរសេរក្នុង <code>routes/web.php</code>។ HTTP មានសកម្មភាព (Verbs) ៥ ប្រភេទសំខាន់ៗ៖</p>
            <ul>
              <li><code>Route::get()</code> — <strong>អាន/បើកមើលទំព័រ</strong> (មិនកែប្រែទិន្នន័យក្នុង Database)</li>
              <li><code>Route::post()</code> — <strong>បញ្ជូនទិន្នន័យដើម្បីបង្កើតថ្មី</strong> (ឧ. បង្កើតគណនី, បង្កើតអត្ថបទ)</li>
              <li><code>Route::put()</code> / <code>Route::patch()</code> — <strong>កែប្រែទិន្នន័យដែលមានស្រាប់</strong> (PUT កែទាំងអស់, PATCH កែតែផ្នែកខ្លះ)</li>
              <li><code>Route::delete()</code> — <strong>លុបទិន្នន័យ</strong></li>
            </ul>
          `,
          codeBlocks: [
            {
              filename: 'routes/web.php — Basic Routes & Redirects',
              lang: 'php',
              code: `<?php

use Illuminate\\Support\\Facades\\Route;

// 1. Closure Route សាមញ្ញ (បង្ហាញអត្ថបទ ឬ View)
Route::get('/', function () {
    return view('welcome');
});

// 2. Shortcut បើគ្រាន់តែចង់បង្ហាញ Blade View ដោយគ្មាន Logic
Route::view('/about', 'pages.about', ['version' => '11.x']);

// 3. Redirect ពី URL ចាស់ទៅ URL ថ្មី (301 Permanent Redirect សម្រាប់ SEO)
Route::permanentRedirect('/old-courses', '/courses');`
            }
          ]
        },
        {
          heading: '២. Route Parameters (Required, Optional & Constraints)',
          html: `
            <p>ជាទូទៅ URL មានផ្នែកប្រែប្រួល ដូចជា <code>/courses/15</code> ឬ <code>/users/sokha</code>។ យើងដាក់ឈ្មោះ Parameter ក្នុងសញ្ញា <code>{...}</code>៖</p>
          `,
          codeBlocks: [
            {
              filename: 'routes/web.php — Route Parameters',
              lang: 'php',
              code: `<?php

use Illuminate\\Support\\Facades\\Route;

// 1. Required Parameter — បើចូល /students/42 នោះ $id មានតម្លៃ "42"
Route::get('/students/{id}', function (string $id) {
    return "ព័ត៌មានសិស្សលេខសម្គាល់៖ {$id}";
})->whereNumber('id'); // ទទួលតែលេខប៉ុណ្ណោះ! បើវាយ /students/abc នឹងបោះ 404 ភ្លាម

// 2. Multiple Parameters
Route::get('/courses/{courseId}/lessons/{lessonId}', function (int $courseId, int $lessonId) {
    return "វគ្គសិក្សា #{$courseId} — មេរៀនទី #{$lessonId}";
})->whereNumber(['courseId', 'lessonId']);

// 3. Optional Parameter — ដាក់សញ្ញា ? និងតម្លៃ Default ក្នុង Function
Route::get('/greeting/{name?}', function (string $name = 'សិស្សជាទីស្រឡាញ់') {
    return "សួស្តី {$name}!";
});

// 4. Constraint ដោយកំណត់តម្លៃជាក់លាក់ (whereIn)
Route::get('/track/{category}', function (string $category) {
    return "អ្នកកំពុងមើលផ្នែក៖ {$category}";
})->whereIn('category', ['foundations', 'mvc', 'api']);`
            }
          ],
          walkthrough: [
            '<code>->whereNumber(\'id\')</code> ជួយការពារមិនឱ្យ URL ខុសប្រភេទ (ឧ. <code>/students/hello</code>) ចូលដល់ Controller ដោយវាត្រឡប់ <code>404 Not Found</code> ភ្លាម។',
            'សម្រាប់ Optional Parameter <code>{name?}</code> អ្នក<strong>ត្រូវតែ</strong>ផ្តល់តម្លៃ Default ក្នុង Function (<code>string $name = \'...\'</code>) បើមិនដូច្នោះទេ PHP នឹងបោះ Error ពេល User មិនវាយ Parameter នោះ!'
          ]
        },
        {
          heading: '៣. Named Routes និង Route Groups',
          html: `
            <p><strong>Named Routes</strong> គឺជាការដាក់ "ឈ្មោះហៅក្រៅ" ឱ្យ Route ដើម្បីប្រើ <code>route('courses.show', ['id' => 5])</code> ជំនួសការសរសេរ Hardcode URL <code>/courses/5</code>។ ប្រសិនបើថ្ងៃក្រោយអ្នកប្តូរ URL ទៅ <code>/academy/courses/5</code> គ្រប់ Link និង Redirect ក្នុង Website ទាំងមូលនឹងប្តូរតាមស្វ័យប្រវត្តិ!</p>
          `,
          codeBlocks: [
            {
              filename: 'routes/web.php — Named Routes & Route Groups',
              lang: 'php',
              code: `<?php

use App\\Http\\Controllers\\Admin\\CourseController;
use App\\Http\\Controllers\\Admin\\UserController;
use Illuminate\\Support\\Facades\\Route;

// ប្រើ Group ដើម្បីកំណត់ Prefix, Name Prefix និង Middleware រួមគ្នា
Route::prefix('admin')           // គ្រប់ URL ចាប់ផ្តើមដោយ /admin/...
    ->name('admin.')             // គ្រប់ Route Name ចាប់ផ្តើមដោយ admin....
    ->middleware(['auth'])       // ត្រូវតែ Login ជាមុនសិន
    ->group(function () {
        // URL: /admin/courses | Name: admin.courses.index
        Route::controller(CourseController::class)->group(function () {
            Route::get('/courses', 'index')->name('courses.index');
            Route::post('/courses', 'store')->name('courses.store');
            Route::get('/courses/{course}', 'show')->name('courses.show');
        });

        // URL: /admin/users | Name: admin.users.index
        Route::get('/users', [UserController::class, 'index'])->name('users.index');
    });

// ការបង្កើត URL ពី Named Route ក្នុង Controller ឬ Blade៖
// route('admin.courses.show', ['course' => 10])  =>  "http://127.0.0.1:8000/admin/courses/10"

// Fallback Route (ដាក់នៅបន្ទាត់ចុងក្រោយគេបង្អស់) សម្រាប់ URL ដែលរកមិនឃើញ
Route::fallback(function () {
    return response()->view('errors.404', [], 404);
});`
            }
          ]
        },
        {
          heading: '៤. Route Model Binding — លែងសរសេរ findOrFail() ដដែលៗ',
          html: `
            <p>មើលភាពខុសគ្នារវាងវិធីចាស់ និងវិធីទំនើប <strong>Implicit Route Model Binding</strong>៖</p>
          `,
          codeTabs: [
            {
              label: '❌ វិធីចាស់ (សរសេរ Query ដោយដៃ)',
              lang: 'php',
              code: `Route::get('/courses/{id}', function (int $id) {
    $course = App\\Models\\Course::findOrFail($id);
    return view('courses.show', compact('course'));
});`
            },
            {
              label: '✅ វិធីទំនើប (Route Model Binding)',
              lang: 'php',
              code: `use App\\Models\\Course;

// 1. ឈ្មោះ {course} ត្រូវដូចឈ្មោះ Parameter $course — Laravel Query តាម id ស្វ័យប្រវត្តិ!
Route::get('/courses/{course}', function (Course $course) {
    return view('courses.show', compact('course'));
});

// 2. ស្វែងរកតាម Column slug ជំនួស id (SEO URL: /courses/laravel-11-khmer)
Route::get('/courses/{course:slug}', function (Course $course) {
    return view('courses.show', compact('course'));
});`
            }
          ],
          callout: {
            type: 'warn',
            title: 'ចំណាំសំខាន់ដើម្បីឱ្យ Model Binding ដំណើរការ!',
            body: 'ឈ្មោះ Parameter ក្នុង Route <code>{course}</code> ត្រូវតែ<strong>ដូចគ្នាបេះបិទ</strong>នឹងឈ្មោះ Variable ក្នុង Function <code>Course $course</code>! បើ Route ដាក់ <code>{id}</code> តែ Function ដាក់ <code>Course $course</code> នោះ Model Binding នឹងមិនដំណើរការទេ។'
          }
        }
      ],
      practice: {
        prompt: 'បង្កើត Route Group សម្រាប់ផ្នែក <code>/blog</code> ក្នុង <code>routes/web.php</code> តាមលក្ខខណ្ឌខាងក្រោម៖',
        steps: [
          'ប្រើ <code>prefix(\'blog\')</code> និង <code>name(\'blog.\')</code>។',
          'Route ទី ១៖ <code>GET /blog</code> (Name: <code>blog.index</code>) បង្ហាញ "បញ្ជីអត្ថបទទាំងអស់"។',
          'Route ទី ២៖ <code>GET /blog/{slug}</code> (Name: <code>blog.show</code>) ទទួលតែអក្សរ លេខ និងសញ្ញាដក <code>-</code> ដោយប្រើ <code>where(\'slug\', \'[a-z0-9-]+\')</code>។'
        ],
        solution: {
          code: {
            filename: 'routes/web.php',
            lang: 'php',
            code: `Route::prefix('blog')->name('blog.')->group(function () {
    Route::get('/', fn () => 'បញ្ជីអត្ថបទទាំងអស់')->name('index');

    Route::get('/{slug}', fn (string $slug) => "កំពុងអានអត្ថបទ៖ {$slug}")
        ->where('slug', '[a-z0-9-]+')
        ->name('show');
});`
          }
        }
      },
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
          explanation: 'Syntax {course:slug} ប្រាប់ Laravel ឱ្យ Query Model Course ដោយប្រើ Column slug ជំនួស Primary Key id ហើយបោះ 404 ស្វ័យប្រវត្តិបើរកមិនឃើញ។'
        },
        {
          question: 'តើវិធីណាដែលប្រើដើម្បីដាក់ Route សម្រាប់ចាប់គ្រប់ URL ដែលរកមិនឃើញ (Custom 404)?',
          options: ['Route::notFound()', 'Route::catchAll()', 'Route::fallback()', 'Route::error(404)'],
          answer: 2,
          explanation: 'Route::fallback() ត្រូវដាក់នៅចុងក្រោយគេក្នុង routes/web.php ដើម្បីចាប់រាល់ URL ដែលមិនផ្គូផ្គងនឹង Route ណាមួយ។'
        }
      ]
    },

    /* ======================================================================
       LESSON 04: Request, Response, Session & Middleware
       ====================================================================== */
    {
      id: '04-request-middleware',
      partId: 'part1',
      number: 4,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '25 នាទី',
      shortTitle: 'Request, Session & Middleware',
      title: 'HTTP Request, Response, Sessions និង Middleware ក្នុង Laravel 11+',
      summary: 'រៀនអានទិន្នន័យពី Request ដោយសុវត្ថិភាព, បញ្ជូនប្រភេទ Response គ្រប់បែប, ប្រើ Session & Flash Data និងបង្កើត Custom Middleware។',
      intro:
        'រាល់កម្មវិធី Web ទាំងអស់ធ្វើការងារស្នូលតែ ២ យ៉ាងគឺ៖ <strong>ទទួល HTTP Request</strong> ពីអ្នកប្រើប្រាស់ ហើយ<strong>បញ្ជូន HTTP Response</strong> ត្រឡប់ទៅវិញ។ ហើយនៅចន្លោះកណ្តាលនោះ យើងមាន <strong>Middleware</strong> ជាអ្នកត្រួតពិនិត្យសុវត្ថិភាព និង <strong>Session</strong> ជាអ្នកចងចាំព័ត៌មានអ្នកប្រើប្រាស់។',
      keywords: ['Request', 'Response', 'Session', 'Flash Message', 'Cookie', 'Middleware', 'bootstrap/app.php', 'abort'],
      objectives: [
        'អាន Query String, Form Input, Headers និង IP Address ចេញពី Object <code>Illuminate\\Http\\Request</code>',
        'បញ្ជូន Response គ្រប់ប្រភេទ៖ HTML View, JSON, Redirect, File Download និង HTTP Status Codes',
        'យល់ភាពខុសគ្នារវាង <code>Session</code>, <code>Flash Data</code> និង <code>Cookies</code>',
        'បង្កើត និងចុះឈ្មោះ <strong>Custom Middleware</strong> (Global, Alias &amp; Parameterized) ក្នុង <code>bootstrap/app.php</code>'
      ],
      sections: [
        {
          heading: '១. ការអានទិន្នន័យពី HTTP Request ($request)',
          html: `
            <p>ជំនួសឱ្យការប្រើ <code>$_GET</code>, <code>$_POST</code> ឬ <code>$_FILES</code> របស់ PHP ទទេ Laravel ផ្តល់ Object <code>Request</code> ដែលស្អាត សុវត្ថិភាព និងមាន Helper Methods ជាច្រើន៖</p>
          `,
          codeBlocks: [
            {
              filename: 'app/Http/Controllers/SearchController.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Controllers;

use Illuminate\\Http\\Request;

class SearchController extends Controller
{
    public function index(Request $request)
    {
        // URL ឧទាហរណ៍៖ /search?keyword=laravel&free=1&page=2

        $keyword = $request->string('keyword')->trim(); // "laravel" (Stringable)
        $isFree  = $request->boolean('free');           // true (បំប្លែង 1/"true"/"on" ទៅ bool!)
        $page    = $request->integer('page', 1);        // 2 (Default = 1 បើគ្មាន)

        // យកតែ Fields ដែលចង់បាន (ល្អជាង $request->all() ដើម្បីសុវត្ថិភាព)
        $filters = $request->only(['keyword', 'level', 'sort']);

        // ពិនិត្យថា Field មានតម្លៃ (មិនមែន null ឬ string ទទេ "")
        if ($request->filled('keyword')) {
            // ធ្វើការស្វែងរក...
        }

        // ព័ត៌មានបច្ចេកទេសនៃ Request
        $ip        = $request->ip();
        $userAgent = $request->userAgent();
        $isApi     = $request->expectsJson();

        return response()->json([
            'keyword' => (string) $keyword,
            'is_free' => $isFree,
            'page'    => $page,
            'ip'      => $ip,
        ]);
    }
}`
            }
          ],
          walkthrough: [
            '<code>$request->boolean(\'free\')</code> ឆ្លាតខ្លាំង៖ ទោះ Checkbox ផ្ញើ <code>"on"</code>, <code>"1"</code>, <code>"true"</code> វាបម្លែងទៅជា PHP <code>true</code> ភ្លាម។',
            '<code>$request->filled(\'keyword\')</code> ខុសពី <code>$request->has(\'keyword\')</code>៖ បើ URL គឺ <code>?keyword=</code> (ទទេ) នោះ <code>has()</code> ជា <code>true</code> ប៉ុន្តែ <code>filled()</code> ជា <code>false</code>។'
          ]
        },
        {
          heading: '២. ប្រភេទ HTTP Responses និង Sessions / Flash Messages',
          html: `
            <p>HTTP គឺជា <strong>Stateless Protocol</strong> (Server មិនចាំ User ពី Request មួយទៅ Request មួយទៀតទេ)។ ដើម្បីចងចាំ User ដែលបាន Login ឬកន្ត្រកទំនិញ (Shopping Cart) យើងប្រើ <strong>Session</strong>។</p>
          `,
          codeTabs: [
            {
              label: 'ប្រភេទ Responses ទាំង ៥',
              lang: 'php',
              code: `// 1. បញ្ជូន HTML Blade View
return view('courses.index', compact('courses'));

// 2. បញ្ជូន JSON ជាមួយ HTTP Status Code 201 Created
return response()->json(['message' => 'Created', 'id' => 15], 201);

// 3. Redirect ទៅ Named Route ព្រមជាមួយ Flash Message (បង្ហាញតែម្តងហើយបាត់)
return to_route('courses.index')
    ->with('success', 'បានរក្សាទុកទិន្នន័យដោយជោគជ័យ!');

// 4. Redirect ត្រឡប់ទៅទំព័រមុនជាមួយ Input ចាស់ៗ
return back()->withInput()->withErrors(['email' => 'អ៊ីមែលនេះមានរួចហើយ។']);

// 5. ទាញយកឯកសារ (File Download)
return response()->download(storage_path('app/invoices/inv-001.pdf'), 'Invoice-001.pdf');`
            },
            {
              label: 'ការប្រើ Session ក្នុង Controller',
              lang: 'php',
              code: `// រក្សាទុកតម្លៃក្នុង Session (ស្ថិតនៅរហូតដល់ Logout ឬ Session Expire)
session(['cart_count' => 3]);
$request->session()->put('locale', 'km');

// អានតម្លៃពី Session (ដាក់តម្លៃ Default បើគ្មាន)
$locale = session('locale', 'km');

// រក្សាទុកតែសម្រាប់ Request បន្ទាប់មួយគត់ (Flash Data)
$request->session()->flash('status', 'ប្តូរភាសាទៅជាខ្មែររួចរាល់!');

// លុប Key ចេញពី Session
$request->session()->forget('cart_count');`
            }
          ]
        },
        {
          heading: '៣. តើ Middleware ជាអ្វី? និងរបៀបបង្កើត Custom Middleware',
          analogy: {
            title: 'ឧទាហរណ៍ប្រៀបធៀប៖ ច្រកសន្តិសុខព្រលានយន្តហោះ',
            body: 'មុនពេលអ្នកដំណើរ (HTTP Request) អាចឡើងយន្តហោះ (Controller) បាន គាត់ត្រូវឆ្លងកាត់ច្រកត្រួតពិនិត្យជាបន្តបន្ទាប់៖ <strong>ច្រកទី ១</strong> ពិនិត្យសំបុត្រ (<code>auth</code> Middleware), <strong>ច្រកទី ២</strong> ពិនិត្យថាជាភ្ញៀវ VIP ឬអត់ (<code>role:admin</code> Middleware), <strong>ច្រកទី ៣</strong> ពិនិត្យមិនឱ្យដើរឆ្លងញឹកពេក (<code>throttle</code> Rate Limit)។ បើជាប់ច្រកណាមួយ សន្តិសុខបដិសេធភ្លាមដោយមិនបាច់រំខានអ្នកបើកយន្តហោះឡើយ!'
          },
          html: `
            <p>សូមសាកល្បងបង្កើត Middleware ឈ្មោះ <code>EnsureUserHasRole</code> ដែលអាចទទួល Parameter (ឧ. <code>role:admin</code> ឬ <code>role:instructor</code>)៖</p>
          `,
          codeTabs: [
            {
              label: '1. បង្កើតដោយ Artisan',
              lang: 'bash',
              code: `php artisan make:middleware EnsureUserHasRole`
            },
            {
              label: '2. app/Http/Middleware/EnsureUserHasRole.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Middleware;

use Closure;
use Illuminate\\Http\\Request;
use Symfony\\Component\\HttpFoundation\\Response;

class EnsureUserHasRole
{
    // Parameter ទី ៣ (...string $roles) អនុញ្ញាតឱ្យបញ្ជូនច្រើន Roles ដូចជា role:admin,instructor
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        // បើមិនទាន់ Login ឬ Role មិនស្ថិតក្នុងបញ្ជីអនុញ្ញាត => បដិសេធ 403 Forbidden
        if (! $user || ! in_array($user->role, $roles, true)) {
            abort(403, 'អ្នកមិនមានសិទ្ធិចូលប្រើមុខងារនេះទេ។');
        }

        // អនុញ្ញាតឱ្យ Request បន្តដំណើរទៅ Middleware បន្ទាប់ ឬ Controller
        return $next($request);
    }
}`
            },
            {
              label: '3. ចុះឈ្មោះក្នុង bootstrap/app.php',
              lang: 'php',
              code: `<?php

use App\\Http\\Middleware\\EnsureUserHasRole;
use Illuminate\\Foundation\\Application;
use Illuminate\\Foundation\\Configuration\\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withMiddleware(function (Middleware $middleware) {
        // ចុះឈ្មោះឈ្មោះកាត់ (Alias) ដើម្បីងាយប្រើលើ Routes
        $middleware->alias([
            'role' => EnsureUserHasRole::class,
        ]);
    })
    ->create();`
            },
            {
              label: '4. ប្រើប្រាស់ក្នុង routes/web.php',
              lang: 'php',
              code: `// អនុញ្ញាតឱ្យតែ Admin និង Instructor ចូលបង្កើតវគ្គសិក្សា
Route::middleware(['auth', 'role:admin,instructor'])->group(function () {
    Route::get('/studio/courses', [StudioController::class, 'index']);
});`
            }
          ],
          walkthrough: [
            '<code>Closure $next</code> តំណាងឱ្យ "ជំហានបន្ទាប់" ក្នុង Pipeline។ កូដមុន <code>return $next($request)</code> រត់<strong>មុន</strong> Controller (Before Middleware); កូដក្រោយវារត់<strong>ក្រោយ</strong> Controller (After Middleware)។',
            '<code>abort(403, \'...\')</code> បញ្ឈប់ Request ភ្លាមហើយបញ្ជូន HTTP Status <code>403 Forbidden</code> ទៅ Client។'
          ]
        }
      ],
      practice: {
        prompt: 'បង្កើត Middleware ឈ្មោះ <code>SetLocaleMiddleware</code> ដើម្បីផ្លាស់ប្តូរភាសា Website (<code>km</code> ឬ <code>en</code>) តាម Query Parameter <code>?lang=km</code> ឬ Session។',
        steps: [
          'បង្កើត <code>app/Http/Middleware/SetLocaleMiddleware.php</code>។',
          'ពិនិត្យ <code>$request->query(\'lang\')</code>៖ បើជា <code>km</code> ឬ <code>en</code> រក្សាទុកក្នុង Session។',
          'ហៅ <code>app()->setLocale(session(\'locale\', \'km\'))</code> មុន <code>return $next($request)</code>។'
        ],
        solution: {
          code: {
            filename: 'app/Http/Middleware/SetLocaleMiddleware.php',
            lang: 'php',
            code: `<?php

namespace App\\Http\\Middleware;

use Closure;
use Illuminate\\Http\\Request;
use Symfony\\Component\\HttpFoundation\\Response;

class SetLocaleMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        $lang = $request->query('lang');

        if (in_array($lang, ['km', 'en'], true)) {
            $request->session()->put('locale', $lang);
        }

        app()->setLocale($request->session()->get('locale', 'km'));

        return $next($request);
    }
}`
          }
        }
      },
      quiz: [
        {
          question: 'តើ Flash Message ក្នុង Laravel Session (ឧ. ->with("success", "...")) ស្ថិតនៅបានរយៈពេលប៉ុន្មាន?',
          options: [
            'រហូតដល់ User ចុច Logout',
            'សម្រាប់តែ HTTP Request បន្ទាប់មួយគត់ រួចត្រូវបានលុបដោយស្វ័យប្រវត្តិ',
            'រយៈពេល 24 ម៉ោង',
            'រហូតដល់ User បិទ Browser'
          ],
          answer: 1,
          explanation: 'Session Flash Data ត្រូវបានរក្សាទុកសម្រាប់ Request បន្ទាប់មួយគត់ (ឧ. ក្រោយ Redirect) ហើយបាត់ទៅវិញពេល Refresh ទំព័រម្តងទៀត ដើម្បីកុំឱ្យសារជោគជ័យបង្ហាញដដែលៗ។'
        },
        {
          question: 'តើភាពខុសគ្នារវាង $request->has("q") និង $request->filled("q") នៅពេល URL គឺ /search?q= (តម្លៃទទេ) គឺជាអ្វី?',
          options: [
            'ទាំងពីរត្រឡប់ true',
            'has("q") ត្រឡប់ true ប៉ុន្តែ filled("q") ត្រឡប់ false',
            'has("q") ត្រឡប់ false ប៉ុន្តែ filled("q") ត្រឡប់ true',
            'ទាំងពីរបោះ Exception'
          ],
          answer: 1,
          explanation: 'has() ពិនិត្យតែវត្តមាន Key ប៉ុណ្ណោះ រីឯ filled() ពិនិត្យថា Key មានវត្តមានផង និងមានតម្លៃមិនទទេផង!'
        }
      ]
    },

    /* ======================================================================
       LESSON 05: Database Migrations, Schema Builder & Query Builder
       ====================================================================== */
    {
      id: '05-migrations-query-builder',
      partId: 'part1',
      number: 5,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '25 នាទី',
      shortTitle: 'Migrations & Query Builder',
      title: 'Database Migrations, Schema Builder និង Query Builder',
      summary: 'រៀនគ្រប់គ្រងរចនាសម្ព័ន្ធ Database តាមរយៈ Migrations (Column Types, Foreign Keys, Indexes, Rollbacks) និងការសរសេរ Query លឿនដោយ DB::table()។',
      intro:
        'ជំនួសឱ្យការចូល phpMyAdmin ចុចបង្កើត Table ម្តងមួយៗហើយ Export SQL ផ្ញើគ្នាតាម Telegram នៅក្នុង Laravel យើងសរសេររចនាសម្ព័ន្ធ Database ជាកូដ PHP ហៅថា <strong>Migrations</strong>។ លើសពីនេះ អ្នកក៏នឹងរៀនប្រើ <strong>Query Builder</strong> សម្រាប់របាយការណ៍ទិន្នន័យធំៗផងដែរ។',
      keywords: ['Migrations', 'Schema Builder', 'Foreign Key', 'Index', 'Rollback', 'Query Builder', 'DB::table', 'Join'],
      objectives: [
        'បង្កើត និងកែប្រែ Database Tables ដោយប្រើ <code>php artisan make:migration</code> និង <code>Schema Builder</code>',
        'ជ្រើសរើស Data Types ត្រឹមត្រូវ (<code>string</code>, <code>unsignedInteger</code>, <code>foreignId</code>, <code>enum</code>, <code>json</code>, <code>softDeletes</code>)',
        'យល់ពី <code>php artisan migrate</code>, <code>migrate:rollback</code> និងការបង្កើត Migration បន្ថែម Column ថ្មីលើ Production',
        'ប្រើប្រាស់ <code>DB::table()</code> Query Builder (Where, Join, GroupBy, Count, Sum)'
      ],
      sections: [
        {
          heading: '១. តើ Migration ជាអ្វី? ហេតុអ្វីក្រុមការងារត្រូវការវា?',
          analogy: {
            title: 'ឧទាហរណ៍ប្រៀបធៀប៖ Git សម្រាប់ Database',
            body: 'Migration ប្រៀបដូចជា "ប្រវត្តិកំណត់ត្រាការផ្លាស់ប្តូរ Database"។ ឯកសារនីមួយៗមានថ្ងៃខែម៉ោងនៅខាងមុខ (ឧ. <code>2026_12_27_000001_create_courses_table.php</code>) ហើយមាន Method ២ គឺ <code>up()</code> (បង្កើត/បន្ថែម) និង <code>down()</code> (ត្រឡប់ក្រោយ/Undo)។ ពេលសមាជិកថ្មី Clone Project ពី GitHub គាត់គ្រាន់តែវាយ <code>php artisan migrate</code> នោះ Database ទាំងមូលនឹងត្រូវបានបង្កើតដូចគ្នា ១០០%!'
          },
          html: `
            <p>ខាងក្រោមជា Column Types និង Modifiers ដែលប្រើញឹកញាប់បំផុតក្នុងគម្រោងជាក់ស្តែង៖</p>
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr>
                    <th>Schema Method</th>
                    <th>ប្រភេទ SQL</th>
                    <th>ប្រើសម្រាប់</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><code>$table->id()</code></td><td>BIGINT UNSIGNED AUTO_INCREMENT</td><td>Primary Key <code>id</code></td></tr>
                  <tr><td><code>$table->foreignId('user_id')->constrained()</code></td><td>BIGINT UNSIGNED + FOREIGN KEY</td><td>ភ្ជាប់ទៅ <code>users.id</code> ដោយស្វ័យប្រវត្តិ</td></tr>
                  <tr><td><code>$table->string('title', 180)</code></td><td>VARCHAR(180)</td><td>អត្ថបទខ្លី (ឈ្មោះ, Email, Slug)</td></tr>
                  <tr><td><code>$table->text('body')</code></td><td>TEXT</td><td>អត្ថបទវែង (ខ្លឹមសារមេរៀន)</td></tr>
                  <tr><td><code>$table->unsignedInteger('price_cents')</code></td><td>INT UNSIGNED</td><td>តម្លៃប្រាក់គិតជា Cents ឬចំនួនស្តុក (&ge; 0)</td></tr>
                  <tr><td><code>$table->boolean('is_published')->default(false)</code></td><td>TINYINT(1)</td><td>ស្ថានភាព ពិត/មិនពិត</td></tr>
                  <tr><td><code>$table->timestamps()</code></td><td>DATETIME x2</td><td><code>created_at</code> និង <code>updated_at</code></td></tr>
                  <tr><td><code>$table->softDeletes()</code></td><td>DATETIME NULL</td><td><code>deleted_at</code> (លុបបែបសុវត្ថិភាព អាច Restore បាន)</td></tr>
                </tbody>
              </table>
            </div>
          `,
          codeTabs: [
            {
              label: 'បង្កើត Table ថ្មី (courses)',
              lang: 'php',
              code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('instructor_id')
                ->constrained('users')     // ភ្ជាប់ទៅ Table users(id)
                ->cascadeOnDelete();       // បើលុប User => លុប Courses របស់គាត់ដែរ

            $table->string('title', 180);
            $table->string('slug')->unique();
            $table->text('description');
            $table->unsignedInteger('price_cents')->default(0);
            $table->enum('level', ['beginner', 'intermediate', 'advanced'])->default('beginner');
            $table->boolean('is_published')->default(false);
            $table->timestamp('published_at')->nullable();

            $table->softDeletes();
            $table->timestamps();

            // Composite Index: បង្កើនល្បឿន Query WHERE is_published = 1 ORDER BY published_at DESC
            $table->index(['is_published', 'published_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('courses');
    }
};`
            },
            {
              label: 'បន្ថែម Column ថ្មីលើ Table ចាស់ (Production Safe)',
              lang: 'php',
              code: `<?php
// Command: php artisan make:migration add_thumbnail_to_courses_table

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('courses', function (Blueprint $table) {
            $table->string('thumbnail')->nullable()->after('slug');
        });
    }

    public function down(): void
    {
        Schema::table('courses', function (Blueprint $table) {
            $table->dropColumn('thumbnail');
        });
    }
};`
            }
          ],
          callout: {
            type: 'danger',
            title: 'ច្បាប់ដែកនៃ Migration លើ Production!',
            body: 'នៅពេល Migration មួយត្រូវបាន Push ឡើង GitHub និង Run លើ Production រួចហើយ <strong>ហាមកែឯកសារ Migration ចាស់នោះដាច់ខាត!</strong> បើចង់បន្ថែម Column ថ្មី ត្រូវបង្កើត Migration ថ្មីមួយទៀត (<code>php artisan make:migration add_..._to_..._table</code>)។'
          }
        },
        {
          heading: '២. ការប្រើប្រាស់ Query Builder (DB::table)',
          html: `
            <p>ទោះជា Laravel មាន Eloquent ORM (ដែលយើងនឹងរៀនលម្អិតក្នុងផ្នែកទី ២) ក៏ដោយ ជួនកាលសម្រាប់ <strong>របាយការណ៍ស្ថិតិធំៗ (Analytics Reports)</strong> ការប្រើ <code>DB::table()</code> Query Builder មានល្បឿនលឿនជាង និងស៊ី Memory តិចជាង ព្រោះវាមិនបង្កើត Model Objects រាប់ពាន់ឡើយ។</p>
          `,
          codeBlocks: [
            {
              filename: 'Query Builder — Select, Join, GroupBy & Aggregate',
              lang: 'php',
              code: `<?php

use Illuminate\\Support\\Facades\\DB;

// 1. ទាញបញ្ជីវគ្គសិក្សាដែលផ្សព្វផ្សាយ ជាមួយឈ្មោះគ្រូបង្រៀន (INNER JOIN)
$courses = DB::table('courses')
    ->join('users', 'courses.instructor_id', '=', 'users.id')
    ->select('courses.id', 'courses.title', 'courses.price_cents', 'users.name as instructor_name')
    ->where('courses.is_published', true)
    ->where('courses.price_cents', '<=', 5000)
    ->orderByDesc('courses.published_at')
    ->limit(10)
    ->get();

// 2. របាយការណ៍សរុបចំនួនវគ្គសិក្សា និងតម្លៃមធ្យមតាម Level (GROUP BY)
$statsByLevel = DB::table('courses')
    ->selectRaw('level, COUNT(*) as total_courses, AVG(price_cents) as avg_price_cents')
    ->where('is_published', true)
    ->groupBy('level')
    ->get();`
            }
          ],
          walkthrough: [
            '<code>->select(\'...\', \'users.name as instructor_name\')</code> ជួយជ្រើសតែ Columns ដែលត្រូវការ ជៀសវាងការទាញ <code>users.password</code> ដោយអចេតនា។',
            '<code>->where(\'courses.price_cents\', \'<=\', 5000)</code> ប្រើ Parameter Binding ដោយស្វ័យប្រវត្តិ — កុំសរសេរ <code>whereRaw("title = \'$input\'")</code> ដោយមិនដាក់ <code>?</code> binding ឡើយ ព្រោះនាំឱ្យមាន SQL Injection!'
          ]
        }
      ],
      practice: {
        prompt: 'សរសេរ Migration បង្កើត Table <code>lessons</code> ដែលភ្ជាប់ទៅ Table <code>courses</code>។',
        steps: [
          'មាន <code>id</code> និង <code>course_id</code> ជា Foreign Key ភ្ជាប់ទៅ <code>courses</code> (<code>cascadeOnDelete()</code>)។',
          'មាន <code>title</code> (string), <code>duration_minutes</code> (unsignedSmallInteger, default 10), <code>sort_order</code> (unsignedInteger, default 1) និង <code>is_free_preview</code> (boolean, default false)។',
          'ដាក់ Index លើ <code>[\'course_id\', \'sort_order\']</code> ដើម្បីតម្រៀបមេរៀនក្នុងវគ្គសិក្សាឱ្យលឿន។'
        ],
        solution: {
          code: {
            filename: 'database/migrations/..._create_lessons_table.php',
            lang: 'php',
            code: `Schema::create('lessons', function (Blueprint $table) {
    $table->id();
    $table->foreignId('course_id')->constrained()->cascadeOnDelete();
    $table->string('title', 200);
    $table->text('content')->nullable();
    $table->unsignedSmallInteger('duration_minutes')->default(10);
    $table->unsignedInteger('sort_order')->default(1);
    $table->boolean('is_free_preview')->default(false);
    $table->timestamps();

    $table->index(['course_id', 'sort_order']);
});`
          }
        }
      },
      quiz: [
        {
          question: 'តើ ->constrained()->cascadeOnDelete() លើ foreignId("course_id") មានន័យយ៉ាងដូចម្តេច?',
          options: [
            'ហាមមិនឱ្យលុប Course ជាដាច់ខាត',
            'នៅពេលលុប Course មួយ រាល់ Lessons ដែលមាន course_id នោះនឹងត្រូវបានលុបដោយស្វ័យប្រវត្តិ',
            'កំណត់ course_id ទៅជា null ពេលលុប Course',
            'បង្កើត Table courses ថ្មីដោយស្វ័យប្រវត្តិ'
          ],
          answer: 1,
          explanation: 'ON DELETE CASCADE ប្រាប់ Database ឱ្យលុប Child Rows (lessons) ទាំងអស់ដោយស្វ័យប្រវត្តិពេល Parent Row (course) ត្រូវបានលុប ការពារកុំឱ្យសល់ទិន្នន័យកំព្រា (Orphan Records)។'
        },
        {
          question: 'ហេតុអ្វីយើងគួររក្សាទុកតម្លៃប្រាក់ជា unsignedInteger (price_cents) ជំនួសឱ្យ float?',
          options: [
            'ព្រោះ MySQL មិនគាំទ្រ float',
            'ព្រោះ float មានបញ្ហាល្អៀងលេខទសភាគ (Floating-Point Precision) ដូចជា 0.1 + 0.2 !== 0.3',
            'ព្រោះ integer អាចរក្សាទុកអក្សរ "$" បាន',
            'ព្រោះ Laravel មិនគាំទ្រ float ក្នុង Validation'
          ],
          answer: 1,
          explanation: 'ការរក្សាទុកជា Integer Cents (ឧ. 1999 = $19.99) ឬ DECIMAL(10,2) ធានាការគណនាលុយសុក្រឹត ១០០% មិនល្អៀងទសភាគឡើយ។'
        }
      ]
    },

    /* ======================================================================
       LESSON 06: Seeders, Factories & Faker
       ====================================================================== */
    {
      id: '06-factories-seeders',
      partId: 'part1',
      number: 6,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '20 នាទី',
      shortTitle: 'Factories, Faker & Seeders',
      title: 'Factories, Faker និង Seeders — ការបង្កើតទិន្នន័យសាកល្បងដូចពិត',
      summary: 'ឈប់វាយបញ្ចូលទិន្នន័យសាកល្បងដោយដៃ! រៀនបង្កើតទិន្នន័យរាប់រយរាប់ពាន់ក្នុង ១ វិនាទីជាមួយ Model Factories, States, Sequences និង Database Seeders។',
      intro:
        'នៅពេលអ្នករចនាទំព័រ Pagination ឬ Search Filter អ្នកត្រូវការទិន្នន័យយ៉ាងតិច 30–50 Rows ដើម្បីមើលឱ្យច្បាស់ថា UI និង Query ដើរត្រឹមត្រូវ។ <strong>Model Factories</strong> និង <strong>Seeders</strong> ជួយឱ្យអ្នកបង្កើតទិន្នន័យដូចពិត (ឈ្មោះ Email, ចំណងជើង, តម្លៃ, Relationships) ដោយពាក្យបញ្ជាតែមួយបន្ទាត់!',
      keywords: ['Factory', 'Faker', 'Seeder', 'DatabaseSeeder', 'States', 'Sequence', 'migrate:fresh --seed'],
      objectives: [
        'សរសេរ <code>Factory</code> ដោយប្រើ <code>fake()</code> helper ដើម្បីបង្កើតទិន្នន័យធម្មជាតិ',
        'បង្កើត <strong>Factory States</strong> (ឧ. <code>->draft()</code>, <code>->free()</code>) និង <strong>Sequences</strong>',
        'បង្កើតទិន្នន័យភ្ជាប់ Relationships (<code>->for()</code>, <code>->has()</code>) ក្នុង <code>DatabaseSeeder</code>'
      ],
      sections: [
        {
          heading: '១. ការសរសេរ Model Factory ជាមួយ States',
          html: `
            <p>Factory នីមួយៗរៀបរាប់ពីទម្រង់ទិន្នន័យលំនាំដើមនៃ Model មួយ។ ការបន្ថែម <strong>State Methods</strong> (ដូចជា <code>draft()</code> ឬ <code>free()</code>) ធ្វើឱ្យការសរសេរ Seeder និង Automated Tests អានងាយដូចភាសាធម្មតា!</p>
          `,
          codeTabs: [
            {
              label: 'database/factories/CourseFactory.php',
              lang: 'php',
              code: `<?php

namespace Database\\Factories;

use App\\Models\\User;
use Illuminate\\Database\\Eloquent\\Factories\\Factory;
use Illuminate\\Support\\Str;

class CourseFactory extends Factory
{
    public function definition(): array
    {
        $title = fake()->unique()->sentence(4);

        return [
            'instructor_id' => User::factory(), // បង្កើត User ស្វ័យប្រវត្តិបើមិនបានបញ្ជូនមក
            'title'         => $title,
            'slug'          => Str::slug($title),
            'description'   => fake()->paragraphs(3, true),
            'price_cents'   => fake()->randomElement([0, 1500, 2900, 4900]),
            'level'         => fake()->randomElement(['beginner', 'intermediate', 'advanced']),
            'is_published'  => true,
            'published_at'  => now()->subDays(rand(1, 60)),
        ];
    }

    // State 1: បង្កើតវគ្គសិក្សាដែលមិនទាន់ផ្សព្វផ្សាយ (Draft)
    public function draft(): static
    {
        return $this->state(fn () => [
            'is_published' => false,
            'published_at' => null,
        ]);
    }

    // State 2: បង្កើតវគ្គសិក្សាឥតគិតថ្លៃ
    public function free(): static
    {
        return $this->state(fn () => [
            'price_cents' => 0,
        ]);
    }
}`
            },
            {
              label: 'database/seeders/DatabaseSeeder.php',
              lang: 'php',
              code: `<?php

namespace Database\\Seeders;

use App\\Models\\Course;
use App\\Models\\Lesson;
use App\\Models\\User;
use Illuminate\\Database\\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. បង្កើតគណនី Admin / Instructor សម្រាប់ Login សាកល្បង
        $teacher = User::factory()->create([
            'name'     => 'Teacher Dara',
            'email'    => 'dara@laravelkh.dev',
            'password' => bcrypt('password123'),
            'role'     => 'admin',
        ]);

        // 2. បង្កើត 10 Published Courses ដែលវគ្គនីមួយៗមាន 5 Lessons ភ្ជាប់ស្រាប់!
        Course::factory(10)
            ->for($teacher, 'instructor')
            ->has(Lesson::factory(5))
            ->create();

        // 3. បង្កើត 3 Free Draft Courses
        Course::factory(3)
            ->draft()
            ->free()
            ->for($teacher, 'instructor')
            ->create();
    }
}`
            },
            {
              label: 'Terminal — រត់ Seeder',
              lang: 'bash',
              code: `# លុប Tables ចាស់ រួចបង្កើតថ្មី និងបញ្ចូលទិន្នន័យសាកល្បងទាំងអស់
php artisan migrate:fresh --seed

# ឬរត់តែ Seeder ជាក់លាក់មួយដោយមិនលុប Database
php artisan db:seed --class=CategorySeeder`
            }
          ],
          walkthrough: [
            '<code>->for($teacher, \'instructor\')</code> ប្រើ Relationship ឈ្មោះ <code>instructor()</code> លើ <code>Course</code> ដើម្បីកំណត់ <code>instructor_id = $teacher->id</code> ដោយមិនបង្កើត User ថ្មី ១០ នាក់ទេ។',
            '<code>->has(Lesson::factory(5))</code> បង្កើត 5 Lessons ដោយស្វ័យប្រវត្តិសម្រាប់ Course នីមួយៗ (សរុប 10 × 5 = 50 Lessons ក្នុងមួយបន្ទាត់កូដ!)។'
          ]
        }
      ],
      practice: {
        prompt: 'បន្ថែម <code>Sequence</code> ក្នុង Seeder ដើម្បីបង្កើត 3 Categories ជាក់លាក់៖ <code>Foundations</code>, <code>MVC Web</code>, និង <code>RESTful API</code>។',
        steps: [
          'ប្រើ <code>Category::factory()->count(3)->sequence(...)</code>។',
          'កំណត់ <code>name</code> និង <code>slug</code> ឱ្យត្រូវគ្នាសម្រាប់ធាតុទាំង ៣។'
        ],
        solution: {
          code: {
            filename: 'database/seeders/CategorySeeder.php',
            lang: 'php',
            code: `Category::factory()
    ->count(3)
    ->sequence(
        ['name' => 'Foundations', 'slug' => 'foundations'],
        ['name' => 'MVC Web',     'slug' => 'mvc-web'],
        ['name' => 'RESTful API', 'slug' => 'restful-api'],
    )
    ->create();`
          }
        }
      },
      quiz: [
        {
          question: 'តើពាក្យបញ្ជាណាមួយលុប Tables ទាំងអស់ រត់ Migrations ឡើងវិញ និងហៅ DatabaseSeeder ក្នុងពេលតែមួយ?',
          options: [
            'php artisan db:reset',
            'php artisan migrate:fresh --seed',
            'php artisan migrate:seed --all',
            'php artisan make:seeder --fresh'
          ],
          answer: 1,
          explanation: 'php artisan migrate:fresh --seed លុប Tables ទាំងអស់ រត់ Migrations តាំងពីដំបូង ហើយហៅ DatabaseSeeder (ប្រើតែលើ Local Development ហាមប្រើលើ Production!)។'
        }
      ]
    },

    /* ======================================================================
       LESSON 07: Service Container, DI, Service Providers & Facades
       ====================================================================== */
    {
      id: '07-container-providers',
      partId: 'part1',
      number: 7,
      level: 'intermediate',
      levelLabel: 'Intermediate',
      duration: '25 នាទី',
      shortTitle: 'Service Container & Facades',
      title: 'Service Container, Dependency Injection, Service Providers និង Facades',
      summary: 'យល់បេះដូងស្ថាបត្យកម្ម Laravel៖ ហេតុអ្វីត្រូវប្រើ Dependency Injection, Interface Binding (bind vs singleton), Service Providers និងរបៀបដំណើរការរបស់ Facades។',
      intro:
        'មេរៀនបញ្ចប់ផ្នែកទី ១ នេះគឺជាស្ពានដែលនាំអ្នកពី Beginner ទៅកាន់ <strong>Senior Mindset</strong>។ នៅពេលអ្នកយល់ពី <code>Service Container</code> អ្នកនឹងឈប់ឆ្ងល់ថា "ហេតុអ្វី Laravel ដឹងថាត្រូវបញ្ជូន <code>Request $request</code> ឬ <code>PaymentGateway $gateway</code> ចូលក្នុង Controller ដោយស្វ័យប្រវត្តិ?"។',
      keywords: ['Service Container', 'Dependency Injection', 'IoC', 'Interface', 'Service Provider', 'Facade', 'Singleton', 'Binding'],
      objectives: [
        'យល់ភាពខុសគ្នារវាង <strong>Tight Coupling</strong> (ប្រើ <code>new Class()</code> ផ្ទាល់) និង <strong>Dependency Injection</strong>',
        'ចេះ Bind <code>Interface</code> ទៅកាន់ Implementation Class ក្នុង <code>AppServiceProvider</code>',
        'ដឹងច្បាស់ពីភាពខុសគ្នារវាង <code>bind()</code> vs <code>singleton()</code> និង <code>register()</code> vs <code>boot()</code>',
        'យល់ពីរបៀបដែល <code>Facades</code> (<code>Cache::</code>, <code>Storage::</code>) ដំណើរការនៅពីក្រោយខ្នង'
      ],
      sections: [
        {
          heading: '១. តើ Dependency Injection និង Service Container ជាអ្វី?',
          analogy: {
            title: 'ឧទាហរណ៍ប្រៀបធៀប៖ ព្រីភ្លើងជញ្ជាំង (Interface) និងឧបករណ៍អគ្គិសនី',
            body: 'ស្រមៃថាអ្នកសាងសង់ផ្ទះដោយតខ្សែភ្លើងផ្ទាល់ចូលកង្ហារ (Tight Coupling) — បើថ្ងៃក្រោយចង់ប្តូរពីកង្ហារទៅម៉ាស៊ីនត្រជាក់ អ្នកត្រូវវាយជញ្ជាំងរុះខ្សែ! ផ្ទុយទៅវិញ បើអ្នកដាក់ <strong>ព្រីភ្លើងស្តង់ដារ (Interface)</strong> នោះអ្នកអាចដោតកង្ហារក៏បាន ដោតម៉ាស៊ីនត្រជាក់ក៏បាន។ <strong>Service Container</strong> គឺជាអ្នកជួយដោតឧបករណ៍ដែលត្រឹមត្រូវឱ្យអ្នកដោយស្វ័យប្រវត្តិ!'
          },
          html: `
            <p>ឧទាហរណ៍ជាក់ស្តែងក្នុងប្រព័ន្ធទូទាត់ប្រាក់៖ ថ្ងៃនេះអ្នកប្រើ <strong>KHQR Bakong</strong> តែខែក្រោយក្រុមហ៊ុនចង់ប្តូរទៅ <strong>ABA PayWay</strong> ឬ <strong>Stripe</strong>។ បើ Controller ពឹងផ្អែកលើ <code>PaymentGateway</code> Interface អ្នកគ្រាន់តែកែ <strong>១ បន្ទាត់</strong>ក្នុង <code>AppServiceProvider</code> ដោយមិនបាច់ប៉ះ Controller ឡើយ!</p>
          `,
          codeTabs: [
            {
              label: '1. Interface (កិច្ចសន្យា)',
              lang: 'php',
              code: `<?php

namespace App\\Contracts;

interface PaymentGateway
{
    public function charge(int $amountCents, string $currency = 'USD'): array;
}`
            },
            {
              label: '2. Implementation (Bakong)',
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
              label: '3. Bind ក្នុង AppServiceProvider',
              lang: 'php',
              code: `<?php

namespace App\\Providers;

use App\\Contracts\\PaymentGateway;
use App\\Services\\BakongPaymentGateway;
use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Support\\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    // register(): ប្រើសម្រាប់ចុះឈ្មោះ Binding ចូល Container តែប៉ុណ្ណោះ
    public function register(): void
    {
        // bind(): បង្កើត Object ថ្មីរាល់ពេលហៅ
        // singleton(): បង្កើត Object តែម្តង ហើយប្រើឡើងវិញពេញមួយ Request
        $this->app->singleton(PaymentGateway::class, function ($app) {
            return new BakongPaymentGateway();
        });
    }

    // boot(): ដំណើរការក្រោយគ្រប់ Providers បាន Register រួច
    public function boot(): void
    {
        // បើក Strict Mode លើ Local ដើម្បីចាប់កំហុស N+1 Lazy Loading ភ្លាមៗ!
        Model::shouldBeStrict(! $this->app->isProduction());
    }
}`
            },
            {
              label: '4. ប្រើក្នុង Controller (Auto-Injection)',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Controllers;

use App\\Contracts\\PaymentGateway;

class CheckoutController extends Controller
{
    // Laravel ឃើញ Type-Hint PaymentGateway => រត់ទៅ Container យក BakongPaymentGateway មកដាក់ឱ្យស្វ័យប្រវត្តិ!
    public function __construct(
        private readonly PaymentGateway $gateway
    ) {}

    public function pay()
    {
        $receipt = $this->gateway->charge(amountCents: 2500, currency: 'USD');

        return response()->json($receipt);
    }
}`
            }
          ]
        },
        {
          heading: '២. តើ Facades (Cache::, DB::, Storage::) ដំណើរការយ៉ាងដូចម្តេច?',
          html: `
            <p>អ្នកប្រហែលជាឆ្ងល់ថា <em>"ម៉េចបាន Laravel ឱ្យសរសេរ <code>Cache::get('courses')</code> ដូច Static Method? ក្រែង Static Method ពិបាក Test?"</em></p>
            <p>តាមពិត <strong>Facade មិនមែនជា Static Class ធម្មតាទេ!</strong> វាប្រើ PHP Magic Method <code>__callStatic()</code> ដើម្បីចូលទៅទាញ Object ពិតចេញពី <strong>Service Container</strong> ហើយហៅ Method លើ Object នោះ។ ហេតុនេះទើបអ្នកអាចសរសេរ <code>Cache::shouldReceive('get')->andReturn(...)</code> ឬ <code>Storage::fake('public')</code> ក្នុង Automated Test បានយ៉ាងងាយស្រួល!</p>
          `,
          callout: {
            type: 'note',
            title: 'សង្ខេប៖ ពេលណាប្រើ Dependency Injection vs Facade?',
            body: 'សម្រាប់ Built-in Laravel Services (<code>Cache</code>, <code>Log</code>, <code>DB</code>, <code>Gate</code>, <code>Storage</code>) ការប្រើ Facade ខ្លី និងងាយអាន។ រីឯសម្រាប់ Custom Business Services របស់អ្នក (<code>PaymentGateway</code>, <code>CreateOrderAction</code>) ការប្រើ Constructor <strong>Dependency Injection</strong> គឺជាស្តង់ដារល្អបំផុត!'
          }
        }
      ],
      practice: {
        prompt: 'បន្ថែម Implementation ទី ២ ឈ្មោះ <code>FakePaymentGateway</code> ដើម្បីប្រើពេលអភិវឌ្ឍន៍លើ Local ដោយមិនកាត់លុយពិត ហើយប្តូរដោយស្វ័យប្រវត្តិតាម <code>APP_ENV</code>។',
        steps: [
          'បង្កើត <code>FakePaymentGateway implements PaymentGateway</code>។',
          'នៅក្នុង <code>AppServiceProvider::register()</code> ពិនិត្យ <code>$this->app->isLocal()</code> ដើម្បី Bind ទៅ <code>FakePaymentGateway</code> បើមិនមែនទេ Bind ទៅ <code>BakongPaymentGateway</code>។'
        ],
        solution: {
          code: {
            filename: 'app/Providers/AppServiceProvider.php',
            lang: 'php',
            code: `$this->app->singleton(PaymentGateway::class, function ($app) {
    if ($app->isLocal()) {
        return new \\App\\Services\\FakePaymentGateway();
    }

    return new \\App\\Services\\BakongPaymentGateway();
});`
          }
        }
      },
      quiz: [
        {
          question: 'តើ Method ណាមួយក្នុង Service Container ដែលបង្កើត Object Instance តែម្តងគត់ និងប្រើឡើងវិញក្នុងមួយ Request?',
          options: ['$this->app->bind()', '$this->app->singleton()', '$this->app->make()', '$this->app->factory()'],
          answer: 1,
          explanation: 'singleton() បង្កើត Instance តែម្តងគត់ពេល Resolve ដំបូង រួចបញ្ជូន Instance ដដែលនោះសម្រាប់ការហៅបន្តបន្ទាប់។'
        },
        {
          question: 'តើកូដណាគួរដាក់ក្នុង register() និងកូដណាគួរដាក់ក្នុង boot() នៃ Service Provider?',
          options: [
            'ដាក់ទាំងអស់ក្នុង register()',
            'register() សម្រាប់ Bind Classes ចូល Container; boot() សម្រាប់កំណត់ Rules ក្រោយ Services ទាំងអស់ Register រួច',
            'boot() រត់មុន register()',
            'គ្មានភាពខុសគ្នាទេ'
          ],
          answer: 1,
          explanation: 'Laravel ហៅ register() លើគ្រប់ Providers ជាមុនសិន បន្ទាប់មកទើបហៅ boot()។ ដូច្នេះក្នុង boot() អ្នកអាចហៅប្រើ Service ផ្សេងៗដូចជា Gate, RateLimiter ឬ Model បានដោយសុវត្ថិភាព។'
        }
      ]
    }
  );
})();
