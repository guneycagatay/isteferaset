import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ReferencesAdminPage() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Referanslar</h2>
                <p className="text-secondary/60 dark:text-accent/60">
                    Marka ve müşteri referanslarınızı yönetin.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Hazırlık Aşamasında</CardTitle>
                    <CardDescription>Bu modül çok yakında aktif edilecektir.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-secondary/60">Referans yönetimi için gerekli geliştirmeler devam etmektedir.</p>
                </CardContent>
            </Card>
        </div>
    );
}
