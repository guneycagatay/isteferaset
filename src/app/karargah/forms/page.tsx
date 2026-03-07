import { getFormSubmissions } from './actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@/components/ui/table';

export default async function FormsPage() {
    const submissions = await getFormSubmissions();

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('tr-TR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Bilgi Formları</h2>
                <p className="text-secondary/60 dark:text-accent/60">
                    Kullanıcıların websiteniz üzerinden doldurduğu tüm formlar.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Gelen Formlar</CardTitle>
                    <CardDescription>
                        İletişim, başvuru ve analiz taleplerini buradan yönetin.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border border-secondary/10 dark:border-stroke-7 overflow-hidden">
                        <Table>
                            <TableHeader className="bg-secondary/[0.02] dark:bg-background-7">
                                <TableRow>
                                    <TableHead>Tarih</TableHead>
                                    <TableHead>Kaynak</TableHead>
                                    <TableHead>İsim Soyisim</TableHead>
                                    <TableHead>Telefon</TableHead>
                                    <TableHead>Detaylar / Mesaj</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {submissions.map((sub) => (
                                    <TableRow key={sub.id} className="hover:bg-secondary/[0.01] dark:hover:bg-background-7/50">
                                        <TableCell className="text-sm whitespace-nowrap">
                                            {formatDate(sub.date)}
                                        </TableCell>
                                        <TableCell>
                                            <span className="inline-flex items-center rounded-md bg-purple-500/10 px-2 py-1 text-xs font-medium text-purple-600 ring-1 ring-inset ring-purple-500/20 dark:text-purple-400">
                                                {sub.sourcePage}
                                            </span>
                                        </TableCell>
                                        <TableCell className="font-medium">
                                            {sub.name}
                                        </TableCell>
                                        <TableCell>
                                            <a href={`tel:${sub.phone}`} className="text-cyan-600 hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300">
                                                {sub.phone}
                                            </a>
                                        </TableCell>
                                        <TableCell className="max-w-[300px]">
                                            <div className="space-y-1">
                                                {sub.adsType && (
                                                    <div className="text-xs font-semibold text-secondary/70 dark:text-white/70">
                                                        Tip: {sub.adsType}
                                                    </div>
                                                )}
                                                {sub.website && (
                                                    <div className="text-xs font-semibold text-secondary/70 dark:text-white/70">
                                                        Web: {sub.website}
                                                    </div>
                                                )}
                                                {sub.details && sub.details !== '-' && (
                                                    <p className="text-sm text-secondary/60 dark:text-accent/60 truncate">
                                                        {sub.details}
                                                    </p>
                                                )}
                                                {sub.message && sub.message !== '-' && (
                                                    <p className="text-sm text-secondary/60 dark:text-accent/60 truncate">
                                                        {sub.message}
                                                    </p>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {submissions.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-24 text-center text-secondary/50">
                                            Henüz hiç form doldurulmamış.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
