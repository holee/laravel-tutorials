(function () {
  'use strict';

  window.LARAVEL_COURSE.parts.push({
    id: 'part2',
    badge: 'ផ្នែកទី ២ · PART 2 — MVC WEB DEVELOPMENT',
    shortTitle: '២. MVC Web',
    title: 'ការអភិវឌ្ឍន៍ Web តាមបែប MVC (Full-Stack MVC)',
    description:
      'បង្កើតកម្មវិធី Web ពេញលេញដោយប្រើ Controllers, Blade Components, Database Migrations, Eloquent ORM, Validation, Policies និងគម្រោង MVC ជាក់ស្តែង។'
  });

  window.LARAVEL_COURSE.lessons.push(
    /* ======================================================================
       LESSON 05: Controllers & MVC Workflow
       ====================================================================== */
    {
      id: '05-controllers-mvc',
      partId: 'part2',
      number: 5,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '18 នាទី',
      shortTitle: 'Controllers & MVC Pattern',
      title: 'ស្ថាបត្យកម្ម MVC, Resource Controllers និង Responses',
      summary: 'យល់ច្បាស់ពីតួនាទី Model-View-Controller, ការបង្កើត Resource Controller ទាំង ៧ Actions, Invokable Controller និង Flash Messages។',
      intro:
        '<strong>MVC (Model–View–Controller)</strong> គឺជា Architectural Pattern ស្នូលសម្រាប់បំបែកទិន្នន័យ (Model), ផ្ទៃបង្ហាញ (View) និង Logic បញ្ជា (Controller) ដាច់ពីគ្នា ដើម្បីឱ្យ Code ងាយអាន និងងាយពង្រីក។',
      keywords: ['MVC', 'Controller', 'Resource Controller', 'Invokable', 'Redirect', 'Flash Message', 'CRUD'],
      objectives: [
        'យល់ដឹងពីលំហូរទិន្នន័យរវាង <code>Route</code> → <code>Controller</code> → <code>Model</code> → <code>Blade View</code>',
        'ប្រើប្រាស់ <code>Resource Controller</code> ទាំង ៧ Methods សម្រាប់ CRUD ពេញលេញ',
        'ស្គាល់ពេលណាគួរប្រើ <code>Single Action (Invokable) Controller</code> និង <code>Session Flash Messages</code>'
      ],
      sections: [
        {
          heading: '១. លំហូរការងារនៃ MVC ក្នុង Laravel',
          html: `
            <p>ស្រមៃថាអ្នកប្រើប្រាស់បើកទំព័រ <code>/posts</code> ដើម្បីមើលបញ្ជីអត្ថបទ៖</p>
            <ul>
              <li><strong>Model (<code>app/Models/Post.php</code>):</strong> ទំនាក់ទំនងជាមួយ Table <code>posts</code> ក្នុង Database និងកំណត់ Relationships។</li>
              <li><strong>Controller (<code>app/Http/Controllers/PostController.php</code>):</strong> ទទួល HTTP Request, ពិនិត្យសិទ្ធិ/Validation, សុំទិន្នន័យពី Model រួចបញ្ជូនទៅ View។</li>
              <li><strong>View (<code>resources/views/posts/index.blade.php</code>):</strong> បង្ហាញ HTML ស្អាតៗទៅកាន់ Browser របស់ User។</li>
            </ul>
          `,
          diagram: {
            caption: 'MVC Request–Response Flow ក្នុង Laravel',
            steps: [
              { title: 'Browser', sub: 'GET /posts' },
              { title: 'Route', sub: 'routes/web.php' },
              { title: 'Controller', sub: 'PostController@index', accent: true },
              { title: 'Model & DB', sub: 'Post::latest()->get()' },
              { title: 'Blade View', sub: 'HTML Response', accent: true }
            ]
          }
        },
        {
          heading: '២. Resource Controller ទាំង ៧ Actions (RESTful Web CRUD)',
          html: `
            <p>ជំនួសឱ្យការសរសេរ Route ៧ បន្ទាត់ដាច់ដោយឡែក ពាក្យបញ្ជា <code>Route::resource('posts', PostController::class)</code> បង្កើត CRUD Routes ស្តង់ដារទាំង ៧ ដោយស្វ័យប្រវត្តិ៖</p>
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr>
                    <th>HTTP Verb</th>
                    <th>URI</th>
                    <th>Controller Action</th>
                    <th>Route Name</th>
                    <th>តួនាទី</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><span class="http-badge http-get">GET</span></td><td><code>/posts</code></td><td><code>index</code></td><td><code>posts.index</code></td><td>បង្ហាញបញ្ជីទាំងអស់</td></tr>
                  <tr><td><span class="http-badge http-get">GET</span></td><td><code>/posts/create</code></td><td><code>create</code></td><td><code>posts.create</code></td><td>បង្ហាញ Form បង្កើតថ្មី</td></tr>
                  <tr><td><span class="http-badge http-post">POST</span></td><td><code>/posts</code></td><td><code>store</code></td><td><code>posts.store</code></td><td>រក្សាទុកទិន្នន័យថ្មីចូល DB</td></tr>
                  <tr><td><span class="http-badge http-get">GET</span></td><td><code>/posts/{post}</code></td><td><code>show</code></td><td><code>posts.show</code></td><td>បង្ហាញព័ត៌មានលម្អិត ១</td></tr>
                  <tr><td><span class="http-badge http-get">GET</span></td><td><code>/posts/{post}/edit</code></td><td><code>edit</code></td><td><code>posts.edit</code></td><td>បង្ហាញ Form កែសម្រួល</td></tr>
                  <tr><td><span class="http-badge http-put">PUT/PATCH</span></td><td><code>/posts/{post}</code></td><td><code>update</code></td><td><code>posts.update</code></td><td>ធ្វើបច្ចុប្បន្នភាពក្នុង DB</td></tr>
                  <tr><td><span class="http-badge http-delete">DELETE</span></td><td><code>/posts/{post}</code></td><td><code>destroy</code></td><td><code>posts.destroy</code></td><td>លុបទិន្នន័យចេញពី DB</td></tr>
                </tbody>
              </table>
            </div>
          `,
          codeTabs: [
            {
              label: 'Terminal',
              lang: 'bash',
              code: `# បង្កើត Resource Controller ភ្ជាប់ជាមួយ Model Post ស្រាប់
php artisan make:controller PostController --resource --model=Post

# បង្កើត Single Action (Invokable) Controller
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

        // Redirect ជាមួយ Flash Message (បង្ហាញតែម្តងគត់ក្នុង Request បន្ទាប់)
        return redirect()
            ->route('posts.index')
            ->with('success', 'បានបង្កើតអត្ថបទថ្មីដោយជោគជ័យ!');
    }

    public function show(Post $post): View
    {
        return view('posts.show', compact('post'));
    }

    public function destroy(Post $post): RedirectResponse
    {
        $post->delete();

        return to_route('posts.index')->with('success', 'បានលុបអត្ថបទរួចរាល់។');
    }
}`
            },
            {
              label: 'Invokable Controller',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Post;
use Illuminate\\Http\\RedirectResponse;

class PublishPostController extends Controller
{
    public function __invoke(Post $post): RedirectResponse
    {
        $post->update(['published_at' => now()]);

        return back()->with('success', 'អត្ថបទត្រូវបានផ្សព្វផ្សាយហើយ!');
    }
}

// ក្នុង routes/web.php:
// Route::post('/posts/{post}/publish', PublishPostController::class)->name('posts.publish');`
            }
          ],
          callout: {
            type: 'tip',
            title: 'Best Practice — រក្សា Controller ឱ្យស្គម (Skinny Controllers)',
            body: 'ពេលអ្នកមាន Action ពិសេសក្រៅពី CRUD ទាំង ៧ (ឧ. <code>publish</code>, <code>export</code>, <code>approve</code>) កុំបន្ថែម Method ច្រើនពេកក្នុង <code>PostController</code>។ ផ្ទុយទៅវិញ សូមបង្កើត <strong>Single Action (Invokable) Controller</strong> ដាច់ដោយឡែក ដើម្បីឱ្យ Code ងាយថែទាំ!'
          }
        }
      ],
      quiz: [
        {
          question: 'តើ Method ណាដែលប្រើក្នុង Single Action (Invokable) Controller?',
          options: ['handle()', '__invoke()', 'execute()', 'index()'],
          answer: 1,
          explanation: 'Invokable Controller ប្រើ Magic Method __invoke() របស់ PHP ដែលអនុញ្ញាតឱ្យយើងចុះឈ្មោះ Route ដោយផ្ទាល់ជា Route::post("/publish", PublishPostController::class)។'
        }
      ]
    },

    /* ======================================================================
       LESSON 06: Blade Templating Engine & Components
       ====================================================================== */
    {
      id: '06-blade-templating',
      partId: 'part2',
      number: 6,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '20 នាទី',
      shortTitle: 'Blade Templates & Components',
      title: 'Blade Templating Engine, Layouts និង Reusable Components',
      summary: 'សរសេរ UI ដ៏ស្រស់ស្អាតដោយប្រើ Blade Directives, ការការពារ XSS, Anonymous Blade Components (&lt;x-layout&gt;) និង Slots។',
      intro:
        '<strong>Blade</strong> គឺជា Template Engine ដ៏មានអានុភាពរបស់ Laravel។ ឯកសារ <code>.blade.php</code> ទាំងអស់ត្រូវបាន Compile ទៅជា PHP ធម្មតា និង Cache ទុក ដូច្នេះវាមានល្បឿនលឿនស្ទើរគ្មាន Overhead ឡើយ។',
      keywords: ['Blade', 'XSS', 'Components', 'Slots', 'Directives', '@forelse', '@csrf', 'Vite'],
      objectives: [
        'ដឹងភាពខុសគ្នារវាង <code>{{ $var }}</code> (Safe XSS Escaping) និង <code>{!! $html !!}</code>',
        'ប្រើប្រាស់ Control Directives សំខាន់ៗ៖ <code>@if</code>, <code>@forelse</code>, <code>@auth</code>, <code>@error</code>',
        'បង្កើត Reusable <code>Blade Components</code> (<code>&lt;x-layout&gt;</code>, <code>&lt;x-alert&gt;</code>) ជាមួយ <code>$slot</code> និង <code>$attributes</code>'
      ],
      sections: [
        {
          heading: '១. ការបង្ហាញទិន្នន័យ និងការការពារ XSS ក្នុង Blade',
          html: `
            <p>នៅក្នុង Blade ការបង្ហាញអថេរជាមួយ <code>{{ $post->title }}</code> នឹងឆ្លងកាត់ Function <code>htmlspecialchars()</code> ដោយស្វ័យប្រវត្តិ ដើម្បីការពារការវាយប្រហារ <strong>Cross-Site Scripting (XSS)</strong>។</p>
            <p>ប្រើ <code>{!! $html !!}</code> តែនៅពេលអ្នកជឿជាក់ ១០០% លើ HTML នោះ (ឬបាន Sanitize រួច) ប៉ុណ្ណោះ!</p>
          `,
          codeBlocks: [
            {
              filename: 'resources/views/posts/index.blade.php',
              lang: 'blade',
              code: `<x-layout title="បញ្ជីអត្ថបទទាំងអស់">
    {{-- បង្ហាញ Flash Message បើមាន --}}
    @if (session('success'))
        <x-alert type="success" :message="session('success')" />
    @endif

    <div class="header-row">
        <h1>អត្ថបទថ្មីៗ ({{ $posts->total() }})</h1>
        @auth
            <a href="{{ route('posts.create') }}" class="btn">+ បង្កើតអត្ថបទថ្មី</a>
        @endauth
    </div>

    {{-- @forelse ល្អជាង @foreach ព្រោះវាមាន @empty ស្រាប់! --}}
    @forelse ($posts as $post)
        <article class="post-card">
            <h2>
                <a href="{{ route('posts.show', $post) }}">{{ $post->title }}</a>
            </h2>
            <p class="meta">
                ដោយ {{ $post->user->name }} · {{ $post->created_at->diffForHumans() }}
            </p>
        </article>
    @empty
        <p class="empty-state">មិនទាន់មានអត្ថបទនៅឡើយទេ។</p>
    @endforelse

    {{-- ប៊ូតុងប្តូរទំព័រ Pagination ដោយស្វ័យប្រវត្តិ --}}
    <div class="pagination-wrap">
        {{ $posts->links() }}
    </div>
</x-layout>`
            }
          ]
        },
        {
          heading: '២. ការបង្កើត Reusable Blade Components (ស្តង់ដារ Laravel 11+)',
          html: `
            <p>ជំនួសឱ្យ <code>@extends</code> និង <code>@section</code> ជំនាន់ចាស់ បច្ចុប្បន្ន Developer និយមប្រើ <strong>Blade Components</strong> (<code>resources/views/components/</code>) ព្រោះវាមើលទៅដូច HTML Tags ធម្មតា ងាយបញ្ជូន <code>@props</code> និង Merge CSS Classes តាម <code>$attributes</code>។</p>
          `,
          codeTabs: [
            {
              label: 'components/layout.blade.php',
              lang: 'blade',
              code: `@props(['title' => 'Laravel Academy'])

<!DOCTYPE html>
<html lang="km">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $title }} — Laravel KH</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    <nav class="navbar">
        <a href="{{ route('home') }}">ទំព័រដើម</a>
        <a href="{{ route('posts.index') }}">អត្ថបទ</a>
    </nav>

    <main class="container">
        {{ $slot }}
    </main>
</body>
</html>`
            },
            {
              label: 'components/alert.blade.php',
              lang: 'blade',
              code: `@props([
    'type' => 'info',
    'message' => ''
])

@php
    $styles = match ($type) {
        'success' => 'alert-success',
        'error'   => 'alert-danger',
        default   => 'alert-info',
    };
@endphp

<div {{ $attributes->merge(['class' => "alert {$styles}"]) }} role="alert">
    {{ $message ?: $slot }}
</div>`
            }
          ]
        }
      ],
      quiz: [
        {
          question: 'តើ Blade Directive មួយណាដែលគួរប្រើសម្រាប់ Loop បញ្ជីទិន្នន័យ និងបង្ហាញសារជំនួសភ្លាមៗនៅពេលបញ្ជីទទេ?',
          options: ['@foreach ... @endforeach', '@for ... @endfor', '@forelse ... @empty ... @endforelse', '@while ... @endwhile'],
          answer: 2,
          explanation: '@forelse ជួយកាត់បន្ថយការសរសេរ @if($posts->count()) ជុំវិញ @foreach ដោយដាក់ប្លុក @empty នៅខាងក្នុងតែម្តង!'
        }
      ]
    },

    /* ======================================================================
       LESSON 07: Database Migrations, Seeders & Factories
       ====================================================================== */
    {
      id: '07-migrations-factories',
      partId: 'part2',
      number: 7,
      level: 'beginner',
      levelLabel: 'Beginner',
      duration: '20 នាទី',
      shortTitle: 'Migrations, Seeders & Factories',
      title: 'Database Migrations, Schema Builder, Seeders និង Factories',
      summary: 'គ្រប់គ្រងរចនាសម្ព័ន្ធ Database ដូចជា Version Control, បង្កើត Foreign Keys & Indexes និងបង្កើតទិន្នន័យសាកល្បងរាប់ពាន់ដោយប្រើ Factories។',
      intro:
        'ធ្លាប់ជួបបញ្ហា "Database លើម៉ាស៊ីនខ្ញុំដើរ តែលើម៉ាស៊ីនមិត្តរួមក្រុម Error ខ្វះ Column" ដែរទេ? <strong>Migrations</strong> គឺជា Git សម្រាប់ Database Schema ដែលអនុញ្ញាតឱ្យក្រុមការងារទាំងមូលមានរចនាសម្ព័ន្ធ Table ដូចគ្នាបេះបិទ។',
      keywords: ['Migrations', 'Schema', 'Foreign Key', 'Index', 'Factory', 'Faker', 'Seeder', 'Query Builder'],
      objectives: [
        'សរសេរ <code>Migration</code> ដែលមាន Primary Key, Foreign Key, Constraints, Indexes និង Soft Deletes',
        'ប្រើប្រាស់ <code>Factory</code> និង <code>Faker</code> ដើម្បីបង្កើត Fake Data ដូចពិតសម្រាប់ Local និង Testing',
        'ដឹងពីរបៀបប្រើ <code>Database Seeder</code> និង <code>Query Builder</code> ក្នុងករណីត្រូវការល្បឿនខ្ពស់'
      ],
      sections: [
        {
          heading: '១. ការសរសេរ Migration ជាមួយ Foreign Keys និង Indexes',
          html: `
            <p>ការដាក់ <code>index()</code> លើ Column ដែលឧស្សាហ៍ Search ឬ Sort (ដូចជា <code>status</code>, <code>published_at</code>) និង <code>constrained()->cascadeOnDelete()</code> លើ Foreign Key គឺជាទម្លាប់ល្អរបស់ Database Engineer។</p>
          `,
          codeTabs: [
            {
              label: 'database/migrations/..._create_courses_table.php',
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
                ->constrained('users')
                ->cascadeOnDelete();

            $table->string('title', 180);
            $table->string('slug')->unique();
            $table->text('description');
            $table->unsignedInteger('price_cents')->default(0); // រក្សាជា Cents ដើម្បីកុំឱ្យល្អៀងទសភាគ!
            $table->enum('level', ['beginner', 'intermediate', 'advanced'])->default('beginner');
            $table->boolean('is_published')->default(false)->index();
            $table->timestamp('published_at')->nullable();

            $table->softDeletes(); // បន្ថែម Column deleted_at (លុបមិនបាត់ពី DB ភ្លាម)
            $table->timestamps();  // created_at & updated_at
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('courses');
    }
};`
            },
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
            'instructor_id' => User::factory(),
            'title'         => $title,
            'slug'          => Str::slug($title),
            'description'   => fake()->paragraphs(3, true),
            'price_cents'   => fake()->randomElement([0, 1500, 2900, 4900]),
            'level'         => fake()->randomElement(['beginner', 'intermediate', 'advanced']),
            'is_published'  => true,
            'published_at'  => now()->subDays(rand(1, 30)),
        ];
    }

    // Factory State សម្រាប់បង្កើត Draft Course ពេលសរសេរ Test
    public function draft(): static
    {
        return $this->state(fn () => [
            'is_published' => false,
            'published_at' => null,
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
use App\\Models\\User;
use Illuminate\\Database\\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $instructor = User::factory()->create([
            'name'  => 'Teacher Dara',
            'email' => 'dara@laravelkh.dev',
        ]);

        // បង្កើត 12 Published Courses និង 3 Draft Courses សម្រាប់ Teacher Dara
        Course::factory(12)->for($instructor, 'instructor')->create();
        Course::factory(3)->draft()->for($instructor, 'instructor')->create();
    }
}`
            }
          ],
          callout: {
            type: 'tip',
            title: 'គន្លឹះគ្រូបង្រៀន៖ ការរក្សាទុកតម្លៃលុយ (Money Storage)',
            body: 'កុំប្រើ <code>float</code> សម្រាប់រក្សាទុកតម្លៃប្រាក់ ព្រោះកុំព្យូទ័រមានបញ្ហា Floating-Point Precision (ឧ. <code>0.1 + 0.2 = 0.30000000000000004</code>)។ គួរប្រើ <code>unsignedInteger</code> រក្សាជា Cents (ឧ. <code>2500</code> = $25.00) ឬ <code>decimal(10, 2)</code>។'
          }
        }
      ],
      quiz: [
        {
          question: 'តើ $table->softDeletes() បន្ថែមអ្វីទៅក្នុង Database Table?',
          options: [
            'Column is_deleted ប្រភេទ boolean',
            'Column deleted_at ប្រភេទ nullable timestamp',
            'Backup Table ថ្មីមួយទៀត',
            'Trigger សម្រាប់លុប Row ក្រោយ 30 ថ្ងៃ'
          ],
          answer: 1,
          explanation: 'softDeletes() បន្ថែម Column deleted_at (nullable timestamp)។ ពេល Model ប្រើ Trait SoftDeletes ហើយហៅ $course->delete() Laravel គ្រាន់តែកំណត់ថ្ងៃម៉ោងក្នុង deleted_at ដោយមិនលុបទិន្នន័យចោលពិតប្រាកដទេ។'
        }
      ]
    },

    /* ======================================================================
       LESSON 08: Eloquent ORM, Relationships & Solving N+1
       ====================================================================== */
    {
      id: '08-eloquent-relationships',
      partId: 'part2',
      number: 8,
      level: 'intermediate',
      levelLabel: 'Intermediate',
      duration: '25 នាទី',
      shortTitle: 'Eloquent ORM & Relationships',
      title: 'Eloquent ORM, Relationships និងការដោះស្រាយបញ្ហា N+1 Query',
      summary: 'ប្រើប្រាស់ Eloquent ដូចអ្នកជំនាញ៖ Mass Assignment, casts() ជំនាន់ Laravel 11+, Query Scopes, Relationships ទាំង ៤ និង Eager Loading។',
      intro:
        '<strong>Eloquent ORM</strong> គឺជាចំណុចខ្លាំងបំផុតមួយរបស់ Laravel។ ក្នុងមេរៀននេះ អ្នកនឹងរៀនពីរបៀបភ្ជាប់ទំនាក់ទំនងរវាង Tables និងវិធីការពារបញ្ហា <strong>N+1 Query Problem</strong> ដែលធ្វើឱ្យ Website យឺតនៅលើ Production។',
      keywords: ['Eloquent', 'ORM', 'Relationships', 'hasMany', 'belongsTo', 'belongsToMany', 'Eager Loading', 'N+1', 'casts', 'Scopes'],
      objectives: [
        'កំណត់ <code>$fillable</code>, Laravel 11 <code>casts()</code> Method, Accessors និង Local Query Scopes',
        'បង្កើត Relationships៖ One-to-One, One-to-Many, Many-to-Many និង Polymorphic',
        'ស្គាល់ និងដោះស្រាយបញ្ហា <code>N+1 Query</code> ដោយប្រើ Eager Loading (<code>with()</code>, <code>withCount()</code>)'
      ],
      sections: [
        {
          heading: '១. ការសរសេរ Modern Eloquent Model (Laravel 11+)',
          html: `
            <p>នៅក្នុង Laravel 11+ ការកំណត់ Type Casting ប្រើ Method <code>protected function casts(): array</code> ជំនួស Property <code>$casts</code> ចាស់ ដើម្បីអាចហៅ Static Methods ឬ PHP Enums បានយ៉ាងស្រួល។</p>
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
use Illuminate\\Database\\Eloquent\\Relations\\BelongsTo;
use Illuminate\\Database\\Eloquent\\Relations\\BelongsToMany;
use Illuminate\\Database\\Eloquent\\Relations\\HasMany;
use Illuminate\\Database\\Eloquent\\SoftDeletes;

class Course extends Model
{
    use HasFactory, SoftDeletes;

    // ការពារ Mass Assignment Vulnerability (អនុញ្ញាតតែ Columns ទាំងនេះ)
    protected $fillable = [
        'instructor_id',
        'title',
        'slug',
        'description',
        'price_cents',
        'level',
        'is_published',
        'published_at',
    ];

    // Laravel 11+ Method-based Casts
    protected function casts(): array
    {
        return [
            'is_published' => 'boolean',
            'published_at' => 'datetime',
            'price_cents'  => 'integer',
        ];
    }

    // Accessor: ប្រើ $course->formatted_price ក្នុង Blade ឬ API
    protected function formattedPrice(): Attribute
    {
        return Attribute::get(
            fn () => $this->price_cents === 0
                ? 'ឥតគិតថ្លៃ (Free)'
                : '$' . number_format($this->price_cents / 100, 2)
        );
    }

    // Local Query Scope: ហៅ Course::published()->get()
    public function scopePublished(Builder $query): void
    {
        $query->where('is_published', true)
              ->whereNotNull('published_at');
    }

    // Relationships
    public function instructor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'instructor_id');
    }

    public function lessons(): HasMany
    {
        return $this->hasMany(Lesson::class)->orderBy('sort_order');
    }

    public function students(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'enrollments')
            ->withPivot('progress_percent', 'completed_at')
            ->withTimestamps();
    }
}`
            }
          ]
        },
        {
          heading: '២. តារាងសង្ខេប Eloquent Relationships ទាំងអស់',
          html: `
            <div class="table-wrap">
              <table class="doc-table">
                <thead>
                  <tr>
                    <th>ប្រភេទទំនាក់ទំនង</th>
                    <th>ឧទាហរណ៍ជាក់ស្តែង</th>
                    <th>Eloquent Methods</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>One-to-One (1:1)</strong></td>
                    <td>User ១ មាន Profile ១</td>
                    <td><code>hasOne()</code> ↔ <code>belongsTo()</code></td>
                  </tr>
                  <tr>
                    <td><strong>One-to-Many (1:N)</strong></td>
                    <td>Course ១ មាន Lessons ច្រើន</td>
                    <td><code>hasMany()</code> ↔ <code>belongsTo()</code></td>
                  </tr>
                  <tr>
                    <td><strong>Many-to-Many (N:M)</strong></td>
                    <td>Student ចុះឈ្មោះច្រើន Courses តាម Pivot Table <code>enrollments</code></td>
                    <td><code>belongsToMany()</code> ↔ <code>belongsToMany()</code></td>
                  </tr>
                  <tr>
                    <td><strong>Polymorphic (1:N Morph)</strong></td>
                    <td>Comments អាចនៅលើទាំង <code>Post</code> និង <code>Lesson</code></td>
                    <td><code>morphMany()</code> ↔ <code>morphTo()</code></td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          heading: '៣. ការដោះស្រាយបញ្ហា N+1 Query ជាមួយ Eager Loading',
          html: `
            <p>នេះគឺជាកំហុស Performance លេខ ១ របស់អ្នកសរសេរ Laravel ថ្មីថ្មោង។ សូមមើលភាពខុសគ្នារវាង <strong>Lazy Loading (យឺត)</strong> និង <strong>Eager Loading (លឿន)</strong> នៅពេលទាញ 50 Courses មកបង្ហាញជាមួយឈ្មោះគ្រូបង្រៀន៖</p>
          `,
          codeBlocks: [
            {
              filename: 'Bad vs Good — N+1 Query Comparison',
              lang: 'php',
              code: `// ❌ អាក្រក់ (Lazy Loading) — បាញ់ SQL 51 ដង! (1 query courses + 50 queries users)
$courses = Course::published()->get();
foreach ($courses as $course) {
    echo $course->instructor->name; // រាល់ជុំ Loop បាញ់ SELECT * FROM users WHERE id = ?
}

// ✅ ល្អឥតខ្ចោះ (Eager Loading) — បាញ់ SQL តែ 2 ដងគត់ ទោះមាន 1,000 Courses!
$courses = Course::published()
    ->with(['instructor:id,name,email']) // ជ្រើសតែ Columns ដែលត្រូវការ
    ->withCount('lessons')               // បន្ថែម $course->lessons_count ដោយគ្មាន N+1
    ->latest('published_at')
    ->paginate(12);`
            }
          ],
          callout: {
            type: 'danger',
            title: 'កំហុសញឹកញាប់ពេលជ្រើស Columns ក្នុង with()',
            body: 'ពេលប្រើ <code>with(\'instructor:id,name\')</code> ត្រូវតែបញ្ចូល <code>id</code> (Primary Key ឬ Foreign Key ដែលភ្ជាប់ Relationship) ជានិច្ច បើមិនដូច្នោះទេ Laravel មិនអាចផ្គូផ្គង Parent ជាមួយ Child បានទេ ហើយវានឹងត្រឡប់ <code>null</code>!'
          }
        }
      ],
      quiz: [
        {
          question: 'បើអ្នកមាន 100 Courses ហើយប្រើ Course::with("instructor")->get() តើ Eloquent នឹងបាញ់ SQL Query ប៉ុន្មានដងទៅ Database?',
          options: ['101 ដង', '100 ដង', '2 ដង', '1 ដង'],
          answer: 2,
          explanation: 'Eager Loading ជាមួយ with("instructor") បាញ់ SQL តែ 2 ដងគត់៖ (1) SELECT * FROM courses និង (2) SELECT * FROM users WHERE id IN (...)'
        }
      ]
    },

    /* ======================================================================
       LESSON 09: Form Validation, File Uploads, Auth & Policies
       ====================================================================== */
    {
      id: '09-validation-auth-policies',
      partId: 'part2',
      number: 9,
      level: 'intermediate',
      levelLabel: 'Intermediate',
      duration: '22 នាទី',
      shortTitle: 'Validation, Uploads & Policies',
      title: 'Form Request Validation, File Uploads, Auth និង Policies',
      summary: 'ផ្ទៀងផ្ទាត់ទិន្នន័យយ៉ាងស្អាតជាមួយ Form Request, បង្ហោះរូបភាពដោយសុវត្ថិភាពតាម Storage Facade និងការពារសិទ្ធិប្រើប្រាស់ជាមួយ Gates & Policies។',
      intro:
        'កម្មវិធី Web ពិតប្រាកដត្រូវតែទទួលទិន្នន័យពី User ដោយសុវត្ថិភាព។ កុំជឿទុកចិត្តទិន្នន័យដែលមកពី Browser! ក្នុងមេរៀននេះ យើងនឹងប្រើ <code>FormRequest</code>, <code>Storage</code>, <code>CSRF Protection</code> និង <code>Policies</code> ដើម្បីការពារកម្មវិធីរបស់អ្នក។',
      keywords: ['Validation', 'FormRequest', 'CSRF', 'File Upload', 'Storage', 'Authentication', 'Gate', 'Policy', 'Authorization'],
      objectives: [
        'ញែក Logic ពិនិត្យទិន្នន័យចេញពី Controller ទៅកាន់ <code>FormRequest</code> Class',
        'Upload រូបភាព/ឯកសារដោយសុវត្ថិភាពប្រើ <code>Storage::disk(\'public\')</code> និង <code>php artisan storage:link</code>',
        'បង្កើត <code>Policy</code> ដើម្បីការពារមិនឱ្យ User A កែ ឬលុបទិន្នន័យរបស់ User B'
      ],
      sections: [
        {
          heading: '១. ការបង្កើត Form Request & ការបង្ហោះរូបភាព (File Upload)',
          html: `
            <p>ការប្រើ <code>FormRequest</code> ជួយរួមបញ្ចូលទាំង <strong>Authorization</strong> (សិទ្ធិ) និង <strong>Validation Rules</strong> នៅក្នុង Class តែមួយ ដែលធ្វើឱ្យ Controller ស្អាត និងអាចប្រើឡើងវិញបានទាំង MVC និង API។</p>
          `,
          codeTabs: [
            {
              label: 'Terminal',
              lang: 'bash',
              code: `php artisan make:request StoreCourseRequest
php artisan make:policy CoursePolicy --model=Course
php artisan storage:link   # ភ្ជាប់ storage/app/public ទៅ public/storage`
            },
            {
              label: 'app/Http/Requests/StoreCourseRequest.php',
              lang: 'php',
              code: `<?php

namespace App\\Http\\Requests;

use Illuminate\\Foundation\\Http\\FormRequest;
use Illuminate\\Validation\\Rule;

class StoreCourseRequest extends FormRequest
{
    public function authorize(): bool
    {
        // អនុញ្ញាតឱ្យតែ User ដែលបាន Login បង្កើតវគ្គសិក្សា
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'title'       => ['required', 'string', 'min:5', 'max:180'],
            'description' => ['required', 'string', 'min:20'],
            'level'       => ['required', Rule::in(['beginner', 'intermediate', 'advanced'])],
            'price'       => ['required', 'numeric', 'min:0', 'max:999'],
            'thumbnail'   => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'], // អតិបរមា 2MB
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'សូមបញ្ចូលចំណងជើងវគ្គសិក្សា។',
            'thumbnail.max'  => 'រូបភាពត្រូវមានទំហំតូចជាង 2MB។',
        ];
    }
}`
            },
            {
              label: 'File Upload ក្នុង Controller',
              lang: 'php',
              code: `use App\\Http\\Requests\\StoreCourseRequest;
use Illuminate\\Support\\Facades\\Storage;
use Illuminate\\Support\\Str;

public function store(StoreCourseRequest $request)
{
    $data = $request->validated();

    // រក្សាទុករូបភាពដោយបង្កើតឈ្មោះ Random ការពារ Path Traversal Attack
    $thumbnailPath = null;
    if ($request->hasFile('thumbnail')) {
        $thumbnailPath = $request->file('thumbnail')->store('thumbnails', 'public');
    }

    $request->user()->courses()->create([
        'title'       => $data['title'],
        'slug'        => Str::slug($data['title']) . '-' . Str::random(5),
        'description' => $data['description'],
        'level'       => $data['level'],
        'price_cents' => (int) round($data['price'] * 100),
        'thumbnail'   => $thumbnailPath,
    ]);

    return to_route('courses.index')->with('success', 'បង្កើតវគ្គសិក្សាជោគជ័យ!');
}`
            }
          ]
        },
        {
          heading: '២. ការការពារសិទ្ធិប្រើប្រាស់ជាមួយ Policies (Authorization)',
          html: `
            <p><strong>Authentication</strong> សួរថា <em>"តើអ្នកជានរណា?"</em> រីឯ <strong>Authorization</strong> សួរថា <em>"តើអ្នកមានសិទ្ធិធ្វើសកម្មភាពនេះទេ?"</em>។ ការប្រើ <code>Policy</code> ការពារបញ្ហាធ្ងន់ធ្ងរ <strong>IDOR (Insecure Direct Object Reference)</strong> ដែល User ធម្មតាលួចប្តូរ URL ID ដើម្បីលុបទិន្នន័យអ្នកដទៃ!</p>
          `,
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
    // Admin មានសិទ្ធិគ្រប់យ៉ាង (Bypass Checks ខាងក្រោម)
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
              label: 'ការហៅប្រើ Policy ក្នុង Controller & Blade',
              lang: 'php',
              code: `// 1. ក្នុង Controller (ប្រើ Gate::authorize ក្នុង Laravel 11+)
use Illuminate\\Support\\Facades\\Gate;

public function update(StoreCourseRequest $request, Course $course)
{
    Gate::authorize('update', $course); // បោះ 403 Forbidden ភ្លាមបើគ្មានសិទ្ធិ!
    // ... ធ្វើការ Update
}

// 2. ឬការពារផ្ទាល់នៅលើ Route
Route::delete('/courses/{course}', [CourseController::class, 'destroy'])
    ->middleware('can:delete,course');`
            },
            {
              label: 'ក្នុង Blade View (@can)',
              lang: 'blade',
              code: `@can('update', $course)
    <a href="{{ route('courses.edit', $course) }}" class="btn-edit">កែសម្រួល</a>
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
          explanation: 'Laravel ការពាររាល់ POST/PUT/PATCH/DELETE Web Requests ជាមួយ VerifyCsrfToken Middleware។ បើគ្មាន @csrf token ត្រឹមត្រូវទេ ប្រព័ន្ធនឹងបដិសេធដោយ Error 419 Page Expired។'
        }
      ]
    },

    /* ======================================================================
       LESSON 10: Real-World MVC Project
       ====================================================================== */
    {
      id: '10-mvc-project',
      partId: 'part2',
      number: 10,
      level: 'intermediate',
      levelLabel: 'Practical Project',
      duration: '30 នាទី',
      shortTitle: 'គម្រោងជាក់ស្តែង MVC (Mini LMS)',
      title: 'គម្រោងជាក់ស្តែង MVC: ប្រព័ន្ធគ្រប់គ្រងវគ្គសិក្សា និងមេរៀន (Mini LMS)',
      summary: 'រួមបញ្ចូលចំណេះដឹងផ្នែកទី ២ ទាំងអស់ដើម្បីសាងសង់ប្រព័ន្ធ Mini LMS ពេញលេញ៖ Routes, Eloquent, Search/Filter, CRUD Form និង Blade UI។',
      intro:
        'វិធីរៀន Coding ល្អបំផុតគឺការអនុវត្តផ្ទាល់! ក្នុងមេរៀនបញ្ចប់ផ្នែកទី ២ នេះ យើងនឹងភ្ជាប់គ្រប់ផ្នែកទាំងអស់ (<code>Routes</code> + <code>Controller</code> + <code>Model</code> + <code>FormRequest</code> + <code>Policy</code> + <code>Blade Components</code>) ដើម្បីបង្កើតប្រព័ន្ធគ្រប់គ្រងវគ្គសិក្សាពេញលេញមួយ។',
      keywords: ['MVC Project', 'LMS', 'CRUD', 'Search Filter', 'Pagination', 'Blade Form', 'Real-World'],
      objectives: [
        'រៀបចំ Full-Stack MVC Feature ពីដើមដល់ចប់ដោយប្រើ Best Practices',
        'បង្កើតមុខងារ <strong>Search &amp; Filter តាម Level</strong> ដោយរក្សា Query String ពេលប្តូរទំព័រ (<code>withQueryString()</code>)',
        'បង្កើត Form Create/Edit ដែលបង្ហាញ <code>@error</code> និងរក្សាទិន្នន័យចាស់ <code>old()</code> ពេល Validation បរាជ័យ'
      ],
      sections: [
        {
          heading: '១. រចនាសម្ព័ន្ធគម្រោង Mini LMS (Files Blueprint)',
          html: `
            <p>ខាងក្រោមជាកូដពេញលេញដែលអ្នកអាចចម្លងទៅដាក់ក្នុងគម្រោង Laravel របស់អ្នក ហើយដំណើរការបានភ្លាមៗ។ សូមចុចប្តូរ Tabs ដើម្បីពិនិត្យមើលឯកសារនីមួយៗ៖</p>
          `,
          codeTabs: [
            {
              label: 'routes/web.php',
              lang: 'php',
              code: `<?php

use App\\Http\\Controllers\\CourseController;
use Illuminate\\Support\\Facades\\Route;

Route::get('/', [CourseController::class, 'index'])->name('home');

// Public Read Routes
Route::get('/courses', [CourseController::class, 'index'])->name('courses.index');
Route::get('/courses/{course:slug}', [CourseController::class, 'show'])->name('courses.show');

// Protected Instructor Routes
Route::middleware('auth')->group(function () {
    Route::get('/courses-create', [CourseController::class, 'create'])->name('courses.create');
    Route::post('/courses', [CourseController::class, 'store'])->name('courses.store');
    Route::get('/courses/{course}/edit', [CourseController::class, 'edit'])->name('courses.edit');
    Route::put('/courses/{course}', [CourseController::class, 'update'])->name('courses.update');
    Route::delete('/courses/{course}', [CourseController::class, 'destroy'])->name('courses.destroy');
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
            ->when($request->filled('search'), function ($q) use ($request) {
                $term = $request->string('search')->trim();
                $q->where('title', 'like', "%{$term}%");
            })
            ->when($request->filled('level'), function ($q) use ($request) {
                $q->where('level', $request->string('level'));
            })
            ->latest('published_at')
            ->paginate(9)
            ->withQueryString(); // រក្សា ?search=...&level=... ពេលចុចទំព័រ ២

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

        $course = $request->user()->courses()->create([
            'title'        => $data['title'],
            'slug'         => Str::slug($data['title']) . '-' . Str::lower(Str::random(4)),
            'description'  => $data['description'],
            'level'        => $data['level'],
            'price_cents'  => (int) round($data['price'] * 100),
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

        $course->update([
            'title'       => $data['title'],
            'description' => $data['description'],
            'level'       => $data['level'],
            'price_cents' => (int) round($data['price'] * 100),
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
              label: 'courses/create.blade.php',
              lang: 'blade',
              code: `<x-layout title="បង្កើតវគ្គសិក្សាថ្មី">
    <h1>បង្កើតវគ្គសិក្សាថ្មី</h1>

    <form method="POST" action="{{ route('courses.store') }}" enctype="multipart/form-data">
        @csrf

        <div class="field">
            <label for="title">ចំណងជើងវគ្គសិក្សា</label>
            <input id="title" name="title" type="text" value="{{ old('title') }}" required />
            @error('title')
                <p class="field-error">{{ $message }}</p>
            @enderror
        </div>

        <div class="field">
            <label for="level">កម្រិតសិក្សា (Level)</label>
            <select id="level" name="level">
                @foreach (['beginner' => 'Beginner', 'intermediate' => 'Intermediate', 'advanced' => 'Advanced'] as $val => $label)
                    <option value="{{ $val }}" @selected(old('level') === $val)>{{ $label }}</option>
                @endforeach
            </select>
        </div>

        <div class="field">
            <label for="price">តម្លៃ (USD)</label>
            <input id="price" name="price" type="number" step="0.01" value="{{ old('price', 0) }}" required />
            @error('price')
                <p class="field-error">{{ $message }}</p>
            @enderror
        </div>

        <div class="field">
            <label for="description">ការពិពណ៌នា</label>
            <textarea id="description" name="description" rows="5" required>{{ old('description') }}</textarea>
            @error('description')
                <p class="field-error">{{ $message }}</p>
            @enderror
        </div>

        <button type="submit" class="btn-primary">រក្សាទុកវគ្គសិក្សា</button>
    </form>
</x-layout>`
            }
          ],
          callout: {
            type: 'tip',
            title: 'សាកល្បងអនុវត្តបន្ថែម (Homework Challenge)',
            body: 'សាកល្បងបន្ថែមមុខងារ <strong>ចុះឈ្មោះរៀន (Enroll Button)</strong> ដោយប្រើ Many-to-Many <code>$request->user()->enrolledCourses()->syncWithoutDetaching([$course->id])</code> ក្នុង Invokable Controller ថ្មីមួយ!'
          }
        }
      ],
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
          explanation: 'បើមិនប្រើ withQueryString() ពេល User កំពុង Filter ពាក្យ "laravel" ហើយចុចទំព័រ ២ URL នឹងបាត់ ?search=laravel ធ្វើឱ្យលទ្ធផល Reset ទៅបង្ហាញទាំងអស់វិញ!'
        }
      ]
    }
  );
})();
