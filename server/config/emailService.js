import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

async function sendEmail(to, subject, text, html) {
    try {
        const { data, error } = await resend.emails.send({
            from: process.env.EMAIL_FROM,
            to: [to],
            subject,
            text: text || "",
            html,
        });

        if (error) {
            console.error("Resend API error:", error);
            throw new Error(error.message);
        }

        console.log("Email successfully sent:", data?.id);

        return {
            success: true,
            messageId: data?.id,
        };

    } catch (error) {
        console.error("Email sending failed:", error.message);
        throw error;
    }
}

export { sendEmail };
