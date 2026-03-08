import nodemailer from 'nodemailer';

export interface EmailData {
    sourcePage: string;
    name: string;
    phone: string;
    details: string;
    website?: string;
    date: string;
}

export async function sendEmailNotification(data: EmailData) {
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'mail.tanitimx.com',
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

    const mailOptions = {
        from: `"TanıtımX Bildirim" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_EMAIL || 'cagatay@tanitimx.com',
        subject: `Yeni Form Bildirimi: ${data.sourcePage}`,
        html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
                <h2 style="color: #06b6d4; border-bottom: 2px solid #06b6d4; padding-bottom: 10px;">Yeni Form Gönderildi</h2>
                <p>Web siteniz üzerinden yeni bir iletişim formu alındı.</p>
                <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                    <tr>
                        <td style="padding: 10px; border: 1px solid #eee; font-weight: bold; background: #f9f9f9; width: 30%;">Kaynak Sayfa:</td>
                        <td style="padding: 10px; border: 1px solid #eee;">${data.sourcePage}</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px; border: 1px solid #eee; font-weight: bold; background: #f9f9f9;">İsim Soyisim:</td>
                        <td style="padding: 10px; border: 1px solid #eee;">${data.name}</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px; border: 1px solid #eee; font-weight: bold; background: #f9f9f9;">Telefon:</td>
                        <td style="padding: 10px; border: 1px solid #eee;">${data.phone}</td>
                    </tr>
                    ${data.website ? `
                    <tr>
                        <td style="padding: 10px; border: 1px solid #eee; font-weight: bold; background: #f9f9f9;">Web Sitesi:</td>
                        <td style="padding: 10px; border: 1px solid #eee;">${data.website}</td>
                    </tr>` : ''}
                    <tr>
                        <td style="padding: 10px; border: 1px solid #eee; font-weight: bold; background: #f9f9f9;">Detaylar:</td>
                        <td style="padding: 10px; border: 1px solid #eee;">${data.details}</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px; border: 1px solid #eee; font-weight: bold; background: #f9f9f9;">Tarih:</td>
                        <td style="padding: 10px; border: 1px solid #eee;">${new Date(data.date).toLocaleString('tr-TR')}</td>
                    </tr>
                </table>
                <p style="margin-top: 30px; font-size: 12px; color: #999; text-align: center;">
                    Bu e-posta TanıtımX web sitesi üzerinden otomatik olarak gönderilmiştir.
                </p>
            </div>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        return { success: true };
    } catch (error) {
        console.error('Email sending error:', error);
        return { success: false, error };
    }
}
