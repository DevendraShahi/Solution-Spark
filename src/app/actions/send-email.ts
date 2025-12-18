"use server";

import nodemailer from "nodemailer";
import { z } from "zod";

// 1. Validation Schema
const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    destination: z.string().optional(),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormState = {
    success: boolean;
    message: string;
};

// 2. Server Action
export async function sendContactEmail(prevState: FormState, formData: FormData): Promise<FormState> {
    const rawData = {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        destination: formData.get("destination"),
        message: formData.get("message"),
    };

    // Validate
    const result = formSchema.safeParse(rawData);

    if (!result.success) {
        return { success: false, message: "Validation failed. Please check your inputs." };
    }

    const { name, email, phone, destination, message } = result.data;

    // Configure Transporter (Use Gmail or standard SMTP)
    const transporter = nodemailer.createTransport({
        service: "gmail", // Or use host/port for other providers
        auth: {
            user: process.env.EMAIL_USER, // Add to .env.local
            pass: process.env.EMAIL_PASS, // Add to .env.local
        },
    });

    try {
        // Send Email
        await transporter.sendMail({
            from: `"${name}" <${process.env.EMAIL_USER}>`, // Sender address
            to: "sltnspark@gmail.com", // Your consultancy email
            replyTo: email,
            subject: `New Inquiry from ${name} - ${destination || "General"}`,
            text: `
        Name: ${name}
        Email: ${email}
        Phone: ${phone}
        Destination: ${destination}
        
        Message:
        ${message}
      `,
            html: `
        <h3>New Website Inquiry</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Destination:</strong> ${destination || "Not specified"}</p>
        <br/>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
        });

        return { success: true, message: "Thank you! Your message has been sent successfully." };
    } catch (error) {
        console.error("Email Error:", error);
        return { success: false, message: "Failed to send email. Please try again later." };
    }
}
