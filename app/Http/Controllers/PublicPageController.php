<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Support\Data\ContactRepository;
use App\Support\Data\InterfaceRepository;
use App\Support\Data\NewsRepository;
use App\Support\Data\ProjectRepository;
use App\Support\Data\SettingsRepository;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class PublicPageController extends Controller
{
    public function home(): View
    {
        return $this->page('pages.home', [
            'interfaces' => array_slice((new InterfaceRepository())->all(), 0, 4),
            'projects' => array_slice((new ProjectRepository())->all(), 0, 4),
            'articles' => array_slice((new NewsRepository())->all(), 0, 3),
            'pricingPlans' => $this->pricingPlans(),
            'services' => $this->services(),
            'stats' => $this->stats(),
            'steps' => $this->steps(),
            'homeFeatures' => $this->homeFeatures(),
            'homeTechList' => $this->homeTechPreview(),
            'testimonials' => array_slice($this->testimonialsData(), 0, 3),
        ]);
    }

    public function about(): View
    {
        return $this->page('pages.about', [
            'stats' => $this->stats(),
            'values' => $this->values(),
            'steps' => $this->steps(),
        ]);
    }

    public function pricing(): View
    {
        return $this->page('pages.pricing', [
            'pricingPlans' => $this->pricingPlans(),
            'faqs' => $this->faqs(),
        ]);
    }

    public function contact(): View
    {
        return $this->page('pages.contact', [
            'services' => $this->services(),
        ]);
    }

    public function submitContact(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['nullable', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'service' => ['nullable', 'string', 'max:255'],
            'message' => ['required', 'string'],
        ], [
            'name.required' => 'Vui lòng nhập họ và tên.',
            'message.required' => 'Vui lòng nhập nội dung cần tư vấn.',
        ]);

        (new ContactRepository())->create([
            'name' => trim($validated['name']),
            'email' => trim((string) ($validated['email'] ?? '')),
            'phone' => trim((string) ($validated['phone'] ?? '')),
            'service' => trim((string) ($validated['service'] ?? '')),
            'message' => trim($validated['message']),
            'ip' => (string) $request->ip(),
            'user_agent' => (string) $request->userAgent(),
        ]);

        return back()->with('success', 'Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi sớm nhất.');
    }

    public function blogIndex(): View
    {
        return $this->page('pages.blog-index', [
            'articles' => (new NewsRepository())->all(),
        ]);
    }

    public function blogShow(string $slug): View
    {
        $article = (new NewsRepository())->findBySlug($slug);
        abort_if(!$article, 404);

        return $this->page('pages.blog-show', [
            'article' => $article,
            'relatedArticles' => array_slice(
                array_filter(
                    (new NewsRepository())->all(),
                    static fn (array $item): bool => $item['slug'] !== $article['slug']
                ),
                0,
                3
            ),
        ]);
    }

    public function faq(): View
    {
        return $this->page('pages.faq', [
            'faqs' => $this->faqs(),
        ]);
    }

    public function interfacesIndex(Request $request): View
    {
        $interfaces = (new InterfaceRepository())->all();
        $search = trim((string) $request->query('q', ''));
        $activeTag = trim((string) $request->query('tag', ''));
        $sort = trim((string) $request->query('sort', ''));

        $tags = collect($interfaces)
            ->flatMap(static fn (array $item) => $item['tags'] ?? [])
            ->filter()
            ->map(static fn ($tag) => trim((string) $tag))
            ->unique(static fn (string $tag) => mb_strtolower($tag))
            ->sort()
            ->values()
            ->all();

        $filtered = array_values(array_filter($interfaces, static function (array $item) use ($search, $activeTag): bool {
            $haystack = mb_strtolower(implode(' ', array_filter([
                (string) ($item['title'] ?? ''),
                strip_tags((string) ($item['description'] ?? '')),
                implode(' ', $item['tags'] ?? []),
            ])));

            $matchesSearch = $search === '' || str_contains($haystack, mb_strtolower($search));
            $matchesTag = $activeTag === '' || collect($item['tags'] ?? [])
                ->map(static fn ($tag) => mb_strtolower(trim((string) $tag)))
                ->contains(mb_strtolower($activeTag));

            return $matchesSearch && $matchesTag;
        }));

        usort($filtered, static function (array $left, array $right) use ($sort): int {
            return match ($sort) {
                'price_asc' => ((int) ($left['price'] ?? 0)) <=> ((int) ($right['price'] ?? 0)),
                'price_desc' => ((int) ($right['price'] ?? 0)) <=> ((int) ($left['price'] ?? 0)),
                'title_asc' => strcmp((string) ($left['title'] ?? ''), (string) ($right['title'] ?? '')),
                default => ((int) ($right['id'] ?? 0)) <=> ((int) ($left['id'] ?? 0)),
            };
        });

        return $this->page('pages.interfaces-index', [
            'interfaces' => $filtered,
            'allTags' => $tags,
            'search' => $search,
            'activeTag' => $activeTag,
            'sort' => $sort,
        ]);
    }

    public function interfacesShow(string $slug): View
    {
        $interface = (new InterfaceRepository())->findBySlug($slug);
        abort_if(!$interface, 404);

        return $this->page('pages.interfaces-show', [
            'interface' => $interface,
            'relatedInterfaces' => array_slice(
                array_filter(
                    (new InterfaceRepository())->all(),
                    static fn (array $item): bool => $item['slug'] !== $interface['slug']
                ),
                0,
                3
            ),
        ]);
    }

    public function procedure(): View
    {
        return $this->page('pages.procedure', [
            'steps' => $this->steps(),
        ]);
    }

    public function projectsIndex(): View
    {
        return $this->page('pages.projects-index', [
            'projects' => (new ProjectRepository())->all(),
        ]);
    }

    public function projectsShow(string $slug): View
    {
        $project = (new ProjectRepository())->findBySlug($slug);
        abort_if(!$project, 404);

        return $this->page('pages.projects-show', [
            'project' => $project,
            'relatedProjects' => array_slice(
                array_filter(
                    (new ProjectRepository())->all(),
                    static fn (array $item): bool => $item['slug'] !== $project['slug']
                ),
                0,
                3
            ),
        ]);
    }

    public function technology(): View
    {
        return $this->page('pages.technology', [
            'technologyGroups' => $this->technologyGroups(),
        ]);
    }

    public function testimonials(): View
    {
        return $this->page('pages.testimonials', [
            'testimonials' => $this->testimonialsData(),
        ]);
    }

    private function page(string $view, array $data = []): View
    {
        return view($view, array_merge($data, [
            'settings' => (new SettingsRepository())->get(),
            'contactInfo' => $this->contactInfo(),
        ]));
    }

    private function services(): array
    {
        return [
            [
                'icon' => 'fa-globe',
                'title' => 'Phát triển Web',
                'description' => 'Chúng tôi xây dựng website tốc độ cao, chuẩn SEO và trải nghiệm người dùng tối ưu.',
            ],
            [
                'icon' => 'fa-mobile-alt',
                'title' => 'Ứng dụng di động',
                'description' => 'Thiết kế và phát triển ứng dụng iOS và Android hiện đại, hoạt động mượt mà.',
            ],
            [
                'icon' => 'fa-cart-shopping',
                'title' => 'E-commerce',
                'description' => 'Hệ sinh thái thương mại điện tử mạnh mẽ, đa năng và bảo mật cho doanh nghiệp.',
            ],
        ];
    }

    private function stats(): array
    {
        return [
            ['value' => '120+', 'label' => 'Dự án thành công'],
            ['value' => '50+', 'label' => 'Khách hàng'],
            ['value' => '8+', 'label' => 'Năm kinh nghiệm'],
            ['value' => '15+', 'label' => 'Kỹ sư tài năng'],
        ];
    }

    private function steps(): array
    {
        return [
            [
                'number' => '01',
                'title' => 'Phân tích yêu cầu',
                'description' => 'Lắng nghe và tìm hiểu sâu sắc bài toán kinh doanh của khách hàng.',
                'bullets' => [
                    'Workshop mục tiêu và hành vi người dùng',
                    'Định nghĩa phạm vi, timeline và ngân sách',
                ],
            ],
            [
                'number' => '02',
                'title' => 'Thiết kế giải pháp',
                'description' => 'Phác thảo kiến trúc, UI/UX và công nghệ tối ưu nhất.',
                'bullets' => [
                    'Thiết kế wireframe và giao diện',
                    'Chốt định hướng nội dung, CTA và đo lường',
                ],
            ],
            [
                'number' => '03',
                'title' => 'Phát triển hệ thống',
                'description' => 'Lập trình với các tiêu chuẩn khắt khe, áp dụng Agile/Scrum.',
                'bullets' => [
                    'Phát triển theo sprint với kiểm thử liên tục',
                    'Tối ưu SEO, tốc độ tải và bảo mật',
                ],
            ],
            [
                'number' => '04',
                'title' => 'Triển khai và hỗ trợ',
                'description' => 'Vận hành hệ thống và bảo trì lâu dài, đảm bảo ổn định 99.9%.',
                'bullets' => [
                    'Bàn giao tài khoản, hướng dẫn sử dụng',
                    'Theo dõi sau triển khai và hỗ trợ bảo trì',
                ],
            ],
        ];
    }

    private function pricingPlans(): array
    {
        return [
            [
                'icon' => 'fa-leaf',
                'name' => 'Gói TIẾT KIỆM',
                'subtitle' => 'Cơ bản, tối ưu chi phí nhất',
                'price' => '1tr',
                'prefix' => 'Chỉ từ',
                'featured' => false,
                'cta' => 'Bắt đầu ngay',
                'features' => [
                    '1 Trang giới thiệu cơ bản',
                    'Tặng địa chỉ (.com) 1 năm',
                    'Khóa bảo mật an toàn (SSL)',
                    'Đẹp trên mọi điện thoại',
                    'Bảo hành 12 tháng',
                ],
            ],
            [
                'icon' => 'fa-cubes',
                'name' => 'Gói MẪU',
                'subtitle' => 'Tiện lợi, nhanh chóng, thẩm mỹ',
                'price' => '2tr',
                'prefix' => 'Từ',
                'featured' => false,
                'cta' => 'Xem mẫu giao diện',
                'features' => [
                    'Kho giao diện phong phú',
                    'Tặng địa chỉ website (.com)',
                    'Khóa bảo mật an toàn (SSL)',
                    'Dễ lên Top Google (SEO)',
                    'Có tất cả quyền lợi của gói TIẾT KIỆM',
                ],
            ],
            [
                'icon' => 'fa-wand-magic-sparkles',
                'name' => 'Gói CHUYÊN NGHIỆP',
                'subtitle' => 'Thiết kế riêng theo thương hiệu',
                'price' => '5tr',
                'prefix' => 'Từ',
                'featured' => true,
                'cta' => 'Tư vấn ngay',
                'features' => [
                    'Thiết kế giao diện theo yêu cầu',
                    'Bộ nhận diện bám sát thương hiệu',
                    'Nhiều trang chức năng và biểu mẫu',
                    'Tối ưu SEO, tốc độ và đo lường',
                    'Hỗ trợ kỹ thuật dài hạn',
                ],
            ],
            [
                'icon' => 'fa-crown',
                'name' => 'Gói CAO CẤP',
                'subtitle' => 'Giải pháp may đo toàn diện',
                'price' => '30tr+',
                'prefix' => 'Từ',
                'featured' => false,
                'cta' => 'Lên kế hoạch dự án',
                'features' => [
                    'Tất cả quyền lợi gói CHUYÊN NGHIỆP',
                    'Kiến trúc hệ thống chuyên sâu',
                    'Tích hợp CRM, ERP, API',
                    'Phân quyền và bảo mật nâng cao',
                    'Ưu tiên hỗ trợ đặc biệt',
                ],
            ],
        ];
    }

    private function homeFeatures(): array
    {
        return [
            [
                'icon' => 'fa-bolt',
                'title' => 'Hiệu suất tối ưu',
                'description' => 'Sản phẩm có thể tải hoàn toàn trong dưới 1 giây. Tối ưu điểm số Google Lighthouse trên 95+, giúp tăng cường SEO và trải nghiệm người dùng.',
            ],
            [
                'icon' => 'fa-paint-brush',
                'title' => 'Giao diện đẳng cấp',
                'description' => 'Thiết kế UI/UX theo xu hướng hiện đại, tối giản. Áp dụng hiệu ứng mượt mà và giao diện chuẩn Pixel-Perfect trên mọi thiết bị.',
            ],
            [
                'icon' => 'fa-shield-alt',
                'title' => 'Bảo mật & Mở rộng',
                'description' => 'Sử dụng kiến trúc tân tiến, sẵn sàng mở rộng khi lượng người dùng tăng đột biến và tăng cường khả năng bảo vệ hệ thống.',
            ],
        ];
    }

    private function homeTechPreview(): array
    {
        return [
            ['icon' => 'fab fa-html5', 'color' => '#E34F26', 'name' => 'HTML5'],
            ['icon' => 'fab fa-css3-alt', 'color' => '#1572B6', 'name' => 'CSS3'],
            ['icon' => 'fab fa-js', 'color' => '#F7DF1E', 'name' => 'JavaScript'],
            ['icon' => 'fas fa-code', 'color' => '#3178C6', 'name' => 'TypeScript'],
            ['icon' => 'fab fa-vuejs', 'color' => '#4FC08D', 'name' => 'Vue'],
            ['icon' => 'fab fa-react', 'color' => '#61DAFB', 'name' => 'React'],
            ['icon' => 'fab fa-angular', 'color' => '#DD0031', 'name' => 'Angular'],
            ['icon' => 'fab fa-node-js', 'color' => '#339933', 'name' => 'NodeJS'],
            ['icon' => 'fab fa-php', 'color' => '#777BB4', 'name' => 'PHP'],
            ['icon' => 'fab fa-laravel', 'color' => '#FF2D20', 'name' => 'Laravel'],
            ['icon' => 'fas fa-code', 'color' => '#00ADD8', 'name' => 'Go'],
            ['icon' => 'fab fa-python', 'color' => '#3776AB', 'name' => 'Python'],
            ['icon' => 'fab fa-java', 'color' => '#f89820', 'name' => 'Java'],
            ['icon' => 'fas fa-code', 'color' => '#7F52FF', 'name' => 'Kotlin'],
        ];
    }

    private function values(): array
    {
        return [
            [
                'title' => 'Đồng hành dài hạn',
                'description' => 'Chúng tôi không chỉ bàn giao sản phẩm mà còn tiếp tục hỗ trợ vận hành, tối ưu và mở rộng khi doanh nghiệp tăng trưởng.',
            ],
            [
                'title' => 'Thiết kế theo mục tiêu kinh doanh',
                'description' => 'Mỗi giao diện được xây dựng để phục vụ thương hiệu, chuyển đổi và hiệu quả vận hành, không chỉ để đẹp.',
            ],
            [
                'title' => 'Kỹ thuật vững chắc',
                'description' => 'Hệ thống được tối ưu tốc độ, bảo mật và khả năng mở rộng để doanh nghiệp yên tâm phát triển lâu dài.',
            ],
        ];
    }

    private function faqs(): array
    {
        return [
            [
                'question' => 'Làm website mất bao lâu?',
                'answer' => 'Tùy quy mô. Các gói mẫu có thể hoàn thành rất nhanh, còn website thiết kế riêng sẽ theo timeline cụ thể sau khi chốt yêu cầu.',
            ],
            [
                'question' => 'Có hỗ trợ nội dung và hình ảnh không?',
                'answer' => 'Có. Chúng tôi hỗ trợ tư vấn cấu trúc nội dung, hình ảnh, CTA và cách trình bày để website hiệu quả hơn.',
            ],
            [
                'question' => 'Website có chuẩn SEO không?',
                'answer' => 'Có. Tốc độ tải, heading, meta, cấu trúc nội dung và khả năng mở rộng SEO đều được tính ngay từ đầu.',
            ],
            [
                'question' => 'Sau khi bàn giao có thể tự cập nhật không?',
                'answer' => 'Có. Giải pháp được ưu tiên để bạn dễ quản trị và cập nhật nội dung trong tương lai.',
            ],
            [
                'question' => 'Có thể làm thêm app hoặc hệ thống quản trị nội bộ không?',
                'answer' => 'Có. KIYODEV triển khai cả website, mobile app và các hệ thống quản trị theo nhu cầu doanh nghiệp.',
            ],
            [
                'question' => 'Chi phí bảo trì như thế nào?',
                'answer' => 'Chúng tôi có nhiều gói hỗ trợ linh hoạt tùy mức độ vận hành, cập nhật và mức độ ưu tiên phản hồi mà doanh nghiệp cần.',
            ],
        ];
    }

    private function technologyGroups(): array
    {
        return [
            [
                'title' => 'Web Development',
                'icon' => 'fa-code',
                'description' => 'Các nền tảng hiện đại cho website doanh nghiệp, landing page, dashboard và sản phẩm số.',
                'items' => [
                    ['icon' => 'fab fa-laravel', 'accent' => '#f05340', 'name' => 'Laravel', 'description' => 'Framework PHP mạnh mẽ cho các hệ thống web lớn và ổn định.'],
                    ['icon' => 'fab fa-php', 'accent' => '#777bb4', 'name' => 'PHP', 'description' => 'Ngôn ngữ nền tảng cho nhiều hệ thống doanh nghiệp tốc độ cao.'],
                    ['icon' => 'fab fa-vuejs', 'accent' => '#41b883', 'name' => 'Vue.js', 'description' => 'Xây dựng giao diện trực quan, linh hoạt và hiệu quả.'],
                    ['icon' => 'fab fa-react', 'accent' => '#61dafb', 'name' => 'React', 'description' => 'Frontend component-based hiện đại cho ứng dụng web tương tác cao.'],
                    ['icon' => 'fab fa-node-js', 'accent' => '#68a063', 'name' => 'Node.js', 'description' => 'Phù hợp cho realtime service và tích hợp microservice.'],
                    ['icon' => 'fab fa-wordpress', 'accent' => '#21759b', 'name' => 'WordPress', 'description' => 'Nền tảng CMS phù hợp cho website nội dung và SEO.'],
                ],
            ],
            [
                'title' => 'Mobile Development',
                'icon' => 'fa-mobile-screen',
                'description' => 'Ứng dụng di động đa nền tảng và native cho trải nghiệm mượt mà trên iOS, Android.',
                'items' => [
                    ['icon' => 'fab fa-react', 'accent' => '#61dafb', 'name' => 'React Native', 'description' => 'Công nghệ chuẩn từ Meta cho ứng dụng đa nền tảng.'],
                    ['icon' => 'fa-solid fa-mobile-screen-button', 'accent' => '#02569b', 'name' => 'Flutter', 'description' => 'Giao diện tùy biến cao với hiệu năng tốt từ Google.'],
                    ['icon' => 'fab fa-apple', 'accent' => '#111827', 'name' => 'Swift', 'description' => 'Native app chuyên sâu cho iPhone và iPad.'],
                    ['icon' => 'fab fa-android', 'accent' => '#3ddc84', 'name' => 'Kotlin', 'description' => 'Ngôn ngữ hiện đại cho phát triển Android chính thống.'],
                ],
            ],
            [
                'title' => 'Cloud & Infrastructure',
                'icon' => 'fa-cloud',
                'description' => 'Hạ tầng vững chắc, bảo mật tốt và sẵn sàng mở rộng theo tải thực tế.',
                'items' => [
                    ['icon' => 'fa-solid fa-database', 'accent' => '#336791', 'name' => 'SQL Databases', 'description' => 'PostgreSQL, MySQL và MariaDB chuẩn xác, dễ mở rộng.'],
                    ['icon' => 'fa-solid fa-leaf', 'accent' => '#47a248', 'name' => 'NoSQL Store', 'description' => 'MongoDB và các mô hình lưu trữ linh hoạt cho dữ liệu lớn.'],
                    ['icon' => 'fa-solid fa-bolt', 'accent' => '#dc382d', 'name' => 'Redis', 'description' => 'Cache tốc độ cao cho ứng dụng cần phản hồi nhanh.'],
                    ['icon' => 'fab fa-docker', 'accent' => '#2496ed', 'name' => 'Docker & K8s', 'description' => 'Quản lý container và tự động hóa triển khai.'],
                    ['icon' => 'fab fa-aws', 'accent' => '#ff9900', 'name' => 'AWS', 'description' => 'Hạ tầng cloud mạnh mẽ cho dự án cần độ sẵn sàng cao.'],
                    ['icon' => 'fab fa-google', 'accent' => '#4285f4', 'name' => 'Google Cloud', 'description' => 'Tận dụng hạ tầng mạng lưới toàn cầu của Google.'],
                ],
            ],
            [
                'title' => 'DevOps & Emerging Tech',
                'icon' => 'fa-microchip',
                'description' => 'Tự động hóa triển khai, AI và các công nghệ mới giúp doanh nghiệp đi nhanh hơn.',
                'items' => [
                    ['icon' => 'fab fa-github', 'accent' => '#111827', 'name' => 'CI/CD Automation', 'description' => 'GitHub Actions, Jenkins và pipeline triển khai tự động.'],
                    ['icon' => 'fa-solid fa-robot', 'accent' => '#ff6f61', 'name' => 'AI & Machine Learning', 'description' => 'Khai thác OpenAI API, phân tích dữ liệu và tác vụ thông minh.'],
                    ['icon' => 'fa-solid fa-diagram-project', 'accent' => '#e10098', 'name' => 'GraphQL / gRPC', 'description' => 'Trao đổi dữ liệu tối ưu cho ứng dụng hiện đại.'],
                    ['icon' => 'fa-solid fa-shield-halved', 'accent' => '#0f4c81', 'name' => 'Cyber Security', 'description' => 'Bảo mật hệ thống, chứng chỉ SSL và hardening môi trường.'],
                ],
            ],
            [
                'title' => 'Testing & Performance',
                'icon' => 'fa-vial',
                'description' => 'Đảm bảo chất lượng phần mềm và tối ưu hiệu năng trước khi ra mắt.',
                'items' => [
                    ['icon' => 'fa-solid fa-flask', 'accent' => '#c21325', 'name' => 'PHPUnit / Jest', 'description' => 'Kiểm thử tự động cho logic backend và frontend.'],
                    ['icon' => 'fa-solid fa-bug', 'accent' => '#17202c', 'name' => 'Cypress', 'description' => 'End-to-end testing cho quy trình người dùng trên web app.'],
                    ['icon' => 'fa-solid fa-play', 'accent' => '#2ead33', 'name' => 'Playwright', 'description' => 'Kiểm thử trình duyệt nhanh, ổn định và hiện đại.'],
                    ['icon' => 'fa-solid fa-gauge-high', 'accent' => '#f44b21', 'name' => 'Lighthouse', 'description' => 'Đo lường và tối ưu Core Web Vitals cho website.'],
                ],
            ],
        ];
    }

    private function testimonialsData(): array
    {
        return [
            [
                'name' => 'Bác sĩ Nguyễn Văn A',
                'role' => 'Giám đốc - Chuỗi phòng khám MediCare',
                'text' => 'Từ lúc chuyển hệ thống quản lý Bệnh viện sang nền tảng do KIYODEV viết lại mới hoàn toàn, thời gian đón tiếp bệnh nhân đã giảm được gần phân nửa. Hệ thống chạy rất nhẹ và ổn định, đặc biệt là trong những giờ cao điểm khám chữa bệnh.',
                'avatar' => 'https://ui-avatars.com/api/?name=Nguyen+Van+A&background=0D8ABC&color=fff&size=100',
            ],
            [
                'name' => 'Chị Trần Như Ý',
                'role' => 'Trưởng phòng Marketing - Fashionista VN',
                'text' => 'Một tổ đội làm việc rất chuyên nghiệp và có tâm! Thiết kế giao diện thực sự xuất sắc, bám sát bộ nhận diện thương hiệu của chúng tôi nhưng vẫn mang lại trải nghiệm rất hiện đại. Số lượng khách hàng tạo đơn trên website đã tăng 45% sau khi có web mới.',
                'avatar' => 'https://ui-avatars.com/api/?name=Tran+Nhu+Y&background=ff5e62&color=fff&size=100',
            ],
            [
                'name' => 'Anh Lê Hoàng Hà',
                'role' => 'CEO - FastDeliver Co.,Ltd',
                'text' => 'Sản phẩm CRM được may đo riêng biệt rất phù hợp với nghiệp vụ logistics đặc thù của công ty. Chúng tôi theo dõi đơn hàng theo thời gian thực, giảm tải khối lượng công việc thủ công và quan trọng nhất là toàn bộ hệ thống có thể tiếp tục mở rộng rất tốt.',
                'avatar' => 'https://ui-avatars.com/api/?name=Le+Hoang+Ha&background=34a853&color=fff&size=100',
            ],
            [
                'name' => 'Dr. Emily Carter',
                'role' => 'Hiệu trưởng - Vinschool International',
                'text' => 'Đội ngũ đã mang lại một nền tảng quản lý học tập trực quan, dễ sử dụng cho cả giáo viên lẫn phụ huynh. Chúng tôi đánh giá rất cao khả năng tư duy hệ thống, sự kỹ lưỡng trong từng chi tiết và cam kết hỗ trợ lâu dài của KIYODEV.',
                'avatar' => 'https://ui-avatars.com/api/?name=Dr+Emily+Carter&background=fbbc05&color=fff&size=100',
            ],
        ];
    }

    private function contactInfo(): array
    {
        return [
            'email' => 'contact@kiyodev.com',
            'phone' => '+84 123 456 789',
            'address' => 'Hồ Chí Minh, Việt Nam',
        ];
    }
}
