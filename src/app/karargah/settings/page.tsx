'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getSettings, saveSettings } from './actions';

export default function SettingsAdminPage() {
    const [siteName, setSiteName] = useState('');
    const [adminEmail, setAdminEmail] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        async function load() {
            const general = await getSettings('general');
            if (general) {
                setSiteName(general.siteName || '');
                setAdminEmail(general.adminEmail || '');
            }
            setIsLoading(false);
        }
        load();
    }, []);

    const handleSave = async () => {
        setIsSaving(true);
        const result = await saveSettings('general', { siteName, adminEmail });
        if (result.success) {
            alert('Ayarlar başarıyla kaydedildi!');
        } else {
            alert('Hata: ' + result.error);
        }
        setIsSaving(false);
    };

    if (isLoading) return <div className="p-10">Yükleniyor...</div>;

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
                            <Input id="siteName" value={siteName} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSiteName(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="adminEmail">Admin E-posta</Label>
                            <Input id="adminEmail" value={adminEmail} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAdminEmail(e.target.value)} />
                        </div>
                        <Button onClick={handleSave} disabled={isSaving}>
                            {isSaving ? 'Kaydediliyor...' : 'Kaydet'}
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
