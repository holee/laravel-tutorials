(function () {
  'use strict';

  window.LARAVEL_COURSE.parts.push({
    id: 'part2',
    badge: 'ផ្នែកទី ២ · PART 2 — MVC WEB DEVELOPMENT',
    shortTitle: '២. MVC Web',
    title: 'ការអភិវឌ្ឍន៍ Web តាមបែប MVC (៧ មេរៀន)',
    description:
      'សាងសង់កម្មវិធី Web ពេញលេញមួយជំហានម្តងៗ៖ MVC & Controllers, Blade Components, Eloquent ORM, Relationships & N+1, Form Validation & Uploads, Authentication & Policies និងគម្រោង Mini LMS។'
  });

  window.LARAVEL_COURSE.lessons.push(
    /* ======================================================================
       LESSON 08: MVC Pattern & Controllers
       ====================================================================== */
    {
      id: '08-controllers-mvc',
      partId: 'part2',
      number: 8,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '25 នាទី',
      shortTitle: 'MVC & Controllers ពេញលេញ',
      title: 'ស្ថាបត្យកម្ម MVC, Resource Controllers និង Invokable Controllers',
      summary: 'យល់ MVC តាមឧទាហរណ៍ភោជនីយដ្ឋាន, ការបង្កើត Basic Controller, Resource Controller ទាំង ៧ Actions, Invokable Controller និងការបញ្ជូនទិន្នន័យទៅ View។',
      intro:
        'នៅក្នុងមេរៀនមុន យើងសរសេរ Closure Function ផ្ទាល់ក្នុង <code>routes/web.php</code>។ ប៉ុន្តែបើ Website មាន 50 ទំព័រ ការដាក់កូដទាំងអស់ក្នុង <code>web.php</code> នឹងធ្វើឱ្យរញ៉េរញ៉ៃមើលមិនយល់។ ដំណោះស្រាយគឺ <strong>MVC Architecture</strong> និង <strong>Controllers</strong>!',
      keywords: ['MVC', 'Model', 'View', 'Controller', 'Resource Controller', 'Invokable', 'CRUD', 'compact()'],
      objectives: [
        'យល់តួនាទីច្បាស់លាស់រវាង <strong>Model</strong>, <strong>View</strong> និង <strong>Controller</strong>',
        'ប្រើប្រាស់ <code>Route::resource()</code> និងយល់គ្រប់ Method ទាំង ៧ នៃ Resource Controller',
        'ដឹងពេលណាគួរប្រើ <strong>Single Action (Invokable) Controller</strong> ដើម្បីកុំឱ្យ Controller ធំពេក',
        'ចេះបញ្ជូនទិន្នន័យពី Controller ទៅ Blade View តាមវិធី <code>compact()</code> និង Associative Array'
      ],
      sections: [
        {
          heading: '១. តើ MVC (Model–View–Controller) ជាអ្វី?',
          analogy: {
            title: 'ឧទាហរណ៍ប្រៀបធៀប៖ ភោជនីយដ្ឋាន',
            body: 'ស្រមៃថាអ្នកចូលភោជនីយដ្ឋាន៖ <strong>ភ្ញៀវ (Browser)</strong> ប្រាប់ការកម្ម៉ង់ទៅ <strong>អ្នករត់តុ (Controller)</strong> → អ្នករត់តុយកការកម្ម៉ង់ទៅឱ្យ <strong>ចុងភៅ (Model)</strong> ដែលទៅយកគ្រឿងផ្សំពី <strong>ទូទឹកកក (Database)</strong> មកចម្អិន → ក្រោយចម្អិនរួច អ្នករត់តុរៀបចំដាក់ <strong>ចានស្អាតៗ (Blade View)</strong> យកមកជូនភ្ញៀវ។ គ្រប់តួនាទីដាច់ពីគ្នាច្បាស់លាស់ មិនច្របូកច្របល់!'
          },
          diagram: {
            caption: 'លំហូរការងារ MVC ក្នុង Laravel',
            steps: [
              { title: 'Browser', sub: 'GET /posts' },
              { title: 'Route', sub: 'routes/web.php' },
              { title: 'Controller', sub: 'PostController@index', accent: true },
              { title: 'Model ↔ DB', sub: 'Post::latest()->get()' },
              { title: 'Blade View', sub: 'posts/index.blade.php', accent: true }
            ]
          }
        },
        {
          heading: '២. Resource Controller ទាំង ៧ Actions (ស្តង់ដារ CRUD)',
          html: `
            <p>រាល់មុខងារគ្រប់គ្រងទិន្នន័យ (Posts, Courses, Products, Students) សុទ្ធតែមានសកម្មភាព <strong>CRUD (Create, Read, Update, Delete)</strong> ដូចគ្នា។ ពាក្យបញ្ជា <code>Route::resource('posts', PostController::class)</code> បង្កើត Routes ទាំង ៧ នេះដោយស្វ័យប្រវត្តិ៖</p>
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr>
                    <th>HTTP Verb</th>
                    <th>URL</th>
                    <th>Method</th>
                    <th>Route Name</th>
                    <th>មុខងារជាក់ស្តែង</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><span class="http-badge http-get">GET</span></td><td><code>/posts</code></td><td><code>index</code></td><td><code>posts.index</code></td><td>បង្ហាញបញ្ជីអត្ថបទទាំងអស់</td></tr>
                  <tr><td><span class="http-badge http-get">GET</span></td><td><code>/posts/create</code></td><td><code>create</code></td><td><code>posts.create</code></td><td>បង្ហាញ HTML Form សម្រាប់បង្កើតថ្មី</td></tr>
                  <tr><td><span class="http-badge http-post">POST</span></td><td><code>/posts</code></td><td><code>store</code></td><td><code>posts.store</code></td><td>ទទួលទិន្នន័យពី Form រក្សាទុកក្នុង DB</td></tr>
                  <tr><td><span class="http-badge http-get">GET</span></td><td><code>/posts/{post}</code></td><td><code>show</code></td><td><code>posts.show</code></td><td>បង្ហាញព័ត៌មានលម្អិតនៃអត្ថបទ ១</td></tr>
                  <tr><td><span class="http-badge http-get">GET</span></td><td><code>/posts/{post}/edit</code></td><td><code>edit</code></td><td><code>posts.edit</code></td><td>បង្ហាញ HTML Form កែសម្រួលអត្ថបទ</td></tr>
                  <tr><td><span class="http-badge http-put">PUT/PATCH</span></td><td><code>/posts/{post}</code></td><td><code>update</code></td><td><code>posts.update</code></td><td>រក្សាទុកការកែប្រែចូលក្នុង DB</td></tr>
                  <tr><td><span class="http-badge http-delete">DELETE</span></td><td><code>/posts/{post}</code></td><td><code>destroy</code></td><td><code>posts.destroy</code></td><td>លុបអត្ថបទចេញពី DB</td></tr>
                </tbody>
              </table>
            </div>
          `,
          codeTabs: [
            {
              label: 'Terminal — បង្កើត Controller',
              lang: 'bash',
              code: `# បង្កើត Resource Controller មាន 7 Methods ភ្ជាប់ Model Post ស្រាប់
php artisan make:controller PostController --resource --model=Post

# បង្កើត Invokable Controller (មានតែ __invoke() មួយគត់)
php artisan make:controller PublishPostController --invokable`
            },
            {
              label: 'app/Http/Controllers/PostController.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Post;
use Illuminate\\Http\\RedirectResponse;
use Illuminate\\Http\\Request;
use Illuminate\\View\\View;

class PostController extends Controller
{
    public function index(): View
    {
        $posts = Post::with('user')->latest()->paginate(10);

        // compact('posts') មានន័យដូចគ្នានឹង ['posts' => $posts]
        return view('posts.index', compact('posts'));
    }

    public function create(): View
    {
        return view('posts.create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:180'],
            'body'  => ['required', 'string', 'min:20'],
        ]);

        $request->user()->posts()->create($validated);

        return to_route('posts.index')
            ->with('success', 'បានបង្កើតអត្ថបទថ្មីដោយជោគជ័យ!');
    }

    public function show(Post $post): View
    {
        return view('posts.show', ['post' => $post]);
    }

    public function edit(Post $post): View
    {
        return view('posts.edit', compact('post'));
    }

    public function update(Request $request, Post $post): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:180'],
            'body'  => ['required', 'string', 'min:20'],
        ]);

        $post->update($validated);

        return to_route('posts.show', $post)
            ->with('success', 'បានកែប្រែអត្ថបទរួចរាល់!');
    }

    public function destroy(Post $post): RedirectResponse
    {
        $post->delete();

        return to_route('posts.index')
            ->with('success', 'បានលុបអត្ថបទរួចរាល់។');
    }
}`
            },
            {
              label: 'Single Action (Invokable) Controller',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Post;
use Illuminate\\Http\\RedirectResponse;

// ប្រើ Invokable Controller ពេលមាន Action ពិសេសក្រៅពី 7 CRUD Actions
class PublishPostController extends Controller
{
    public function __invoke(Post $post): RedirectResponse
    {
        $post->update([
            'is_published' => true,
            'published_at' => now(),
        ]);

        return back()->with('success', 'អត្ថបទត្រូវបានផ្សព្វផ្សាយជាសាធារណៈហើយ!');
    }
}

// ក្នុង routes/web.php (មិនបាច់ដាក់ឈ្មោះ Method ទេ ព្រោះមានតែ __invoke)៖
// Route::post('/posts/{post}/publish', PublishPostController::class)->name('posts.publish');`
            }
          ],
          walkthrough: [
            '<code>view(\'posts.index\', compact(\'posts\'))</code> នឹងទៅបើកឯកសារ <code>resources/views/posts/index.blade.php</code> (សញ្ញាចុច <code>.</code> ជំនួស Folder <code>/</code>) ហើយបញ្ជូនអថេរ <code>$posts</code> ចូលក្នុង Blade។',
            '<strong>PRG Pattern (Post → Redirect → Get):</strong> ក្រោយ <code>store()</code>, <code>update()</code> ឬ <code>destroy()</code> ត្រូវតែ <code>return to_route(...)</code> ជានិច្ច ហាម <code>return view(...)</code> ផ្ទាល់ ដើម្បីការពារការផ្ញើ Form ស្ទួនពេល User ចុច Refresh (F5)!'
          ]
        }
      ],
      practice: {
        prompt: 'បង្កើត Invokable Controller ឈ្មោះ <code>DuplicatePostController</code> សម្រាប់ចម្លង (Clone) អត្ថបទចាស់ទៅជា Draft ថ្មី។',
        steps: [
          'ប្រើ <code>$copy = $post->replicate();</code> ដើម្បីចម្លងរាល់ Attributes លើកលែង <code>id</code>។',
          'កែ <code>$copy->title = $post->title . \' (Copy)\';</code> និង <code>$copy->published_at = null;</code> រួច <code>$copy->save();</code>។',
          'Redirect ទៅ <code>posts.edit</code> នៃ <code>$copy</code> ជាមួយ Flash Message។'
        ],
        solution: {
          code: {
            filename: 'app/Http/Controllers/DuplicatePostController.php',
            lang: 'php',
            code: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Post;
use Illuminate\\Http\\RedirectResponse;

class DuplicatePostController extends Controller
{
    public function __invoke(Post $post): RedirectResponse
    {
        $copy = $post->replicate();
        $copy->title = $post->title . ' (Copy)';
        $copy->published_at = null;
        $copy->save();

        return to_route('posts.edit', $copy)
            ->with('success', 'បានចម្លងអត្ថបទថ្មីរួចរាល់!');
    }
}`
          }
        }
      },
      quiz: [
        {
          question: 'ហេតុអ្វីក្រោយពេល POST store() រក្សាទុកទិន្នន័យជោគជ័យ យើងគួរ return redirect() ជំនួសឱ្យ return view()?',
          options: [
            'ព្រោះ store() មិនអាចប្រើ view() បានទេ',
            'ដើម្បីការពារការបញ្ជូន Form ស្ទួនគ្នា (Duplicate Form Submission) នៅពេល User ចុច Refresh (F5)',
            'ដើម្បីសម្អាត Database Cache',
            'ព្រោះ redirect() លឿនជាង view()'
          ],
          answer: 1,
          explanation: 'Post/Redirect/Get (PRG) Pattern ធានាថាក្រោយ POST ជោគជ័យ Browser ត្រូវប្តូរទៅ GET URL ថ្មី ដូច្នេះបើ User ចុច F5 វានឹង Refresh តែ GET ដោយមិនបង្កើតទិន្នន័យស្ទួនឡើយ!'
        },
        {
          question: 'តើ Method ណាដែលប្រើក្នុង Single Action (Invokable) Controller?',
          options: ['handle()', '__invoke()', 'execute()', 'index()'],
          answer: 1,
          explanation: 'Invokable Controller ប្រើ Magic Method __invoke() របស់ PHP ដើម្បីអាចចុះឈ្មោះ Route ដោយផ្ទាល់ជា Route::post("/publish", PublishPostController::class)។'
        }
      ]
    },

    /* ======================================================================
       LESSON 09: Blade Templating Engine & Reusable Components
       ====================================================================== */
    {
      id: '09-blade-templating',
      partId: 'part2',
      number: 9,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '25 នាទី',
      shortTitle: 'Blade Templates & Components',
      title: 'Blade Templating Engine, Directives, Layouts និង Reusable Components',
      summary: 'រៀនសរសេរ UI ដ៏ស្អាតជាមួយ Blade៖ XSS Escaping, Control Directives & $loop, Form Helpers, Anonymous Components (&lt;x-layout&gt;), Named Slots និង Vite។',
      intro:
        '<strong>Blade</strong> គឺជា Template Engine របស់ Laravel ដែលជួយឱ្យអ្នកសរសេរ HTML លាយជាមួយ PHP Logic បានយ៉ាងស្រស់ស្អាតដោយគ្មាន <code>&lt;?php echo ...; ?&gt;</code> រញ៉េរញ៉ៃ។ រាល់ឯកសារ <code>.blade.php</code> ត្រូវបាន Compile ទៅជា PHP ធម្មតាទុកក្នុង <code>storage/framework/views</code> ដូច្នេះវាលឿនស្ទើរគ្មាន Overhead ឡើយ។',
      keywords: ['Blade', 'XSS', 'Components', 'Named Slots', 'Directives', '@forelse', '$loop', '@csrf', 'Vite'],
      objectives: [
        'ដឹងភាពខុសគ្នារវាង <code>{{ $var }}</code> (ការពារ XSS) និង <code>{!! $html !!}</code>',
        'ប្រើប្រាស់ Directives សំខាន់ៗ៖ <code>@if</code>, <code>@forelse</code>, <code>$loop</code>, <code>@auth</code>, <code>@error</code>, <code>@selected</code>',
        'បង្កើត Reusable <strong>Blade Components</strong> (<code>&lt;x-layout&gt;</code>, <code>&lt;x-card&gt;</code>, <code>&lt;x-alert&gt;</code>) ជាមួយ <code>@props</code>, <code>$slot</code> និង <strong>Named Slots</strong>'
      ],
      sections: [
        {
          heading: '១. ការបង្ហាញទិន្នន័យ និងការការពារ XSS ក្នុង Blade',
          html: `
            <p>ស្រមៃថា Hacker ម្នាក់សរសេរឈ្មោះគាត់ជា <code>&lt;script&gt;alert('Hacked')&lt;/script&gt;</code>។</p>
            <ul>
              <li><code>{{ $user->name }}</code> — <strong>មានសុវត្ថិភាព ១០០%!</strong> Blade បំប្លែង <code>&lt;script&gt;</code> ទៅជាអក្សរធម្មតា (<code>htmlspecialchars</code>) មិនឱ្យ JavaScript រត់ឡើយ។</li>
              <li><code>{!! $article->rich_html !!}</code> — <strong>មិន Escape ទេ!</strong> ប្រើតែពេលអ្នកជឿជាក់ ១០០% លើ HTML នោះ (ឧ. Markdown ដែលបាន Sanitize រួច)។</li>
            </ul>
          `,
          codeBlocks: [
            {
              filename: 'resources/views/courses/index.blade.php — Blade Directives & $loop',
              lang: 'blade',
              code: `<x-layout title="បញ្ជីវគ្គសិក្សាទាំងអស់">
    {{-- បង្ហាញ Flash Message បើមាន --}}
    @if (session('success'))
        <x-alert type="success" :message="session('success')" />
    @endif

    {{-- @forelse: បើមានទិន្នន័យរត់ Loop, បើទទេរត់ @empty --}}
    @forelse ($courses as $course)
        <x-card :featured="$loop->first">
            <x-slot:header>
                <span>#{{ $loop->iteration }} · {{ strtoupper($course->level) }}</span>
            </x-slot:header>

            <h3>
                <a href="{{ route('courses.show', $course) }}">{{ $course->title }}</a>
            </h3>
            <p>បង្រៀនដោយ៖ {{ $course->instructor->name }} — តម្លៃ៖ {{ $course->formatted_price }}</p>
        </x-card>
    @empty
        <p class="empty-state">មិនទាន់មានវគ្គសិក្សាត្រូវនឹងការស្វែងរករបស់អ្នកទេ។</p>
    @endforelse

    {{-- Pagination Links --}}
    <div class="pagination-wrap">
        {{ $courses->links() }}
    </div>
</x-layout>`
            }
          ],
          walkthrough: [
            '<code>$loop</code> គឺជាអថេរពិសេសដែល Blade បង្កើតឱ្យស្វ័យប្រវត្តិក្នុង <code>@foreach</code> / <code>@forelse</code>៖ <code>$loop->iteration</code> (លេខរៀង 1, 2, 3...), <code>$loop->first</code> (ធាតុទី ១), <code>$loop->last</code> (ធាតុចុងក្រោយ)។',
            'សង្កេតមើលសញ្ញា <code>:</code> ខាងមុខ Attribute <code>:message="session(\'success\')"</code>៖ បើមាន <code>:</code> វាបញ្ជូនជា <strong>PHP Expression</strong>; បើគ្មាន <code>:</code> (<code>type="success"</code>) វាបញ្ជូនជា <strong>String ធម្មតា</strong>!'
          ]
        },
        {
          heading: '២. ការបង្កើត Reusable Blade Components & Named Slots',
          analogy: {
            title: 'ឧទាហរណ៍ប្រៀបធៀប៖ ដុំ Lego',
            body: 'ជំនួសឱ្យការ Copy-Paste កូដ Navbar, Footer ឬ Alert Box ដដែលៗទៅ 30 ទំព័រ Blade Components អនុញ្ញាតឱ្យអ្នកសរសេរម្តងក្នុង <code>resources/views/components/</code> រួចហៅប្រើដូច HTML Tag <code>&lt;x-layout&gt;</code> ឬ <code>&lt;x-alert&gt;</code> គ្រប់ទីកន្លែង!'
          },
          codeTabs: [
            {
              label: 'components/layout.blade.php',
              lang: 'blade',
              code: `@props(['title' => 'Laravel Academy KH'])

<!DOCTYPE html>
<html lang="km">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $title }} — Laravel KH</title>
    {{-- Vite ភ្ជាប់ CSS/JS ជាមួយ Hot Reloading ពេលរត់ npm run dev --}}
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    <header class="navbar">
        <a href="{{ route('home') }}">Laravel KH</a>
        <nav>
            @auth
                <span>សួស្តី {{ auth()->user()->name }}</span>
                <form method="POST" action="{{ route('logout') }}" style="display:inline">
                    @csrf
                    <button type="submit">ចាកចេញ</button>
                </form>
            @else
                <a href="{{ route('login') }}">ចូលគណនី</a>
            @endauth
        </nav>
    </header>

    <main class="container">
        {{ $slot }}
    </main>
</body>
</html>`
            },
            {
              label: 'components/card.blade.php (Named Slot)',
              lang: 'blade',
              code: `@props(['featured' => false])

<article {{ $attributes->class(['card', 'card-featured' => $featured]) }}>
    @isset($header)
        <div class="card-header">{{ $header }}</div>
    @endisset

    <div class="card-body">
        {{ $slot }}
    </div>
</article>`
            },
            {
              label: 'components/alert.blade.php',
              lang: 'blade',
              code: `@props([
    'type' => 'info',
    'message' => ''
])

@php
    $class = match ($type) {
        'success' => 'alert-success',
        'error'   => 'alert-danger',
        'warning' => 'alert-warning',
        default   => 'alert-info',
    };
@endphp

<div {{ $attributes->merge(['class' => "alert {$class}"]) }} role="alert">
    {{ $message ?: $slot }}
</div>`
            }
          ]
        }
      ],
      practice: {
        prompt: 'បង្កើត Blade Component ឈ្មោះ <code>resources/views/components/badge.blade.php</code> សម្រាប់បង្ហាញកម្រិតវគ្គសិក្សា (Beginner = បៃតង, Intermediate = លឿង, Advanced = ក្រហម)។',
        steps: [
          'ប្រកាស <code>@props([\'level\' => \'beginner\'])</code>។',
          'ប្រើ <code>match($level)</code> ដើម្បីកំណត់ CSS Class និងអក្សរខ្មែរ។',
          'ប្រើ <code>$attributes->merge()</code> ដើម្បីអនុញ្ញាតឱ្យបន្ថែម Class ពីខាងក្រៅបាន។'
        ],
        solution: {
          code: {
            filename: 'resources/views/components/badge.blade.php',
            lang: 'blade',
            code: `@props(['level' => 'beginner'])

@php
    [$cls, $text] = match ($level) {
        'intermediate' => ['badge-amber', 'កម្រិតមធ្យម'],
        'advanced'     => ['badge-red',   'កម្រិតខ្ពស់'],
        default        => ['badge-green', 'កម្រិតដំបូង'],
    };
@endphp

<span {{ $attributes->merge(['class' => "badge {$cls}"]) }}>
    {{ $text }}
</span>`
          }
        }
      },
      quiz: [
        {
          question: 'នៅក្នុង Blade Component <code>&lt;x-alert :message="$msg" type="success" /&gt;</code> តើសញ្ញា ":" ខាងមុខ message មានន័យយ៉ាងដូចម្តេច?',
          options: [
            'កំណត់ថា Attribute នោះចាំបាច់ត្រូវតែមាន',
            'ប្រាប់ Blade ឱ្យបកប្រែតម្លៃខាងក្នុងជា PHP Expression ($msg) ជំនួសឱ្យ String ធម្មតា',
            'លាក់ Attribute នោះពី HTML',
            'បង្កើត Named Slot'
          ],
          answer: 1,
          explanation: 'គ្មានសញ្ញា ":" មានន័យថាជា String ធម្មតា (type="success") រីឯមាន ":" (:message="$msg") ប្រាប់ Blade ឱ្យ Evaluate ជា PHP Variable/Expression!'
        },
        {
          question: 'តើ Blade Directive ណាមួយការពារការវាយប្រហារ XSS ដោយស្វ័យប្រវត្តិ?',
          options: ['{!! $content !!}', '{{ $content }}', '@php echo $content; @endphp', '<?=$content?>'],
          answer: 1,
          explanation: 'សញ្ញាដង្កៀបពីរជាន់ {{ $content }} ឆ្លងកាត់ e() / htmlspecialchars() ដោយស្វ័យប្រវត្តិ ការពារ XSS ១០០%។'
        }
      ]
    },

    /* ======================================================================
       LESSON 10: Eloquent ORM Essentials
       ====================================================================== */
    {
      id: '10-eloquent-basics',
      partId: 'part2',
      number: 10,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '25 នាទី',
      shortTitle: 'Eloquent ORM (CRUD & Scopes)',
      title: 'Eloquent ORM គ្រឹះ — Models, CRUD, Mass Assignment, Casts និង Query Scopes',
      summary: 'ធ្វើការជាមួយ Database ដោយប្រើ PHP Objects៖ Eloquent CRUD ពេញលេញ, ការពារ Mass Assignment ($fillable), Soft Deletes, Laravel 11 casts(), Accessors និង Scopes។',
      intro:
        '<strong>Eloquent ORM (Object-Relational Mapper)</strong> ភ្ជាប់ Database Table នីមួយៗទៅនឹង PHP Model Class មួយ (ឧ. Table <code>courses</code> ↔ Model <code>Course</code>)។ អ្នកអាចបង្កើត អាន កែ លុប និងតម្រៀបទិន្នន័យបានយ៉ាងរហ័ស ដោយកូដអានដូចភាសាធម្មជាតិ។',
      keywords: ['Eloquent', 'Model', 'CRUD', '$fillable', 'Mass Assignment', 'SoftDeletes', 'casts()', 'Accessor', 'Query Scope'],
      objectives: [
        'យល់ពី Eloquent Naming Conventions (Model ឯកវចនៈ ↔ Table ពហុវចនៈ)',
        'អនុវត្ត Eloquent CRUD ទាំងអស់៖ <code>create</code>, <code>findOrFail</code>, <code>where</code>, <code>update</code>, <code>delete</code>, <code>firstOrCreate</code>',
        'ការពារភាពងាយរងគ្រោះ <strong>Mass Assignment</strong> ដោយប្រើ <code>$fillable</code>',
        'ប្រើប្រាស់ <code>casts()</code> ជំនាន់ Laravel 11+, Accessors/Mutators និង Local Query Scopes'
      ],
      sections: [
        {
          heading: '១. ប្រតិបត្តិការ Eloquent CRUD ទាំង ៤ និង Mass Assignment',
          html: `
            <p><strong>តើ Mass Assignment Vulnerability ជាអ្វី?</strong> ស្រមៃថា Hacker ផ្ញើ Field បន្ថែម <code>role=admin</code> ឬ <code>is_paid=1</code> ក្នុង Form កែ Profile! បើអ្នកប្រើ <code>$user->update($request->all())</code> ដោយមិនការពារ គាត់អាចក្លាយជា Admin ភ្លាម! ហេតុនេះ Laravel តម្រូវឱ្យកំណត់ <code>protected $fillable = [...]</code> (Whitelist Columns ដែលអនុញ្ញាត) ហើយប្រើ <code>$request->validated()</code> ជានិច្ច។</p>
          `,
          codeBlocks: [
            {
              filename: 'Eloquent CRUD — គ្រប់វិធីដែលប្រើញឹកញាប់បំផុត',
              lang: 'php',
              code: `<?php

use App\\Models\\Course;

// 1. CREATE — បង្កើតទិន្នន័យថ្មី (ត្រូវការ $fillable លើ Model)
$course = Course::create([
    'instructor_id' => 1,
    'title'         => 'Laravel 11 Mastery',
    'slug'          => 'laravel-11-mastery',
    'description'   => 'រៀន Laravel ពីដំបូងដល់ Advanced',
    'price_cents'   => 2900,
    'level'         => 'beginner',
]);

// ឬបង្កើតបើមិនទាន់មាន បើមានហើយយកទិន្នន័យចាស់មកប្រើ (firstOrCreate)
$tag = Tag::firstOrCreate(['slug' => 'laravel'], ['name' => 'Laravel']);

// 2. READ — ស្វែងរក និងតម្រៀប
$one      = Course::findOrFail(1);                         // បោះ 404 បើរកមិនឃើញ
$bySlug   = Course::where('slug', 'laravel-11-mastery')->firstOrFail();
$cheap    = Course::where('is_published', true)
                ->whereBetween('price_cents', [0, 3000])
                ->orderByDesc('published_at')
                ->paginate(12);

// 3. UPDATE — កែប្រែទិន្នន័យ
$one->update(['price_cents' => 1900]);
$one->increment('views_count'); // Atomic SQL: UPDATE courses SET views_count = views_count + 1

// 4. DELETE & SOFT DELETES
$one->delete();                         // បើប្រើ SoftDeletes => កំណត់ deleted_at = now()
$withDeleted = Course::withTrashed()->get(); // ទាញទាំងទិន្នន័យដែលបានលុប
$one->restore();                        // យកមកវិញ (deleted_at = null)
$one->forceDelete();                    // លុបចោលពី Database ជាអចិន្ត្រៃយ៍`
            }
          ]
        },
        {
          heading: '២. Modern Model Features: casts(), Accessors & Local Scopes',
          html: `
            <p>ការប្រើ <strong>Casts</strong>, <strong>Accessors</strong> និង <strong>Query Scopes</strong> ជួយកាត់បន្ថយការសរសេរ Logic ដដែលៗនៅក្នុង Controllers ជាច្រើនកន្លែង៖</p>
          `,
          codeBlocks: [
            {
              filename: 'app/Models/Course.php',
              lang: 'php',
              code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Builder;
use Illuminate\\Database\\Eloquent\\Casts\\Attribute;
use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\SoftDeletes;

class Course extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'instructor_id', 'title', 'slug', 'description',
        'price_cents', 'level', 'is_published', 'published_at', 'thumbnail',
    ];

    // Laravel 11+ Method-based Casts: បំប្លែងប្រភេទទិន្នន័យស្វ័យប្រវត្តិពេលអាន/សរសេរ DB
    protected function casts(): array
    {
        return [
            'is_published' => 'boolean',   // 0/1 ក្នុង DB => true/false ក្នុង PHP
            'published_at' => 'datetime',  // string ក្នុង DB => Carbon Date Object
            'price_cents'  => 'integer',
        ];
    }

    // Accessor (Getter): ហៅ $course->formatted_price ក្នុង Blade ឬ Resource
    protected function formattedPrice(): Attribute
    {
        return Attribute::get(
            fn () => $this->price_cents === 0
                ? 'ឥតគិតថ្លៃ (Free)'
                : '$' . number_format($this->price_cents / 100, 2)
        );
    }

    // Mutator (Setter) + Accessor: ធានាថា slug តែងតែជាអក្សរតូចជានិច្ច
    protected function slug(): Attribute
    {
        return Attribute::make(
            set: fn (string $value) => strtolower(trim($value)),
        );
    }

    // Local Query Scope: ហៅ Course::published()->level('beginner')->get()
    public function scopePublished(Builder $query): void
    {
        $query->where('is_published', true)->whereNotNull('published_at');
    }

    public function scopeLevel(Builder $query, ?string $level): void
    {
        $query->when($level, fn (Builder $q) => $q->where('level', $level));
    }
}`
            }
          ],
          walkthrough: [
            '<code>scopePublished()</code> ត្រូវហៅដោយដកពាក្យ <code>scope</code> ចេញ៖ <code>Course::published()->get()</code>។ បើថ្ងៃក្រោយលក្ខខណ្ឌ Published ប្តូរ អ្នកកែតែមួយកន្លែងក្នុង Model នេះ!',
            '<code>published_at => \'datetime\'</code> បំប្លែង Timestamp ទៅជា <strong>Carbon Object</strong> ធ្វើឱ្យអ្នកអាចហៅ <code>$course->published_at->diffForHumans()</code> (ឧ. "2 days ago") បានភ្លាមៗ។'
          ]
        }
      ],
      practice: {
        prompt: 'បន្ថែម Local Query Scope ឈ្មោះ <code>scopeSearch(Builder $query, ?string $term)</code> លើ <code>Course</code> Model។',
        steps: [
          'ប្រើ <code>$query->when($term, ...)</code> ដើម្បីកុំឱ្យ Filter បើ <code>$term</code> ទទេ។',
          'ស្វែងរកពាក្យ <code>$term</code> ទាំងក្នុង <code>title</code> ឬ <code>description</code> ដោយដាក់ក្នុង Nested <code>where(function ($q) { ... })</code> ដើម្បីកុំឱ្យ <code>orWhere</code> ប៉ះពាល់លក្ខខណ្ឌផ្សេង!'
        ],
        solution: {
          note: 'ចំណាំ៖ ការដាក់ <code>orWhere</code> ក្នុង Nested Closure <code>where(function ($sub) { ... })</code> សំខាន់ណាស់ ដើម្បីឱ្យ SQL ចេញជា <code>WHERE is_published = 1 AND (title LIKE ? OR description LIKE ?)</code>!',
          code: {
            filename: 'app/Models/Course.php',
            lang: 'php',
            code: `public function scopeSearch(Builder $query, ?string $term): void
{
    $term = trim((string) $term);

    $query->when($term !== '', function (Builder $q) use ($term) {
        $q->where(function (Builder $sub) use ($term) {
            $sub->where('title', 'like', "%{$term}%")
                ->orWhere('description', 'like', "%{$term}%");
        });
    });
}`
          }
        }
      },
      quiz: [
        {
          question: 'តើ Property ណាដែលការពារ Mass Assignment Vulnerability ដោយកំណត់បញ្ជី Columns ដែលអនុញ្ញាតឱ្យបញ្ចូលតាម create() / update()?',
          options: ['$hidden', '$fillable', '$casts', '$table'],
          answer: 1,
          explanation: '$fillable គឺជា Whitelist កំណត់ច្បាស់ថា Column ណាខ្លះអាចកែតាម Mass Assignment។ Columns ក្រៅបញ្ជី (ដូចជា role ឬ is_admin) នឹងត្រូវបានបដិសេធ!'
        },
        {
          question: 'បើអ្នកសរសេរ public function scopePublished(Builder $query) ក្នុង Course Model តើត្រូវហៅវាដូចម្តេច?',
          options: ['Course::scopePublished()->get()', 'Course::published()->get()', 'Course::callScope("published")', 'Course::wherePublished()->get()'],
          answer: 1,
          explanation: 'Laravel កាត់ពាក្យ "scope" ខាងមុខចេញ ហើយបម្លែងអក្សរដំបូងជាអក្សរតូច ដូច្នេះអ្នកហៅ Course::published()->get()។'
        }
      ]
    },

    /* ======================================================================
       LESSON 11: Eloquent Relationships & Solving N+1 Query Problem
       ====================================================================== */
    {
      id: '11-eloquent-relationships',
      partId: 'part2',
      number: 11,
      level: 'intermediate',
      levelLabel: 'Intermediate',
      duration: '30 នាទី',
      shortTitle: 'Relationships & ដោះស្រាយ N+1',
      title: 'Eloquent Relationships គ្រប់ប្រភេទ និងការដោះស្រាយបញ្ហា N+1 Query',
      summary: 'ភ្ជាប់ទំនាក់ទំនង Tables ទាំង ៤ ប្រភេទ (1:1, 1:N, N:M Pivot, Polymorphic) និងយល់ស៊ីជម្រៅពីបញ្ហា N+1 Query ព្រមជាមួយ SQL ប្រៀបធៀប។',
      intro:
        'ក្នុង Database ពិតប្រាកដ Tables មិនរស់នៅតែឯងទេ៖ <strong>User</strong> ម្នាក់បង្រៀនច្រើន <strong>Courses</strong>, Course មួយមានច្រើន <strong>Lessons</strong>, ហើយសិស្សម្នាក់អាចចុះឈ្មោះច្រើន Courses។ មេរៀននេះបង្រៀនអ្នកពីការភ្ជាប់ Relationships ទាំងអស់ និងវិធីការពារកំហុស Performance ធំបំផុតគឺ <strong>N+1 Query Problem</strong>។',
      keywords: ['Relationships', 'hasOne', 'hasMany', 'belongsTo', 'belongsToMany', 'Pivot', 'morphMany', 'Eager Loading', 'N+1', 'withCount'],
      objectives: [
        'សរសេរ Relationships ទាំង ៤៖ One-to-One, One-to-Many, Many-to-Many (Pivot) និង Polymorphic',
        'ប្រើប្រាស់ Pivot Methods៖ <code>attach()</code>, <code>detach()</code>, <code>sync()</code>, <code>syncWithoutDetaching()</code>',
        'យល់ច្បាស់ថាហេតុអ្វី Lazy Loading បង្ក <strong>N+1 Queries</strong> និងដោះស្រាយដោយ <code>with()</code>, <code>load()</code>, <code>withCount()</code>'
      ],
      sections: [
        {
          heading: '១. តារាងសង្ខេប Relationships ទាំង ៤ ប្រភេទ',
          html: `
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr>
                    <th>ទំនាក់ទំនង</th>
                    <th>ឧទាហរណ៍ពិត</th>
                    <th>Foreign Key នៅឯណា?</th>
                    <th>Eloquent Methods</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>One-to-One (1:1)</strong></td>
                    <td>User ១ ↔ Profile ១</td>
                    <td><code>profiles.user_id</code></td>
                    <td><code>hasOne()</code> ↔ <code>belongsTo()</code></td>
                  </tr>
                  <tr>
                    <td><strong>One-to-Many (1:N)</strong></td>
                    <td>Course ១ ↔ Lessons ច្រើន</td>
                    <td><code>lessons.course_id</code></td>
                    <td><code>hasMany()</code> ↔ <code>belongsTo()</code></td>
                  </tr>
                  <tr>
                    <td><strong>Many-to-Many (N:M)</strong></td>
                    <td>Students ច្រើន ↔ Courses ច្រើន</td>
                    <td>Pivot Table <code>enrollments</code> (<code>user_id</code>, <code>course_id</code>)</td>
                    <td><code>belongsToMany()</code> ↔ <code>belongsToMany()</code></td>
                  </tr>
                  <tr>
                    <td><strong>Polymorphic (1:N)</strong></td>
                    <td>Comment អាចនៅលើទាំង <code>Post</code> ឬ <code>Lesson</code></td>
                    <td><code>comments.commentable_id</code> + <code>commentable_type</code></td>
                    <td><code>morphMany()</code> ↔ <code>morphTo()</code></td>
                  </tr>
                </tbody>
              </table>
            </div>
          `,
          codeTabs: [
            {
              label: '1:N & N:M លើ Course.php',
              lang: 'php',
              code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\Relations\\BelongsTo;
use Illuminate\\Database\\Eloquent\\Relations\\BelongsToMany;
use Illuminate\\Database\\Eloquent\\Relations\\HasMany;
use Illuminate\\Database\\Eloquent\\Relations\\MorphMany;

class Course extends Model
{
    // 1:N (Inverse) — Course ជារបស់ Instructor ម្នាក់
    public function instructor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'instructor_id');
    }

    // 1:N — Course មួយមាន Lessons ច្រើន
    public function lessons(): HasMany
    {
        return $this->hasMany(Lesson::class)->orderBy('sort_order');
    }

    // N:M — Course មានសិស្សចុះឈ្មោះច្រើន តាម Pivot Table 'enrollments'
    public function students(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'enrollments')
            ->withPivot(['progress_percent', 'completed_at'])
            ->withTimestamps();
    }

    // Polymorphic 1:N — Course អាចមាន Reviews/Comments
    public function comments(): MorphMany
    {
        return $this->morphMany(Comment::class, 'commentable');
    }
}`
            },
            {
              label: 'ការប្រើ Many-to-Many Pivot Methods',
              lang: 'php',
              code: `// 1. ចុះឈ្មោះសិស្សចូលរៀន (ប្រើ syncWithoutDetaching ដើម្បីការពារការបញ្ចូលស្ទួន!)
$course->students()->syncWithoutDetaching([
    $user->id => ['progress_percent' => 0],
]);

// 2. កែប្រែទិន្នន័យលើ Pivot Column (ឧ. រៀនបាន 50%)
$course->students()->updateExistingPivot($user->id, [
    'progress_percent' => 50,
]);

// 3. ដកសិស្សចេញពីវគ្គសិក្សា
$course->students()->detach($user->id);

// 4. sync() — ល្អបំផុតសម្រាប់ Tags Checkbox (រក្សាតែ IDs ក្នុង Array នេះ លុប IDs ផ្សេងចោល)
$course->tags()->sync([1, 3, 5]);`
            }
          ]
        },
        {
          heading: '២. បញ្ហា N+1 Query និងការដោះស្រាយដោយ Eager Loading (ប្រៀបធៀប SQL ផ្ទាល់)',
          analogy: {
            title: 'ឧទាហរណ៍ប្រៀបធៀប៖ ការទៅផ្សារទិញបន្លែ',
            body: '<strong>Lazy Loading (N+1)</strong> ប្រៀបដូចជាអ្នកជិះម៉ូតូទៅផ្សារទិញត្រកួន ១ បាច់ហើយជិះមកផ្ទះ រួចជិះទៅផ្សារម្តងទៀតទិញការ៉ុត ១ មើម... ទិញ 50 មុខជិះទៅផ្សារ 50 ជើង! <strong>Eager Loading (<code>with()</code>)</strong> គឺសរសេរបញ្ជីទាំង 50 មុខ ហើយជិះទៅផ្សារតែ <strong>១ ជើង</strong>យកមកទាំងអស់!'
          },
          codeTabs: [
            {
              label: '❌ Lazy Loading (បាញ់ SQL 51 ដង!)',
              lang: 'php',
              code: `$courses = Course::published()->take(50)->get(); // SQL ទី 1

foreach ($courses as $course) {
    // រាល់ជុំ Loop បាញ់ SQL ថ្មី 1 ដង => សរុប 1 + 50 = 51 Queries!
    echo $course->instructor->name;
}`
            },
            {
              label: '✅ Eager Loading (បាញ់ SQL តែ 2 ដងគត់!)',
              lang: 'php',
              code: `$courses = Course::published()
    ->with(['instructor:id,name']) // ជ្រើសតែ id & name (ត្រូវតែមាន id!)
    ->withCount('lessons')         // បន្ថែម $course->lessons_count ដោយគ្មាន N+1
    ->take(50)
    ->get();

foreach ($courses as $course) {
    echo "{$course->title} — {$course->instructor->name} ({$course->lessons_count} មេរៀន)";
}`
            },
            {
              label: 'SQL ពិតប្រាកដដែល Eager Loading បង្កើត',
              lang: 'sql',
              code: `-- Query ទី 1: ទាញ Courses ទាំង 50 + រាប់ចំនួន lessons
SELECT courses.*,
  (SELECT COUNT(*) FROM lessons WHERE courses.id = lessons.course_id) AS lessons_count
FROM courses
WHERE is_published = 1
LIMIT 50;

-- Query ទី 2: ទាញ Instructors ទាំងអស់ក្នុង Query តែមួយដោយប្រើ WHERE id IN (...)
SELECT id, name
FROM users
WHERE id IN (1, 2, 5, 8);`
            }
          ],
          callout: {
            type: 'danger',
            title: 'កំហុសញឹកញាប់ពេលជ្រើស Columns ក្នុង with()!',
            body: 'ពេលសរសេរ <code>with(\'instructor:id,name\')</code> ត្រូវតែបញ្ចូល <code>id</code> ជានិច្ច (ឬ <code>course_id</code> សម្រាប់ <code>hasMany</code>) បើមិនដូច្នោះទេ Eloquent មិនអាចផ្គូផ្គងទំនាក់ទំនងបានទេ ហើយត្រឡប់ <code>null</code>! ហើយគួរដាក់ <code>Model::shouldBeStrict(! app()->isProduction())</code> ក្នុង <code>AppServiceProvider</code> ដើម្បីឱ្យ Laravel ព្រមានភ្លាមពេលអ្នកភ្លេច <code>with()</code>។'
          }
        }
      ],
      practice: {
        prompt: 'សរសេរ Eloquent Query ទាញយក 10 វគ្គសិក្សាថ្មីបំផុត ដោយភ្ជាប់ឈ្មោះគ្រូបង្រៀន, ចំនួនសិស្សដែលចុះឈ្មោះ (<code>students_count</code>) និងមេរៀន ៣ ដំបូង (គ្មាន N+1)។',
        steps: [
          'ប្រើ <code>Course::published()</code> ជាមួយ <code>with([\'instructor:id,name\', \'lessons\' => ...])</code>។',
          'ប្រើ <code>withCount(\'students\')</code> និង <code>latest()->take(10)->get()</code>។'
        ],
        solution: {
          code: {
            filename: 'Query Solution',
            lang: 'php',
            code: `$courses = Course::published()
    ->with([
        'instructor:id,name',
        'lessons' => fn ($q) => $q->select('id', 'course_id', 'title')->orderBy('sort_order'),
    ])
    ->withCount('students')
    ->latest('published_at')
    ->take(10)
    ->get();`
          }
        }
      },
      quiz: [
        {
          question: 'បើអ្នកមាន 100 Courses ហើយប្រើ Course::with("instructor")->get() តើ Eloquent បាញ់ SQL Query ប៉ុន្មានដង?',
          options: ['101 ដង', '100 ដង', '2 ដង', '1 ដង'],
          answer: 2,
          explanation: 'Eager Loading បាញ់ SQL តែ 2 ដងគត់៖ Query ទី 1 ទាញ Courses និង Query ទី 2 ទាញ Users ទាំងអស់ដោយប្រើ WHERE id IN (...)។'
        },
        {
          question: 'តើ Pivot Method ណាមួយល្អបំផុតសម្រាប់ Update Tags Checkbox របស់អត្ថបទ (បន្ថែម Tag ថ្មី និងលុប Tag ដែលបានដោះធីក)?',
          options: ['attach()', 'detach()', 'sync()', 'push()'],
          answer: 2,
          explanation: 'sync($tagIds) នឹងធានាថា Pivot Table រក្សាទុកតែ IDs ដែលមានក្នុង $tagIds ដោយបន្ថែមអាថ្មី និងលុបអាចាស់ដែលលែងជ្រើសដោយស្វ័យប្រវត្តិ!'
        }
      ]
    },

    /* ======================================================================
       LESSON 12: Forms, Validation, Form Requests & File Uploads
       ====================================================================== */
    {
      id: '12-validation-uploads',
      partId: 'part2',
      number: 12,
      level: 'intermediate',
      levelLabel: 'Intermediate',
      duration: '25 នាទី',
      shortTitle: 'Forms, Validation & Uploads',
      title: 'Forms, Form Request Validation និង File Uploads ដោយសុវត្ថិភាព',
      summary: 'រៀនលំហូរ Form ក្នុង MVC (@csrf, @method, old(), @error), បង្កើត FormRequest Class, ប្រើ Rule::unique()->ignore() ពេល Update និង Upload រូបភាពតាម Storage Facade។',
      intro:
        'ច្បាប់សុវត្ថិភាពលេខ ១ នៃ Web Development គឺ <strong>"កុំជឿទុកចិត្តទិន្នន័យដែលមកពី User ឡើយ (Never Trust User Input)!"</strong> ទោះ Frontend មាន HTML <code>required</code> ក៏ User អាចបើក Inspect Element លុបវាចោលបានដែរ។ ដូច្នេះ Backend Validation ក្នុង Laravel គឺចាំបាច់ ១០០%។',
      keywords: ['Validation', 'FormRequest', 'CSRF', 'Method Spoofing', 'old()', '@error', 'Rule::unique', 'Storage', 'File Upload'],
      objectives: [
        'យល់ពីលំហូរ HTML Form ក្នុង Laravel (<code>@csrf</code>, <code>@method(\'PUT\')</code>, <code>old()</code>, <code>@error</code>)',
        'ញែក Validation Logic ចេញពី Controller ទៅកាន់ <code>FormRequest</code> Class ជាមួយសារកំហុសជាភាសាខ្មែរ',
        'ដោះស្រាយករណី <code>unique</code> Validation ពេល Update ដោយប្រើ <code>Rule::unique()->ignore()</code>',
        'Upload និងលុបឯកសារ/រូបភាពដោយសុវត្ថិភាពប្រើ <code>Storage::disk(\'public\')</code>'
      ],
      sections: [
        {
          heading: '១. ការបង្កើត Form Request & Unique Validation ពេល Update',
          html: `
            <p>បញ្ហាដែលសិស្សឧស្សាហ៍ជួបពេលធ្វើ Edit Form៖ ពេលកំណត់ <code>'slug' => 'unique:courses,slug'</code> ហើយ User ចុច Save ដោយមិនប្តូរ Slug ប្រព័ន្ធបែរជាបោះ Error ថា <em>"Slug នេះមានរួចហើយ"</em>! ដំណោះស្រាយគឺប្រើ <code>Rule::unique('courses', 'slug')->ignore($this->route('course'))</code>។</p>
          `,
          codeTabs: [
            {
              label: 'StoreCourseRequest.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Requests;

use Illuminate\\Foundation\\Http\\FormRequest;
use Illuminate\\Validation\\Rule;

class StoreCourseRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        // ចាប់យក Course បច្ចុប្បន្នបើជា Route Update (null បើជា Create)
        $course = $this->route('course');

        return [
            'title'       => ['required', 'string', 'min:5', 'max:180'],
            'slug'        => [
                'nullable', 'string', 'max:190',
                Rule::unique('courses', 'slug')->ignore($course?->id),
            ],
            'description' => ['required', 'string', 'min:20'],
            'level'       => ['required', Rule::in(['beginner', 'intermediate', 'advanced'])],
            'price'       => ['required', 'numeric', 'min:0', 'max:999'],
            'thumbnail'   => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'], // 2MB
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'សូមបញ្ចូលចំណងជើងវគ្គសិក្សា។',
            'title.min'      => 'ចំណងជើងត្រូវមានយ៉ាងតិច ៥ តួអក្សរ។',
            'price.min'      => 'តម្លៃមិនអាចតិចជាង 0 បានទេ។',
            'thumbnail.image'=> 'ឯកសារត្រូវតែជារូបភាព (JPG, PNG, WEBP)។',
            'thumbnail.max'  => 'ទំហំរូបភាពត្រូវតែតូចជាង 2MB។',
        ];
    }
}`
            },
            {
              label: 'File Upload & លុបរូបចាស់ពេល Update',
              lang: 'php',
              code: `use App\\Http\\Requests\\StoreCourseRequest;
use App\\Models\\Course;
use Illuminate\\Support\\Facades\\Storage;

public function update(StoreCourseRequest $request, Course $course)
{
    $data = $request->validated();

    if ($request->hasFile('thumbnail')) {
        // 1. លុបរូបភាពចាស់ចេញពី Disk កុំឱ្យស៊ីទំហំ Server
        if ($course->thumbnail) {
            Storage::disk('public')->delete($course->thumbnail);
        }

        // 2. រក្សាទុករូបថ្មីក្នុង storage/app/public/thumbnails/ (បង្កើតឈ្មោះ Random សុវត្ថិភាព)
        $data['thumbnail'] = $request->file('thumbnail')->store('thumbnails', 'public');
    }

    $course->update([
        'title'       => $data['title'],
        'description' => $data['description'],
        'level'       => $data['level'],
        'price_cents' => (int) round($data['price'] * 100),
        'thumbnail'   => $data['thumbnail'] ?? $course->thumbnail,
    ]);

    return to_route('courses.show', $course)->with('success', 'កែសម្រួលជោគជ័យ!');
}`
            },
            {
              label: 'HTML Form (Edit + Method Spoofing)',
              lang: 'blade',
              code: `{{-- HTML Form គាំទ្រតែ GET & POST ប៉ុណ្ណោះ => ត្រូវដាក់ @method('PUT') --}}
{{-- ត្រូវតែមាន enctype="multipart/form-data" ពេល Upload រូបភាព! --}}
<form method="POST" action="{{ route('courses.update', $course) }}" enctype="multipart/form-data">
    @csrf
    @method('PUT')

    <label for="title">ចំណងជើង</label>
    <input id="title" name="title" value="{{ old('title', $course->title) }}" />
    @error('title')
        <p class="error">{{ $message }}</p>
    @enderror

    <label for="thumbnail">រូបភាពតំណាង</label>
    @if ($course->thumbnail)
        <img src="{{ Storage::url($course->thumbnail) }}" alt="{{ $course->title }}" width="160" />
    @endif
    <input id="thumbnail" name="thumbnail" type="file" accept="image/*" />
    @error('thumbnail')
        <p class="error">{{ $message }}</p>
    @enderror

    <button type="submit">រក្សាទុកការកែប្រែ</button>
</form>`
            }
          ],
          callout: {
            type: 'warn',
            title: 'កុំភ្លេច Command មួយបន្ទាត់នេះដើម្បីឱ្យរូបភាពបង្ហាញលើ Browser!',
            body: 'ត្រូវ Run <code>php artisan storage:link</code> ម្តងក្នុងគម្រោងរបស់អ្នក ដើម្បីបង្កើត Symbolic Link ពី <code>public/storage</code> ទៅ <code>storage/app/public</code>។ បើមិន Run ទេ <code>Storage::url($path)</code> នឹងបង្ហាញរូបបែក (404)!'
          }
        }
      ],
      practice: {
        prompt: 'បង្កើត Custom Validation Rule ឈ្មោះ <code>NoProfanity</code> (ប្រើ <code>php artisan make:rule NoProfanity</code>) ដើម្បីហាមមិនឱ្យបញ្ចូលពាក្យ "spam" ឬ "scam" ក្នុងចំណងជើងវគ្គសិក្សា។',
        steps: [
          'ពិនិត្យ <code>str_contains(strtolower($value), $word)</code> ក្នុង Method <code>validate(string $attribute, mixed $value, Closure $fail)</code>។',
          'បើរកឃើញពាក្យហាមឃាត់ ហៅ <code>$fail(\'ចំណងជើងមានពាក្យមិនសមរម្យ។\')</code>។'
        ],
        solution: {
          code: {
            filename: 'app/Rules/NoProfanity.php',
            lang: 'php',
            code: `<?php

namespace App\\Rules;

use Closure;
use Illuminate\\Contracts\\Validation\\ValidationRule;

class NoProfanity implements ValidationRule
{
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        $blocked = ['spam', 'scam', 'casino'];
        $lower = strtolower((string) $value);

        foreach ($blocked as $word) {
            if (str_contains($lower, $word)) {
                $fail('ខ្លឹមសារនេះមានពាក្យដែលត្រូវបានហាមឃាត់។');
                return;
            }
        }
    }
}`
          }
        }
      },
      quiz: [
        {
          question: 'ហេតុអ្វីយើងត្រូវដាក់ <code>@csrf</code> នៅខាងក្នុង HTML <code>&lt;form method="POST"&gt;</code> ក្នុង Laravel MVC?',
          options: [
            'ដើម្បី Encrypt Password របស់ User',
            'ដើម្បីការពារការវាយប្រហារ Cross-Site Request Forgery (បើមិនដាក់ Laravel នឹងបោះ Error 419 Page Expired)',
            'ដើម្បីឱ្យ Form Upload រូបភាពបាន',
            'ដើម្បី Cache Form ក្នុង Browser'
          ],
          answer: 1,
          explanation: 'Laravel ការពាររាល់ POST/PUT/PATCH/DELETE Web Requests ជាមួយ CSRF Token។ បើគ្មាន @csrf ប្រព័ន្ធនឹងបដិសេធដោយ Error 419 Page Expired។'
        },
        {
          question: 'បើ Form Upload រូបភាពបរាជ័យ ហើយ $request->hasFile("thumbnail") តែងត្រឡប់ false តើអ្នកភ្លេចដាក់អ្វីលើ &lt;form&gt;?',
          options: [
            'method="PUT"',
            'enctype="multipart/form-data"',
            'accept="image/*"',
            'autocomplete="off"'
          ],
          answer: 1,
          explanation: 'HTML Form ត្រូវតែមាន enctype="multipart/form-data" ទើប Browser បញ្ជូន Binary File ទៅ Server បាន!'
        }
      ]
    },

    /* ======================================================================
       LESSON 13: Authentication, Session Security, Gates & Policies
       ====================================================================== */
    {
      id: '13-auth-policies',
      partId: 'part2',
      number: 13,
      level: 'intermediate',
      levelLabel: 'Intermediate',
      duration: '25 នាទី',
      shortTitle: 'Auth, Gates & Policies',
      title: 'Authentication (Login/Register), Session Security, Gates និង Policies',
      summary: 'យល់ច្បាស់ពីភាពខុសគ្នារវាង Authentication vs Authorization, ការបង្កើត Login/Register ដោយសុវត្ថិភាព (Auth::attempt, session regenerate) និងការការពារសិទ្ធិដោយ Gates & Policies។',
      intro:
        'ស្ទើរតែគ្រប់កម្មវិធី Web ទាំងអស់ត្រូវការប្រព័ន្ធគណនីអ្នកប្រើប្រាស់។ មេរៀននេះបង្រៀនអ្នកពីដំណើរការពិតប្រាកដនៅពីក្រោយ <strong>Login/Logout</strong> (មិនមែនគ្រាន់តែដំឡើង Package ដោយមិនយល់ទេ) និងការការពារសិទ្ធិប្រើប្រាស់តាមរយៈ <strong>Gates &amp; Policies</strong>។',
      keywords: ['Authentication', 'Authorization', 'Auth::attempt', 'Hash::make', 'Session Fixation', 'Gate', 'Policy', 'IDOR', '@can'],
      objectives: [
        'បែងចែកដាច់រវាង <strong>Authentication</strong> (ផ្ទៀងផ្ទាត់អត្តសញ្ញាណ) និង <strong>Authorization</strong> (ផ្ទៀងផ្ទាត់សិទ្ធិ)',
        'បង្កើត Login, Register និង Logout ដោយការពារ <strong>Session Fixation Attack</strong> (<code>session()->regenerate()</code>)',
        'បង្កើត <code>CoursePolicy</code> ដើម្បីការពារបញ្ហា <strong>IDOR</strong> (មិនឱ្យ User A លុបទិន្នន័យ User B)'
      ],
      sections: [
        {
          heading: '១. ការសរសេរ Login & Logout តាមស្តង់ដារសុវត្ថិភាព',
          html: `
            <p>អ្នកអាចដំឡើង <code>Laravel Breeze</code> ដើម្បីបាន Login UI ស្រាប់ក្នុង ១ នាទី ប៉ុន្តែក្នុងនាមជា Backend Developer អ្នកត្រូវតែយល់កូដខាងក្រោមនេះយ៉ាងច្បាស់៖</p>
          `,
          codeBlocks: [
            {
              filename: 'app/Http/Controllers/Auth/LoginController.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Controllers\\Auth;

use App\\Http\\Controllers\\Controller;
use Illuminate\\Http\\RedirectResponse;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Auth;

class LoginController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email'    => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        // Auth::attempt() ពិនិត្យ email + Hash::check(password) ដោយស្វ័យប្រវត្តិ
        if (Auth::attempt($credentials, $request->boolean('remember'))) {
            // សំខាន់ខ្លាំង! បង្កើត Session ID ថ្មីដើម្បីការពារ Session Fixation Attack
            $request->session()->regenerate();

            // intended(): បញ្ជូនទៅទំព័រដែល User ចង់ចូលមុនពេលត្រូវរុញមក Login
            return redirect()->intended(route('courses.index'));
        }

        // កុំប្រាប់ថា "Email មិនមាន" ឬ "Password ខុស" ដាច់ពីគ្នា (ការពារ User Enumeration!)
        return back()
            ->withErrors(['email' => 'អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវទេ។'])
            ->onlyInput('email');
    }

    public function destroy(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();      // លុប Session ចាស់ចោលទាំងស្រុង
        $request->session()->regenerateToken(); // ប្តូរ CSRF Token ថ្មី

        return to_route('home');
    }
}`
            }
          ],
          walkthrough: [
            '<code>$request->session()->regenerate()</code> ជាជំហានសុវត្ថិភាពសំខាន់បំផុត៖ វាប្តូរ Session ID ថ្មីក្រោយ Login ជោគជ័យ ដើម្បីការពារ Hacker ដែលព្យាយាមប្រើ Session ID ចាស់។',
            '<code>onlyInput(\'email\')</code> រក្សាទុកតែ Email ក្នុង Input វិញ — <strong>ហាម</strong>បញ្ជូន Password ចាស់ត្រឡប់ទៅ HTML Form វិញឡើយ!'
          ]
        },
        {
          heading: '២. ការការពារសិទ្ធិប្រើប្រាស់ជាមួយ Policies (ការពារ IDOR)',
          analogy: {
            title: 'ឧទាហរណ៍ប្រៀបធៀប៖ កាតចូលសណ្ឋាគារ',
            body: '<strong>Authentication</strong> ផ្ទៀងផ្ទាត់ថាអ្នកជាភ្ញៀវរបស់សណ្ឋាគារ (បាន Login)។ ប៉ុន្តែ <strong>Authorization (Policy)</strong> ផ្ទៀងផ្ទាត់ថាកាតរបស់អ្នកបើកបានតែ <em>បន្ទប់លេខ ៣០២ របស់អ្នកផ្ទាល់</em> មិនអាចបើកបន្ទប់អ្នកដទៃបានទេ! លើកលែងតែអ្នកគ្រប់គ្រងសណ្ឋាគារ (Admin តាម <code>before()</code>)។'
          },
          codeTabs: [
            {
              label: 'app/Policies/CoursePolicy.php',
              lang: 'php',
              code: `<?php

namespace App\\Policies;

use App\\Models\\Course;
use App\\Models\\User;

class CoursePolicy
{
    // រត់មុនគ្រប់ Methods ខាងក្រោម៖ បើជា Admin ឱ្យសិទ្ធិទាំងអស់ភ្លាម!
    public function before(User $user, string $ability): ?bool
    {
        return $user->role === 'admin' ? true : null;
    }

    public function update(User $user, Course $course): bool
    {
        return $user->id === $course->instructor_id;
    }

    public function delete(User $user, Course $course): bool
    {
        return $user->id === $course->instructor_id;
    }
}`
            },
            {
              label: 'ប្រើក្នុង Controller & Blade',
              lang: 'php',
              code: `// 1. ក្នុង Controller (បោះ 403 Forbidden ភ្លាមបើគ្មានសិទ្ធិ)
use Illuminate\\Support\\Facades\\Gate;

public function destroy(Course $course)
{
    Gate::authorize('delete', $course);
    $course->delete();

    return to_route('courses.index')->with('success', 'លុបជោគជ័យ!');
}

// 2. ឬដាក់លើ Route ផ្ទាល់
Route::delete('/courses/{course}', [CourseController::class, 'destroy'])
    ->middleware(['auth', 'can:delete,course']);`
            },
            {
              label: 'ក្នុង Blade View (@can)',
              lang: 'blade',
              code: `@can('update', $course)
    <a href="{{ route('courses.edit', $course) }}" class="btn">កែសម្រួល</a>
@endcan

@can('delete', $course)
    <form method="POST" action="{{ route('courses.destroy', $course) }}">
        @csrf
        @method('DELETE')
        <button type="submit" class="btn-danger">លុបវគ្គសិក្សា</button>
    </form>
@endcan`
            }
          ]
        }
      ],
      practice: {
        prompt: 'បន្ថែម <code>Gate::define(\'access-admin-panel\', ...)</code> ក្នុង <code>AppServiceProvider::boot()</code> ដើម្បីអនុញ្ញាតឱ្យតែ Admin ចូល <code>/admin</code>។',
        steps: [
          'ប្រើ <code>Gate::define(\'access-admin-panel\', fn (User $user) => $user->role === \'admin\');</code>។',
          'ប្រើ <code>->middleware([\'auth\', \'can:access-admin-panel\'])</code> លើ Admin Route Group។'
        ],
        solution: {
          code: {
            filename: 'app/Providers/AppServiceProvider.php',
            lang: 'php',
            code: `use App\\Models\\User;
use Illuminate\\Support\\Facades\\Gate;

public function boot(): void
{
    Gate::define('access-admin-panel', function (User $user): bool {
        return $user->role === 'admin';
    });
}`
          }
        }
      },
      quiz: [
        {
          question: 'ហេតុអ្វីយើងត្រូវហៅ $request->session()->regenerate() ភ្លាមៗបន្ទាប់ពី Auth::attempt() ជោគជ័យ?',
          options: [
            'ដើម្បីសម្អាត Database',
            'ដើម្បីបង្កើត Session ID ថ្មី ការពារ Session Fixation Attack',
            'ដើម្បី Logout User ផ្សេងទៀត',
            'ដើម្បីបង្កើនល្បឿន Blade'
          ],
          answer: 1,
          explanation: 'Session Fixation គឺពេល Hacker បង្ខំឱ្យជនរងគ្រោះប្រើ Session ID ដែលគាត់ដឹងមុន។ ការហៅ regenerate() ប្តូរ Session ID ថ្មីភ្លាមៗធ្វើឱ្យ Session ចាស់គ្មានប្រយោជន៍!'
        }
      ]
    },

    /* ======================================================================
       LESSON 14: Capstone MVC Project — Mini LMS
       ====================================================================== */
    {
      id: '14-mvc-project',
      partId: 'part2',
      number: 14,
      level: 'intermediate',
      levelLabel: 'MVC Capstone Project',
      duration: '35 នាទី',
      shortTitle: 'គម្រោងជាក់ស្តែង MVC (Mini LMS)',
      title: 'គម្រោងជាក់ស្តែង MVC: ប្រព័ន្ធគ្រប់គ្រងវគ្គសិក្សា Mini LMS ពេញលេញ',
      summary: 'ភ្ជាប់ចំណេះដឹងផ្នែកទី ២ ទាំងអស់ជាគម្រោង MVC ពេញលេញ៖ Routes, Search/Filter + Pagination, Upload រូបភាព, Policy, Controller និង Blade Views ទាំងអស់។',
      intro:
        'ដល់ពេលអនុវត្តផ្ទាល់ហើយ! ក្នុងគម្រោងបញ្ចប់ផ្នែកទី ២ នេះ យើងនឹងសាងសង់ <strong>Mini LMS (Learning Management System)</strong> ពេញលេញដែលអ្នកអាច Run លើម៉ាស៊ីនផ្ទាល់បាន៖ មើលបញ្ជីវគ្គសិក្សា, ស្វែងរកតាមពាក្យគន្លឹះ &amp; Filter តាម Level, បង្កើត/កែ/លុបវគ្គសិក្សា ព្រមទាំង Upload Thumbnail និងការពារសិទ្ធិដោយ Policy។',
      keywords: ['MVC Project', 'Mini LMS', 'Search Filter', 'withQueryString', 'CRUD', 'Blade Views', 'Capstone'],
      objectives: [
        'សាងសង់ Feature MVC ពេញលេញពី Routes → FormRequest → Policy → Controller → Blade Views',
        'ប្រើប្រាស់ <code>withQueryString()</code> លើ Pagination ដើម្បីរក្សា <code>?search=...&amp;level=...</code>',
        'បង្ហាញការតភ្ជាប់ទំនាក់ទំនងគ្រប់ឯកសារក្នុងគម្រោង Laravel ពិតប្រាកដ'
      ],
      sections: [
        {
          heading: '១. ជំហានចាប់ផ្តើមបង្កើតឯកសារទាំងអស់ក្នុង Terminal',
          codeBlocks: [
            {
              filename: 'Terminal — Scaffolding Mini LMS',
              lang: 'bash',
              code: `php artisan make:model Course -mf
php artisan make:model Lesson -mf
php artisan make:controller CourseController --resource --model=Course
php artisan make:request StoreCourseRequest
php artisan make:policy CoursePolicy --model=Course
php artisan storage:link
php artisan migrate:fresh --seed`
            }
          ]
        },
        {
          heading: '២. កូដពេញលេញនៃ Mini LMS (Routes, Controller និង Blade Views)',
          html: `
            <p>សូមចុចប្តូរ Tabs ខាងក្រោមដើម្បីពិនិត្យមើលឯកសារស្នូលទាំង ៤ នៃគម្រោង MVC របស់យើង៖</p>
          `,
          codeTabs: [
            {
              label: 'routes/web.php',
              lang: 'php',
              code: `<?php

use App\\Http\\Controllers\\CourseController;
use Illuminate\\Support\\Facades\\Route;

Route::get('/', [CourseController::class, 'index'])->name('home');

// ផ្លូវសាធារណៈ (មិនបាច់ Login ក៏មើលបាន)
Route::get('/courses', [CourseController::class, 'index'])->name('courses.index');
Route::get('/courses/{course:slug}', [CourseController::class, 'show'])->name('courses.show');

// ផ្លូវត្រូវការ Login (គ្រប់គ្រងដោយ Instructor / Admin)
Route::middleware('auth')->group(function () {
    Route::get('/studio/courses/create', [CourseController::class, 'create'])->name('courses.create');
    Route::post('/studio/courses', [CourseController::class, 'store'])->name('courses.store');
    Route::get('/studio/courses/{course}/edit', [CourseController::class, 'edit'])->name('courses.edit');
    Route::put('/studio/courses/{course}', [CourseController::class, 'update'])->name('courses.update');
    Route::delete('/studio/courses/{course}', [CourseController::class, 'destroy'])->name('courses.destroy');
});`
            },
            {
              label: 'CourseController.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Controllers;

use App\\Http\\Requests\\StoreCourseRequest;
use App\\Models\\Course;
use Illuminate\\Http\\RedirectResponse;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Gate;
use Illuminate\\Support\\Facades\\Storage;
use Illuminate\\Support\\Str;
use Illuminate\\View\\View;

class CourseController extends Controller
{
    public function index(Request $request): View
    {
        $courses = Course::query()
            ->published()
            ->with('instructor:id,name')
            ->withCount('lessons')
            ->search($request->query('search'))
            ->level($request->query('level'))
            ->latest('published_at')
            ->paginate(9)
            ->withQueryString(); // រក្សា ?search=...&level=... ពេលប្តូរទំព័រ

        return view('courses.index', compact('courses'));
    }

    public function show(Course $course): View
    {
        $course->load(['instructor:id,name', 'lessons']);

        return view('courses.show', compact('course'));
    }

    public function create(): View
    {
        return view('courses.create');
    }

    public function store(StoreCourseRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $thumb = $request->hasFile('thumbnail')
            ? $request->file('thumbnail')->store('thumbnails', 'public')
            : null;

        $course = $request->user()->courses()->create([
            'title'        => $data['title'],
            'slug'         => Str::slug($data['title']) . '-' . Str::lower(Str::random(4)),
            'description'  => $data['description'],
            'level'        => $data['level'],
            'price_cents'  => (int) round($data['price'] * 100),
            'thumbnail'    => $thumb,
            'is_published' => true,
            'published_at' => now(),
        ]);

        return to_route('courses.show', $course)
            ->with('success', 'បានបង្កើតវគ្គសិក្សាថ្មីដោយជោគជ័យ!');
    }

    public function edit(Course $course): View
    {
        Gate::authorize('update', $course);

        return view('courses.edit', compact('course'));
    }

    public function update(StoreCourseRequest $request, Course $course): RedirectResponse
    {
        Gate::authorize('update', $course);
        $data = $request->validated();

        if ($request->hasFile('thumbnail')) {
            if ($course->thumbnail) {
                Storage::disk('public')->delete($course->thumbnail);
            }
            $course->thumbnail = $request->file('thumbnail')->store('thumbnails', 'public');
        }

        $course->update([
            'title'       => $data['title'],
            'description' => $data['description'],
            'level'       => $data['level'],
            'price_cents' => (int) round($data['price'] * 100),
            'thumbnail'   => $course->thumbnail,
        ]);

        return to_route('courses.show', $course)
            ->with('success', 'បានធ្វើបច្ចុប្បន្នភាពវគ្គសិក្សាហើយ!');
    }

    public function destroy(Course $course): RedirectResponse
    {
        Gate::authorize('delete', $course);
        $course->delete();

        return to_route('courses.index')
            ->with('success', 'បានលុបវគ្គសិក្សារួចរាល់។');
    }
}`
            },
            {
              label: 'courses/index.blade.php',
              lang: 'blade',
              code: `<x-layout title="វគ្គសិក្សាទាំងអស់">
    @if (session('success'))
        <x-alert type="success" :message="session('success')" />
    @endif

    {{-- Form ស្វែងរក និង Filter (ប្រើ GET ដើម្បីអាច Share URL បាន) --}}
    <form method="GET" action="{{ route('courses.index') }}" class="filter-bar">
        <input name="search" value="{{ request('search') }}" placeholder="ស្វែងរកវគ្គសិក្សា..." />

        <select name="level">
            <option value="">គ្រប់កម្រិត</option>
            <option value="beginner" @selected(request('level') === 'beginner')>Beginner</option>
            <option value="intermediate" @selected(request('level') === 'intermediate')>Intermediate</option>
            <option value="advanced" @selected(request('level') === 'advanced')>Advanced</option>
        </select>

        <button type="submit">ស្វែងរក</button>
    </form>

    <div class="course-grid">
        @forelse ($courses as $course)
            <article class="course-card">
                <x-badge :level="$course->level" />
                <h3><a href="{{ route('courses.show', $course) }}">{{ $course->title }}</a></h3>
                <p>ដោយ {{ $course->instructor->name }} · {{ $course->lessons_count }} មេរៀន</p>
                <strong>{{ $course->formatted_price }}</strong>
            </article>
        @empty
            <p>រកមិនឃើញវគ្គសិក្សាទេ។</p>
        @endforelse
    </div>

    {{ $courses->links() }}
</x-layout>`
            },
            {
              label: 'courses/create.blade.php',
              lang: 'blade',
              code: `<x-layout title="បង្កើតវគ្គសិក្សាថ្មី">
    <h1>បង្កើតវគ្គសិក្សាថ្មី</h1>

    <form method="POST" action="{{ route('courses.store') }}" enctype="multipart/form-data">
        @csrf

        <label for="title">ចំណងជើង</label>
        <input id="title" name="title" value="{{ old('title') }}" required />
        @error('title') <p class="error">{{ $message }}</p> @enderror

        <label for="level">កម្រិតសិក្សា</label>
        <select id="level" name="level">
            @foreach (['beginner' => 'Beginner', 'intermediate' => 'Intermediate', 'advanced' => 'Advanced'] as $k => $v)
                <option value="{{ $k }}" @selected(old('level') === $k)>{{ $v }}</option>
            @endforeach
        </select>

        <label for="price">តម្លៃ (USD)</label>
        <input id="price" name="price" type="number" step="0.01" value="{{ old('price', 0) }}" required />
        @error('price') <p class="error">{{ $message }}</p> @enderror

        <label for="thumbnail">រូបភាព Thumbnail</label>
        <input id="thumbnail" name="thumbnail" type="file" accept="image/*" />
        @error('thumbnail') <p class="error">{{ $message }}</p> @enderror

        <label for="description">ការពិពណ៌នា</label>
        <textarea id="description" name="description" rows="5" required>{{ old('description') }}</textarea>
        @error('description') <p class="error">{{ $message }}</p> @enderror

        <button type="submit">បង្កើតវគ្គសិក្សា</button>
    </form>
</x-layout>`
            }
          ]
        }
      ],
      practice: {
        prompt: 'ពង្រីក Mini LMS របស់អ្នកដោយបន្ថែមប៊ូតុង <strong>"ចុះឈ្មោះរៀន (Enroll Now)"</strong> នៅលើទំព័រ <code>courses/show.blade.php</code>!',
        steps: [
          'បង្កើត Invokable Controller ឈ្មោះ <code>EnrollCourseController</code>។',
          'ប្រើ <code>$course->students()->syncWithoutDetaching([$request->user()->id])</code> ដើម្បីចុះឈ្មោះសិស្សដោយមិនស្ទួន។',
          'Redirect ត្រឡប់មក <code>courses.show</code> ជាមួយសារ "ចុះឈ្មោះចូលរៀនដោយជោគជ័យ!"។'
        ],
        solution: {
          code: {
            filename: 'app/Http/Controllers/EnrollCourseController.php',
            lang: 'php',
            code: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Course;
use Illuminate\\Http\\RedirectResponse;
use Illuminate\\Http\\Request;

class EnrollCourseController extends Controller
{
    public function __invoke(Request $request, Course $course): RedirectResponse
    {
        $course->students()->syncWithoutDetaching([
            $request->user()->id => ['progress_percent' => 0],
        ]);

        return to_route('courses.show', $course)
            ->with('success', 'អ្នកបានចុះឈ្មោះចូលរៀនវគ្គនេះដោយជោគជ័យ!');
    }
}`
          }
        }
      },
      quiz: [
        {
          question: 'តើ Method ->withQueryString() លើ paginate(9) មានប្រយោជន៍អ្វី?',
          options: [
            'បង្កើនល្បឿន SQL Query',
            'រក្សាទុក Parameters ដូចជា ?search=laravel&level=beginner នៅពេល User ចុចប្តូរទៅទំព័រ ២ ឬ ៣',
            'បំប្លែងលទ្ធផលទៅជា JSON',
            'ការពារ SQL Injection'
          ],
          answer: 1,
          explanation: 'បើគ្មាន withQueryString() ពេល User កំពុង Filter ពាក្យ "laravel" ហើយចុចទំព័រ ២ URL នឹងបាត់ ?search=laravel ធ្វើឱ្យលទ្ធផល Reset ទៅបង្ហាញទាំងអស់វិញ!'
        }
      ]
    }
  );
})();
