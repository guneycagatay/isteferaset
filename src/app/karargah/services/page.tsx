import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ServicesAdminPage() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Hizmetlerimiz</h2>
                <p className="text-secondary/60 dark:text-accent/60">
                    Sunduğunuz hizmetleri buradan yönetebilirsiniz.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Hazırlık Aşamasında</CardTitle>
                    <CardDescription>Bu modül çok yakında aktif edilecektir.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-secondary/60">Hizmet yönetimi için gerekli geliştirmeler devam etmektedir.</p>
                </CardContent>
            </Card>
        </div>
    );
}
