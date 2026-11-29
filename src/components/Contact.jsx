import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaPaperPlane,
  FaMapMarkerAlt,
} from "react-icons/fa";

const contactDetails = [
  {
    icon: FaEnvelope,
    label: "Email",
    value: "krayush1307@gmail.com",
    href: "mailto:krayush1307@gmail.com",
  },
  {
    icon: FaMapMarkerAlt,
    label: "Location",
    value: "Patna, Bihar, India",
    href: null,
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "Connect with me",
    href: "https://www.linkedin.com/in/kumar13ayush07/",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        console.error("Web3Forms Error:", result);
        setStatus("error");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-5 md:px-10 overflow-hidden"
    >
      {/* Background Glow */}
      <div
        className="absolute top-1/2 left-0 w-72 h-72
        bg-cyan-500/10 blur-[120px] pointer-events-none"
      />

      <div className="max-w-6xl mx-auto relative">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p
            className="text-cyan-400 uppercase tracking-[0.25em]
            text-sm mb-3"
          >
            Let's Connect
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Get In <span className="text-cyan-400">Touch</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Have an opportunity, project idea or just want to connect? Feel free
            to reach out.
          </p>
        </motion.div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 rounded-2xl border
            border-white/10 bg-[#0B1220]/80 p-6 md:p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-3">
              Let's Talk
            </h3>

            <p className="text-gray-400 text-sm leading-6 mb-8">
              I'm open to genuine opportunities, collaborations and interesting
              projects.
            </p>

            <div className="space-y-5">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                const content = (
                  <div className="flex items-center gap-4">
                    <div
                      className="w-11 h-11 rounded-xl
                      flex items-center justify-center
                      bg-cyan-400/10 border border-cyan-400/20
                      text-cyan-300 shrink-0"
                    >
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-gray-500">{item.label}</p>
                      <p className="text-sm text-gray-300 mt-1 break-words">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.label === "LinkedIn" ? "_blank" : undefined}
                    rel="noreferrer"
                    className="block hover:opacity-80 transition"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-8 pt-6 border-t border-white/10">
              <a
                href="https://github.com/krayush1307-art/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-lg flex items-center
                justify-center border border-white/10
                text-gray-400 hover:text-cyan-300
                hover:border-cyan-400/40 transition"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/kumar13ayush07/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg flex items-center
                justify-center border border-white/10
                text-gray-400 hover:text-cyan-300
                hover:border-cyan-400/40 transition"
              >
                <FaLinkedin size={18} />
              </a>
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 rounded-2xl border
            border-white/10 bg-[#0B1220]/80 p-6 md:p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-6">
              Send Me a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name + Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full rounded-xl bg-white/[0.03]
                    border border-white/10 px-4 py-3
                    text-white placeholder:text-gray-600
                    outline-none focus:border-cyan-400/50
                    transition"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Your Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="w-full rounded-xl bg-white/[0.03]
                    border border-white/10 px-4 py-3
                    text-white placeholder:text-gray-600
                    outline-none focus:border-cyan-400/50
                    transition"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Job Opportunity / Collaboration"
                  required
                  className="w-full rounded-xl bg-white/[0.03]
                  border border-white/10 px-4 py-3
                  text-white placeholder:text-gray-600
                  outline-none focus:border-cyan-400/50
                  transition"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  required
                  rows={5}
                  className="w-full rounded-xl bg-white/[0.03]
                  border border-white/10 px-4 py-3
                  text-white placeholder:text-gray-600
                  outline-none focus:border-cyan-400/50
                  transition resize-y"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-3
                px-6 py-3 rounded-xl bg-cyan-400
                text-[#06111D] font-semibold text-sm
                hover:bg-cyan-300 hover:shadow-lg
                hover:shadow-cyan-400/20 transition-all
                disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {sending ? "Sending..." : "Send Message"}
                <FaPaperPlane size={14} />
              </button>

              {/* Status Messages */}
              <div aria-live="polite">
                {status === "success" && (
                  <p className="text-sm text-green-400">
                    Message sent successfully! Thank you for reaching out.
                  </p>
                )}

                {status === "error" && (
                  <p className="text-sm text-red-400">
                    Something went wrong. Please try again later.
                  </p>
                )}
              </div>

              <p className="text-xs text-gray-500">
                Your message will be delivered directly to my inbox.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
