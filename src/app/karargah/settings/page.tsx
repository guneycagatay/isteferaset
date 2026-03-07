import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SettingsAdminPage() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Ayarlar</h2>
                <p className="text-secondary/60 dark:text-accent/60">
                    Panel ve site genel ayarları.
                </p>
            </div>

            <div className="grid gap-6 max-w-2xl">
                <Card>
                    <CardHeader>
                        <CardTitle>Genel Ayarlar</CardTitle>
                        <CardDescription>Site başlığı ve temel meta bilgilerini güncelleyin.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="siteName">Site İsmi</Label>
                            <Input id="siteName" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="adminEmail">Admin E-posta</Label>
                            <Input id="adminEmail" />
                        </div>
                        <Button>Kaydet</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
