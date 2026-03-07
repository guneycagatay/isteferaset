import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from '@/components/ui/card';
import {
    FileText,
    Briefcase,
    Users,
    Clock,
    ArrowUpRight,
    TrendingUp
} from 'lucide-react';

const stats = [
    {
        title: 'Toplam Blog Yazısı',
        value: '24',
        change: '+3 bu ay',
        icon: FileText,
        color: 'text-blue-500',
        bg: 'bg-blue-500/10'
    },
    {
        title: 'Hizmetlerimiz',
        value: '12',
        change: 'Güncel',
        icon: Briefcase,
        color: 'text-green-500',
        bg: 'bg-green-500/10'
    },
    {
        title: 'Referanslar',
        value: '150+',
        change: '+12 bu ay',
        icon: Users,
        color: 'text-purple-500',
        bg: 'bg-purple-500/10'
    },
    {
        title: 'Son Güncelleme',
        value: '2sa önce',
        change: 'Sistem stabil',
        icon: Clock,
        color: 'text-orange-500',
        bg: 'bg-orange-500/10'
    },
];

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight mb-2">Karagah'a Hoş Geldiniz</h2>
                <p className="text-secondary/60 dark:text-accent/60">Sitenizi yönetmek için merkezi kontrol noktası.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.title} className="hover:shadow-lg transition-all duration-300">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    {stat.title}
                                </CardTitle>
                                <div className={`${stat.bg} p-2 rounded-lg`}>
                                    <Icon className={`h-4 w-4 ${stat.color}`} />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <p className="text-xs text-secondary/40 dark:text-accent/40 flex items-center gap-1 mt-1">
                                    <TrendingUp className="h-3 w-3 text-green-500" />
                                    {stat.change}
                                </p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="lg:col-span-4">
                    <CardHeader>
                        <CardTitle>Son Aktiviteler</CardTitle>
                        <CardDescription>
                            Sitede yapılan son değişiklikler ve güncellemeler.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center gap-4 p-3 rounded-lg border border-secondary/5 bg-secondary/[0.01]">
                                    <div className="h-10 w-10 rounded-full bg-primary-500/10 flex items-center justify-center text-primary-500">
                                        <FileText className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">Yeni Blog Yazısı Yayınlandı</p>
                                        <p className="text-xs text-secondary/40">"Dijital Dönüşümde Yapay Zeka" - 2 saat önce</p>
                                    </div>
                                    <button className="text-primary-500 hover:underline text-sm font-medium flex items-center gap-1">
                                        İncele <ArrowUpRight className="h-3 w-3" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="lg:col-span-3">
                    <CardHeader>
                        <CardTitle>Hızlı Erişim</CardTitle>
                        <CardDescription>
                            Sık kullanılan yönetim araçları.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <button className="w-full text-left p-3 rounded-lg hover:bg-secondary/5 dark:hover:bg-accent/5 border border-transparent transition-colors text-sm font-medium">
                            Yeni Blog Yazısı Ekle
                        </button>
                        <button className="w-full text-left p-3 rounded-lg hover:bg-secondary/5 dark:hover:bg-accent/5 border border-transparent transition-colors text-sm font-medium">
                            Hizmetleri Güncelle
                        </button>
                        <button className="w-full text-left p-3 rounded-lg hover:bg-secondary/5 dark:hover:bg-accent/5 border border-transparent transition-colors text-sm font-medium">
                            Referans Ekle
                        </button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
