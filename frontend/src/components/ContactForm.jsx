// import React, { useState } from 'react';
// import toast from 'react-hot-toast';


// function ContactForm() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     message: ''
//   });

//   const [statusMessage, setStatusMessage] = useState('');

//   const handleChange = (e) => {
//     setFormData({...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async e => {
//   e.preventDefault();
//   try {
//     const response = await fetch("http://localhost:5000/send-email", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(formData)
//     });
//     const result = await response.json();
//     setStatusMessage(result.message);
//   } catch (err) {
//     setStatusMessage("Failed to send message. Please try again.");
//   }
// };


//   return (
//     <section id="contact" className="contact-section">
//       <div className="container">
//         <h2 className="section-title">Get in Touch</h2>
//         <form className="contact-form" onSubmit={handleSubmit}>
//           <label htmlFor="name">Name</label>
//           <input
//             type="text" id="name" name="name" placeholder="Your Name" 
//             value={formData.name} onChange={handleChange} required
//           />
//           <label htmlFor="email">Email</label>
//           <input
//             type="email" id="email" name="email" placeholder="Your Email" 
//             value={formData.email} onChange={handleChange} required
//           />
//           <label htmlFor="message">Message</label>
//           <textarea
//             id="message" name="message" rows="5" placeholder="Your Message" 
//             value={formData.message} onChange={handleChange} required
//           ></textarea>
//           <button type="submit" className="btn-primary">Send Message</button>
//         </form>
//         {statusMessage && <p className="status-message">{statusMessage}</p>}
//       </div>
//     </section>
//   );
// }

// export default ContactForm;


// comented code above shows that previously status message was shown below the form
// revised code below shows that now toast notifications are used instead


import React, { useState } from 'react';
import toast from 'react-hot-toast';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await fetch("http://localhost:5000/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const result = await response.json();

      if (response.ok) {
        toast.success("Email sent successfully!", {
          icon: '📧',
          style: {
            borderRadius: '8px',
            background: '#fff',
            color: '#097969',
            fontWeight: 'bold',
            fontSize: '18px'
          },
          duration: 4000
        });
        setFormData({ name: '', email: '', message: '' }); // Reset form
      } else {
        toast.error(result.message || "Failed to send message. Please try again.");
      }
    } catch (err) {
      toast.error("Failed to send message. Please try again.");
    }
    setSubmitting(false);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">Get in Touch</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={submitting}
          />
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={submitting}
          />
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            disabled={submitting}
          ></textarea>
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default ContactForm;
