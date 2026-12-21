'use client'
import emailjs from "@emailjs/browser";
import { useState } from "react";
import Card from "../ui/card.component";
import { LuMail, LuInstagram } from "react-icons/lu";
import { CiLocationOn } from "react-icons/ci";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import IconWrapper from "../ui/icon-wrapper.component";
import ContactInfo from "../ui/contact-info.component";
import TextField from "../ui/text-field.component";
import TextArea from "../ui/text-area.component";
import Button from "../ui/button.component";
import React from "react";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";

export default function Contact() {

    const [open, setOpen] = useState(false);
    const [status, setStatus] = useState<"success" | "error">("success");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault();

        const form = e.currentTarget;

        try{
            await emailjs.sendForm(
                process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
                process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
                form,
                process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
            );

            setStatus("success");
            setMessage("Your message has been sent successfully!");
            setOpen(true);

            form.reset();

        } catch (error) {
            console.error("EmailJS Error:", error);

            setStatus("error");
            setMessage("Failed to send message. Please try again.");
            setOpen(true);

        } finally {
            setLoading(false);
        }
    };

    return(
        <section id="contact" className="min-h-screen bg-porto-blue-200">
            <h1 className="flex items-center justify-center font-bold text-primary text-3xl p-5">
                Contact
            </h1>

            <div className="flex flex-wrap justify-between gap-5 md:p-10 p-5 max-w-6xl mx-auto">
                <Card
                    bgColor="secondary"
                    outlined="secondary"
                    shadow
                    className="w-full md:flex-1 md:min-w-80 p-6"
                >
                    <div className="flex flex-col gap-5">
                        <div className="flex flex-row gap-3 pb-5 border-b border-b-2 border-porto-neutral-300">
                            <IconWrapper
                                    bgColor="green"
                                variant="square"
                            >
                                <LuMail size={35} className="text-porto-secondary"/>
                            </IconWrapper>
                            <ContactInfo
                                title="Let&apos;s Connect"
                                description="I&apos;d love to hear from you!"
                                size="lg"
                            />
                        </div>
                        <div className="flex flex-col gap-5">
                            <div className="flex flex-row gap-3">
                                <IconWrapper
                                    bgColor="green"
                                    variant="circle"
                                >
                                    <LuMail size={20} strokeWidth={2.5} className="text-porto-secondary"/>
                                </IconWrapper>
                                <ContactInfo
                                    title="Email"
                                    description="hamzaourliya@gmail.com"
                                />
                            </div>
                            <div className="flex flex-row gap-3">
                                <IconWrapper
                                    bgColor="green"
                                    variant="circle"
                                >
                                    <CiLocationOn size={20} strokeWidth={1.5} className="text-porto-secondary"/>
                                </IconWrapper>
                                <ContactInfo
                                    title="Location"
                                    description="Indonesia"
                                />
                            </div>
                            <div className="flex flex-row gap-5">
                                <IconWrapper
                                    bgColor="green"
                                    variant="circle"
                                >
                                    <FaGithub size={20} className="text-porto-secondary"/>
                                </IconWrapper>
                                <IconWrapper
                                    bgColor="green"
                                    variant="circle"
                                >
                                    <FaLinkedin size={20} className="text-porto-secondary"/>
                                </IconWrapper>
                                <IconWrapper
                                    bgColor="green"
                                    variant="circle"
                                >
                                    <LuInstagram size={20} strokeWidth={2.5} className="text-porto-secondary"/>
                                </IconWrapper>
                            </div>
                        </div>
                    </div>
                </Card>
                
                <Card
                    bgColor="secondary"
                    outlined="secondary"
                    shadow
                    className="w-full md:flex-1 md:min-w-80 p-6"
                >
                    <form 
                    onSubmit={handleSubmit}
                        className="flex flex-col gap-3"
                    >
                        <input
                            type="hidden"
                            name="_subject"
                            value="New Message from Portfolio"
                        />
                        <div className="flex flex-wrap justify-between w-full mx-auto">
                            <TextField
                                label="Your Name"
                                name="name"
                                type="text"
                                placeholder="Enter your Name or Company Name"
                                required
                            />
                            <TextField
                                label="Enter Your Email"
                                name="email"
                                type="email"
                                placeholder="name@example.com"
                                required
                            />
                        </div>
                        <TextField
                            label="Subject"
                            name="subject"
                            type="text"
                            placeholder="Topic of discussion"
                            required
                        />
                        <TextArea 
                            label="Your Messsage"
                            name="message"
                            placeholder="How can we help you today?"
                            required
                        />
                        <Button
                            type= "submit"
                            variant= "dark-green"
                        >
                            Send
                        </Button>
                    </form>
                </Card>
            </div>
            <Snackbar 
                open={open}
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
                autoHideDuration={6000} 
                onClose={() => setOpen(false)}
            >
                <Alert
                    onClose={() => setOpen(false)}
                    severity="success"
                    variant="filled"
                    sx={{ width: '100%' }}
                >
                   {message}
                </Alert>
            </Snackbar>
        </section>
    )
}