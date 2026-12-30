import nodemailer from "nodemailer";

export async function POST(req) {
    try {
        const { name, email, mobile, message } = await req.json();

        // console.log({
        //     EMAIL_USER: process.env.EMAIL_USER,
        //     EMAIL_PASS: process.env.EMAIL_PASS,
        // });

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: "pankajkumar9006392360@gmail.com", // जिस mail पर data चाहिए

            subject: "New Contact Form",

            html: `
        <h2>New Form Submission</h2>

        <p><strong>Name:</strong> ${name}</p>

        <p><strong>Email:</strong> ${email}</p>

        <p><strong>Phone:</strong> ${mobile}</p>

        <p><strong>Message:</strong> ${message}</p>
      `,
        });

        return Response.json({
            success: true,
            message: "Mail Sent Successfully",
        });

    } catch (error) {
        console.log(error);

        return Response.json(
            {
                success: false,
                message: "Mail Send Failed",
            },
            {
                status: 500,
            }
        );
    }
}