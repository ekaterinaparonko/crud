const articleImages = [
    './mock/article-images/0.jpg',
    './mock/article-images/1.jpg',
    './mock/article-images/2.jpg',
    './mock/article-images/3.jpg',
    './mock/article-images/4.jpg',
    './mock/article-images/5.jpg',
    './mock/article-images/6.jpg',
    './mock/article-images/7.jpg',
    './mock/article-images/8.jpg',
    './mock/article-images/9.jpg',
    './mock/article-images/10.jpg',
    './mock/article-images/11.jpg'
];

export const mockArticles = [
    {
        title: 'Оптимизация производительности современных веб-приложений',
        description:
            'Подробное руководство по улучшению скорости загрузки и отзывчивости веб-приложений с использованием передовых техник и инструментов разработки',
        date: '2026-05-11',
        authors: ['Алексей Петров', 'Мария Иванова'],
        tags: [
            'веб-разработка',
            'производительность',
            'JavaScript',
            'оптимизация',
            'frontend'
        ],
        content: {
            time: 1778603291961,
            blocks: [
                {
                    id: 'perf-block-1',
                    type: 'paragraph',
                    data: {
                        text:
                            'Оптимизация производительности современных веб-приложений начинается с анализа скорости загрузки ресурсов, сокращения размера бандла и эффективного управления состоянием интерфейса.'
                    }
                }
            ],
            version: '2.31.6'
        },
        coverImage: articleImages[0],
        isDraft: false,
        id: 'article-1',
        slug:
            'optimizatsiya-proizvoditelnosti-sovremennyh-veb-prilozheniy',
        createdAt: '2026-05-11T09:47:35.509Z',
        updatedAt: '2026-05-12T16:28:11.962Z'
    },

    {
        title: 'Классический рецепт итальянской пасты карбонара',
        description:
            'Аутентичный рецепт приготовления пасты карбонара с историей блюда и секретами итальянских поваров',
        date: '2026-05-11',
        authors: ['Елена Соколова'],
        tags: [
            'кулинария',
            'итальянская кухня',
            'паста',
            'рецепты'
        ],
        content: {
            time: 1778603296521,
            blocks: [
                {
                    id: 'carbonara-block-1',
                    type: 'paragraph',
                    data: {
                        text:
                            'Классическая паста карбонара готовится без сливок и требует точного соблюдения температуры, чтобы соус получился кремовым и однородным.'
                    }
                }
            ],
            version: '2.31.6'
        },
        coverImage: articleImages[1],
        isDraft: true,
        id: 'article-2',
        slug:
            'klassicheskiy-retsept-italyanskoy-pasty-karbonara',
        createdAt: '2026-05-11T09:49:08.870Z',
        updatedAt: '2026-05-12T16:28:16.522Z'
    },

    {
        title: 'Влияние медитации на продуктивность разработчиков',
        description:
            'Исследование влияния регулярной практики медитации на концентрацию внимания и качество кода у программистов',
        date: '2026-05-10',
        authors: ['Дмитрий Волков'],
        tags: ['продуктивность', 'здоровье', 'разработка'],
        content: {
            time: 1778603301303,
            blocks: [
                {
                    id: 'meditation-block-1',
                    type: 'paragraph',
                    data: {
                        text:
                            'Регулярная практика медитации помогает разработчикам сохранять концентрацию внимания, снижать уровень стресса и эффективнее справляться со сложными техническими задачами.'
                    }
                }
            ],
            version: '2.31.6'
        },
        coverImage: articleImages[2],
        isDraft: false,
        id: 'article-3',
        slug:
            'vliyanie-meditatsii-na-produktivnost-razrabotchikov',
        createdAt: '2026-05-10T10:15:57.143Z',
        updatedAt: '2026-05-12T16:28:21.304Z'
    },

    {
        title: 'Путеводитель по малоизвестным местам Праги',
        description:
            'Подборка атмосферных и необычных достопримечательностей чешской столицы вне популярных туристических маршрутов',
        date: '2026-05-09',
        authors: ['Ольга Романова'],
        tags: ['путешествия', 'Прага', 'архитектура'],
        content: {
            time: 1778603310620,
            blocks: [
                {
                    id: 'prague-block-1',
                    type: 'paragraph',
                    data: {
                        text:
                            'За пределами популярных туристических маршрутов Праги скрывается множество уютных дворов, исторических садов и атмосферных улочек с уникальной архитектурой.'
                    }
                }
            ],
            version: '2.31.6'
        },
        coverImage: articleImages[3],
        isDraft: false,
        id: 'article-4',
        slug:
            'putevoditel-po-maloizvestnym-mestam-pragi',
        createdAt: '2026-05-09T08:17:42.717Z',
        updatedAt: '2026-05-12T16:28:30.621Z'
    },

    {
        title: 'Почему TypeScript стал стандартом фронтенда',
        description:
            'Разбор причин популярности TypeScript и его влияния на качество современных веб-приложений',
        date: '2026-05-08',
        authors: ['Игорь Мельников'],
        tags: ['TypeScript', 'frontend', 'JavaScript'],
        content: {
            time: 1778603315000,
            blocks: [
                {
                    id: 'ts-block-1',
                    type: 'paragraph',
                    data: {
                        text:
                            'TypeScript помогает разработчикам находить ошибки ещё на этапе написания кода, улучшает поддержку больших проектов и делает рефакторинг значительно безопаснее.'
                    }
                }
            ],
            version: '2.31.6'
        },
        coverImage: articleImages[4],
        isDraft: true,
        id: 'article-5',
        slug:
            'pochemu-typescript-stal-standartom-frontenda',
        createdAt: '2026-05-08T11:12:12.000Z',
        updatedAt: null
    },

    {
        title: 'Основы финансовой грамотности для начинающих',
        description:
            'Практические советы по управлению личным бюджетом и накоплениями',
        date: '2026-05-07',
        authors: ['Наталья Орлова'],
        tags: ['финансы', 'бюджет', 'деньги'],
        content: {
            time: 1778603320000,
            blocks: [
                {
                    id: 'finance-block-1',
                    type: 'paragraph',
                    data: {
                        text:
                            'Финансовая грамотность начинается с понимания собственных расходов, формирования подушки безопасности и разумного распределения ежемесячного дохода.'
                    }
                }
            ],
            version: '2.31.6'
        },
        coverImage: articleImages[5],
        isDraft: false,
        id: 'article-6',
        slug:
            'osnovy-finansovoy-gramotnosti-dlya-nachinayushchih',
        createdAt: '2026-05-07T14:10:00.000Z',
        updatedAt: null
    },

    {
        title: 'Как работают нейросети простыми словами',
        description:
            'Объяснение принципов работы искусственных нейронных сетей без сложной математики',
        date: '2026-05-06',
        authors: ['Артём Синицын'],
        tags: ['AI', 'нейросети', 'машинное обучение'],
        content: {
            time: 1778603330000,
            blocks: [
                {
                    id: 'ai-block-1',
                    type: 'paragraph',
                    data: {
                        text:
                            'Нейросети обучаются на больших объёмах данных, находят закономерности и постепенно улучшают точность своих предсказаний на основе полученного опыта.'
                    }
                }
            ],
            version: '2.31.6'
        },
        coverImage: articleImages[6],
        isDraft: false,
        id: 'article-7',
        slug:
            'kak-rabotayut-neyroseti-prostymi-slovami',
        createdAt: '2026-05-06T13:45:00.000Z',
        updatedAt: null
    },

    {
        title: 'Лучшие практики адаптивной верстки',
        description:
            'Современные подходы к созданию интерфейсов для разных устройств и экранов',
        date: '2026-05-05',
        authors: ['Сергей Иванов'],
        tags: ['CSS', 'responsive', 'frontend'],
        content: {
            time: 1778603340000,
            blocks: [
                {
                    id: 'responsive-block-1',
                    type: 'paragraph',
                    data: {
                        text:
                            'Адаптивная верстка позволяет интерфейсу корректно отображаться на смартфонах, планшетах и больших мониторах без создания отдельных версий сайта.'
                    }
                }
            ],
            version: '2.31.6'
        },
        coverImage: articleImages[7],
        isDraft: true,
        id: 'article-8',
        slug:
            'luchshie-praktiki-adaptivnoy-verstki',
        createdAt: '2026-05-05T09:30:00.000Z',
        updatedAt: null
    },

    {
        title: 'История появления интернета',
        description:
            'Краткий обзор ключевых этапов развития глобальной сети от ARPANET до современности',
        date: '2026-05-04',
        authors: ['Виктор Лебедев'],
        tags: ['интернет', 'история', 'технологии'],
        content: {
            time: 1778603350000,
            blocks: [
                {
                    id: 'internet-block-1',
                    type: 'paragraph',
                    data: {
                        text:
                            'Интернет появился как исследовательский проект для обмена данными между университетами и со временем превратился в глобальную коммуникационную инфраструктуру.'
                    }
                }
            ],
            version: '2.31.6'
        },
        coverImage: articleImages[8],
        isDraft: false,
        id: 'article-9',
        slug:
            'istoriya-poyavleniya-interneta',
        createdAt: '2026-05-04T16:00:00.000Z',
        updatedAt: null
    },

    {
        title: 'Как сформировать полезные привычки',
        description:
            'Психологические механизмы формирования привычек и методы закрепления новых действий',
        date: '2026-05-03',
        authors: ['Анна Миронова'],
        tags: ['психология', 'привычки', 'саморазвитие'],
        content: {
            time: 1778603360000,
            blocks: [
                {
                    id: 'habit-block-1',
                    type: 'paragraph',
                    data: {
                        text:
                            'Формирование устойчивых привычек требует регулярности, позитивного подкрепления и постепенного увеличения сложности выполняемых действий.'
                    }
                }
            ],
            version: '2.31.6'
        },
        coverImage: articleImages[9],
        isDraft: false,
        id: 'article-10',
        slug:
            'kak-sformirovat-poleznye-privychki',
        createdAt: '2026-05-03T10:20:00.000Z',
        updatedAt: null
    },

    {
        title: 'Современные тенденции UX-дизайна',
        description:
            'Обзор актуальных трендов проектирования пользовательских интерфейсов',
        date: '2026-05-02',
        authors: ['Марина Белова'],
        tags: ['UX', 'дизайн', 'интерфейсы'],
        content: {
            time: 1778603370000,
            blocks: [
                {
                    id: 'ux-block-1',
                    type: 'paragraph',
                    data: {
                        text:
                            'Современный UX-дизайн ориентирован на минимализм, доступность интерфейсов и снижение когнитивной нагрузки для пользователей.'
                    }
                }
            ],
            version: '2.31.6'
        },
        coverImage: articleImages[10],
        isDraft: true,
        id: 'article-11',
        slug:
            'sovremennye-tendentsii-ux-dizayna',
        createdAt: '2026-05-02T12:00:00.000Z',
        updatedAt: null
    },

    {
        title: 'Основы работы с Git и GitHub',
        description:
            'Пошаговое введение в системы контроля версий для начинающих разработчиков',
        date: '2026-05-01',
        authors: ['Кирилл Фёдоров'],
        tags: ['Git', 'GitHub', 'разработка'],
        content: {
            time: 1778603380000,
            blocks: [
                {
                    id: 'git-block-1',
                    type: 'paragraph',
                    data: {
                        text:
                            'Git позволяет отслеживать изменения в проекте, работать с ветками и безопасно объединять результаты работы нескольких разработчиков.'
                    }
                }
            ],
            version: '2.31.6'
        },
        coverImage: articleImages[11],
        isDraft: false,
        id: 'article-12',
        slug:
            'osnovy-raboty-s-git-i-github',
        createdAt: '2026-05-01T15:00:00.000Z',
        updatedAt: null
    }
];